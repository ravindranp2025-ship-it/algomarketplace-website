// Compiled into a separate first-party module by prerender.mjs only after approval.
// Do not copy URL parameters, link text, form data or arbitrary referrers into events.
const preference = 'am.analytics.v1';
const receipts = 'am.counted.v1';
const optOut = 'am.exclude';
const lifetime = 180 * 86400000;
const sources = ['google','bing','yahoo','duckduckgo','youtube','facebook','instagram',
  'linkedin','x','twitter','whatsapp','newsletter','chatgpt','gemini','perplexity','copilot'];
const engines = {
  'chatgpt.com':'chatgpt','chat.openai.com':'chatgpt','gemini.google.com':'gemini',
  'perplexity.ai':'perplexity','copilot.microsoft.com':'copilot',
  'google.com':'google','google.co.in':'google','bing.com':'bing','duckduckgo.com':'duckduckgo',
  'youtube.com':'youtube','linkedin.com':'linkedin','instagram.com':'instagram',
  'facebook.com':'facebook','t.co':'twitter','x.com':'x','yahoo.com':'yahoo'
};

export function attribution(search, referrer) {
  const params = new URLSearchParams(search);
  let host = '';
  try { host = new URL(referrer).hostname; } catch { /* direct visit */ }
  const domain = Object.keys(engines).find(d => host === d || host.endsWith('.'+d));
  const ref = domain ? 'https://'+domain+'/' : '';
  const pick = (key, allowed) => {
    const value = (params.get('utm_'+key) || '').toLowerCase();
    return allowed.includes(value) ? value : undefined;
  };
  const source = pick('source',sources) || engines[pick('source',Object.keys(engines))] || engines[domain];
  const fields = {};
  if (source) {
    fields.campaign_source = source;
    fields.campaign_medium = pick('medium',['organic','referral','social','email','cpc','paid_social','messaging']) ||
      (['google','bing','yahoo','duckduckgo'].includes(source) ? 'organic' : 'referral');
    for (const [key,allowed] of Object.entries({
      campaign:['launch','portfolio','pricing','consultation','algo_development','demos','services'],
      content:['header','footer','banner','bio','post','video'],
      term:['tradetron','python','mt5','nifty','dashboard']
    })) {
      const value = pick(key,allowed);
      if (value) fields['campaign_'+(key==='campaign'?'name':key)] = value;
    }
  }
  return {ref, fields};
}

export function actionNames(link) {
  const events = [];
  if (link.protocol === 'https:' && link.hostname === 'wa.me') events.push('whatsapp_click');
  if (link.protocol === 'mailto:' && link.pathname.toLowerCase() === 'dev@algomarketplace.in') events.push('email_click');
  if (['hero-primary-cta','pricing-hero-consultation-btn','pricing-bottom-consultation-btn'].includes(link.id) ||
      link.id.startsWith('pricing-whatsapp-btn-')) events.push('free_consultation_click');
  return events;
}

function choice() {
  try {
    const saved = JSON.parse(localStorage.getItem(preference));
    if (saved?.expires > Date.now() && ['yes','no'].includes(saved.value)) return saved.value;
  } catch { /* Storage blocked: no analytics. */ }
  return null;
}

function forget() {
  try { localStorage.removeItem(receipts); } catch { /* storage unavailable */ }
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (/^_ga(?:_[a-zA-Z0-9]+)?$/.test(name)) {
      document.cookie = name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      document.cookie = name+'=; Max-Age=0; Path=/; Domain='+location.hostname+'; Secure; SameSite=Lax';
    }
  }
}

function showChoice(decide) {
  const dialog = document.createElement('dialog');
  dialog.id = 'am-analytics-choice';
  dialog.setAttribute('aria-label','Optional analytics');
  dialog.style.cssText = 'position:fixed;inset:auto auto max(10px,env(safe-area-inset-bottom)) 50%;transform:translateX(-50%);z-index:2147483646;margin:0;width:min(540px,calc(100vw - 20px));max-height:80dvh;overflow:auto;padding:0;border:1px solid #43516a;border-radius:14px;background:#131722;color:#f8fafc;box-shadow:0 10px 36px #0008';
  const panel = document.createElement('div');
  dialog.append(panel);
  const root = panel.attachShadow({mode:'open'});
  root.innerHTML = `<style>
    section{padding:14px;font:14px/1.4 Inter,system-ui,sans-serif}strong{font-size:16px}
    p{margin:6px 0 12px;color:#cbd5e1}a{color:#79bdff}div{display:flex;gap:10px;flex-wrap:wrap}
    button{flex:1 1 122px;cursor:pointer;min-height:44px;background:#203459;color:white;border:1px solid #6099ef;border-radius:8px;font:600 14px system-ui}
    button:hover,button:focus-visible{background:#2350a9}
    </style><section><strong>Optional analytics</strong>
    <p>Allow Google Analytics cookies to measure visits and enquiries? We remember your choice for up to 180 days. Change it anytime in Analytics settings. <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy policy</a></p>
    <div><button type="button" value="no">Decline</button><button type="button" value="yes">Allow analytics</button></div></section>`;
  root.querySelectorAll('button').forEach(button => button.onclick = event => {
    if (event.isTrusted) decide(button.value);
  });
  document.body.append(dialog);
  dialog.setAttribute('open','');
  return dialog;
}

export function start({id,origin,pages,demos,framePath}) {
  if (location.origin !== origin || window !== window.top || window.__amMetrics ||
      !/^G-[A-Z0-9]{6,20}$/.test(id) || window.gtag || window.dataLayer || window.google_tag_manager ||
      document.querySelector('script[src*="googletagmanager.com"]')) return;
  window.__amMetrics = true;
  const params = new URLSearchParams(location.search);
  try {
    if (params.get('analytics') === 'off' || /^(synthetic|test|qa)$/i.test(params.get('utm_source')) ||
        params.has('trial')) sessionStorage.setItem(optOut,'1');
    if (sessionStorage.getItem(optOut) || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
    localStorage.getItem(preference);
  } catch { return; }

  let dialog,frame,send,queue=[],current='',previous='',initial=true;
  const forms = new WeakSet();
  const counted = new Set();
  const {ref,fields} = attribution(location.search,document.referrer);
  const allowed = () => choice()==='yes' && !!frame;
  const path = () => Object.hasOwn(pages,location.pathname) ? location.pathname : '';
  function emit(name,extra={}) {
    if (!allowed() || !current) return;
    const event = [name,{page_location:origin+current,page_title:pages[current],
      page_referrer:previous,...extra}];
    if (send) send(...event);
    else if (queue.length < 80) queue.push(event);
  }
  function visit() {
    if (!allowed() || current === path()) return;
    previous = current ? origin+current : initial ? ref : '';
    current = path();
    if (!current) return;
    emit('page_view',initial ? fields : {});
    if (initial && ['chatgpt','gemini','copilot','perplexity'].includes(fields.campaign_source)) {
      emit('ai_referral',{engine:fields.campaign_source});
    }
    initial = false;
    if (current === '/pricing') emit('pricing_view');
    if (Object.hasOwn(demos,current)) emit('demo_view',{demo_name:demos[current]});
  }
  function enable() {
    if (frame || !path() || choice()!=='yes') return;
    // Keep the tag in a clean document without the CRM DOM, link URLs or query strings.
    const child = document.createElement('iframe');
    child.hidden = true;
    child.setAttribute('aria-hidden','true');
    child.title = 'Optional analytics';
    child.referrerPolicy = 'no-referrer';
    child.src = framePath;
    child.onload = () => {
      if (child !== frame || !allowed() || send) return;
      const w = child.contentWindow;
      if (w.location.pathname !== framePath) return;
      w.dataLayer = [];
      w.gtag = function(){ w.dataLayer.push(arguments); };
      const tag = w.gtag;
      tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',
        ad_user_data:'denied',ad_personalization:'denied'});
      const options={send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,
        allow_enhanced_conversions:false,cookie_domain:'none',cookie_expires:lifetime/1000,
        cookie_update:false,page_location:origin+current,page_title:pages[current],page_referrer:ref,...fields};
      // Apply before tag initialization as well as at stream level. Otherwise the
      // initial automatic hit can report the empty frame and set domain cookies.
      tag('set',options);
      tag('js',new Date());
      tag('config',id,options);
      send = (name,data) => tag('event',name,{...data,send_to:id});
      for (const event of queue) send(...event);
      queue=[];
      const script = w.document.createElement('script');
      script.referrerPolicy='no-referrer';
      script.src='https://www.googletagmanager.com/gtag/js?id='+id;
      w.document.head.append(script);
    };
    frame=child;
    document.body.append(frame);
    visit();
  }
  function stop() {
    if (frame) {
      frame.contentWindow['ga-disable-'+id] = true;
      frame.remove();
    }
    frame=send=null;
    current=previous='';
    queue=[];
    forget();
  }
  function decide(value) {
    try { localStorage.setItem(preference,JSON.stringify({value,expires:Date.now()+lifetime})); }
    catch { dialog?.remove();dialog=null;stop();return; }
    dialog?.remove();
    dialog=null;
    if (value==='yes') enable();
    else stop();
  }
  function open() {
    if (!dialog) dialog=showChoice(decide);
    dialog.firstElementChild.shadowRoot.querySelector('button').focus({preventScroll:true});
  }
  function sync() {
    if (choice()==='yes') enable();
    else if (frame) stop();
    if (choice() && dialog) { dialog.remove();dialog=null; }
    if (!choice() && !dialog) dialog=showChoice(decide);
  }
  window.addEventListener('storage',e=>{
    if (e.key===preference || e.key===null) sync();
  });
  window.addEventListener('pageshow',sync);
  document.addEventListener('visibilitychange',()=>{
    if (document.visibilityState==='visible' && !choice()) sync();
  });
  window.addEventListener('am:page',()=>{enable();visit();});
  document.addEventListener('click',e=>{
    if (e.target.closest?.('[data-analytics-settings]')) return open();
    if (!e.isTrusted || !allowed()) return;
    const a=e.target.closest?.('a[href]');
    if (a) for (const name of actionNames(a)) emit(name);
  },true);
  document.addEventListener('input',e=>{
    const form=e.target.form;
    if (!e.isTrusted || !allowed() || form?.id!=='contact-form' ||
        !['name','phone','email','budget','service','message'].includes(e.target.name) || forms.has(form)) return;
    forms.add(form);
    emit('form_start');
  },true);
  window.addEventListener('am:confirmed',async()=>{
    const reference=document.querySelector('#enquiry-receipt strong')?.textContent;
    if (!allowed() || current!=='/contact' || !/^AM-[A-F0-9]{16}$/.test(reference) || counted.has(reference)) return;
    counted.add(reference);
    try {
      // The digest stays in this browser. Neither it nor the reference is an event parameter.
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(reference));
      const localKey=Array.from(new Uint8Array(hash)).join('.');
      if (!allowed() || current!=='/contact') return;
      const seen=JSON.parse(localStorage.getItem(receipts)||'[]');
      if (seen.includes(localKey)) return;
      localStorage.setItem(receipts,JSON.stringify([...seen.slice(-19),localKey]));
      emit('generate_lead');
    } catch { /* A tracking failure must never affect the receipt. */ }
  });
  const style=document.createElement('style');
  style.textContent='[data-analytics-settings]{display:inline-block!important;color:inherit;background:none;border:none;padding:0;cursor:pointer;font:inherit;text-decoration:underline}';
  document.head.append(style);
  if (!choice()) dialog=showChoice(decide);
  else sync();
}
