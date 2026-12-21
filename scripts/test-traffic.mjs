import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const tag=readFileSync('scripts/traffic.js','utf8').trim().replaceAll('\r\n','\n');
for(const app of ['852hz','buddy','lumi']){
  const html=readFileSync('dist/'+app+'/index.html','utf8').replaceAll('\r\n','\n');
  assert.equal(html.split('<script data-cey-traffic>').length,2);
  assert.ok(html.includes(tag));
}
function visit(query,ref='',ua='Android',storage=new Map(),dnt=false){
  let hit;
  runInNewContext(tag,{location:{pathname:'/buddy/',search:query},navigator:{userAgent:ua,globalPrivacyControl:dnt},
    document:{referrer:ref},URL,URLSearchParams,crypto,
    localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},
    fetch:async (url,opts)=>{
      assert.equal(opts.keepalive,true);
      assert.equal(opts.referrerPolicy,'no-referrer');
      assert.equal(opts.credentials,'omit');
      assert.ok(!opts.body.includes('private123'));
      hit=JSON.parse(opts.body).writes[0].update.fields;
    }});
  return hit;
}
const storage=new Map();
assert.equal(visit('','','Android',storage).first.stringValue,'yes');
assert.equal(visit('','','Android',storage).first.stringValue,'no');
for(const [q,ref,source] of [
  ['?utm_source=ig','https://google.com','instagram'],['?utm_source=facebook','','facebook'],
  ['?utm_source=unknown_private123','','other'],['?utm_source=google&utm_medium=cpc','','google_ads'],
  ['','https://l.instagram.com/private123','instagram'],['','https://www.google.com.tr/','google'],
  ['?ttclid=private123','','tiktok'],['?fbclid=private123','','meta'],['','','direct'],
  ['','https://example.com/private123','other'],['','https://t.co/private123','x'],
  ['','https://chatgpt.com/','chatgpt'],['?utm_source=yt','','youtube'],
]) assert.equal(visit(q,ref).source.stringValue,source);
assert.equal(visit('','','Googlebot'),undefined);
assert.equal(visit('','','Android',storage,true),undefined);
assert.equal(visit('','','Instagram 1.0').source.stringValue,'instagram');
console.log('Source, daily counts, privacy and embed checks passed.');
