(function(){
 'use strict';
 const state=window.L70Offline,C=window.L70OfflineCore;
 const COPY={
 sl:['Vaš vodnik je na voljo tudi brez internetne povezave','Za to vsebino je potrebna internetna povezava.','Izbor je shranjen v tej napravi. Za najnovejše programe in podatke o razpoložljivosti je potreben internet.'],
 hr:['Vaš je vodič dostupan i bez internetske veze','Za ovaj je sadržaj potrebna internetska veza.','Odabir je spremljen na ovom uređaju. Za aktualne programe i podatke o dostupnosti potreban je internet.'],
 it:['La tua guida è disponibile anche senza connessione','Questo contenuto richiede una connessione Internet.','Selezione salvata sul dispositivo. Per programmi e disponibilità aggiornati serve Internet.'],
 en:['Your guide is also available offline','This content requires an Internet connection.','Selection saved on this device. Internet is needed for up-to-date schedules and availability.'],
 de:['Dein Reiseführer ist auch offline verfügbar','Für diesen Inhalt ist eine Internetverbindung erforderlich.','Auswahl auf diesem Gerät gespeichert. Für aktuelle Programme und Verfügbarkeit ist Internet erforderlich.'],
 fr:['Votre guide est aussi disponible hors connexion','Ce contenu nécessite une connexion Internet.','Sélection enregistrée sur cet appareil. Internet est nécessaire pour les programmes et disponibilités à jour.'],
 es:['Tu guía también está disponible sin conexión','Este contenido requiere conexión a Internet.','Selección guardada en este dispositivo. Para consultar horarios y disponibilidad actualizados se necesita Internet.'],
 nl:['Je gids is ook offline beschikbaar','Voor deze inhoud is een internetverbinding nodig.','Selectie opgeslagen op dit apparaat. Internet is nodig voor actuele programma’s en beschikbaarheid.'],
 pl:['Twój przewodnik jest dostępny również offline','Ta treść wymaga połączenia z Internetem.','Wybór zapisany na tym urządzeniu. Aktualne programy i dostępność wymagają Internetu.'],
 ro:['Ghidul tău este disponibil și fără conexiune','Acest conținut necesită o conexiune la Internet.','Selecție salvată pe acest dispozitiv. Pentru programe și disponibilitate actualizate este necesar Internetul.'],
 cs:['Tvůj průvodce je dostupný také offline','Tento obsah vyžaduje připojení k internetu.','Výběr uložený v tomto zařízení. Pro aktuální programy a dostupnost je nutný internet.'],
 hu:['Az útmutatód internet nélkül is elérhető','Ehhez a tartalomhoz internetkapcsolat szükséges.','A válogatás ezen az eszközön van mentve. Az aktuális programokhoz és elérhetőséghez internet szükséges.'],
 bg:['Твоят пътеводител е достъпен и без интернет','Това съдържание изисква интернет връзка.','Подборът е запазен на това устройство. За актуални програми и наличности е необходим интернет.'],
 ja:['ガイドはオフラインでも利用できます','このコンテンツにはインターネット接続が必要です。','選択した情報はこの端末に保存されています。最新の予定や空き状況にはインターネット接続が必要です。']};
 const copy=()=>COPY[document.documentElement.lang]||COPY.it;
 let toastTimer,manifestURL,registration;
 function toast(index){
  let node=document.getElementById('l70-offline-message');if(!node){node=document.createElement('div');node.id='l70-offline-message';node.setAttribute('role','status');node.style.cssText='position:fixed;bottom:18px;left:50%;transform:translateX(-50%);max-width:88vw;width:max-content;padding:10px 15px;background:#123f4a;color:white;border-radius:10px;font:14px/1.4 sans-serif;z-index:10000;box-shadow:0 2px 10px #0003;text-align:center;pointer-events:none';document.body.append(node);}
  node.dataset.copy=index;node.textContent=copy()[index];clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.remove(),6500);
 }
 function manifest(){
  if(manifestURL)URL.revokeObjectURL(manifestURL);
  const start=new URL(location.href);start.hash=state.hash;
  const m={name:'Guida Lungomare 70',short_name:'Guida L70',id:new URL('index.html?guida='+state.id,state.base).href,start_url:start.href,scope:state.base,display:'standalone',background_color:'#fffaf0',theme_color:'#123f4a',icons:[{src:new URL('assets/logo-ufficiale-lungomare70-20261124.png',state.base).href,sizes:'any',type:'image/png',purpose:'any'}]};
  manifestURL=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:'application/manifest+json'}));
  let link=document.getElementById('l70-offline-manifest');if(!link){link=document.createElement('link');link.rel='manifest';link.id='l70-offline-manifest';document.head.append(link);}link.href=manifestURL;
 }
 function expire(){
  if(!C.expired(state.hash))return;
  state.hash=C.scrub(state.hash);
  try{localStorage.setItem(state.prefix+state.id,JSON.stringify({hash:state.hash,version:1}));}catch{}
  const u=new URL(location.href);u.hash=state.hash;history.replaceState(null,'',u);
  // Original parser and renderers remain authoritative for post-stay appearance.
  if(typeof guest!=='undefined'&&guest){guest.gate='';guest.safe='';}
  const brand=document.querySelector('.brand');if(brand)brand.href=u.href;
  manifest();
 }
 function savedSelectionNote(){
  let note=document.getElementById('l70-offline-events');
  // Event panel has an explicit class in the existing renderer.
  const events=document.querySelector('#stay-events');
  if(!navigator.onLine&&events){if(!note){note=document.createElement('p');note.id='l70-offline-events';events.prepend(note);}note.textContent=copy()[2];}else note?.remove();
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||navigator.onLine)return;
  const u=new URL(a.href,location.href);if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin){e.preventDefault();toast(1);}
 },true);
 document.querySelector('#language')?.addEventListener('change',e=>{
  try{localStorage.setItem(state.prefix+state.id+':language',e.target.value);}catch{}
  const t=document.getElementById('l70-offline-message');if(t)t.textContent=copy()[Number(t.dataset.copy)];
 });
 new MutationObserver(savedSelectionNote).observe(document.getElementById('detail'),{attributes:true,attributeFilter:['open']});
 document.addEventListener('click',()=>setTimeout(savedSelectionNote,0));
 window.addEventListener('hashchange',()=>{if(location.hash.slice(1)!==state.hash)location.reload();});
 window.addEventListener('offline',savedSelectionNote);window.addEventListener('online',()=>{savedSelectionNote();start();});
 window.addEventListener('pageshow',()=>{expire();start();});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){expire();start();}});
 setInterval(expire,30000);expire();manifest();
 let starting=false,announced=false;
 async function checkReady(worker){
  if(!worker||!state.saved||!C.valid(state.hash)||C.expired(state.hash))return;
  const channel=new MessageChannel();
  const result=await new Promise(resolve=>{const timeout=setTimeout(()=>resolve(false),15000);channel.port1.onmessage=e=>{clearTimeout(timeout);if(e.data?.ready)document.documentElement.dataset.offlineVersion=e.data.version;resolve(e.data?.ready===true);channel.port1.close();};worker.postMessage({type:'VERIFY_OFFLINE'},[channel.port2]);});
  // Re-read personal storage, not just a marker set before writes completed.
  let personal=false;try{personal=JSON.parse(localStorage.getItem(state.prefix+state.id))?.hash===state.hash;}catch{}
  if(result&&navigator.onLine)worker.postMessage({type:'WARM_IMAGES'});
  if(result&&personal&&!announced){announced=true;document.documentElement.dataset.offlineReady='true';document.documentElement.dataset.offlineState='ready';toast(0);}
 }
 let updating=false;
 function activateWaiting(){
  if(!registration?.waiting)return;
  const dialog=document.getElementById('detail');if(dialog?.open){dialog.addEventListener('close',activateWaiting,{once:true});return;}
  updating=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});
 }
 navigator.serviceWorker?.addEventListener('message',event=>{
  if(event.data?.type==='L70_OFFLINE_PROGRESS'){
   document.documentElement.dataset.offlineProgress=event.data.completed+'/'+event.data.total;
  }
  if(event.data?.type==='L70_OFFLINE_ERROR'){
   document.documentElement.dataset.offlineState='retry';
   document.documentElement.dataset.offlineError=event.data.message;
   starting=false;setTimeout(start,30000);
  }
 });
 let hadController=Boolean(navigator.serviceWorker?.controller);
 function reloadUpdated(){const dialog=document.getElementById('detail');if(dialog?.open){dialog.addEventListener('close',reloadUpdated,{once:true});return;}location.reload();}
 navigator.serviceWorker?.addEventListener('controllerchange',()=>{if(updating||hadController)reloadUpdated();else{hadController=true;checkReady(navigator.serviceWorker.controller);}});
 async function start(){
  if(starting||!('serviceWorker' in navigator)||!isSecureContext)return;starting=true;document.documentElement.dataset.offlineState='starting';
  try{
   registration=await navigator.serviceWorker.register(new URL('sw.js',state.base),{scope:state.base,updateViaCache:'none'});
   document.documentElement.dataset.offlineState='saving';
   registration.addEventListener('updatefound',()=>{const w=registration.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed'&&registration.waiting)activateWaiting();});});
   if(registration.waiting)activateWaiting();
   if(navigator.onLine)registration.update().catch(()=>{});
   const ready=await navigator.serviceWorker.ready;await checkReady(ready.active);
   navigator.storage?.persist?.().catch(()=>{});
  }catch(error){document.documentElement.dataset.offlineState='unavailable';document.documentElement.dataset.offlineError=error.message;}finally{starting=false;}
 }
 start();
})();
