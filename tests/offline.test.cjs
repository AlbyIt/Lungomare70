'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const dir='prove/offline-20261128/',C=require('../'+dir+'offline-core.js');
const guest='nome=Prova&camera=1&arrivo=2026-11-28&partenza=2026-12-06&cancello=123456&cassaforte=1234&cassaforte2=5678&persone=2';
assert.equal(C.expired(guest,new Date('2026-12-06T22:59:59Z')),false);
assert.equal(C.expired(guest,new Date('2026-12-06T23:00:00Z')),true);
assert.equal(C.expired(guest.replace('2026-12-06','2027-07-09'),new Date('2027-07-09T22:00:00Z')),true);
assert(!C.dateValid('2026-02-30'));assert(C.valid(guest));assert(!C.valid(guest.replace('2026-12-06','2026-11-27')));
assert(!C.scrub(guest).includes('cancello'));assert(!C.scrub(guest).includes('cassaforte'));assert(C.scrub(guest).includes('nome=Prova'));
const store=new Map();const storage={get length(){return store.size;},key:i=>[...store.keys()][i],getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
function boot(href){let u=new URL(href);const w={L70OfflineCore:C};vm.runInNewContext(fs.readFileSync(dir+'offline-boot.js','utf8'),{window:w,L70OfflineCore:C,URL,URLSearchParams,Date,Intl,crypto:webcrypto,localStorage:storage,location:{get href(){return u.href},get hash(){return u.hash}},history:{replaceState:(a,b,value)=>{u=new URL(value)}},});return {state:w.L70Offline,url:u};}
// Fixed future dates: test is independent of the host clock.
const h=guest.replace('2026-11-28','2099-11-28').replace('2026-12-06','2099-12-06');
const first=boot('https://example.test/prove/index.html#'+h),second=boot('https://example.test/prove/index.html#'+h.replace('Prova','Altro'));
assert(first.state.saved);assert.notEqual(first.state.id,second.state.id);
assert.equal(boot('https://example.test/prove/index.html?guida='+first.state.id).state.hash,h);
assert.equal(boot('https://example.test/prove/index.html').state.hash,'');
assert.notEqual(boot('https://example.test/prove/index.html?guida='+first.state.id+'#'+h.replace('Prova','Altro')).state.id,first.state.id);
assert.equal(boot(first.url.href).state.id,first.state.id);
assert(!boot('https://example.test/prove/index.html#'+guest.replace(/2026/g,'2020')).state.hash.includes('cancello'));
console.log('PASS: per-guide storage, reopening, collision isolation, no last-guest fallback, expiry, Italian midnight/DST, all code aliases scrubbed.');
// This historical trial is an immutable snapshot, not a copy of current production.
const html=fs.readFileSync(dir+'index.html','utf8');
const fixture=vm.runInNewContext(fs.readFileSync(dir+'asset-manifest.js','utf8')+'; self.L70_ASSETS',{self:{}});
for(const item of fixture.files){const digest=require('node:crypto').createHash('sha256').update(fs.readFileSync(dir+item.path)).digest('hex');assert.equal(digest,item.sha256,item.path);}
const source=fs.readFileSync(dir+'offline.js','utf8');const copy=vm.runInNewContext('('+source.split('const COPY=')[1].split(';\n const copy=')[0]+')');
const langs=[...html.matchAll(/<option value="([a-z]+)"/g)].map(x=>x[1]);assert.deepEqual(Object.keys(copy).sort(),langs.sort());for(const entries of Object.values(copy))assert(entries.length===3&&entries.every(s=>s.length>10));
console.log('PASS: historical trial package integrity preserved; all 12 languages have offline messages.');
async function worker(fail=false){
 const handlers={},cacheData=new Map([['l70-offline-trial-20261128-previous',new Map()],['other-app-cache',new Map()]]);let manifest;
 const caches={open:async name=>{if(!cacheData.has(name))cacheData.set(name,new Map());const data=cacheData.get(name);return {put:async(k,v)=>data.set(String(k),v),match:async k=>data.get(String(k))};},keys:async()=>[...cacheData.keys()],delete:async n=>cacheData.delete(n)};
 const self={location:{href:'https://example.test/trial/sw.js'},addEventListener:(k,v)=>handlers[k]=v,clients:{claim:async()=>{}},skipWaiting:()=>{}};
 const ctx=vm.createContext({self,URL,Request,Response,crypto:webcrypto,caches,fetch:async request=>{if(fail) return new Response('wrong');return new Response(fs.readFileSync(dir+new URL(request.url).pathname.replace('/trial/','')));},importScripts:()=>{vm.runInContext(fs.readFileSync(dir+'asset-manifest.js','utf8'),ctx);ctx.L70_ASSETS=self.L70_ASSETS;}});
 vm.runInContext(fs.readFileSync(dir+'sw.js','utf8'),ctx);manifest=self.L70_ASSETS;
 let pending;handlers.install({waitUntil:p=>pending=p});
 if(fail){await assert.rejects(pending);assert.equal(cacheData.size,2);assert(cacheData.has('l70-offline-trial-20261128-previous'));return;}
 await pending;const current=cacheData.get('l70-offline-trial-20261128-'+manifest.version);assert.equal(current.size,manifest.files.length);handlers.activate({waitUntil:p=>pending=p});await pending;assert(!cacheData.has('l70-offline-trial-20261128-previous'));assert(cacheData.has('other-app-cache'));
 let result;handlers.message({data:{type:'VERIFY_OFFLINE'},ports:[{postMessage:r=>result=r}],waitUntil:p=>pending=p});await pending;assert(result.ready);
 let response;handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://example.test/trial/index.html?guida=other'},respondWith:p=>response=p});assert((await response).ok);
 handlers.fetch({request:{method:'GET',url:'https://example.test/trial/assets/ingresso-tastierino.jpg?v=any'},respondWith:p=>response=p});assert((await response).ok);
 current.delete('https://example.test/trial/assets/ingresso-tastierino.jpg');handlers.message({data:{type:'VERIFY_OFFLINE'},ports:[{postMessage:r=>result=r}],waitUntil:p=>pending=p});await pending;assert(!result.ready);
 let intercepted=false;handlers.fetch({request:{method:'GET',mode:'navigate',url:'https://example.test/production.html'},respondWith:()=>intercepted=true});assert(!intercepted);
}
(async()=>{await worker();await worker(true);console.log('PASS: worker full installation, integrity failure preserves previous cache, activation cleans only its own old caches, offline navigation, query normalization, readiness fails if keypad photo missing, production outside scope.');})().catch(e=>{console.error(e);process.exitCode=1});
