// Optional offline Chrome test. See GA4.md for the isolated build and test dependency.
import {chromium} from '../node_modules/.ga4-qa/node_modules/playwright-core/index.mjs';
import {existsSync,mkdirSync,writeFileSync} from 'node:fs';
import {id} from './ga4-config.mjs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {demos} from '../src/seo.js';
process.env.TEMP=process.env.TMP=process.env.TMPDIR=resolve('node_modules/.ga4-qa');
const origin='https://algomarketplace.in';
const b=await chromium.launch({channel:'chrome',headless:true});
try{
const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});
const errors=[],requests=[];
await c.route('**/*',async r=>{
 const req=r.request(), u=new URL(req.url());
 if (u.hostname==='www.googletagmanager.com'){
  requests.push([req.url(),req.headers().referer]);
  return r.fulfill({contentType:'text/javascript',body:'window.fixtureLoaded = true;document.cookie="_ga=local;path=/;secure";document.cookie="_ga_TEST=local;domain=algomarketplace.in;path=/;secure"'});
 }
 if(u.origin!==origin||req.method()!=='GET')return r.abort();
 if(u.pathname==='/api/enquiries') return r.fulfill({status:503,json:{}});
 let path='dist'+(u.pathname==='/'?'/index':u.pathname);
 if(!existsSync(path))path+='.html';
 if(existsSync(path))return r.fulfill({path});
 return r.fulfill({status:404,body:''});
});
const p=await c.newPage();
p.setDefaultTimeout(6000);
p.on('pageerror',e=>errors.push(e.name));
async function open(path){await p.goto(origin+path,{waitUntil:'load'});await p.waitForTimeout(500)}
const events=()=>p.evaluate(()=>Array.from(document.querySelector('iframe[title="Optional analytics"]')?.contentWindow?.dataLayer||[],a=>Array.from(a)));
const names=async()=> (await events()).filter(x=>x[0]==='event').map(x=>x[1]);
const choice=label=>p.getByRole('button',{name:label,exact:true}).click();
const settings=()=>p.locator('[data-analytics-settings]').click();
const review=process.env.GA4_REVIEW==='true';
if(review) mkdirSync('audit_reports/ga4-review',{recursive:true});
for(const width of [1440,320,360,430,390]){
 await p.setViewportSize({width,height:width===1440?900:844});
 await open('/');
 const dialog=p.locator('#am-analytics-choice');
 const bounds=await dialog.boundingBox();
 assert.ok(bounds && bounds.x>=0 && bounds.y>=0 && bounds.x+bounds.width<=width &&
   bounds.y+bounds.height<=p.viewportSize().height);
 const buttons=dialog.getByRole('button');
 assert.equal(await buttons.count(),2);
 for(const option of await buttons.all()){
   const rect=await option.boundingBox();
   assert.ok(rect.height>=44 && rect.x>=0 && rect.x+rect.width<=width);
 }
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 if(review && [390,1440].includes(width)) await p.screenshot({path:'audit_reports/ga4-review/consent-'+width+'.png',animations:'disabled'});
}
if(review){
 await open('/privacy-policy');
 const policy=await p.locator('main').innerText();
 assert.ok(policy.includes('180 days') && policy.includes('12 months'));
 writeFileSync('audit_reports/ga4-review/privacy-policy.txt',policy.slice(policy.indexOf('\n')+1,policy.lastIndexOf('Contact a developer')).trim()+'\n');
}
console.log('Consent layout passed at 320, 360, 390, 430 and 1440px');
await open('/?utm_source=chatgpt.com&utm_campaign=pricing&email=never%40example.test#secret');
assert.equal(requests.length,0);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
await choice('Decline'); await p.reload();await p.waitForTimeout(200);
const remaining=await p.evaluate(()=>JSON.parse(localStorage.getItem('am.analytics.v1')).expires-Date.now());
assert.ok(remaining<=180*86400000 && remaining>180*86400000-60000);
assert.equal(requests.length,0);
assert.equal(await p.locator('dialog').count(),0);
await settings(); await choice('Allow analytics');await p.waitForTimeout(400);
assert.equal(requests.length,1);
assert.equal(new URL(requests[0][0]).searchParams.get('id'),id);
assert.equal(requests[0][1],undefined);
assert.deepEqual(await names(),['page_view','ai_referral']);
const commands=await events();
assert.equal(commands[1][0],'set');
assert.equal(commands[1][1].send_page_view,false);
assert.equal(commands[1][1].cookie_domain,'none');
assert.equal(commands[2][0],'js');
const configs=commands.filter(x=>x[0]==='config');
assert.equal(configs.length,1);
assert.equal(configs[0][1],id);
assert.equal(configs[0][2].send_page_view,false);
assert.equal(configs[0][2].allow_google_signals,false);
assert.equal(configs[0][2].allow_ad_personalization_signals,false);
for(const key of ['ad_storage','ad_personalization','ad_user_data'])assert.equal(commands[0][2][key],'denied');
await p.locator('#hero-primary-cta').click();
await p.locator('#contact-form').waitFor();await p.waitForTimeout(350);
await p.locator('#contact-form input[name=name]').fill('Sensitive Name');
await p.locator('#contact-form input[name=phone]').fill('+12025550101');
await p.locator('#contact-form textarea').fill('private strategy');
await p.evaluate(()=>{
 window.dispatchEvent(new Event('am:page'));
 window.dispatchEvent(new Event('am:confirmed'));
 document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()},true);
});
assert.deepEqual(await names(),['page_view','ai_referral','free_consultation_click','page_view','form_start']);
await p.locator('main a[href^="mailto:"]').first().click();
await p.locator('main a[href^="https://wa.me/"]').first().click();
// Offline receipt markup only. No submission, challenge or CRM calls.
await p.evaluate(()=>{const node=document.createElement('section');node.id='enquiry-receipt';node.innerHTML='<strong>AM-0123456789ABCDEF</strong>';document.body.append(node);for(let i=0;i<2;i++)window.dispatchEvent(new Event('am:confirmed'))});
await p.waitForTimeout(300);
assert.deepEqual((await names()).slice(5),['email_click','whatsapp_click','generate_lead']);
assert.doesNotMatch(JSON.stringify(await events()),/Sensitive|private|@|secret|AM-|5550101|wa\.me|never|mailto|ref=/i);
console.log('consent, SPA, clicks, redaction, start, missing and repeated receipt passed');
await open('/contact');
await p.evaluate(()=>{const node=document.createElement('section');node.id='enquiry-receipt';node.innerHTML='<strong>AM-0123456789ABCDEF</strong>';document.body.append(node);window.dispatchEvent(new Event('am:confirmed'))});
await p.waitForTimeout(200);
assert.deepEqual(await names(),['page_view']);
await open('/pricing');
assert.deepEqual(await names(),['page_view','pricing_view']);
await p.evaluate(()=>document.addEventListener('click',e=>e.preventDefault(),true));
await p.locator('#pricing-hero-consultation-btn').click();
assert.deepEqual((await names()).slice(2),['whatsapp_click','free_consultation_click']);
await p.setViewportSize({width:1440,height:900});
for(const [path,demo] of Object.entries(demos)){
 await open(path);assert.deepEqual(await names(),['page_view','demo_view']);
 assert.equal((await events()).at(-1)[2].demo_name,demo.title);
}
console.log('pricing and eight individual demo views passed');
await settings();await choice('Decline');
assert.equal((await c.cookies()).filter(x=>x.name.startsWith('_ga')).length,0);
const total=requests.length;await open('/contact');assert.equal(total,requests.length);
await settings();await choice('Allow analytics');await p.waitForTimeout(400);
const count=requests.length;
await open('/?utm_source=synthetic');await open('/pricing');assert.equal(count,requests.length);
await p.evaluate(()=>sessionStorage.clear());
await p.addInitScript(()=>{window.dataLayer=[]});
await open('/portfolio');assert.equal(count,requests.length);
console.log('revocation, consent persistence and synthetic exclusion passed','page errors',errors);
assert.deepEqual(errors,[]);
}finally{await b.close()}
