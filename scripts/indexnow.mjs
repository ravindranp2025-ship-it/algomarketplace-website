import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const origin = 'https://algomarketplace.in';
export const key = '41b50c8072661bab81372705b4b20f61';
export const endpoint = 'https://api.indexnow.org/indexnow';
export const keyLocation = origin + '/' + key + '.txt';
const host = new URL(origin).hostname;

function checkURL(url) {
  if (!url.startsWith(origin + '/') || !/^\/(?:[\w-]+(?:\/[\w-]+)*)?$/.test(url.slice(origin.length))) {
    throw Error('Unexpected canonical URL');
  }
}

export function urls(xml) {
  const list = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (!list.length || list.length !== xml.split('<url>').length - 1 ||
      new Set(list).size !== list.length || !xml.trim().endsWith('</urlset>')) {
    throw Error('Unexpected or duplicate sitemap entries');
  }
  list.forEach(checkURL);
  return list;
}

export function fingerprint(url, html) {
  const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*>/gi) || [];
  if (canonical.length !== 1 || !canonical[0].includes('href="' + url + '"') ||
      !html.includes('</html>') || /<meta[^>]+(?:robots|googlebot)[^>]+noindex/i.test(html)) {
    throw Error('Missing, noncanonical or incomplete page: ' + url);
  }
  // A new shared Vite bundle filename alone does not change the indexed page.
  const stable = html.replaceAll('\r\n','\n')
    .replace(/(\/assets\/index-)[\w-]+(\.(?:css|js)")/g,'$1$2');
  return createHash('sha256').update(stable).digest('hex');
}

export function changes(before, after) {
  const all = [...new Set([...Object.keys(after), ...Object.keys(before)])];
  all.forEach(checkURL);
  return all.filter(url => before[url] !== after[url]);
}

export function payload(urlList) {
  if (!urlList.length || urlList.length > 10000 || new Set(urlList).size !== urlList.length) {
    throw Error('Invalid IndexNow batch size or duplicate URL');
  }
  urlList.forEach(checkURL);
  return { host, key, keyLocation, urlList };
}

export function localSnapshot() {
  const read = path => readFileSync('dist/' + path,'utf8');
  if (read(key + '.txt') !== key) throw Error('Invalid verification file');
  return Object.fromEntries(urls(read('sitemap.xml')).map(url => {
    const path = new URL(url).pathname.slice(1) || 'index';
    return [url, fingerprint(url,read(path + '.html'))];
  }));
}

export async function liveSnapshot(before, request = fetch) {
  const get = url => request(url, {redirect:'manual',signal:AbortSignal.timeout(15000)});
  const read = async url => {
    const r = await get(url);
    if (r.status !== 200 || /noindex/i.test(r.headers.get('x-robots-tag') || '')) {
      throw Error('Production check failed: ' + url + ' HTTP ' + r.status);
    }
    return r.text();
  };
  if (await read(keyLocation) !== key) throw Error('Live IndexNow key mismatch');
  const list = urls(await read(origin + '/sitemap.xml'));
  const expected = urls(readFileSync('public/sitemap.xml','utf8'));
  if (JSON.stringify(list) !== JSON.stringify(expected)) throw Error('Production sitemap differs from main');
  const after = {};
  for (const url of list) after[url] = fingerprint(url,await read(url));
  for (const url of changes(before, after).filter(u => !after[u])) {
    const r = await get(url);
    if (![301,308,404,410].includes(r.status)) throw Error('Removal unconfirmed: ' + url);
  }
  return after;
}

export async function submit({state, after, save, request = fetch, now = Date.now, resume = false}) {
  const batch = changes(state.pages,after);
  if (!batch.length) return {result:'unchanged'};
  if (state.pending && !resume) throw Error('Previous receipt uncertain. Review before manual retry.');
  if (state.retryAt > now()) throw Error('Cooldown until ' + new Date(state.retryAt).toISOString());
  const body = JSON.stringify(payload(batch));
  const pending = {pages:state.pages, pending:batch, at:now()};
  // Persist intent first. An interrupted run must not silently POST twice.
  await save(pending);
  const r = await request(endpoint, {method:'POST',redirect:'manual',
    headers:{'Content-Type':'application/json; charset=utf-8'},body,signal:AbortSignal.timeout(20000)});
  const status = r.status;
  const accepted = status === 200 || status === 202;
  const retry = r.headers.get('retry-after');
  const deadline = /^\d+$/.test(retry || '') ? now() + Number(retry)*1000 : Date.parse(retry);
  const receipt = {status, at:now(), batch};
  console.log(JSON.stringify(receipt));
  if (accepted) {
    await save({pages:after, receipt});
    return {result:status === 200 ? 'received' : 'pending key validation',status,count:batch.length};
  }
  const delay = status === 429 ? 3600000 : 900000;
  const retryAt = Math.max(now()+delay, Number.isFinite(deadline) ? deadline : 0);
  await save({pages:state.pages,receipt,retryAt});
  throw Error('IndexNow HTTP ' + status + '. Earliest retry ' + new Date(retryAt).toISOString());
}

if (import.meta.main) {
  // This entry point never sends requests.
  console.log(JSON.stringify(payload(Object.keys(localSnapshot())),null,2));
}
