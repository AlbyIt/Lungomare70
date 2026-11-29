'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=process.argv[2]||'.';
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);}
const production=root==='.';
const candidates=production?[...fs.readdirSync('.').filter(p=>/\.(js|css)$/.test(p)),...walk('assets'),'index.html','prova-ingresso-20261125.html','prova-legno-20261125.html','anteprima-mare-20261123.html']:walk(root);
const files=candidates.filter(p=>!['sw.js','asset-manifest.js','VERIFICHE.md'].includes(path.basename(p))).map(p=>({path:path.relative(root,p).split(path.sep).join('/'),sha256:sha(fs.readFileSync(p))})).sort((a,b)=>a.path.localeCompare(b.path));
const externalImages=[...new Set(['local-guide-color-icons-20261123.js','stay-events.js'].flatMap(p=>fs.readFileSync(p,'utf8').match(/https?:[^\s"'<>]+/g)||[]).filter(u=>/\.(jpg|jpeg|png|webp)(\?|$)/i.test(u)))];
const workerPath=root+'/sw.js',workerSource=fs.readFileSync(workerPath,'utf8').replace(/^\/\/ Package version:.*\n/m,'').replace(/importScripts\('\.\/asset-manifest\.js(?:\?v=[^']*)?'\);/,"importScripts('./asset-manifest.js');");
const version=sha(JSON.stringify(files)+workerSource).slice(0,20);
fs.writeFileSync(workerPath,'// Package version: '+version+'\n'+workerSource.replace("importScripts('./asset-manifest.js');","importScripts('./asset-manifest.js?v="+version+"');"));
fs.writeFileSync(root+'/asset-manifest.js','/* Generated: atomic, verified offline package. */\nself.L70_ASSETS='+JSON.stringify({version,files,externalImages})+';\n');
console.log('Offline manifest:',files.length,'files; version',version);
