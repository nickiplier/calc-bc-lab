/* The Tutor: phone typing, the three modes, no example questions, AI off and AI on. */
import assert from 'node:assert/strict';import {openApp,sleep} from './page.mjs';

for(const theme of ['light','dark'])for(const width of [375,1280])
test(`every tab opens with no errors or KaTeX errors (${theme}, ${width}px)`,async()=>{const p=await openApp({theme,width});
  for(const h of ['#today','#learn','#formulas','#practice','#tutor','#course']){await p.go(h);assert.equal(p.katexErrors(),0,'KaTeX error on '+h)}
  assert.deepEqual(p.errors,[]);p.close()});

test('phone keyboard typing works in the question box (letters, numbers, x^2, sqrt(x))',async()=>{const p=await openApp({width:375,hash:'#tutor'});
  const ta=p.$('#ta');assert.ok(ta,'text box exists');assert.equal(ta.tagName,'TEXTAREA');assert.ok(!ta.disabled&&!ta.readOnly,'box can be typed in');
  assert.equal(p.$('[contenteditable]'),null,'no special math box');assert.equal(p.$('.mq-editable-field'),null,'no MathQuill box');
  await p.typePhone(ta,'Find the derivative of x^2 + sqrt(x) and 3x/4');
  assert.equal(ta.value,'Find the derivative of x^2 + sqrt(x) and 3x/4');
  const pv=p.$('#tprev');assert.ok(!pv.hidden,'preview shows');assert.ok(pv.querySelector('.katex'),'math drawn in the preview');
  assert.match(pv.textContent,/derivative/);assert.ok(pv.querySelector('.katex .sqrt'),'square root drawn');assert.equal(p.katexErrors(),0);
  const vis=pv.cloneNode(true);for(const x of vis.querySelectorAll('.katex-mathml'))x.parentNode.removeChild(x);assert.equal(vis.textContent.includes('\\'),false,'no LaTeX code shown');
  assert.deepEqual(p.errors,[]);p.close()});

test('plain words show no preview, and typing / or ? in the box does not open search or the key list',async()=>{const p=await openApp({hash:'#tutor'});
  const ta=p.$('#ta');await p.typePhone(ta,'why does it work');assert.ok(p.$('#tprev').hidden);
  p.key(ta,'/');p.key(ta,'?');assert.equal(p.$('#srch').open,false);assert.equal(p.$('#keys').open,false);p.close()});

test('math helper buttons are optional and type plain text at the cursor',async()=>{const p=await openApp({width:375,hash:'#tutor'});
  const ta=p.$('#ta'),tog=p.$('#mtog');assert.ok(p.$('#mkp').hidden,'buttons start hidden');tog.click();assert.ok(!p.$('#mkp').hidden);
  await p.typePhone(ta,'2');p.$('#mkp [aria-label="square root"]').click();assert.equal(ta.value,'2sqrt()');assert.equal(ta.selectionStart,6,'cursor inside the brackets');
  await p.typePhone(ta,'x');assert.equal(ta.value,'2sqrt(x)');
  p.$('#mkp [data-kt="2"]').click();p.$('#mkp [aria-label="natural log"]').click();assert.match(ta.value,/ln\(\)/);
  assert.equal(p.$$('#mkp .mkey').length,12);tog.click();assert.ok(p.$('#mkp').hidden,'buttons hide again');p.close()});

test('there are 3 mode choices and they do not overlap',async()=>{const p=await openApp({ai:true,hash:'#tutor'});await sleep(30);
  const b=p.$$('[data-m]');assert.deepEqual(b.map(x=>x.textContent),['Teach me','Check my work','Quiz me']);
  assert.equal(b[0].getAttribute('aria-pressed'),'true','Teach me is the default');
  const descs=new Set();for(const x of b){x.click();await sleep(10);const d=p.$('.mdesc').textContent;assert.ok(d.length>20);descs.add(d)}
  assert.equal(descs.size,3,'each mode has its own meaning');
  const old=['Help me understand','Explain','Guide me','Teach me step by step'];assert.ok(!p.$$('[data-m]').some(x=>old.includes(x.textContent)),'old overlapping modes are gone');
  p.close()});

test('the example questions part is gone',async()=>{for(const ai of [false,true]){const p=await openApp({ai,hash:'#tutor'});await sleep(30);
  assert.equal(p.$$('[data-s]').length,0);assert.doesNotMatch(p.$('#app').textContent,/one of these|Try one of these|example question/i);p.close()}});

test('with AI off: a clear notice, typing still works, Send is off and nothing breaks',async()=>{const p=await openApp({width:375,hash:'#tutor'});
  assert.match(p.$('.aioff').textContent,/AI tutor is off/);assert.ok(p.$('#send').disabled);assert.ok(p.$$('[data-m]').every(x=>x.disabled));
  const ta=p.$('#ta');await p.typePhone(ta,'lim_(x→0) sin(3x)/x');p.key(ta,'Enter');await sleep(20);
  assert.equal(p.$$('.msg').length,0,'nothing sent');assert.equal(ta.value,'lim_(x→0) sin(3x)/x','text kept');assert.ok(p.$('#tprev .katex'));
  assert.equal(p.katexErrors(),0);assert.deepEqual(p.errors,[]);p.close()});

test('with AI on: a typed question is sent as typed, shows as math, and the teacher reply and steps appear',async()=>{const p=await openApp({ai:true,width:375,hash:'#tutor'});await sleep(30);
  const ta=p.$('#ta');await p.typePhone(ta,'What is lim_(x→0) sin(3x)/x?');p.key(ta,'Enter');await sleep(250);
  assert.equal(p.sent.length,1);const last=p.sent[0][p.sent[0].length-1].content;assert.match(last,/Student: What is lim_\(x→0\) sin\(3x\)\/x\?$/);
  const u=p.$('.msg.u');assert.ok(u.querySelector('.katex'),'question drawn as math');assert.match(u.textContent,/What is/);
  assert.match(p.$('.msg.a').textContent,/limit/);assert.doesNotMatch(p.$('#app').textContent,/\[\[/,'hidden step lines stay hidden');
  assert.match(p.$('.tsteps').textContent,/Step 1 of 3/);assert.ok(p.$$('.qr [data-q]').length>=3,'quick replies');
  assert.equal(p.$('#ta').value,'','box cleared');assert.equal(p.katexErrors(),0);assert.deepEqual(p.errors,[]);p.close()});

test('Check my work: Enter adds a new line, Ctrl+Enter sends',async()=>{const p=await openApp({ai:true,hash:'#tutor'});await sleep(30);
  p.$('[data-m="check"]').click();await sleep(10);const ta=p.$('#ta');await p.typePhone(ta,'f(x)=x^2');
  const e=p.key(ta,'Enter');assert.equal(e.defaultPrevented,false);assert.equal(p.sent.length,0);
  p.key(ta,'Enter',{ctrlKey:true});await sleep(200);assert.equal(p.sent.length,1);assert.match(p.sent[0][0].content,/Mode — The student will paste a problem/);p.close()});

test('buttons on other pages that ask the tutor open Teach me (the old "Help me understand" and "Explain" links)',async()=>{const p=await openApp({ai:true,hash:'#learn'});await sleep(30);
  let ask=p.$('[data-ask]');
  /* the "Ask the tutor" button is on a unit page (older lessons) or on a topic page (lessons taught topic by topic) */
  for(const rx of [/^learn:\d+$/,/^learn:\d+:\w+$/]){if(ask)break;const u=p.$$('[data-go^="learn:"]').find(b=>rx.test(b.dataset.go));if(u){u.click();await sleep(80);ask=p.$('[data-ask]')}}
  assert.ok(ask,'an Ask the tutor button');ask.click();await sleep(400);
  assert.equal(p.d.location.hash,'#tutor');assert.equal(p.$('[data-m][aria-pressed="true"]').textContent,'Teach me');
  assert.equal(p.sent.length,1);assert.match(p.sent[0][0].content,/Mode — TEACHER MODE/);assert.ok(p.$('.msg.a'));
  assert.deepEqual(p.errors,[]);p.close()});

test('the Tutor saves nothing new to your progress',async()=>{const p=await openApp({ai:true,hash:'#tutor'});await sleep(30);
  const before=p.w.localStorage.getItem('calcbc');await p.typePhone(p.$('#ta'),'x^2');p.key(p.$('#ta'),'Enter');await sleep(250);
  const after=p.w.localStorage.getItem('calcbc');const keys=s=>s?Object.keys(JSON.parse(s)):[];
  assert.deepEqual(keys(after).filter(k=>k!=='updated'&&k!=='days'),keys(before).filter(k=>k!=='updated'&&k!=='days'));p.close()});

test('math buttons: ✕ hides them, √x brings them back, and the choice is kept while the page is open',async()=>{const p=await openApp({width:375,hash:'#tutor'});
  p.$('#mtog').click();assert.ok(!p.$('#mkp').hidden);assert.ok(p.$('#mkp [data-mx]'),'a ✕ button');
  p.$('#mkp [data-mx]').click();assert.ok(p.$('#mkp').hidden,'✕ hides them');assert.equal(p.$('#mtog').getAttribute('aria-expanded'),'false');
  await p.go('#today');await p.go('#tutor');assert.ok(p.$('#mkp').hidden,'still hidden after leaving and coming back');
  p.$('#mtog').click();await p.go('#today');await p.go('#tutor');assert.ok(!p.$('#mkp').hidden,'shown again, and that is kept too');
  assert.deepEqual(p.$$('#mkp [data-kt] .tshort').map(x=>x.textContent),['Basic','Calc','Trig'],'short set names for the one-row view');
  assert.deepEqual(p.errors,[]);p.close()});
