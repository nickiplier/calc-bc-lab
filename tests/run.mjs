/* Runs every *.test.mjs file in this folder and prints a summary. */
import fs from 'node:fs';import path from 'node:path';
const dir=path.dirname(new URL(import.meta.url).pathname);let pass=0,fail=0;const fails=[];
globalThis.test=(name,fn)=>{tests.push([name,fn])};let tests=[];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.test.mjs')).sort()){tests=[];await import(path.join(dir,f));
  console.log('\n'+f);for(const [n,fn] of tests){try{await fn();pass++;console.log('  ok   '+n)}catch(e){fail++;fails.push(f+' > '+n);console.log('  FAIL '+n+'\n       '+String(e&&e.stack||e).split('\n').slice(0,3).join('\n       '))}}}
console.log(`\n${pass} passed, ${fail} failed`);if(fail){console.log(fails.map(x=>'  - '+x).join('\n'));process.exit(1)}
