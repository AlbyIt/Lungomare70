/* Shared offline support for the approved guest guide. No personal data on the server. */
(function(root){
 'use strict';
 function dateValid(s){return /^\d{4}-\d{2}-\d{2}$/.test(s||'')&&!isNaN(Date.parse(s+'T12:00:00Z'))&&new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s;}
 function today(now=new Date()){const p=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);return ['year','month','day'].map(t=>p.find(x=>x.type===t).value).join('-');}
 function expired(hash,now=new Date()){const p=new URLSearchParams(hash.replace(/^#/,''));return dateValid(p.get('partenza'))&&today(now)>p.get('partenza');}
 function scrub(hash){const p=new URLSearchParams(hash.replace(/^#/,''));for(const k of [...p.keys()])if(/^(cancello|cassaforte)/i.test(k))p.delete(k);return p.toString();}
 function valid(hash){const p=new URLSearchParams(hash.replace(/^#/,''));return !!p.get('nome')&&/^[1-4]$/.test(p.get('camera')||'')&&dateValid(p.get('arrivo'))&&dateValid(p.get('partenza'))&&p.get('arrivo')<p.get('partenza');}
 const core={dateValid,today,expired,scrub,valid};root.L70OfflineCore=core;
 if(typeof module!=='undefined')module.exports=core;
})(typeof window!=='undefined'?window:typeof self!=='undefined'?self:{});
