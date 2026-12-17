/* Loads the app (index.html and its lesson files) in jsdom, with KaTeX from node_modules instead of the CDN.
   Collects console errors and page errors so tests can say "no errors". */
import {JSDOM,ResourceLoader,VirtualConsole} from 'jsdom';
import fs from 'node:fs';import path from 'node:path';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
export const ROOT=path.resolve(path.dirname(new URL(import.meta.url).pathname),'..');
const KATEX=path.dirname(require.resolve('katex/package.json'));
class Loader extends ResourceLoader{fetch(url){
  if(/katex(\.min)?\.js$/.test(url)&&/KaTeX/i.test(url))return Promise.resolve(fs.readFileSync(path.join(KATEX,'dist/katex.min.js')));
  if(/auto-render(\.min)?\.js$/.test(url))return Promise.resolve(fs.readFileSync(path.join(KATEX,'dist/contrib/auto-render.min.js')));
  const u=new URL(url);if(u.host==='calc.test'){const f=path.join(ROOT,u.pathname);if(fs.existsSync(f))return Promise.resolve(fs.readFileSync(f))}
  return Promise.resolve(Buffer.from(''))}}
export const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* opts: {storage:{key:value} saved before the page loads, ai:false|true, theme:'light'|'dark', hash:'#tutor', width:375, reply:(msgs)=>string} */
export async function openApp(opts={}){const errors=[];const vc=new VirtualConsole();
  vc.on('error',(...a)=>errors.push('console.error: '+a.map(String).join(' ')));
  vc.on('jsdomError',e=>{const m=String(e&&e.message||e);if(/Could not parse CSS stylesheet|Not implemented: (navigation|HTMLCanvasElement|window\.scrollTo)/.test(m))return;errors.push('page error: '+m+(e&&e.detail?' '+(e.detail.stack||e.detail):''))});
  const html=fs.readFileSync(path.join(ROOT,'index.html'),'utf8').replace(/<html([^>]*)>/,(m,a)=>'<html'+a.replace(/\sdata-theme="[^"]*"/,'')+' data-theme="'+(opts.theme||'light')+'">');
  const sent=[];
  const dom=new JSDOM(html,{url:'https://calc.test/index.html'+(opts.hash||''),runScripts:'dangerously',resources:new Loader(),pretendToBeVisual:true,virtualConsole:vc,
    beforeParse(w){const W=opts.width||1024;if(opts.storage)for(const [k,v] of Object.entries(opts.storage))w.localStorage.setItem(k,v);Object.defineProperty(w,'innerWidth',{value:W,configurable:true});Object.defineProperty(w,'innerHeight',{value:opts.height||800,configurable:true});
      if(!w.CSS)w.CSS={};if(!w.CSS.escape)w.CSS.escape=s=>String(s).replace(/[^a-zA-Z0-9_-]/g,c=>'\\'+c);
      w.matchMedia=q=>({matches:/max-width:\s*(\d+)/.test(q)?W<=+q.match(/max-width:\s*(\d+)/)[1]:/hover:\s*none/.test(q)?W<600:false,media:q,addEventListener(){},removeEventListener(){},addListener(){},removeListener(){}});
      w.HTMLDialogElement&&(w.HTMLDialogElement.prototype.showModal=function(){this.open=true},w.HTMLDialogElement.prototype.show=function(){this.open=true},w.HTMLDialogElement.prototype.close=function(){this.open=false;this.dispatchEvent(new w.Event('close'))});
      w.Element.prototype.scrollIntoView=function(){};w.scrollTo=()=>{};w.Element.prototype.scrollTo=function(){};
      w.IntersectionObserver=class{observe(){}unobserve(){}disconnect(){}};w.ResizeObserver=class{observe(){}unobserve(){}disconnect(){}};
      if(opts.ai){w.claude={use:async k=>k==='sample'?async(msgs,o={})=>{sent.push(msgs);const full=(opts.reply||(()=>'[[PLAN: Spot the form | Use the limit | Finish]]\n[[STEP 1]] This is a $\\frac{0}{0}$ limit. What is $\\sin(0)$?'))(msgs);
        for(let k=10;k<full.length;k+=25){if(o.signal&&o.signal.aborted)throw {code:'aborted',text:full.slice(0,k)};o.onText&&o.onText({text:full.slice(0,k)});await sleep(1)}return {text:full}}:null}}}});
  await new Promise(r=>dom.window.addEventListener('load',r));await sleep(60);
  const w=dom.window,d=w.document;
  const api={dom,w,d,errors,sent,
    $:s=>d.querySelector(s),$$:s=>[...d.querySelectorAll(s)],
    async go(h){w.location.hash=h;await sleep(40)},
    /* run code in the page's own scope (sees its let/const names) and return the result */
    run(code){const sc=d.createElement('script');sc.textContent='window.__r=(()=>{return ('+code+')})()';d.body.appendChild(sc);d.body.removeChild(sc);return w.__r},
    katexErrors:()=>d.querySelectorAll('.katex-error').length,
    /* what a phone keyboard does: each character arrives as an input event on the text box */
    async typePhone(el,text){el.focus();for(const ch of text){const s=el.selectionStart??el.value.length;el.value=el.value.slice(0,s)+ch+el.value.slice(el.selectionEnd??s);el.setSelectionRange(s+1,s+1);
      el.dispatchEvent(new w.InputEvent('input',{bubbles:true,data:ch,inputType:'insertText'}))}await sleep(5)},
    key(el,key,o={}){const e=new w.KeyboardEvent('keydown',Object.assign({key,bubbles:true,cancelable:true},o));el.dispatchEvent(e);return e},
    close(){w.close()}};
  return api}
