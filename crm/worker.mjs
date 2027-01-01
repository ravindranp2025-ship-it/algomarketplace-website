import { services, policy, campaignKeys, limits, normalize, phonePattern } from '../src/enquiry.js';
import { pages, origin } from '../src/seo.js';

const maxBytes = 16384;
const json = (status, body = {}) => Response.json(body, {
  status, headers: { 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff' }
});
async function read(request) {
  const reader = request.body.getReader();
  const buffer = new Uint8Array(maxBytes);
  let offset = 0;
  for (;;) {
    const {done,value} = await reader.read();
    if (done) return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buffer.subarray(0,offset)));
    if (value.length + offset > maxBytes) {
      void reader.cancel();
      throw new RangeError();
    }
    buffer.set(value,offset);
    offset += value.length;
  }
}

function validate(data) {
  if (!data || data.consent !== true || data.version !== policy || data.website !== '' ||
      typeof data.key !== 'string' || !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(data.key) ||
      typeof data.token !== 'string' || !data.token || data.token.length > 2048) return;
  const lead = { key:data.key, version:policy };
  for (const [field,max] of Object.entries(limits)) {
    const value = data[field];
    if (typeof value !== 'string' || value.length > max ||
        /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value) ||
        (field !== 'message' && /[\r\n\t]/.test(value))) return;
    lead[field] = value.trim();
  }
  lead.phone = normalize(lead.phone);
  if (!lead.name || !lead.message || !services.includes(lead.service) ||
      !new RegExp(phonePattern).test(lead.phone) ||
      (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email))) return;
  lead.landing = typeof data.landing === 'string' && Object.hasOwn(pages,data.landing) ? data.landing : '';
  lead.referrer = typeof data.referrer === 'string' && /^[a-z0-9.-]{1,253}$/i.test(data.referrer) ? data.referrer : '';
  for (const k of campaignKeys) {
    lead[k] = typeof data[k] === 'string' && /^[\p{L}\p{N} _.-]{1,80}$/u.test(data[k]) ? data[k] : '';
  }
  return lead;
}

async function store(lead, env, send) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw',enc.encode(env.CRM_SECRET),
    {name:'HMAC',hash:'SHA-256'},false,['sign']);
  const payload = JSON.stringify({time:Date.now(),nonce:crypto.randomUUID(),lead});
  const mac = await crypto.subtle.sign('HMAC',key,enc.encode(payload));
  const signature = btoa(String.fromCharCode(...new Uint8Array(mac)));
  const signal = AbortSignal.timeout(25000);
  let result = await send(env.CRM_URL, {method:'POST',redirect:'manual',signal,
    headers:{'Content-Type':'application/json'},body:JSON.stringify({payload,signature})});
  // Apps Script ContentService redirects to a one-time result. Never forward the POST.
  if ([302,303].includes(result.status)) {
    const location = new URL(result.headers.get('location'));
    if (location.origin !== 'https://script.googleusercontent.com') throw Error();
    // Workers supports only manual or follow. Reject any further redirect via ok.
    result = await send(location.href,{redirect:'manual',signal});
  }
  if (!result.ok) throw Error();
  const {id,conflict} = await result.json();
  if (conflict) return json(409);
  if (!/^AM-[A-F0-9]{16}$/.test(id)) throw Error();
  return json(200,{id});
}

// Only the local test harness supplies a different trusted origin.
export async function handle(request, env, send = fetch, expectedOrigin = origin) {
  try {
    const url = new URL(request.url);
    if (url.pathname !== '/api/enquiries') return env.ASSETS.fetch(request);
    if (url.origin !== expectedOrigin || url.search) return json(403);
    if (!env.TURNSTILE_SITE_KEY || !env.TURNSTILE_SECRET || !env.RATE ||
        [env.TURNSTILE_SITE_KEY,env.TURNSTILE_SECRET].some(v=>/^[123]x0{10}/.test(v)) ||
        env.TURNSTILE_SITE_KEY === env.TURNSTILE_SECRET ||
        !/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(env.CRM_URL) ||
        !(env.CRM_SECRET?.length >= 43)) return json(503);
    if (request.method === 'GET') return json(200,{siteKey:env.TURNSTILE_SITE_KEY});
    if (request.method !== 'POST') return json(405);
    if (request.headers.get('Origin') !== expectedOrigin) return json(403);
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/json') return json(415);
    if (+request.headers.get('Content-Length') > maxBytes) return json(413);
    const ip = request.headers.get('CF-Connecting-IP');
    if (!ip || !(await env.RATE.limit({key:ip})).success) return json(429);
    let data;
    try { data = await read(request); } catch (e) { return json(e instanceof RangeError ? 413 : 400); }
    const lead = validate(data);
    if (!lead) return json(400);
    const check = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify',{
      method:'POST',body:new URLSearchParams({secret:env.TURNSTILE_SECRET,response:data.token}),
      signal:AbortSignal.timeout(8000),redirect:'manual'
    });
    if (!check.ok) return json(503);
    const proof = await check.json();
    if (proof.success !== true || proof.hostname !== url.hostname || proof.action !== 'enquiry' ||
        proof.metadata?.testing === true) return json(403);
    return await store(lead,env,send);
  } catch { return json(503); }
}
export default { fetch(request,env) { return handle(request,env); } };
