import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { origin, key, keyLocation, endpoint, changes, fingerprint, localSnapshot,
  liveSnapshot, payload, submit, urls } from './indexnow.mjs';
import { ledger, successful } from './indexnow-release.mjs';

const after = localSnapshot();
const home = origin + '/';
const before = {pages:{}};
const mock = async url => new Response(readFileSync('dist/' + (url === home ? 'index.html' :
  url.slice(home.length) + (url.endsWith('.txt') || url.endsWith('.xml') ? '' : '.html'))));

test('built key and all current canonical URLs match the production reader',async()=>{
  assert.match(key,/^[a-f0-9]{32}$/);
  assert.equal((await mock(keyLocation)).status,200);
  assert.deepEqual(await liveSnapshot({},mock),after);
  assert.equal(Object.keys(after).length,23);
});

test('only a successful Cloudflare check for the exact commit qualifies',()=>{
  const c={app:{id:85455},name:'Workers Builds: algomarketplace-website',
    head_sha:'abc',status:'completed',conclusion:'success'};
  assert.ok(successful(c,'abc'));
  for (const patch of [{app:{id:1}},{name:'preview'},{head_sha:'xyz'},{status:'in_progress'},{conclusion:'failure'}]) {
    assert.ok(!successful({...c,...patch},'abc'));
  }
});

test('wrong key, incomplete sitemap and noncanonical pages fail closed',async()=>{
  await assert.rejects(liveSnapshot({},()=>new Response('invalid')),/key mismatch/);
  await assert.rejects(liveSnapshot({},u=>u===keyLocation?mock(u):new Response('<urlset></urlset>')),/sitemap/);
  assert.throws(()=>urls('<url><loc>https://other.example/</loc></url></urlset>'));
  assert.throws(()=>fingerprint(home,'<html></html>'));
  assert.throws(()=>payload([home,home]));
  assert.throws(()=>payload([home+'?secret=invalid']));
});

test('only new, updated and confirmed deleted URLs are included',async()=>{
  const removed=home+'removed';
  const prior={...after,[home]:'old',[removed]:'gone'};
  delete prior[home+'pricing'];
  assert.deepEqual(changes(prior,after),[home,home+'pricing',removed]);
  const verify=status=>liveSnapshot(prior,u=>u===removed?new Response('',{status}):mock(u));
  assert.deepEqual(await verify(404),after);
  await assert.rejects(verify(200),/Removal unconfirmed/);
  await assert.rejects(verify(503),/Removal unconfirmed/);
});

test('bundle cache busting does not dirty every page',()=>{
  const html=readFileSync('dist/index.html','utf8');
  const updated=html.replace(/\/assets\/index-[\w-]+\.js/,'/assets/index-new.js');
  assert.notEqual(updated,html);
  assert.equal(fingerprint(home,updated),after[home]);
  assert.notEqual(fingerprint(home,html.replace('<title','<!-- change --><title')),after[home]);
});

for (const status of [200,202]) test('one batch and no repeat after HTTP '+status,async()=>{
  let state=before, calls=0;
  const run=()=>submit({state,after,save:s=>{state=s},request:async (url,opts)=>{
    assert.equal(url,endpoint);
    assert.equal(opts.method,'POST');
    assert.deepEqual(JSON.parse(opts.body),payload(Object.keys(after)));
    assert.ok(state.pending);
    calls++;
    return new Response('',{status});
  }});
  assert.equal((await run()).status,status);
  assert.equal((await run()).result,'unchanged');
  assert.equal(calls,1);
});

test('429 respects Retry-After and keeps last accepted fingerprints',async()=>{
  let state=before,calls=0;
  const run=()=>submit({state,after,now:()=>100,save:s=>{state=s},request:async()=>{
    calls++;
    return new Response('',{status:429,headers:{'Retry-After':'7200'}});
  }});
  await assert.rejects(run(),/HTTP 429/);
  assert.equal(state.retryAt,7200100);
  assert.deepEqual(state.pages,{});
  await assert.rejects(run(),/Cooldown/);
  assert.equal(calls,1);
});

test('lost response blocks automatic resubmission',async()=>{
  let state=before,calls=0;
  const run=()=>submit({state,after,save:s=>{state=s},request:async()=>{calls++;throw Error('timeout')}});
  await assert.rejects(run(),/timeout/);
  await assert.rejects(run(),/uncertain/);
  assert.equal(calls,1);
});

test('durable notes survive fresh runners without creating a deployment branch',async()=>{
  const root=process.cwd();
  const tmp=mkdtempSync(resolve(root,'dist/indexnow-test-'));
  const cmd=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
  try {
    process.chdir(tmp);
    cmd('init','--quiet','--bare','store.git');
    const remote=resolve(tmp,'store.git');
    const state={pages:after};
    for(const dir of ['first','next']){
      cmd('init','--quiet',dir);
      process.chdir(resolve(tmp,dir));
      cmd('remote','add','origin',remote);
      const notes=ledger('abc');
      if(dir==='first'){
        await notes.save({pages:{},pending:[home]});
        await notes.save(state);
      }else assert.deepEqual(notes.state.pages,after);
      assert.equal(cmd('ls-remote','--heads','origin'),'');
      process.chdir(tmp);
    }
  } finally {
    process.chdir(root);
    rmSync(tmp,{recursive:true,force:true});
  }
});
