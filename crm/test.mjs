import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulation } from './simulation.mjs';
import { handle } from './worker.mjs';
import { services, policy, selection } from '../src/enquiry.js';
const origin = 'https://algomarketplace.in';
test('reject unsigned, expired and replayed envelopes while permitting a fresh retry',async()=>{
  const sim=simulation();
  const first=await (await post(sim)).json();
  assert.ok(first.id);
  const send=contents=>JSON.parse(sim.script.doPost({postData:{contents}}));
  assert.deepEqual(send(sim.flags.envelope),{});
  const payload=JSON.stringify({time:Date.now()-180000,lead:input});
  assert.deepEqual(send(JSON.stringify({payload})),{});
  assert.deepEqual(send(JSON.stringify({payload,signature:sim.script.sign(payload)})),{});
  assert.deepEqual(await (await post(sim)).json(),first);
  assert.equal(sim.rows.length,2);
  assert.equal(sim.mail.length,1);
});
const input = {key:crypto.randomUUID(),token:'simulated',consent:true,version:policy,website:'',
  name:'=1+1',phone:'+1 202 555 0101',service:services[1],email:'demo@example.invalid',
  message:'@Synthetic',budget:'-200',landing:'/services',referrer:'example.invalid',utm_campaign:'Demo'};
function post(sim, patch={}, headers={}) {
  return sim.run(new Request(origin+'/api/enquiries',{method:'POST',headers:{
    Origin:origin,'Content-Type':'application/json','CF-Connecting-IP':'192.0.2.1',...headers
  },body:JSON.stringify({...input,...patch})}));
}
test('Worker uses manual redirects and only follows the Apps Script receipt by GET',async()=>{
  const {env}=simulation();
  for(const scenario of ['ok','challenge redirect','wrong host','second redirect']) {
    const steps=[];
    const send=async (url,opts)=>{
      steps.push([url,opts.method||'GET',opts.redirect,!!opts.body]);
      if(steps.length===1) return scenario==='challenge redirect' ?
        Response.redirect('https://example.invalid/') :
        Response.json({success:true,hostname:'algomarketplace.in',action:'enquiry'});
      if(steps.length===2) return Response.redirect(scenario==='wrong host' ?
        'https://example.invalid/' : 'https://script.googleusercontent.com/result',303);
      return scenario==='second redirect' ? Response.redirect('https://example.invalid/') :
        Response.json({id:'AM-0123456789ABCDEF'});
    };
    const res=await post({run:req=>handle(req,env,send)});
    assert.equal(res.status,scenario==='ok'?200:503);
    const count=scenario==='challenge redirect'?1:scenario==='wrong host'?2:3;
    assert.deepEqual(steps,[
      ['https://challenges.cloudflare.com/turnstile/v0/siteverify','POST','manual',true],
      [env.CRM_URL,'POST','manual',true],
      ['https://script.googleusercontent.com/result','GET','manual',false]
    ].slice(0,count));
  }
});
test('literal RAW row, replay, duplicate key collision, repeated brief and single notification', async()=>{
  const sim=simulation();
  const [a,b]=await Promise.all([post(sim),post(sim)]);
  const {id}=await a.json();
  assert.match(id,/^AM-[A-F0-9]{16}$/);
  assert.deepEqual(await b.json(),{id});
  assert.deepEqual(await (await post(sim,{key:crypto.randomUUID()})).json(),{id});
  assert.equal((await post(sim,{message:'different'})).status,409);
  assert.equal(sim.rows.length,2);
  const row=sim.rows[1];
  assert.equal(row.length,29);
  assert.deepEqual(row.slice(2,8),['=1+1','+12025550101',input.email,input.service,'-200','@Synthetic']);
  assert.equal(row[18],'New');
  assert.equal(row[17],policy);
  assert.equal(row[23],'Sent');
  assert.equal(sim.mail.length,1);
  for(const v of [id,...row.slice(2,8)]) assert(sim.mail[0].body.includes(v));
});
test('consent, validation, spam and size rejection',async()=>{
  for(const patch of [{consent:false},{version:'old'},{phone:'123'},{service:'other'},{name:' '},
    {message:''},{email:'bad'},{website:'spam'},{key:'bad'},{message:'x'.repeat(1801)}]){
    assert.equal((await post(simulation(),patch)).status,400);
  }
  assert.equal((await post(simulation(),{message:'x'.repeat(17000)})).status,413);
  assert.equal((await post(simulation(),{},{Origin:'https://example.invalid'})).status,403);
  assert.equal((await post(simulation(),{},{'Content-Type':'text/plain'})).status,415);
  const sim=simulation();
  for(let i=0;i<6;i++) assert.equal((await post(sim,{token:'bad'})).status,403);
  assert.equal((await post(sim)).status,429);
  assert.equal(sim.rows.length,1);
});
test('Turnstile scope, backend authentication and storage outage fail closed',async()=>{
  for(const flag of ['hostname','action','sheet','secret']){
    const sim=simulation();
    if(flag==='secret') sim.env.CRM_SECRET='X'.repeat(44);
    else sim.flags[flag]=true;
    assert.equal((await post(sim)).status,['hostname','action'].includes(flag)?403:503);
    assert.equal(sim.rows.length,1);
    assert.equal(sim.mail.length,0);
  }
});
test('lost response recovers saved reference',async()=>{
  const sim=simulation();
  sim.flags.lost=true;
  assert.equal((await post(sim)).status,503);
  sim.flags.lost=false;
  assert.equal((await (await post(sim)).json()).id,sim.rows[1][0]);
  assert.equal(sim.mail.length,1);
});
test('pre-send quota outage, bounded retries and uncertain delivery',async()=>{
  for(const recover of [true,false]){
    const sim=simulation();
    sim.flags.quota=true;
    assert.equal((await post(sim)).status,200);
    assert.equal(sim.rows[1][23],'Retry');
    sim.flags.quota=!recover;
    for(let i=0;i<5;i++)sim.script.retryNotifications();
    assert.equal(sim.rows[1][23],recover?'Sent':'Review');
    assert.equal(sim.rows[1][24],recover?2:3);
    assert.equal(sim.mail.length,recover?1:0);
    sim.rows[1][23]='Sending';
    sim.flags.quota=false;
    sim.script.retryNotifications();
    assert.equal(sim.mail.length,recover?1:0);
  }
});
test('reverification after a lost receipt stores one lead and sends one notification',async()=>{
  const sim=simulation();
  sim.flags.tokens=new Set(['first','refreshed','another-tab']);
  assert.equal((await post(sim,{token:'expired'})).status,403);
  assert.equal(sim.rows.length,1);
  assert.equal(sim.mail.length,0);
  sim.flags.lost=true;
  assert.equal((await post(sim,{token:'first'})).status,503);
  sim.flags.lost=false;
  assert.equal((await post(sim,{token:'first'})).status,403);
  const [a,b]=await Promise.all([
    post(sim,{token:'refreshed'}),
    post(sim,{token:'another-tab',key:crypto.randomUUID()})
  ]);
  const id=sim.rows[1][0];
  assert.deepEqual(await a.json(),{id});
  assert.deepEqual(await b.json(),{id});
  sim.script.retryNotifications();
  sim.script.retryNotifications();
  assert.equal(sim.rows.length,2);
  assert.equal(sim.rows[1][23],'Sent');
  assert.equal(sim.rows[1][24],1);
  assert.equal(sim.mail.length,1);
});
test('legacy links and optional details',async()=>{
  assert.equal(selection('MT4/MT5 Expert Advisor Development'),services[1]);
  assert.equal(selection('OpenAlgo Integration'),services[3]);
  assert.equal((await post(simulation(),{email:'',budget:''})).status,200);
});

test('immediate send independent of SpreadsheetApp read cache',async()=>{
  const sim=simulation();
  sim.script.SpreadsheetApp.openById=()=>{throw Error('stale')};
  assert.equal((await post(sim)).status,200);
  assert.equal(sim.rows[1][23],'Sent');
  assert.equal(sim.mail.length,1);
});
test('missing append echo and failed claim are recovered before any send',async()=>{
  for(const fault of [{noEcho:true},{failStatus:'Sending'}]){
    const sim=simulation();
    Object.assign(sim.flags,fault);
    assert.equal((await post(sim)).status,200);
    assert.equal(sim.mail.length,0);
    assert.equal(sim.rows[1][23],'Pending');
    sim.flags.failStatus=null;
    sim.script.retryNotifications();
    sim.script.retryNotifications();
    assert.equal(sim.mail.length,1);
    assert.equal(sim.rows[1][23],'Sent');
  }
});
test('unknown handoff, final write failure and lost acknowledgements never repeat mail',async()=>{
  for(const [fault,state,count] of [[{ambiguous:true},'Review',1],[{failStatus:'Sent'},'Sending',1],
    [{lostAck:'Sent'},'Sent',1],[{lostAck:'Sending'},'Sending',0]]){
    const sim=simulation();
    Object.assign(sim.flags,fault);
    assert.equal((await post(sim)).status,200);
    await post(sim);
    await post(sim,{key:crypto.randomUUID()});
    for(let i=0;i<4;i++)sim.script.retryNotifications();
    assert.equal(sim.mail.length,count);
    assert.equal(sim.rows.length,2);
    assert.equal(sim.rows[1][23],state);
    assert.equal(sim.rows[1][24],1);
  }
});
