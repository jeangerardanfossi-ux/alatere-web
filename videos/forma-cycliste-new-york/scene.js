// Le cycliste de papier : scène 3D déterministe, window.renderAt(t) dessine l'instant t (0 à 45 s).
import * as THREE from 'three';
const MID=16*4*60/112;/* minuit, calé sur la musique */const tt=t=>5+(t-5)*.9; // horaires du parcours
const W=1920,H=1080,DUR=45;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,k)=>a+(b-a)*k;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const back=x=>{x=clamp(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
let seed=7;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const pick=a=>a[Math.floor(R()*a.length)];
const C={cream:'#fbf4e4',navy:'#12284a',orange:'#d2601f',teal:'#1c7a72',green:'#6f9c3b',gold:'#e0a53a',blue:'#2f78a8',pink:'#e8a58f',red:'#c8452f'};

/* ---------- rendu ---------- */
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(W,H,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.autoClear=false;
const scene=new THREE.Scene();scene.fog=new THREE.Fog('#2b2f5e',45,210);
const cam=new THREE.PerspectiveCamera(50,W/H,.1,600);
const hemi=new THREE.HemisphereLight('#e4f0ff','#e9cfa4',1.75);scene.add(hemi);
const sun=new THREE.DirectionalLight('#ffe6bd',2.5);sun.castShadow=true;
sun.shadow.mapSize.set(3072,3072);Object.assign(sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:170});
sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=2.5;scene.add(sun,sun.target);

await Promise.all([document.fonts.load('600 40px Poppins'),document.fonts.load('700 40px Poppins')]);
/* ---------- papier ---------- */
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
function grain(g,w,h,a=14){const d=g.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4){const n=(R()-.5)*a;p[i]+=n;p[i+1]+=n;p[i+2]+=n}g.putImageData(d,0,0);
 g.lineWidth=1;for(let i=0;i<w*h/2600;i++){g.strokeStyle=R()<.5?'rgba(255,255,255,.13)':'rgba(90,60,20,.07)';const x=R()*w,y=R()*h,a2=R()*6.3,l=6+R()*14;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y+R()*6-3,x+Math.cos(a2)*l,y+Math.sin(a2)*l);g.stroke()}}
const tex=(c,rep)=>{const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}return t};
const paperT=tex(mk(512,512,(g,w,h)=>{g.fillStyle='#f4f4f4';g.fillRect(0,0,w,h);grain(g,w,h,20)}),true);
const cache={};
const paper=(col,o={})=>{const k=col+JSON.stringify(o);return cache[k]??=new THREE.MeshLambertMaterial({color:col,map:paperT,flatShading:true,side:THREE.DoubleSide,...o})};
const mesh=(g,m,cast=true)=>{const x=new THREE.Mesh(g,typeof m==='string'?paper(m):m);x.castShadow=cast;x.receiveShadow=true;return x};
const box=(w,h,d,m,x=0,y=0,z=0)=>{const o=mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o};
const grp=(...c)=>{const g=new THREE.Group();c.length&&g.add(...c);return g};

/* ---------- parcours ---------- */
const curve=new THREE.CatmullRomCurve3([[-30,0],[0,0],[25,0],[45,6],[65,9],[85,7],[100,3],[120,-6],[138,-18],[155,-33],[175,-48],[200,-62],[230,-76],[262,-90],[300,-108]].map(p=>V(p[0],0,p[1])),false,'centripetal');
curve.arcLengthDivisions=2000;const LEN=curve.getLength();
function frame(s){const u=clamp((s+30)/LEN,0,.9999),p=curve.getPointAt(u),f=curve.getTangentAt(u);return{p,f,r:V(-f.z,0,f.x),a:-Math.atan2(f.z,f.x)}}
const at=(s,off)=>{const q=frame(s);return q.p.clone().addScaledVector(q.r,off)};
const T0=5,T1=33.8,SP=6.73,S0=6;
function sRide(t){const a=2,b=3,x=clamp(t-T0,0,T1-T0),D=T1-T0;
 if(x<a)return S0+SP*x*x/(2*a);if(x<D-b)return S0+SP*(x-a/2);const y=D-x;return S0+SP*(D-a/2-b/2)-SP*y*y/(2*b)}
const SEND=sRide(T1);
const LAND=72,WY=-8; // le pont finit à s=72, l'eau est à -8 m
const LAT=s=>3.4*(1-ss(LAND-1,LAND+13,s)),rp=s=>at(s,LAT(s));

/* ---------- logo ---------- */
const img=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src='/logo.webp'});
const stacked=(g,x,y,w)=>{const k=w/505;g.save();g.globalCompositeOperation='multiply';const aw=432*k*1.0;g.drawImage(img,0,42,434,110,x+(w-aw)/2,y,aw,110*k);g.drawImage(img,450,0,505,152,x,y+124*k,w,152*k);g.restore();return 276*k};
// journaux : titre, couleur, étiquette d'écran, heure du lancer, côté où il s'ouvre
const SK=[['Automatisation gestion de fichiers',C.blue,'Fichiers',6.9,-1],['Automatisation gestion des emails',C.orange,'Emails',12.75,-1],['Automatisation réseaux sociaux','#c23a6b','Réseaux sociaux',16.0,1],['Automatisation publicité en ligne',C.gold,'Publicité',20.5,-1],["Automatisation de l'apprentissage de langues",C.teal,'Langues',24.9,-1],['Automatisation de votre vie',C.green,'Votre vie',28.5,-1]];
const icon=(g,i,x,y,r,c)=>{g.save();g.translate(x,y);g.scale(r/50,r/50);g.fillStyle=g.strokeStyle=c;g.lineWidth=8;g.lineJoin=g.lineCap='round';const P=(a,f)=>{g.beginPath();a.forEach(p=>g.lineTo(p[0],p[1]));if(f)g.fill();else{g.closePath();g.stroke()}};
 if(i===0){P([[-46,-30],[-12,-30],[-2,-18],[46,-18],[46,34],[-46,34]],1);g.globalCompositeOperation='destination-out';g.fillRect(-46,-8,92,5);g.globalCompositeOperation='source-over'}
 else if(i===1){P([[-46,-30],[46,-30],[46,32],[-46,32]]);g.beginPath();g.moveTo(-44,-28);g.lineTo(0,8);g.lineTo(44,-28);g.stroke()}
 else if(i===2){g.beginPath();g.moveTo(0,38);g.bezierCurveTo(-70,-8,-36,-56,0,-20);g.bezierCurveTo(36,-56,70,-8,0,38);g.fill()}
 else if(i===3){P([[-44,-14],[-18,-14],[24,-38],[24,34],[-18,12],[-44,12]],1);P([[-32,14],[-18,14],[-10,40],[-26,40]],1);g.beginPath();g.arc(26,-2,18,-1,1);g.stroke()}
 else if(i===4){P([[-46,-34],[46,-34],[46,20],[-4,20],[-24,42],[-24,20],[-46,20]]);g.font='700 38px Poppins';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('Hi!',0,6)}
 else{g.beginPath();g.arc(0,0,21,0,7);g.fill();for(let k=0;k<8;k++){g.rotate(Math.PI/4);g.beginPath();g.moveTo(0,-32);g.lineTo(0,-45);g.stroke()}}g.restore()};
const mini0=mk(256,160,g=>{g.fillStyle='#fffaf0';g.fillRect(0,0,256,160);g.fillStyle='#1b2030';g.fillRect(14,14,228,26);g.fillStyle='#b9bccb';for(let y=54;y<150;y+=14){g.fillRect(14,y,100,6);g.fillRect(136,y,106,6)}}),miniM=new THREE.MeshLambertMaterial({map:tex(mini0),emissive:'#fff',emissiveMap:tex(mini0),emissiveIntensity:.45,flatShading:true});
/* ---------- registre des pliages ---------- */
const items=[];
const reg=(s,fn,o={})=>items.push({s,fn,j:(R()-.5)*(o.j??7),lead:o.lead??40,span:o.span??17,...o});
function foldU(it,t){const sr=sRide(t);const lead=lerp(-22,it.lead,ss(2.9,6.6,t)),front=(sr+lead-it.s+it.j)/it.span;
 const rear=it.keep?1:1-clamp((sr-23-it.s+it.j)/15);
 const end=it.keep?1:1-clamp((t-37.25-Math.min(1,Math.abs(it.s-SEND)/60)*-.4-(it.j+4)*.05)/1.3);
 return clamp(Math.min(front,rear,end))}

/* ---------- immeubles accordéon ---------- */
const walls=['#9c4f3a','#b3634a','#7f4638','#c08a66','#8a5b4a','#a8705a','#6b5a63','#c9a184'];
const shut=['#2c7a78','#8b2f2a','#2f4a6e','#3c5a3e','#23324e'];
const LIT=['#ffd98a','#ffe9b8','#ffc266','#fff1cf','#ffb65c'];
function facade(w,h,o={}){const tower=o.kind==='tower',k=tower?20:50,cw=Math.round(w*k),ch=Math.round(h*k),m=k;let em;
 const c=mk(cw,ch,g=>{em=mk(cw,ch,e=>{e.fillStyle='#000';e.fillRect(0,0,cw,ch);
 const wall=o.wall||(tower?pick(['#5f6d92','#74688f','#8d7a86','#56688a','#a08a80','#4d5a80']):pick(walls)),sh=pick(shut);g.fillStyle=wall;g.fillRect(0,0,cw,ch);
 if(o.stone){for(let y=0;y<ch;y+=.7*m){for(let x=-(R()*m);x<cw;){const l=(.9+R())*m;g.fillStyle=`rgba(${R()<.5?'90,80,110':'255,250,235'},${.04+R()*.12})`;g.fillRect(x+2,y+2,l-4,.7*m-4);x+=l}}return}
 if(tower){const st=R()<.4,cx=Math.round(w/1.5),ry=Math.round(h/2.4),p=.3+R()*.35;for(let i=0;i<cx;i++){if(!st){g.fillStyle='rgba(255,255,255,.09)';g.fillRect(i*cw/cx,0,.25*m,ch)}for(let j=0;j<ry;j++){const x=(i+.24)*cw/cx,y=(j+.2)*ch/ry,ww=.6*cw/cx,hh=.62*ch/ry,on=R()<p,q=on?pick(LIT):'#26335c';g.fillStyle=q;g.fillRect(x,y,ww,hh);if(on){e.fillStyle=q;e.fillRect(x,y,ww,hh)}}}grain(g,cw,ch,8);return}
 // briques
 for(let y=0;y<ch;y+=.24*m)for(let x=-(R()*m);x<cw;x+=.62*m)if(R()<.45){g.fillStyle=`rgba(${R()<.5?'40,10,10':'255,215,180'},${.05+R()*.1})`;g.fillRect(x,y,.56*m,.19*m)}
 const gf=3.3*m,cols=Math.max(2,Math.round(w/2.2)),fl=Math.max(1,Math.floor((h-3.6)/2.9));
 g.fillStyle='#e9dcc8';g.fillRect(0,ch-gf-.2*m,cw,.2*m);
 const fire=w>6&&R()<.6,fc=Math.floor(R()*(cols-1));
 for(let f=0;f<fl;f++)for(let cc=0;cc<cols;cc++){const x=(cc+.5)*cw/cols,y=ch-gf-(f+.5)*(ch-gf)/fl,ww=.95*m,hh=1.65*m,on=R()<.62,q=on?pick(LIT):'#26335c';
  g.fillStyle='rgba(30,5,10,.3)';g.fillRect(x-ww/2-3,y-hh/2+3,ww+16,hh+10);g.fillStyle='#e9dcc8';g.fillRect(x-ww/2-9,y-hh/2-16,ww+18,16);g.fillRect(x-ww/2-9,y+hh/2,ww+18,8);
  g.fillStyle=q;g.fillRect(x-ww/2,y-hh/2,ww,hh);if(on){e.fillStyle=q;e.fillRect(x-ww/2,y-hh/2,ww,hh);
   if(R()<.4){for(const z of[g,e]){z.fillStyle=z===g?'#7a4a3a':'#2c1712';if(R()<.5){z.beginPath();z.arc(x-8,y+4,9,0,7);z.fill();z.fillRect(x-19,y+12,24,hh/2-12)}else{z.beginPath();z.moveTo(x-20,y+hh/2);z.lineTo(x,y-14);z.lineTo(x+20,y+hh/2);z.fill()}}}}
  for(const z of[g,e]){z.fillStyle=z===g?'#f3e8d4':'#000';z.fillRect(x-2,y-hh/2,4,hh);z.fillRect(x-ww/2,y-3,ww,5)}}
 if(fire){g.strokeStyle='#1d2036';g.lineWidth=5;const x0=(fc+.15)*cw/cols,x1=(fc+1.85)*cw/cols;for(let f=0;f<fl;f++){const y=ch-gf-(f+.02)*(ch-gf)/fl,y2=y-(ch-gf)/fl;g.strokeRect(x0,y-.62*m,x1-x0,.62*m);for(let q=x0;q<x1;q+=.22*m){g.beginPath();g.moveTo(q,y);g.lineTo(q,y-.62*m);g.lineWidth=2;g.stroke()}g.lineWidth=6;if(f<fl-1){g.beginPath();g.moveTo(f%2?x1-8:x0+8,y);g.lineTo(f%2?x0+30:x1-30,y2);g.stroke()}}}
 const dc=Math.floor(R()*cols),bc=pick([C.teal,C.red,C.navy,'#3c5a3e',C.orange]);for(let cc=0;cc<cols;cc++){const x=(cc+.5)*cw/cols;const d=cc===dc,ww=(d?1.15:1.75)*m,hh=(d?2.4:1.95)*m,y0=d?ch-hh:ch-hh-.4*m;
  g.fillStyle=bc;g.fillRect(x-ww/2-9,y0-9,ww+18,ch-y0+9);if(d){g.fillStyle=sh;g.fillRect(x-ww/2,y0,ww,hh);for(const z of[g,e]){z.fillStyle='#ffd98a';z.fillRect(x-ww/2+10,y0+10,ww-20,hh*.4)}g.fillStyle='#e0a53a';g.beginPath();g.arc(x+ww/2-13,y0+hh*.6,5,0,7);g.fill()}
  else{const q=pick(['#ffdf9a','#ffe9b8','#ffcf85']);for(const z of[g,e]){z.fillStyle=q;z.fillRect(x-ww/2,y0,ww,hh)}for(let b=0;b<4;b++){const cl=pick([C.orange,C.teal,C.red,'#fff',C.green]),bw=ww/6,bh=22+R()*34;for(const z of[g,e]){z.fillStyle=cl;z.fillRect(x-ww/2+8+b*ww/4,y0+hh-bh,bw,bh)}}}}
 grain(g,cw,ch,10)})});c.em=em;return c}
const buildingC=(s,w,d,h,o)=>building(s,-1e-6,w,d,h,{...o,center:1});
function building(s,off,w,d,h,o={}){ // w le long de la rue, façade vers la route
 const q=frame(s),side=Math.sign(off),g=grp();g.position.copy(at(s,o.center?0:off+side*d/2));if(o.center){[w,d]=[d,w]}g.rotation.y=q.a+(side<0?0:Math.PI);
 const n=Math.max(4,Math.round(h/(o.kind==='tower'?3.4:1.45))),ph=h/n,geo=new THREE.BufferGeometry(),N=n*4*6,pos=new Float32Array(N*3),uv=new Float32Array(N*2);let k=0;
 for(let i=0;i<n;i++)for(let f=0;f<4;f++){const v0=i/n,v1=(i+1)/n,um=f%2?d/w:1;for(const[a,b]of[[0,v0],[um,v0],[um,v1],[0,v0],[um,v1],[0,v1]]){uv[k++]=a;uv[k++]=b}}
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 const fc=facade(w,h,o),tx=tex(fc,true),body=mesh(geo,new THREE.MeshLambertMaterial({map:tx,flatShading:true,side:THREE.DoubleSide,emissive:'#fff',emissiveMap:tex(fc.em,true),emissiveIntensity:.95}));body.frustumCulled=false;g.add(body);
 let roof=null;const rh=1;
 if(o.roof!=='none'){roof=grp();const cc=o.kind==='tower'?'#8791b5':pick(['#e9dcc8','#5a3a38','#c9a184']);roof.add(box(w+.6,.35,d+.6,cc,0,.17),box(w+.25,.5,d+.25,cc,0,-.1),box(w+.3,.12,d+.3,'#f4f7ff',0,.4));
  if(o.kind==='tower'){if(R()<.7){roof.add(box(w*.6,3,d*.6,'#6d78a2',0,1.8));if(R()<.6){roof.add(box(.3,7,.3,'#aab4d6',0,6.5));const b=mesh(new THREE.SphereGeometry(.4,6,4),new THREE.MeshBasicMaterial({color:'#ff5a4a',fog:false}),false);b.position.y=10;roof.add(b)}}}
  else if(R()<.5){const x=(R()-.5)*w*.4,tk=mesh(new THREE.CylinderGeometry(1,1,1.7,8),'#8a5b3c'),co=mesh(new THREE.ConeGeometry(1.2,.8,8),'#4a3030');tk.position.set(x,2.5,0);co.position.set(x,3.7,0);roof.add(tk,co);for(const q of[-.6,.6])for(const z of[-.6,.6])roof.add(box(.12,1.4,.12,'#3a2a2a',x+q,1,z))}g.add(roof)}
 let awn=null;if(o.awning){const aw=w*.86,st=tex(mk(256,64,(c)=>{const col=pick([C.orange,C.teal,C.red,C.green,C.blue]);for(let i=0;i<12;i++){c.fillStyle=i%2?'#fff8e8':col;c.fillRect(i*22,0,22,64)}grain(c,256,64)}));
  const pl=new THREE.PlaneGeometry(aw,1.5);pl.translate(0,-.75,0);awn=mesh(pl,new THREE.MeshLambertMaterial({map:st,side:THREE.DoubleSide}));awn.position.set(0,3.05,d/2+.08);g.add(awn)}
 if(o.extra)o.extra(g,w,d,h);
 scene.add(g);let last=-1;
 reg(s,(u,t)=>{g.visible=u>0.001;if(!g.visible||u===last)return;last=u;
  const e=1-Math.pow(1-clamp(u/.82),2.2),wob=u<1?Math.sin(u*19)*.09*(1-u)*ss(.5,.8,u):0,th=lerp(1.54,.075,e)+Math.abs(wob),dy=ph*Math.cos(th),bu=ph*Math.sin(th),sc=lerp(.72,1,ss(0,.35,u));
  const ring=i=>{const x=(w/2)*sc+(i%2?bu*.8:0),z=(d/2)*sc+(i%2?bu*.8:0),y=i*dy;return[[-x,y,z],[x,y,z],[x,y,-z],[-x,y,-z]]};
  let k=0;for(let i=0;i<n;i++){const A=ring(i),B=ring(i+1);for(let f=0;f<4;f++){const a=A[f],b=A[(f+1)%4],c=B[(f+1)%4],e2=B[f];for(const v of[a,b,c,a,c,e2]){pos[k++]=v[0];pos[k++]=v[1];pos[k++]=v[2]}}}
  geo.attributes.position.needsUpdate=true;
  if(roof){roof.position.y=n*dy;roof.scale.set(sc,Math.max(.02,rh*back((u-.45)/.5)),sc)}
  if(awn){const a=back((u-.7)/.3);awn.rotation.x=lerp(0.02,-1.02,a);awn.visible=u>.6}
  g.userData.tick&&g.userData.tick(u,t)},o.reg);
 return g}

/* ---------- objets qui se dressent (pivot au sol) ---------- */
function stand(s,off,obj,o={}){const q=frame(s),g=grp(),h=grp(obj);g.position.copy(at(s,off));g.position.y=o.y||0;g.rotation.y=q.a+(o.ry||0);g.add(h);scene.add(g);
 reg(s,(u,t)=>{g.visible=u>.001;if(!g.visible)return;const e=back(u);const a=(1-e)*1.53*(o.dir??1);o.axis==='x'?h.rotation.x=a:h.rotation.z=a;const f=o.flat?1:lerp(.12,1,ss(.35,1,u));h.scale.set(o.axis==='x'?1:f,1,o.axis==='x'?f:1);o.tick&&o.tick(u,t,obj)},{span:11,lead:34,...o.reg});return g}

const D0=new THREE.Object3D(),PK=[];
/* ---------- sol, route ---------- */
const groundT=tex(mk(1024,1024,(g,w,h)=>{g.fillStyle='#e3e6f0';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${(i+j)%2?'255,255,255':'90,110,170'},.07)`;g.fillRect(i*256,j*256,256,256)}g.fillStyle='rgba(60,80,140,.16)';for(let i=0;i<4;i++){g.fillRect(i*256,0,2,h);g.fillRect(0,i*256,w,2)}grain(g,w,h,10)}),true);
const groundM=new THREE.MeshLambertMaterial({map:groundT}),plate=(x0,x1,m,k=45)=>{const g=new THREE.PlaneGeometry(x1-x0,900);g.rotateX(-Math.PI/2);g.translate((x0+x1)/2,0,0);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<4;i++)u.setXY(i,p.getX(i)/k,-p.getZ(i)/k);const o=mesh(g,m,false);scene.add(o);return o};
const ground=plate(LAND-1,520,groundM);ground.position.y=-.03;const tableG=plate(-420,LAND-1,groundM);
const waterM=new THREE.MeshLambertMaterial({color:'#33549f',map:paperT}),water=plate(-420,LAND-1,waterM,9);water.position.y=WY;
const quay=box(1.2,8,900,new THREE.MeshLambertMaterial({color:'#6d6a86',map:paperT}),LAND-1.2,-4.05,0);scene.add(quay);
const vc=new THREE.MeshLambertMaterial({vertexColors:true,map:paperT,side:THREE.DoubleSide,flatShading:true});
const col3=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
for(let s=-14,i=0;s<SEND+29;s+=3,i++){const A=frame(s),B=frame(s+3),g=grp(),P=[],K=[],U=[];g.position.copy(A.p);g.rotation.y=A.a;g.updateMatrixWorld();const inv=g.matrixWorld.clone().invert();
 const quad=(o0,o1,y,c,k0=0,k1=1)=>{const pt=(k,o)=>{const p=A.p.clone().addScaledVector(A.r,o).lerp(B.p.clone().addScaledVector(B.r,o),k).applyMatrix4(inv);p.y=y;return p};const a=pt(k0,o0),b=pt(k0,o1),d=pt(k1,o1),e=pt(k1,o0);for(const v of[a,b,d,a,d,e]){P.push(v.x,v.y,v.z);U.push(v.x*.25,v.z*.25+i*.37);K.push(...col3(c))}};
 const sh=i%2?0:.0;const br=s<LAND-2,sw=s>147?10.4:6.4,rw=br?6.1:4.4;quad(-rw,rw,.02,i%2?'#76809f':'#6e7897');if(!br){quad(-sw,-4.4,.1,i%2?'#d9dbe8':'#cfd2e2');quad(4.4,sw,.1,i%2?'#d9dbe8':'#cfd2e2')}else for(const x of[-6.1,5.8])quad(x,x+.3,.13,'#e9dcc8');
 if(!br){quad(-4.6,-4.35,.13,'#ffffff');quad(4.35,4.6,.13,'#ffffff')}if(i%2)quad(-.09,.09,.035,'#ffd45e');
 if([31,32,49,50].includes(i))for(let z=-4;z<4.1;z+=1)quad(z,z+.5,.034,'#fff7e2',.05,.95);
 const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));ge.setAttribute('color',new THREE.Float32BufferAttribute(K,3));ge.computeVertexNormals();
 const m=mesh(ge,vc);g.add(m);scene.add(g);reg(s,u=>{g.visible=u>0;const e=1-Math.pow(1-u,2);m.rotation.z=Math.PI*(1-e)*.98;m.position.y=(1-u)*.05},{j:0,span:7,lead:46,keep:true})}

/* ---------- végétation, mobilier ---------- */
function palm(h=6){const g=grp();let y=0,x=0;for(let i=0;i<6;i++){const m=mesh(new THREE.CylinderGeometry(.2-.012*i,.25-.012*i,h/6,6),i%2?'#b98a57':'#a87848');m.position.set(x,y+h/12,0);y+=h/6;x+=.05*i;g.add(m)}
 const lv=[];const top=grp();top.position.set(x,y,0);g.add(top);for(let i=0;i<11;i++){const L=2.5,p=[],n=5,wd=[.1,.42,.5,.4,.22,.02];const pt=[];for(let k=0;k<=n;k++){const f=k/n;pt.push([f*L,.5*Math.sin(f*2.1)-1.25*f*f,wd[k]])}
  for(let k=0;k<n;k++){const a=pt[k],b=pt[k+1];for(const d of[-1,1])p.push(a[0],a[1],0,b[0],b[1],0,b[0],b[1]-b[2]*.6,b[2]*d,a[0],a[1],0,b[0],b[1]-b[2]*.6,b[2]*d,a[0],a[1]-a[2]*.6,a[2]*d)}
  const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(p.length/3*2),2));ge.computeVertexNormals();
  const l=mesh(ge,i%2?'#5f9a4c':'#447f4d'),r=grp(l);r.rotation.y=i/11*6.283;top.add(r);lv.push(l)}
 g.userData.tick=(u,t)=>lv.forEach((l,i)=>{l.rotation.z=lerp(1.45,(i%2)*.3-.05,back((u-.5)/.5))+Math.sin(t*1.7+i)*.035});return g}
function cypress(h=5){const g=grp(box(.2,.6,.2,'#94673c',0,.3));for(let i=0;i<4;i++){const c=mesh(new THREE.ConeGeometry(.95-.17*i,h*.42,7),i%2?'#4c7f52':'#3c6e4b');c.position.y=.5+h*.2+i*h*.2;c.rotation.y=i;g.add(c)}return g}
function xtree(){const g=grp(box(.2,2.2,.2,'#6b4a3a',0,1.1)),tips=[];for(let i=0;i<9;i++){const a=i*2.4,l=1.3+R()*.9,e=.5+R()*.6,m=mesh(new THREE.CylinderGeometry(.02,.07,l,4),'#6b4a3a');m.geometry.translate(0,l/2,0);m.position.y=1.8+i*.1;m.rotation.set(0,a,0);m.rotateZ(e);g.add(m);for(let k=2;k<7;k++){const q=mesh(new THREE.OctahedronGeometry(.065,0),bulb(pick(['#ffe3a0','#ffd06a','#fff4d8','#ffb65c'])),false);const f=l*k/6.2;q.position.set(-Math.sin(e)*f*Math.cos(a),1.8+i*.1+Math.cos(e)*f,Math.sin(e)*f*Math.sin(a));g.add(q);tips.push(q)}}g.userData.tick=(u,t)=>tips.forEach((q,i)=>q.scale.setScalar(.75+.4*Math.sin(t*3+i*1.9)));return g}
function tree(){const g=grp(box(.22,2.3,.22,'#94673c',0,1.15));const cs=['#7fae4a','#94bd5b','#6a9a45'];[[0,3.1,0,1.35],[.7,2.7,.4,.85],[-.65,2.8,-.35,.9]].forEach((q,i)=>{const m=mesh(new THREE.IcosahedronGeometry(q[3],0),cs[i]);m.position.set(q[0],q[1],q[2]);m.rotation.set(i,i*2,0);g.add(m)});return g}
const lamps=[];const glowT=tex(mk(128,128,g=>{const l=g.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,'rgba(255,205,120,1)');l.addColorStop(.4,'rgba(255,180,90,.35)');l.addColorStop(1,'rgba(255,160,70,0)');g.fillStyle=l;g.fillRect(0,0,128,128)}));
const poolM=new THREE.MeshBasicMaterial({map:glowT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.42,fog:false});
const bulb=c=>cache['b'+c]??=new THREE.MeshBasicMaterial({color:c,fog:false});
function lamp(){const g=grp(box(.1,3.7,.1,'#26335c',0,1.85),box(.3,.2,.3,'#26335c',0,.1));const l=mesh(new THREE.CylinderGeometry(.28,.16,.5,6),bulb('#ffe3a0'),false);l.position.y=3.9;const h=mesh(new THREE.ConeGeometry(.36,.25,6),'#26335c');h.position.y=4.28;const p=new THREE.Mesh(new THREE.PlaneGeometry(9,9),poolM);p.rotation.x=-Math.PI/2;p.position.y=.16;p.renderOrder=2;g.add(l,h,p);return g}
const putLamp=(s,off)=>{lamps.push({s,p:at(s,off*.93).setY(3.6)});put(s,off,lamp())};
function taxi(){const g=grp(),y='#ffc21f';g.add(box(4.2,.62,1.7,y,0,.66),box(2.2,.62,1.5,'#26335c',-.15,1.25),box(2.0,.1,1.45,y,-.15,1.6),box(4.22,.12,1.72,'#26335c',0,.62));for(const x of[-1.3,1.3])for(const z of[-.8,.8]){const w=mesh(new THREE.CylinderGeometry(.36,.36,.2,10),'#1c2340');w.rotation.x=Math.PI/2;w.position.set(x,.36,z);g.add(w)}
 for(const z of[-.6,.6]){g.add(new THREE.Mesh(new THREE.BoxGeometry(.06,.2,.32),bulb('#fff3c4')).translateX(2.12).translateY(.75).translateZ(z),new THREE.Mesh(new THREE.BoxGeometry(.06,.18,.32),bulb('#ff4a3a')).translateX(-2.12).translateY(.75).translateZ(z))}
 const t=tex(mk(128,48,c=>{c.fillStyle='#fff6d8';c.fillRect(0,0,128,48);c.fillStyle='#26335c';c.font='700 34px Poppins';c.textAlign='center';c.fillText('TAXI',64,36)}));const b=mesh(new THREE.BoxGeometry(.28,.26,.8),new THREE.MeshBasicMaterial({map:t,fog:false}));b.position.set(-.15,1.8,0);g.add(b);
 const p=new THREE.Mesh(new THREE.PlaneGeometry(6,3.4),poolM);p.rotation.x=-Math.PI/2;p.position.set(4.2,.06,0);g.add(p);return g}
const stripeT=c=>tex(mk(256,64,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff8e8':c;g.fillRect(i*32,0,32,64)}grain(g,256,64)}));
function parasol(c){const g=grp(box(.07,2.3,.07,'#94673c',0,1.15));const k=mesh(new THREE.ConeGeometry(1.35,.55,8,1,true),new THREE.MeshLambertMaterial({map:stripeT(c),flatShading:true,side:THREE.DoubleSide}));k.position.y=2.4;g.add(k);const t=mesh(new THREE.CylinderGeometry(.45,.45,.06,8),'#fff6e2');t.position.y=.78;g.add(t);for(const a of[0,2.1,4.2]){g.add(box(.36,.45,.36,c,Math.cos(a)*.85,.23,Math.sin(a)*.85))}g.userData.tick=u=>{const e=back((u-.55)/.45);k.scale.set(lerp(.12,1,e),lerp(3,1,clamp(e)),lerp(.12,1,e))};return g}
function stall(c){const g=grp();for(const x of[-1.4,1.4])for(const z of[-.8,.8])g.add(box(.08,2.4,.08,'#94673c',x,1.2,z));g.add(box(3,.8,1.4,'#c99b64',0,.4));
 for(let i=0;i<4;i++){const cx=-1.1+i*.74,cc=pick(['#e2574c','#f2a134','#8bb04a','#8e5aa0','#f4d35e']);g.add(box(.66,.12,1.2,'#b07f49',cx,.86));for(let k=0;k<9;k++){const f=mesh(new THREE.IcosahedronGeometry(.13,0),cc);f.position.set(cx-.2+(k%3)*.2,1,-.35+Math.floor(k/3)*.35);g.add(f)}}
 const m=new THREE.MeshLambertMaterial({map:stripeT(c),side:THREE.DoubleSide});const fl=[-1,1].map(d=>{const p=new THREE.PlaneGeometry(3.4,1.25);p.translate(0,-.625,0);const f=mesh(p,m);f.position.y=2.95;g.add(f);return[f,d]});
 g.userData.tick=u=>{const e=back((u-.55)/.45);fl.forEach(([f,d])=>f.rotation.x=-d*lerp(.05,1.12,e))};return g}
const hair=['#5a3a22','#2c2320','#c98d4a','#8a8a8a'],skin=['#f0c39c','#c98d63','#8d5a3b','#f4cfae'];
let party=false;
function person(){const g=grp(),c=pick([C.orange,C.teal,C.gold,C.blue,C.green,C.red]),b=mesh(new THREE.CylinderGeometry(.17,.34,.85,5),c);b.position.y=1.02;const l1=box(.13,.62,.13,C.navy,0,.31,-.11),l2=box(.13,.62,.13,C.navy,0,.31,.11),sk=pick(skin),hd=mesh(new THREE.IcosahedronGeometry(.19,1),sk);hd.position.y=1.63;const ha=mesh(new THREE.SphereGeometry(.215,6,3,0,6.3,0,1.6),pick(hair));ha.position.y=1.66;if(R()<(party?.75:.2)){const pc=mesh(new THREE.ConeGeometry(.15,.42,6),pick([C.gold,'#e8577a',C.teal,'#7f6ad6','#fffaf0']));pc.position.y=2.0;g.add(pc)}else if(R()<.6){const bn=mesh(new THREE.SphereGeometry(.23,7,4,0,6.3,0,1.45),pick([C.red,C.teal,C.navy,C.gold]));bn.position.y=1.67;g.add(bn)}
 const ag=new THREE.BoxGeometry(.09,.6,.09);ag.translate(0,-.28,0);const a1=mesh(ag,c),a2=mesh(ag,c);a1.position.set(0,1.38,-.2);a2.position.set(0,1.38,.2);a1.rotation.x=.25;g.add(b,l1,l2,hd,ha,a1,a2);const ph=R()*6,pp=party,wave=party||R()<.45;
 g.userData.tick=(u,t)=>{a2.rotation.x=wave?-2.6+Math.sin(t*8+ph)*.35:-.25;const joy=pp&&t>MID?1:0;g.position.y=Math.abs(Math.sin(t*(4+joy*3)+ph))*(.05+joy*.3);if(joy)a1.rotation.x=2.6+Math.sin(t*9+ph)*.3;l1.rotation.z=Math.sin(t*4+ph)*.2;l2.rotation.z=-l1.rotation.z};return g}
const put=(s,off,o,x={})=>stand(s,off,o,{tick:(u,t)=>o.userData.tick&&o.userData.tick(u,t),...x});

/* --- Brooklyn Bridge --- */
const KEEP={keep:true,j:0};
const TW=[30,60],TT=21.5;
const stoneT=(()=>{const t=tex(facade(8,8,{stone:1,wall:'#cfae8a'}),true);t.repeat.set(1/8,1/8);return t})(),stoneM=new THREE.MeshLambertMaterial({map:stoneT,flatShading:true,side:THREE.DoubleSide,emissive:'#ff9d5c',emissiveIntensity:.13});
for(const s of TW){const sh=new THREE.Shape();sh.moveTo(-9,WY-1);sh.lineTo(-8.6,TT);sh.lineTo(8.6,TT);sh.lineTo(9,WY-1);sh.closePath();for(const d of[-1,1]){const h=new THREE.Path();h.moveTo(d*1.05,0);h.lineTo(d*1.05,9);h.quadraticCurveTo(d*1.35,12.4,d*3.65,14.8);h.quadraticCurveTo(d*5.95,12.4,d*6.25,9);h.lineTo(d*6.25,0);h.closePath();sh.holes.push(h)}
 const m=mesh(new THREE.ExtrudeGeometry(sh,{depth:3.6,bevelEnabled:false,curveSegments:6}),stoneM);m.rotation.y=Math.PI/2;m.position.x=-1.8;const o=grp(m),mc='#e2c7a2';
 o.add(box(4.6,.6,18.4,mc,0,TT),box(4.2,1,17.6,mc,0,TT+.8),box(4.7,.5,18.6,mc,0,TT+1.5),box(4.2,.45,18,mc,0,16.4));for(const z of[-7.4,0,7.4])o.add(box(4.4,TT,1.1,stoneM,0,TT/2,z));
 // projecteurs au pied des arches
 for(const x of[-2.4,2.4])for(const z of[-7.4,0,7.4]){const sp=new THREE.Mesh(new THREE.PlaneGeometry(5,17),new THREE.MeshBasicMaterial({map:glowT,transparent:true,opacity:.34,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));sp.rotation.y=Math.PI/2;sp.position.set(x,5.5,z);o.add(sp)}
 const pole=box(.12,5,.12,'#e9ecfa',0,TT+4);const fl=mesh(new THREE.PlaneGeometry(3.2,1.8,8,1).translate(1.6,0,0),new THREE.MeshLambertMaterial({side:THREE.DoubleSide,emissive:'#fff',emissiveIntensity:.35,map:null}));const ft=tex(mk(320,180,g=>{for(let k=0;k<13;k++){g.fillStyle=k%2?'#fffaf0':'#c0392f';g.fillRect(0,k*180/13,320,180/13+1)}g.fillStyle='#26407c';g.fillRect(0,0,134,97);g.fillStyle='#fffaf0';for(let a=0;a<6;a++)for(let b=0;b<5;b++){g.beginPath();g.arc(13+a*22,12+b*18,4,0,7);g.fill()}}));fl.material.map=ft;fl.material.emissiveMap=ft;fl.position.set(0,TT+5.6,0);fl.rotation.y=.7;o.add(pole,fl);
 stand(s,0,o,{flat:true,dir:-1,reg:{lead:44,span:15,...KEEP},tick:(u,t)=>{const p=fl.geometry.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setZ(k,Math.sin(x*2.2-t*6)*.16*x)}p.needsUpdate=true}})}
{// câbles porteurs, suspentes et haubans en éventail
 const cabM=paper('#e6d9d0',{emissive:'#b79a8c',emissiveIntensity:.35}),seg=(g,a,b,w)=>{const d=b.clone().sub(a),m=new THREE.Mesh(new THREE.BoxGeometry(w,1,w),cabM);m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());m.scale.y=d.length();g.add(m)};
 const Y=x=>x<TW[0]?lerp(1.2,TT,Math.pow(clamp((x+14)/(TW[0]+14)),1.7)):x>TW[1]?lerp(TT,.6,1-Math.pow(1-clamp((x-TW[1])/13),1.5)):2.4+(TT-2.4)*Math.pow((x-45)/15,2);
 for(const off of[-6.5,6.5]){const mid=Math.abs(off)<1;for(let x=-14;x<LAND;x+=2){const g=grp();scene.add(g);const x1=Math.min(x+2,LAND+1),a=at(x,off).setY(Y(x)),b=at(x1,off).setY(Y(x1));seg(g,a,b,.17);if(Y(x)>1.6&&!TW.includes(x))seg(g,at(x,off).setY(.1),a,.055);
   if(!mid){const bl=new THREE.Mesh(new THREE.OctahedronGeometry(.15,0),bulb('#fff1cf'));bl.position.copy(a).y+=.22;g.add(bl)}
   reg(x,u=>{g.visible=u>.02;g.scale.y=Math.max(.01,back(u))},{lead:34,span:10,...KEEP})}
  if(!mid)for(const T of TW)for(const d of[-1,1])for(let k=1;k<7;k++){const g=grp();scene.add(g);seg(g,at(T,off).setY(TT-.4),at(T+d*k*2.1,off).setY(.15),.05);reg(T,u=>{g.visible=u>.5;g.scale.y=Math.max(.01,back((u-.5)/.5))},{lead:42,span:16,...KEEP})}}}
for(let s=-12;s<LAND-1;s+=3)for(const o of[-6.3,6.3]){const g=grp(box(3.05,1.3,.22,'#8a6f66',0,-.45),box(3.05,.08,.1,'#e6d9d0',0,1.05),box(3.05,.05,.06,'#e6d9d0',0,.62));for(const x of[-1.5,-.5,.5])g.add(box(.07,1.1,.07,'#e6d9d0',x,.55));put(s+1.5,o,g,{reg:KEEP})}
for(const s of[1,15,23,35,67]){putLamp(s,5.7);putLamp(s+3,-5.7)}
// East River : vagues de papier, reflets, bateaux
{const mt=['#5f86d6','#4a70c4','#7fa0e2'];for(const side of[-1,1])[11,15,20,26,34,44,56,72,92].forEach((off,r)=>{const L=5.5+r*.7,h=.7+r*.07,shp=new THREE.Shape();shp.moveTo(0,0);for(let i=0;i<4;i++){shp.quadraticCurveTo(i*L/4+L/16,h,i*L/4+L/6,h);shp.quadraticCurveTo(i*L/4+L/5,h*.3,(i+1)*L/4,h*.3)}shp.lineTo(L,0);const sg=new THREE.ShapeGeometry(shp,2),n=Math.ceil((LAND+30)/L);const m=new THREE.InstancedMesh(sg,paper(mt[r%3]),n);m.frustumCulled=false;scene.add(m);
 items.push({s:0,j:0,lead:0,span:1,raw:true,fn:(u,t)=>{m.visible=t>4.6&&t<21;if(!m.visible)return;const e=back((t-4.6)/1.2);for(let i=0;i<n;i++){D0.position.set(-32+i*L+Math.sin(t*1.1+r*1.7)*.9,WY+Math.sin(t*1.5+r)*.16,side*off);D0.scale.set(i*L-32+L<LAND-2?1:.001,Math.max(.01,e),1);D0.updateMatrix();m.setMatrixAt(i,D0.matrix)}m.instanceMatrix.needsUpdate=true}})});
 const n=260,gl=new THREE.InstancedMesh(new THREE.PlaneGeometry(2.4,.16).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:'#ffd99a',transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),n),gp=[...Array(n)].map(()=>[-40+R()*106,(R()<.5?-1:1)*(10+Math.pow(R(),1.5)*150),R()*6]);gl.frustumCulled=false;scene.add(gl);items.push({s:0,j:0,lead:0,span:1,raw:true,fn:(u,t)=>{gl.visible=t>5&&t<21;gp.forEach((p,i)=>{D0.position.set(p[0],WY+.06,p[1]);D0.scale.set(.4+.8*Math.abs(Math.sin(t*1.3+p[2])),1,1);D0.updateMatrix();gl.setMatrixAt(i,D0.matrix)});gl.instanceMatrix.needsUpdate=true}})}
function origBoat(c,L=3){const P={a:[-L*.62,L*.36,0],b:[L*.62,L*.36,0],k1:[-L*.32,0,0],k2:[L*.32,0,0],l:[0,L*.2,-L*.24],r:[0,L*.2,L*.24],t:[0,L*.52,0],ml:[0,0,0]};const f=[['a','k1','r'],['k1','k2','r'],['k2','b','r'],['a','k1','l'],['k1','k2','l'],['k2','b','l']],p=[],p2=[];f.forEach(q=>q.forEach(n=>p.push(...P[n])));[[[-L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,L*.17]],[[L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,L*.17]],[[-L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,-L*.17]],[[L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,-L*.17]]].forEach(q=>q.forEach(v=>p2.push(...v)));
 const mkG=a=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(a.flatMap((v,i)=>i%3===0?[a[i]*.3,a[i+1]*.3]:[]),2));g.computeVertexNormals();return g};return grp(mesh(mkG(p),c),mesh(mkG(p2),'#fffaf0'))}
function sail(c){const g=origBoat('#fffaf0',5);g.children[1].visible=false;g.add(box(.1,7.5,.1,'#94673c',0,4.2));const tri=(p,m)=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1,0,0,1,0,.5,1],2));ge.computeVertexNormals();g.add(mesh(ge,m))};tri([-.12,1.5,0,-2.5,1.5,.5,-.12,7.7,0,-.12,1.5,0,-2.5,1.5,.5,-1.2,4.4,.55],c);tri([.12,1.7,0,2.4,1.5,.3,.12,7,0,.12,1.7,0,2.4,1.5,.3,1.3,3.9,.4],'#fffaf0');return g}

function ferry(){const g=grp(box(13,1.6,4.6,'#e0701f',0,.9),box(11,1.3,4.2,'#e8842f',0,2.3),box(9,1.1,3.8,'#e0701f',0,3.5),box(1.6,1.2,1.6,'#26335c',0,4.7));for(const z of[-2.14,2.14])for(let x=-5;x<=5;x+=1)g.add(new THREE.Mesh(new THREE.BoxGeometry(.55,.5,.06),bulb('#ffe3a0')).translateX(x).translateY(2.4).translateZ(z));return g}
[[24,19,1,C.orange],[34,33,1,C.teal],[44,20,1,C.red],[70,60,0,C.gold],[36,62,2],[67,24,1,C.gold],[20,-20,0,C.teal],[38,-28,1,C.orange],[52,-19,1,C.gold],[33,-48,2],[60,-36,0,C.red]].forEach((b,i)=>{const o=b[2]===2?ferry():b[2]?origBoat(b[3],3.8):sail(b[3]);stand(b[0],b[1],o,{ry:(i%3-1)*.4,axis:'x',dir:-1,y:WY,reg:{lead:50},tick:(u,t)=>{o.rotation.x=Math.sin(t*1.4+i)*.07;o.rotation.z=Math.sin(t*1.1+i*2)*.05;o.position.y=.1+Math.sin(t*1.5+i)*.16}})});
{// Statue de la Liberté
 const o=grp(),v='#6fc0a8',ml=(g,c,x,y,z=0,ry=0)=>{const m=mesh(g,new THREE.MeshLambertMaterial({color:c,map:paperT,flatShading:true,side:THREE.DoubleSide,emissive:c,emissiveIntensity:.55,fog:false}));m.position.set(x,y,z);m.rotation.y=ry;o.add(m);return m},cy=(a,b,h,n)=>new THREE.CylinderGeometry(a,b,h,n);
 ml(cy(12,13,1.6,9),'#5d7a5c',0,.6);ml(cy(7,8,2.2,4),'#d9c6a4',0,2.4,0,.785);ml(cy(7,8,2.2,4),'#c9b592',0,2.4);ml(cy(3,4.2,8,4),'#e2d0ae',0,7.4,0,.785);ml(cy(3.6,3.6,.7,4),'#f0e2c4',0,11.6,0,.785);
 {const g=cy(1.5,2.7,9.5,16),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=Math.round(a/(Math.PI/8))%2?.82:1.08;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}g.computeVertexNormals();ml(g,v,0,16.6)}
 ml(cy(1.0,1.6,1.6,7),v,0,22);ml(new THREE.IcosahedronGeometry(.95,1),'#84d0b8',0,23.7);ml(cy(1.15,1.0,.4,12),v,0,24.4);for(let i=0;i<7;i++){const a=(i-3)*.42,m=ml(new THREE.ConeGeometry(.17,1.7,4),'#8fdcc2',0,24.8+Math.cos(a)*1.3,Math.sin(a)*1.5);m.rotation.set(a,0,0)}
 const ar=ml(cy(.45,.62,5,6),v,0,24,-2.1);ar.rotation.x=-.32;ml(cy(.7,.35,.8,8),'#e0a53a',0,26.8,-3);const fl=mesh(new THREE.OctahedronGeometry(.95,0),bulb('#ffd45e'),false);fl.scale.y=1.6;fl.position.set(0,28.2,-3);o.add(fl);const tb=ml(new THREE.BoxGeometry(.5,3,1.9),'#84d0b8',-1.3,19.6,1.6);tb.rotation.x=.25;
 const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));h.scale.setScalar(11);h.position.set(0,28.2,-3);o.add(h);
 stand(59,47,o,{axis:'x',dir:-1,flat:true,ry:-Math.PI/2+.25,y:WY,tick:(u,t)=>{fl.rotation.y=t*2;h.scale.setScalar(11+Math.sin(t*9))},reg:{lead:75,span:18,j:0}})}

/* --- gratte-ciel célèbres : étages télescopiques --- */
function stack(x,z,ry,tiers,o={}){const g=grp();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);let y=0;const L=tiers.map(q=>{const p=grp();p.position.y=y;y+=q.h;g.add(p);if(q.make)p.add(q.make());else{const c=facade(Math.max(q.w,4),Math.max(4,q.h),{kind:'tower',wall:q.c||o.c}),em=tex(c.em,true),m=mesh(new THREE.BoxGeometry(q.w,q.h,q.d).translate(0,q.h/2,0),new THREE.MeshLambertMaterial({map:tex(c,true),emissive:'#fff',emissiveMap:em,emissiveIntensity:1,flatShading:true,fog:false}));p.add(m,box(q.w+.5,.4,q.d+.5,new THREE.MeshLambertMaterial({color:'#d8cbb4',fog:false,emissive:'#d8cbb4',emissiveIntensity:.25}),0,q.h,0));if(q.lit)p.add(new THREE.Mesh(new THREE.BoxGeometry(q.w+.12,q.h*.96,q.d+.12).translate(0,q.h/2,0),new THREE.MeshBasicMaterial({color:q.lit,transparent:true,opacity:.42,fog:false,blending:THREE.AdditiveBlending,depthWrite:false})))}return p});
 items.push({s:0,j:0,lead:0,span:1,raw:true,fn:(u,t)=>{const k=ss(4.2,6.8,t)*(1-ss(37.3,38.2,t));g.visible=k>0;L.forEach((p,i)=>{const e=back(clamp(k*(L.length+1)*.9-i*.8));p.visible=e>.02;p.scale.y=Math.max(.01,e)});let yy=0;L.forEach((p,i)=>{p.position.y=yy;yy+=tiers[i].h*p.scale.y})}});return g}
const lum=(c,g,e=.75)=>mesh(g,new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:e,flatShading:true,fog:false}),false),haloS=(c,k,y)=>{const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:c,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));h.scale.setScalar(k);h.position.y=y;return h};
const ESB=V(207,0,-9);
stack(ESB.x,ESB.z,-.05,[{w:30,h:9,d:22},{w:23,h:8,d:17},{w:17,h:27,d:13},{w:14,h:5,d:11},{w:11.5,h:4,d:9.5,lit:'#ffcf6a'},{w:8.5,h:3.5,d:7.5,lit:'#ffe9b8'},{h:7,make:()=>grp(lum('#ffe1a0',new THREE.CylinderGeometry(1.7,2.6,5.6,8).translate(0,2.8,0)),lum('#fff6e2',new THREE.CylinderGeometry(1.1,1.7,1.4,8).translate(0,6.3,0)),...[0,1,2,3].map(k=>{const m=lum('#ffcf6a',new THREE.BoxGeometry(.5,5,1.6).translate(2.3,2.5,0));m.rotation.y=k*Math.PI/2;return m}))},{h:9,make:()=>grp(lum('#ffffff',new THREE.CylinderGeometry(.12,.55,9,6).translate(0,4.5,0)),haloS('#ffd9a0',22,-3),haloS('#ff6a5a',4,9))}],{c:'#c2ab8c'});
// Chrysler
stack(150,-88,.3,[{w:17,h:10,d:17},{w:12.5,h:26,d:12.5},{w:10,h:7,d:10},...[0,1,2,3,4].map(k=>({h:2.2,make:()=>grp(lum(k%2?'#cfe0f7':'#f2f6ff',new THREE.CylinderGeometry((4.6-k)*1.05,(5.4-k)*1.2,2.2,4).rotateY(Math.PI/4).translate(0,1.1,0),.55),...[0,1,2,3].map(a=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.8,1.5,3),bulb('#ffe9b8'));m.position.set(Math.cos(a*Math.PI/2)*(4.3-k*.85),1.1,Math.sin(a*Math.PI/2)*(4.3-k*.85));return m}))})),{h:9,make:()=>lum('#ffffff',new THREE.ConeGeometry(.7,9,4).translate(0,4.5,0))}],{c:'#a7adc4'});
// San Remo : les deux tours jumelles de Central Park
for(const d of[-1,1])stack(176+d*9,58+d*7,.6,[{w:15,h:15,d:12,c:'#b99f86'},{w:7.5,h:13,d:7.5,c:'#b99f86',lit:'#ffcf8a'},{h:4,make:()=>grp(lum('#f3dcb2',new THREE.CylinderGeometry(1.9,2.4,3,8).translate(0,1.5,0)),lum('#8fd0b8',new THREE.ConeGeometry(2.1,2.4,8).translate(0,4.2,0)))}]);
/* --- 5e Avenue --- */
{// Flatiron
 const h=25,c=facade(18,h,{kind:'tower',wall:'#c9a987'}),mt=new THREE.MeshLambertMaterial({map:tex(c,true),emissive:'#fff',emissiveMap:tex(c.em,true),emissiveIntensity:1,flatShading:true,side:THREE.DoubleSide}),P=[[-13,0],[9,-7],[9,7]],pt=[],u=[];[[0,1],[1,2],[2,0]].forEach(([a,b])=>{for(const[q,y]of[[a,0],[b,0],[b,1],[a,0],[b,1],[a,1]]){pt.push(P[q][0],y*h,P[q][1]);u.push(q===a?0:1,y)}});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pt,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();
 const slab=(y,k,t)=>{const s2=new THREE.Shape();P.forEach((p,i)=>s2[i?'lineTo':'moveTo'](p[0]*k,-p[1]*k));const e=new THREE.ExtrudeGeometry(s2,{depth:t,bevelEnabled:false});e.rotateX(-Math.PI/2);const m=mesh(e,'#ecdcc0');m.position.y=y;return m};
 stand(92,-19,grp(mesh(g,mt),slab(h,1.07,.9),slab(5,1.03,.4),slab(h-4,1.03,.35)),{flat:true,dir:-1,reg:{lead:80,span:18,j:0}})}
for(let s=79;s<104;s+=11)for(const side of[-1,1]){if(side>0&&s<88)continue;building(s+6,side*(side<0?34:23),11,10,24+R()*14,{kind:'tower',reg:{lead:84,span:20}})}
for(let s=90;s<106;){const w=6.8+R()*1.6;building(s+w/2,7.2,w-.12,7,12+R()*4,{awning:R()<.7});s+=w}
[[80,-7.6],[84,7.4],[88,-7],[97,5.7],[101,-5.8],[104,5.8],[93,-5.7],[78,8.2]].forEach(p=>put(p[0],p[1],person(),{ry:R()*6}));
[[101,3.45],[106,-3.45]].forEach(p=>put(p[0],p[1],taxi(),{ry:p[1]<0?Math.PI:0}));
for(const s of[85,94,103]){putLamp(s,5.6);putLamp(s+4.5,-5.6)}
[[78,-11],[82,12],[87,-9.5]].forEach(p=>put(p[0],p[1],xtree()));
for(const[s,o]of[[99,-3.4],[SEND-20,3.2]]){const g=grp();for(let i=0;i<5;i++){const c=mesh(new THREE.CylinderGeometry(.27,.29,.45,8),i%2?'#fff6ea':C.orange);c.position.y=.22+i*.45;g.add(c)}const pf=[];for(let i=0;i<8;i++){const m=mesh(new THREE.IcosahedronGeometry(.42,0),new THREE.MeshLambertMaterial({color:'#e9ecfa',flatShading:true,emissive:'#8f97c8',emissiveIntensity:.35}),false);g.add(m);pf.push(m)}g.userData.tick=(u,t)=>pf.forEach((m,i)=>{const f=(t*.3+i/8)%1;m.visible=u>.9;m.position.set(Math.sin(f*5+i)*.3+f*.8,2.4+f*4,Math.cos(i+f*3)*.25);m.scale.setScalar(Math.sin(f*Math.PI)*(.6+f*1.2)+.01);m.rotation.set(f*3,i,0)});put(s,o,g)}

/* --- Central Park --- */
function pine(h=5,lit=0){const g=grp(box(.3,.8,.3,'#5b4034',0,.4)),b=[];for(let i=0;i<4;i++){const r=h*.34*(1-i*.21),y=.7+h*(.18+i*.2),c=mesh(new THREE.ConeGeometry(r,h*.36,8),i%2?'#3f7d5c':'#336b50'),sn=mesh(new THREE.ConeGeometry(r*.62,h*.2,8),'#eef2ff');c.position.y=y;sn.position.y=y+h*.085;c.rotation.y=sn.rotation.y=i;g.add(c,sn);if(lit)for(let k=0;k<11;k++){const a=k/11*6.283+i,m=new THREE.Mesh(new THREE.OctahedronGeometry(.2,0),bulb(pick(['#ffd45e','#ff7a6a','#7fe0ff','#fff1cf','#ff9df0'])));m.position.set(Math.cos(a)*r*.95,y-h*.16,Math.sin(a)*r*.95);g.add(m);b.push(m)}}if(lit){const st=new THREE.Mesh(new THREE.OctahedronGeometry(.75,0),bulb('#fff1a8'));st.scale.y=1.5;st.position.y=.7+h*1.02;g.add(st,haloS('#ffe08a',7,.7+h*1.02))}g.userData.tick=(u,t)=>b.forEach((m,i)=>m.scale.setScalar(.7+.5*Math.abs(Math.sin(t*2.5+i*1.7))));return g}
function bareTree(){const g=grp(mesh(new THREE.CylinderGeometry(.16,.3,2.6,6).translate(0,1.3,0),'#6b4a4a'));for(let i=0;i<8;i++){const l=1.6+R()*1.4,m=mesh(new THREE.CylinderGeometry(.02,.09,l,4).translate(0,l/2,0),i%2?'#7a5656':'#6b4a4a');m.position.y=1.9+i*.13;m.rotation.y=i*2.4;m.rotateZ(.45+R()*.6);const sn=mesh(new THREE.BoxGeometry(.12,l*.8,.1).translate(.07,l*.5,0),'#eef2ff');m.add(sn);g.add(m)}return g}
const RK=[129,25];{const o=grp(),ov=(rx,rz,y,h,c)=>{const m=mesh(new THREE.CylinderGeometry(1,1,h,28).scale(rx,1,rz),c);m.position.y=y;o.add(m);return m};ov(16.2,13.2,.12,.24,'#d9dcec');ov(15,12,.2,.26,new THREE.MeshLambertMaterial({color:'#a9d8f2',map:paperT,emissive:'#6fb4e6',emissiveIntensity:.45}));
 for(let i=0;i<30;i++){const a=i/30*6.283,p=box(.14,1.0,.14,'#8a3a3a',Math.cos(a)*15.6,.6,Math.sin(a)*12.6);o.add(p);const m=new THREE.Mesh(new THREE.OctahedronGeometry(.17,0),bulb('#ffe3a0'));m.position.set(Math.cos(a)*15.6,1.25,Math.sin(a)*12.6);o.add(m);const a2=(i+.5)/30*6.283,rl=box(.09,.12,3.1,'#c0504a',Math.cos(a2)*15.55,.95,Math.sin(a2)*12.55);rl.lookAt(o.localToWorld(V(Math.cos(a2)*15.55-Math.sin(a2)*15.6,.95,Math.sin(a2)*12.55+Math.cos(a2)*12.6)));o.add(rl)}
 const sk=[...Array(17)].map((_,i)=>{const p=person();o.add(p);return{p,r:.3+(i%5)*.145,w:(.42+R()*.25),a:R()*6.3}});
 stand(RK[0],RK[1],o,{flat:true,axis:'x',dir:-1,reg:{lead:46,span:16,j:0},tick:(u,t)=>sk.forEach(k=>{const a=k.a+t*k.w;k.p.userData.tick(u,t*.35+k.a);k.p.position.set(Math.cos(a)*15*k.r,.34,Math.sin(a)*12*k.r);k.p.rotation.set(0,-a-Math.PI/2,.16,'YXZ')})})}
put(137,41,pine(13,1),{reg:{lead:52}});
[[108,9.5,0],[112,13,1],[110,20,1],[115,31,0],[113,40,1],[121,41,1],[128,43,0],[146,12,1],[149,19,1],[151,27,0],[147,35,1],[144,44,0],[152,40,1],[107,30,1],
 [107,-9,1],[111,-12,0],[115,-9.5,1],[119,-13,1],[123,-9.2,0],[127,-12.5,1],[131,-9.5,1],[135,-13,0],[139,-9.4,1],[143,-12,1],[147,-9.6,0],[109,-19,1],[117,-20,0],[125,-21,1],[133,-20,1],[141,-21,1],[149,-18,1],[113,-28,1],[129,-30,1],[145,-29,1]].forEach(p=>put(p[0],p[1],p[2]?pine(4+R()*3.2):bareTree()));
for(let s=112;s<150;s+=13)building(s+5,-52,11,10,22+R()*16,{kind:'tower',reg:{lead:62}});
for(let s=108;s<152;s+=8){putLamp(s,5.7);putLamp(s+4,-5.8)}
const bench=()=>grp(box(1.7,.08,.5,'#8a5b3c',0,.5),box(1.7,.4,.07,'#8a5b3c',0,.85,.24),box(.08,.5,.45,'#26335c',-.7,.25),box(.08,.5,.45,'#26335c',.7,.25),box(1.6,.07,.42,'#f4f7ff',0,.57));
[113,121,139,147].forEach(s=>put(s,6.05,bench()));[112,124,136].forEach(s=>put(s,-6.2,bench(),{ry:Math.PI}));
{// calèche
 const g=grp(box(1.9,.7,1.2,'#8b2f3a',-.4,1.0),box(.7,.8,1.2,'#a53a46',-1.2,1.5),box(.5,.12,1.1,'#26335c',.75,1.35),box(2.2,.06,.06,'#e0a53a',1.7,.95,.45),box(2.2,.06,.06,'#e0a53a',1.7,.95,-.45));for(const x of[-1.1,.4])for(const z of[-.7,.7]){const w=mesh(new THREE.TorusGeometry(.46,.06,4,12),'#e9dcc8');w.position.set(x,.5,z);g.add(w)}
 const hc='#f2ede4',legs=[];g.add(box(1.7,.72,.6,hc,2.9,1.35));const nk=box(.38,1,.36,hc,3.75,1.9);nk.rotation.z=-.5;const hd=box(.72,.32,.3,hc,4.2,2.35);hd.rotation.z=-.35;const mn=box(.14,1,.12,'#b9a48c',3.55,2.05);mn.rotation.z=-.5;const tl=box(.12,.9,.14,'#b9a48c',2,1.25);tl.rotation.z=-.25;g.add(nk,hd,mn,tl);for(const x of[2.3,3.5])for(const z of[-.2,.2]){const l=mesh(new THREE.BoxGeometry(.17,1,.17).translate(0,-.5,0),hc);l.position.set(x,1.02,z);g.add(l);legs.push(l)}const p=person();p.position.set(.5,1.0,0);g.add(p);
 g.userData.tick=(u,t)=>legs.forEach((l,i)=>l.rotation.z=Math.sin(t*5+i*1.6)*.35);put(140,2.9,g)}
[[111,6.6],[118,7],[126,6.8],[134,6.7],[143,6.8],[119,-7],[133,-7.2],[146,-6.8]].forEach(p=>put(p[0],p[1],person(),{ry:R()*6}));
const SEA0=106,SEA1=150;
/* --- Times Square --- */
const HOME=SEND+10,TWR=SEND+37;let homeSign;const scr=[];
const SCR=SK.map((k,i)=>g=>{g.fillStyle=k[1];g.fillRect(0,0,512,512);g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.moveTo(0,0);g.lineTo(512,0);g.lineTo(0,512);g.fill();const m=mk(512,512,q=>icon(q,i,256,205,135,i===3?C.navy:'#fff'));g.drawImage(m,0,0);g.fillStyle=i===3?C.navy:'#fff';lab(g,k[2])});SCR.push(g=>{for(let i=0;i<8;i++)for(let j=0;j<8;j++){g.fillStyle=pick(['#d23d6a','#e8a92f','#1c8a80','#5b4fc0','#e0601c','#2f78a8']);g.fillRect(i*64,j*64,64,64);g.fillStyle=pick(['#ffe9b8','#d23d6a','#5b4fc0','#1c8a80']);g.beginPath();g.moveTo(i*64,j*64);g.lineTo(i*64+64,j*64+64*(i%2));g.lineTo(i*64,j*64+64);g.fill()}});
const lab=(g,t)=>{g.font='700 58px Poppins';g.textAlign='center';g.fillText(t,256,440,480)};
const scrT=SCR.map(f=>tex(mk(512,512,g=>f(g))));const scrM=scrT.map(t=>new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,fog:false}));
let sc0=0;const boards=(g,w,d,h)=>{const L=[];let y=4.1;while(y<h-3.2){const hh=Math.min(3.4+R()*2.4,h-y-.4),ww=w*(.72+R()*.2);const p=new THREE.PlaneGeometry(ww,hh);p.translate(0,hh/2,0);const m=mesh(p,scrM[sc0++%7],false);m.position.set(0,y,d/2+.3);const fr=box(ww+.3,hh+.3,.12,'#1c2340',0,hh/2,-.1);m.add(fr);g.add(m);L.push(m);
   const e=mesh(new THREE.PlaneGeometry(Math.min(d*.8,hh*1.2),hh),scrM[sc0++%7],false);e.rotation.y=-Math.PI/2;e.position.set(-w/2-.3,y+hh/2,0);const e2=e.clone();e2.rotation.y=Math.PI/2;e2.position.x=w/2+.3;if(R()<.7)g.add(e,e2),L.push(e,e2);y+=hh+.7}
 g.userData.tick=u=>L.forEach((m,i)=>{m.visible=u>.76;const e=back((u-.78)/.22);m.scale.y=Math.max(.01,e)})};
const TS={lead:58,span:18};
for(const side of[-1,1])for(let s=152;s<SEND+56;){let w=8.5+R()*2.5;if(side<0){if(s<HOME-6.5&&s+w>HOME-8)w=HOME-6.5-s;if(Math.abs(s-(HOME-6.5))<.01){s+=13;continue}}const ts=s>SEND-34;building(s+w/2,side*10.6,w-.15,8,(ts?13:12)+R()*5,{awning:R()<.6,extra:ts?boards:null,reg:TS});s+=w}
for(let s=154;s<SEND+66;s+=13)for(const side of[-1,1])if(side<0||s>175)building(s+4,side*28,12,11,28+R()*20,{kind:'tower',reg:TS});
for(let s=153;s<SEND+30;s+=11){putLamp(s,-5.5);putLamp(s+5,5.5)}
[[157,3.45],[166,-3.45],[SEND+17,3.45],[SEND+23,-3.45],[SEND+24.5,3.45]].forEach(p=>put(p[0],p[1],taxi(),{ry:p[1]<0?Math.PI:0}));
party=true;for(let s=SEND-26;s<SEND+27;s+=1.55)for(const side of[-1,1]){put(s+R()*.6,side*(6.7+R()*.7),person(),{ry:side>0?1.2+R()*.7:-1.2-R()*.7});if(R()<.55)put(s+R(),side*(8.2+R()*.8),person(),{ry:side>0?1.2+R()*.7:-1.2-R()*.7})}party=false;
// la tour, la boule et le compte à rebours
const cd=mk(1024,1024,()=>{}),cdT=tex(cd);let cdLast='';let ball,board27;const TH=21;
function drawCD(t){const n=Math.ceil(MID-t),k=t>=MID?'2027':n>10?'x':String(n);if(k===cdLast)return;cdLast=k;const g=cd.getContext('2d');g.fillStyle=k==='2027'?'#d23d6a':'#16205a';g.fillRect(0,0,1024,1024);if(k==='2027'||k==='x'){g.save();g.translate(512,512);for(let i=0;i<24;i++){g.rotate(Math.PI/12);g.fillStyle=i%2?'rgba(255,209,94,.30)':'rgba(255,255,255,.07)';g.beginPath();g.moveTo(0,0);g.lineTo(900,-60);g.lineTo(900,60);g.fill()}g.restore()}
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe9b8';if(k==='x'){g.font='700 150px Poppins';g.fillText('New York',512,420);g.font='600 86px Poppins';g.fillText('31.12.2026',512,600)}else{g.font=`700 ${k==='2027'?390:k.length>1?620:820}px Poppins`;g.fillText(k,512,k==='2027'?550:560)}cdT.needsUpdate=true}
buildingC(TWR,11,9,TH,{kind:'tower',wall:'#5a5f94',roof:'none',reg:{lead:82,span:20,j:0}});
{const g=grp(),q=frame(TWR);g.position.copy(at(TWR,0));g.rotation.y=q.a;scene.add(g);const face=x=>-5.6-x;
 const m=mesh(new THREE.PlaneGeometry(8.6,8.6),new THREE.MeshBasicMaterial({map:cdT,fog:false}),false);m.rotation.y=-Math.PI/2;m.position.set(face(.1),14.6,0);const fr=box(.2,9.1,9.1,'#ffd06a',face(-.05),14.6);
 const low=mesh(new THREE.PlaneGeometry(8.6,4.6),scrM[6],false);low.rotation.y=-Math.PI/2;low.position.set(face(.1),7.2,0);
 const pole=box(.28,10,.28,'#e9ecfa',-1,TH+5);const bg=new THREE.IcosahedronGeometry(1.55,1),cc=[],bc=['#fff1cf','#ffd45e','#7fe0ff','#ff8fb0','#b9a4ff','#ffffff'];const nb=bg;for(let i=0;i<nb.attributes.position.count/3;i++){const c=col3(pick(bc));cc.push(...c,...c,...c)}nb.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));ball=mesh(nb,new THREE.MeshBasicMaterial({vertexColors:true,fog:false}),false);
 const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowT,color:'#ffe9c8',blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));halo.scale.setScalar(9);ball.add(halo);
 const bt=tex(mk(1024,400,(c)=>{c.clearRect(0,0,1024,400);c.font='700 400px Poppins';c.textAlign='center';c.lineJoin='round';c.strokeStyle='#d2601f';c.lineWidth=36;c.strokeText('2027',512,342);c.fillStyle='#fff3cf';c.fillText('2027',512,342)}));board27=mesh(new THREE.PlaneGeometry(11.5,4.5).translate(0,2.25,0),new THREE.MeshBasicMaterial({map:bt,transparent:true,alphaTest:.4,side:THREE.DoubleSide,fog:false}),false);board27.rotation.order='YXZ';board27.rotation.y=-Math.PI/2;board27.position.set(-5.6,TH+.1,0);
 g.add(m,fr,low,pole,ball,board27);reg(TWR,(u,t)=>{g.visible=u>.82;if(!g.visible)return;const e=Math.max(.01,back((u-.82)/.18));for(const x of[m,fr,low])x.scale.y=e;pole.scale.y=e;pole.position.y=TH+5*e;drawCD(t);ball.position.set(-1,TH+lerp(9.6,1.6,clamp((t-(MID-9))/9))*e,0);ball.rotation.y=t*1.2;const p=t>MID?1.25+Math.sin(t*12)*.12:1;ball.scale.setScalar(p);board27.visible=t>MID-.05;board27.rotation.x=lerp(1.5,0,back((t-MID)/.5));},{lead:82,span:20,j:0})}

building(HOME,-10.6,12.6,8,17,{wall:'#8a5b4a',awning:true,reg:{j:0,...TS},extra:(g,w,d)=>{const t=tex(mk(1500,1000,(c,cw,ch)=>{c.fillStyle='#fffdf6';c.fillRect(0,0,cw,ch);const tr=(q,...p)=>{c.fillStyle=q;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);c.lineTo(p[4],p[5]);c.fill()};tr(C.orange,0,0,430,0,0,300);tr(C.gold,430,0,640,0,200,160);tr(C.teal,cw,ch,cw-430,ch,cw,ch-300);tr(C.green,cw-430,ch,cw-640,ch,cw-200,ch-160);
  c.globalCompositeOperation='multiply';c.drawImage(img,90,330,1320,1320*152/955);c.globalCompositeOperation='source-over';c.fillStyle=C.navy;c.font='600 88px Poppins';c.textAlign='center';c.fillText('Bonne année 2027',cw/2,700)}));
 const p=new THREE.PlaneGeometry(12,8);p.translate(0,4,0);homeSign=mesh(p,new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide,color:'#f4ecdf',fog:false}),false);homeSign.add(box(12.4,8.4,.15,'#ffd06a',0,4,-.12));homeSign.position.set(0,5,d/2+.4);g.add(homeSign);g.userData.tick=u=>{homeSign.visible=u>.72;homeSign.rotation.x=lerp(1.5,.0,back((u-.75)/.25))}}});

/* ---------- cycliste ---------- */
function makeRider(){const root=grp(),lean=grp(),bike=grp(),man=grp();root.add(lean);lean.add(bike,man);
 const limb=(r0,r1,m)=>{const g=new THREE.CylinderGeometry(r1,r0,1,5);g.translate(0,.5,0);return mesh(g,m)};
 const up=V(0,1,0),set=(m,a,b)=>{const d=b.clone().sub(a),l=d.length();m.position.copy(a);m.quaternion.setFromUnitVectors(up,d.divideScalar(l));m.scale.set(1,l,1)};
 const tube=(a,b,r,c)=>{const m=limb(r,r,c);set(m,V(...a),V(...b));bike.add(m);return m};
 const wheel=x=>{const g=grp(),n=20,rg=(r1,r0,c,z)=>{const s=new THREE.Shape();for(let i=0;i<=n;i++){const a=i/n*6.2832;s[i?'lineTo':'moveTo'](Math.cos(a)*r1,Math.sin(a)*r1)}const h=new THREE.Path();for(let i=0;i<=n;i++){const a=-i/n*6.2832;h[i?'lineTo':'moveTo'](Math.cos(a)*r0,Math.sin(a)*r0)}s.holes.push(h);const e=new THREE.ExtrudeGeometry(s,{depth:z,bevelEnabled:false});e.translate(0,0,-z/2);return mesh(e,c)};g.add(rg(.37,.315,C.navy,.055),rg(.318,.285,'#fff6e2',.045));for(let i=0;i<5;i++){const b=box(.6,.016,.016,'#fff6e2');b.rotation.z=i/5*Math.PI;g.add(b)}const hub=box(.08,.08,.11,C.gold);g.add(hub);g.position.set(x,.37,0);bike.add(g);return g};
 const w1=wheel(-.52),w2=wheel(.62),oc=C.orange;
 tube([-.52,.37,.05],[-.04,.32,.05],.022,oc);tube([-.52,.37,-.05],[-.04,.32,-.05],.022,oc);tube([-.52,.37,0],[-.2,.8,0],.024,oc);tube([-.04,.32,0],[-.22,.92,0],.034,oc);tube([-.04,.32,0],[.42,.78,0],.04,oc);tube([-.15,.66,0],[.4,.86,0],.032,oc);tube([.38,1.02,0],[.5,.62,0],.034,oc);
 for(const z of[-.05,.05])tube([.5,.64,z],[.62,.37,z],.02,oc);tube([.38,1.05,-.3],[.38,1.05,.3],.02,C.navy);for(const z of[-.27,.27])tube([.38,1.05,z],[.24,1.04,z*1.08],.028,'#7a4a28');
 bike.add(box(.3,.07,.2,'#7a4a28',-.23,.95));for(const[x,a]of[[-.52,0],[.62,0]]){const f=mesh(new THREE.CylinderGeometry(.42,.42,.1,14,1,true,-1.2,2.4),oc);f.rotation.x=Math.PI/2;f.position.set(x,.38,0);f.rotation.order='ZXY';f.rotation.set(Math.PI/2,0,x<0?.5+Math.PI/2:Math.PI/2);bike.add(f)}
 // panier et livres
 bike.add(box(.3,.03,.4,'#c99b64',.68,.82),box(.02,.24,.4,'#c99b64',.53,.93),box(.02,.24,.4,'#b98a57',.83,.93),box(.3,.24,.02,'#b98a57',.68,.93,.2),box(.3,.24,.02,'#b98a57',.68,.93,-.2));
 for(let i=0;i<7;i++){const m=mesh(new THREE.CylinderGeometry(.045,.045,.42,7),miniM);m.position.set(.6+(i%3)*.08,1.04+(i%2)*.04,-.14+i*.047);m.rotation.set((i-3)*.05,i,.12*(i%3-1));bike.add(m)}
 tube([-.56,.38,.1],[-.56,.72,.0],.01,C.navy);bike.add(box(.02,.09,.12,C.red,-.72,.72));bike.add(box(.4,.025,.14,C.navy,-.55,.8));
 const crank=grp();crank.position.set(-.04,.32,0);bike.add(crank);const ring=mesh(new THREE.CylinderGeometry(.09,.09,.02,10),C.gold);ring.rotation.x=Math.PI/2;ring.position.z=.07;crank.add(ring);const c1=box(.17,.025,.02,C.navy,.085,0,.1),c2=box(.17,.025,.02,C.navy,-.085,0,-.1);crank.add(c1,c2,box(.1,.025,.1,C.navy,.17,0,.16),box(.1,.025,.1,C.navy,-.17,0,-.16));
 // buste plié : dos plat portant le logo
 const torso=grp();torso.position.set(-.24,.98,0);torso.rotation.z=-.17;man.add(torso);
 const Hh=.72,b0=.21,b1=.345,d0=.12,d1=.13;const PT=[[-d0,0,-b0],[-d0,0,b0],[d0,0,b0],[d0,0,-b0],[-d1,Hh*.86,-b1],[-d1,Hh*.86,b1],[d1,Hh*.82,b1*.92],[d1,Hh*.82,-b1*.92],[-d1*.5,Hh,-.13],[-d1*.5,Hh,.13],[d1*.6,Hh,.13],[d1*.6,Hh,-.13],[d1*1.55,Hh*.5,0]];
 const sideF=[[1,2,6,5],[3,0,4,7],[4,5,9,8],[5,6,10,9],[6,7,11,10],[7,4,8,11],[8,9,10,11],[0,1,2,3],[2,3,12],[3,7,12],[7,6,12],[6,2,12]];const bf=(F,uvf)=>{const p=[],u=[];F.forEach(f=>{const tr=f.length===4?[0,1,2,0,2,3]:[0,1,2];tr.forEach(i=>{const v=PT[f[i]];p.push(...v);u.push(...uvf(v))})});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();return g};
 torso.add(mesh(bf(sideF,v=>[v[2],v[1]]),'#fffaf0'));
 const bt=tex(mk(1024,1024,(g)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,1024,1024);g.fillStyle='rgba(18,40,74,.05)';g.beginPath();g.moveTo(512,0);g.lineTo(512,1024);g.lineTo(0,1024);g.lineTo(0,0);g.fill();g.fillStyle=C.orange;g.fillRect(0,930,1024,30);g.fillStyle=C.teal;g.fillRect(0,960,1024,30);stacked(g,130,235,764);grain(g,1024,1024,5)}));
 torso.add(mesh(bf([[0,1,5,4]],v=>[.5+v[2]/(2*b1),v[1]/(Hh*.86)]),new THREE.MeshLambertMaterial({map:bt,side:THREE.DoubleSide,emissive:'#fff',emissiveMap:bt,emissiveIntensity:.42})));
 {const sc=mesh(new THREE.CylinderGeometry(.14,.17,.13,7),C.red);sc.position.set(-.03,1.75,0);man.add(sc);const hl=new THREE.Mesh(new THREE.BoxGeometry(.05,.1,.12),bulb('#fff3c4'));hl.position.set(.58,1.02,.0);hl.position.x=.88;bike.add(hl);const rl=new THREE.Mesh(new THREE.BoxGeometry(.03,.09,.12),bulb('#ff4a3a'));rl.position.set(-.74,.72,0);bike.add(rl);const bm=new THREE.Mesh(new THREE.PlaneGeometry(5.5,2.6),poolM);bm.rotation.x=-Math.PI/2;bm.position.set(3.4,.03,0);root.add(bm);root.userData0=bm}
 // tête
 const head=grp();head.position.set(-.02,1.94,0);man.add(head);const nk=box(.12,.16,.13,'#f0c39c',-.03,-.19);const hd=mesh(new THREE.IcosahedronGeometry(.18,1),'#f0c39c');hd.scale.set(1,1.12,.92);const ha=mesh(new THREE.IcosahedronGeometry(.185,1),'#5a3a22');ha.position.set(-.035,.0,0);ha.scale.set(.95,1.05,.98);
 const he=mesh(new THREE.SphereGeometry(.245,8,4,0,6.2832,0,1.5),C.teal);he.scale.set(1.18,.92,.95);he.position.set(-.01,.07,0);for(const z of[-.09,0,.09]){const r=box(.36,.03,.035,C.gold,-.02,.285-Math.abs(z)*.35,z);head.add(r)}
 head.add(nk,hd,ha,he,box(.05,.06,.05,'#e5ad85',.19,-.01),...[-1,1].flatMap(d=>{const m=box(.014,.02,.06,'#a8432e',.166,-.082,d*.036);m.rotation.x=-d*.55;return[box(.02,.05,.034,C.navy,.168,.035,d*.066),box(.014,.03,.045,'#f29c80',.15,-.045,d*.1),m]}));
 const L=[-1,1].map(d=>({d,ua:limb(.078,.066,C.orange),fa:limb(.052,.04,'#f0c39c'),hn:mesh(new THREE.IcosahedronGeometry(.062,0),'#f0c39c'),th:limb(.105,.075,C.navy),sh:limb(.072,.048,C.navy),ft:box(.25,.08,.1,C.gold)}));L.forEach(l=>man.add(l.ua,l.fa,l.hn,l.th,l.sh,l.ft));
 const joint=(a,b,l1,l2,bend)=>{const d=b.clone().sub(a),D=Math.min(d.length(),l1+l2-.002),n=d.normalize(),x=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-x*x));const p=bend.clone().addScaledVector(n,-bend.dot(n)).normalize();return a.clone().addScaledVector(n,x).addScaledVector(p,h)};
 const beam=root.userData0;root.userData={beam,lean,man,bike,pose(dist,t,stop,wave=0,tw=[0,0]){w1.rotation.z=w2.rotation.z=-dist/.37;const a=-dist/1.25;crank.rotation.z=a;
  const bob=Math.sin(a*2)*.012*(1-stop);torso.position.y=.98+bob;torso.rotation.x=Math.sin(a)*.035*(1-stop);head.rotation.x=-Math.sin(a)*.03;head.position.y=1.94+bob;head.rotation.y=Math.sin(t*.9)*.35*(1-stop)+stop*.5;
  L.forEach(l=>{const d=l.d,sh=V(-.1,1.56+bob,d*.31),ha=V(.27,1.08,d*.285);const wv=d<0?wave:0;const th=d<0?tw[0]:tw[1];if(th>0){const f=ss(-.15,.1,tw[2]);ha.lerp(V(lerp(-.12,.5,f),lerp(1.85,1.5,f),d*lerp(.55,.78,f)),th)}ha.lerp(V(.0,2.18+Math.sin(t*9)*.03,d*.62+Math.sin(t*9)*.12),wv);const el=joint(sh,ha,.33,.32,V(-.2,-1+wv,d*.9));set(l.ua,sh,el);set(l.fa,el,ha);l.hn.position.copy(ha);
   const pa=a+(d>0?0:Math.PI),pd=V(-.04+Math.cos(pa)*.17,.32+Math.sin(pa)*.17+.09,d*.16);const hp=V(-.22,1.0+bob,d*.12),ft=pd.clone();if(d>0){ft.lerp(V(-.02,.07,.42),stop)}const kn=joint(hp,ft,.47,.47,V(1,.25,d*.12));set(l.th,hp,kn);set(l.sh,kn,ft);l.ft.position.set(ft.x+.05,ft.y-.03,ft.z);l.ft.rotation.z=Math.sin(pa)*-.15*(1-stop)})}};
 return root}
const rider=makeRider();scene.add(rider);

/* ---------- cocardes à collecter ---------- */
const PW=1.92,PH=1.26,newsG=(i)=>{const k=SK[i];return mk(1536,1008,g=>{const W=1536,H=1008;g.fillStyle='#fffaf0';g.fillRect(0,0,W,H);g.fillStyle='#1b2030';g.font='700 54px Poppins';g.textAlign='center';g.fillText("LE JOURNAL DE L'AN 2027",W/2,78);g.fillRect(50,104,W-100,5);g.fillRect(50,115,W-100,2);g.font='600 25px Poppins';g.fillStyle='#4a5168';g.textAlign='left';g.fillText('New York, 31 décembre 2026',54,152);g.textAlign='right';g.fillText('Édition spéciale IA',W-54,152);g.fillRect(50,168,W-100,2);
 // titre sur deux ou trois lignes, « Automatisation » en couleur
 const rest=k[0].slice(15).split(' ');g.textAlign='left';let sz=132;const wrap=z=>{g.font=`700 ${z}px Poppins`;const L=[];let l='';for(const w of rest){const n=l?l+' '+w:w;if(g.measureText(n).width>W-110&&l){L.push(l);l=w}else l=n}L.push(l);return L};let L=wrap(sz);while((L.length>2||Math.max(...L.map(l=>g.measureText(l).width))>W-110)&&sz>70)L=wrap(sz-=4);
 g.fillStyle=k[1]===C.gold?'#b97a10':k[1];g.font='700 150px Poppins';g.fillText('Automatisation',46,318,W-96);g.fillStyle='#141a2c';g.font=`700 ${sz}px Poppins`;L.forEach((l,j)=>g.fillText(l,50,318+sz*1.08*(j+1)));
 const y=318+sz*1.08*L.length+44,h=H-y-44;g.fillStyle=k[1];g.fillRect(50,y,460,h);g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.moveTo(50,y);g.lineTo(510,y);g.lineTo(50,y+h);g.fill();const m=mk(460,Math.ceil(h),q=>icon(q,i,230,h/2,Math.min(150,h*.38),'#fffaf0'));g.drawImage(m,50,y);
 g.fillStyle='#b9bccb';for(const x of[550,880,1210])for(let q=y+4,n=0;q<H-52;q+=24,n++)g.fillRect(x,q,(n%6===5?150:276),9);grain(g,W,H,8)})};
const news=SK.map((k,i)=>{const t=tex(newsG(i)),bk=tex(mk(256,336,g=>{g.fillStyle='#f3ecdd';g.fillRect(0,0,256,336);g.fillStyle='#c3c4cf';for(const x of[16,136])for(let y=20;y<310;y+=14)g.fillRect(x,y,(y%5?104:60),6)})),g=grp(),ps=[-1,1].map(d=>{const ge=new THREE.PlaneGeometry(PW/2,PH,8,1);ge.translate(d*PW/4,0,0);const u=ge.attributes.uv;for(let q=0;q<u.count;q++)u.setX(q,(d>0?.5:0)+u.getX(q)/2);const p=grp(new THREE.Mesh(ge,new THREE.MeshBasicMaterial({map:t,fog:false,color:d>0?'#f1ece2':'#fffdf8'})),new THREE.Mesh(ge.clone(),new THREE.MeshBasicMaterial({map:bk,fog:false,side:THREE.BackSide,color:'#cfcbd8'})));p.children[0].castShadow=false;g.add(p);return p});scene.add(g);return{g,ps,t:k[3],side:k[4]}});
const Q0=new THREE.Quaternion(),Q1=new THREE.Quaternion(),EU=new THREE.Euler();
function handPos(s,d,o=0){const q=frame(s);return rp(s).addScaledVector(q.r,d*.5+o*d).addScaledVector(q.f,.35).setY(1.45)}
const HOLD=2.4;
function tickNews(t){news.forEach((n,i)=>{const e=t-n.t;n.g.visible=e>0&&e<HOLD+.75;if(!n.g.visible)return;const sf=Math.tan(cam.fov*Math.PI/360)/Math.tan(25*Math.PI/180),dist=2.6/sf;
  const hov=V(n.side*1.27,-.2+Math.sin(e*2.1)*.02,-dist).applyMatrix4(cam.matrixWorld),h=handPos(sRide(n.t),n.side),k=1-Math.pow(1-clamp(e/.62),3),out=ss(HOLD,HOLD+.75,e);const q=frame(sRide(t)+9);const land=q.p.clone().addScaledVector(q.r,n.side*5.6).setY(.35);
  const p=h.lerp(hov,k);p.y+=Math.sin(k*Math.PI)*.35;p.lerp(land,out*out);p.y+=Math.sin(out*Math.PI)*1.1;n.g.position.copy(p);
  Q0.setFromEuler(EU.set((1-k)*5-out*5,(1-k)*-3*n.side+out*4,(1-k)*2.4*n.side+Math.sin(e*1.6)*.022-n.side*.025));Q1.copy(cam.quaternion).multiply(Q0);n.g.quaternion.copy(Q1);
  const op=back((e-.22)/.55)*(1-ss(HOLD-.1,HOLD+.3,e)),a=(1-op)*1.5+.1+Math.sin(e*2.6)*.025;n.ps[0].rotation.y=a;n.ps[1].rotation.y=-a;n.g.scale.setScalar(.8*lerp(.32,1,k)*lerp(1,.45,out))})}
// petits journaux distribués aux passants, tout au long du trajet
const thr=[];for(let t=6.9,i=0;t<33;t+=.95+(i%3)*.17,i++){if(SK.some(k=>Math.abs(t-k[3])<.5))continue;const d=i%2?1:-1,m=mesh(new THREE.BoxGeometry(.46,.07,.3),miniM);scene.add(m);const s0=sRide(t),a=handPos(s0,d),off=d*(s0>144?7:5.5+R()*.5),b=at(s0+5.5+R()*3,off).setY(.17);thr.push({t,d,m,a,b,r:R()*3})}
function tickThrow(t){for(const c of thr){const e=(t-c.t)/.95;c.m.visible=e>0&&t<37.6&&e<9;if(!c.m.visible)continue;const k=clamp(e);c.m.position.lerpVectors(c.a,c.b,k);c.m.position.y+=Math.sin(k*Math.PI)*1.5;c.m.rotation.set(0,c.r+k*9,(1-k)*2.5*Math.sin(k*7))}}
const throwing=t=>{let v=[0,0];for(const c of[...thr,...SK.map(k=>({t:k[3],d:k[4]}))]){const e=t-c.t;if(e>-.45&&e<.4){const w=e<0?ss(-.45,-.12,e):1-ss(.05,.4,e);v[c.d>0?1:0]=Math.max(v[c.d>0?1:0],w*(e<0?1-.001:1));v[2]=e}}return v};

/* ---------- ciel, montagnes, nuages, mouettes ---------- */
scene.background=tex(mk(16,512,g=>{const l=g.createLinearGradient(0,0,0,512);l.addColorStop(0,'#0c1238');l.addColorStop(.35,'#1c2560');l.addColorStop(.55,'#4a3f86');l.addColorStop(.64,'#7a5590');l.addColorStop(1,'#2b2f5e');g.fillStyle=l;g.fillRect(0,0,16,512)}));
const far=grp();scene.add(far);
const layers=[[215,72,'#3f3f86',.32],[196,52,'#333a78',.42],[178,34,'#262f66',.5]].map(([rad,hh,c,p],li)=>{const cw=4096,ch=512,px=ch/hh,t=tex(mk(cw,ch,g=>{for(let x=0;x<cw;){const bw=46+R()*70,bh=ch*(.28+R()*.42)*(1),y=ch-bh;g.fillStyle=c;g.fillRect(x,y,bw,bh);const st=R();if(st<.3){g.fillRect(x+bw*.2,y-26,bw*.6,26);g.fillRect(x+bw*.36,y-46,bw*.28,22)}else if(st<.42){g.beginPath();g.moveTo(x+bw*.1,y);g.lineTo(x+bw/2,y-70);g.lineTo(x+bw*.9,y);g.fill();g.fillRect(x+bw/2-2,y-110,4,50)}g.fillStyle='rgba(255,255,255,.05)';g.fillRect(x,y,bw/2,bh);for(let a=x+6;a<x+bw-8;a+=11)for(let b=y+8;b<ch;b+=14)if(R()<p*.75){g.fillStyle=pick(LIT);g.globalAlpha=.5+R()*.5;g.fillRect(a,b,5,7);g.globalAlpha=1}x+=bw+(R()<.25?R()*30:0)}
  if(li===0)for(const x of[900,2900]){g.fillStyle='#5560b0';g.beginPath();g.moveTo(x-40,512);g.lineTo(x-34,150);g.lineTo(x-20,90);g.lineTo(x+20,90);g.lineTo(x+34,150);g.lineTo(x+40,512);g.fill();g.fillStyle='#8c9be0';g.beginPath();g.moveTo(x-34,512);g.lineTo(x,90);g.lineTo(x+34,512);g.fill();g.fillStyle='#fff';g.fillRect(x-2,20,4,72)}}));t.wrapS=THREE.RepeatWrapping;t.repeat.x=1;
 const m=new THREE.Mesh(new THREE.CylinderGeometry(rad,rad,hh,64,1,true).translate(0,hh/2,0),new THREE.MeshBasicMaterial({map:t,alphaTest:.5,side:THREE.BackSide,fog:false}));m.rotation.y=li*1.3;far.add(m);return m});
const sunD=new THREE.Mesh(new THREE.CircleGeometry(13,18),new THREE.MeshBasicMaterial({color:'#fff3d2',fog:false}));sunD.position.set(190,118,-60);far.add(sunD);
{const n=420,g=new THREE.InstancedMesh(new THREE.CircleGeometry(.55,4),new THREE.MeshBasicMaterial({color:'#dfe6ff',fog:false}),n),d=new THREE.Object3D();for(let i=0;i<n;i++){const a=R()*6.283,e=.25+R()*1.2,r=260;d.position.set(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r);d.lookAt(0,0,0);d.scale.setScalar(.4+R()*1.1);d.updateMatrix();g.setMatrixAt(i,d.matrix)}g.frustumCulled=false;far.add(g)}
// neige, confettis de minuit, feux d'artifice
const D=new THREE.Object3D(),inst=(n,ge,o={})=>{const m=new THREE.InstancedMesh(ge,new THREE.MeshBasicMaterial({side:THREE.DoubleSide,fog:false,...o}),n);m.frustumCulled=false;scene.add(m);return m};
const NS=520,snow=inst(NS,new THREE.CircleGeometry(.035,6),{color:'#eef2ff'}),sP=[...Array(NS)].map(()=>[R()*34,R()*14,R()*34,R()*6]);
const NC=1500,conf=inst(NC,new THREE.PlaneGeometry(.17,.12)),cP=[...Array(NC)].map((_,i)=>{conf.setColorAt(i,new THREE.Color(pick([C.orange,C.gold,'#e8577a','#7fe0d2','#fff6e2','#8f7bf0',C.green,'#5fb4ff'])));return[R()*46-8,R()*30,R()*30-15,R()*6,1.6+R()*1.6]});
const FW=[];{const add=(t,ds,off,y,r,c)=>{const n=96,m=inst(n,new THREE.PlaneGeometry(.34,2.1).translate(0,-.6,0));for(let i=0;i<n;i++)m.setColorAt(i,new THREE.Color(i%3?c:'#fff3cf'));const dir=[...Array(n)].map((_,i)=>{const y=1-2*(i+.5)/n,a=i*2.39996,q=Math.sqrt(1-y*y);return V(Math.cos(a)*q,y,Math.sin(a)*q).multiplyScalar(i%2?1:.62)});FW.push({t,m,dir,r,p:ds.s!==undefined?at(ds.s,off).setY(y):null})};
 const cs=['#ff7a9c','#ffd45e','#7fe0ff','#9dff9d','#c9a4ff','#ff9a4a'];[[10.7,66,92,34,14],[11.6,48,100,42,16],[22.8,150,95,52,15],[23.8,132,100,56,17]].forEach((q,i)=>add(q[0],{s:q[1]},q[2],q[3],q[4],cs[i]));
 [[.05,70,-22,46,16],[.25,74,24,48,17],[.7,80,-6,62,19],[1.1,64,-30,56,15],[1.35,68,32,58,16],[1.8,84,10,54,20],[2.2,72,-18,64,18],[2.6,76,26,46,17],[3.0,82,-4,66,20],[3.4,70,-28,48,16]].forEach((q,i)=>add(MID+q[0],{s:SEND+q[1]},q[2],q[3],q[4],cs[i%6]))}
function tickSky(t){const c=cam.position;for(let i=0;i<NS;i++){const q=sP[i],w=(v,o,n)=>((v-o)%n+n)%n+o;D.position.set(w(q[0]+Math.sin(t*.8+q[3])*.7+t*.3,c.x-17,34),w(q[1]-t*1.15,c.y-6,14),w(q[2]+Math.cos(t*.7+q[3])*.7,c.z-17,34));D.lookAt(c);D.scale.setScalar(D.position.distanceTo(c)<1.6?.001:1);D.updateMatrix();snow.setMatrixAt(i,D.matrix)}snow.instanceMatrix.needsUpdate=true;snow.visible=t>4.6;
 conf.visible=t>MID;if(conf.visible){const f=frame(SEND),e=t-MID;for(let i=0;i<NC;i++){const q=cP[i],y=26+q[1]*.7-(e+1.2)*q[4]*4.2;D.position.copy(f.p).addScaledVector(f.f,q[0]+Math.sin(e*2+q[3])*.6).addScaledVector(f.r,q[2]+Math.cos(e*1.7+q[3])*.7);D.position.y=((y%26)+26)%26;if(y>26)D.position.y=60;D.rotation.set(e*4+q[3],e*3+q[3]*2,q[3]);D.scale.setScalar(D.position.distanceTo(c)<1.4?.001:1);D.updateMatrix();conf.setMatrixAt(i,D.matrix)}conf.instanceMatrix.needsUpdate=true}
 const up=V(0,1,0);for(const b of FW){const e=(t-b.t)/1.9;b.m.visible=e>0&&e<1;if(!b.m.visible)continue;const k=1-Math.pow(1-e,3);b.dir.forEach((d,i)=>{D.position.copy(b.p).addScaledVector(d,b.r*k);D.position.y-=e*e*5;D.quaternion.setFromUnitVectors(up,d.clone().normalize());const z=(1-ss(.5,1,e));D.scale.set(z*1.3+.001,(.6+k*1.2)*z+.001,1);D.updateMatrix();b.m.setMatrixAt(i,D.matrix)});b.m.instanceMatrix.needsUpdate=true}}
// lumières : les réverbères proches éclairent vraiment la rue
const PL=[...Array(6)].map(()=>{const l=new THREE.PointLight('#ffbe73',0,17,1.8);scene.add(l);return l});lamps.sort((a,b)=>a.s-b.s);const key=new THREE.PointLight('#ffe2bd',0,14,1.6);scene.add(key);const party1=new THREE.PointLight('#ff7ac0',0,60,1.2),party2=new THREE.PointLight('#5fc0ff',0,60,1.2);scene.add(party1,party2);
const colA=new THREE.Color('#ffe6bd'),colB=new THREE.Color('#a9bcff'),hA=new THREE.Color('#e4f0ff'),hB=new THREE.Color('#8290e8'),gA=new THREE.Color('#e9cfa4'),gB=new THREE.Color('#6a5a9c');
function tickLight(t,s){const n=ss(2.9,5.2,t);sun.color.copy(colA).lerp(colB,n);sun.intensity=lerp(2.5,1.15,n);hemi.color.copy(hA).lerp(hB,n);hemi.groundColor.copy(gA).lerp(gB,n);hemi.intensity=lerp(1.75,1.25,n);PL.forEach(l=>l.intensity=0);lamps.forEach((l,i)=>{const d=l.s-s,w=ss(-10,-5,d)*(1-ss(17,25,d));if(w>0&&PL[i%6].intensity<w*34){PL[i%6].position.copy(l.p);PL[i%6].intensity=34*w*n*(1-ss(36.9,38,t))}});
 const q=frame(s);key.position.copy(cam.position).lerp(q.p,.25);key.position.y=3.2;key.intensity=11*ss(4,6,t);const ts=ss(SEND-45,SEND-12,s)*(1-ss(36.9,38,t)),fl=t>MID?1.4+.5*Math.sin(t*13):1;party1.position.copy(at(s+9,-6)).setY(7);party2.position.copy(at(s+9,6)).setY(7);party1.intensity=ts*70*fl;party2.intensity=ts*60*(t>MID?1.4+.5*Math.sin(t*11+2):1)}
// taxis qui circulent
const cabs=[[6.6,40,-1],[17.6,112,-1],[28.2,196,-1],[30.6,214,-1]].map(([t0,s0,d])=>{const g=taxi();scene.add(g);return{g,t0,s0,d}});
function tickCabs(t){cabs.forEach(c=>{const x=c.s0+c.d*(t-c.t0)*7,sr=sRide(t),d=x-sr;c.g.visible=t>6.4&&d<62&&d>-24&&x<SEND+26&&t<33;if(!c.g.visible)return;const e=back((62-d)/8),q=frame(x);c.g.position.copy(at(x,-2.75));c.g.rotation.y=q.a+Math.PI;c.g.scale.set(1,Math.max(.02,e),1)})}
const cl=[];for(let i=0;i<20;i++){const s=new THREE.Shape(),b=1.4+R();s.moveTo(-3,0);s.absarc(-2.2,.6,.9,Math.PI*1.2,Math.PI*.35,true);s.absarc(-.5,1.2,1.35,Math.PI*.9,Math.PI*.15,true);s.absarc(1.5,.8,1.05,Math.PI*.75,-Math.PI*.35,true);s.lineTo(-3,0);const m=mesh(new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false,curveSegments:5}),new THREE.MeshLambertMaterial({color:'#7f86c4',map:paperT,side:THREE.DoubleSide,emissive:'#6a70b8',emissiveIntensity:.25}),false);
 const g=grp(m,box(.03,30,.03,'#7f86c4',0,16.5));g.children[1].castShadow=false;const sp=-5+i*14,o=(i%2?1:-1)*(3+R()*26);g.position.copy(at(sp,o));g.position.y=27+R()*12;g.rotation.y=frame(sp).a-Math.PI/2;g.scale.setScalar(b);scene.add(g);cl.push([g,g.position.clone(),i])}
const gulls=[];for(let i=0;i<13;i++){const wg=d=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.28,0,0,.28,0,0,-.1,0,d*1.1],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1],2));g.computeVertexNormals();return mesh(g,'#ffffff')};const bd=mesh(new THREE.ConeGeometry(.13,1,4),'#f3ede0');bd.rotation.z=-Math.PI/2;const w=[wg(1),wg(-1)],g=grp(bd,...w);scene.add(g);gulls.push({g,w,s:i<4?12+i*3:98+i*4.2,o:i<4?-3+i*2.2:6+(i*7)%17,y:i<4?9+i:5+(i*3)%5,ph:i*1.3})}

/* ---------- carte accordéon ---------- */
function accordion(n,w,h,face,backs){const g=grp(),ps=[];for(let i=0;i<n;i++){const ge=new THREE.PlaneGeometry(w,h);ge.translate(w/2,0,0);const u=ge.attributes.uv;for(let k=0;k<4;k++)u.setX(k,(i+u.getX(k))/n);const f=mesh(ge,new THREE.MeshLambertMaterial({map:face,side:THREE.FrontSide}));const gb=new THREE.PlaneGeometry(w,h);gb.translate(w/2,0,-.004);const ub=gb.attributes.uv;for(let k=0;k<4;k++)ub.setX(k,1-ub.getX(k));const b=mesh(gb,new THREE.MeshLambertMaterial({map:i===n-1?backs[0]:backs[1],side:THREE.BackSide}));const p=grp(f,b);g.add(p);ps.push(p)}
 g.userData.set=(u,res=0,gap=.03)=>{let x=0,z=0;const th=Math.max(res,(1-u)*(Math.PI-.012));ps.forEach((p,i)=>{const a=i%2?th:-res*0;p.position.set(x,0,z+i*gap*(1-u));p.rotation.y=-a;x+=w*Math.cos(a);z+=w*Math.sin(a)});const e=x;ps.forEach(p=>p.position.x-=lerp(w/2,n*w/2,u))};return g}
const cover=tex(mk(700,1300,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);g.fillStyle=C.navy;g.fillRect(0,0,w,26);g.fillRect(0,h-26,w,26);g.fillRect(0,0,26,h);g.fillRect(w-26,0,26,h);
 [[C.orange,0,0,420,0,0,330],[C.gold,0,330,420,0,250,330],[C.teal,w,h,w-420,h,w,h-330],[C.green,w,h-330,w-420,h,w-240,h-330]].forEach(q=>{g.fillStyle=q[0];g.beginPath();g.moveTo(q[1],q[2]);g.lineTo(q[3],q[4]);g.lineTo(q[5],q[6]);g.fill()});stacked(g,95,470,510);g.fillStyle=C.navy;g.font='600 38px Poppins';g.textAlign='center';g.fillText('New York · Nouvel An 2027',w/2,845);grain(g,w,h,8)}));
const plain=tex(mk(256,512,g=>{g.fillStyle='#fdf6e6';g.fillRect(0,0,256,512);grain(g,256,512,10)}));
const mapT=tex(mk(3360,1248,(g,w,h)=>{const k=40;g.fillStyle='#e8e6ee';g.fillRect(0,0,w,h);const pr=['#5a6fae','#6f83c0','#8794cc','#f3cf8c','#e9a582','#4d5f9c'];for(let x=0;x<w;x+=230)for(let y=0;y<h;y+=170){g.globalAlpha=.9;g.fillStyle=pick(pr);g.fillRect(x+14,y+14,200,140);g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(x+14,y+14);g.lineTo(x+214,y+14);g.lineTo(x+14,y+154);g.fill()}
 g.fillStyle='#7fae4a';g.fillRect(w*.08,h*.7,w*.17,h*.24);g.fillStyle='#4a78b8';g.beginPath();g.moveTo(w,h);g.lineTo(w*.66,h);g.lineTo(w*.74,h*.78);g.lineTo(w*.88,h*.7);g.lineTo(w,h*.45);g.fill();g.strokeStyle='#fff7e2';g.lineWidth=36;[[w*.3,0,w*.52,h]].forEach(q=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()});
 g.fillStyle='#d4d7e5';g.fillRect(0,h/2-6.4*k,w,12.8*k);g.fillStyle='#727c9b';g.fillRect(0,h/2-4.4*k,w,8.8*k);g.fillStyle='#fff7e2';for(let x=0;x<w;x+=240)g.fillRect(x+60,h/2-4,120,8);grain(g,w,h,10)}));
const city=accordion(6,14,31.2,mapT,[cover,plain]);city.rotation.x=-Math.PI/2;scene.add(city);
// carte finale, plein écran
const ov=new THREE.Scene(),ovc=new THREE.PerspectiveCamera(30,W/H,.1,100);ovc.position.z=20;ov.add(new THREE.HemisphereLight('#ffffff','#f3e3c4',2.0));const ol=new THREE.DirectionalLight('#fff0d5',1.7);ol.position.set(-6,7,12);ol.castShadow=true;ol.shadow.mapSize.set(2048,2048);Object.assign(ol.shadow.camera,{left:-12,right:12,top:8,bottom:-8});ol.shadow.bias=-.001;ov.add(ol);
const endT=tex(mk(3840,2160,(g,w,h)=>{g.scale(2,2);w/=2;h/=2;g.fillStyle='#fffdf8';g.fillRect(0,0,w,h);const tri=(c,...p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.fill()};
 tri('#d2601f',0,0,430,0,0,270);tri('#e0a53a',430,0,620,0,220,132);tri('#e98a3a',0,270,220,132,0,480);tri('#1c7a72',w,0,w-400,0,w,300);tri('#6f9c3b',w-400,0,w-600,0,w-190,158);tri('#2f78a8',w,300,w-190,158,w,520);
 g.textAlign='center';g.fillStyle=C.navy;g.font='600 62px Poppins';g.fillText("En 2027, on peut tout automatiser avec l'IA.",w/2,270);g.fillStyle='#c2501a';g.font='700 98px Poppins';g.fillText('Et vous, que souhaitez-vous',w/2,412);g.fillText('automatiser ?',w/2,526);g.globalCompositeOperation='multiply';g.drawImage(img,w/2-370,606,740,740*152/955);g.globalCompositeOperation='source-over';g.fillStyle=C.navy;g.font='600 40px Poppins';g.fillText('alatere-web.com',w/2,792);
 g.fillStyle='#8f9caf';g.fillRect(0,968,w,112);g.fillStyle='#f0e3c6';g.fillRect(0,944,w,24);g.fillStyle='#fff7e2';for(let x=0;x<w;x+=160)g.fillRect(x+30,1020,90,8);grain(g,w*2,h*2,5)}));
const fold0=tex(mk(512,1700,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);[[C.orange,0,0,w,0,0,520],[C.gold,w,0,w,420,w*.45,280],[C.teal,w,h,0,h,w,h-520],[C.green,0,h,0,h-420,w*.55,h-280]].forEach(q=>{g.fillStyle=q[0];g.beginPath();g.moveTo(q[1],q[2]);g.lineTo(q[3],q[4]);g.lineTo(q[5],q[6]);g.fill()});stacked(g,66,745,380);grain(g,w,h,8)}));
const VH=2*20*Math.tan(Math.PI/12),VW=VH*W/H;const card=accordion(6,VW*1.05/6,VH*1.05,endT,[fold0,plain]);ov.add(card);const mini=makeRider();ov.add(mini);

/* ---------- caméra ---------- */
// t, azimut (0 = derrière), distance, hauteur, visée avant, visée hauteur, focale
const KF=[[6.6,0,4.6,2.1,6,2.7,54],[8.6,.02,4.3,1.9,8,3.6,55],[10,-.12,4.4,2.0,5,2.6,54],[11.2,-1.12,5,1.9,1.4,2.6,55],[12.4,-1.75,5,1.8,0,2.5,55],[13.4,-2.93,5,1.55,-3,3.0,56],[15,-3.1,5.4,1.5,-4,3.4,57],[16.2,-4.5,5.2,1.8,1,1.9,55],[17.5,-6.05,4.6,1.7,8,3.6,54],[18.7,-6.24,4.4,1.35,14,6.0,55],[20.3,-6.3,4.6,1.7,9,3.6,54],[21.8,-6.9,4.8,2.2,3,2.2,54],[23.4,-7.5,5.6,3.7,2.4,3.5,61],[24.9,-7.25,5.5,3.5,3,3.0,59],[26.6,-6.5,5.6,3.6,6,1.9,54],[28.4,-6.35,4.8,2.4,4.5,1.9,52],[30.6,-6.25,3.9,1.9,5,2.3,50],[32.55,-6.046,5.2,1.35,14,5.6,54],[33.8,-6.016,5.6,1.25,20,8.2,56],[37.5,-5.986,6.4,1.2,20,8.6,57],[40,-5.966,6.6,1.6,20,6,56]];
function kf(t){let i=0;while(i<KF.length-2&&t>KF[i+1][0])i++;const a=KF[Math.max(0,i-1)],b=KF[i],c=KF[i+1],d=KF[Math.min(KF.length-1,i+2)],h=c[0]-b[0],k=clamp((t-b[0])/h),k2=k*k,k3=k2*k;return b.map((_,j)=>{const mb=i===0?0:(c[j]-a[j])/(c[0]-a[0])*h,mc=d===c?0:(d[j]-b[j])/(d[0]-b[0])*h;return(2*k3-3*k2+1)*b[j]+(k3-2*k2+k)*mb+(-2*k3+3*k2)*c[j]+(k3-k2)*mc})}
const smoothF=s=>{const f=V(0,0,0);for(let i=-3;i<=3;i++)f.add(frame(s+i*1.3).f);return f.normalize()};
function setCam(t){const s=sRide(t),q0=frame(s),q={...q0,p:rp(s)},f=smoothF(s-1),r=V(-f.z,0,f.x),k=kf(Math.max(6.6,t));const bob=Math.sin(t*5)*.012;
 const p=q.p.clone().addScaledVector(f,-Math.cos(k[1])*k[2]).addScaledVector(r,Math.sin(k[1])*k[2]);p.y=k[3]+bob+Math.sin(t*.8)*.05;const l=q.p.clone().addScaledVector(f,k[4]);l.y=k[5];let fov=k[6];
 if(t<6.6){const e=ss(2.7,6.4,t),a=V(lerp(0,0,e),lerp(40,54,ss(.3,1.7,t)),19),e2=e*e*(3-2*e);const pp=V(lerp(a.x,p.x,e2),lerp(a.y,p.y,Math.pow(e,.62)),lerp(a.z,p.z,e));if(e<1){p.copy(pp)}l.lerpVectors(V(0,0,.6),l,Math.pow(e,.8));fov=lerp(44,50,e)}
 cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(l);return{s,q,f}}

/* ---------- interface de jeu ---------- */
const out=document.getElementById('out').getContext('2d');
const grainO=mk(W,H,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);seed=99;grain(g,W,H,16)});
const vig=mk(W,H,g=>{const l=g.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.15);l.addColorStop(0,'rgba(60,30,5,0)');l.addColorStop(1,'rgba(60,30,5,.3)');g.fillStyle=l;g.fillRect(0,0,W,H)});
const ZN=[[6.6,'Brooklyn Bridge'],[15.8,'5e Avenue'],[21,'Central Park'],[27.6,'Times Square']];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const tag=(g,x,y,w,h,c)=>{g.save();g.shadowColor='rgba(40,20,0,.35)';g.shadowBlur=14;g.shadowOffsetY=6;g.fillStyle=c;rr(g,x,y,w,h,6);g.fill();g.restore()};
const bb=(()=>{const p=[];for(let s=S0-6;s<=SEND+6;s+=3)p.push(frame(s).p);const xs=p.map(v=>v.x),zs=p.map(v=>v.z);return{p,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}})();
const hudI=[];
function wish(g,t){const e=t-MID-.25;if(e<0||t>37.7)return;const u=clamp(back(e/.6),0,1.06)*(1-ss(37.2,37.7,t)),tw=1040,hh=150,n=6,pw=tw/n*u,sk=(1-clamp(u))*50;wish.c??=mk(tw,hh,c=>{c.fillStyle='#fffaf0';c.fillRect(0,0,tw,hh);c.fillStyle=C.orange;c.fillRect(0,0,18,hh);c.fillStyle=C.teal;c.fillRect(tw-18,0,18,hh);c.fillStyle='#c0392f';c.font='700 92px Poppins';c.textAlign='center';c.fillText('Bonne année 2027 !',tw/2,107)});
 g.save();g.translate(W/2-tw*u/2,H-hh-46);for(let j=0;j<n;j++){const y0=j%2?sk:0,y1=j%2?0:sk;g.save();g.transform(Math.max(.001,u),(y1-y0)/(tw/n),0,1,j*pw,y0);g.drawImage(wish.c,j*tw/n,0,tw/n,hh,0,0,tw/n+.6,hh);g.fillStyle=j%2?`rgba(60,30,0,${.06+.25*(1-clamp(u))})`:'rgba(255,255,255,.05)';g.fillRect(0,0,tw/n+.6,hh);g.restore()}g.restore()}
// repères : étiquette de papier accrochée au monument
const MK=[['Statue de la Liberté',()=>at(59,47).setY(WY+30),10.5,12.9],['Empire State Building',()=>ESB.clone().setY(56),17.6,20.4],['Patinoire de Central Park',()=>at(RK[0],RK[1]+12).setY(3.2),22.6,24.8]];
function marks(g,t){for(const[n,p,a,b]of MK){const u=clamp(back((t-a)/.45),0,1.08)*(1-ss(b-.3,b,t));if(u<=.01)continue;const v=p().project(cam);if(v.z>1)continue;const x=(v.x+1)*W/2,y=(1-v.y)*H/2;g.save();g.font='700 30px Poppins';const w=g.measureText(n).width+56,sx=x+w+110>W?-1:1,lx=clamp(x+sx*70+(sx<0?-w:0),30,W-w-30),ly=clamp(y-34,200,H-120);g.strokeStyle='#fffaf0';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(lerp(x,sx>0?lx:lx+w,u),lerp(y,ly+29,u));g.stroke();g.fillStyle=C.orange;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.strokeStyle='#fffaf0';g.lineWidth=3;g.stroke();g.translate(sx>0?lx:lx+w,ly);g.scale(u,1);if(sx<0)g.translate(-w,0);tag(g,0,0,w,58,'#fffaf0');g.fillStyle=C.navy;g.textAlign='left';g.fillText(n,28,40);g.restore()}}
function hud(g,t){wish(g,t);marks(g,t);const k=back((t-6.7)/.6)*(1-ss(MID+.9,MID+1.5,t));if(k<=0.01||t<6.7)return;
 // quartier : étiquette qui se déplie
 let zi=0;ZN.forEach((z,i)=>{if(t>=z[0])zi=i});const zt=t-ZN[zi][0],fo=zi?clamp(back(zt/.55),.02,2):1;g.save();g.translate(64,lerp(-200,56,k));tag(g,0,0,430,76,'#fffaf0');g.save();g.translate(0,38);g.scale(1,fo);g.fillStyle=C.navy;g.font='700 34px Poppins';g.textAlign='left';g.fillText(ZN[zi][1],28,12);g.restore();
 SK.forEach((q,i)=>{const x=36+i*71,y=122,e=t-q[3],on=e>0,s=on?1+.45*Math.exp(-e*5)*Math.cos(e*14):1;g.save();g.translate(x,y);g.scale(s,s);g.rotate(on?-.06:0);g.save();g.shadowColor='rgba(10,8,40,.4)';g.shadowBlur=10;g.shadowOffsetY=4;g.fillStyle=on?q[1]:'rgba(255,250,240,.6)';g.fillRect(-29,-25,58,50);g.restore();hudI[i]??=[mk(80,80,c=>icon(c,i,40,40,23,'#fffaf0')),mk(80,80,c=>icon(c,i,40,40,23,'rgba(18,40,74,.5)'))];g.drawImage(hudI[i][on?0:1],-40,-40);g.restore()});g.restore();
 // horloge : une seconde de vidéo = une seconde avant minuit
 {const rem=MID-t,sec=Math.floor(60-rem),z=n=>String(n).padStart(2,'0'),after=rem<=0,p=after?1+.25*Math.exp(rem*4)*Math.cos(rem*16):1,hot=rem<10&&!after;g.save();g.translate(W-64-178+lerp(420,0,k),56+59);g.scale(p,p);tag(g,-178,-59,356,118,after?C.orange:'#fffaf0');g.textAlign='center';g.fillStyle=after?'#fffaf0':hot?'#c0392f':C.navy;g.font='700 56px Poppins';[...(after?`00:00:${z(Math.floor(-rem))}`:`23:59:${z(clamp(sec,0,59))}`)].forEach((c,i)=>g.fillText(c,[-132,-94,-61,-28,10,43,76,114][i]+9,8));g.font='600 23px Poppins';g.fillText(after?'1er janvier 2027':'31 décembre 2026',0,42);g.restore()}
 // plan
 const mw=300,mh=190;g.save();{let f=0;for(const q of SK)if(q[4]>0)f=Math.max(f,ss(q[3]-.3,q[3]+.1,t)*(1-ss(q[3]+HOLD+.3,q[3]+HOLD+.7,t)));g.translate(f*430,0)}g.translate(W-64-mw+lerp(420,0,k),H-64-mh);tag(g,0,0,mw,mh,'#fffaf0');g.fillStyle='rgba(18,40,74,.05)';g.fillRect(mw/3,0,mw/3,mh);const sc=Math.min((mw-56)/(bb.x1-bb.x0),(mh-60)/(bb.z1-bb.z0)),ox=(mw-(bb.x1-bb.x0)*sc)/2,oy=(mh-(bb.z1-bb.z0)*sc)/2,X=v=>[ox+(v.x-bb.x0)*sc,oy+(v.z-bb.z0)*sc];
 g.save();rr(g,0,0,mw,mh,6);g.clip();g.fillStyle='#8fb4e6';g.fillRect(0,0,X(at(LAND,0))[0],mh);g.fillStyle='#a9cf8a';g.beginPath();for(let s=106;s<=150;s+=4)g.lineTo(...X(at(s,-9)));for(let s=150;s>=106;s-=4)g.lineTo(...X(at(s,24)));g.fill();g.restore();
 g.lineCap=g.lineJoin='round';const ln=(a,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();a.forEach(v=>g.lineTo(...X(v)));g.stroke()};ln(bb.p,'#c5ccd6',10);const s=sRide(t);const done=[];for(let q=S0-6;q<s;q+=2)done.push(frame(q).p);done.push(frame(s).p);ln(done,C.orange,10);
 const hp=X(at(HOME,-4));g.fillStyle=C.teal;g.beginPath();g.moveTo(hp[0]-11,hp[1]);g.lineTo(hp[0],hp[1]-13);g.lineTo(hp[0]+11,hp[1]);g.lineTo(hp[0]+11,hp[1]+11);g.lineTo(hp[0]-11,hp[1]+11);g.fill();
 const r=X(frame(s).p);g.fillStyle='#fff';g.beginPath();g.arc(...r,13,0,7);g.fill();g.fillStyle=C.navy;g.beginPath();g.arc(...r,9,0,7);g.fill();g.restore();
}
const bl=mk(480,270,()=>{}),bl2=mk(480,270,()=>{});
/* ---------- image à l'instant t ---------- */
window.renderAt=t=>{
 const s=sRide(t),q={...frame(s),p:rp(s)};for(const it of items)it.fn(it.raw?0:foldU(it,t),t);
 // carte
 const fl=ss(.9,2.7,t);city.visible=t<8;city.userData.set(fl,0,.12);{const k=ss(3.3,5.1,t);city.position.y=.02+k*(WY-1);tableG.position.y=-.03+k*(WY-1);tableG.visible=city.visible&&t<5.2;quay.visible=t>3.3;const o=ss(3.5,4.6,t);water.visible=o>0;water.position.y=Math.max(WY,city.position.y+.12);if(waterM.transparent!==o<1){waterM.transparent=o<1;waterM.needsUpdate=true}waterM.opacity=o;}
 // cycliste
 const ru=back((t-3.5)/1.0);rider.visible=t>3.5;rider.position.copy(q.p);rider.position.y=.02;rider.rotation.y=q.a;const kv=clamp((sRide(t+.05)-sRide(t-.05))/.1/SP);
 const c0=frame(s-2).a,c1=frame(s+2).a;const L=rider.userData.lean;L.rotation.x=(c1-c0)*-1.1*kv+Math.sin(s/1.25)*.022*kv+(1-ru)*1.5;L.scale.z=lerp(.06,1,ss(4.1,4.8,t));const stop=ss(33.1,33.8,t);rider.userData.beam.visible=t>4.8;rider.userData.pose(s,t,Math.max(stop,1-ss(4.9,5.3,t)),ss(MID-.05,MID+.35,t),throwing(t));
 const cr=setCam(t);cam.updateMatrixWorld();tickNews(t);tickThrow(t);
 const m0=ss(2.8,5.2,t),m1=1-ss(37,38.4,t);layers.forEach((l,i)=>l.scale.y=Math.max(.01,back(clamp(m0*1.4-i*.15))*m1));far.position.set(cam.position.x*.96,-1,cam.position.z*.96);sunD.lookAt(cam.position);sunD.scale.setScalar(Math.max(.01,m0));
 cl.forEach(([g,p,i])=>{g.position.x=p.x+Math.sin(t*.25+i)*1.5;g.rotation.z=Math.sin(t*.9+i)*.05;g.visible=t>3.6;const k=ss(3.6,5.6,t);g.position.y=p.y+(1-k)*24});
 gulls.forEach(b=>b.g.visible=false);tickSky(t);tickLight(t,s);tickCabs(t);
 const ce=t<6?V(0,0,0).lerp(q.p.clone().addScaledVector(q.f,14),ss(3,6,t)):q.p.clone().addScaledVector(cr.f,14*Math.cos(kf(t)[1]));sun.target.position.copy(ce);sun.position.copy(ce).add(V(-34,62,38));sun.target.updateMatrixWorld();
 renderer.clear();if(t<40)renderer.render(scene,cam);
 let glow=t>3?ss(3,5.5,t)*(1-ss(38.2,39.4,t)):0;if(glow>0){const g=bl.getContext('2d');g.globalCompositeOperation='source-over';g.filter='none';g.drawImage(renderer.domElement,0,0,480,270);g.fillStyle='#000';news.forEach(n=>{if(!n.g.visible)return;n.g.updateMatrixWorld(true);n.ps.forEach((p,i)=>{const d=i?1:-1;g.beginPath();for(const[x,y]of[[0,-1],[d,-1],[d,1],[0,1]]){const v=V(x*PW/2,y*PH/2,0).applyMatrix4(p.matrixWorld).project(cam);g.lineTo((v.x+1)*240,(1-v.y)*135)}g.fill()})});if(homeSign.visible){homeSign.updateMatrixWorld(true);g.beginPath();let ok=1;for(const[x,y]of[[-6,0],[6,0],[6,8],[-6,8]]){const v=V(x,y,0).applyMatrix4(homeSign.matrixWorld).project(cam);if(v.z>1)ok=0;g.lineTo((v.x+1)*240,(1-v.y)*135)}if(ok){g.fillStyle='rgba(0,0,0,.85)';g.fill()}}const b=bl2.getContext('2d');b.filter='brightness(.8) contrast(2.6) blur(9px)';b.drawImage(bl,0,0)}
 out.setTransform(1,0,0,1,0,0);
 if(t>37.6){const inn=back((t-37.6)/.65),u=ss(38.2,39.5,t);card.position.set(0,lerp(-14,0,inn),0);card.rotation.z=(1-inn)*.5;card.userData.set(u,.0,.02);const z=lerp(1,1.025,ss(39.5,45,t));card.scale.setScalar(z);
  const mt=(t-40)/5;mini.visible=t>40;if(mini.visible){const x=lerp(-VW*.58,VW*.6,mt);mini.scale.setScalar(.78);mini.position.set(x,-VH*.5+.36,1.6);mini.rotation.y=.12;mini.userData.beam.visible=false;mini.userData.pose((x+20)*1.1,t,0,ss(41.6,42,t)*(1-ss(43.8,44.2,t)))}
  renderer.clearDepth();const bg=ov.background;ov.background=null;renderer.render(ov,ovc)}
 out.drawImage(renderer.domElement,0,0);if(glow>0){out.globalCompositeOperation='screen';out.globalAlpha=.55*glow;out.drawImage(bl2,0,0,W,H);out.globalAlpha=1;out.globalCompositeOperation='source-over'}out.drawImage(vig,0,0);hud(out,t);
 out.globalCompositeOperation='multiply';out.globalAlpha=.55;out.drawImage(grainO,0,0);out.globalAlpha=1;out.globalCompositeOperation='source-over';
 const fi=1-ss(0,.35,t);if(fi>0){out.fillStyle=`rgba(251,244,228,${fi})`;out.fillRect(0,0,W,H)}
};
window.ready=true;
if(new URLSearchParams(location.search).has('play')){const s=performance.now();(function l(){renderAt((performance.now()-s)/1000%DUR);requestAnimationFrame(l)})()}
