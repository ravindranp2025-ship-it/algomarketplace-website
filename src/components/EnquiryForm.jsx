import { source } from '../enquirySource';
import { useEffect, useRef, useState } from 'react';
import { Send, ShieldCheck, MessageSquare } from 'lucide-react';
import { services, limits, policy, normalize, phonePattern } from '../enquiry';

const endpoint = '/api/enquiries';
const input = 'mt-2 block w-full rounded-lg border border-[#343b4b] bg-[#0b0e14] p-3 text-base text-white focus:outline-[#2962ff]';
const label = 'block text-sm font-medium text-slate-300';
const button = 'flex w-full items-center justify-center gap-2 rounded-lg bg-[#2962ff] px-4 py-3 font-semibold text-white hover:bg-blue-600 disabled:opacity-60';
const fields = [
  ['name','Full name *','text','name','Your full name'],
  ['phone','WhatsApp / mobile *','tel','tel','+91 98765 43210'],
  ['email','Email (optional)','email','email','you@example.com'],
  ['budget','Estimated budget (optional)','text','off','Amount and currency']
];
let loader;
function loadTurnstile() {
  if (window.turnstile?.render) return Promise.resolve();
  if (!loader) loader = new Promise((resolve,reject) => {
    const script = document.createElement('script');
    script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    const timer = setTimeout(failed,15000);
    function failed() {
      clearTimeout(timer);
      script.remove();
      reject(new Error('Turnstile unavailable'));
    }
    script.onload = () => {
      if (!window.turnstile?.render) return failed();
      clearTimeout(timer);
      resolve();
    };
    script.onerror = failed;
    document.head.append(script);
  }).catch(e => { loader = null; throw e; });
  return loader;
}
export default function EnquiryForm({selected}) {
  const challenge = useRef(null);
  const request = useRef({});
  const [service,setService] = useState(selected);
  const [token,setToken] = useState('');
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [verificationError,setVerificationError] = useState('');
  const [retry,setRetry] = useState(0);
  const [needsRetry,setNeedsRetry] = useState(false);
  const [receipt,setReceipt] = useState(null);
  const [preview,setPreview] = useState(false);
  useEffect(() => {
    if (receipt) {
      document.getElementById('enquiry-receipt')?.focus();
      window.dispatchEvent(new Event('am:confirmed'));
      return;
    }
    if (needsRetry) return;
    let closed = false, widget, observer, size, generation = 0;
    const host = challenge.current;
    function fail(message) {
      if (closed || request.current.pending) return;
      setToken('');
      setVerificationError(message);
    }
    async function start() {
      const res = await fetch(endpoint,{signal:AbortSignal.timeout(10000)});
      if (!res.ok) throw Error();
      const {siteKey} = await res.json();
      if (closed) return;
      if (import.meta.env.MODE === 'crm-preview' && location.hostname === '127.0.0.1') setPreview(true);
      if (import.meta.env.MODE === 'crm-preview' && location.hostname === '127.0.0.1' && siteKey === 'local-preview') {
        setToken('simulated');
        return;
      }
      await loadTurnstile();
      if (closed) return;
      function render() {
        if (closed || request.current.pending) return;
        const width = host.getBoundingClientRect().width;
        if (!width) return;
        // Cloudflare flexible requires 300 CSS pixels. Never scale or crop the iframe.
        const next = width >= 300 ? 'flexible' : 'compact';
        // Once compact, keep the same challenge when the container grows again.
        if (size === next || size === 'compact') return;
        size = next;
        const current = ++generation;
        const active = () => !closed && !request.current.pending && current === generation;
        setToken('');
        setVerificationError('');
        if (widget !== undefined) window.turnstile.remove(widget);
        try {
          widget = window.turnstile.render(host,{
            sitekey:siteKey,action:'enquiry',theme:'dark',size,
            'response-field':false, retry:'never',
            'refresh-expired':'manual','refresh-timeout':'manual',
            callback:t => {
              if (!active()) return;
              setVerificationError('');
              setToken(t);
            },
            'error-callback':code => {
              const detail = /^\d{6}$/.test(String(code)) ? ' (Cloudflare '+code+')' : '';
              if (active()) fail('Verification failed'+detail+'. Retry or use direct WhatsApp chat.');
              return true;
            },
            'expired-callback':() => { if (active()) fail('Verification expired. Please verify again.'); },
            'timeout-callback':() => { if (active()) fail('Verification timed out. Please verify again.'); }
          });
        } catch {
          widget = undefined;
          fail('Could not display verification. Please retry.');
        }
      }
      observer = new ResizeObserver(render);
      observer.observe(host);
      render();
    }
    start().catch(()=>fail('Verification unavailable. Retry or use direct WhatsApp chat.'));
    return () => {
      closed = true;
      observer?.disconnect();
      if (widget !== undefined) window.turnstile.remove(widget);
    };
  },[retry,receipt,needsRetry]);

  function refresh() {
    setNeedsRetry(false);
    setToken('');
    setVerificationError('');
    setRetry(n => n+1);
  }
  async function submit(e) {
    e.preventDefault();
    if (request.current.pending || !token) return;
    // A refreshed challenge must never change the idempotency key for an unchanged enquiry.
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries([...Object.keys(limits),'website','consent'].map(k=>[k,form.get(k)]));
    data.phone = normalize(data.phone);
    if (!new RegExp(phonePattern).test(data.phone)) return setError('Use + and your country code followed by the mobile number (8–15 digits total).');
    if (!data.name.trim() || !data.message.trim()) return setError('Enter your name and a project brief.');
    const body = {...data,...source,version:policy,consent:data.consent === 'on'};
    const snapshot = JSON.stringify(body);
    if (request.current.snapshot !== snapshot) request.current = {snapshot,key:crypto.randomUUID()};
    request.current.pending = true;
    setBusy(true);
    setError('');
    try {
      const res = await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...body,key:request.current.key,token}),signal:AbortSignal.timeout(55000)});
      if (!res.ok) {
        const messages = {400:'Check your details, consent and email format. Reload if the policy has changed.',
          403:'Please verify again.',409:'Your previous request used different details. Contact us before resubmitting.',
          413:'Please shorten your project brief.',429:'Too many attempts. Wait a minute before trying again.',
          503:'Receipt is unconfirmed. After verification, retry with the same details or contact us directly.'};
        throw new Error('submit',{cause:messages[res.status]});
      }
      const {id} = await res.json();
      if (!/^AM-[A-F0-9]{16}$/.test(id)) throw Error();
      const draft = 'Hello, my enquiry reference is ' + id + '.\nService: ' + data.service + '\nProject: ' + data.message;
      request.current = {};
      setReceipt({id,url:'https://wa.me/919686928568?text='+encodeURIComponent(draft)});
    } catch (err) {
      setError(err.name === 'TimeoutError' ? 'The request timed out. Your enquiry may already be saved. Retry without changing the details.' :
        typeof err.cause === 'string' ? err.cause : 'We could not confirm receipt. Retry with the same details or contact us directly.');
      // A submitted token is single-use. Only restart on an explicit retry.
      setToken('');
      setNeedsRetry(true);
    } finally {
      request.current.pending = false;
      setBusy(false);
    }
  }
  return <>
    {import.meta.env.MODE === 'crm-preview' && preview && <p className="mb-5 text-sm text-amber-300">Local simulation · Synthetic details only. No Google storage or email delivery.</p>}
    {receipt ? <div id="enquiry-receipt" tabIndex={-1} role="status" className="space-y-5 scroll-mt-24 outline-none">
      <ShieldCheck className="text-emerald-400" size={36}/>
      <h2 className="text-2xl font-bold text-white">Enquiry received</h2>
      <p>Keep this reference for follow-up.</p>
      <strong className="block break-all font-mono text-blue-400">{receipt.id}</strong>
      <p className="text-sm">Continuing shares the reference, service and brief with WhatsApp in a link before you press Send. The link may remain in your browser history.</p>
      <a className={button} href={receipt.url} target="_blank" rel="noopener noreferrer"><MessageSquare size={18}/> Continue on WhatsApp</a>
    </div> : <form method="post" action={endpoint} id="contact-form" onSubmit={submit} className="space-y-5">
      <h2 className="text-xl font-bold text-white">Request a consultation</h2>
      <p className="text-sm text-slate-400">* Required fields. Include your country code.</p>
      <fieldset disabled={busy} className="space-y-5 min-w-0">
        <div className="grid gap-5 sm:grid-cols-2">
          {fields.map(([key,title,type,auto,placeholder]) => <label key={key} className={label}>{title}
            <input className={input} name={key} type={type} autoComplete={auto} required={['name','phone'].includes(key)}
              maxLength={limits[key]} placeholder={placeholder}/>
          </label>)}
        </div>
        <label className={label}>Service required *
          <select className={input} name="service" id="serviceType" required value={service} onChange={e=>setService(e.target.value)}>
            <option value="">Select a service</option>
            {services.map(s => <option key={s}>{s}</option>)}
          </select>
          {service.length > 24 && <span className="mt-1 block text-xs text-slate-400 sm:hidden">{service}</span>}
        </label>
        <label className={label}>Project requirements *
          <textarea className={input} name="message" id="message" required rows={4} maxLength={limits.message}
            placeholder="Describe your platform, workflow and desired outcome."/>
        </label>
        <p className="text-sm text-slate-400">Leave out passwords, API keys, account information and confidential trading rules. An NDA is available by mutual agreement.</p>
        <input name="website" className="sr-only" aria-hidden="true" tabIndex={-1} autoComplete="off" aria-label="Leave blank"/>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-slate-300">
          <input type="checkbox" required name="consent" className="mt-1 size-4 shrink-0 accent-blue-600"/>
          <span>I agree to the storage and use of my details and enquiry source for this request as described in the <a className="text-blue-400 underline" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>. *</span>
        </label>
      </fieldset>
      <div ref={challenge} id="enquiry-verification" className="w-full min-w-0 text-center leading-none"/>
      {error && <p role="alert" className="text-sm text-amber-300">{error}</p>}
      {verificationError && !busy && <p role="alert" className="text-sm text-amber-300">{verificationError}</p>}
      {!token && !busy && <button type="button" onClick={()=>{setError(''); refresh();}} className="text-sm text-blue-400">Retry verification</button>}
      <button className={button} id="submit-form-btn" disabled={busy || !token}>
        <Send size={17}/> {busy ? 'Submitting…' : token ? 'Submit enquiry' : needsRetry ? 'Verification required to retry' : 'Awaiting verification…'}
      </button>
    </form>}
  </>;
}
