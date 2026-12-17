/* Stage C, formulas: the new cards from the AP formula sheet (ap-formula-sheet.md).
   - every formula in the sheet is in the lab, or on the "not added" list with a reason
   - the new cards render with no KaTeX errors, and their "Why?" links go to a lesson
   - old card IDs, their order and their text are unchanged (except the fixes the user said yes to)
   - a student with old saved data still works, and the new cards start as new */
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
import {openApp,sleep,ROOT} from './page.mjs';
const require=createRequire(import.meta.url);const katex=require('katex');
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const MAP=JSON.parse(read('tests/formula-sheet-map.json')),BEFORE=JSON.parse(read('tests/cards-before.json'));
const NEW_FIRST=158,NEW_LAST=213;
/* the only old cards whose text was meant to change (the 7 small fixes; c66-c69 are one fix each for the Taylor cards) */
const FIXED=new Set(['c15','c27','c66','c67','c68','c69','c73','c105','c148']);
/* the same row parser that made formula-sheet-map.json */
function sheetRows(md){const out=[];for(const l of md.split('\n')){if(!l.startsWith('| ')||l.startsWith('|---'))continue;
  if(/^\|\s*(Formula|Integral|Function|Shape|Test|Cross section|\$\\theta\$)/.test(l))continue;out.push(l.split('|')[1].trim())}return out}
/* the raw card lines, the same way index.html builds CARDS */
function rawCards(){const html=read('index.html'),f=read('formulas.js');
  const src=html.slice(html.indexOf('const FORM_SRC = String.raw`')+28);const a=src.slice(0,src.indexOf('`'));
  const m=f.slice(f.indexOf('window.FORM_MORE = String.raw`')+30);const b=m.slice(0,m.indexOf('`'));
  return (a.trim()+'\n'+b.trim()).trim().split('\n')}
function whyMore(){const f=read('formulas.js');const m=f.slice(f.indexOf('window.WHY_MORE = String.raw`')+29);return m.slice(0,m.indexOf('`')).trim().split('\n')}

/* the app code runs in a closed block, so the tests read the source files and click through the page */
const IDS=rawCards().map((l,i)=>({id:'c'+i,u:parseInt(l,10),t:l.split(' :: ')[0].trim()}));
const XTRA_SRC=read('index.html').match(/const XTRA=new Set\(\[([^\]]*)\]\)/)[1];
async function sheet(p,u){await p.go('#formulas');if(!p.$('[data-bu]')){p.$('[data-go="formulas:B"]').click();await sleep(60)}const b=p.$(`[data-bu="${u}"]`);assert.ok(b,'no Unit '+u+' button');b.click();await sleep(60);
  p.$$('details.fcat').forEach(d=>d.open=true);await sleep(20)}
const DAYMS=864e5;

test('every formula in the AP sheet is in the lab, or "not added" with a reason',()=>{
  const rows=sheetRows(read('tests/ap-formula-sheet.md'));assert.equal(MAP.rows.length,rows.length,'row count');
  const ids=new Set(IDS.map(c=>c.id));
  MAP.rows.forEach((r,i)=>{assert.ok(rows[i].startsWith(r.starts),'row '+i+' does not match the sheet: '+r.starts);
    if(r.notAdded)assert.ok(r.notAdded.length>20,'row '+i+' needs a reason');
    else{assert.ok(r.cards&&r.cards.length,'row '+i+' has no card');for(const c of r.cards)assert.ok(ids.has(c),'row '+i+': no card '+c)}})});

test('old card IDs, order and text are unchanged (except the fixes)',()=>{
  const now=rawCards();assert.equal(now.length,NEW_LAST+1,'card count');
  BEFORE.cards.forEach((l,i)=>{const id='c'+i;if(FIXED.has(id)){assert.equal(now[i].split(' :: ').slice(0,2).join(' :: '),l.split(' :: ').slice(0,2).join(' :: '),id+' topic/front changed');assert.ok(now[i].length>l.length,id+' fix should only add')}
    else assert.equal(now[i],l,id+' changed')});
  const w=whyMore();BEFORE.whyMore.forEach((l,i)=>assert.equal(w[i],l,'Why? text changed: '+l.slice(0,8)));
  const f=read('formulas.js');for(const [k,v] of Object.entries(BEFORE.linksMore))assert.ok(f.includes(`${k}:'${v}'`),'link changed: '+k)});

test('new cards: TeX is valid; each has a Why? text, a lesson link and a place on its unit sheet',async()=>{
  const tex=s=>[...String(s).matchAll(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g)].map(m=>m[1]||m[2]);
  const why=Object.fromEntries(whyMore().map(l=>[l.slice(0,l.indexOf(' :: ')).trim(),l.slice(l.indexOf(' :: ')+4)]));
  const NEW=rawCards().slice(NEW_FIRST).map((l,i)=>({id:'c'+(NEW_FIRST+i),l,u:parseInt(l,10)}));assert.equal(NEW.length,NEW_LAST-NEW_FIRST+1);
  for(const c of NEW){assert.ok((why[c.id]||'').length>30,c.id+' has no Why? text');
    for(const t of [...tex(c.l),...tex(why[c.id])])assert.doesNotThrow(()=>katex.renderToString(t,{throwOnError:true}),c.id+': '+t)}
  const p=await openApp();
  for(let u=1;u<=10;u++){await sheet(p,u);
    for(const c of NEW.filter(c=>c.u===u&&c.id!=='c212')){const r=p.$('#w-'+c.id);assert.ok(r,c.id+' not on the Unit '+u+' sheet');
      assert.ok(r.querySelector('[data-go^="learn:"]'),c.id+' Why? has no lesson link');assert.ok(r.previousElementSibling.querySelector(`[data-why="${c.id}"]`),c.id+' has no Why? button')}
    assert.equal(p.katexErrors(),0,'KaTeX errors on Unit '+u)}
  assert.deepEqual(p.errors,[]);p.close()});

test('Why? links of the new cards open the right lesson',async()=>{
  const p=await openApp();for(const [u,id] of [[5,'c167'],[7,'c182'],[10,'c193'],[4,'c210']]){await sheet(p,u);
    const b=p.$('#w-'+id+' [data-go^="learn:"]');assert.ok(b,id);b.click();await sleep(120);assert.ok(/#learn/.test(p.w.location.hash),id+' did not open Learn')}
  assert.deepEqual(p.errors,[]);p.close()});

test('inverse trig cards are normal; c212 is the only Extra card',async()=>{
  assert.equal(XTRA_SRC.trim(),"'c212'");const p=await openApp();
  await sheet(p,3);for(const id of ['c87','c88','c89'])assert.ok(p.$('#w-'+id),id+' hidden');
  await sheet(p,6);assert.ok(p.$('#w-c117'),'c117 hidden');assert.ok(!p.$('[data-xtra]'),'Unit 6 should have no Extra switch now');
  await sheet(p,4);assert.ok(!p.$('#w-c212'),'c212 shown with Extra off');assert.ok(p.$('[data-xtra]'),'no Extra switch in Unit 4');
  p.$('[data-xtra]').checked=true;p.$('[data-xtra]').dispatchEvent(new p.w.Event('change'));await sleep(60);p.$$('details.fcat').forEach(d=>d.open=true);
  assert.ok(p.$('#w-c212'),'c212 hidden with Extra on');assert.ok(p.$('#w-c212').previousElementSibling.textContent.includes('Extra'),'no Extra tag');
  assert.deepEqual(p.errors,[]);p.close()});

test('a student with old saved data still works; new cards start as new',async()=>{
  const cards={};for(let i=0;i<NEW_FIRST;i+=3)cards['c'+i]={box:i%6,due:Date.now()+DAYMS*(1+i%4),r:Date.now()-DAYMS};
  const old={cards,att:[],days:['2026-12-1'],through:10,updated:Date.now()-DAYMS,xtra:false,pprefs:{lvl:'all'},sk:{}};
  const p=await openApp({storage:{calcbc:JSON.stringify(old)}});
  for(const h of ['#today','#learn','#formulas','#practice','#tutor'])await p.go(h);
  await sheet(p,6);assert.equal(p.katexErrors(),0);
  /* review one formula, which saves */
  await p.go('#formulas');if(p.$('[data-go="formulas:F"]')){p.$('[data-go="formulas:F"]').click();await sleep(60)}
  const go=p.$('#fstart');assert.ok(go,'no review button');go.click();await sleep(80);
  if(p.$('#show')){p.$('#show').click();await sleep(40)}assert.ok(p.$('#got'),'no grade button');p.$('#got').click();await sleep(80);
  const after=JSON.parse(p.w.localStorage.getItem('calcbc'));
  for(const k of Object.keys(old))assert.ok(k in after,'lost field '+k);assert.deepEqual(Object.keys(after).slice(-2),['pprefs','sk'],'saved field order');
  for(const [k,v] of Object.entries(cards))if(after.cards[k].r===v.r)assert.equal(after.cards[k].box,v.box,'card strength changed: '+k);
  const newSaved=Object.keys(after.cards).filter(k=>+k.slice(1)>=NEW_FIRST);assert.ok(newSaved.length<=1,'new cards got strength without review: '+newSaved);
  assert.deepEqual(p.errors,[]);p.close()});

test('new cards show in search and in the "Drill these" counts',async()=>{
  const p=await openApp({hash:'#today'});p.key(p.d.body,'/');const q=p.$('#sq');
  for(const w of ['Rolle','cooling','tabular','half-life']){q.value=w;q.dispatchEvent(new p.w.Event('input',{bubbles:true}));await sleep(300);
    assert.ok(p.$$('#sres button').some(b=>/Formula sheet|Unit/.test(b.textContent)&&b.textContent.length),w+' not found')}
  p.d.getElementById('srch').close();
  const cats=read('formulas.js').match(/window\.FORM_CATS = String\.raw`([\s\S]*?)`/)[1].trim().split('\n');
  const rev=cats.find(l=>l.startsWith('2-rev'));const n=rev.split(' || ')[3].trim().split(/\s+/).length;
  await sheet(p,2);const d=p.$('#fc-2-rev');assert.ok(d,'no review group in Unit 2');assert.ok(d.textContent.includes(n+' formulas'),'count');
  assert.deepEqual(p.errors,[]);p.close()});

test('formulas.js has no "${" (inside String.raw it would run as code and break the page)',()=>{
  for(const f of ['formulas.js','why.js'])assert.ok(!read(f).includes('${'),f+' has ${')});
