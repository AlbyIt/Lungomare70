'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const W=require('../prove/meteo-20261128/beach-weather.js');
const html=fs.readFileSync('prove/meteo-20261128/index.html','utf8');
const langs=[...html.matchAll(/<option value="([a-z]+)"/g)].map(x=>x[1]);
assert.deepEqual(Object.keys(W.COPY).sort(),langs.sort());assert.deepEqual(Object.keys(W.SHORT_TEMP).sort(),langs.sort());
for(const lang of langs){assert.deepEqual(Object.keys(W.COPY[lang]).sort(),Object.keys(W.COPY.it).sort());assert.equal(W.COPY[lang].labels.length,4);for(const [k,v] of Object.entries(W.COPY[lang]))assert(Array.isArray(v)?v.every(Boolean):typeof v==='string'&&v.length>0,lang+' '+k);}
assert.equal(W.number(null,'it'),'—');assert.equal(W.number(0,'it',1),'0,0');assert.equal(W.number(NaN,'en'),'—');assert.equal(W.direction(null,'it'),'');assert.equal(W.direction(270,'it'),'O');assert.equal(W.direction(270,'en'),'W');assert.equal(W.direction(90,'de'),'O');assert.equal(W.direction(361,'en'),'N');
const now=Date.parse('2027-03-28T00:30:00Z'),slots=W.slots(now);assert.equal(new Date(slots[0]*1000).toISOString(),'2027-03-28T01:00:00.000Z');assert.equal(slots[1]-slots[0],10800);
assert.equal(W.usable({savedAt:now-6*3600000},now),true);assert.equal(W.usable({savedAt:now-6*3600000-1},now),false);assert.equal(W.usable({savedAt:now+120000},now),false);
const spec=W.SPECS.weather,data={hourly:{time:slots.flatMap(t=>[t,t+3600,t+7200])},hourly_units:{time:'unixtime'}};
for(let i=0;i<spec.fields.length;i++){data.hourly[spec.fields[i]]=data.hourly.time.map(()=>null);data.hourly_units[spec.fields[i]]=spec.units[i];}
assert(W.validData(data,'weather'));const bad=structuredClone(data);bad.hourly.precipitation_probability[0]=200;assert(!W.validData(bad,'weather'));bad.hourly.precipitation_probability[0]=null;bad.hourly.time[0]=1e20;assert(!W.validData(bad,'weather'));assert(!W.validData({...data,hourly_units:{...data.hourly_units,temperature_2m:'°F'}},'weather'));assert(!W.validData({...data,hourly:{...data.hourly,time:[1,2]}},'weather'));
const record={data};assert.equal(W.valueAt(record,'temperature_2m',slots[0]),null);data.hourly.temperature_2m[0]=0;assert.equal(W.valueAt(record,'temperature_2m',slots[0]),0);assert.equal(W.valueAt(record,'temperature_2m',1),null);
const baseline=fs.readFileSync('prove/offline-20261128/index.html','utf8');assert.equal(html.replaceAll('?v=20261128-button1','').replace('<link rel="stylesheet" href="beach-weather.css">\n<script defer src="beach-weather.js"></script>\n',''),baseline);
for(const f of fs.readdirSync('.').filter(x=>/\.(js|css)$/.test(x)))assert(fs.readFileSync(f).equals(fs.readFileSync('prove/meteo-20261128/'+f)),f);
assert(fs.readFileSync('prove/meteo-20261128/offline-boot.js','utf8').includes('l70-meteo-trial:guide:'));
assert(fs.readFileSync('prove/meteo-20261128/sw.js','utf8').includes('l70-meteo-trial-20261128-'));
const manifest=JSON.parse(fs.readFileSync('prove/meteo-20261128/asset-manifest.js','utf8').split('self.L70_ASSETS=')[1].replace(/;\s*$/,''));
for(const item of manifest.files)assert.equal(crypto.createHash('sha256').update(fs.readFileSync('prove/meteo-20261128/'+item.path)).digest('hex'),item.sha256,item.path);
console.log('PASS: 12 languages and all copy fields, null/zero distinction, direction/localization, DST-safe hourly slots, stale/future data, API units, missing timestamps, original HTML/CSS/JS preserved, isolated storage/worker scope, complete manifest integrity.');
