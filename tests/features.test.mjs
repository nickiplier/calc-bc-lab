/* Other features that must keep working next to the Tutor. */
import assert from 'node:assert/strict';import {openApp,sleep} from './page.mjs';
test('"What to do next" helper shows on Today',async()=>{const p=await openApp({hash:'#today'});const t=p.$('#app').textContent;
  assert.ok(p.w.nextSteps().length>0);assert.match(t,/next/i);assert.deepEqual(p.errors,[]);p.close()});
test('/ opens search and ? opens the key list, from any tab',async()=>{const p=await openApp({hash:'#tutor'});
  p.key(p.d.body,'/');assert.equal(p.$('#srch').open,true);p.$('#srch').close();
  p.key(p.d.body,'?');assert.equal(p.$('#keys').open,true);p.$('#keys').close();
  const q=p.$('#sq');assert.ok(q);assert.deepEqual(p.errors,[]);p.close()});
test('search finds a topic',async()=>{const p=await openApp({hash:'#today'});p.key(p.d.body,'/');const q=p.$('#sq');q.value='integral';q.dispatchEvent(new p.w.Event('input',{bubbles:true}));await sleep(400);
  assert.ok(p.$$('#sres button').length>0);p.close()});
test('the scratch pad opens on a practice question and closes with Esc',async()=>{const p=await openApp({hash:'#practice'});await sleep(30);
  const start=p.$$('#app button').find(b=>b.textContent.trim()==='Start');assert.ok(start,'Start button');start.click();await sleep(60);
  assert.ok(p.$('[data-sk]'),'a question with a scratch pad is open');p.key(p.d.body,'s');await sleep(30);
  assert.ok(p.d.body.classList.contains('padmode'),'pad opened with S');p.key(p.d.body,'Escape');await sleep(30);
  assert.ok(!p.d.body.classList.contains('padmode'),'pad closed with Esc');assert.deepEqual(p.errors,[]);p.close()});
