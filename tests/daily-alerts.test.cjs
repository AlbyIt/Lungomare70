'use strict';
const {readFileSync}=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const wood=readFileSync('prova-ingresso-20261125.js','utf8');
const cleaning=readFileSync('personal-cleaning-section-fixed-20261123.js','utf8');
function between(source,start,end){return source.slice(source.indexOf(start),source.indexOf(end,source.indexOf(start)));}
const context=vm.createContext({Intl,Date});
vm.runInContext([
 between(wood,'function woodStayDate(','function woodKnownSolo('),
 between(cleaning,'function cleaningValidDate(','function cleaningKnownSolo('),
 between(wood,'function woodGateCompact(','// Physical access actions'),
 between(wood,'const WOOD_TODAY_COPY=','function renderWoodDailyAlerts('),
 'this.alerts=woodDailyAlerts;this.copy=WOOD_TODAY_COPY;this.schedule=cleaningScheduleState;'
].join('\n'),context);
const guest={arrival:'2026-11-28',departure:'2026-12-06',cleaning:'2026-12-02:pulire'};
const check=(g,date,entry,cleaning)=>{const state=context.alerts(g,new Date(date));assert.equal(state.entry,entry,date+' entry');assert.equal(state.cleaning,cleaning,date+' cleaning');};
check(guest,'2026-11-27T22:59:59Z',false,false);
check(guest,'2026-11-27T23:00:00Z',true,false);
check(guest,'2026-11-28T20:00:00Z',true,false);
check(guest,'2026-11-28T20:59:59Z',true,false);
check(guest,'2026-11-28T21:00:00Z',false,false);
check(guest,'2026-12-01T23:00:00Z',false,true);
check(guest,'2026-12-02T08:00:00Z',false,true);
check(guest,'2026-12-02T11:59:59Z',false,true);
check(guest,'2026-12-02T12:00:00Z',false,false);
check(guest,'2026-12-02T22:59:59Z',false,false);
check(guest,'2026-12-02T23:00:00Z',false,false);
check(guest,'2026-12-06T08:00:00Z',false,false);
check(guest,'2026-12-07T08:00:00Z',false,false);
check({...guest,cleaning:'2026-12-02:rifare'},'2026-12-02T08:00:00Z',false,true);
for(const g of [null,{...guest,invalid:true},{...guest,arrival:''},{...guest,arrival:'2026-02-30'},{...guest,departure:guest.arrival}])check(g,'2026-12-02T08:00:00Z',false,false);
for(const cleaning of ['', '2026-12-02:checkout', 'bad:pulire','2026-12-02:unknown'])check({...guest,cleaning},'2026-12-02T08:00:00Z',false,false);
check({...guest,cleaning:'2026-11-28:pulire'},'2026-11-28T08:00:00Z',true,false);
check({...guest,cleaning:'2026-12-06:rifare'},'2026-12-06T08:00:00Z',false,false);
const summer={arrival:'2027-07-01',departure:'2027-07-09',cleaning:'2027-07-05:rifare'};
check(summer,'2027-06-30T22:00:00Z',true,false);
check(summer,'2027-07-01T19:59:59Z',true,false);
check(summer,'2027-07-01T20:00:00Z',false,false);
check(summer,'2027-07-04T22:00:00Z',false,true);
check(summer,'2027-07-05T10:59:59Z',false,true);
check(summer,'2027-07-05T11:00:00Z',false,false);
check(summer,'2027-07-05T22:00:00Z',false,false);
const html=readFileSync('prova-ingresso-20261125.html','utf8');
const languages=[...html.matchAll(/<option value="([a-z]+)"/g)].map(m=>m[1]);
assert.deepEqual(Object.keys(context.copy).sort(),languages.sort());
assert.match(readFileSync('app.js','utf8'),/button.dataset.section=String\(i\)/);
console.log('PASS: daily alerts, Italian midnight and 22:00, summer time, cleaning types, invalid data, all 12 languages.');

const nextGuest={...guest,cleaning:'2026-12-02:rifare,2026-12-04:pulire'};
const before=context.schedule(nextGuest,new Date('2026-12-02T11:59:59Z'));
const after=context.schedule(nextGuest,new Date('2026-12-02T12:00:00Z'));
assert.equal(before.hasToday,true);assert.equal(before.items.length,2);
assert.equal(after.hasToday,false);assert.equal(after.items.length,1);assert.equal(after.items[0][0],'2026-12-04');
assert.equal(context.schedule(guest,new Date('2026-12-02T12:00:00Z')).items.length,0);
console.log('PASS: 13:00 cutoff removes today from the section and preserves the next cleaning.');

for(const [instant,expected] of [
 ['2026-12-05T22:59:59Z',false],['2026-12-05T23:00:00Z',true],
 ['2026-12-06T08:59:59Z',true],['2026-12-06T09:00:00Z',true],
 ['2026-12-06T22:59:59Z',true],['2026-12-06T23:00:00Z',false]
])assert.equal(context.alerts(guest,new Date(instant)).checkout,expected,instant);
assert.equal(context.alerts({...guest,invalid:true},new Date('2026-12-06T08:00:00Z')).checkout,false);
assert.equal(context.alerts({...guest,departure:''},new Date('2026-12-06T08:00:00Z')).checkout,false);
assert.equal(context.alerts(summer,new Date('2027-07-08T22:00:00Z')).checkout,true);
assert.equal(context.alerts(summer,new Date('2027-07-09T22:00:00Z')).checkout,false);
console.log('PASS: checkout reminder for the entire Italian departure date, winter/summer and invalid dates.');
