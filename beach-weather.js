/* Prototype: Open-Meteo evaluation endpoints. Production requires licensed endpoints. */
(function(root){
 'use strict';
 const COPY={
 sl:{title:'Vreme in morje',intro:'Napoved za naslednje ure',labels:['Temperatura','Dež','Veter','Valovi'],time:'Lokalni čas',received:'Preneseni podatki',weather:'Vreme',sea:'Morje',loading:'Pridobivamo najnovejšo napoved…',offline:'Brez povezave: prikazane so zadnje shranjene napovedi, ki jih ni mogoče posodobiti.',empty:'Za napoved je potrebna internetna povezava.',error:'Napovedi trenutno ni mogoče posodobiti.',note:'Napoved za obalno območje: stanje morja ob obali se lahko razlikuje.',rain:'Verjetnost dežja'},
 hr:{title:'Vrijeme i more',intro:'Prognoza za sljedećih nekoliko sati',labels:['Temperatura','Kiša','Vjetar','Valovi'],time:'Lokalno vrijeme',received:'Podaci preuzeti',weather:'Vrijeme',sea:'More',loading:'Dohvaćamo najnoviju prognozu…',offline:'Bez veze: prikazane su posljednje spremljene prognoze i nije ih moguće ažurirati.',empty:'Za prognozu je potrebna internetska veza.',error:'Prognozu trenutačno nije moguće ažurirati.',note:'Prognoza za obalno područje: stanje mora uz obalu može se razlikovati.',rain:'Vjerojatnost kiše'},
 it:{title:'Meteo e mare',intro:'Le previsioni per le prossime ore',labels:['Temperatura','Pioggia','Vento','Onde'],time:'Ora locale',received:'Dati scaricati',weather:'Meteo',sea:'Mare',loading:'Stiamo cercando le previsioni aggiornate…',offline:'Senza connessione: queste sono le ultime previsioni salvate, non aggiornabili.',empty:'Le previsioni richiedono una connessione Internet.',error:'Le previsioni non sono aggiornabili in questo momento.',note:'Previsioni per la zona costiera: le condizioni del mare a riva possono differire.',rain:'Probabilità di pioggia'},
 en:{title:'Weather & sea',intro:'The forecast for the next few hours',labels:['Temperature','Rain','Wind','Waves'],time:'Local time',received:'Data downloaded',weather:'Weather',sea:'Sea',loading:'Looking for the latest forecast…',offline:'Offline: these are the last saved forecasts and cannot be updated.',empty:'An Internet connection is needed for the forecast.',error:'The forecast cannot be updated at the moment.',note:'Coastal forecast: sea conditions at the shore may differ.',rain:'Chance of rain'},
 de:{title:'Wetter & Meer',intro:'Die Vorhersage für die nächsten Stunden',labels:['Temperatur','Regen','Wind','Wellen'],time:'Ortszeit',received:'Daten geladen',weather:'Wetter',sea:'Meer',loading:'Die aktuelle Vorhersage wird geladen…',offline:'Offline: Dies sind die zuletzt gespeicherten Vorhersagen. Eine Aktualisierung ist nicht möglich.',empty:'Für die Vorhersage ist eine Internetverbindung erforderlich.',error:'Die Vorhersage kann derzeit nicht aktualisiert werden.',note:'Vorhersage für die Küstenregion: Am Ufer können die Meeresbedingungen abweichen.',rain:'Regenwahrscheinlichkeit'},
 fr:{title:'Météo et mer',intro:'Les prévisions pour les prochaines heures',labels:['Température','Pluie','Vent','Vagues'],time:'Heure locale',received:'Données téléchargées',weather:'Météo',sea:'Mer',loading:'Recherche des dernières prévisions…',offline:'Hors connexion : voici les dernières prévisions enregistrées, sans possibilité de mise à jour.',empty:'Une connexion Internet est nécessaire pour les prévisions.',error:'Les prévisions ne peuvent pas être actualisées pour le moment.',note:'Prévisions pour la zone côtière : l’état de la mer au bord de la plage peut être différent.',rain:'Probabilité de pluie'},
 es:{title:'Tiempo y mar',intro:'La previsión para las próximas horas',labels:['Temperatura','Lluvia','Viento','Olas'],time:'Hora local',received:'Datos descargados',weather:'Tiempo',sea:'Mar',loading:'Buscando la previsión actualizada…',offline:'Sin conexión: estas son las últimas previsiones guardadas y no pueden actualizarse.',empty:'La previsión requiere conexión a Internet.',error:'No se puede actualizar la previsión en este momento.',note:'Previsión para la zona costera: el estado del mar en la orilla puede ser diferente.',rain:'Probabilidad de lluvia'},
 nl:{title:'Weer en zee',intro:'De verwachting voor de komende uren',labels:['Temperatuur','Regen','Wind','Golven'],time:'Lokale tijd',received:'Gegevens opgehaald',weather:'Weer',sea:'Zee',loading:'De nieuwste verwachting wordt opgehaald…',offline:'Offline: dit zijn de laatst opgeslagen verwachtingen. Bijwerken is niet mogelijk.',empty:'Voor de verwachting is een internetverbinding nodig.',error:'De verwachting kan momenteel niet worden bijgewerkt.',note:'Verwachting voor het kustgebied: de zee aan de waterlijn kan hiervan afwijken.',rain:'Kans op regen'},
 pl:{title:'Pogoda i morze',intro:'Prognoza na najbliższe godziny',labels:['Temperatura','Deszcz','Wiatr','Fale'],time:'Czas lokalny',received:'Dane pobrane',weather:'Pogoda',sea:'Morze',loading:'Pobieramy aktualną prognozę…',offline:'Brak połączenia: to ostatnie zapisane prognozy, których nie można teraz zaktualizować.',empty:'Prognoza wymaga połączenia z Internetem.',error:'Nie można teraz zaktualizować prognozy.',note:'Prognoza dla strefy przybrzeżnej: warunki morza przy brzegu mogą być inne.',rain:'Prawdopodobieństwo deszczu'},
 ro:{title:'Vremea și marea',intro:'Prognoza pentru următoarele ore',labels:['Temperatură','Ploaie','Vânt','Valuri'],time:'Ora locală',received:'Date descărcate',weather:'Vreme',sea:'Mare',loading:'Căutăm prognoza actualizată…',offline:'Fără conexiune: acestea sunt ultimele prognoze salvate și nu pot fi actualizate.',empty:'Prognoza necesită o conexiune la Internet.',error:'Prognoza nu poate fi actualizată momentan.',note:'Prognoză pentru zona de coastă: starea mării la mal poate fi diferită.',rain:'Probabilitate de ploaie'},
 cs:{title:'Počasí a moře',intro:'Předpověď na nejbližší hodiny',labels:['Teplota','Déšť','Vítr','Vlny'],time:'Místní čas',received:'Data stažena',weather:'Počasí',sea:'Moře',loading:'Načítáme aktuální předpověď…',offline:'Bez připojení: toto jsou poslední uložené předpovědi, které nelze aktualizovat.',empty:'Pro předpověď je nutné připojení k internetu.',error:'Předpověď nyní nelze aktualizovat.',note:'Předpověď pro pobřežní oblast: stav moře u břehu se může lišit.',rain:'Pravděpodobnost deště'},
 hu:{title:'Időjárás és tenger',intro:'Előrejelzés a következő órákra',labels:['Hőmérséklet','Eső','Szél','Hullámok'],time:'Helyi idő',received:'Adatok letöltve',weather:'Időjárás',sea:'Tenger',loading:'A friss előrejelzés betöltése…',offline:'Nincs internetkapcsolat: a legutóbb mentett előrejelzések láthatók, frissítés nélkül.',empty:'Az előrejelzéshez internetkapcsolat szükséges.',error:'Az előrejelzés jelenleg nem frissíthető.',note:'Előrejelzés a partvidékre: a vízparton a tenger állapota eltérhet.',rain:'Eső valószínűsége'},
 bg:{title:'Времето и морето',intro:'Прогноза за следващите часове',labels:['Температура','Дъжд','Вятър','Вълни'],time:'Местно време',received:'Данните са изтеглени',weather:'Време',sea:'Море',loading:'Зареждаме актуалната прогноза…',offline:'Няма връзка: това са последните запазени прогнози и не могат да бъдат обновени.',empty:'За прогнозата е необходима интернет връзка.',error:'Прогнозата не може да бъде обновена в момента.',note:'Прогноза за крайбрежната зона: състоянието на морето до брега може да е различно.',rain:'Вероятност за дъжд'},
 ja:{title:'天気と海',intro:'これから数時間の予報',labels:['気温','雨','風','波'],time:'現地時間',received:'データ取得',weather:'天気',sea:'海',loading:'最新の予報を取得しています…',offline:'オフラインのため、最後に保存した予報を表示しています。更新はできません。',empty:'予報の取得にはインターネット接続が必要です。',error:'現在、予報を更新できません。',note:'沿岸地域の予報です。波打ち際の海況は異なる場合があります。',rain:'降水確率'}
 };
 const SHORT_TEMP={sl:'Temp.',hr:'Temp.',it:'Temp.',en:'Temp.',de:'Temp.',fr:'Temp.',es:'Temp.',nl:'Temp.',pl:'Temp.',ro:'Temp.',cs:'Teplota',hu:'Hőm.',bg:'Темп.',ja:'気温'};
 const SPECS={weather:{url:'https://api.open-meteo.com/v1/forecast',fields:['temperature_2m','precipitation_probability','wind_speed_10m','wind_direction_10m'],units:['°C','%','km/h','°'],model:'icon_seamless'},marine:{url:'https://marine-api.open-meteo.com/v1/marine',fields:['wave_height','wave_direction'],units:['m','°'],model:'ewam'}};
 const COORDS={latitude:43.67546,longitude:13.28702},HOUR=3600000,TTL=30*60000,MAX_AGE=6*HOUR;
 function validData(data,kind){
  const spec=SPECS[kind],h=data?.hourly,u=data?.hourly_units;
  if(!spec||!Array.isArray(h?.time)||h.time.length<7||h.time.length>240||u?.time!=='unixtime')return false;
  if(!h.time.every((t,i,a)=>Number.isSafeInteger(t)&&t>=1577836800&&t<=4102444800&&(i===0||t>a[i-1])))return false;
  const ranges={temperature_2m:[-60,65],precipitation_probability:[0,100],wind_speed_10m:[0,400],wind_direction_10m:[0,360],wave_height:[0,40],wave_direction:[0,360]};
  return spec.fields.every((f,i)=>u[f]===spec.units[i]&&Array.isArray(h[f])&&h[f].length===h.time.length&&h[f].every(v=>v===null||typeof v==='number'&&Number.isFinite(v)&&v>=ranges[f][0]&&v<=ranges[f][1]));
 }
 function usable(record,now=Date.now()){return !!record&&Number.isFinite(record.savedAt)&&record.savedAt<=now+60000&&now-record.savedAt<=MAX_AGE;}
 function valueAt(record,field,t){const i=record?.data?.hourly?.time.indexOf(t);return i>=0?record.data.hourly[field]?.[i]??null:null;}
 function slots(now=Date.now()){const t=Math.ceil(now/HOUR)*3600;return [t,t+3*3600,t+6*3600];}
 function direction(degrees,lang){
  if(typeof degrees!=='number'||!Number.isFinite(degrees))return '';
  const n=(Math.round(((degrees%360+360)%360)/45))%8;
  const names=['sl','hr'].includes(lang)?['S','SV','V','JV','J','JZ','Z','SZ']:lang==='ja'?['北','北東','東','南東','南','南西','西','北西']:['it','fr','es'].includes(lang)?['N','NE','E','SE','S','SO','O','NO']:lang==='de'?['N','NO','O','SO','S','SW','W','NW']:['N','NE','E','SE','S','SW','W','NW'];return names[n];
 }
 function number(value,lang,digits=0){return typeof value==='number'&&Number.isFinite(value)?new Intl.NumberFormat(lang,{minimumFractionDigits:digits,maximumFractionDigits:digits}).format(value):'—';}
 const core={COPY,SPECS,COORDS,validData,usable,valueAt,slots,direction,number,TTL,MAX_AGE,SHORT_TEMP};
 if(typeof module!=='undefined')module.exports=core;
 if(typeof document==='undefined')return;
 root.L70BeachWeather=core;
 const records={},attempts={},pending={},errors={};
 const key=k=>'l70-public-weather-marzocca-v1:'+k;
 for(const kind of Object.keys(SPECS)){
  try{const r=JSON.parse(localStorage.getItem(key(kind)));if(usable(r)&&validData(r.data,kind))records[kind]=r;else localStorage.removeItem(key(kind));}catch{}
 }
 const svg={
  emblem:'<circle cx="17" cy="7" r="3"/><path d="M17 1v1m0 10v1m6-6h-1M12 3l1 1m8 6 1 1M1 16c3-4 5 4 8 0s5 4 8 0 5 2 6 0M1 21c3-4 5 4 8 0s5 4 8 0 5 2 6 0"/>',
  temperature:'<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 8v9"/><circle cx="12" cy="18" r="1"/>',
  rain:'<path d="M6 13a4 4 0 0 1 0-8 6 6 0 0 1 11-1 4 4 0 1 1 1 9H6m2 3-1 3m6-3-1 3m6-3-1 3"/>',
  wind:'<path d="M2 7h13a3 3 0 1 0-3-3M2 12h18a2 2 0 1 0-2-2M2 17h12a3 3 0 1 1-3 3"/>',
  waves:'<path d="M2 6c3-4 5 4 8 0s5 4 8 0 3 1 4 0M2 12c3-4 5 4 8 0s5 4 8 0 3 1 4 0M2 18c3-4 5 4 8 0s5 4 8 0 3 1 4 0"/>'};
 function icon(name){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');s.innerHTML=svg[name];return s;}
 function el(tag,className,text){const n=document.createElement(tag);if(className)n.className=className;if(text!==undefined)n.textContent=text;return n;}
 function stamp(t,lang){return new Intl.DateTimeFormat(lang,{timeZone:'Europe/Rome',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).format(new Date(t));}
 function paint(){
  const panel=document.getElementById('beach-weather');if(!panel)return;
  const lang=panel.dataset.lang,c=COPY[lang]||COPY.it,now=Date.now();
  const w=usable(records.weather,now)?records.weather:null,m=usable(records.marine,now)?records.marine:null;
  const has=!!w||!!m;
  const grid=panel.querySelector('.beach-weather__table');grid.hidden=!has;
  panel.querySelector('.beach-weather__intro').textContent=c.intro;
  if(has){
   const times=slots(now),head=grid.tHead.rows[0];head.replaceChildren();const first=el('th','',c.time);first.scope='col';head.append(first);
   for(const t of times){const th=el('th');th.scope='col';const time=el('time');time.dateTime=new Date(t*1000).toISOString();time.append(el('span','',new Intl.DateTimeFormat(lang,{timeZone:'Europe/Rome',weekday:'short',day:'numeric'}).format(t*1000)),el('strong','',new Intl.DateTimeFormat(lang,{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(t*1000)));th.append(time);head.append(th);}
   const tbody=grid.tBodies[0];tbody.replaceChildren();
   for(const [i,field,unit,kind,iconName] of [[0,'temperature_2m','°C','weather','temperature'],[1,'precipitation_probability','%','weather','rain'],[2,'wind_speed_10m','km/h','weather','wind'],[3,'wave_height','m','marine','waves']]){
    const tr=el('tr'),th=el('th');th.scope='row';const label=el('span','beach-weather__metric');label.append(icon(iconName),el('span','',i===0?SHORT_TEMP[lang]:c.labels[i]));th.append(label);th.setAttribute('aria-label',i===1?c.rain:c.labels[i]);th.title=i===1?c.rain:c.labels[i];tr.append(th);
    for(const t of times){const r=kind==='weather'?w:m,v=valueAt(r,field,t),cell=el('td','',number(v,lang,i===3?1:0));if(v!==null){const wind=i===2?direction(valueAt(w,'wind_direction_10m',t),lang):'';cell.append(el('span','beach-weather__unit',unit+(wind?' · '+wind:'')));}tr.append(cell);}tbody.append(tr);
   }
  }
  let status='',mode='';
  if(!navigator.onLine){status=has?c.offline:c.empty;mode='offline';}
  else if(Object.keys(pending).some(k=>pending[k])){status=c.loading;mode='loading';}
  else if(errors.weather||errors.marine||has&&(!w||!m)||[w,m].some(r=>r&&now-r.savedAt>TTL)){status=c.error;mode='stale';}
  else if(!has){status=c.empty;mode='empty';}
  panel.dataset.status=mode;
  const downloaded=[w?c.weather+' '+stamp(w.savedAt,lang):'',m?c.sea+' '+stamp(m.savedAt,lang):''].filter(Boolean).join(' · ');
  panel.querySelector('.beach-weather__status').textContent=[status,downloaded?c.received+': '+downloaded:''].filter(Boolean).join(' ');
 }
 async function load(kind){
  const now=Date.now();if(!navigator.onLine||pending[kind]||usable(records[kind],now)&&now-records[kind].savedAt<TTL||attempts[kind]&&now-attempts[kind]<5*60000)return;
  attempts[kind]=now;pending[kind]=true;errors[kind]=false;paint();
  const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
  try{
   const spec=SPECS[kind],u=new URL(spec.url);u.search=new URLSearchParams({...COORDS,hourly:spec.fields.join(','),models:spec.model,timezone:'UTC',timeformat:'unixtime',forecast_days:'3',...(kind==='marine'?{cell_selection:'sea'}:{})});
   const response=await fetch(u,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-store'});if(!response.ok)throw new Error('Forecast unavailable');
   const data=await response.json();if(!validData(data,kind))throw new Error('Invalid forecast');
   // Keep only public forecasts; no guest data or URL fragments are sent or stored here.
   records[kind]={savedAt:Date.now(),data:{hourly:data.hourly,hourly_units:data.hourly_units}};
   try{localStorage.setItem(key(kind),JSON.stringify(records[kind]));}catch{}
  }catch{errors[kind]=true;}finally{clearTimeout(timeout);pending[kind]=false;paint();}
 }
 function refresh(){if(document.getElementById('beach-weather')){paint();load('weather');load('marine');}}
 function mount(lang,area){
  if(!area)return;
  const c=COPY[lang]||COPY.it,panel=el('section','beach-weather');panel.id='beach-weather';panel.dataset.lang=lang;panel.setAttribute('aria-labelledby','beach-weather-title');
  const head=el('div','beach-weather__head'),emblem=el('span','beach-weather__emblem');emblem.append(icon('emblem'));const titles=el('div');titles.append(el('h3','beach-weather__title','Marzocca'));titles.lastChild.id='beach-weather-title';head.append(emblem,titles);panel.append(head,el('p','beach-weather__intro',c.intro));
  const table=el('table','beach-weather__table');table.setAttribute('aria-label',c.intro);table.createTHead().insertRow();table.createTBody();panel.append(table);
  const status=el('p','beach-weather__status');status.setAttribute('role','status');panel.append(status,el('p','beach-weather__foot',c.note));
  const sources=el('span','beach-weather__sources');for(const [i,name,url] of [[0,'Open-Meteo','https://open-meteo.com/'],[1,'DWD · ICON / EWAM','https://www.dwd.de/EN/ourservices/nwp_forecast_data/nwp_forecast_data.html']]){if(i)sources.append(document.createTextNode(' · '));const a=el('a','',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';sources.append(a);}panel.append(sources);area.append(panel);refresh();
 }
 function closeWeather(){const win=document.getElementById('beach-weather-dialog');if(win?.open)win.close();}
 function openWeather(lang){
  let win=document.getElementById('beach-weather-dialog');
  if(!win){
   win=el('dialog','beach-weather-window');win.id='beach-weather-dialog';win.setAttribute('aria-labelledby','beach-weather-dialog-title');
   const bar=el('div','dialog-bar'),title=el('h2');title.id='beach-weather-dialog-title';title.tabIndex=-1;title.setAttribute('autofocus','');title.setAttribute('data-l70-dialog-heading','');
   const close=el('button','beach-weather-close','×');close.type='button';close.addEventListener('click',closeWeather);bar.append(title,close);
   const body=el('div','beach-weather-window__body');win.append(bar,body);document.body.append(win);
   win.addEventListener('close',()=>{if(!win.open)body.replaceChildren();});
  }
  win.querySelector('h2').textContent=(COPY[lang]||COPY.it).title;
  win.querySelector('.beach-weather-close').setAttribute('aria-label',GUIDE[lang]?.close||GUIDE.it.close);
  const body=win.querySelector('.beach-weather-window__body');body.replaceChildren();
  win.showModal();win.querySelector('h2').focus({preventScroll:true});mount(lang,body);
 }
 function mountLauncher(lang){
  const area=document.getElementById('area-content');if(!area)return;
  const row=el('div','beach-weather-launch-row'),button=el('button','beach-weather-launch');button.type='button';
  button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','beach-weather-dialog');
  button.append(icon('emblem'),el('span','',(COPY[lang]||COPY.it).title));button.addEventListener('click',()=>openWeather(lang));
  row.append(button);area.append(row);
 }
 const previous=renderAreaSection;
 renderAreaSection=function(index,lang){closeWeather();previous(index,lang);if(index===15)mountLauncher(lang);};
 document.getElementById('detail').addEventListener('close',closeWeather);
 new MutationObserver(()=>{if(document.documentElement.classList.contains('post-stay'))closeWeather();}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 window.addEventListener('online',()=>{attempts.weather=attempts.marine=0;refresh();});window.addEventListener('offline',paint);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh();});
 setInterval(()=>{if(document.visibilityState==='visible')refresh();},60000);
})(typeof window!=='undefined'?window:{});
