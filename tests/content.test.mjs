/* No lesson content changed: the lesson files match the saved fingerprints, and index.html only changed inside the Tutor code.
   If lesson content is meant to change, update the fingerprints in content-hashes.json in the same commit. */
import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import crypto from 'node:crypto';import {ROOT} from './page.mjs';
const H=JSON.parse(fs.readFileSync(path.join(ROOT,'tests/content-hashes.json'),'utf8'));
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
export function outsideTutor(html){const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw new Error('marker missing: '+a);return s.slice(0,i)+s.slice(j)};
  let s=cut(html,'/* ---------- MATH INPUT','/* ---------- ROUTER ---------- */');s=cut(s,'/* tutor: ','</style>');return s.replace(/<meta name="claude:search"[^>]*>/,'')}
test('lesson files are unchanged',()=>{for(const [f,h] of Object.entries(H.files))assert.equal(sha(fs.readFileSync(path.join(ROOT,f))),h,f+' changed')});
test('index.html changed only inside the Tutor code',()=>{assert.equal(sha(outsideTutor(fs.readFileSync(path.join(ROOT,'index.html'),'utf8'))),H.indexOutsideTutor)});
