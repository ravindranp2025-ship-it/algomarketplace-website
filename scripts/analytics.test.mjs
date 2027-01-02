import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { attribution, actionNames } from '../src/tracking.js';
import { demos, pages } from '../src/seo.js';
import { approved } from './ga4-config.mjs';

test('attribution emits only predefined campaign values and safe referrer origins',()=>{
  const data=attribution('?utm_source=chatgpt.com&utm_medium=referral&utm_campaign=pricing&utm_term=python&utm_content=header&email=private','https://chatgpt.com/c/private');
  assert.deepEqual(data,{ref:'https://chatgpt.com/',fields:{campaign_source:'chatgpt',
    campaign_medium:'referral',campaign_name:'pricing',campaign_term:'python',campaign_content:'header'}});
  assert.deepEqual(attribution('?utm_source=a%40example.com&utm_campaign=secret','https://untrusted.invalid/1234'),{ref:'',fields:{}});
  assert.deepEqual(attribution('?utm_source=bing&utm_id=123&utm_campaign=Customer&utm_content=Private','').fields,
    {campaign_source:'bing',campaign_medium:'organic'});
  assert.equal(attribution('','https://www.google.co.in/search?q=sensitive').ref,'https://google.co.in/');
});
test('clicks use fixed categories only',()=>{
  const events=(url,id='')=>actionNames(Object.assign(new URL(url),{id}));
  assert.deepEqual(events('https://wa.me/000?text=private'),['whatsapp_click']);
  assert.deepEqual(events('https://wa.me/000?text=private','pricing-whatsapp-btn-1'),['whatsapp_click','free_consultation_click']);
  assert.deepEqual(events('https://algomarketplace.in/contact','hero-primary-cta'),['free_consultation_click']);
  assert.deepEqual(events('mailto:dev@algomarketplace.in?subject=secret'),['email_click']);
  assert.deepEqual(events('mailto:other@example.invalid'),[]);
  assert.deepEqual(events('https://wa.me.example.org/'),[]);
});
test('built routes have a single consent controller or none when disabled',()=>{
  const enabled=approved;
  for(const route of [...Object.keys(pages),...Object.keys(demos),'/404']) {
    const html=readFileSync('dist'+(route==='/'?'/index':route)+'.html','utf8');
    assert.equal((html.match(/src="\/assets\/measurement-[a-f0-9]+\.js"/g)||[]).length,
      enabled&&route!=='/404'?1:0,route);
    assert.doesNotMatch(html,/googletagmanager\.com|google-analytics\.com/);
  }
});
