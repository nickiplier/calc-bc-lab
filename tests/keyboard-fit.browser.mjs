/* Browser test (Playwright + Chromium): the Tutor with the phone keyboard open.
   A shorter screen (375x400) acts like an open keyboard. Checks: the answer, the text box and Send are on screen,
   the answer gets at least 40% of the screen, the math buttons are one row, no sideways scrolling.
   Run from this folder: npm install, then node keyboard-fit.browser.mjs (needs Playwright with Chromium). */
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);const {chromium}=require('playwright');
const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const K=path.join(path.dirname(require.resolve('katex/package.json')),'dist')+'/';
const TYPES={'.html':'text/html','.js':'application/javascript','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(ROOT,decodeURIComponent(q.url.split(/[?#]/)[0]));if(!f.startsWith(ROOT)){r.writeHead(403);return r.end()}
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream'});r.end(d)})});
await new Promise(r=>srv.listen(0,'127.0.0.1',r));srv.unref();const APP='http://127.0.0.1:'+srv.address().port+'/index.html';
async function page(b,{w=1000,h=900,dark=false,claude=null}={}){
  const ctx=await b.newContext({viewport:{width:w,height:h},colorScheme:dark?'dark':'light'});const p=await ctx.newPage();
  await p.route(/cdnjs\.cloudflare\.com.*katex/i,r=>{const u=r.request().url();const f=u.endsWith('auto-render.min.js')?K+'contrib/auto-render.min.js':u.endsWith('.css')?K+'katex.min.css':K+'katex.min.js';r.fulfill({path:f,contentType:u.endsWith('.css')?'text/css':'application/javascript'})});
  await p.route(/fonts\.(googleapis|gstatic)/,r=>r.abort());
  p.errs=[];p.on('pageerror',e=>p.errs.push('pageerror: '+e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FAILED|fonts/.test(m.text()))p.errs.push('console: '+m.text())});
  if(claude)await p.addInitScript(claude);return p}
let ok=0,bad=0;const T=(c,m)=>{if(c){ok++;console.log('ok   '+m)}else{bad++;console.log('FAIL '+m)}};
const WT=ms=>new Promise(r=>setTimeout(r,ms));
const LONG=Array.from({length:14},(_,i)=>`Step ${i+1}: the derivative tells you the slope of the tangent line, so we look at how fast $f(x)=x^2$ changes near this point.`).join('\n\n')+'\n\nLAST LINE OF THE ANSWER.';
const FAKE=`window.claude={use:async k=>k==='sample'?async(msgs,o)=>{const full=${JSON.stringify(LONG)};let t='';for(let i=0;i<full.length;i+=40){t=full.slice(0,i+40);o.onText&&o.onText({text:t});await new Promise(r=>setTimeout(r,25))}return {text:full}}:null}`;
const lay=p=>p.evaluate(()=>{const R=s=>{const e=document.querySelector(s);if(!e||e.hidden||getComputedStyle(e).display==='none')return null;const r=e.getBoundingClientRect();if(!r.width||!r.height)return null;return {t:r.top,b:r.bottom,l:r.left,r:r.right,h:r.height,w:r.width}};
  const vh=visualViewport.height,vw=innerWidth,log=document.getElementById('log');
  const last=log&&log.lastElementChild,lr=last&&last.getBoundingClientRect(),gr=log&&log.getBoundingClientRect();
  const ta=document.getElementById('ta'),mk=document.getElementById('mkp');
  return {vh,vw,kb:document.body.classList.contains('kbfit'),log:R('#log'),ta:R('#ta'),send:R('#send'),stop:R('#stop'),mkp:R('#mkp'),mtog:R('#mtog'),hdr:R('body>header'),
    sw:document.documentElement.scrollWidth,bodysw:document.body.scrollWidth,
    atEnd:log&&!log.hidden?log.scrollTop+log.clientHeight>=log.scrollHeight-4:false,
    lastVisible:!!(lr&&lr.bottom<=gr.bottom+2&&lr.bottom>gr.top),
    mk:mk?{sw:mk.scrollWidth,cw:mk.clientWidth,keys:mk.querySelectorAll('.mkey').length,
      tops:[...new Set([...mk.querySelectorAll('.mkey,[data-kt],[data-mx]')].filter(b=>b.offsetParent).map(b=>Math.round(b.getBoundingClientRect().top)))].length}:null,
    katexErr:document.querySelectorAll('.katex-error').length,
    taH:ta&&ta.offsetHeight,taOv:ta&&getComputedStyle(ta).overflowY,ae:document.activeElement&&document.activeElement.id}});
const inView=(r,v)=>r&&r.t>=-1&&r.b<=v.vh+1&&r.l>=-1&&r.r<=v.vw+1;
const ready=p=>p.waitForFunction(()=>{const s=document.querySelector('#send');return s&&!s.hidden&&document.querySelector('.msg.a')},null,{timeout:30000});
const b=await chromium.launch();
try{
for(const dark of [false,true]){const tag=dark?'[375x400 dark]':'[375x400 light]';
  const p=await page(b,{w:375,h:800,dark,claude:FAKE});
  await p.goto(APP+'#tutor');await WT(900);
  let v=await lay(p);
  T(!v.kb,tag+' the fit is off before the text box has focus');
  T(!v.mkp,tag+' the math buttons start hidden (as before)');
  // open the math buttons on the normal page: the grid (as before), now with a ✕
  await p.click('#mtog');await WT(150);v=await lay(p);
  T(v.mkp&&v.mk.keys===12&&v.mk.tops>2,tag+' normal page: the math buttons are the grid with tabs ('+(v.mk&&v.mk.tops)+' rows)');
  T(await p.isVisible('#mkp [data-mx]'),tag+' normal page: the ✕ button is there');
  // "open the keyboard": focus the text box, then make the screen shorter (375x400)
  await p.focus('#ta');await p.setViewportSize({width:375,height:400});await WT(350);
  v=await lay(p);
  T(v.kb,tag+' the fit is on while typing');
  T(!v.hdr,tag+' the header and tabs are out of the way');
  T(v.mkp&&v.mk.tops===1,tag+` the math buttons are one row (${v.mk&&v.mk.tops} row, ${v.mkp&&Math.round(v.mkp.h)}px high)`);
  T(v.mk&&v.mk.sw>v.mk.cw+50,tag+' the row scrolls sideways inside itself');
  T(inView(v.ta,v)&&inView(v.send,v)&&inView(v.mkp,v),tag+' text box, Send and the math row are on screen');
  T(v.sw<=375&&v.bodysw<=375,tag+' no sideways scrolling ('+v.sw+')');
  // a math button types at the cursor and keeps the focus
  await p.type('#ta','f(x) = x');await p.click('#mkp [aria-label="squared"]');await WT(100);
  T((await p.inputValue('#ta'))==='f(x) = x^2',tag+' a math button types at the cursor');
  T((await lay(p)).ae==='ta'&&(await lay(p)).kb,tag+' the text box keeps the focus, the fit stays on');
  // a set tab still works in the row
  await p.click('#mkp [data-kt="1"]');await WT(120);v=await lay(p);
  T(v.kb&&v.mk.tops===1&&await p.isVisible('#mkp [aria-label="integral"]'),tag+' a set tab switches the buttons, still one row');
  // the text box: grows, then stops at 3 lines and scrolls
  await p.fill('#ta','one');await WT(80);const h1=(await lay(p)).taH;
  await p.fill('#ta','one\ntwo\nthree');await WT(80);const h3=(await lay(p)).taH;
  await p.fill('#ta','1\n2\n3\n4\n5\n6\n7\n8');await WT(80);v=await lay(p);
  T(h3>h1+20,tag+` the text box grows with what you type (${h1}px → ${h3}px)`);
  T(Math.abs(v.taH-h3)<=2&&v.taOv==='auto',tag+` it stops at 3 lines and scrolls (${v.taH}px, overflow ${v.taOv})`);
  // send: the answer streams in, its newest part stays in view
  await p.fill('#ta','Why does the chain rule work?');await p.click('#send');await WT(700);
  v=await lay(p);
  T(v.kb,tag+' the fit stays on while the answer streams in');
  T(v.atEnd&&v.lastVisible,tag+' while the answer streams in, its newest part is in view');
  T(inView(v.stop,v),tag+' Stop is on screen while it streams');
  await ready(p);await WT(300);
  // worst case: math buttons open and 3+ lines in the box
  await p.focus('#ta');await p.fill('#ta','a\nb\nc\nd');await WT(150);
  v=await lay(p);
  T(v.kb&&v.mkp,tag+' after the answer: the fit is on and the math row is open');
  T(v.log&&v.log.h/v.vh>=0.4,tag+` the answer gets at least 40% of the visible screen with the math row open and 3 lines (${v.log&&Math.round(v.log.h/v.vh*100)}%)`);
  T(v.atEnd&&v.lastVisible,tag+' the end of the answer is in view');
  T(await p.evaluate(()=>/LAST LINE OF THE ANSWER/.test(document.getElementById('log').lastElementChild.textContent)),tag+' the newest message is the answer');
  T(inView(v.log,v)&&inView(v.ta,v)&&inView(v.send,v),tag+' answer, text box and Send are all on screen');
  T(v.sw<=375&&v.bodysw<=375,tag+' no sideways scrolling after the answer');
  T(v.katexErr===0,tag+' no KaTeX errors');
  // ✕ hides the math row: more room, focus kept, choice kept while the page is open
  const withKeys=v.log.h;
  await p.click('#mkp [data-mx]');await WT(200);v=await lay(p);
  T(!v.mkp&&inView(v.mtog,v),tag+' ✕ hides the math buttons (√x brings them back)');
  T(v.log.h>withKeys+30,tag+` the answer gets more room (${Math.round(withKeys)}px → ${Math.round(v.log.h)}px)`);
  T(v.ae==='ta'&&v.kb,tag+' the text box keeps the focus after ✕');
  T(await p.getAttribute('#mtog','aria-expanded')==='false',tag+' √x shows the buttons are closed');
  await p.evaluate(()=>document.activeElement.blur());await WT(250);
  await p.evaluate(()=>location.hash='today');await WT(400);
  T(!(await lay(p)).kb,tag+' the fit is off on other tabs');
  await p.evaluate(()=>location.hash='tutor');await WT(400);
  v=await lay(p);T(!v.mkp,tag+' the math buttons stay hidden after leaving and coming back');
  await p.focus('#ta');await WT(200);v=await lay(p);T(v.kb&&!v.mkp,tag+' …and while typing again');
  await p.click('#mtog');await WT(150);v=await lay(p);
  T(v.mkp&&v.mk.tops===1&&v.ae==='ta',tag+' √x shows the row again, and the focus stays in the box');
  // leaving the text box brings the normal page back
  await p.setViewportSize({width:375,height:800});await WT(150);
  await p.evaluate(()=>document.activeElement.blur());await WT(300);v=await lay(p);
  T(!v.kb&&!!v.hdr,tag+' leaving the text box brings back the normal page and the tabs');
  T(v.sw<=375,tag+' no sideways scrolling on the normal page');
  T(p.errs.length===0,tag+' no console errors '+JSON.stringify(p.errs.slice(0,3)));
  await p.context().close()}
// desktop: the fit never turns on
{const p=await page(b,{w:1200,h:800,claude:FAKE});await p.goto(APP+'#tutor');await WT(800);
  await p.click('#mtog');await p.focus('#ta');await WT(200);const v=await lay(p);
  T(!v.kb,'[desktop] focusing the text box does not change the page');
  T(v.mkp&&v.mk.tops>2,'[desktop] the math buttons are still the grid');
  await p.fill('#ta','hello');await p.keyboard.press('Enter');await ready(p);
  T(await p.evaluate(()=>document.querySelectorAll('#log .msg.a').length>=1),'[desktop] Enter still sends');
  T(p.errs.length===0,'[desktop] no console errors '+JSON.stringify(p.errs.slice(0,3)));await p.context().close()}
// AI off: the fit still works and Send stays on screen
{const p=await page(b,{w:375,h:800});await p.goto(APP+'#tutor');await WT(800);await p.click('#mtog');await p.focus('#ta');await p.setViewportSize({width:375,height:400});await WT(300);const v=await lay(p);
  T(v.kb&&inView(v.ta,v)&&inView(v.send,v)&&inView(v.mkp,v),'[AI off] the text box, Send and the math row are on screen');T(v.sw<=375,'[AI off] no sideways scrolling');
  T(p.errs.length===0,'[AI off] no console errors');await p.context().close()}
}catch(e){bad++;console.log('FAIL crashed: '+(e.stack||e))}
await b.close();console.log(bad?`${bad} FAILED`:'ALL PASS');process.exit(bad?1:0);
