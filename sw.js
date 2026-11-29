// Package version: 7a3ee3f74bc9c387764b
'use strict';
importScripts('./asset-manifest.js?v=7a3ee3f74bc9c387764b');
const PREFIX='l70-guide-',CACHE=PREFIX+L70_ASSETS.version;
const optionalCache=CACHE+'-images';
const optionalImages=new Set(L70_ASSETS.externalImages||[]);
const base=new URL('./',self.location.href);
const absolute=p=>new URL(p,base).href;
const assets=new Map(L70_ASSETS.files.map(f=>[absolute(f.path),f]));
const freshRequest=url=>{const fresh=new URL(url);fresh.searchParams.set('_l70_package',L70_ASSETS.version);return new Request(fresh,{cache:'reload',credentials:'same-origin'});};
const hex=b=>Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 try{
  // Bounded concurrency; installation only succeeds when EVERY local file is saved.
  const queue=[...L70_ASSETS.files];
  const results=await Promise.allSettled(Array.from({length:4},async()=>{
   while(queue.length){
    const item=queue.shift(),url=absolute(item.path);
    const response=await fetch(freshRequest(url));
    if(!response.ok||response.type==='opaque')throw new Error('Incomplete offline package');
    const bytes=await response.clone().arrayBuffer();
    if(hex(await crypto.subtle.digest('SHA-256',bytes))!==item.sha256)throw new Error('Offline integrity mismatch');
    await cache.put(url,response);
   }
  }));
  if(results.some(r=>r.status==='rejected'))throw new Error('Incomplete offline package');
 }catch(error){await caches.delete(CACHE);throw error;}
 // Waiting updates are activated by a page once its open section is closed.
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE&&name!==optionalCache)await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='WARM_IMAGES'){event.waitUntil((async()=>{
  const cache=await caches.open(optionalCache),queue=[...optionalImages];
  await Promise.allSettled(Array.from({length:2},async()=>{while(queue.length){const url=queue.shift();if(await cache.match(url))continue;try{const r=await fetch(url,{mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(8000)});if(r.ok||r.type==='opaque')await cache.put(url,r);}catch{}}}));
 })());return;}
 if(event.data?.type==='ACTIVATE_UPDATE'){self.skipWaiting();return;}
 if(event.data?.type==='VERIFY_OFFLINE')event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);let ready=true;
  for(const item of L70_ASSETS.files)if(!await cache.match(absolute(item.path))){ready=false;break;}
  event.ports[0]?.postMessage({ready,version:L70_ASSETS.version});
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method==='GET'&&request.destination==='image'&&optionalImages.has(request.url)){
  event.respondWith((async()=>{const cache=await caches.open(optionalCache);return await cache.match(request.url)||fetch(request);})());return;
 }
 if(request.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
 if(url.searchParams.has('_guide_check'))return;
 // Query and personal fragment never become a cache key; no personalized HTML stored.
 const canonical=absolute(url.pathname.slice(base.pathname.length));
 const page=url.pathname.slice(base.pathname.length);
 if(request.mode==='navigate'&&['','index.html','prova-ingresso-20261125.html','prova-legno-20261125.html','anteprima-mare-20261123.html'].includes(page)){
  event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(absolute('prova-ingresso-20261125.html'))||fetch(request);})());return;
 }
 if(assets.has(canonical))event.respondWith((async()=>{
  const cache=await caches.open(CACHE),cached=await cache.match(canonical);
  if(cached)return cached;
  // Repair an evicted asset only after checking its expected hash.
  const response=await fetch(freshRequest(canonical));
  if(response.ok&&hex(await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer()))===assets.get(canonical).sha256){await cache.put(canonical,response.clone());return response;}
  return Response.error();
 })());
});
