// node render.mjs <dossier three> <sortie> [--at 1,2,3] [--part i/n]
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import{createRequire}from'node:module';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const[lib,out,...r]=process.argv.slice(2),here=import.meta.dirname,arg=k=>r.includes(k)?r[r.indexOf(k)+1]:null;fs.mkdirSync(out,{recursive:true});
const types={'.js':'text/javascript','.html':'text/html','.woff2':'font/woff2','.webp':'image/webp'};
const srv=http.createServer((q,s)=>{const u=q.url.split('?')[0];const f=u==='/logo.webp'?path.join(here,'../../public/marques/forma-titre.webp'):u.startsWith('/node_modules')?path.join(lib,u):path.join(here,u==='/'?'index.html':u);fs.readFile(f,(e,d)=>{s.writeHead(e?404:200,{'content-type':types[path.extname(f)]||'application/octet-stream'});s.end(d)})}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('console',m=>console.log(m.text()));p.on('pageerror',e=>{console.log('ERR',e.message,e.stack);process.exit(1)});
await p.goto(`http://localhost:${srv.address().port}/`);await p.waitForFunction('window.ready',null,{timeout:180000});
const FPS=30;let fr=[];if(arg('--at'))fr=arg('--at').split(',').map(x=>Math.round(x*FPS));else{const[i,n]=(arg('--part')||'0/1').split('/').map(Number);for(let f=i;f<45*FPS;f+=n)fr.push(f)}
const t0=Date.now();for(const f of fr){const fn=path.join(out,`f${String(f).padStart(4,'0')}.jpg`);if(!arg('--at')&&fs.existsSync(fn))continue;const d=await p.evaluate(t=>{renderAt(t);return document.getElementById('out').toDataURL('image/jpeg',.96)},f/FPS);fs.writeFileSync(fn,Buffer.from(d.split(',')[1],'base64'))}
console.log('ok',fr.length,((Date.now()-t0)/fr.length|0)+'ms/image');await b.close();srv.close();
