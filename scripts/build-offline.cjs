'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root='prove/offline-20261128';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const files=walk(root).filter(p=>!['sw.js','asset-manifest.js','VERIFICHE.md'].includes(path.basename(p))).map(p=>({path:path.relative(root,p).split(path.sep).join('/'),sha256:sha(fs.readFileSync(p))})).sort((a,b)=>a.path.localeCompare(b.path));
const externalImages=[...new Set(['local-guide-color-icons-20261123.js','stay-events.js'].flatMap(p=>fs.readFileSync(p,'utf8').match(/https?:[^\s"'<>]+/g)||[]).filter(u=>/\.(jpg|jpeg|png|webp)(\?|$)/i.test(u)))];
const version=sha(JSON.stringify(files)+fs.readFileSync(root+'/sw.js')).slice(0,20);
fs.writeFileSync(root+'/asset-manifest.js','/* Generated: atomic, verified offline package. */\nself.L70_ASSETS='+JSON.stringify({version,files,externalImages})+';\n');
console.log('Offline manifest:',files.length,'files; version',version);
