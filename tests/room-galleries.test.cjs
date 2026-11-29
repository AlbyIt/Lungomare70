'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync('prova-ingresso-20261125.js','utf8');
const source=script.slice(script.indexOf('// Shared gallery control for every room;'));
assert(source.startsWith('// Shared gallery control for every room;'));
class Element{
 constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.events={};this.attributes={};this.classList={add(){}};}
 append(...nodes){this.children.push(...nodes);for(const n of nodes)n.parent=this;}
 setAttribute(k,v){this.attributes[k]=v;}
 addEventListener(k,fn){this.events[k]=fn;}
 showModal(){this.open=true;}
 close(){this.open=false;}
 remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);}
}
const langs=[...fs.readFileSync('prova-ingresso-20261125.html','utf8').matchAll(/<option value="([a-z]+)"/g)].map(m=>m[1]);
for(const lang of langs)for(const rooms of [[1],[2],[3],[4],[1,2,3,4],[4,2]]){
 const body=new Element('body'),detail=new Element('dialog'),photos=new Element('div');
 const context={selected:lang,guest:{rooms},ROOM_NAMES:['Stella','Duna','Onda','Perla'],document:{body,createElement:t=>new Element(t),getElementById:id=>id==='detail'?detail:photos},openSection(){photos.children=rooms.map(()=>new Element('figure'));}};
 vm.createContext(context);vm.runInContext(source,context);context.openSection(3);
 assert.equal(photos.children.length,rooms.length);
 rooms.forEach((room,i)=>{
  const figure=photos.children[i];assert.equal(figure.children.length,1);
  const button=figure.children[0];assert.equal(button.className,'room-gallery-button');assert(button.children[0].textContent);
  button.events.click();assert.equal(body.children.length,1);
  const popup=body.children[0];assert(popup.open);assert(popup.children[0].children[0].textContent.endsWith(room+' · '+context.ROOM_NAMES[room-1]));
  assert.equal(popup.children[1].children.length,room===4?2:5);
  if(room===2)assert.deepEqual(popup.children[1].children.map(img=>img.src),Array.from({length:5},(_,i)=>'assets/duna-gallery-0'+(i+1)+'.jpg'));
  if(room===3)assert.deepEqual(popup.children[1].children.map(img=>img.src),Array.from({length:5},(_,i)=>'assets/onda-gallery-0'+(i+1)+'.jpg'));
  if(room===1)assert.deepEqual(popup.children[1].children.map(img=>img.src),Array.from({length:5},(_,i)=>'assets/stella-gallery-0'+(i+1)+'.jpg'));
  if(room===4)assert.deepEqual(popup.children[1].children.map(img=>img.src),['assets/perla-gallery-01.jpg','assets/perla-gallery-06.jpg']);
  popup.children[0].children[1].events.click();assert.equal(body.children.length,0);
 });
 detail.events.close();assert.equal(body.children.length,0);
}
console.log('PASS: gallery launchers and correct titles for all 4 rooms in all 12 languages; approved five-photo Duna gallery; approved five-photo Onda gallery; approved five-photo Stella gallery; approved Perla photos retained; multi-room association and accessible close.');
