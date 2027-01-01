// Test-only adapters. Never imported by the Worker or the website bundle.
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { createHmac,randomBytes,randomUUID } from 'node:crypto';
import { handle } from './worker.mjs';

export function simulation(widget) {
  const rows = [['Lead ID']], mail = [], flags = {};
  const secret = randomBytes(32).toString('base64');
  const sheet = {
    getLastRow:()=>rows.length,
    getRange:(r,c,n=1,w=1)=>({
      getValue:()=>rows[r-1][c-1],
      getValues:()=>rows.slice(r-1,r-1+n).map(row=>row.slice(c-1,c-1+w)),
      setValues:([values])=>rows[r-1].splice(c-1,values.length,...values)
    })
  };
  const seen = {};
  const script = vm.createContext({
    ContentService:{MimeType:{JSON:'json'},createTextOutput:text=>({setMimeType:()=>text})},
    Utilities:{Charset:{UTF_8:'utf8'},getUuid:randomUUID,formatDate:date=>date.toLocaleString('en-IN',{timeZone:'Asia/Kolkata'}),
      computeHmacSha256Signature:(value,key)=>createHmac('sha256',key).update(value).digest(),base64Encode:b=>b.toString('base64')},
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>({CRM_SECRET:secret,SHEET_ID:'test',NOTIFY_TO:'test@example.invalid'})[k],
      getProperties:()=>({...seen}),setProperty:(k,v)=>{seen[k]=v},deleteProperty:k=>delete seen[k]})},
    LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
    SpreadsheetApp:{openById:()=>({getSheetByName:()=>sheet}),flush(){}},
    Sheets:{Spreadsheets:{Values:{append:({values:[row]},id,range,options)=>{
      if (flags.sheet || options.valueInputOption !== 'RAW') throw Error();
      rows.push([...row]);
      return {updates:{updatedRange:'Leads!A'+rows.length+':AC'+rows.length,
        updatedData:flags.noEcho ? undefined : {values:[[...row]]}}};
    },get:(id,range)=>{
      const a=range.split('!')[1];
      if(a==='A1')return {values:[['Lead ID']]};
      if(a==='AA2:AC')return {values:rows.slice(1).map(r=>r.slice(26))};
      if(a==='X2:Y')return {values:rows.slice(1).map(r=>r.slice(23,25))};
      const row=rows[Number(a.match(/^A(\d+)/)[1])-1];
      return {values:[a.includes(':')?[...row]:[row[0]]]};
    },update:({values:[fields]},id,range,options)=>{
      if(options.valueInputOption!=='RAW'||flags.failStatus===fields[0])throw Error();
      const row=rows[Number(range.match(/!X(\d+)/)[1])-1];
      row.splice(23,3,...fields);
      if(flags.lostAck===fields[0])throw Error();
      return {updatedData:{values:[fields]}};
    }}}},
    MailApp:{getRemainingDailyQuota:()=>flags.quota ? 0 : 10,sendEmail:msg=>{
      mail.push(msg);
      if(flags.ambiguous)throw Error();
    }}
  });
  vm.runInContext(readFileSync(new URL('Code.gs',import.meta.url),'utf8'),script);
  let windowStart=0,count=0;
  const env = {CRM_SECRET:secret,CRM_URL:'https://script.google.com/macros/s/test/exec',
    TURNSTILE_SITE_KEY:'local-preview',TURNSTILE_SECRET:'local',
    RATE:{limit:()=>{if(Date.now()-windowStart>60000){windowStart=Date.now();count=0}
      return {success:++count<=6}}}};
  if (widget) {
    env.TURNSTILE_SITE_KEY = widget.siteKey;
    env.TURNSTILE_SECRET = widget.secret;
  }
  const send = async (url,options)=>{
    if (widget && url==='https://challenges.cloudflare.com/turnstile/v0/siteverify') {
      return fetch(url,options);
    }
    if(url.startsWith('https://challenges.cloudflare.com/')) return Response.json({
      success:flags.tokens ? flags.tokens.delete(options.body.get('response')) : options.body.get('response')==='simulated',
      hostname:flags.hostname || 'algomarketplace.in',action:flags.action || 'enquiry'});
    if(url!==env.CRM_URL) throw Error();
    flags.envelope=options.body;
    const response=script.doPost({postData:{contents:options.body}});
    if(flags.lost) throw Error();
    return new Response(response);
  };
  return {rows,mail,flags,script,env,run:req=>handle(req,env,send,widget?.origin)};
}
