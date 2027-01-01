// Standalone Apps Script. Enable the advanced Google Sheets service (v4).
const columns = [
  'Lead ID','Enquiry IST','Name','Mobile','Email','Service','Budget','Requirements',
  'Landing page','Referring host','utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id',
  'Consent IST','Policy version','Lead status','Quotation amount','Follow-up date','Payment status','Notes',
  'Notification','Attempts','Last attempt IST','Request key','Fingerprint','Created ms'
];
const states = ['New','Contacted','Quoted','Negotiation','Converted','Lost'];
function setting(name) {
  const value = PropertiesService.getScriptProperties().getProperty(name);
  if (!value) throw Error('Missing CRM configuration');
  return value;
}
function sheet() {
  return SpreadsheetApp.openById(setting('SHEET_ID')).getSheetByName('Leads');
}
function setup() {
  const book = SpreadsheetApp.openById(setting('SHEET_ID'));
  if (book.getSheetByName('Leads')) throw Error('Leads already exists');
  const s = book.insertSheet('Leads');
  if (s.getMaxColumns() < columns.length) s.insertColumnsAfter(s.getMaxColumns(),columns.length-s.getMaxColumns());
  s.getRange(1,1,1,columns.length).setValues([columns]).setBackground('#131722').setFontColor('#ffffff').setFontWeight('bold');
  s.setFrozenRows(1);
  s.setFrozenColumns(1);
  s.setColumnWidths(1,columns.length,175);
  s.setColumnWidth(8,350);
  s.getRange('S2:S').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(states,true).setAllowInvalid(false).build());
  s.getRange('U2:U').setNumberFormat('yyyy-mm-dd');
  s.hideColumns(27,3);
}
function ist(ms) {
  return Utilities.formatDate(new Date(ms),'Asia/Kolkata','yyyy-MM-dd HH:mm:ss');
}
function sign(value) {
  const secret = setting('CRM_SECRET');
  if (secret.length < 43) throw Error('Invalid configuration');
  return Utilities.base64Encode(Utilities.computeHmacSha256Signature(value,secret,Utilities.Charset.UTF_8));
}
function valid(a,b) {
  if (typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i=0;i<a.length;i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
function output(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  try {
    if (e.postData.contents.length > 40000) return output({});
    const {payload,signature} = JSON.parse(e.postData.contents);
    if (typeof payload !== 'string' || !valid(sign(payload),signature)) return output({});
    const {time,lead} = JSON.parse(payload);
    if (!Number.isFinite(time) || Math.abs(Date.now()-time)>120000 || !lead.key || !lead.version) return output({});
    return output(locked(() => {
      // Consume a signed envelope once. Fresh retries retain the same lead key.
      const now = Date.now();
      if (Math.abs(now-time)>120000) return {};
      const props = PropertiesService.getScriptProperties();
      const used = props.getProperties();
      const key = 'seen:' + signature;
      if (used[key]) return {};
      for (const name of Object.keys(used)) {
        if (name.startsWith('seen:') && Number(used[name]) < now) props.deleteProperty(name);
      }
      props.setProperty(key,String(time+120000));
      return save(lead,time);
    }));
  } catch { return output({}); }
}
function locked(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { return fn(); } finally { lock.releaseLock(); }
}
function readLeads(range) {
  return Sheets.Spreadsheets.Values.get(setting('SHEET_ID'),'Leads!'+range,
    {valueRenderOption:'UNFORMATTED_VALUE'}).values || [];
}
function save(d,time) {
  const values = [d.name,d.phone,d.email,d.service,d.budget,d.message];
  const fingerprint = sign('lead:' + JSON.stringify(values));
  if (readLeads('A1')[0]?.[0] !== 'Lead ID') throw Error('Invalid sheet');
  const keys = readLeads('AA2:AC');
  let match = keys.findIndex(row => row[0] === d.key);
  if (match >= 0 && keys[match][1] !== fingerprint) return {conflict:true};
  if (match < 0) match = keys.findIndex(row => row[1] === fingerprint && Math.abs(time-row[2]) < 600000);
  if (match >= 0) return {id:readLeads('A'+(match+2))[0][0]};
  const id = 'AM-' + Utilities.getUuid().replace(/-/g,'').slice(0,16).toUpperCase();
  const row = [id,ist(Date.now()),...values,d.landing,d.referrer,d.utm_source,d.utm_medium,
    d.utm_campaign,d.utm_term,d.utm_content,d.utm_id,ist(time),d.version,'New','','','','','Pending',0,'',d.key,fingerprint,time];
  const result = Sheets.Spreadsheets.Values.append({values:[row]},setting('SHEET_ID'),'Leads!A:AC',
    {valueInputOption:'RAW',insertDataOption:'INSERT_ROWS',includeValuesInResponse:true,
      responseValueRenderOption:'UNFORMATTED_VALUE'});
  // Use the API's committed row, never a SpreadsheetApp read from before the append.
  const update = result.updates;
  const index = Number(update.updatedRange.match(/!A(\d+):AC\d+$/)?.[1]);
  const saved = update.updatedData?.values?.[0];
  if (index >= 2 && saved?.[0] === id && saved[26] === d.key) {
    try { notify(index,saved); } catch { console.warn('Initial notification requires reconciliation'); }
  } else {
    console.warn('Append acknowledgement incomplete. Pending lead left for scheduled recovery');
  }
  return {id};
}
function eligible(row) {
  return ['Pending','Retry'].includes(row[23]) && Number.isInteger(row[24]) && row[24]>=0 && row[24]<3;
}
function notify(index,row) {
  if (!eligible(row) || !/^AM-[A-F0-9]{16}$/.test(row[0])) return;
  const attempts = row[24]+1;
  const stamp = ist(Date.now());
  function mark(status) {
    const fields = [status,attempts,stamp];
    const result = Sheets.Spreadsheets.Values.update({values:[fields]},setting('SHEET_ID'),
      'Leads!X'+index+':Z'+index,{valueInputOption:'RAW',includeValuesInResponse:true,
        responseValueRenderOption:'UNFORMATTED_VALUE'});
    if (!fields.every((v,i)=>result.updatedData?.values?.[0]?.[i] === v)) throw Error('Status not acknowledged');
  }
  // Only failures known to precede MailApp are eligible for automatic retry.
  let to;
  try {
    to = setting('NOTIFY_TO');
    if (MailApp.getRemainingDailyQuota() < 1) throw Error('Quota unavailable');
  } catch {
    mark(attempts >= 3 ? 'Review' : 'Retry');
    return;
  }
  mark('Sending');
  let finalState = 'Sent';
  try {
    MailApp.sendEmail({
      to, subject:'New software enquiry ' + row[0],
      body:columns.slice(0,8).map((title,i) => title + ': ' + row[i]).join('\n')
    });
  } catch {
    // MailApp can fail after handoff. Never automatically repeat an ambiguous send.
    finalState = 'Review';
  }
  try { mark(finalState); } catch {
    // Repair only the status, never call sendEmail a second time.
    const current = readLeads('A'+index+':AC'+index)[0];
    if (current?.[0] === row[0] && current[23] === 'Sending' && current[24] === attempts) mark(finalState);
    else if (current?.[0] !== row[0] || current[23] !== finalState) throw Error('Check notification status');
  }
}
function retryNotifications() {
  locked(() => {
    const statuses = readLeads('X2:Y');
    let left = 5;
    for (let i=0;i<statuses.length && left;i++) {
      const [state,count] = statuses[i];
      if (['Pending','Retry'].includes(state) && count < 3) {
        const row = readLeads('A'+(i+2)+':AC'+(i+2))[0];
        if (!row || !eligible(row)) continue;
        left--;
        try { notify(i+2,row); } catch { console.warn('Check notification state before manual action'); }
      }
    }
  });
}
