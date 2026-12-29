'use strict';
// Approved wood variant: greetings and signature depend on the stay, in Europe/Rome.
const WOOD_STAY_COPY = {sl:{"subtitle":"Vodnik po vašem dopustu po meri","before":["Veselimo se vašega prihoda","Veselimo se tvojega prihoda"],"during":["Veseli smo, da ste z nami","Veseli smo, da si z nami"],"departure":["Želimo vam srečno pot domov","Želimo ti srečno pot domov"]},hr:{"subtitle":"Vodič za vaš odmor po mjeri","before":["Veselimo se vašem dolasku","Veselimo se tvom dolasku"],"during":["Drago nam je što ste s nama","Drago nam je što si s nama"],"departure":["Želimo vam sretan povratak kući","Želimo ti sretan povratak kući"]},
 "it": {
  "subtitle": "La guida su misura per la tua vacanza",
  "before": [
   "Vi aspettiamo",
   "Ti aspettiamo"
  ],
  "during": [
   "Felici di accogliervi",
   "Felici di accoglierti"
  ],
  "departure": [
   "Vi auguriamo un buon rientro",
   "Ti auguriamo un buon rientro"
  ]
 },
 "en": {
  "subtitle": "A tailor-made guide for your holiday",
  "before": [
   "We look forward to welcoming you",
   "We look forward to welcoming you"
  ],
  "during": [
   "Happy to welcome you",
   "Happy to welcome you"
  ],
  "departure": [
   "We wish you a pleasant journey home",
   "We wish you a pleasant journey home"
  ]
 },
 "de": {
  "subtitle": "Der maßgeschneiderte Begleiter für deinen Urlaub",
  "before": [
   "Wir freuen uns auf euch",
   "Wir freuen uns auf dich"
  ],
  "during": [
   "Froh, euch begrüßen zu dürfen",
   "Froh, dich begrüßen zu dürfen"
  ],
  "departure": [
   "Wir wünschen euch eine gute Heimreise",
   "Wir wünschen dir eine gute Heimreise"
  ]
 },
 "fr": {
  "subtitle": "Le guide sur mesure pour tes vacances",
  "before": [
   "Nous vous attendons",
   "Nous t’attendons"
  ],
  "during": [
   "Heureux de vous accueillir",
   "Heureux de t’accueillir"
  ],
  "departure": [
   "Nous vous souhaitons un bon retour",
   "Nous te souhaitons un bon retour"
  ]
 },
 "es": {
  "subtitle": "La guía a medida para tus vacaciones",
  "before": [
   "Os esperamos",
   "Te esperamos"
  ],
  "during": [
   "Encantados de recibiros",
   "Encantados de recibirte"
  ],
  "departure": [
   "Os deseamos un buen viaje de vuelta",
   "Te deseamos un buen viaje de vuelta"
  ]
 },
 "nl": {
  "subtitle": "De gids op maat voor jouw vakantie",
  "before": [
   "We kijken uit naar jullie komst",
   "We kijken uit naar je komst"
  ],
  "during": [
   "Blij jullie te mogen verwelkomen",
   "Blij je te mogen verwelkomen"
  ],
  "departure": [
   "We wensen jullie een goede reis naar huis",
   "We wensen je een goede reis naar huis"
  ]
 },
 "pl": {
  "subtitle": "Przewodnik dopasowany do Twoich wakacji",
  "before": [
   "Czekamy na Was",
   "Czekamy na Ciebie"
  ],
  "during": [
   "Miło Was gościć",
   "Miło Cię gościć"
  ],
  "departure": [
   "Życzymy Wam szczęśliwego powrotu",
   "Życzymy Ci szczęśliwego powrotu"
  ]
 },
 "ro": {
  "subtitle": "Ghidul creat special pentru vacanța ta",
  "before": [
   "Vă așteptăm",
   "Te așteptăm"
  ],
  "during": [
   "Bucuroși să vă primim",
   "Bucuroși să te primim"
  ],
  "departure": [
   "Vă dorim drum bun spre casă",
   "Îți dorim drum bun spre casă"
  ]
 },
 "cs": {
  "subtitle": "Průvodce na míru pro tvou dovolenou",
  "before": [
   "Těšíme se na vás",
   "Těšíme se na tebe"
  ],
  "during": [
   "Rádi vás vítáme",
   "Rádi tě vítáme"
  ],
  "departure": [
   "Přejeme vám šťastnou cestu domů",
   "Přejeme ti šťastnou cestu domů"
  ]
 },
 "hu": {
  "subtitle": "Személyre szabott útmutató a nyaralásodhoz",
  "before": [
   "Várunk benneteket",
   "Várunk téged"
  ],
  "during": [
   "Örömmel látunk vendégül benneteket",
   "Örömmel látunk vendégül"
  ],
  "departure": [
   "Jó hazautat kívánunk nektek",
   "Jó hazautat kívánunk neked"
  ]
 },
 "bg": {
  "subtitle": "Пътеводител, създаден за твоята почивка",
  "before": [
   "Очакваме ви",
   "Очакваме те"
  ],
  "during": [
   "С радост ви посрещаме",
   "С радост те посрещаме"
  ],
  "departure": [
   "Желаем ви приятно пътуване към дома",
   "Желаем ти приятно пътуване към дома"
  ]
 },
 "ja": {
  "subtitle": "あなたの休暇に合わせた専用ガイド",
  "before": [
   "皆さまのお越しをお待ちしています",
   "お越しをお待ちしています"
  ],
  "during": [
   "皆さまを心より歓迎します",
   "心より歓迎します"
  ],
  "departure": [
   "皆さま、どうぞお気をつけてお帰りください",
   "どうぞお気をつけてお帰りください"
  ]
 }
};
function woodStayDate(value){
 return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value+'T12:00:00Z'))&&new Date(value+'T12:00:00Z').toISOString().slice(0,10)===value;
}
function woodStayPhase(g,now=new Date()){
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 if(!woodStayDate(g?.arrival)||!woodStayDate(g?.departure)||g.arrival>=g.departure)return null;
 return today<g.arrival?'before':today>g.departure?'after':today===g.departure?'departure':'during';
}
function woodKnownSolo(g,hash=location.hash){return guestKnownSolo(g,hash);}

const WOOD_HOLIDAY_SLOGAN={sl:"Vodnik po vašem dopustu po meri",hr:"Vodič za vaš odmor po mjeri","it":"La guida alla tua vacanza su misura","en":"Your tailor-made holiday","de":"Dein Urlaub nach Maß","fr":"Tes vacances sur mesure","es":"Tus vacaciones a medida","nl":"Jouw vakantie op maat","pl":"Twoje wakacje na miarę","ro":"Vacanța ta pe măsura ta","cs":"Tvá dovolená na míru","hu":"A rád szabott nyaralás","bg":"Твоята почивка по мярка","ja":"あなたに合わせた休暇"};
// Arrival/departure reminders replace only the holiday slogan, preserving its typography.
const WOOD_DAY_REMINDERS={sl:["V sobo lahko vstopite danes od 15.00.","Danes je dan odhoda: prosimo, zapustite sobo do 10.00.","V sobe lahko vstopite danes od 15.00.","Danes je dan odhoda: prosimo, zapustite sobe do 10.00.","Nasvidenje, {name}!"],hr:["U sobu možete ući danas od 15:00.","Danas je dan odlaska: molimo vas da napustite sobu do 10:00.","U sobe možete ući danas od 15:00.","Danas je dan odlaska: molimo vas da napustite sobe do 10:00.","Doviđenja, {name}!"],
 "it": [
  "Potrai entrare in camera a partire dalle 15:00 di oggi.",
  "Oggi è il giorno della partenza: ti preghiamo di lasciare la camera entro le 10:00 di questa mattina.",
  "Potrai entrare nelle camere a partire dalle 15:00 di oggi.",
  "Oggi è il giorno della partenza: ti preghiamo di lasciare le camere entro le 10:00 di questa mattina.",
  "Arrivederci, {name}!"
 ],
 "en": [
  "You can access your room from 3:00 pm today.",
  "Today is departure day: please vacate your room by 10:00 this morning.",
  "You can access your rooms from 3:00 pm today.",
  "Today is departure day: please vacate your rooms by 10:00 this morning.",
  "Goodbye, {name}!"
 ],
 "de": [
  "Dein Zimmer steht dir heute ab 15:00 Uhr zur Verfügung.",
  "Heute ist Abreisetag: Bitte verlasse dein Zimmer bis 10:00 Uhr heute Morgen.",
  "Eure Zimmer stehen euch heute ab 15:00 Uhr zur Verfügung.",
  "Heute ist Abreisetag: Bitte verlasst eure Zimmer bis 10:00 Uhr heute Morgen.",
  "Auf Wiedersehen, {name}!"
 ],
 "fr": [
  "Tu pourras accéder à ta chambre à partir de 15 h aujourd’hui.",
  "Aujourd’hui, c’est le jour du départ : merci de libérer ta chambre avant 10 h ce matin.",
  "Vous pourrez accéder à vos chambres à partir de 15 h aujourd’hui.",
  "Aujourd’hui, c’est le jour du départ : merci de libérer vos chambres avant 10 h ce matin.",
  "Au revoir, {name} !"
 ],
 "es": [
  "Podrás entrar en tu habitación a partir de las 15:00 de hoy.",
  "Hoy es el día de salida: deberás dejar la habitación antes de las 10:00 de esta mañana.",
  "Podréis entrar en las habitaciones a partir de las 15:00 de hoy.",
  "Hoy es el día de salida: deberéis dejar las habitaciones antes de las 10:00 de esta mañana.",
  "¡Hasta pronto, {name}!"
 ],
 "nl": [
  "Je kunt vandaag vanaf 15:00 uur je kamer in.",
  "Vandaag is de vertrekdag: verlaat je kamer uiterlijk om 10:00 uur vanochtend.",
  "Jullie kunnen vandaag vanaf 15:00 uur de kamers in.",
  "Vandaag is de vertrekdag: verlaat de kamers uiterlijk om 10:00 uur vanochtend.",
  "Tot ziens, {name}!"
 ],
 "pl": [
  "Możesz wejść do pokoju dzisiaj od godziny 15:00.",
  "Dziś jest dzień wyjazdu: opuść pokój do godziny 10:00 dzisiejszego ranka.",
  "Możecie wejść do pokoi dzisiaj od godziny 15:00.",
  "Dziś jest dzień wyjazdu: opuśćcie pokoje do godziny 10:00 dzisiejszego ranka.",
  "Do zobaczenia, {name}!"
 ],
 "ro": [
  "Vei putea intra în cameră începând de astăzi de la ora 15:00.",
  "Astăzi este ziua plecării: va trebui să eliberezi camera până la ora 10:00 în această dimineață.",
  "Veți putea intra în camere începând de astăzi de la ora 15:00.",
  "Astăzi este ziua plecării: va trebui să eliberați camerele până la ora 10:00 în această dimineață.",
  "La revedere, {name}!"
 ],
 "cs": [
  "Do pokoje můžeš vstoupit dnes od 15:00.",
  "Dnes je den odjezdu: pokoj prosím opusť do 10:00 dnes dopoledne.",
  "Do pokojů můžete vstoupit dnes od 15:00.",
  "Dnes je den odjezdu: pokoje prosím opusťte do 10:00 dnes dopoledne.",
  "Na shledanou, {name}!"
 ],
 "hu": [
  "A szobát ma 15:00 órától foglalhatod el.",
  "Ma van az elutazás napja: a szobát ma délelőtt 10:00 óráig kell elhagynod.",
  "A szobákat ma 15:00 órától foglalhatjátok el.",
  "Ma van az elutazás napja: a szobákat ma délelőtt 10:00 óráig kell elhagynotok.",
  "Viszontlátásra, {name}!"
 ],
 "bg": [
  "Можеш да влезеш в стаята днес след 15:00 ч.",
  "Днес е денят на заминаване: трябва да освободиш стаята до 10:00 ч. тази сутрин.",
  "Можете да влезете в стаите днес след 15:00 ч.",
  "Днес е денят на заминаване: трябва да освободите стаите до 10:00 ч. тази сутрин.",
  "Довиждане, {name}!"
 ],
 "ja": [
  "本日は15:00からお部屋をご利用いただけます。",
  "本日はご出発日です。今朝10:00までにお部屋をお空けください。",
  "本日は15:00から各お部屋をご利用いただけます。",
  "本日はご出発日です。今朝10:00までに各お部屋をお空けください。",
  "{name}様、またのお越しを！"
 ]
};
function woodDayReminder(g,lang,now=new Date()){
 const phase=woodStayPhase(g,now);
 if(!phase||phase==='before'||phase==='after')return '';
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 const copy=WOOD_DAY_REMINDERS[lang]||WOOD_DAY_REMINDERS.it;
 const offset=g.rooms?.length>1?2:0;
 let text=phase==='departure'?copy[offset+1]:today===g.arrival?copy[offset]:'';
 // Occupancy determines the Italian verb; room count only determines camera/camere.
 if(lang==='it'&&!woodKnownSolo(g))text=text.replace('Potrai','Potrete').replace('ti preghiamo','vi preghiamo');
 return text;
}
function renderWoodSubtitle(subtitle,lang){
 const reminder=woodDayReminder(guest,lang);
 const text=reminder||(WOOD_HOLIDAY_SLOGAN[lang]||WOOD_HOLIDAY_SLOGAN.it);
 subtitle.classList.toggle('stay-day-reminder',Boolean(reminder));
 if(subtitle.textContent!==text)subtitle.textContent=text;
 // Use the full photo width rather than the narrower greeting column.
 const hero=document.querySelector('.hero');
 if(hero&&subtitle.parentElement!==hero)hero.append(subtitle);
}
function woodFarewellExclamation(text,lang){
 return text.replace(/[.!！。\s]+$/u,'')+(lang==='ja'?'！':lang==='fr'?' !':'!');
}


const WOOD_POST_STAY_COPY={sl:{"thanks":"Hvala, {name}, da ste bivali pri nas!","soloThanks":"Hvala, {name}, za bivanje pri nas!","generic":"Hvala, da ste bivali pri nas!","invite":["Z veseljem vas bomo spet sprejeli, kadar koli si boste želeli!","Z veseljem te bomo spet sprejeli, kadar koli si boš želel/a!"],"call":"Pokličite nas","write":"Pišite nam"},hr:{"thanks":"Hvala, {name}, što ste boravili kod nas!","soloThanks":"Hvala, {name}, na boravku kod nas!","generic":"Hvala što ste boravili kod nas!","invite":["Rado ćemo vas ponovno ugostiti kad god poželite!","Rado ćemo te ponovno ugostiti kad god poželiš!"],"call":"Nazovite nas","write":"Pišite nam"},"it":{"thanks":"Grazie, {name}, per aver soggiornato con noi!","generic":"Grazie per aver soggiornato con noi!","invite":["Saremo felici di accogliervi di nuovo, quando vorrete!","Saremo felici di accoglierti di nuovo, quando vorrai!"],"call":"Chiamaci","write":"Scrivici"},"en":{"thanks":"Thank you, {name}, for staying with us!","generic":"Thank you for staying with us!","invite":["We’d be happy to welcome you back whenever you wish!","We’d be happy to welcome you back whenever you wish!"],"call":"Call","write":"Write to us"},"de":{"thanks":"Danke, {name}, für euren Aufenthalt bei uns!","soloThanks":"Danke, {name}, für deinen Aufenthalt bei uns!","generic":"Vielen Dank für den Aufenthalt bei uns!","invite":["Wir freuen uns, euch jederzeit wieder begrüßen zu dürfen!","Wir freuen uns, dich jederzeit wieder begrüßen zu dürfen!"],"call":"Anrufen","write":"Schreibt uns","soloWrite":"Schreib uns"},"fr":{"thanks":"Merci, {name}, d’avoir séjourné chez nous !","generic":"Merci d’avoir séjourné chez nous !","invite":["Nous serons heureux de vous accueillir à nouveau, quand vous le souhaiterez !","Nous serons heureux de t’accueillir à nouveau, quand tu le souhaiteras !"],"call":"Appeler","write":"Écrivez-nous","soloWrite":"Écris-nous"},"es":{"thanks":"¡Gracias, {name}, por alojaros con nosotros!","soloThanks":"¡Gracias, {name}, por alojarte con nosotros!","generic":"¡Gracias por vuestra estancia!","soloGeneric":"¡Gracias por tu estancia!","invite":["¡Estaremos encantados de recibiros de nuevo cuando queráis!","¡Estaremos encantados de recibirte de nuevo cuando quieras!"],"call":"Llamar","write":"Escribidnos","soloWrite":"Escríbenos"},"nl":{"thanks":"Bedankt, {name}, voor jullie verblijf bij ons!","soloThanks":"Bedankt, {name}, voor je verblijf bij ons!","generic":"Bedankt voor het verblijf bij ons!","invite":["We verwelkomen jullie graag opnieuw, wanneer jullie maar willen!","We verwelkomen je graag opnieuw, wanneer je maar wilt!"],"call":"Bellen","write":"Schrijf ons"},"pl":{"thanks":"Dziękujemy, {name}, za pobyt u nas!","generic":"Dziękujemy za pobyt u nas!","invite":["Z przyjemnością ugościmy Was ponownie, kiedy tylko zechcecie!","Z przyjemnością ugościmy Cię ponownie, kiedy tylko zechcesz!"],"call":"Zadzwoń","write":"Napisz do nas"},"ro":{"thanks":"Mulțumim, {name}, că ați stat la noi!","soloThanks":"Mulțumim, {name}, că ai stat la noi!","generic":"Vă mulțumim că ați stat la noi!","soloGeneric":"Îți mulțumim că ai stat la noi!","invite":["Ne vom bucura să vă primim din nou, oricând doriți!","Ne vom bucura să te primim din nou, oricând dorești!"],"call":"Sună","write":"Scrie-ne"},"cs":{"thanks":"Děkujeme, {name}, za váš pobyt u nás!","soloThanks":"Děkujeme, {name}, za tvůj pobyt u nás!","generic":"Děkujeme za pobyt u nás!","invite":["Rádi vás znovu přivítáme, kdykoli budete chtít!","Rádi tě znovu přivítáme, kdykoli budeš chtít!"],"call":"Zavolat","write":"Napište nám","soloWrite":"Napiš nám"},"hu":{"thanks":"Köszönjük, {name}, hogy nálunk szálltatok meg!","soloThanks":"Köszönjük, {name}, hogy nálunk szálltál meg!","generic":"Köszönjük, hogy nálunk szálltatok meg!","soloGeneric":"Köszönjük, hogy nálunk szálltál meg!","invite":["Örömmel várunk vissza benneteket, amikor csak szeretnétek!","Örömmel várunk vissza, amikor csak szeretnéd!"],"call":"Hívás","write":"Írjatok nekünk","soloWrite":"Írj nekünk"},"bg":{"thanks":"Благодарим, {name}, че бяхте наши гости!","soloThanks":"Благодарим, {name}, че беше наш гост!","generic":"Благодарим, че бяхте наши гости!","soloGeneric":"Благодарим, че беше наш гост!","invite":["Ще се радваме да ви посрещнем отново, когато пожелаете!","Ще се радваме да те посрещнем отново, когато пожелаеш!"],"call":"Обади се","write":"Пишете ни","soloWrite":"Пиши ни"},"ja":{"thanks":"{name}様、ご宿泊ありがとうございました！","generic":"ご宿泊ありがとうございました！","invite":["皆さまをまたお迎えできる日を楽しみにしています。いつでもお越しください！","またお迎えできる日を楽しみにしています。いつでもお越しください！"],"call":"電話する","write":"メールする"}};
function woodPostStayText(g,lang,hash=location.hash){
 const copy=WOOD_POST_STAY_COPY[lang]||WOOD_POST_STAY_COPY.it;
 const solo=woodKnownSolo(g,hash),name=String(g?.name||'').trim();
 const thanks=name?(solo&&copy.soloThanks?copy.soloThanks:copy.thanks).replace('{name}',name):(solo&&copy.soloGeneric?copy.soloGeneric:copy.generic);
 return {thanks,invite:copy.invite[solo?1:0],call:copy.call,write:solo&&copy.soloWrite?copy.soloWrite:copy.write};
}
function renderWoodPostStay(lang,phase){
 const ended=phase==='after';
 document.documentElement.classList.toggle('post-stay',ended);
 let panel=document.getElementById('post-stay-message');
 if(!ended){panel?.remove();return;}
 const dialog=document.getElementById('detail');
 if(dialog?.open){dialog.close();activeSection=null;}
 // Clear any open operational details before showing the farewell.
 for(const id of ['detail-text','detail-links','detail-photos'])document.getElementById(id)?.replaceChildren();
 if(!panel){
  panel=document.createElement('section');panel.id='post-stay-message';panel.setAttribute('aria-labelledby','post-stay-title');panel.setAttribute('aria-live','polite');
  const title=document.createElement('h1');title.id='post-stay-title';
  const invite=document.createElement('p');invite.className='post-stay-invite';
  const signature=document.createElement('p');signature.className='post-stay-signature';signature.textContent='Cinzia e Alberto';
  const contacts=document.createElement('nav');contacts.className='post-stay-contacts';
  const call=document.createElement('a');call.href='tel:+393357739549';call.className='post-stay-call';
  const write=document.createElement('a');write.href='mailto:info@lungomare70.it';write.className='post-stay-write';
  const whatsapp=document.createElement('a');whatsapp.href='https://wa.me/393780629947';whatsapp.className='post-stay-whatsapp';whatsapp.target='_blank';whatsapp.rel='noopener noreferrer';whatsapp.setAttribute('aria-label','WhatsApp · +39 378 062 9947');
  for(const [button,path] of [[call,'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>'],[write,'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'],[whatsapp,'<path d="M21 11.5a8.8 8.8 0 0 1-13.1 7.7L3 21l1.8-4.9A8.8 8.8 0 1 1 21 11.5Z"/><path d="M8 8.5c1 4 3 6 7.5 7"/>']]){
   const icon=document.createElement('span');icon.className='post-contact-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML='<svg viewBox="0 0 24 24" focusable="false">'+path+'</svg>';
   const label=document.createElement('span');label.className='post-contact-label';button.append(icon,label);
  }
  whatsapp.querySelector('.post-contact-label').textContent='WhatsApp';
  contacts.append(call,write,whatsapp);panel.append(title,invite,signature,contacts);document.querySelector('main').append(panel);
 }
 const text=woodPostStayText(guest,lang);
 for(const [selector,value] of [['h1',text.thanks],['.post-stay-invite',text.invite],['.post-stay-call .post-contact-label',text.call],['.post-stay-write .post-contact-label',text.write]]){
  const el=panel.querySelector(selector);if(el.textContent!==value)el.textContent=value;
 }
 panel.querySelector('nav').setAttribute('aria-label',GUIDE[lang]?.contact||GUIDE.it.contact);
}

function renderWoodStayCopy(lang){
 if(!guest||guest.invalid){renderWoodPostStay(lang,null);return;}
 const copy=WOOD_STAY_COPY[lang]||WOOD_STAY_COPY.it;
 document.getElementById('personal-awaiting')?.remove();
 const subtitle=document.getElementById('subtitle');
 renderWoodSubtitle(subtitle,lang);
 const phase=woodStayPhase(guest);
 renderWoodPostStay(lang,phase);
 if(!phase||phase==='after')return;
 const text=woodFarewellExclamation(copy[phase][woodKnownSolo(guest)?1:0],lang);
 const farewell=document.getElementById('footer');
 // Preserve the approved handwriting, two lines, names, address and background.
 const intro=farewell.querySelector('.signature-intro');
 if(intro){if(intro.textContent!==text)intro.textContent=text;}
 else farewell.textContent=text+', Cinzia e Alberto';
}

const WOOD_HOUSE_RULE_ICONS=[
 // Quiet: moon. Pets: barred paw. Beach return: drying towel. Smoking: barred cigarette.
 '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/>',
 '<ellipse cx="7" cy="7.5" rx="1.5" ry="2"/><ellipse cx="12" cy="5.5" rx="1.5" ry="2"/><ellipse cx="17" cy="7.5" rx="1.5" ry="2"/><path d="M8 13c-2 2-3 5-1 6 2 1 3-1 5-1s3 2 5 1c2-1 1-4-1-6-2-3-6-3-8 0Z"/><path d="m3 3 18 18"/>',
 '<path d="M5 5h12v15H5zM8 5V3h12v14h-3M5 16h12M8 20v1m3-1v1m3-1v1"/><path d="M2 9c2-2 2-2 0-4m20 9c-2-2-2-2 0-4"/>',
 '<path d="M3 14h15v4H3zM15 14v4M20 14v4M21 11c2-4-4-3-2-7M16 10c2-3-3-3-2-6M3 3l18 18"/>'
];
function decorateHouseRules(){
 const panel=document.getElementById('area-content');
 if(!panel)return;
 [...panel.querySelectorAll(':scope > details')].forEach((row,index)=>{
  const path=WOOD_HOUSE_RULE_ICONS[index],summary=row.querySelector('summary');
  if(!path||!summary||summary.querySelector('.house-rule-icon'))return;
  const label=document.createElement('span');label.className='house-rule-label';
  label.append(...summary.childNodes);
  const icon=document.createElement('span');icon.className='house-rule-icon';icon.setAttribute('aria-hidden','true');
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('focusable','false');
  svg.innerHTML=path;icon.append(svg);
  summary.classList.add('house-rule-summary');summary.replaceChildren(icon,label);
 });
}

(() => {
 const previousGreetingState=personalGreetingState;
 personalGreetingState=function(g,lang,welcome,now=new Date()){
  const state=previousGreetingState(g,lang,welcome,now);
  return {...state,greeting:woodStayPhase(g,now)==='departure'?(WOOD_DAY_REMINDERS[lang]||WOOD_DAY_REMINDERS.it)[4]:state.greeting,awaiting:''};
 };
 const previousHeader=renderPersonalHeader;
 renderPersonalHeader=function(lang){previousHeader(lang);renderWoodStayCopy(lang);};
 const refresh=()=>{
  const lang=document.documentElement.lang||'it';
  renderPersonalHeader(lang);
  if(dialog.open&&activeSection===10)renderDepartureSection(lang);
  if(dialog.open&&activeSection===4)renderPersonalSection(4,lang);
 };
 setInterval(refresh,30000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')refresh();});
 window.addEventListener('focus',refresh);
 window.addEventListener('pageshow',refresh);

 // On departure day, use the same today's reminder in the checkout section.
 const previousDepartureSection=renderDepartureSection;
 renderDepartureSection=function(lang){
  previousDepartureSection(lang);
  if(!guest||guest.invalid||woodStayPhase(guest)!=='departure')return;
  const text=document.getElementById('detail-text');
  const paragraphs=text.textContent.split('\n\n');
  paragraphs[0]=woodDayReminder(guest,lang);
  text.textContent=paragraphs.join('\n\n');
 };

 // Move room signs from the fixed heading into the room-name row; menu signs stay intact.
 const previousOpenSection=openSection;
 openSection=function(index){
  if(guest&&!guest.invalid&&woodStayPhase(guest)==='after'){renderWoodStayCopy(document.documentElement.lang||'it');return;}
  previousOpenSection(index);
  if(index===5)decorateHouseRules();
  if(index===13){
   const text=document.getElementById('detail-text');
   text.textContent=text.textContent.replace(/([.。])\s*/, '$1\n');
   text.style.whiteSpace='pre-line';
  }
  if(index!==3||!guest||guest.invalid)return;
  const title=document.getElementById('detail-title');
  const signs=title.querySelector('.room-title-signs');
  const pictures=signs?[...signs.querySelectorAll('img')]:[];
  signs?.remove();
  document.getElementById('detail-icon').innerHTML=svg(3);
  const rows=guest.rooms.map((room,i)=>{
   const row=document.createElement('span');row.className='room-identity-row';
   const picture=pictures[i]||document.createElement('img');
   picture.src='assets/room-'+room+'-sign.png';picture.alt='';picture.width=64;picture.height=58;
   picture.className='room-identity-sign';
   const name=document.createElement('strong');name.textContent=room+' · '+ROOM_NAMES[room-1];
   row.append(picture,name);return row;
  });
  document.getElementById('detail-text').replaceChildren(...rows);
 };

 // Reuse each destination's existing, credited photograph in its collapsed row.
 function addVisitThumbnails(){
  if(![9,12].includes(activeSection))return;
  const isFood=activeSection===12;
  for(const row of document.querySelectorAll('#area-content .place-disclosure')){
   const summary=row.querySelector('summary');
   const placeName=summary?.querySelector('.place-name');
   if(isFood&&placeName?.textContent.trim()==='Madonnina del Pescatore'&&!placeName.querySelector('.michelin-list-stars')){
    const stars=document.createElement('span');stars.className='michelin-list-stars';stars.setAttribute('aria-label','2 MICHELIN');stars.style.cssText='display:inline-flex;vertical-align:middle;gap:2px;margin-left:.4rem';
    for(let count=0;count<2;count++){const star=document.createElement('img');star.src='https://guide.michelin.com/assets/images/icons/michelin-star_8519-e01f8a46cd78113499b826a74e01e7ac.svg';star.alt='';star.width=18;star.height=18;star.referrerPolicy='no-referrer';star.style.cssText='width:18px;height:18px;object-fit:contain';stars.append(star);}placeName.append(stars);
   }
   const photo=row.querySelector('.place-photo img');
   if(!summary || !photo || summary.querySelector('.visit-thumbnail') || row.dataset.thumbnailFailed)continue;
   const thumbnail=document.createElement('img');thumbnail.className='visit-thumbnail'+(isFood?' restaurant-thumbnail':'');
   const isGuelfi=isFood&&summary.querySelector('.place-name')?.textContent.trim()==='Taverna dei Guelfi';
   thumbnail.src=isGuelfi?'https://tavernadeiguelfi.com/wp-content/uploads/2020/01/IMG_1981.jpg':photo.src;thumbnail.alt='';thumbnail.setAttribute('aria-hidden','true');
   if(isGuelfi){summary.querySelector('.place-name > svg')?.remove();thumbnail.title='Foto: Taverna dei Guelfi · sito ufficiale';}
   thumbnail.width=56;thumbnail.height=46;thumbnail.loading='lazy';thumbnail.decoding='async';thumbnail.referrerPolicy='no-referrer';
   thumbnail.addEventListener('error',()=>{row.dataset.thumbnailFailed='true';thumbnail.remove();row.classList.remove('visit-with-thumbnail');},{once:true});
   row.classList.add('visit-with-thumbnail');
   if(isFood)row.classList.add('food-with-thumbnail');
   summary.prepend(thumbnail);
  }
 }
 new MutationObserver(addVisitThumbnails).observe(document.querySelector('.dialog-body'),{childList:true,subtree:true});
 // Present the existing stay-filtered events as collapsible rows, without changing event data.
 function formatEventRows(){
  if(activeSection!==16)return;
  const panel=document.getElementById('stay-events');
  if(!panel)return;
  for(const article of panel.querySelectorAll(':scope > article.place-item')){
   const heading=article.querySelector(':scope > h3');
   const dateLine=heading?.nextElementSibling;
   const venue=article.querySelector(':scope > .place-address');
   if(!heading || !dateLine || !venue)continue;
   if(heading.textContent==='Presepe Ilari · Chiaravalle'){const source=article.querySelector('.place-links a');if(source)source.textContent='Comune di Chiaravalle';}
   const row=document.createElement('details');row.className='place-disclosure stay-event-disclosure';row.dataset.stayEventId=article.dataset.stayEventId;
   const summary=document.createElement('summary');summary.className='stay-event-summary';
   const thumbnail=document.createElement('span');thumbnail.className='stay-event-thumbnail';thumbnail.setAttribute('aria-hidden','true');
   const fallback=()=>{thumbnail.innerHTML=svg(16);};
   const photo=article.querySelector('.stay-event-image img');
   if(photo){
    const image=document.createElement('img');image.src=photo.src;image.alt='';image.loading='lazy';image.decoding='async';image.referrerPolicy='no-referrer';image.width=56;image.height=60;
    image.addEventListener('error',fallback,{once:true});thumbnail.append(image);
   }else fallback();
   const copy=document.createElement('span');copy.className='stay-event-summary-copy';
   for(const [className,text] of [['stay-event-name',heading.textContent],['stay-event-date',dateLine.textContent],['stay-event-venue',venue.textContent]]){
    const line=document.createElement('span');line.className=className;line.textContent=text;copy.append(line);
   }
   summary.append(thumbnail,copy);
   const map=article.querySelector('.stay-event-map');if(map){map.classList.add('stay-event-header-map');map.addEventListener('click',e=>e.stopPropagation());summary.append(map);}
   const expanded=document.createElement('div');expanded.className='place-expanded';
   heading.remove();dateLine.remove();venue.remove();
   expanded.append(...article.childNodes);row.append(summary,expanded);
   row.addEventListener('toggle',()=>{if(row.open)for(const sibling of panel.querySelectorAll('.stay-event-disclosure'))if(sibling!==row)sibling.open=false;});
   article.replaceWith(row);
  }
 }
 new MutationObserver(formatEventRows).observe(document.querySelector('.dialog-body'),{childList:true,subtree:true});
 // Official organizer photograph, also shown in the expanded event with its source credit.
 const candelara=STAY_EVENTS.find(event=>event.id==='candelara-2026');
 if(candelara){candelara.image='assets/events/candelara-candele.jpg';candelara.imageSource='https://www.candelara.it/2018/wp-content/uploads/2018/10/campanile-tre-candele.jpg';candelara.credit='Pro Loco di Candelara · candelara.it';}
 // Chiaravalle (AN) is part of the event research area: see EVENTI.md.
 // Dates and venue: Comune di Chiaravalle, Giunta 158/2026, published 18 November.
 // Daily opening hours and admission conditions have not yet been published in that source.
 const chiaravalleCopy={sl:["Razstava jaslic Ilari v šoli na ulici Viale Marconi v Chiaravalleju.","Pred obiskom preverite dneve in ure odprtja ter pogoje vstopa."],hr:["Izložba jaslica Ilari u školskoj zgradi u ulici Viale Marconi u Chiaravalleu.","Prije posjeta provjerite dane i vrijeme otvaranja te uvjete ulaska."],
  it:['Mostra del Presepe Ilari nel plesso scolastico di viale Marconi, a Chiaravalle.','Giorni e orari di apertura e condizioni d’ingresso da verificare prima della visita.'],
  en:['The Presepe Ilari nativity exhibition at the school on Viale Marconi in Chiaravalle.','Check opening days, times and admission arrangements before visiting.'],
  de:['Krippenausstellung Presepe Ilari im Schulgebäude an der Viale Marconi in Chiaravalle.','Öffnungstage, Uhrzeiten und Eintrittsbedingungen vor dem Besuch prüfen.'],
  fr:['Exposition de la crèche Presepe Ilari dans l’école de viale Marconi à Chiaravalle.','Vérifie les jours, horaires et conditions d’entrée avant la visite.'],
  es:['Exposición del belén Presepe Ilari en la escuela de viale Marconi, en Chiaravalle.','Comprueba los días, horarios y condiciones de entrada antes de la visita.'],
  nl:['De kerststallententoonstelling Presepe Ilari in het schoolgebouw aan Viale Marconi in Chiaravalle.','Controleer openingsdagen, tijden en toegangsvoorwaarden voor je bezoek.'],
  pl:['Wystawa szopki Presepe Ilari w szkole przy viale Marconi w Chiaravalle.','Przed wizytą sprawdź dni i godziny otwarcia oraz warunki wstępu.'],
  ro:['Expoziția de Crăciun Presepe Ilari la școala de pe viale Marconi, în Chiaravalle.','Verifică zilele, orele de deschidere și condițiile de acces înainte de vizită.'],
  cs:['Výstava betléma Presepe Ilari ve škole na viale Marconi v Chiaravalle.','Před návštěvou si ověř otevírací dny, časy a podmínky vstupu.'],
  hu:['A Presepe Ilari betlehemkiállítás Chiaravalléban, a viale Marconi iskolájában.','Látogatás előtt ellenőrizd a nyitvatartási napokat, időpontokat és belépési feltételeket.'],
  bg:['Изложба на рождественската сцена Presepe Ilari в училището на viale Marconi в Киаравале.','Преди посещение провери дните, часовете на отваряне и условията за вход.'],
  ja:['キアラヴァッレのヴィアーレ・マルコーニ校舎で開催される、キリスト降誕場面の展示「Presepe Ilari」。','訪問前に開館日、時間、入場条件をご確認ください。']
 };
 const chiaravalleDescription=STAY_EVENTS_UI.it.length;
 for(const [lang,copy] of Object.entries(chiaravalleCopy))STAY_EVENTS_UI[lang].push(...copy);
 if(!STAY_EVENTS.some(event=>event.id==='chiaravalle-presepe-ilari-2026'))STAY_EVENTS.push({
  id:'chiaravalle-presepe-ilari-2026',area:'Chiaravalle (AN)',rank:1,start:'2026-12-08',end:'2027-01-06',
  title:'Presepe Ilari · Chiaravalle',description:chiaravalleDescription,price:chiaravalleDescription+1,
  venue:'I.C. Montessori–Levi Montalcini · plesso di viale Marconi, aula 3 · Chiaravalle (AN)',
  source:'https://portale.comune.chiaravalle.an.it/cmschiaravalle/portale/albopretorio/albopretorioconsultazione.aspx?P=8600',
  query:'Istituto Montessori Levi Montalcini Viale Marconi Chiaravalle AN',verified:'2026-11-25'
 });
 // January 2027 programme: official AMAT and Marche Teatro sources, checked 25 November.
 const januaryProgramme=[
  {id:'schiaccianoci-senigallia-2027',start:'2027-01-03',end:'2027-01-03',time:'17:00',title:'Lo Schiaccianoci · Balletto di Mosca',copy:'Pëtr Il’ič Čajkovskij · Marius Petipa · Russian Classical Ballet',venue:'Teatro La Fenice · Via Cesare Battisti, 30 · Senigallia',source:'https://www.amatmarche.net/lo-schiaccianoci-balletto-di-mosca/',query:'Teatro La Fenice Senigallia'},
  {id:'gruffalo-senigallia-2027',requiredLanguages:['it'],start:'2027-01-06',end:'2027-01-06',time:'17:00',title:'Il Gruffalò',copy:'Fondazione Aida · Teatro Stabile del Veneto · Julia Donaldson e Axel Scheffler · Manuel Renga',venue:'Teatro La Fenice · Via Cesare Battisti, 30 · Senigallia',source:'https://www.amatmarche.net/il-gruffalo-2/',query:'Teatro La Fenice Senigallia'},
  {id:'incompatibili-ancona-2027',requiredLanguages:['it'],area:'Ancona',rank:1,start:'2027-01-08',end:'2027-01-08',time:'20:30',title:'Totalmente incompatibili · Nuzzo / Di Biase',copy:'Corrado Nuzzo · Maria Di Biase · AGIDI · CMC/Nidodiragno',venue:'Teatro delle Muse · Ancona',source:'https://www.marcheteatro.it/totalmente-incompatibili/',query:'Teatro delle Muse Ancona'},
  {id:'pivetti-fano-2027',requiredLanguages:['it'],area:'Fano',rank:1,start:'2027-01-07',end:'2027-01-10',time:'21:00',title:'L’inferiorità mentale della donna · Veronica Pivetti',copy:'Veronica Pivetti · Giovanna Gra · Gra & Mramor',venue:'Teatro della Fortuna · Fano',query:'Teatro della Fortuna Fano'},
  {id:'giochiamo-ancona-2027',requiredLanguages:['it'],area:'Ancona',rank:1,start:'2027-01-06',end:'2027-01-06',time:'18:00',title:'Giochiamo o non giochiamo · Lannutti & Corbo',copy:'Tout Le Cirque · Lannutti & Corbo · Recremisi',venue:'Teatro Panettone · Ancona',query:'Teatro Panettone Ancona'},
  {id:'mortorio-ancona-2027',requiredLanguages:['it'],area:'Ancona',rank:1,start:'2027-01-09',end:'2027-01-09',time:'21:00',title:'Mortorio · Romina Antonelli',copy:'Made in Marche · Romina Antonelli · Recremisi',venue:'Teatro Panettone · Ancona',query:'Teatro Panettone Ancona'},
  {id:'cigni-pesaro-2027',area:'Pesaro',rank:1,start:'2027-01-07',end:'2027-01-07',time:'21:00',title:'Il lago dei cigni · Balletto di Milano',copy:'Pëtr Il’ič Čajkovskij · Teet Kask · Balletto di Milano',venue:'Teatro Rossini · Pesaro',query:'Teatro Rossini Pesaro'},
  {id:'motta-pesaro-2027',area:'Pesaro',rank:1,start:'2027-01-08',end:'2027-01-08',time:'21:00',title:'Motta · Piano Solo',copy:'Playlist Pesaro · Motta · Elettricaessenza · resetfestival / Glocal Sound',venue:'Teatro Rossini · Pesaro',query:'Teatro Rossini Pesaro'}
 ];
 const januaryPhotos={
  'schiaccianoci-senigallia-2027':['https://www.amatmarche.net/wp-content/uploads/2024/09/Nutcracker_04-1024x684.jpg','AMAT · Russian Classical Ballet'],
  'gruffalo-senigallia-2027':['https://www.amatmarche.net/wp-content/uploads/2024/10/Il_Gruffalo_EleonoraGusi06-1024x682.jpeg','AMAT · Eleonora Gusi']
 };
 for(const event of januaryProgramme){
  const description=STAY_EVENTS_UI.it.length;
  for(const texts of Object.values(STAY_EVENTS_UI))texts.push(event.copy);
  const {copy,...data}=event;
  const photo=januaryPhotos[event.id];if(photo){data.image=photo[0];data.imageSource=event.source;data.credit=photo[1];}
  if(!STAY_EVENTS.some(item=>item.id===event.id))STAY_EVENTS.push({...data,description,price:12,source:event.source||'https://www.amatmarche.net/platea-delle-marche-3/',verified:'2026-11-25'});
 }
 // Verified local images: photographs, official poster, and labelled archival Presepe photo.
 const verifiedEventImages={
  "schiaccianoci-senigallia-2027": {
    "image": "assets/events/cinzia-2027/schiaccianoci.webp",
    "imageSource": "https://www.amatmarche.net/lo-schiaccianoci-balletto-di-mosca/",
    "credit": "AMAT · Russian Classical Ballet"
  },
  "gruffalo-senigallia-2027": {
    "image": "assets/events/cinzia-2027/gruffalo.webp",
    "imageSource": "https://www.amatmarche.net/il-gruffalo-2/",
    "credit": "AMAT · Eleonora Gusi"
  },
  "incompatibili-ancona-2027": {
    "image": "assets/events/cinzia-2027/incompatibili.webp",
    "imageSource": "https://www.marcheteatro.it/totalmente-incompatibili/",
    "credit": "Marche Teatro · Riccardo Ghilardi"
  },
  "pivetti-fano-2027": {
    "image": "assets/events/cinzia-2027/pivetti.webp",
    "imageSource": "https://www.amatmarche.net/linferiorita-mentale-della-donna/",
    "credit": "AMAT · A.ArtistiAssociati"
  },
  "giochiamo-ancona-2027": {
    "image": "assets/events/cinzia-2027/giochiamo.webp",
    "imageSource": "https://lannuttiecorbo.com/",
    "credit": "Compagnia Lannutti & Corbo · To Play or Not To Play"
  },
  "mortorio-ancona-2027": {
    "image": "assets/events/cinzia-2027/mortorio.webp",
    "imageSource": "https://pesaronotizie.com/2026/04/25/mortorio-il-rito-tragicomico-di-romina-antonelli-in-scena-al-pac-di-pesaro/",
    "credit": "Silvia Borroni · PesaroNotizie · Mortorio"
  },
  "cigni-pesaro-2027": {
    "image": "assets/events/cinzia-2027/cigni.webp",
    "imageSource": "https://www.amatmarche.net/pesaro-danza-2026-27/",
    "credit": "AMAT · locandina Pesaro Danza 2026/27"
  },
  "motta-pesaro-2027": {
    "image": "assets/events/cinzia-2027/motta.webp",
    "imageSource": "https://www.amatmarche.net/motta-piano-solo/",
    "credit": "AMAT · Motta"
  },
  "chiaravalle-presepe-ilari-2026": {
    "image": "assets/events/cinzia-2027/ilari.webp",
    "imageSource": "https://www.laltrogiornale.it/2018/12/02/a-chiaravalle-un-gioiello-che-riproduce-la-magia-della-nativita/",
    "credit": "L’altrogiornale · Presepe Ilari, foto d’archivio 2018"
  }
};
 for(const [id,image] of Object.entries(verifiedEventImages)){
  const event=STAY_EVENTS.find(item=>item.id===id);if(event)Object.assign(event,image);
 }
 const fanoPivetti=STAY_EVENTS.find(event=>event.id==='pivetti-fano-2027');
 if(fanoPivetti){fanoPivetti.time='21:00 (7–9/01) · 17:00 (10/01)';fanoPivetti.source='https://www.amatmarche.net/linferiorita-mentale-della-donna/';}

 // Sloppy Joe confirmed by Alberto; address/photo: venue-managed Tripadvisor listing.
 if(!AREA_PLACES.food.some(place=>place.name==='Sloppy Joe')){
  AREA_PLACES.food.push({
   name:'Sloppy Joe',address:'Lungomare Italia 53, Marzocca di Senigallia',
   query:'Sloppy Joe Lungomare Italia 53 Marzocca Senigallia',
   source:'https://www.tripadvisor.it/Restaurant_Review-g194914-d8547232-Reviews-Sloppy_Joe-Senigallia_Province_of_Ancona_Marche.html',
   description:{sl:"Picerija na obali v Marzocci, s sedeži in ponudbo za s seboj. Za delovni čas in rezervacije se obrnite neposredno na lokal.",hr:"Pizzerija na obali Marzocce sa sjedećim mjestima i ponudom za van. Za radno vrijeme i rezervacije kontaktirajte lokal.","it":"Pizzeria sul lungomare di Marzocca, con posti a sedere e servizio da asporto. Contatta il locale per aperture e prenotazioni.","en":"Pizzeria on the Marzocca seafront, with seating and takeaway. Contact the venue for opening times and bookings.","de":"Pizzeria an der Strandpromenade von Marzocca, mit Sitzplätzen und Speisen zum Mitnehmen. Öffnungszeiten und Reservierungen direkt erfragen.","fr":"Pizzeria sur le front de mer de Marzocca, avec places assises et vente à emporter. Contacte le restaurant pour les horaires et les réservations.","es":"Pizzería en el paseo marítimo de Marzocca, con mesas y comida para llevar. Contacta con el local para horarios y reservas.","nl":"Pizzeria aan de boulevard van Marzocca, met zitplaatsen en afhaalservice. Neem contact op voor openingstijden en reserveringen.","pl":"Pizzeria przy promenadzie w Marzocca, z miejscami siedzącymi i pizzą na wynos. O godziny otwarcia i rezerwacje zapytaj bezpośrednio.","ro":"Pizzerie pe faleza din Marzocca, cu locuri la masă și servire la pachet. Contactează localul pentru program și rezervări.","cs":"Pizzerie na pobřežní promenádě v Marzocce, s posezením a jídlem s sebou. Otevírací dobu a rezervace ověř přímo v podniku.","hu":"Pizzéria Marzocca tengerparti sétányán, ülőhelyekkel és elviteli lehetőséggel. Nyitvatartásért és foglalásért keresd a helyet.","bg":"Пицария на крайбрежната алея в Марцока, с места за сядане и храна за вкъщи. Свържи се със заведението за работно време и резервации.","ja":"マルツォッカの海沿いにあるピッツェリア。店内でのお食事とテイクアウトに対応しています。営業時間と予約はお店にご確認ください。"},
   extraLinks:[
    {label:{sl:"Telefon · 071 698451",hr:"Telefon · 071 698451","it":"Telefono · 071 698451","en":"Phone · 071 698451","de":"Telefon · 071 698451","fr":"Téléphone · 071 698451","es":"Teléfono · 071 698451","nl":"Telefoon · 071 698451","pl":"Telefon · 071 698451","ro":"Telefon · 071 698451","cs":"Telefon · 071 698451","hu":"Telefon · 071 698451","bg":"Телефон · 071 698451","ja":"電話 · 071 698451"},url:'tel:+39071698451'},
    {label:{sl:"Mobilni telefon · 338 8645959",hr:"Mobitel · 338 8645959","it":"Cellulare · 338 8645959","en":"Mobile · 338 8645959","de":"Mobil · 338 8645959","fr":"Portable · 338 8645959","es":"Móvil · 338 8645959","nl":"Mobiel · 338 8645959","pl":"Telefon komórkowy · 338 8645959","ro":"Mobil · 338 8645959","cs":"Mobil · 338 8645959","hu":"Mobil · 338 8645959","bg":"Мобилен · 338 8645959","ja":"携帯電話 · 338 8645959"},url:'tel:+393388645959'}
   ]
  });
  PLACE_PREVIEW.food.push({
   meters:275.7,coords:[13.286694,43.67822],mode:'walking',
   photo:'assets/restaurants/sloppy-joe.jpg',credit:'Tripadvisor · Sloppy Joe',
   sourceUrl:'https://www.tripadvisor.it/Restaurant_Review-g194914-d8547232-Reviews-Sloppy_Joe-Senigallia_Province_of_Ancona_Marche.html'
  });
 }


 // Official venue photograph: brighter replacement for La Bilancia, including its credit.
 const bilanciaIndex=AREA_PLACES.food.findIndex(place=>place.name==='La Bilancia');
 if(bilanciaIndex>=0)Object.assign(PLACE_PREVIEW.food[bilanciaIndex],{
  photo:'https://d3e7ilti5q92ri.cloudfront.net/16_a62f937b90.jpg?width=1200',
  credit:'Ristorante La Bilancia · sito ufficiale',sourceUrl:'https://www.ristorantelabilancia.com/'
 });

 render();
})();

'use strict';
// Semantic equivalents of the current Italian copy: solo, group.
const STAY_TRANSLATION_PARITY={sl:[["Vodnik po tvojem dopustu po meri","Vodnik po vašem dopustu po meri"],["Pred B&B-jem lahko uživaš na dolgem odseku prosto dostopne plaže.","Pred B&B-jem lahko uživate na dolgem odseku prosto dostopne plaže."],["Na zahtevo ti kadar koli zagotovimo sveže brisače.","Na zahtevo vam kadar koli zagotovimo sveže brisače."]],hr:[["Vodič za tvoj odmor po mjeri","Vodič za vaš odmor po mjeri"],["Ispred B&B-a možeš uživati na dugom dijelu slobodno dostupne plaže.","Ispred B&B-a možete uživati na dugom dijelu slobodno dostupne plaže."],["Na zahtjev ti u bilo kojem trenutku osiguravamo čiste ručnike.","Na zahtjev vam u bilo kojem trenutku osiguravamo čiste ručnike."]],
 en:[['The guide to your tailor-made holiday','The guide to your tailor-made holiday'],['In front of the B&B, you can enjoy a long stretch of public beach.','In front of the B&B, you can enjoy a long stretch of public beach.'],['On request, we will provide fresh towels at any time.','On request, we will provide fresh towels at any time.']],
 de:[['Der Reiseführer für deinen Urlaub nach Maß','Der Reiseführer für euren Urlaub nach Maß'],['Direkt vor dem B&B kannst du einen langen, frei zugänglichen Strandabschnitt genießen.','Direkt vor dem B&B könnt ihr einen langen, frei zugänglichen Strandabschnitt genießen.'],['Auf Wunsch stellen wir dir jederzeit frische Handtücher zur Verfügung.','Auf Wunsch stellen wir euch jederzeit frische Handtücher zur Verfügung.']],
 fr:[['Le guide de tes vacances sur mesure','Le guide de vos vacances sur mesure'],['Devant le B&B, tu peux profiter d’une longue plage en accès libre.','Devant le B&B, vous pouvez profiter d’une longue plage en accès libre.'],['Sur demande, nous te fournirons des serviettes propres à tout moment.','Sur demande, nous vous fournirons des serviettes propres à tout moment.']],
 es:[['La guía para tus vacaciones a medida','La guía para vuestras vacaciones a medida'],['Frente al B&B puedes disfrutar de un largo tramo de playa de acceso libre.','Frente al B&B podéis disfrutar de un largo tramo de playa de acceso libre.'],['Si lo solicitas, te proporcionaremos toallas limpias en cualquier momento.','Si lo solicitáis, os proporcionaremos toallas limpias en cualquier momento.']],
 nl:[['De gids voor jouw vakantie op maat','De gids voor jullie vakantie op maat'],['Voor de B&B kun je genieten van een lang stuk vrij toegankelijk strand.','Voor de B&B kunnen jullie genieten van een lang stuk vrij toegankelijk strand.'],['Op verzoek geven we je op elk moment schone handdoeken.','Op verzoek geven we jullie op elk moment schone handdoeken.']],
 pl:[['Przewodnik po wakacjach dopasowanych do Ciebie','Przewodnik po wakacjach dopasowanych do Was'],['Przed B&B możesz korzystać z długiego odcinka ogólnodostępnej plaży.','Przed B&B możecie korzystać z długiego odcinka ogólnodostępnej plaży.'],['Na życzenie zapewnimy Ci świeże ręczniki w dowolnym momencie.','Na życzenie zapewnimy Wam świeże ręczniki w dowolnym momencie.']],
 ro:[['Ghidul pentru vacanța ta pe măsură','Ghidul pentru vacanța voastră pe măsură'],['În fața B&B-ului te poți bucura de o porțiune lungă de plajă cu acces liber.','În fața B&B-ului vă puteți bucura de o porțiune lungă de plajă cu acces liber.'],['La cerere, îți vom oferi prosoape curate în orice moment.','La cerere, vă vom oferi prosoape curate în orice moment.']],
 cs:[['Průvodce tvou dovolenou na míru','Průvodce vaší dovolenou na míru'],['Před B&B si můžeš užít dlouhý úsek volně přístupné pláže.','Před B&B si můžete užít dlouhý úsek volně přístupné pláže.'],['Na požádání ti kdykoli poskytneme čisté ručníky.','Na požádání vám kdykoli poskytneme čisté ručníky.']],
 hu:[['Útmutató a személyre szabott nyaralásodhoz','Útmutató a személyre szabott nyaralásotokhoz'],['A B&B előtt hosszú, szabadon látogatható partszakaszt élvezhetsz.','A B&B előtt hosszú, szabadon látogatható partszakaszt élvezhettek.'],['Kérésre bármikor biztosítunk neked tiszta törölközőt.','Kérésre bármikor biztosítunk nektek tiszta törölközőt.']],
 bg:[['Пътеводител за твоята почивка по мярка','Пътеводител за вашата почивка по мярка'],['Пред B&B можеш да се насладиш на дълга ивица плаж със свободен достъп.','Пред B&B можете да се насладите на дълга ивица плаж със свободен достъп.'],['При поискване ще ти предоставим чисти кърпи по всяко време.','При поискване ще ви предоставим чисти кърпи по всяко време.']],
 ja:[['あなたの希望に合わせた休暇ガイド','皆さまの希望に合わせた休暇ガイド'],['B&Bの目の前には、自由に利用できる長い海岸が広がっています。','B&Bの目の前には、自由に利用できる長い海岸が広がっています。'],['ご希望に応じて、いつでも清潔なタオルをご用意します。','ご希望に応じて、いつでも清潔なタオルをご用意します。']]
};
for(const [lang,copy] of Object.entries(STAY_TRANSLATION_PARITY)){
 WOOD_HOLIDAY_SLOGAN[lang]=copy[0][0];
 BEACH_GUIDE_TEXT[lang].parts[0][1]=copy[1][0];
 CLEANING_TIME_COPY[lang][4]=copy[2][1];
 CLEANING_TIME_COPY[lang][5]=copy[2][0];
}
const LANGUAGE_GUEST_COPY={sl:[["Moja soba","Naša soba"],["Veselimo se tvojega prihoda","Veselimo se vašega prihoda"],["tvojega bivanja","vašega bivanja"],["tvoj dopust","vaš dopust"]],hr:[["Moja soba","Naša soba"],["Veselimo se tvom dolasku","Veselimo se vašem dolasku"],["tvog boravka","vašeg boravka"],["tvoj odmor","vaš odmor"]],
 en:[],
 de:[['Dein Zimmer','Euer Zimmer'],['dir heute','euch heute'],['Bitte verlasse','Bitte verlasst'],['Mein Zimmer','Unser Zimmer'],['Deine Zimmerausstattung','Eure Zimmerausstattung'],['DEIN REISEBEGLEITER','EUER REISEBEGLEITER'],['Wir erwarten dich','Wir erwarten euch'],['Bediene dich am Buffet','Bedient euch am Buffet'],['Frag Cinzia','Fragt Cinzia'],['Gib die 6 Ziffern','Gebt die 6 Ziffern'],['dein Zimmer','euer Zimmer'],['deine Zimmer','eure Zimmer'],['deines Aufenthalts','eures Aufenthalts'],['Wenn du frische Handtücher brauchst','Wenn ihr frische Handtücher braucht']],
 fr:[['Ma chambre','Notre chambre'],['Les équipements de ta chambre','Les équipements de votre chambre'],['TON GUIDE','VOTRE GUIDE'],['Nous t’attendons','Nous vous attendons'],['Sers-toi au buffet','Servez-vous au buffet'],['Demande à Cinzia','Demandez à Cinzia'],['tes chambres','vos chambres'],['ta chambre','votre chambre'],['ton séjour','votre séjour'],['ton départ','votre départ'],['tes vacances','vos vacances'],['tu pourras','vous pourrez'],['Tu pourras','Vous pourrez']],
 es:[['deberás dejar','deberéis dejar'],['Mi habitación','Nuestra habitación'],['El equipamiento de tu habitación','El equipamiento de vuestra habitación'],['TU GUÍA','VUESTRA GUÍA'],['Te esperamos','Os esperamos'],['Sírvete del bufé','Servíos del bufé'],['Pregunta a Cinzia','Preguntad a Cinzia'],['tu habitación','vuestra habitación'],['tus habitaciones','vuestras habitaciones'],['tu estancia','vuestra estancia'],['Deberás dejar','Deberéis dejar'],['Podrás entrar','Podréis entrar']],
 nl:[['Je kunt vandaag','Jullie kunnen vandaag'],['je kunt','jullie kunnen'],['Mijn kamer','Onze kamer'],['De voorzieningen in je kamer','De voorzieningen in jullie kamer'],['JOUW GIDS','JULLIE GIDS'],['je kamer','jullie kamer'],['je kamers','jullie kamers'],['je verblijf','jullie verblijf'],['je vakantie','jullie vakantie']],
 pl:[['Możesz','Możecie'],['opuść pokój','opuśćcie pokój'],['Mój pokój','Nasz pokój'],['Wyposażenie Twojego pokoju','Wyposażenie Waszego pokoju'],['TWÓJ PRZEWODNIK','WASZ PRZEWODNIK'],['Twojego pobytu','Waszego pobytu'],['Twoich wakacji','Waszych wakacji']],
 ro:[['Camera mea','Camera noastră'],['GHIDUL TĂU','GHIDUL VOSTRU'],['Te așteptăm','Vă așteptăm'],['Alege ce îți place','Alegeți ce vă place'],['Vei putea intra','Veți putea intra'],['va trebui să eliberezi camera','va trebui să eliberați camera'],['sejurului tău','sejurului vostru']],
 cs:[['Můj pokoj','Náš pokoj'],['TVŮJ PRŮVODCE','VÁŠ PRŮVODCE'],['Těšíme se na tebe','Těšíme se na vás'],['Vyber si z bufetu','Vyberte si z bufetu'],['můžeš vstoupit','můžete vstoupit'],['pokoj prosím opusť','pokoj prosím opusťte']],
 hu:[['foglalhatod el','foglalhatjátok el'],['elhagynod','elhagynotok'],['A szobám','A szobánk'],['A TE ÚTMUTATÓD','A TI ÚTMUTATÓTOK'],['Válassz a büfé kínálatából','Válasszatok a büfé kínálatából'],['a nyaralásodhoz','a nyaralásotokhoz'],['a tartózkodásod','a tartózkodásotok']],
 bg:[['Моята стая','Нашата стая'],['ТВОЯТ ПЪТЕВОДИТЕЛ','ВАШИЯТ ПЪТЕВОДИТЕЛ'],['Очакваме те','Очакваме ви'],['Избери си от бюфета','Изберете си от бюфета'],['Можеш да влезеш','Можете да влезете'],['трябва да освободиш стаята','трябва да освободите стаята']],
 ja:[['私の部屋','私たちの部屋']]
};
for(const [lang,copy] of Object.entries(STAY_TRANSLATION_PARITY))LANGUAGE_GUEST_COPY[lang].push(...copy);
const languageCopyMatchers={};
function localizedOccupancyText(text,solo,lang){
 if(lang==='it')return italianOccupancyText(text,solo);
 const pairs=LANGUAGE_GUEST_COPY[lang]||[];
 if(!languageCopyMatchers[lang]){
  const lookup=new Map();for(const pair of pairs)for(const form of pair)lookup.set(form,pair);
  const keys=[...lookup.keys()].sort((a,b)=>b.length-a.length);
  languageCopyMatchers[lang]={lookup,pattern:keys.length?new RegExp(keys.map(italianCopyEscape).join('|'),'gu'):null};
 }
 const {lookup,pattern}=languageCopyMatchers[lang];
 return pattern?text.replace(pattern,match=>lookup.get(match)[solo?0:1]):text;
}

// Reviewed Italian copy pairs. Guest count and room count are independent.
const ITALIAN_OCCUPANCY_COPY = [
 ['Di fronte al B&B puoi godere di un lungo tratto di spiaggia libera.','Di fronte al B&B potete godere di un lungo tratto di spiaggia libera.'],
 ['La mia camera','La nostra camera'],
 ['Le dotazioni della tua camera','Le dotazioni della vostra camera'],
 ['LA TUA GUIDA','LA VOSTRA GUIDA'],
 ['La tua guida','La vostra guida'],
 ['la tua vacanza','la vostra vacanza'],
 ['alla tua vacanza','alla vostra vacanza'],
 ['Il tuo soggiorno','Il vostro soggiorno'],
 ['il tuo soggiorno','il vostro soggiorno'],
 ['del tuo soggiorno','del vostro soggiorno'],
 ['i tuoi gusti','i vostri gusti'],
 ['ai tuoi programmi','ai vostri programmi'],
 ['a casa tua','a casa vostra'],
 ['Ti aspettiamo','Vi aspettiamo'],
 ['Ti auguriamo','Vi auguriamo'],
 ['ti preghiamo','vi preghiamo'],
 ['Siamo felici di accoglierti','Siamo felici di accogliervi'],
 ['Saremo felici di accoglierti di nuovo, quando vorrai!','Saremo felici di accogliervi di nuovo, quando vorrete!'],
 ['Su richiesta, ti forniremo asciugamani puliti in qualsiasi momento.','Su richiesta, vi forniremo asciugamani puliti in qualsiasi momento.'],
 ['Se hai bisogno','Se avete bisogno'],
 ['Se hai un saldo','Se avete un saldo'],
 ['Se non riconosci il comando o vuoi una dimostrazione','Se non riconoscete il comando o volete una dimostrazione'],
 ['non esitare a chiederlo','non esitate a chiederlo'],
 ['Ci auguriamo che tu abbia trascorso un piacevole soggiorno!','Ci auguriamo che abbiate trascorso un piacevole soggiorno!'],
 ['speriamo di rivederti presto!','speriamo di rivedervi presto!'],
 ['Saremo felici di aiutarti.','Saremo felici di aiutarvi.'],
 ['Per organizzarti','Per organizzarvi'],
 ['ti metteranno in contatto','vi metteranno in contatto'],
 ['prima di recarti in sede','prima di recarvi in sede'],
 ['restando seduto sul WC','restando seduti sul WC'],
 ['Il tuo WC','Il vostro WC'],
 ['a cui collegarti','a cui collegarvi'],
 ['Ci trovi anche','Ci trovate anche'],
 ['prenota la visita','prenotate la visita'],
 ['Ti chiediamo','Vi chiediamo'],
 ['non entrare bagnato','non entrate bagnati'],
 ['Goditi il giardino','Godetevi il giardino'],
 ['Mantieni gli spazi','Mantenete gli spazi'],
 ['rispetta il riposo','rispettate il riposo'],
 ['Puoi partire','Potete partire'],
 ['Usa la mappa per orientarti','Usate la mappa per orientarvi'],
 ['Se hai dubbi','Se avete dubbi'],
 ['Mantieni un tono','Mantenete un tono'],
 ['Tieni basso','Tenete basso'],
 ['Asciugati prima','Asciugatevi prima'],
 ['Dovrai lasciare','Dovrete lasciare'],
 ['Potrai entrare','Potrete entrare'],
 ['Puoi parcheggiare','Potete parcheggiare'],
 ['puoi usare','potete usare'],
 ['Scegli dal buffet','Scegliete dal buffet'],
 ['Digita le 6 cifre','Digitate le 6 cifre'],
 ['Aprila con il codice','Apritela con il codice'],
 ['ritira il portachiavi','ritirate il portachiavi'],
 ['ritira i portachiavi','ritirate i portachiavi'],
 ['Apri gradualmente','Aprite gradualmente'],
 ['regola temperatura','regolate temperatura'],
 ['chiudi completamente','chiudete completamente'],
 ['Usa il getto','Usate il getto'],
 ['segui via','seguite via'],
 ['Gira a sinistra','Girate a sinistra'],
 ['gira a destra','girate a destra'],
 ['attraversa il sottopassaggio','attraversate il sottopassaggio'],
 ['lascia le chiavi','lasciate le chiavi'],
 ['scrivi a info@lungomare70.it','scrivete a info@lungomare70.it'],
 ['Chiedi a','Chiedete a'],
 ['chiedi a','chiedete a'],
 ['Chiedici','Chiedeteci'],
 ['chiedici','chiedeteci'],
 ['Contatta','Contattate'],
 ['contatta','contattate'],
 ['Controlla','Controllate'],
 ['controlla','controllate'],
 ['Consulta','Consultate'],
 ['consulta','consultate'],
 ['Verifica','Verificate'],
 ['verifica','verificate'],
 ['Passeggia nel borgo','Passeggiate nel borgo'],
 ['Visita l’Abbazia','Visitate l’Abbazia'],
 ['Apri la','Aprite la'],
 ['Apri il','Aprite il'],
 ['Apri un','Aprite un'],
 ['Apri le','Aprite le'],
 ['Chiama','Chiamate'],
 ['chiama','chiamate'],
 ['Chiamaci','Chiamateci'],
 ['Scrivici','Scriveteci']
];
const italianCopyEscape = value => value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const italianCopyLookup = new Map();
for(const pair of ITALIAN_OCCUPANCY_COPY)for(const form of pair)italianCopyLookup.set(form,pair);
const italianCopyPattern = new RegExp('(?<![\\p{L}])(?:'+[...italianCopyLookup.keys()].sort((a,b)=>b.length-a.length).map(italianCopyEscape).join('|')+')(?![\\p{L}])','gu');
function italianOccupancyText(text,solo){
 return text.replace(italianCopyPattern,match=>italianCopyLookup.get(match)[solo?0:1]);
}
function applyItalianOccupancy(root){
 if(!root||!guest||guest.invalid)return;
 const solo=guestKnownSolo(guest);
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){
  // Names, addresses, credits and photographs are source data, not guest instructions.
  if(node.parentElement?.closest('.guest-name,.place-name,.place-address,figcaption,script,style,[data-access-action]'))continue;
  if(node.textContent.trim()===guest.name)continue;
  const next=localizedOccupancyText(node.textContent,solo,document.documentElement.lang||'it');
  if(next!==node.textContent)node.textContent=next;
 }
 const amenities=root.querySelector?.('#room-amenities h3');
 if(amenities&&guest.rooms.length>1&&document.documentElement.lang==='it')amenities.textContent=solo?'Le dotazioni delle tue camere':'Le dotazioni delle vostre camere';
}
// Apply after each complete render, preserving emphasis, buttons and photographs.
// Direct refreshes are used by the date/cleaning timers as well as by openSection.
(() => {
 const previousOpen=openSection;
 openSection=function(index){previousOpen(index);applyItalianOccupancy(document.getElementById('detail'));};
 const previousHeader=renderPersonalHeader;
 renderPersonalHeader=function(lang){
  previousHeader(lang);
  for(const selector of ['.hero','#cards','#footer','#post-stay-message','.topbar'])applyItalianOccupancy(document.querySelector(selector));
 };
 const previousPersonal=renderPersonalSection;
 renderPersonalSection=function(index,lang){previousPersonal(index,lang);applyItalianOccupancy(document.getElementById('detail'));};
 const previousDeparture=renderDepartureSection;
 renderDepartureSection=function(lang){previousDeparture(lang);applyItalianOccupancy(document.getElementById('detail'));};
 const previousEvents=renderStayEventsSection;
 renderStayEventsSection=function(index,lang){previousEvents(index,lang);applyItalianOccupancy(document.getElementById('detail'));};
 render();
})();

// Arrival instructions remain prominent until 22:00 on the arrival day in Rome.
// All subsequent stay days use the compact wooden gate action within the photograph.
const WOOD_GATE_COPY={sl:["Vstop in izstop","Vnesite 6 številk in nato #.","Vrata lahko odprete tudi tako, da majhen daljinski upravljalnik približate tipkovnici.","Za izstop pritisnite kvadratni gumb na notranji strani stebra verande.","Ko vzamete ključe, znova zaprite sef.","Koda velja ves čas bivanja."],hr:["Ulaz i izlaz","Unesite 6 znamenki, a zatim #.","Vrata možete otvoriti i približavanjem malog daljinskog upravljača tipkovnici.","Za izlaz pritisnite četvrtastu tipku na unutarnjoj strani stupa verande.","Nakon što uzmete ključeve, ponovno zatvorite sef.","Šifra vrijedi tijekom cijelog boravka."],
 it:['Entrare e uscire','Digita le 6 cifre seguite da #.','In alternativa, per aprire il cancello basta avvicinare il mini-telecomando alla tastiera.','Per uscire, premi il pulsante quadrato sul lato interno della colonna della veranda.','Dopo aver ritirato le chiavi, richiudi la cassaforte.','Il codice è valido per tutto il soggiorno.'],
 en:['Entering and leaving','Enter the 6 digits followed by #.','Alternatively, hold the small gate remote close to the keypad to open the gate.','To exit, open the gate by pressing the square button on the inner side of the veranda column.','Close the key safe after collecting the keys.','The code is valid throughout your stay.'],
 de:['Ein- und ausgehen','Die 6 Ziffern eingeben, gefolgt von #.','Alternativ lässt sich das Tor öffnen, indem die kleine Torfernbedienung nahe an das Tastenfeld gehalten wird.','Um hinauszugehen, öffne das Tor durch Drücken des quadratischen Knopfs an der Innenseite der Verandasäule.','Den Schlüsselsafe nach der Schlüsselentnahme wieder schließen.','Der Code gilt für den gesamten Aufenthalt.'],
 fr:['Entrer et sortir','Saisir les 6 chiffres suivis de #.','Il est aussi possible d’ouvrir le portail en approchant la petite télécommande du clavier.','Pour sortir, ouvre le portail en appuyant sur le bouton carré situé sur la face intérieure de la colonne de la véranda.','Refermer le coffre à clés après avoir récupéré les clés.','Le code est valable pendant tout le séjour.'],
 es:['Entrar y salir','Introducir las 6 cifras seguidas de #.','También se puede abrir el portón acercando el pequeño mando al teclado.','Para salir, abre el portón pulsando el botón cuadrado situado en el lado interior de la columna de la veranda.','Cerrar la caja de llaves después de recoger las llaves.','El código es válido durante toda la estancia.'],
 nl:['Binnenkomen en weggaan','Voer de 6 cijfers in, gevolgd door #.','De poort kan ook worden geopend door de kleine afstandsbediening dicht bij het toetsenpaneel te houden.','Open om naar buiten te gaan de poort door op de vierkante knop aan de binnenzijde van de verandazuil te drukken.','Sluit het sleutelkluisje na het ophalen van de sleutels.','De code is geldig gedurende het hele verblijf.'],
 pl:['Wejście i wyjście','Należy wpisać 6 cyfr, a następnie #.','Bramę można też otworzyć, zbliżając mały pilot do klawiatury.','Aby wyjść, otwórz bramę, naciskając kwadratowy przycisk po wewnętrznej stronie kolumny werandy.','Po odebraniu kluczy należy zamknąć sejf na klucze.','Kod jest ważny przez cały pobyt.'],
 ro:['Intrare și ieșire','Introduceți cele 6 cifre urmate de #.','Poarta se poate deschide și apropiind mica telecomandă de tastatură.','Pentru a ieși, apăsați butonul pătrat de pe partea interioară a coloanei verandei.','Închideți seiful după ridicarea cheilor.','Codul este valabil pe toată durata sejurului.'],
 cs:['Vstup a odchod','Zadejte 6 číslic a poté #.','Bránu lze také otevřít přiložením malého dálkového ovladače ke klávesnici.','Při odchodu stiskněte čtvercové tlačítko na vnitřní straně sloupu verandy.','Po vyzvednutí klíčů schránku opět zavřete.','Kód platí po celou dobu pobytu.'],
 hu:['Be- és kijutás','A 6 számjegyet, majd a # jelet kell beírni.','A kapu a kis távirányító billentyűzethez közelítésével is kinyitható.','Kifelé menet nyisd ki a kaput a veranda oszlopának belső oldalán lévő négyzet alakú gomb megnyomásával.','A kulcsok átvétele után a kulcsszéfet vissza kell zárni.','A kód a teljes tartózkodás alatt érvényes.'],
 bg:['Влизане и излизане','Въведете 6-те цифри, последвани от #.','Порталът може да се отвори и чрез доближаване на малкото дистанционно до клавиатурата.','За излизане натиснете квадратния бутон от вътрешната страна на колоната на верандата.','След вземане на ключовете затворете сейфа.','Кодът е валиден за целия престой.'],
 ja:['出入りの方法','6桁の数字に続けて # を入力してください。','小型リモコンをキーパッドに近づけても門を開けられます。','外に出るときは、ベランダの柱の内側にある四角いボタンを押して門を開けてください。','鍵を取り出した後は、キーボックスを閉めてください。','暗証番号は滞在期間中ずっと有効です。']
};
function woodGateCompact(g=guest,now=new Date()){
 if(!g||g.invalid)return false;
 const phase=woodStayPhase(g,now);
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome'}).format(now);
 const hour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',hour:'2-digit',hourCycle:'h23'}).format(now));
 return (phase==='during'||phase==='departure')&&(today>g.arrival||(today===g.arrival&&hour>=22));
}
// Physical access actions address the person operating the controls, regardless of occupancy.
function woodGateText(lang){
 const copy=[...(WOOD_GATE_COPY[lang]||WOOD_GATE_COPY.it)];
 const actions={sl:["Vnesite 6 številk in nato #.","Za izstop odprite vrata s pritiskom na kvadratni gumb na notranji strani stebra verande.","Ko vzamete ključe, znova zaprite sef."],hr:["Unesite 6 znamenki, a zatim #.","Za izlaz otvorite vrata pritiskom na četvrtastu tipku na unutarnjoj strani stupa verande.","Nakon što uzmete ključeve, ponovno zatvorite sef."],
  it:['Digita le 6 cifre seguite da #.','Per uscire, apri il cancello premendo il pulsante quadrato sul lato interno della colonna della veranda.','Dopo aver ritirato le chiavi, richiudi la cassaforte.'],
  en:['Enter the 6 digits followed by #.','To exit, open the gate by pressing the square button on the inner side of the veranda column.','Close the key safe after collecting the keys.'],
  de:['Gib die 6 Ziffern ein, gefolgt von #.','Um hinauszugehen, öffne das Tor durch Drücken des quadratischen Knopfs an der Innenseite der Verandasäule.','Schließe den Schlüsselsafe nach der Schlüsselentnahme wieder.'],
  fr:['Saisis les 6 chiffres suivis de #.','Pour sortir, ouvre le portail en appuyant sur le bouton carré situé sur la face intérieure de la colonne de la véranda.','Referme le coffre à clés après avoir récupéré les clés.'],
  es:['Introduce las 6 cifras seguidas de #.','Para salir, abre el portón pulsando el botón cuadrado situado en el lado interior de la columna de la veranda.','Cierra la caja de llaves después de recoger las llaves.'],
  nl:['Voer de 6 cijfers in, gevolgd door #.','Open om naar buiten te gaan de poort door op de vierkante knop aan de binnenzijde van de verandazuil te drukken.','Sluit het sleutelkluisje na het ophalen van de sleutels.'],
  pl:['Wpisz 6 cyfr, a następnie #.','Aby wyjść, otwórz bramę, naciskając kwadratowy przycisk po wewnętrznej stronie kolumny werandy.','Po odebraniu kluczy zamknij sejf na klucze.'],
  ro:['Introdu cele 6 cifre urmate de #.','Pentru a ieși, deschide poarta apăsând butonul pătrat de pe partea interioară a coloanei verandei.','Închide seiful după ridicarea cheilor.'],
  cs:['Zadej 6 číslic a poté #.','Při odchodu otevři bránu stisknutím čtvercového tlačítka na vnitřní straně sloupu verandy.','Po vyzvednutí klíčů schránku opět zavři.'],
  hu:['Írd be a 6 számjegyet, majd a # jelet.','Kifelé menet nyisd ki a kaput a veranda oszlopának belső oldalán lévő négyzet alakú gomb megnyomásával.','A kulcsok átvétele után zárd vissza a kulcsszéfet.'],
  bg:['Въведи 6-те цифри, последвани от #.','За да излезеш, отвори портала, като натиснеш квадратния бутон от вътрешната страна на колоната на верандата.','След вземане на ключовете затвори сейфа.'],
  ja:['6桁の数字に続けて # を入力してください。','外に出るときは、ベランダの柱の内側にある四角いボタンを押して門を開けてください。','鍵を取り出した後は、キーボックスを閉めてください。']
 };
 const action=actions[lang]||actions.it;
 [copy[1],copy[3],copy[4]]=action;
 return copy;
}
function renderWoodGateAction(lang){
 const compact=woodGateCompact();
 const entry=document.querySelector('#cards>.entry-card');
 if(entry){if(compact&&entry.contains(document.activeElement))document.activeElement.blur();entry.hidden=compact;}
 let action=document.getElementById('wood-gate-shortcut');
 if(!compact){action?.remove();return;}
 if(!action){
  action=document.createElement('button');action.id='wood-gate-shortcut';action.className='gate-shortcut';action.type='button';action.setAttribute('aria-haspopup','dialog');
  action.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="8" r="5"/><path d="m11.5 11.5 9 9m-3-3 3-3m-6 0 3-3"/></svg><span></span>';
  action.addEventListener('click',()=>openSection(0));document.querySelector('.hero').append(action);
 }
 action.querySelector('span').textContent=woodGateText(lang)[0];
}
const WOOD_ENTRY_DETAILS={sl:["Sef za ključe je desno od steklenega vhoda. Vnesite navedeno kodo in zavrtite mehanizem za 90 stopinj.","Obeski s ključi za prevzem","Vsak obesek vsebuje:","Sobe so v zgornjem nadstropju."],hr:["Sef za ključeve nalazi se desno od staklenog ulaza. Unesite navedenu šifru i okrenite mehanizam za 90 stupnjeva.","Privjesci s ključevima za preuzimanje","Svaki privjesak sadrži:","Sobe su na katu."],
 "it": [
  "La cassaforte delle chiavi si trova a destra della vetrata d’ingresso. Digita il codice indicato e ruota il meccanismo di 90 gradi.",
  "Portachiavi da ritirare",
  "Ogni portachiavi contiene:",
  "Le camere si trovano al piano superiore."
 ],
 "en": [
  "The key safe is to the right of the glass entrance door. Enter the code shown and turn the mechanism 90 degrees.",
  "Key rings to collect",
  "Each key ring contains:",
  "The rooms are upstairs."
 ],
 "de": [
  "Der Schlüsselsafe befindet sich rechts neben der verglasten Eingangstür. Gib den angegebenen Code ein und drehe den Mechanismus um 90 Grad.",
  "Abzuholende Schlüsselbunde",
  "Jeder Schlüsselbund enthält:",
  "Die Zimmer befinden sich im Obergeschoss."
 ],
 "fr": [
  "Le coffre à clés se trouve à droite de la porte vitrée d’entrée. Saisis le code indiqué et tourne le mécanisme de 90 degrés.",
  "Trousseaux à récupérer",
  "Chaque trousseau contient :",
  "Les chambres se trouvent à l’étage."
 ],
 "es": [
  "La caja de llaves está a la derecha de la puerta acristalada de entrada. Introduce el código indicado y gira el mecanismo 90 grados.",
  "Llaveros que se deben recoger",
  "Cada llavero contiene:",
  "Las habitaciones están en la planta superior."
 ],
 "nl": [
  "De sleutelkluis bevindt zich rechts van de glazen toegangsdeur. Voer de aangegeven code in en draai het mechanisme 90 graden.",
  "Op te halen sleutelbossen",
  "Elke sleutelbos bevat:",
  "De kamers bevinden zich op de bovenverdieping."
 ],
 "pl": [
  "Sejf na klucze znajduje się po prawej stronie przeszklonych drzwi wejściowych. Wpisz podany kod i obróć mechanizm o 90 stopni.",
  "Komplety kluczy do odebrania",
  "Każdy komplet zawiera:",
  "Pokoje znajdują się na piętrze."
 ],
 "ro": [
  "Seiful pentru chei se află în dreapta ușii de sticlă de la intrare. Introdu codul indicat și rotește mecanismul cu 90 de grade.",
  "Brelocuri cu chei de ridicat",
  "Fiecare breloc conține:",
  "Camerele se află la etaj."
 ],
 "cs": [
  "Schránka na klíče se nachází vpravo od prosklených vstupních dveří. Zadej uvedený kód a otoč mechanismem o 90 stupňů.",
  "Svazky klíčů k vyzvednutí",
  "Každý svazek obsahuje:",
  "Pokoje se nacházejí v patře."
 ],
 "hu": [
  "A kulcsszéf az üveg bejárati ajtótól jobbra található. Írd be a megadott kódot, majd fordítsd el a mechanizmust 90 fokkal.",
  "Átveendő kulcscsomók",
  "Minden kulcscsomó tartalma:",
  "A szobák az emeleten találhatók."
 ],
 "bg": [
  "Сейфът за ключове се намира вдясно от стъклената входна врата. Въведи посочения код и завърти механизма на 90 градуса.",
  "Връзки ключове за вземане",
  "Всяка връзка съдържа:",
  "Стаите се намират на горния етаж."
 ],
 "ja": [
  "キーボックスはガラスの入口ドアの右側にあります。表示された暗証番号を入力し、開閉つまみを90度回してください。",
  "お受け取りいただくキーホルダー",
  "各キーホルダーには次のものが付いています。",
  "客室は上の階にあります。"
 ]
};
function renderWoodGateInstructions(lang){
 const detail=document.getElementById('detail');detail.classList.remove('gate-only');
 if(activeSection!==0||!guest||guest.invalid)return;
 const panel=document.getElementById('personal-access');if(!panel)return;
 const introText=document.getElementById('detail-text');
 if(introText){
  const text=introText.textContent;
  const values=['Lungomare ITALIA, 70 – Marzocca di Senigallia'];
  if(/^\d{4}-\d{2}-\d{2}$/.test(guest.arrival)){
   const arrivalDate=new Date(guest.arrival+'T12:00:00');
   if(!Number.isNaN(arrivalDate.getTime()))values.push(lang==='ja'?japaneseDate(arrivalDate):new Intl.DateTimeFormat(lang,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(arrivalDate));
  }
  const ranges=values.map(value=>({value,start:text.indexOf(value)})).filter(match=>match.start>=0).sort((a,b)=>a.start-b.start);
  const nodes=[];let offset=0;
  for(const match of ranges){
   nodes.push(document.createTextNode(text.slice(offset,match.start)));
   const strong=document.createElement('strong');strong.textContent=match.value;nodes.push(strong);
   offset=match.start+match.value.length;
  }
  nodes.push(document.createTextNode(text.slice(offset)));introText.replaceChildren(...nodes);
 }
 const copy=woodGateText(lang);
 const boxes=panel.querySelectorAll('.access-step');const gate=boxes[0];const safe=boxes[1];
 if(!gate)return;
 const gateCode=gate.querySelector('.access-code');
 if(gateCode&&/^\d{6}$/.test(guest.gate))gateCode.textContent=guest.gate+'#';
 panel.querySelectorAll('.access-photo-pending').forEach(node=>node.remove());
 const help=gate.querySelector('p:not(.access-code):not(.access-missing)');if(help){help.textContent=copy[1];help.dataset.accessAction='';}
 for(const index of (woodGateCompact()?[5,2]:[5])){const p=document.createElement('p');p.className=index===5?'gate-instruction gate-validity-note':'gate-instruction gate-remote-note';p.textContent=copy[index];gate.append(p);}
 if(woodGateCompact()){
  detail.classList.add('gate-only');safe?.remove();panel.querySelector('.entry-map-button')?.remove();
  const title=document.getElementById('detail-title');const label=title.querySelector('.section-title-label');
  if(label)label.textContent=copy[0];else title.textContent=copy[0];
 }else if(safe){
  const map=panel.querySelector('.entry-map-button');
  const mapIcon=document.querySelector('#header-map svg');
  if(map&&mapIcon){
   const label=map.textContent+' · Google Maps';
   map.className='map-shortcut entry-map-shortcut';map.setAttribute('aria-label',label);map.title=label;
   map.replaceChildren(mapIcon.cloneNode(true));
   const address=introText?.querySelector('strong:last-of-type');
   if(address?.textContent==='Lungomare ITALIA, 70 – Marzocca di Senigallia'){
    const before=address.previousSibling,after=address.nextSibling;
    if(before?.nodeType===Node.TEXT_NODE)before.textContent=before.textContent.trimEnd();
    if(after?.nodeType===Node.TEXT_NODE&&after.textContent.trim()==='.')after.remove();
    const locationRow=document.createElement('div');locationRow.className='entry-location-row';
    locationRow.append(address,map);panel.prepend(locationRow);
   }
  }
  const entryCopy=WOOD_ENTRY_DETAILS[lang]||WOOD_ENTRY_DETAILS.it;
  const intro=safe.querySelector('p:not(.access-code):not(.access-missing)');
  if(intro){
   intro.textContent=entryCopy[0];intro.dataset.accessAction='';
   const identity=document.createElement('p');identity.className='entry-keyring-identity';
   const keyLabels={sl:["Ključ za prevzem","Ključi za prevzem"],hr:["Ključ za preuzimanje","Ključevi za preuzimanje"],"it":["Chiave da ritirare","Chiavi da ritirare"],"en":["Key to collect","Keys to collect"],"de":["Abzuholender Schlüssel","Abzuholende Schlüssel"],"fr":["Clé à récupérer","Clés à récupérer"],"es":["Llave que recoger","Llaves que recoger"],"nl":["Op te halen sleutel","Op te halen sleutels"],"pl":["Klucz do odebrania","Klucze do odebrania"],"ro":["Cheie de ridicat","Chei de ridicat"],"cs":["Klíč k vyzvednutí","Klíče k vyzvednutí"],"hu":["Átveendő kulcs","Átveendő kulcsok"],"bg":["Ключ за вземане","Ключове за вземане"],"ja":["お受け取りいただく鍵","お受け取りいただく鍵"]};
   const rooms=guest.rooms.slice().sort((a,b)=>a-b);
   const label=document.createElement('span');label.className='entry-keyring-label';
   label.textContent=(keyLabels[lang]||keyLabels.it)[rooms.length>1?1:0]+':';
   const signs=document.createElement('span');signs.className='entry-keyring-signs';
   for(const room of rooms){
    const sign=document.createElement('img');sign.className='room-identity-sign entry-keyring-sign';
    sign.src='assets/room-'+room+'-sign.png';sign.alt=room+' · '+ROOM_NAMES[room-1];
    sign.width=64;sign.height=58;signs.append(sign);
   }
   identity.append(label,signs);
   const contents=document.createElement('p');contents.textContent=entryCopy[2];
   intro.after(identity,contents);
  }
  const close=document.createElement('p');close.textContent=copy[4];close.dataset.accessAction='';safe.after(close);
  const remote=safe.querySelector('.remote-note');if(remote){
   remote.classList.add('entry-remote-note');
   // A separate note shares the full box width and the introduction's left edge.
   remote.textContent=remote.textContent;
   safe.append(remote);
  }
  const upstairs=document.createElement('p');upstairs.className='entry-upstairs';upstairs.textContent=entryCopy[3];panel.append(upstairs);
 }
 const exitTitles={sl:"Za izstop",hr:"Za izlaz",it:'Per uscire',en:'To exit',de:'Zum Verlassen',fr:'Pour sortir',es:'Para salir',nl:'Naar buiten',pl:'Wyjście',ro:'Pentru a ieși',cs:'Odchod',hu:'Kijutás',bg:'За излизане',ja:'外に出るとき'};
 const exit=document.createElement('section');exit.className='access-step entry-exit';
 const exitTitle=document.createElement('h3');exitTitle.textContent=exitTitles[lang]||exitTitles.it;
 const exitText=document.createElement('p');exitText.textContent=copy[3];exitText.dataset.accessAction='';exit.append(exitTitle,exitText);panel.append(exit);
 const entryCopy=WOOD_ENTRY_DETAILS[lang]||WOOD_ENTRY_DETAILS.it;
 const call=document.createElement('a');call.className='entry-map-button entry-call-button';call.href='tel:+393339977248';
 const assistanceLabels={sl:["V primeru težav","Pokličite nas"],hr:["U slučaju poteškoća","Nazovite nas"],
  it:['In caso di difficoltà','Chiamaci'],en:['If you have any difficulty','Call us'],
  de:['Bei Schwierigkeiten','Ruf uns an'],fr:['En cas de difficulté','Appelle-nous'],
  es:['En caso de dificultad','Llámanos'],nl:['Bij problemen','Bel ons'],
  pl:['W razie trudności','Zadzwoń do nas'],ro:['În caz de dificultăți','Sună-ne'],
  cs:['V případě potíží','Zavolej nám'],hu:['Nehézség esetén','Hívj minket'],
  bg:['При затруднения','Обади ни се'],ja:['お困りの際は','お電話ください']
 };
 const labels=assistanceLabels[lang]||assistanceLabels.it;
 const assistance=document.createElement('div');assistance.className='entry-assistance';
 const prompt=document.createElement('span');prompt.className='entry-assistance-prompt';prompt.textContent=labels[0];
 call.dataset.accessAction='';
 call.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>';
 const callText=document.createElement('span');callText.textContent=labels[1];call.append(callText);
 assistance.append(prompt,call);panel.append(assistance);
 // Add only photographs to the approved access layout; retain every text node.
 const photoNames={sl:["Tipkovnica vrat","Sef za ključe","Gumb za izstop"],hr:["Tipkovnica ulaznih vrata","Sef za ključeve","Tipka za izlaz"],
  it:['Tastierino del cancello','Cassaforte delle chiavi','Pulsante di uscita'],
  en:['Gate keypad','Key safe','Exit button'],
  de:['Tastenfeld am Tor','Schlüsselsafe','Ausgangstaster'],
  fr:['Clavier du portail','Coffre à clés','Bouton de sortie'],
  es:['Teclado del portón','Caja de llaves','Botón de salida'],
  nl:['Toetsenpaneel van het hek','Sleutelkluisje','Uitgangsknop'],
  pl:['Klawiatura przy bramie','Sejf na klucze','Przycisk wyjścia'],
  ro:['Tastatura porții','Seiful pentru chei','Buton de ieșire'],
  cs:['Klávesnice u brány','Schránka na klíče','Odchodové tlačítko'],
  hu:['A kapu billentyűzete','Kulcsszéf','Kijárati gomb'],
  bg:['Клавиатура на портала','Сейф за ключове','Бутон за излизане'],
  ja:['門の暗証番号キーパッド','キーボックス','出口ボタン']
 };
 const photoLabels=photoNames[lang]||photoNames.it;
 for(const [box,file,index] of [[gate,'ingresso-tastierino.jpg',0],[safe,'ingresso-cassaforte.jpg',1],[exit,'uscita-pulsante-mano-estate.png?v=20261128-exit-context1',2]]){
  if(!box||!panel.contains(box))continue;
  const photo=document.createElement('div');photo.className='access-thumb access-thumb-'+index;
  const image=document.createElement('img');image.src='assets/'+file;image.alt=photoLabels[index];
  image.width=1152;image.height=1536;image.loading='lazy';image.decoding='async';photo.append(image);
  const code=box.querySelector('.access-code,.access-missing');
  if(code){const row=document.createElement('div');row.className='access-code-photo';code.before(row);row.append(code,photo);}
  else box.append(photo);
 }
}
(() => {
 const previousHeader=renderPersonalHeader;
 renderPersonalHeader=function(lang){previousHeader(lang);renderWoodGateAction(lang);};
 const previousOpen=openSection;
 openSection=function(index){previousOpen(index);renderWoodGateInstructions(document.documentElement.lang||'it');};
 render();
})();


// Calendar reminders describe scheduled activity, never certify that it was done.
const WOOD_TODAY_COPY={sl:"Danes",hr:"Danas",it:'Oggi',en:'Today',de:'Heute',fr:'Aujourd’hui',es:'Hoy',nl:'Vandaag',pl:'Dzisiaj',ro:'Astăzi',cs:'Dnes',hu:'Ma',bg:'Днес',ja:'本日'};
function woodDailyAlerts(g,now=new Date()){
 const phase=woodStayPhase(g,now);
 if(!g||g.invalid||!phase||phase==='before'||phase==='after')return {entry:false,cleaning:false,checkout:false};
 const schedule=cleaningScheduleState(g,now);
 return {
  entry:schedule.today===g.arrival&&!woodGateCompact(g,now),
  checkout:phase==='departure',
  cleaning:schedule.hasToday&&schedule.items.some(([day])=>day===schedule.today&&day>g.arrival&&day<g.departure)
 };
}
function renderWoodDailyAlerts(lang){
 const state=woodDailyAlerts(guest);
 for(const [section,enabled] of [[0,state.entry],[4,state.cleaning],[10,state.checkout]]){
  const card=document.querySelector('#cards>.card[data-section="'+section+'"]');
  if(!card)continue;
  card.classList.toggle('has-today-alert',enabled);
  let badge=card.querySelector('.today-badge');
  if(!enabled||section===0){badge?.remove();continue;}
  if(!badge){
   badge=document.createElement('span');badge.className='today-badge';
   // Keep the reminder in normal flow so it cannot cover the title or icon.
   card.querySelector(':scope > span:not(.wood-icon)').append(badge);
  }
  const text=WOOD_TODAY_COPY[lang]||WOOD_TODAY_COPY.it;
  if(badge.textContent!==text)badge.textContent=text;
 }
}
(() => {
 const previousHeader=renderPersonalHeader;
 renderPersonalHeader=function(lang){previousHeader(lang);renderWoodDailyAlerts(lang);};
 renderWoodDailyAlerts(document.documentElement.lang||'it');
})();


// Shared original photographs explain the bidet and intimate-wash dispenser in every room.
const WOOD_BIDET_DETAILS={sl:[["Ob WC-ju je dozirnik mila za intimno nego.","Ob WC-ju je dozirnik mila za intimno nego."],"Stenska upravljalna plošča WC-ja z bidejem","Vodni curek, vgrajen v WC","Dozirnik mila za intimno nego"],hr:[["Uz WC se nalazi dozator sapuna za intimnu njegu.","Uz WC se nalazi dozator sapuna za intimnu njegu."],"Zidna upravljačka ploča WC-a s bideom","Mlaz vode ugrađen u WC","Dozator sapuna za intimnu njegu"],"it":[["Accanto al WC trovate un dispenser di sapone intimo.","Accanto al WC trovi un dispenser di sapone intimo."],"Comando a parete del water-bidet","Getto d’acqua integrato nel WC","Dispenser del sapone intimo"],"en":[["Next to the toilet, you will find a dispenser of intimate wash.","Next to the toilet, you will find a dispenser of intimate wash."],"Wall-mounted bidet toilet control","Water jet built into the toilet","Intimate wash dispenser"],"de":[["Neben dem WC findet ihr einen Spender mit Intimwaschlotion.","Neben dem WC findest du einen Spender mit Intimwaschlotion."],"Wandregler für die Bidetfunktion","Im WC integrierter Wasserstrahl","Spender mit Intimwaschlotion"],"fr":[["À côté des WC, vous trouverez un distributeur de savon intime.","À côté des WC, tu trouveras un distributeur de savon intime."],"Commande murale du WC-bidet","Jet d’eau intégré aux WC","Distributeur de savon intime"],"es":[["Junto al WC encontraréis un dispensador de jabón íntimo.","Junto al WC encontrarás un dispensador de jabón íntimo."],"Mando de pared del WC-bidé","Chorro de agua integrado en el WC","Dispensador de jabón íntimo"],"nl":[["Naast het toilet vinden jullie een dispenser met intieme wasgel.","Naast het toilet vind je een dispenser met intieme wasgel."],"Wandbediening van het bidettoilet","Waterstraal in de toiletpot","Dispenser met intieme wasgel"],"pl":[["Obok WC znajdziecie dozownik płynu do higieny intymnej.","Obok WC znajdziesz dozownik płynu do higieny intymnej."],"Ścienny regulator WC z bidetem","Strumień wody wbudowany w muszlę WC","Dozownik płynu do higieny intymnej"],"ro":[["Lângă WC găsiți un dozator cu săpun intim.","Lângă WC găsești un dozator cu săpun intim."],"Comanda de pe perete a WC-ului cu bideu","Jetul de apă integrat în WC","Dozator de săpun intim"],"cs":[["Vedle WC najdete dávkovač mýdla pro intimní hygienu.","Vedle WC najdeš dávkovač mýdla pro intimní hygienu."],"Nástěnný ovladač WC s bidetem","Vodní tryska zabudovaná ve WC","Dávkovač mýdla pro intimní hygienu"],"hu":[["A WC mellett intim mosakodószer-adagolót találtok.","A WC mellett intim mosakodószer-adagolót találsz."],"A bidéfunkciós WC fali szabályozója","A WC-be épített vízsugár","Intim mosakodószer-adagoló"],"bg":[["До тоалетната ще намерите дозатор с интимен сапун.","До тоалетната ще намериш дозатор с интимен сапун."],"Стенен регулатор на тоалетната с биде","Водна струя, вградена в тоалетната","Дозатор с интимен сапун"],"ja":[["トイレの横にデリケートゾーン用ソープのディスペンサーがあります。","トイレの横にデリケートゾーン用ソープのディスペンサーがあります。"],"ビデ機能の壁付け操作レバー","便器内に組み込まれた洗浄ノズル","デリケートゾーン用ソープのディスペンサー"]};
function renderWoodBidetPhotos(lang,panel=document.getElementById('area-content'),clearGallery=true){
 const steps=panel?.querySelector('.bidet-steps');
 if(!steps)return;
 // Keep only the two approved instructions in every language.
 for(const step of [...steps.children].slice(2))step.remove();
 // Replace any older generic bathroom gallery: show only the two selected details.
 if(clearGallery)document.getElementById('detail-photos').replaceChildren();
 const copy=WOOD_BIDET_DETAILS[lang]||WOOD_BIDET_DETAILS.it;
 const script=document.querySelector('script[src*="prova-ingresso-20261125.js"]');
 const base=script?.src||location.href;
 for(const [index,file,label] of [[0,'water-bidet-getto-20261128.jpeg',copy[2]],[1,'water-bidet-comando-20261128.jpeg',copy[1]]]){
  const step=steps.children[index];
  if(!step||step.querySelector('.bidet-step-photo'))continue;
  step.classList.add('bidet-photo-step');
  const photo=document.createElement('div');photo.className='bidet-step-photo';
  const image=document.createElement('img');image.src=new URL('assets/'+file,base).href;image.alt=label;image.width=1536;image.height=1152;image.decoding='async';
  photo.append(image);step.prepend(photo);
 }
 let soap=panel.querySelector('.bidet-soap-note');
 if(!soap){soap=document.createElement('p');soap.className='bidet-soap-note';panel.append(soap);}
 soap.textContent=copy[0][woodKnownSolo(guest)?1:0];
 const photo=document.createElement('div');photo.className='bidet-step-photo';
 const image=document.createElement('img');image.src=new URL('assets/water-bidet-sapone-20261128.jpeg',base).href;image.alt=copy[3];image.width=1536;image.height=1152;image.decoding='async';
 photo.append(image);soap.prepend(photo);
}
(() => {
 const previousArea=renderAreaSection;
 renderAreaSection=function(index,lang){previousArea(index,lang);if(index===6)renderWoodBidetPhotos(lang);};
})();


// One compact room-amenity disclosure, with the same verified features in every language.
const WOOD_ROOM_POWER={sl:["Polnjenje prek USB in nastavljiva osvetlitev","Priključki USB-A in USB-C","Na več mestih v sobi so priključki USB-A in USB-C za polnjenje telefonov in drugih naprav.","Nočne svetilke","Tudi v podstavku nočnih svetilk je priključek USB-A. Svetilke imajo nastavljivo svetlost.","Stenska priključka USB-A in USB-C","Nočna svetilka s priključkom USB-A","Na več mestih v sobah so priključki USB-A in USB-C za polnjenje telefonov in drugih naprav."],hr:["USB punjenje i podesiva rasvjeta","USB-A i USB-C priključci","Na više mjesta u sobi nalaze se USB-A i USB-C priključci za punjenje telefona i drugih uređaja.","Noćne svjetiljke","USB-A priključak nalazi se i u podnožju noćnih svjetiljki. Svjetiljke imaju podesivu jačinu svjetla.","Zidni USB-A i USB-C priključci","Noćna svjetiljka s USB-A priključkom","Na više mjesta u sobama nalaze se USB-A i USB-C priključci za punjenje telefona i drugih uređaja."],"it":["Ricarica USB e luci regolabili","Prese USB-A e USB-C","Prese USB-A e USB-C disponibili in vari punti della camera per ricaricare telefoni e altri dispositivi.","Lampade da comodino","Anche alla base delle lampade da comodino è presente una presa USB-A. Le lampade hanno intensità luminosa regolabile.","Prese USB-A e USB-C a parete","Lampada da comodino con presa USB-A","Prese USB-A e USB-C disponibili in vari punti delle camere per ricaricare telefoni e altri dispositivi."],"en":["USB charging and dimmable lights","USB-A and USB-C ports","USB-A and USB-C ports are available at various points in the room for charging phones and other devices.","Bedside lamps","There is also a USB-A port in the base of each bedside lamp. The lamps have adjustable brightness.","Wall-mounted USB-A and USB-C ports","Bedside lamp with a USB-A port","USB-A and USB-C ports are available at various points in the rooms for charging phones and other devices."],"de":["USB-Ladeanschlüsse und dimmbare Lampen","USB-A- und USB-C-Anschlüsse","An verschiedenen Stellen im Zimmer stehen USB-A- und USB-C-Anschlüsse zum Laden von Handys und anderen Geräten zur Verfügung.","Nachttischlampen","Auch am Fuß der Nachttischlampen befindet sich ein USB-A-Anschluss. Die Helligkeit der Lampen ist einstellbar.","USB-A- und USB-C-Wandanschlüsse","Nachttischlampe mit USB-A-Anschluss","An verschiedenen Stellen in den Zimmern stehen USB-A- und USB-C-Anschlüsse zum Laden von Handys und anderen Geräten zur Verfügung."],"fr":["Recharge USB et éclairage réglable","Ports USB-A et USB-C","Des ports USB-A et USB-C sont disponibles à différents endroits de la chambre pour recharger les téléphones et autres appareils.","Lampes de chevet","La base des lampes de chevet comporte également un port USB-A. Leur intensité lumineuse est réglable.","Ports USB-A et USB-C muraux","Lampe de chevet avec port USB-A","Des ports USB-A et USB-C sont disponibles à différents endroits des chambres pour recharger les téléphones et autres appareils."],"es":["Carga USB y luces regulables","Puertos USB-A y USB-C","Hay puertos USB-A y USB-C en varios puntos de la habitación para cargar teléfonos y otros dispositivos.","Lámparas de mesilla","La base de las lámparas de mesilla también dispone de un puerto USB-A. La intensidad de la luz es regulable.","Puertos USB-A y USB-C en la pared","Lámpara de mesilla con puerto USB-A","Hay puertos USB-A y USB-C en varios puntos de las habitaciones para cargar teléfonos y otros dispositivos."],"nl":["USB-oplaadpunten en dimbare lampen","USB-A- en USB-C-poorten","Op verschillende plekken in de kamer zijn USB-A- en USB-C-poorten beschikbaar om telefoons en andere apparaten op te laden.","Bedlampjes","Ook in de voet van de bedlampjes zit een USB-A-poort. De lichtsterkte van de lampjes is instelbaar.","USB-A- en USB-C-poorten aan de muur","Bedlampje met USB-A-poort","Op verschillende plekken in de kamers zijn USB-A- en USB-C-poorten beschikbaar om telefoons en andere apparaten op te laden."],"pl":["Ładowanie USB i regulowane lampki","Porty USB-A i USB-C","W różnych miejscach pokoju dostępne są porty USB-A i USB-C do ładowania telefonów i innych urządzeń.","Lampki nocne","W podstawie lampek nocnych znajduje się również port USB-A. Jasność lampek jest regulowana.","Porty USB-A i USB-C na ścianie","Lampka nocna z portem USB-A","W różnych miejscach pokoi dostępne są porty USB-A i USB-C do ładowania telefonów i innych urządzeń."],"ro":["Încărcare USB și lumini reglabile","Porturi USB-A și USB-C","În diferite locuri din cameră sunt disponibile porturi USB-A și USB-C pentru încărcarea telefoanelor și a altor dispozitive.","Lămpi de noptieră","La baza lămpilor de noptieră se găsește și un port USB-A. Intensitatea luminii este reglabilă.","Porturi USB-A și USB-C pe perete","Lampă de noptieră cu port USB-A","În diferite locuri din camere sunt disponibile porturi USB-A și USB-C pentru încărcarea telefoanelor și a altor dispozitive."],"cs":["USB nabíjení a stmívatelné lampičky","Porty USB-A a USB-C","Na různých místech v pokoji jsou k dispozici porty USB-A a USB-C pro nabíjení telefonů a dalších zařízení.","Noční lampičky","Také v základně nočních lampiček je port USB-A. Jas lampiček je nastavitelný.","Nástěnné porty USB-A a USB-C","Noční lampička s portem USB-A","Na různých místech v pokojích jsou k dispozici porty USB-A a USB-C pro nabíjení telefonů a dalších zařízení."],"hu":["USB-töltés és szabályozható lámpák","USB-A- és USB-C-csatlakozók","A szoba több pontján USB-A- és USB-C-csatlakozók állnak rendelkezésre telefonok és más készülékek töltéséhez.","Éjjeliszekrény-lámpák","Az éjjeliszekrény-lámpák talpán is található USB-A-csatlakozó. A lámpák fényereje szabályozható.","Fali USB-A- és USB-C-csatlakozók","Éjjeliszekrény-lámpa USB-A-csatlakozóval","A szobák több pontján USB-A- és USB-C-csatlakozók állnak rendelkezésre telefonok és más készülékek töltéséhez."],"bg":["USB зареждане и регулируеми лампи","USB-A и USB-C портове","На различни места в стаята има USB-A и USB-C портове за зареждане на телефони и други устройства.","Нощни лампи","В основата на нощните лампи също има USB-A порт. Яркостта на лампите се регулира.","USB-A и USB-C портове на стената","Нощна лампа с USB-A порт","На различни места в стаите има USB-A и USB-C портове за зареждане на телефони и други устройства."],"ja":["USB充電と調光できるライト","USB-A・USB-Cポート","お部屋の各所に、スマートフォンなどの機器を充電できるUSB-A・USB-Cポートがあります。","ベッドサイドランプ","ベッドサイドランプの台座にもUSB-Aポートがあります。ランプの明るさは調節できます。","壁付けのUSB-A・USB-Cポート","USB-Aポート付きベッドサイドランプ","各お部屋の各所に、スマートフォンなどの機器を充電できるUSB-A・USB-Cポートがあります。"]};
let woodRoomPowerOpen=false;
let woodRoomBidetOpen=false;
function renderWoodRoomPower(lang){
 const list=document.querySelector('#room-amenities .room-amenities-list');
 if(!list)return;
 list.querySelector('.room-power-item')?.remove();
 const copy=WOOD_ROOM_POWER[lang]||WOOD_ROOM_POWER.it;
 const item=document.createElement('li');item.className='room-power-item';
 const details=document.createElement('details');details.className='room-power-details';details.open=woodRoomPowerOpen;
 const summary=document.createElement('summary');
 const label=document.createElement('span');label.textContent=copy[0];
 const chevron=document.createElementNS('http://www.w3.org/2000/svg','svg');chevron.setAttribute('viewBox','0 0 16 16');chevron.setAttribute('aria-hidden','true');chevron.setAttribute('focusable','false');chevron.innerHTML='<path d="m5 3 5 5-5 5"/>';
 summary.append(label,chevron);
 // Both room instructions expand in place with the same summary and arrow.
 const bidet=list.querySelector('.inline-bidet-link');
 if(bidet){
  const row=bidet.closest('li');
  const disclosure=document.createElement('details');
  disclosure.className='room-power-details room-bidet-details';
  disclosure.open=woodRoomBidetOpen;
  const heading=document.createElement('summary');
  const text=document.createElement('span');text.textContent=row.textContent;
  heading.append(text,chevron.cloneNode(true));
  const instructions=document.createElement('div');instructions.className='room-power-body room-bidet-body';
  const intro=document.createElement('p');intro.textContent=AREA_UI[lang].bathIntro;
  const steps=document.createElement('ol');steps.className='bidet-steps';
  for(const instruction of AREA_UI[lang].bathSteps.slice(0,2)){
   const step=document.createElement('li');step.textContent=instruction;steps.append(step);
  }
  instructions.append(intro,steps);
  renderWoodBidetPhotos(lang,instructions,false);
  disclosure.append(heading,instructions);
  disclosure.addEventListener('toggle',()=>{if(disclosure.isConnected)woodRoomBidetOpen=disclosure.open;});
  row.replaceChildren(disclosure);
 }
 const body=document.createElement('div');body.className='room-power-body';
 const base=document.querySelector('script[src*="prova-ingresso-20261125.js"]')?.src||location.href;
 for(const [title,text,file,alt] of [[copy[1],copy[guest.rooms?.length>1?7:2],'camera-prese-usb-20261128.jpeg',copy[5]],[copy[3],copy[4],'camera-lampada-usb-20261128.jpeg',copy[6]]]){
  const row=document.createElement('section');row.className='room-power-row';
  const heading=document.createElement('h4');heading.textContent=title;
  const photo=document.createElement('div');photo.className='room-power-photo';
  const image=document.createElement('img');image.src=new URL('assets/'+file,base).href;image.alt=alt;image.width=1536;image.height=1152;image.decoding='async';photo.append(image);
  const paragraph=document.createElement('p');paragraph.textContent=text;
  row.append(photo,heading,paragraph);body.append(row);
 }
 details.append(summary,body);details.addEventListener('toggle',()=>{if(details.isConnected)woodRoomPowerOpen=details.open;});item.append(details);
 // Group charging with the existing Wi-Fi amenity without changing the other items.
 const wifi=[...list.children].find(li=>/wi[-‐‑– ]?fi|wlan|wifi/i.test(li.textContent));
 if(wifi)wifi.after(item);else list.append(item);
}
(() => {
 const previousPersonal=renderPersonalSection;
 renderPersonalSection=function(index,lang){previousPersonal(index,lang);if(index===3)renderWoodRoomPower(lang);};
})();


// Friendly departure-day copy; luggage help is visible from the start of the stay.
const WOOD_CHECKOUT_WELCOME={sl:{"sad":"Škoda, da se moramo že posloviti!","leave":["Danes te prosimo, da zapustiš {room} do 10.00.","Danes vas prosimo, da zapustite {room} do 10.00."],"rooms":[["sobo","sobe"],["sobo","sobe"]],"bags":["Če želiš še malo uživati v okolici, nas prosi, da ti shranimo prtljago. Z veseljem bomo!","Če želite še malo uživati v okolici, nas prosite, da vam shranimo prtljago. Z veseljem bomo!"],"before":"Na dan odhoda, ","future":["Prosimo te, da zapustiš {room} {date} do 10.00.","Prosimo vas, da zapustite {room} {date} do 10.00."]},hr:{"sad":"Šteta što se već moramo oprostiti!","leave":["Danas te molimo da napustiš {room} do 10:00.","Danas vas molimo da napustite {room} do 10:00."],"rooms":[["sobu","sobe"],["sobu","sobe"]],"bags":["Ako želiš još malo uživati u okolici, zamoli nas da ti pričuvamo prtljagu. Rado ćemo to učiniti!","Ako želite još malo uživati u okolici, zamolite nas da vam pričuvamo prtljagu. Rado ćemo to učiniti!"],"before":"Na dan odlaska, ","future":["Molimo te da napustiš {room} {date} do 10:00.","Molimo vas da napustite {room} {date} do 10:00."]},"it":{"sad":"Peccato doverci già salutare!","leave":["Oggi ti chiediamo di lasciare {room} entro le 10:00.","Oggi vi chiediamo di lasciare {room} entro le 10:00."],"rooms":[["la camera","le camere"],["la camera","le camere"]],"bags":["Se vuoi goderti ancora un po’ la giornata in zona, chiedici pure di tenerti i bagagli: lo faremo volentieri!","Se volete godervi ancora un po’ la giornata in zona, chiedeteci pure di tenervi i bagagli: lo faremo volentieri!"],"before":"Il giorno della partenza, ","future":["Ti chiediamo di lasciare {room} {date} entro le 10:00.","Vi chiediamo di lasciare {room} {date} entro le 10:00."]},"en":{"sad":"It's a shame we have to say goodbye already!","leave":["Today, we kindly ask you to vacate {room} by 10:00.","Today, we kindly ask you to vacate {room} by 10:00."],"rooms":[["your room","your rooms"],["your room","your rooms"]],"bags":["If you'd like to enjoy a little more time in the area, just ask us to look after your bags: we'll be happy to!","If you'd like to enjoy a little more time in the area, just ask us to look after your bags: we'll be happy to!"],"before":"On your departure day, ","future":["We kindly ask you to vacate {room} on {date} by 10:00.","We kindly ask you to vacate {room} on {date} by 10:00."]},"de":{"sad":"Schade, dass wir uns schon verabschieden müssen!","leave":["Heute bitten wir dich, {room} bis 10:00 Uhr zu verlassen.","Heute bitten wir euch, {room} bis 10:00 Uhr zu verlassen."],"rooms":[["dein Zimmer","deine Zimmer"],["euer Zimmer","eure Zimmer"]],"bags":["Wenn du noch etwas Zeit in der Umgebung verbringen möchtest, frag uns einfach, ob wir dein Gepäck aufbewahren können: Das machen wir gern!","Wenn ihr noch etwas Zeit in der Umgebung verbringen möchtet, fragt uns einfach, ob wir euer Gepäck aufbewahren können: Das machen wir gern!"],"before":"Am Abreisetag, ","future":["Wir bitten dich, {room} am {date} bis 10:00 Uhr zu verlassen.","Wir bitten euch, {room} am {date} bis 10:00 Uhr zu verlassen."]},"fr":{"sad":"Quel dommage de devoir déjà se dire au revoir !","leave":["Aujourd’hui, nous te demandons de libérer {room} avant 10 h.","Aujourd’hui, nous vous demandons de libérer {room} avant 10 h."],"rooms":[["ta chambre","tes chambres"],["votre chambre","vos chambres"]],"bags":["Si tu souhaites profiter encore un peu des environs, demande-nous de garder tes bagages : nous le ferons avec plaisir !","Si vous souhaitez profiter encore un peu des environs, demandez-nous de garder vos bagages : nous le ferons avec plaisir !"],"before":"Le jour du départ, ","future":["Nous te demandons de libérer {room} le {date} avant 10 h.","Nous vous demandons de libérer {room} le {date} avant 10 h."]},"es":{"sad":"¡Qué pena tener que despedirnos ya!","leave":["Hoy te pedimos que dejes {room} antes de las 10:00.","Hoy os pedimos que dejéis {room} antes de las 10:00."],"rooms":[["la habitación","las habitaciones"],["la habitación","las habitaciones"]],"bags":["Si quieres disfrutar un poco más de la zona, pídenos que te guardemos el equipaje: ¡lo haremos encantados!","Si queréis disfrutar un poco más de la zona, pedidnos que os guardemos el equipaje: ¡lo haremos encantados!"],"before":"El día de la salida, ","future":["Te pedimos que dejes {room} el {date} antes de las 10:00.","Os pedimos que dejéis {room} el {date} antes de las 10:00."]},"nl":{"sad":"Jammer dat we alweer afscheid moeten nemen!","leave":["Vandaag vragen we je om {room} uiterlijk om 10:00 uur te verlaten.","Vandaag vragen we jullie om {room} uiterlijk om 10:00 uur te verlaten."],"rooms":[["je kamer","je kamers"],["jullie kamer","jullie kamers"]],"bags":["Als je nog wat langer in de omgeving wilt blijven, vraag ons dan gerust om je bagage te bewaren: dat doen we graag!","Als jullie nog wat langer in de omgeving willen blijven, vraag ons dan gerust om jullie bagage te bewaren: dat doen we graag!"],"before":"Op de dag van vertrek, ","future":["We vragen je om {room} op {date} uiterlijk om 10:00 uur te verlaten.","We vragen jullie om {room} op {date} uiterlijk om 10:00 uur te verlaten."]},"pl":{"sad":"Szkoda, że już musimy się pożegnać!","leave":["Dziś prosimy Cię o opuszczenie {room} do godziny 10:00.","Dziś prosimy Was o opuszczenie {room} do godziny 10:00."],"rooms":[["pokoju","pokoi"],["pokoju","pokoi"]],"bags":["Jeśli chcesz spędzić jeszcze trochę czasu w okolicy, poproś nas o przechowanie bagażu: chętnie to zrobimy!","Jeśli chcecie spędzić jeszcze trochę czasu w okolicy, poproście nas o przechowanie bagażu: chętnie to zrobimy!"],"before":"W dniu wyjazdu, ","future":["Prosimy Cię o opuszczenie {room} do godziny 10:00. Dzień wyjazdu: {date}.","Prosimy Was o opuszczenie {room} do godziny 10:00. Dzień wyjazdu: {date}."]},"ro":{"sad":"Ne pare rău că a venit deja momentul să ne luăm rămas-bun!","leave":["Astăzi te rugăm să eliberezi {room} până la ora 10:00.","Astăzi vă rugăm să eliberați {room} până la ora 10:00."],"rooms":[["camera","camerele"],["camera","camerele"]],"bags":["Dacă vrei să te mai bucuri puțin de împrejurimi, ne poți cere să îți păstrăm bagajele: o vom face cu plăcere!","Dacă vreți să vă mai bucurați puțin de împrejurimi, ne puteți cere să vă păstrăm bagajele: o vom face cu plăcere!"],"before":"În ziua plecării, ","future":["Te rugăm să eliberezi {room} până la ora 10:00 în ziua de {date}.","Vă rugăm să eliberați {room} până la ora 10:00 în ziua de {date}."]},"cs":{"sad":"Škoda, že už se musíme rozloučit!","leave":["Dnes tě prosíme o uvolnění {room} do 10:00.","Dnes vás prosíme o uvolnění {room} do 10:00."],"rooms":[["pokoje","pokojů"],["pokoje","pokojů"]],"bags":["Pokud chceš ještě chvíli zůstat v okolí, klidně nás požádej o úschovu zavazadel: rádi je pohlídáme!","Pokud chcete ještě chvíli zůstat v okolí, klidně nás požádejte o úschovu zavazadel: rádi je pohlídáme!"],"before":"V den odjezdu, ","future":["Prosíme tě o uvolnění {room} do 10:00. Den odjezdu: {date}.","Prosíme vás o uvolnění {room} do 10:00. Den odjezdu: {date}."]},"hu":{"sad":"Kár, hogy máris búcsúznunk kell!","leave":["Ma arra kérünk, hogy {room} 10:00 óráig hagyd el.","Ma arra kérünk, hogy {room} 10:00 óráig hagyjátok el."],"rooms":[["a szobát","a szobákat"],["a szobát","a szobákat"]],"bags":["Ha még szeretnél egy kicsit a környéken maradni, kérj meg minket bátran, hogy vigyázzunk a csomagjaidra: szívesen megtesszük!","Ha még szeretnétek egy kicsit a környéken maradni, kérjetek meg minket bátran, hogy vigyázzunk a csomagjaitokra: szívesen megtesszük!"],"before":"Az elutazás napján, ","future":["Kérünk, hogy {room} 10:00 óráig hagyd el. Az elutazás napja: {date}.","Kérünk, hogy {room} 10:00 óráig hagyjátok el. Az elutazás napja: {date}."]},"bg":{"sad":"Жалко, че вече трябва да се сбогуваме!","leave":["Днес те молим да освободиш {room} до 10:00 ч.","Днес ви молим да освободите {room} до 10:00 ч."],"rooms":[["стаята","стаите"],["стаята","стаите"]],"bags":["Ако искаш да останеш още малко в района, спокойно ни помоли да съхраним багажа ти: ще го направим с удоволствие!","Ако искате да останете още малко в района, спокойно ни помолете да съхраним багажа ви: ще го направим с удоволствие!"],"before":"В деня на заминаването, ","future":["Молим те да освободиш {room} на {date} до 10:00 ч.","Молим ви да освободите {room} на {date} до 10:00 ч."]},"ja":{"sad":"もうお別れかと思うと寂しいです。","leave":["本日は10:00までに{room}をお空けください。","本日は10:00までに{room}をお空けください。"],"rooms":[["お部屋","各お部屋"],["お部屋","各お部屋"]],"bags":["もう少し周辺で過ごされる場合は、お荷物のお預かりをお気軽にお申し付けください。喜んでお預かりします！","もう少し周辺で過ごされる場合は、お荷物のお預かりをお気軽にお申し付けください。喜んでお預かりします！"],"before":"ご出発日に、","future":["{date}の10:00までに{room}をお空けください。","{date}の10:00までに{room}をお空けください。"]}};
function woodCheckoutWelcome(g,lang,now=new Date()){
 const copy=WOOD_CHECKOUT_WELCOME[lang]||WOOD_CHECKOUT_WELCOME.it;
 const person=woodKnownSolo(g)?0:1,room=g?.rooms?.length>1?1:0;
 const today=woodStayPhase(g,now)==='departure';
 const bags=copy.bags[person];
 return {
  today,
  intro:copy.sad+' '+copy.leave[person].replace('{room}',copy.rooms[person][room]),
  future:copy.future[person].replace('{room}',copy.rooms[person][room]),
  bags:today?bags:copy.before+bags.charAt(0).toLocaleLowerCase(lang)+bags.slice(1)
 };
}
(() => {
 const previousDeparture=renderDepartureSection;
 renderDepartureSection=function(lang){
  previousDeparture(lang);
  if(!guest||guest.invalid||woodStayPhase(guest)==='after')return;
  const text=document.getElementById('detail-text');
  const copy=woodCheckoutWelcome(guest,lang);
  if(copy.today){
   const paragraphs=text.textContent.split('\n\n');
   paragraphs[0]=copy.intro;paragraphs.splice(1,0,copy.bags);
   const content=paragraphs.join('\n\n');
   const clock=content.match(/10:00|10 h/);
   if(clock){
    const time=document.createElement('strong');time.textContent=clock[0];
    text.replaceChildren(document.createTextNode(content.slice(0,clock.index)),time,document.createTextNode(content.slice(clock.index+clock[0].length)));
   }else text.textContent=content;
  }else if(woodStayDate(guest.departure)){
   const date=new Date(guest.departure+'T12:00:00Z');
   const formatted=lang==='ja'?japaneseDate(date):new Intl.DateTimeFormat(lang,{timeZone:'Europe/Rome',weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(date);
   const [before,after]=copy.future.split('{date}');
   const paragraphs=text.textContent.split('\n\n').slice(1);
   paragraphs.unshift(copy.bags);
   const emphasized=document.createElement('strong');emphasized.textContent=formatted;
   text.replaceChildren(document.createTextNode(before),emphasized,document.createTextNode(after+'\n\n'+paragraphs.join('\n\n')));
  }else{
   // With no valid date, keep the existing general reminder and add only luggage help.
   const walker=document.createTreeWalker(text,NodeFilter.SHOW_TEXT);
   let node,inserted=false;
   while((node=walker.nextNode())){
    if(!node.textContent.includes('\n\n'))continue;
    node.textContent=node.textContent.replace('\n\n','\n\n'+copy.bags+'\n\n');inserted=true;break;
   }
   if(!inserted)text.append(document.createTextNode('\n\n'+copy.bags));
  }
 };
})();


// Refresh a restored Home-screen guide when the published script version changes.
// The original icon and every personal URL parameter remain valid.
(() => {
 const scriptName='prova-ingresso-20261125.js';
 const runningScript=document.querySelector('script[src*="'+scriptName+'"]');
 if(!runningScript)return;
 const runningVersion=new URL(runningScript.src).searchParams.get('v');
 let checking=false,lastCheck=0;
 async function checkGuideUpdate(){
  if(navigator.serviceWorker?.controller)return;
  if(checking||document.visibilityState==='hidden'||!navigator.onLine||Date.now()-lastCheck<15000)return;
  checking=true;lastCheck=Date.now();
  try{
   const request=new URL(location.href);request.hash='';
   request.searchParams.set('_guide_check',String(Date.now()));
   const response=await fetch(request,{cache:'no-store'});
   if(!response.ok)return;
   const page=new DOMParser().parseFromString(await response.text(),'text/html');
   const published=page.querySelector('script[src*="'+scriptName+'"]');
   if(!published)return;
   const publishedVersion=new URL(published.getAttribute('src'),response.url).searchParams.get('v');
   if(publishedVersion&&publishedVersion!==runningVersion){
    const updated=new URL(location.href);
    if(updated.searchParams.get('_guide_update')===publishedVersion)return;
    updated.searchParams.set('_guide_update',publishedVersion);
    location.replace(updated.href);
   }
  }catch(error){
   // Keep the personal guide usable when the network is unavailable.
  }finally{checking=false;}
 }
 window.addEventListener('pageshow',checkGuideUpdate);
 window.addEventListener('focus',checkGuideUpdate);
 window.addEventListener('online',checkGuideUpdate);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkGuideUpdate();});
 setInterval(checkGuideUpdate,60000);
})();


// Lead each room section with its existing main photograph, before the room sign.
(() => {
 const previousOpen=openSection;
 openSection=function(index){
  const gallery=document.getElementById('detail-photos');
  if(gallery?.classList.contains('room-leading-photos')){
   gallery.classList.remove('room-leading-photos');
   document.getElementById('detail-links').after(gallery);
  }
  previousOpen(index);
  if(index!==3||!guest||guest.invalid)return;
  // A single room has only its main interior photo; multi-room guides keep one per room.
  if(guest.rooms.length===1)for(const extra of [...gallery.children].slice(1))extra.remove();
  gallery.classList.add('room-leading-photos');
  document.querySelector('.dialog-body').prepend(gallery);
 };
})();


// Shared gallery control for every room; only approved photographs are listed.
(() => {
 const labels={sl:["Galerija","Zapri"],hr:["Galerija","Zatvori"],it:['Galleria','Chiudi'],en:['Gallery','Close'],de:['Bildergalerie','Schließen'],fr:['Galerie','Fermer'],es:['Galería','Cerrar'],nl:['Fotogalerij','Sluiten'],pl:['Galeria','Zamknij'],ro:['Galerie','Închide'],cs:['Fotogalerie','Zavřít'],hu:['Galéria','Bezárás'],bg:['Галерия','Затвори'],ja:['フォトギャラリー','閉じる']};
 const roomPhotos={1:['assets/stella-gallery-01.jpg','assets/stella-gallery-02.jpg','assets/stella-gallery-03.jpg','assets/stella-gallery-04.jpg','assets/stella-gallery-05.jpg'],2:['assets/duna-gallery-01.jpg','assets/duna-gallery-02.jpg','assets/duna-gallery-03.jpg','assets/duna-gallery-04.jpg','assets/duna-gallery-05.jpg'],3:['assets/onda-gallery-01.jpg','assets/onda-gallery-02.jpg','assets/onda-gallery-03.jpg','assets/onda-gallery-04.jpg','assets/onda-gallery-05.jpg'],4:['assets/perla-gallery-01.jpg','assets/perla-gallery-06.jpg']};
 let popup=null;
 function dismiss(){if(popup){if(popup.open)popup.close();popup.remove();popup=null;}}
 document.getElementById('detail').addEventListener('close',dismiss);
 const previousOpen=openSection;
 openSection=function(index){
  dismiss();previousOpen(index);
  if(index!==3||!guest||guest.invalid)return;
  const gallery=document.getElementById('detail-photos');
  const figures=[...gallery.children].filter(el=>el.tagName==='FIGURE');
  const copy=labels[selected]||labels.it;
  guest.rooms.forEach((room,position)=>{
  const figure=figures[position];if(!figure)return;
  const identity=room+' · '+ROOM_NAMES[room-1];
  const button=document.createElement('button');button.type='button';button.className='room-gallery-button';button.setAttribute('aria-haspopup','dialog');
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h4l2-2h4l2 2h4v14H4z"/><circle cx="12" cy="12" r="4"/></svg>';
  const label=document.createElement('span');label.textContent=copy[0];button.append(label);
  button.addEventListener('click',()=>{
   dismiss();popup=document.createElement('dialog');popup.className='room-gallery-dialog';popup.setAttribute('aria-labelledby','room-gallery-heading');
   const bar=document.createElement('div');bar.className='room-gallery-bar';
   const heading=document.createElement('h2');heading.id='room-gallery-heading';heading.tabIndex=-1;heading.setAttribute('autofocus','');heading.setAttribute('data-l70-dialog-heading','');heading.textContent=copy[0]+' · '+identity;
   const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',copy[1]);close.addEventListener('click',dismiss);
   const photos=document.createElement('div');photos.className='room-gallery-images';
   for(const source of roomPhotos[room]||[]){const img=document.createElement('img');img.src=source;img.alt=identity;photos.append(img);}
   bar.append(heading,close);popup.append(bar,photos);document.body.append(popup);
   popup.addEventListener('cancel',event=>{event.preventDefault();dismiss();});popup.showModal();heading.focus({preventScroll:true});
  });
  figure.classList.add('has-room-gallery');figure.append(button);
  });
 };
})();

/* Compact menu: contact shortcut, checkout in house rules, prominent from the previous day. */
function woodCheckoutOffset(g,now=new Date()){
 if(!g||g.invalid||!woodStayDate(g.arrival)||!woodStayDate(g.departure)||g.arrival>=g.departure)return null;
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(now);
 return Math.round((Date.parse(g.departure+'T12:00:00Z')-Date.parse(today+'T12:00:00Z'))/86400000);
}
const WOOD_TOMORROW_COPY={sl:"Jutri",hr:"Sutra",it:'Domani',en:'Tomorrow',de:'Morgen',fr:'Demain',es:'Mañana',nl:'Morgen',pl:'Jutro',ro:'Mâine',cs:'Zítra',hu:'Holnap',bg:'Утре',ja:'明日'};
const WOOD_CHECKOUT_TOMORROW={sl:["Prosimo te, da zapustiš {room} do 10.00 jutri, {date}.","Prosimo vas, da zapustite {room} do 10.00 jutri, {date}."],hr:["Molimo te da napustiš {room} do 10:00 sutra, {date}.","Molimo vas da napustite {room} do 10:00 sutra, {date}."],
 it:['Ti chiediamo di lasciare {room} entro le ore 10:00 di domani, {date}.','Vi chiediamo di lasciare {room} entro le ore 10:00 di domani, {date}.'],
 en:['Please vacate {room} by 10:00 am tomorrow, {date}.','Please vacate {room} by 10:00 am tomorrow, {date}.'],
 de:['Wir bitten dich, {room} morgen, {date}, bis 10:00 Uhr zu verlassen.','Wir bitten euch, {room} morgen, {date}, bis 10:00 Uhr zu verlassen.'],
 fr:['Merci de libérer {room} demain, {date}, avant 10 h.','Merci de libérer {room} demain, {date}, avant 10 h.'],
 es:['Te pedimos que dejes {room} mañana, {date}, antes de las 10:00.','Os pedimos que dejéis {room} mañana, {date}, antes de las 10:00.'],
 nl:['Verlaat {room} morgen, {date}, uiterlijk om 10:00 uur.','Verlaat {room} morgen, {date}, uiterlijk om 10:00 uur.'],
 pl:['Prosimy Cię o opuszczenie {room} jutro, {date}, do godziny 10:00.','Prosimy Was o opuszczenie {room} jutro, {date}, do godziny 10:00.'],
 ro:['Te rugăm să eliberezi {room} mâine, {date}, până la ora 10:00.','Vă rugăm să eliberați {room} mâine, {date}, până la ora 10:00.'],
 cs:['Prosíme tě o uvolnění {room} zítra, {date}, do 10:00.','Prosíme vás o uvolnění {room} zítra, {date}, do 10:00.'],
 hu:['Kérünk, hogy holnap, {date}, 10:00 óráig hagyd el {room}.','Kérünk, hogy holnap, {date}, 10:00 óráig hagyjátok el {room}.'],
 bg:['Молим те да освободиш {room} утре, {date}, до 10:00 ч.','Молим ви да освободите {room} утре, {date}, до 10:00 ч.'],
 ja:['明日、{date}の10:00までに{room}をお空けください。','明日、{date}の10:00までに{room}をお空けください。']
};
(() => {
 const previousCheckout=woodCheckoutWelcome;
 woodCheckoutWelcome=function(g,lang,now=new Date()){
  const copy=previousCheckout(g,lang,now),offset=woodCheckoutOffset(g,now);
  const person=woodKnownSolo(g)?0:1,room=g?.rooms?.length>1?1:0;
  const source=WOOD_CHECKOUT_WELCOME[lang]||WOOD_CHECKOUT_WELCOME.it;
  if(offset===1)copy.future=(WOOD_CHECKOUT_TOMORROW[lang]||WOOD_CHECKOUT_TOMORROW.it)[person].replace('{room}',source.rooms[person][room]);
  if(offset===0&&lang==='it')copy.intro=source.sad+' '+(person?'Vi':'Ti')+' chiediamo di lasciare '+source.rooms[person][room]+' entro le ore 10:00 di questa mattina.';
  return copy;
 };
 function syncCompactMenu(lang){
  if(!guest||guest.invalid)return;
  const cards=document.getElementById('cards');
  const contact=cards?.querySelector('.card[data-section="11"]'),checkout=cards?.querySelector('.card[data-section="10"]');
  if(contact)contact.hidden=true;
  const offset=woodCheckoutOffset(guest);
  if(checkout){
   const prominent=offset===1||offset===0;
   checkout.hidden=!prominent;
   checkout.classList.toggle('checkout-prominent',prominent);
   if(prominent){
    if(cards.firstElementChild!==checkout)cards.prepend(checkout);
    checkout.classList.toggle('has-today-alert',offset===0);
    const label=checkout.querySelector(':scope > span:not(.wood-icon)');
    if(label){
     let badge=label.querySelector('.today-badge');
     if(!badge){badge=document.createElement('span');badge.className='today-badge';label.append(badge);}
     const badgeText=offset===1?(WOOD_TOMORROW_COPY[lang]||WOOD_TOMORROW_COPY.it):(WOOD_TODAY_COPY[lang]||WOOD_TODAY_COPY.it);
     if(badge.textContent!==badgeText)badge.textContent=badgeText;
    }
   }else checkout.querySelector('.today-badge')?.remove();
  }
  // Approved order, preserving full-width access and departure actions.
  const normalOrder=[0,14,3,1,2,15,7,12,9,16,13,4,5,10,11];
  const order=(offset===0||offset===1)?[10,...normalOrder.filter(n=>n!==10)]:normalOrder;
  if(cards){const sorted=order.map(n=>cards.querySelector('.card[data-section="'+n+'"]')).filter(Boolean);if(sorted.length===cards.children.length&&sorted.some((node,i)=>cards.children[i]!==node))for(const node of sorted)cards.append(node);}
  const signature=document.querySelector('.coastal-signature > #footer');
  if(signature){
   let button=document.getElementById('wood-contact-shortcut');
   if(!button){
    button=document.createElement('button');button.id='wood-contact-shortcut';button.className='wood-contact-shortcut';button.type='button';button.setAttribute('aria-haspopup','dialog');
    button.innerHTML=svg(11)+'<span></span>';button.addEventListener('click',()=>openSection(11));signature.after(button);
   }
   button.querySelector('span').textContent=GUIDE[lang]?.labels?.[11]||'Contatti';
  }
 }
 const previousHeader=renderPersonalHeader;
 renderPersonalHeader=function(lang){previousHeader(lang);syncCompactMenu(lang);};
 const previousOpen=openSection;
 openSection=function(index){
  previousOpen(index);
  if(index!==5||activeSection!==5)return;
  const panel=document.getElementById('area-content');
  if(!panel||panel.querySelector('.rules-checkout-link'))return;
  const button=document.createElement('button');button.type='button';button.className='house-rule-summary rules-checkout-link';
  button.innerHTML='<span class="house-rule-icon" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M10 4H4v16h6M10 12h10m-4-4 4 4-4 4"/></svg></span><span class="house-rule-label"></span>';
  button.querySelector('.house-rule-label').textContent=selected==='ja'?'チェックアウト':'Check-out';
  button.addEventListener('click',()=>{openSection(10);document.getElementById('detail').scrollTop=0;});
  const rows=panel.querySelectorAll(':scope > details');
  if(rows.length)rows[rows.length-1].after(button);else panel.prepend(button);
 };
 syncCompactMenu(document.documentElement.lang||'it');
})();

/* Approved default typeface; font=georgia remains available for comparison. */
document.documentElement.classList.toggle('source-sans-menu',new URLSearchParams(location.search).get('font')!=='georgia');

/* Native language names only; leave option values and language selection unchanged. */
for(const option of document.querySelectorAll('#language option')){option.textContent=option.textContent.replace(/\s+–\s+(?:CS|HU|RO|BG|JA|SL|HR)$/u,'');}
