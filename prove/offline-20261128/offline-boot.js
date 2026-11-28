(function(){
 'use strict';
 const C=window.L70OfflineCore,PREFIX='l70-offline-trial:guide:';
 const url=new URL(location.href);let id=url.searchParams.get('guida'),hash=location.hash.slice(1),saved=false;
 if(!/^[a-zA-Z0-9_-]{8,100}$/.test(id||''))id=null;
 try{
  // Scrub every saved guide when the app runs, never substitute the last visitor.
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);if(!k.startsWith(PREFIX)||k.endsWith(':language'))continue;
   try{const r=JSON.parse(localStorage.getItem(k));if(C.expired(r.hash)){r.hash=C.scrub(r.hash);localStorage.setItem(k,JSON.stringify(r));}}catch{localStorage.removeItem(k);i--;}
  }
  let record=id?JSON.parse(localStorage.getItem(PREFIX+id)||'null'):null;
  if(hash&&record&&record.hash!==hash&&C.scrub(record.hash)!==C.scrub(hash)){id=null;record=null;}
  if(!hash&&record)hash=record.hash;
  if(!id&&hash){
   for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);if(!k.startsWith(PREFIX)||k.endsWith(':language'))continue;
    const r=JSON.parse(localStorage.getItem(k));if(r.hash===hash){id=k.slice(PREFIX.length);break;}
   }
  }
  if(!id)id=crypto.randomUUID();
  if(C.expired(hash))hash=C.scrub(hash);
  if(C.valid(hash)){
   const value=JSON.stringify({hash,version:1});localStorage.setItem(PREFIX+id,value);saved=localStorage.getItem(PREFIX+id)===value;
  }
 }catch{if(!id)id=crypto.randomUUID();}
 url.searchParams.set('guida',id);url.hash=hash;history.replaceState(null,'',url);
 // Load the correct language preference before the original deferred app scripts.
 try{const lang=localStorage.getItem(PREFIX+id+':language');if(lang)localStorage.setItem('lungomare70-language',lang);}catch{}
 window.L70Offline={id,hash,saved,prefix:PREFIX,base:new URL('./',url).href};
})();
