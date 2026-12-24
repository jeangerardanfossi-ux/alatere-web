// Le cycliste de papier : scène 3D déterministe, window.renderAt(t) dessine l'instant t (0 à 45 s).
import * as THREE from 'three';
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
const scene=new THREE.Scene();scene.fog=new THREE.Fog('#f6ead2',48,175);
const cam=new THREE.PerspectiveCamera(50,W/H,.1,600);
scene.add(new THREE.HemisphereLight('#e4f0ff','#e9cfa4',1.75));
const sun=new THREE.DirectionalLight('#ffe6bd',2.5);sun.castShadow=true;
sun.shadow.mapSize.set(3072,3072);Object.assign(sun.shadow.camera,{left:-46,right:46,top:46,bottom:-46,near:1,far:170});
sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;sun.shadow.radius=2.5;scene.add(sun,sun.target);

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
const T0=5,T1=37,SP=6,S0=6;
function sRide(t){const a=2,b=3,x=clamp(t-T0,0,T1-T0),D=T1-T0;
 if(x<a)return S0+SP*x*x/(2*a);if(x<D-b)return S0+SP*(x-a/2);const y=D-x;return S0+SP*(D-a/2-b/2)-SP*y*y/(2*b)}
const SEND=sRide(T1);

/* ---------- registre des pliages ---------- */
const items=[];
const reg=(s,fn,o={})=>items.push({s,fn,j:(R()-.5)*(o.j??7),lead:o.lead??40,span:o.span??17,...o});
function foldU(it,t){const sr=sRide(t);const lead=lerp(-22,it.lead,ss(2.9,6.6,t)),front=(sr+lead-it.s+it.j)/it.span;
 const rear=it.keep?1:1-clamp((sr-23-it.s+it.j)/15);
 const end=it.keep?1:1-clamp((t-37.5-Math.min(1,Math.abs(it.s-SEND)/60)*-.4-(it.j+4)*.05)/1.3);
 return clamp(Math.min(front,rear,end))}

/* ---------- immeubles accordéon ---------- */
const walls=['#f0b56a','#e99a72','#f3cf8c','#e8846a','#f6e2bb','#eeb8a0','#f2c25b','#dfa07c','#f7ead0'];
const shut=['#2c7a78','#4f86a8','#6d8f4a','#a64a32','#3d5f86','#8bb0a4'];
function facade(w,h,o={}){const k=54;return mk(Math.round(w*k),Math.round(h*k),(g,cw,ch)=>{
 const m=k,wall=o.wall||pick(walls),sh=pick(shut);g.fillStyle=wall;g.fillRect(0,0,cw,ch);
 if(o.stone){g.fillStyle=o.wall||'#dcc7a0';g.fillRect(0,0,cw,ch);for(let y=0;y<ch;y+=.55*m){for(let x=-(R()*m);x<cw;){const l=(.7+R()*.9)*m;g.fillStyle=`rgba(${R()<.5?'120,85,40':'255,248,225'},${.05+R()*.17})`;g.fillRect(x+2,y+2,l-4,.55*m-4);x+=l}}grain(g,cw,ch);return}
 const gf=3.1*m,cols=Math.max(2,Math.round(w/2.3)),fl=Math.max(1,Math.floor((h-3.3)/2.9));
 g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,ch-gf-.16*m,cw,.16*m);g.fillRect(0,0,cw,.22*m);
 for(let f=0;f<fl;f++)for(let c=0;c<cols;c++){const x=(c+.5)*cw/cols,y=ch-gf-(f+.5)*(ch-gf)/fl,ww=.86*m,hh=1.5*m;
  g.fillStyle='rgba(70,35,10,.25)';g.fillRect(x-ww/2-.5*m+5,y-hh/2+6,ww+m,hh);
  g.fillStyle='#fff6e2';g.fillRect(x-ww/2-6,y-hh/2-6,ww+12,hh+12);
  g.fillStyle=R()<.25?'#f8d98a':'#33506e';g.fillRect(x-ww/2,y-hh/2,ww,hh);
  g.fillStyle='rgba(255,255,255,.22)';g.beginPath();g.moveTo(x-ww/2,y-hh/2);g.lineTo(x+ww/2,y-hh/2);g.lineTo(x-ww/2,y+hh/3);g.fill();
  g.fillStyle='#fff6e2';g.fillRect(x-2,y-hh/2,4,hh);g.fillRect(x-ww/2,y-3,ww,5);
  for(const d of[-1,1]){const sx=d<0?x-ww/2-.46*m:x+ww/2+.02*m;g.fillStyle=sh;g.fillRect(sx,y-hh/2-3,.44*m,hh+6);g.fillStyle='rgba(0,0,0,.14)';for(let l=0;l<8;l++)g.fillRect(sx+4,y-hh/2+5+l*hh/8,.44*m-8,4)}
  if(R()<.35){g.fillStyle='#a3532c';g.fillRect(x-ww/2,y+hh/2+3,ww,9);for(let q=0;q<9;q++){g.fillStyle=pick(['#e2574c','#f2b134','#6f9c3b','#fff','#6f9c3b']);g.beginPath();g.arc(x-ww/2+q*ww/8,y+hh/2-1-R()*6,6,0,7);g.fill()}}}
 // rez-de-chaussée
 const dc=o.home?1:Math.floor(R()*cols);for(let c=0;c<cols;c++){const x=(c+.5)*cw/cols;const ww=(c===dc?1.15:1.7)*m,hh=(c===dc?2.35:1.75)*m,y0=c===dc?ch-hh:ch-hh-.45*m;
  g.fillStyle='#fff6e2';g.fillRect(x-ww/2-7,y0-7,ww+14,hh+(c===dc?7:14));g.fillStyle=c===dc?sh:'#2f4a66';g.fillRect(x-ww/2,y0,ww,hh);
  if(c===dc){g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x-ww/2+9,y0+10,ww/2-14,hh*.42);g.fillRect(x+5,y0+10,ww/2-14,hh*.42);g.fillStyle='#e0a53a';g.beginPath();g.arc(x+ww/2-13,y0+hh*.58,5,0,7);g.fill()}
  else{g.fillStyle='rgba(255,226,150,.5)';g.fillRect(x-ww/2,y0,ww,hh);for(let q=0;q<4;q++){g.fillStyle=pick([C.orange,C.teal,C.gold,'#fff',C.green]);const bw=ww/6;g.fillRect(x-ww/2+8+q*ww/4,y0+hh-14-R()*30-14,bw,40)}}}
 grain(g,cw,ch)})}
const roofT=['#c9633f','#d27a4c','#b9553a'].map(c=>tex(mk(256,256,(g)=>{g.fillStyle=c;g.fillRect(0,0,256,256);for(let y=0;y<8;y++)for(let x=0;x<17;x++){g.fillStyle=`rgba(${R()<.5?'70,15,0':'255,220,180'},${.05+R()*.15})`;g.fillRect(x*16-(y%2)*8,y*32,14,30)}g.fillStyle='rgba(60,10,0,.25)';for(let y=0;y<8;y++)g.fillRect(0,y*32+30,256,3);grain(g,256,256)}),true));
function building(s,off,w,d,h,o={}){ // w le long de la rue, façade vers la route
 const q=frame(s),side=Math.sign(off),g=grp();g.position.copy(at(s,off+side*d/2));g.rotation.y=q.a+(side<0?0:Math.PI);
 const n=Math.max(4,Math.round(h/1.45)),ph=h/n,geo=new THREE.BufferGeometry(),N=n*4*6,pos=new Float32Array(N*3),uv=new Float32Array(N*2);let k=0;
 for(let i=0;i<n;i++)for(let f=0;f<4;f++){const v0=i/n,v1=(i+1)/n,um=f%2?d/w:1;for(const[a,b]of[[0,v0],[um,v0],[um,v1],[0,v0],[um,v1],[0,v1]]){uv[k++]=a;uv[k++]=b}}
 geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));
 const tx=tex(facade(w,h,o),true),body=mesh(geo,new THREE.MeshLambertMaterial({map:tx,flatShading:true,side:THREE.DoubleSide}));body.frustumCulled=false;g.add(body);
 let roof=null;const rh=o.rh??(1+R()*.9);
 if(o.roof!=='none'){const e=.45,a=w/2+e,b=d/2+e,rx=Math.max(0,a-b)*.9,rz=Math.max(0,b-a)*.9,P=[[-a,0,b],[a,0,b],[a,0,-b],[-a,0,-b],[-rx,1,rz],[rx,1,rz],[rx,1,-rz],[-rx,1,-rz]];
  const F=[[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7],[4,5,6,7]],p=[],u=[];for(const f of F){const A=P[f[0]],B=P[f[1]],L=Math.hypot(A[0]-B[0],A[2]-B[2])/3;for(const i of[0,1,2,0,2,3]){p.push(...P[f[i]]);u.push(i===0?0:i===1?L:i===2?L*.75:L*.25,i<2?0:1)}}
  const rg=new THREE.BufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute(p,3));rg.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));
  roof=mesh(rg,new THREE.MeshLambertMaterial({map:pick(roofT),flatShading:true,side:THREE.DoubleSide}));roof.frustumCulled=false;g.add(roof)}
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
function stand(s,off,obj,o={}){const q=frame(s),g=grp(),h=grp(obj);g.position.copy(at(s,off));g.rotation.y=q.a+(o.ry||0);g.add(h);scene.add(g);
 reg(s,(u,t)=>{g.visible=u>.001;if(!g.visible)return;const e=back(u);const a=(1-e)*1.53*(o.dir??1);o.axis==='x'?h.rotation.x=a:h.rotation.z=a;const f=o.flat?1:lerp(.12,1,ss(.35,1,u));h.scale.set(o.axis==='x'?1:f,1,o.axis==='x'?f:1);o.tick&&o.tick(u,t,obj)},{span:11,lead:34,...o.reg});return g}

/* ---------- sol, route ---------- */
const ground=mesh(new THREE.PlaneGeometry(900,900),new THREE.MeshLambertMaterial({map:(()=>{const t=tex(mk(1024,1024,(g,w,h)=>{g.fillStyle='#ead9b4';g.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=`rgba(${(i+j)%2?'255,250,230':'150,110,50'},.07)`;g.fillRect(i*256,j*256,256,256)}g.fillStyle='rgba(120,85,35,.16)';for(let i=0;i<4;i++){g.fillRect(i*256,0,2,h);g.fillRect(0,i*256,w,2)}grain(g,w,h,10)}),true);t.repeat.set(20,20);return t})()}),false);
ground.rotation.x=-Math.PI/2;ground.position.y=-.03;scene.add(ground);
const vc=new THREE.MeshLambertMaterial({vertexColors:true,map:paperT,side:THREE.DoubleSide,flatShading:true});
const col3=c=>{const k=new THREE.Color(c);return[k.r,k.g,k.b]};
for(let s=-14,i=0;s<236;s+=3,i++){const A=frame(s),B=frame(s+3),g=grp(),P=[],K=[],U=[];g.position.copy(A.p);g.rotation.y=A.a;g.updateMatrixWorld();const inv=g.matrixWorld.clone().invert();
 const quad=(o0,o1,y,c,k0=0,k1=1)=>{const pt=(k,o)=>{const p=A.p.clone().addScaledVector(A.r,o).lerp(B.p.clone().addScaledVector(B.r,o),k).applyMatrix4(inv);p.y=y;return p};const a=pt(k0,o0),b=pt(k0,o1),d=pt(k1,o1),e=pt(k1,o0);for(const v of[a,b,d,a,d,e]){P.push(v.x,v.y,v.z);U.push(v.x*.25,v.z*.25+i*.37);K.push(...col3(c))}};
 const sh=i%2?0:.0;quad(-3.2,3.2,.02,i%2?'#93a0b2':'#8a98ab');quad(-5.8,-3.2,.1,i%2?'#f5ead0':'#efe2c5');quad(3.2,5.8,.1,i%2?'#f5ead0':'#efe2c5');
 quad(-3.34,-3.14,.115,'#fffaf0');quad(3.14,3.34,.115,'#fffaf0');if(i%2)quad(-.09,.09,.035,'#fff7e2');
 if([20,21,49,50].includes(i))for(let z=-2.8;z<2.9;z+=1)quad(z,z+.5,.034,'#fff7e2',.05,.95);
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
function tree(){const g=grp(box(.22,2.3,.22,'#94673c',0,1.15));const cs=['#7fae4a','#94bd5b','#6a9a45'];[[0,3.1,0,1.35],[.7,2.7,.4,.85],[-.65,2.8,-.35,.9]].forEach((q,i)=>{const m=mesh(new THREE.IcosahedronGeometry(q[3],0),cs[i]);m.position.set(q[0],q[1],q[2]);m.rotation.set(i,i*2,0);g.add(m)});return g}
function lamp(){const g=grp(box(.1,3.7,.1,C.navy,0,1.85),box(.3,.2,.3,C.navy,0,.1));const l=mesh(new THREE.CylinderGeometry(.26,.15,.45,6),new THREE.MeshBasicMaterial({color:'#ffe3a0'}));l.position.y=3.9;const h=mesh(new THREE.ConeGeometry(.34,.25,6),C.navy);h.position.y=4.25;g.add(l,h);return g}
const stripeT=c=>tex(mk(256,64,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff8e8':c;g.fillRect(i*32,0,32,64)}grain(g,256,64)}));
function parasol(c){const g=grp(box(.07,2.3,.07,'#94673c',0,1.15));const k=mesh(new THREE.ConeGeometry(1.35,.55,8,1,true),new THREE.MeshLambertMaterial({map:stripeT(c),flatShading:true,side:THREE.DoubleSide}));k.position.y=2.4;g.add(k);const t=mesh(new THREE.CylinderGeometry(.45,.45,.06,8),'#fff6e2');t.position.y=.78;g.add(t);for(const a of[0,2.1,4.2]){g.add(box(.36,.45,.36,c,Math.cos(a)*.85,.23,Math.sin(a)*.85))}g.userData.tick=u=>{const e=back((u-.55)/.45);k.scale.set(lerp(.12,1,e),lerp(3,1,clamp(e)),lerp(.12,1,e))};return g}
function stall(c){const g=grp();for(const x of[-1.4,1.4])for(const z of[-.8,.8])g.add(box(.08,2.4,.08,'#94673c',x,1.2,z));g.add(box(3,.8,1.4,'#c99b64',0,.4));
 for(let i=0;i<4;i++){const cx=-1.1+i*.74,cc=pick(['#e2574c','#f2a134','#8bb04a','#8e5aa0','#f4d35e']);g.add(box(.66,.12,1.2,'#b07f49',cx,.86));for(let k=0;k<9;k++){const f=mesh(new THREE.IcosahedronGeometry(.13,0),cc);f.position.set(cx-.2+(k%3)*.2,1,-.35+Math.floor(k/3)*.35);g.add(f)}}
 const m=new THREE.MeshLambertMaterial({map:stripeT(c),side:THREE.DoubleSide});const fl=[-1,1].map(d=>{const p=new THREE.PlaneGeometry(3.4,1.25);p.translate(0,-.625,0);const f=mesh(p,m);f.position.y=2.95;g.add(f);return[f,d]});
 g.userData.tick=u=>{const e=back((u-.55)/.45);fl.forEach(([f,d])=>f.rotation.x=-d*lerp(.05,1.12,e))};return g}
const hair=['#5a3a22','#2c2320','#c98d4a','#8a8a8a'],skin=['#f0c39c','#c98d63','#8d5a3b','#f4cfae'];
function person(){const g=grp(),c=pick([C.orange,C.teal,C.gold,C.blue,C.green,C.red]),b=mesh(new THREE.CylinderGeometry(.17,.34,.85,5),c);b.position.y=1.02;const l1=box(.13,.62,.13,C.navy,0,.31,-.11),l2=box(.13,.62,.13,C.navy,0,.31,.11),sk=pick(skin),hd=mesh(new THREE.IcosahedronGeometry(.19,1),sk);hd.position.y=1.63;const ha=mesh(new THREE.SphereGeometry(.215,6,3,0,6.3,0,1.6),pick(hair));ha.position.y=1.66;
 const ag=new THREE.BoxGeometry(.09,.6,.09);ag.translate(0,-.28,0);const a1=mesh(ag,c),a2=mesh(ag,c);a1.position.set(0,1.38,-.2);a2.position.set(0,1.38,.2);a1.rotation.x=.25;g.add(b,l1,l2,hd,ha,a1,a2);const ph=R()*6;const wave=R()<.55;
 g.userData.tick=(u,t)=>{a2.rotation.x=wave?-2.6+Math.sin(t*8+ph)*.35:-.25;g.position.y=Math.abs(Math.sin(t*4+ph))*.05;l1.rotation.z=Math.sin(t*4+ph)*.2;l2.rotation.z=-l1.rotation.z};return g}
const put=(s,off,o,x={})=>stand(s,off,o,{tick:(u,t)=>o.userData.tick&&o.userData.tick(u,t),...x});

/* --- Vieil Antibes --- */
for(const side of[-1,1]){for(let s=-6;s<57;){const w=6+R()*2.6;building(s+w/2,side*6.3,w-.15,6.5+R()*1.5,8+R()*5,{awning:R()<.6});s+=w}
 for(let s=-4;s<100;s+=11)building(s+4,side*(17+R()*3),9,8,12+R()*5)}
for(let s=12;s<56;s+=9.5){const a=at(s,-6.2),b=at(s,6.2),g=grp(),n=9,lineP=[],cl=[];const hy=6+R()*1.2;for(let i=0;i<=n;i++){const f=i/n,p=a.clone().lerp(b,f);p.y=hy-Math.sin(f*Math.PI)*.7;lineP.push(p);if(i&&i<n&&R()<.85){const c=mesh(new THREE.PlaneGeometry(.75,.9+R()*.3),pick(['#fff8ea',C.orange,C.teal,C.gold,'#fff8ea',C.pink,C.blue]));c.geometry.translate(0,-.5,0);c.position.copy(p);c.rotation.order='YXZ';c.rotation.y=frame(s).a+Math.PI/2;cl.push(c);g.add(c)}}
 g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(lineP),new THREE.LineBasicMaterial({color:'#6b5a45'})));scene.add(g);reg(s,(u,t)=>{g.visible=u>.8;const e=back((u-.8)/.2);cl.forEach((c,i)=>{c.rotation.x=Math.sin(t*2.2+i*1.3+s)*.2;c.scale.y=Math.max(.02,e)})},{lead:36})}
for(let s=2;s<60;s+=13){put(s,4.9,lamp());put(s+6,-4.9,lamp())}
[[9,-4.7],[17,4.8],[24,-4.8],[33,4.6],[39,-4.7],[47,4.8],[53,-4.6]].forEach(p=>put(p[0],p[1],person(),{ry:R()*6}));
[[14,-4.9,C.orange],[30,5,C.teal],[44,-5,C.red]].forEach(p=>put(p[0],p[1],parasol(p[2])));
/* --- Marché provençal --- */
for(let s=60;s<92;){const w=7+R()*2;for(const side of[-1,1])building(s+w/2,side*15.5,w-.1,7,10+R()*4,{awning:true});s+=w}
[63,68.5,74,79.5,85].forEach((s,i)=>{put(s,-8.6,stall([C.orange,C.teal,C.gold,C.red,C.green][i]));put(s+1,9.2,stall([C.blue,C.red,C.green,C.orange,C.teal][i]),{ry:Math.PI})});
[[62,-6.2],[66,6.8],[70,-6.4],[72,6.9],[77,-6.3],[82,7],[84,-6.3],[88,6.8]].forEach(p=>put(p[0],p[1],person(),{ry:R()*6}));
[[60,11.5],[71,12.6],[82,12.4],[66,-12.3],[78,-12.3],[90,-11]].forEach(p=>put(p[0],p[1],tree()));
/* --- Porte Marine --- */
{const sh=new THREE.Shape();sh.moveTo(-9,0);sh.lineTo(-9,9);for(let i=0;i<9;i++){sh.lineTo(-9+i*2,10);sh.lineTo(-8+i*2,10);sh.lineTo(-8+i*2,9);sh.lineTo(-7+i*2,9)}sh.lineTo(9,0);sh.lineTo(4.4,0);sh.lineTo(4.4,3.2);sh.absarc(0,3.2,4.4,0,Math.PI,false);sh.lineTo(-4.4,0);sh.closePath();
 const ge=new THREE.ExtrudeGeometry(sh,{depth:2.6,bevelEnabled:false,curveSegments:9}),st=tex(facade(8,8,{stone:1,wall:'#e2c795'}),true);st.repeat.set(1/8,1/8);
 const m=mesh(ge,new THREE.MeshLambertMaterial({map:st,flatShading:true,side:THREE.DoubleSide}));m.rotation.y=Math.PI/2;
 const o=grp(m);for(const d of[-7,7])for(const e of[-.06]){const f=mesh(new THREE.PlaneGeometry(1.5,3.2),d<0?C.orange:C.teal);f.position.set(e,6,d);f.rotation.y=-Math.PI/2;o.add(f)}
 stand(97,0,o,{flat:true,dir:-1,reg:{lead:38,span:15,j:0}})}
/* --- Port Vauban : remparts à gauche, mer à droite --- */
const SEA0=100.5,SEA1=150;
for(let s=101;s<150;s+=7)building(s+3.5,-7.4,7,2.4,5.2+((s/7|0)%2)*.5,{stone:1,roof:'none',wall:'#e3c999'});
for(let s=101;s<150;s+=8)building(s+4,-11.5,7.6,7,10+R()*4.5);
building(118,-20,8,8,22,{stone:1,wall:'#e8d3a6',rh:2.4});building(136,-20,6,6,19,{stone:1,wall:'#eec79a',rh:4});
{const P=[],K=[],U=[],n=26,offs=[5.9,7.5,14,26,46,80,150],cs=['#fff7e6','#58b7b5','#3f9fb0','#338cab','#2c7ba3','#2a7099'];
 const ge=new THREE.BufferGeometry();const quads=[];for(let i=0;i<n;i++)for(let k=0;k<6;k++)quads.push([i,k]);
 for(const[i,k]of quads){const s0=lerp(SEA0,SEA1,i/n),s1=lerp(SEA0,SEA1,(i+1)/n),y=k?.03:.13;const a=at(s0,offs[k]),b=at(s0,offs[k+1]),c=at(s1,offs[k+1]),d=at(s1,offs[k]);for(const v of[a,b,c,a,c,d]){P.push(v.x,y,v.z);U.push(v.x*.12,v.z*.12);K.push(...col3(cs[k]))}}
 ge.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));ge.setAttribute('color',new THREE.Float32BufferAttribute(K,3));ge.computeVertexNormals();const m=mesh(ge,vc,false);scene.add(m);
 // la mer se déroule avec l'avancée du cycliste
 items.push({s:0,j:0,lead:0,span:1,raw:true,fn:(u,t)=>{const f=clamp((sRide(t)+lerp(-22,48,ss(2.9,6.6,t))-SEA0)/(SEA1-SEA0));m.visible=f>0&&t<39;ge.setDrawRange(0,Math.floor(f*n)*6*6)}});
 [8.6,10.5,13,16.5,21,27,35,46,60].forEach((off,r)=>{const g=grp(),mt=pick(['#8fd3cc','#6cc3c4','#4fafbb','#bfe6dc']);const L=2.2+r*.35;const p=[],N=Math.floor(60/L*1.5);const shp=new THREE.Shape();shp.moveTo(0,0);for(let i=0;i<4;i++){shp.quadraticCurveTo(i*L/4+L/16,.42+r*.05,i*L/4+L/6,.4+r*.05);shp.quadraticCurveTo(i*L/4+L/5,.12,(i+1)*L/4,.12)}shp.lineTo(L,0);const sg=new THREE.ShapeGeometry(shp,3);
  for(let s=SEA0+1.5;s<SEA1-L;s+=L){const w=mesh(sg,mt,false);w.position.copy(at(s,off));w.rotation.y=frame(s+L/2).a;w.userData.b=w.position.clone();w.userData.f=frame(s).f;g.add(w);const k=s;reg(s,(u,t)=>{w.visible=u>.05;w.position.copy(w.userData.b).addScaledVector(w.userData.f,Math.sin(t*1.1+r*1.7)*.5);w.position.y=.02+Math.sin(t*1.6+r+k*.2)*.1;w.scale.y=Math.max(.02,back(u))},{j:0,lead:42,span:9})}scene.add(g)})}
function origBoat(c,L=3){const P={a:[-L*.62,L*.36,0],b:[L*.62,L*.36,0],k1:[-L*.32,0,0],k2:[L*.32,0,0],l:[0,L*.2,-L*.24],r:[0,L*.2,L*.24],t:[0,L*.52,0],ml:[0,0,0]};const f=[['a','k1','r'],['k1','k2','r'],['k2','b','r'],['a','k1','l'],['k1','k2','l'],['k2','b','l']],p=[],p2=[];f.forEach(q=>q.forEach(n=>p.push(...P[n])));[[[-L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,L*.17]],[[L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,L*.17]],[[-L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,-L*.17]],[[L*.3,L*.18,0],[0,L*.72,0],[0,L*.18,-L*.17]]].forEach(q=>q.forEach(v=>p2.push(...v)));
 const mkG=a=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(a.flatMap((v,i)=>i%3===0?[a[i]*.3,a[i+1]*.3]:[]),2));g.computeVertexNormals();return g};return grp(mesh(mkG(p),c),mesh(mkG(p2),'#fffaf0'))}
function sail(c){const g=origBoat('#fffaf0',5);g.children[1].visible=false;g.add(box(.1,7.5,.1,'#94673c',0,4.2));const tri=(p,m)=>{const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(p,3));ge.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1,0,0,1,0,.5,1],2));ge.computeVertexNormals();g.add(mesh(ge,m))};tri([-.12,1.5,0,-2.5,1.5,.5,-.12,7.7,0,-.12,1.5,0,-2.5,1.5,.5,-1.2,4.4,.55],c);tri([.12,1.7,0,2.4,1.5,.3,.12,7,0,.12,1.7,0,2.4,1.5,.3,1.3,3.9,.4],'#fffaf0');return g}
[[104,13,0,C.orange],[109,11.5,1,C.teal],[114,17,0,C.gold],[118,11,1,C.red],[123,15,0,C.teal],[127,11.5,1,C.gold],[132,18,0,C.orange],[137,12,1,C.blue],[142,16,0,C.green],[112,30,0,C.blue],[122,36,0,C.orange],[135,33,0,C.gold],[146,28,0,C.teal]].forEach((b,i)=>{const o=b[2]?origBoat(b[3],3.4):sail(b[3]);stand(b[0],b[1],o,{ry:(i%3-1)*.4,axis:'x',dir:-1,tick:(u,t)=>{o.rotation.x=Math.sin(t*1.4+i)*.09;o.rotation.z=Math.sin(t*1.1+i*2)*.06;o.position.y=.1+Math.sin(t*1.5+i)*.12}})});
{// Fort Carré
 const o=grp(),st=new THREE.MeshLambertMaterial({map:(()=>{const t=tex(facade(8,8,{stone:1,wall:'#d9b57d'}),true);t.repeat.set(3,1);return t})(),flatShading:true,side:THREE.DoubleSide});const hill=mesh(new THREE.ConeGeometry(26,7,9),'#8fb063');hill.position.y=2;o.add(hill);const c=mesh(new THREE.CylinderGeometry(8,9,8,4),st);c.position.y=8;o.add(c);for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4+Math.PI/4;const b=mesh(new THREE.CylinderGeometry(.6,5.2,8.5,3),st);const v=mesh(new THREE.CylinderGeometry(3.6,4.6,8,4),st);v.position.set(Math.cos(a)*9,7.6,Math.sin(a)*9);v.rotation.y=Math.PI/4;o.add(v)}const t=mesh(new THREE.CylinderGeometry(4,4.4,5,8),st);t.position.y=14;o.add(t);
 stand(128,92,o,{axis:'x',dir:-1,flat:true,reg:{lead:44,span:20,j:0}})}
for(let s=103;s<150;s+=5.5){const b=mesh(new THREE.CylinderGeometry(.16,.2,.55,6),C.navy);b.position.y=.35;put(s,6.6,grp(b))}
[107,140,147].forEach(s=>put(s,6.4,lamp()));[[145,5.2],[139,-5],[148,-4.9]].forEach(p=>put(p[0],p[1],person(),{ry:R()*6}));
/* --- Boulevard Albert Ier --- */
const HOME=SEND+9.5;let homeSign;
for(const side of[-1,1])for(let s=152;s<232;){let w=8+R()*2.5;if(side<0){if(s<HOME-5.5&&s+w>HOME-6.5)w=HOME-5.5-s;if(Math.abs(s-(HOME-5.5))<.01){s+=11;continue}if(w<3){s+=w;continue}}building(s+w/2,side*8.4,w-.15,8,10+R()*4.5,{awning:R()<.7});s+=w}
for(let s=152;s<232;s+=11)for(const side of[-1,1])building(s+4,side*20,10,8,15+R()*4);
for(let s=153;s<232;s+=8.2){if(s<HOME-17||s>HOME+4.5)put(s,-5.1,palm(5.6+R()),{ry:R()*6});put(s+3,5.1,palm(5.6+R()),{ry:R()*6})}
[[158,-4.6],[166,4.7],[172,-4.6],[179,4.7],[HOME-2.5,-5],[HOME+2.6,-4.9],[HOME-3.8,-5.4]].forEach((p,i)=>put(p[0],p[1],person(),{ry:i>3?Math.PI/2:R()*6}));

/* ---------- logo ---------- */
const img=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src='/logo.webp'});
const stacked=(g,x,y,w)=>{const k=w/505;g.save();g.globalCompositeOperation='multiply';const aw=432*k*1.0;g.drawImage(img,0,42,434,110,x+(w-aw)/2,y,aw,110*k);g.drawImage(img,450,0,505,152,x,y+124*k,w,152*k);g.restore();return 276*k};
await Promise.all([document.fonts.load('600 40px Poppins'),document.fonts.load('700 40px Poppins')]);
building(HOME,-8.4,10.8,8,13,{wall:'#fffaf0',home:1,reg:{j:0},extra:(g,w,d)=>{const t=tex(mk(1400,330,(c,cw,ch)=>{c.fillStyle='#ffffff';c.fillRect(0,0,cw,ch);c.globalCompositeOperation='multiply';c.drawImage(img,60,38,1280,204);c.globalCompositeOperation='source-over';c.fillStyle=C.navy;c.font='600 46px Poppins';c.textAlign='center';c.fillText('9, boulevard Albert 1er · Antibes',cw/2,300);grain(c,cw,ch,6)}));
 const p=new THREE.PlaneGeometry(9.2,2.17);p.translate(0,1.085,0);homeSign=mesh(p,new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide,emissive:'#fff',emissiveMap:t,emissiveIntensity:.22}));homeSign.position.set(0,3.3,d/2+.35);g.add(homeSign);g.userData.tick=u=>{homeSign.visible=u>.72;homeSign.rotation.x=lerp(1.5,.09,back((u-.75)/.25))}}});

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
 [[C.teal,-.11,.33],[C.gold,-.02,.4],['#fffaf0',.06,.36],[C.red,.13,.31]].forEach(q=>bike.add(box(.22,q[2],.06,q[0],.68,.84+q[2]/2,q[1])));
 tube([-.56,.38,.1],[-.56,.72,.0],.01,C.navy);bike.add(box(.02,.09,.12,C.red,-.72,.72));bike.add(box(.4,.025,.14,C.navy,-.55,.8));
 const crank=grp();crank.position.set(-.04,.32,0);bike.add(crank);const ring=mesh(new THREE.CylinderGeometry(.09,.09,.02,10),C.gold);ring.rotation.x=Math.PI/2;ring.position.z=.07;crank.add(ring);const c1=box(.17,.025,.02,C.navy,.085,0,.1),c2=box(.17,.025,.02,C.navy,-.085,0,-.1);crank.add(c1,c2,box(.1,.025,.1,C.navy,.17,0,.16),box(.1,.025,.1,C.navy,-.17,0,-.16));
 // buste plié : dos plat portant le logo
 const torso=grp();torso.position.set(-.24,.98,0);torso.rotation.z=-.17;man.add(torso);
 const Hh=.72,b0=.21,b1=.345,d0=.12,d1=.13;const PT=[[-d0,0,-b0],[-d0,0,b0],[d0,0,b0],[d0,0,-b0],[-d1,Hh*.86,-b1],[-d1,Hh*.86,b1],[d1,Hh*.82,b1*.92],[d1,Hh*.82,-b1*.92],[-d1*.5,Hh,-.13],[-d1*.5,Hh,.13],[d1*.6,Hh,.13],[d1*.6,Hh,-.13],[d1*1.55,Hh*.5,0]];
 const sideF=[[1,2,6,5],[3,0,4,7],[4,5,9,8],[5,6,10,9],[6,7,11,10],[7,4,8,11],[8,9,10,11],[0,1,2,3],[2,3,12],[3,7,12],[7,6,12],[6,2,12]];const bf=(F,uvf)=>{const p=[],u=[];F.forEach(f=>{const tr=f.length===4?[0,1,2,0,2,3]:[0,1,2];tr.forEach(i=>{const v=PT[f[i]];p.push(...v);u.push(...uvf(v))})});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.computeVertexNormals();return g};
 torso.add(mesh(bf(sideF,v=>[v[2],v[1]]),'#fffaf0'));
 const bt=tex(mk(1024,1024,(g)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,1024,1024);g.fillStyle='rgba(18,40,74,.05)';g.beginPath();g.moveTo(512,0);g.lineTo(512,1024);g.lineTo(0,1024);g.lineTo(0,0);g.fill();g.fillStyle=C.orange;g.fillRect(0,930,1024,30);g.fillStyle=C.teal;g.fillRect(0,960,1024,30);stacked(g,130,235,764);grain(g,1024,1024,5)}));
 torso.add(mesh(bf([[0,1,5,4]],v=>[.5+v[2]/(2*b1),v[1]/(Hh*.86)]),new THREE.MeshLambertMaterial({map:bt,side:THREE.DoubleSide,emissive:'#fff',emissiveMap:bt,emissiveIntensity:.12})));
 // tête
 const head=grp();head.position.set(-.02,1.94,0);man.add(head);const nk=box(.12,.16,.13,'#f0c39c',-.03,-.19);const hd=mesh(new THREE.IcosahedronGeometry(.18,1),'#f0c39c');hd.scale.set(1,1.12,.92);const ha=mesh(new THREE.IcosahedronGeometry(.185,1),'#5a3a22');ha.position.set(-.035,.0,0);ha.scale.set(.95,1.05,.98);
 const he=mesh(new THREE.SphereGeometry(.245,8,4,0,6.2832,0,1.5),C.teal);he.scale.set(1.18,.92,.95);he.position.set(-.01,.07,0);for(const z of[-.09,0,.09]){const r=box(.36,.03,.035,C.gold,-.02,.285-Math.abs(z)*.35,z);head.add(r)}
 head.add(nk,hd,ha,he,box(.05,.06,.05,'#e5ad85',.19,-.01),...[-1,1].flatMap(d=>{const m=box(.014,.02,.06,'#a8432e',.166,-.082,d*.036);m.rotation.x=-d*.55;return[box(.02,.05,.034,C.navy,.168,.035,d*.066),box(.014,.03,.045,'#f29c80',.15,-.045,d*.1),m]}));
 const L=[-1,1].map(d=>({d,ua:limb(.078,.066,C.orange),fa:limb(.052,.04,'#f0c39c'),hn:mesh(new THREE.IcosahedronGeometry(.062,0),'#f0c39c'),th:limb(.105,.075,C.navy),sh:limb(.072,.048,C.navy),ft:box(.25,.08,.1,C.gold)}));L.forEach(l=>man.add(l.ua,l.fa,l.hn,l.th,l.sh,l.ft));
 const joint=(a,b,l1,l2,bend)=>{const d=b.clone().sub(a),D=Math.min(d.length(),l1+l2-.002),n=d.normalize(),x=(l1*l1-l2*l2+D*D)/(2*D),h=Math.sqrt(Math.max(0,l1*l1-x*x));const p=bend.clone().addScaledVector(n,-bend.dot(n)).normalize();return a.clone().addScaledVector(n,x).addScaledVector(p,h)};
 root.userData={lean,man,bike,pose(dist,t,stop,wave=0){w1.rotation.z=w2.rotation.z=-dist/.37;const a=-dist/1.25;crank.rotation.z=a;
  const bob=Math.sin(a*2)*.012*(1-stop);torso.position.y=.98+bob;torso.rotation.x=Math.sin(a)*.035*(1-stop);head.rotation.x=-Math.sin(a)*.03;head.position.y=1.94+bob;head.rotation.y=Math.sin(t*.9)*.35*(1-stop)+stop*.5;
  L.forEach(l=>{const d=l.d,sh=V(-.1,1.56+bob,d*.31),ha=V(.27,1.08,d*.285);const wv=d<0?wave:0;ha.lerp(V(.0,2.18+Math.sin(t*9)*.03,d*.62+Math.sin(t*9)*.12),wv);const el=joint(sh,ha,.33,.32,V(-.2,-1+wv,d*.9));set(l.ua,sh,el);set(l.fa,el,ha);l.hn.position.copy(ha);
   const pa=a+(d>0?0:Math.PI),pd=V(-.04+Math.cos(pa)*.17,.32+Math.sin(pa)*.17+.09,d*.16);const hp=V(-.22,1.0+bob,d*.12),ft=pd.clone();if(d>0){ft.lerp(V(-.02,.07,.42),stop)}const kn=joint(hp,ft,.47,.47,V(1,.25,d*.12));set(l.th,hp,kn);set(l.sh,kn,ft);l.ft.position.set(ft.x+.05,ft.y-.03,ft.z);l.ft.rotation.z=Math.sin(pa)*-.15*(1-stop)})}};
 return root}
const rider=makeRider();scene.add(rider);

/* ---------- cocardes à collecter ---------- */
const SK=[['Intelligence artificielle',C.blue,'IA'],['Webmarketing',C.orange,'@'],['Communication digitale',C.gold,'#'],['Langues',C.teal,'Hi!'],['Immobilier',C.green,'⌂']];
const ST=[9.6,14.2,19.4,25.4,31.4];
const icon=(g,i,x,y,r,c)=>{g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';if(i===4){g.beginPath();g.moveTo(x-r*.62,y-.02*r);g.lineTo(x,y-r*.6);g.lineTo(x+r*.62,y-.02*r);g.lineTo(x+r*.42,y-.02*r);g.lineTo(x+r*.42,y+r*.52);g.lineTo(x+r*.13,y+r*.52);g.lineTo(x+r*.13,y+r*.12);g.lineTo(x-r*.13,y+r*.12);g.lineTo(x-r*.13,y+r*.52);g.lineTo(x-r*.42,y+r*.52);g.lineTo(x-r*.42,y-.02*r);g.fill()}else{g.font=`700 ${r*(i===3?.72:.95)}px Poppins`;g.fillText(SK[i][2],x,y+r*.06)}g.textBaseline='alphabetic'};
const cos=SK.map((k,i)=>{const s=sRide(ST[i]),g=grp(),N=22,geo=new THREE.BufferGeometry(),p=new Float32Array(N*2*18/2*2);geo.setAttribute('position',new THREE.BufferAttribute(p,3));const pl=mesh(geo,new THREE.MeshLambertMaterial({color:k[1],flatShading:true,side:THREE.DoubleSide,emissive:k[1],emissiveIntensity:.25}));pl.frustumCulled=false;
 const dt=tex(mk(256,256,c=>{c.fillStyle='#fffaf0';c.fillRect(0,0,256,256);icon(c,i,128,128,82,k[1]);grain(c,256,256,6)}));const disc=[1,-1].map(d=>{const m=mesh(new THREE.CircleGeometry(.36,22),new THREE.MeshLambertMaterial({map:dt,emissive:'#fff',emissiveMap:dt,emissiveIntensity:.3}));m.position.z=.09*d;if(d<0)m.rotation.y=Math.PI;return m});g.add(pl,...disc);g.position.copy(at(s+.6,0));scene.add(g);
 const conf=[];for(let c=0;c<34;c++){const m=mesh(new THREE.PlaneGeometry(.13,.13),pick([k[1],C.gold,'#fffaf0',C.orange,C.teal]));m.userData.v=V((R()-.5)*4+3,2+R()*4,(R()-.5)*6);m.userData.r=V(R()*9,R()*9,R()*9);scene.add(m);conf.push(m)}
 return{s,g,geo,p,N,conf,disc,t:ST[i],a:frame(s).a}});
function tickCos(t){for(const c of cos){const nr=c.t===ST[2],u=clamp((sRide(t)+(nr?4.2:24)-c.s)/(nr?2.4:7))*(t>5?1:0),v=t>c.t;c.g.visible=u>0&&!v;if(c.g.visible){c.g.position.y=2.45+Math.sin(t*2.4)*.1;c.g.rotation.y=c.a-Math.PI/2+Math.sin(t*1.8)*.45;const op=ss(0,.8,u)*6.2832,k=c.p;let q=0;for(let i=0;i<c.N*2;i++){const a0=i/(c.N*2)*op,a1=(i+1)/(c.N*2)*op,z0=i%2?.07:-.07,z1=-z0,r=.68,ri=.2;const A=[Math.cos(a0)*ri,Math.sin(a0)*ri,z0*.4],B=[Math.cos(a0)*r,Math.sin(a0)*r,z0],D=[Math.cos(a1)*r,Math.sin(a1)*r,z1],E=[Math.cos(a1)*ri,Math.sin(a1)*ri,z1*.4];for(const w of[A,B,D,A,D,E]){k[q++]=w[0];k[q++]=w[1];k[q++]=w[2]}}c.geo.attributes.position.needsUpdate=true;c.disc.forEach(d=>d.scale.setScalar(Math.max(.01,back((u-.6)/.4))))}
 const e=t-c.t,f=frame(c.s+.6);c.conf.forEach(m=>{m.visible=e>0&&e<1.7;if(m.visible){const w=m.userData;m.position.copy(f.p).addScaledVector(f.f,w.v.x*e*1.5).addScaledVector(f.r,w.v.z*e*.7);m.position.y=Math.max(.06,2.4+w.v.y*e-4.4*e*e);m.rotation.set(w.r.x*e,w.r.y*e,w.r.z);m.scale.setScalar(1-ss(1.2,1.7,e))}})}}

/* ---------- ciel, montagnes, nuages, mouettes ---------- */
scene.background=tex(mk(16,512,g=>{const l=g.createLinearGradient(0,0,0,512);l.addColorStop(0,'#5fb0cf');l.addColorStop(.42,'#a9d6dc');l.addColorStop(.62,'#f6ead2');l.addColorStop(1,'#f6ead2');g.fillStyle=l;g.fillRect(0,0,16,512)}));
const far=grp();scene.add(far);const layers=[[205,46,'#b9cfe0',1.0],[190,30,'#9dbdcf',1.7],[172,17,'#a9c3a4',2.6]].map(([r,h,c,f],li)=>{const p=[],p2=[],n=90;const y=i=>{const a=(i%n);return h*(.45+.3*Math.abs(Math.sin(a*f*.37+li))+.35*((Math.sin(a*12.9898*(li+1))*43758.5453%1+1)%1))};for(let i=0;i<n;i++){const a0=i/n*6.2832,a1=(i+1)/n*6.2832,y0=y(i),y1=y(i+1),X=(a,rr=r)=>[Math.cos(a)*rr,Math.sin(a)*rr];const[A,B]=[X(a0),X(a1)];p.push(A[0],-2,A[1],B[0],-2,B[1],B[0],y1,B[1],A[0],-2,A[1],B[0],y1,B[1],A[0],y0,A[1]);if(!li){const q=.66,A2=X(a0,r-1),B2=X(a1,r-1),z0=Math.max(h*.62,y0*.8),z1=Math.max(h*.62,y1*.8);if(y0>z0||y1>z1)p2.push(A2[0],Math.min(z0,y0),A2[1],B2[0],Math.min(z1,y1),B2[1],B2[0],y1,B2[1],A2[0],Math.min(z0,y0),A2[1],B2[0],y1,B2[1],A2[0],y0,A2[1])}}
 const mk2=(a,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(a.flatMap((v,i)=>i%3===0?[(a[i]+a[i+2])*.03,a[i+1]*.03]:[]),2));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c,map:paperT,side:THREE.DoubleSide,flatShading:true,fog:false,emissive:c,emissiveIntensity:.3}));return m};
 const g=grp(mk2(p,c));if(p2.length)g.add(mk2(p2,'#fffdf6'));far.add(g);return g});
const sunD=new THREE.Mesh(new THREE.CircleGeometry(15,18),new THREE.MeshBasicMaterial({color:'#ffdf8e',fog:false}));sunD.position.set(190,82,-95);far.add(sunD);
const cl=[];for(let i=0;i<20;i++){const s=new THREE.Shape(),b=1.4+R();s.moveTo(-3,0);s.absarc(-2.2,.6,.9,Math.PI*1.2,Math.PI*.35,true);s.absarc(-.5,1.2,1.35,Math.PI*.9,Math.PI*.15,true);s.absarc(1.5,.8,1.05,Math.PI*.75,-Math.PI*.35,true);s.lineTo(-3,0);const m=mesh(new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false,curveSegments:5}),new THREE.MeshLambertMaterial({color:'#fffdf6',map:paperT,side:THREE.DoubleSide,emissive:'#ffffff',emissiveIntensity:.25}),false);
 const g=grp(m,box(.03,30,.03,'#fffdf6',0,16.5));g.children[1].castShadow=false;const sp=-5+i*14,o=(i%2?1:-1)*(9+R()*26);g.position.copy(at(sp,o));g.position.y=17+R()*8;g.rotation.y=frame(sp).a-Math.PI/2;g.scale.setScalar(b);scene.add(g);cl.push([g,g.position.clone(),i])}
const gulls=[];for(let i=0;i<13;i++){const wg=d=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.28,0,0,.28,0,0,-.1,0,d*1.1],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,.5,1],2));g.computeVertexNormals();return mesh(g,'#ffffff')};const bd=mesh(new THREE.ConeGeometry(.13,1,4),'#f3ede0');bd.rotation.z=-Math.PI/2;const w=[wg(1),wg(-1)],g=grp(bd,...w);scene.add(g);gulls.push({g,w,s:i<4?12+i*3:98+i*4.2,o:i<4?-3+i*2.2:6+(i*7)%17,y:i<4?9+i:5+(i*3)%5,ph:i*1.3})}

/* ---------- carte accordéon ---------- */
function accordion(n,w,h,face,backs){const g=grp(),ps=[];for(let i=0;i<n;i++){const ge=new THREE.PlaneGeometry(w,h);ge.translate(w/2,0,0);const u=ge.attributes.uv;for(let k=0;k<4;k++)u.setX(k,(i+u.getX(k))/n);const f=mesh(ge,new THREE.MeshLambertMaterial({map:face,side:THREE.FrontSide}));const gb=new THREE.PlaneGeometry(w,h);gb.translate(w/2,0,-.004);const ub=gb.attributes.uv;for(let k=0;k<4;k++)ub.setX(k,1-ub.getX(k));const b=mesh(gb,new THREE.MeshLambertMaterial({map:i===n-1?backs[0]:backs[1],side:THREE.BackSide}));const p=grp(f,b);g.add(p);ps.push(p)}
 g.userData.set=(u,res=0,gap=.03)=>{let x=0,z=0;const th=Math.max(res,(1-u)*(Math.PI-.012));ps.forEach((p,i)=>{const a=i%2?th:-res*0;p.position.set(x,0,z+i*gap*(1-u));p.rotation.y=-a;x+=w*Math.cos(a);z+=w*Math.sin(a)});const e=x;ps.forEach(p=>p.position.x-=lerp(w/2,n*w/2,u))};return g}
const cover=tex(mk(700,1300,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);g.fillStyle=C.navy;g.fillRect(0,0,w,26);g.fillRect(0,h-26,w,26);g.fillRect(0,0,26,h);g.fillRect(w-26,0,26,h);
 [[C.orange,0,0,420,0,0,330],[C.gold,0,330,420,0,250,330],[C.teal,w,h,w-420,h,w,h-330],[C.green,w,h-330,w-420,h,w-240,h-330]].forEach(q=>{g.fillStyle=q[0];g.beginPath();g.moveTo(q[1],q[2]);g.lineTo(q[3],q[4]);g.lineTo(q[5],q[6]);g.fill()});stacked(g,95,470,510);g.fillStyle=C.navy;g.font='600 44px Poppins';g.textAlign='center';g.fillText('Plan de ville · Antibes',w/2,845);grain(g,w,h,8)}));
const plain=tex(mk(256,512,g=>{g.fillStyle='#fdf6e6';g.fillRect(0,0,256,512);grain(g,256,512,10)}));
const mapT=tex(mk(3360,1248,(g,w,h)=>{const k=40;g.fillStyle='#f6ead0';g.fillRect(0,0,w,h);const pr=['#f3cf8c','#eeb8a0','#f0b56a','#f7e3bd','#e9a582','#c5d79c'];for(let x=0;x<w;x+=230)for(let y=0;y<h;y+=170){g.fillStyle=pick(pr);g.fillRect(x+14,y+14,200,140);g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(x+14,y+14);g.lineTo(x+214,y+14);g.lineTo(x+14,y+154);g.fill()}
 g.fillStyle='#58b7b5';g.beginPath();g.moveTo(w,h);g.lineTo(w*.66,h);g.lineTo(w*.74,h*.78);g.lineTo(w*.88,h*.7);g.lineTo(w,h*.45);g.fill();g.strokeStyle='#fff7e2';g.lineWidth=36;[[0,h*.16,w,h*.3],[w*.2,0,w*.27,h],[w*.62,0,w*.55,h],[w*.85,0,w*.8,h*.72]].forEach(q=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()});
 g.fillStyle='#f5ead0';g.fillRect(0,h/2-5.8*k,w,11.6*k);g.fillStyle='#8f9caf';g.fillRect(0,h/2-3.2*k,w,6.4*k);g.fillStyle='#fff7e2';for(let x=0;x<w;x+=240)g.fillRect(x+60,h/2-4,120,8);grain(g,w,h,10)}));
const city=accordion(6,14,31.2,mapT,[cover,plain]);city.rotation.x=-Math.PI/2;scene.add(city);
// carte finale, plein écran
const ov=new THREE.Scene(),ovc=new THREE.PerspectiveCamera(30,W/H,.1,100);ovc.position.z=20;ov.add(new THREE.HemisphereLight('#ffffff','#f3e3c4',2.0));const ol=new THREE.DirectionalLight('#fff0d5',1.7);ol.position.set(-6,7,12);ol.castShadow=true;ol.shadow.mapSize.set(2048,2048);Object.assign(ol.shadow.camera,{left:-12,right:12,top:8,bottom:-8});ol.shadow.bias=-.001;ov.add(ol);
const endT=tex(mk(3840,2160,(g,w,h)=>{g.scale(2,2);w/=2;h/=2;g.fillStyle='#fffdf8';g.fillRect(0,0,w,h);const tri=(c,...p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[2],p[3]);g.lineTo(p[4],p[5]);g.fill()};
 tri('#d2601f',0,0,430,0,0,270);tri('#e0a53a',430,0,620,0,220,132);tri('#e98a3a',0,270,220,132,0,480);tri('#1c7a72',w,0,w-400,0,w,300);tri('#6f9c3b',w-400,0,w-600,0,w-190,158);tri('#2f78a8',w,300,w-190,158,w,520);
 g.globalCompositeOperation='multiply';g.drawImage(img,w/2-560,300,1120,1120*152/955);g.globalCompositeOperation='source-over';g.textAlign='center';g.fillStyle=C.navy;g.font='600 50px Poppins';g.fillText('Formations professionnelles à Antibes',w/2,590);g.font='600 31px Poppins';g.fillStyle='#4a5a72';g.fillText('IA · Webmarketing · Communication · Langues · Immobilier',w/2,652);g.font='700 50px Poppins';g.fillStyle='#b84c12';g.fillText('alatere-web.com',w/2,762);
 g.fillStyle='#8f9caf';g.fillRect(0,968,w,112);g.fillStyle='#f0e3c6';g.fillRect(0,944,w,24);g.fillStyle='#fff7e2';for(let x=0;x<w;x+=160)g.fillRect(x+30,1020,90,8);grain(g,w*2,h*2,5)}));
const fold0=tex(mk(512,1700,(g,w,h)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,w,h);[[C.orange,0,0,w,0,0,520],[C.gold,w,0,w,420,w*.45,280],[C.teal,w,h,0,h,w,h-520],[C.green,0,h,0,h-420,w*.55,h-280]].forEach(q=>{g.fillStyle=q[0];g.beginPath();g.moveTo(q[1],q[2]);g.lineTo(q[3],q[4]);g.lineTo(q[5],q[6]);g.fill()});stacked(g,66,745,380);grain(g,w,h,8)}));
const VH=2*20*Math.tan(Math.PI/12),VW=VH*W/H;const card=accordion(6,VW*1.05/6,VH*1.05,endT,[fold0,plain]);ov.add(card);const mini=makeRider();ov.add(mini);

/* ---------- caméra ---------- */
// t, azimut (0 = derrière), distance, hauteur, visée avant, visée hauteur, focale
const KF=[[6.6,0,4.5,2.25,3.2,1.5,50],[9.2,.1,3.3,1.95,2.2,1.5,50],[12.2,-.22,4.6,2.7,3.5,1.6,52],[15,.42,4.4,2.1,2,1.5,50],[17.2,2.1,4.6,1.7,-.5,1.45,50],[19.4,2.75,4.9,1.75,-1.2,1.6,52],[22.2,3.1,5,1.6,-1,1.6,52],[24.2,4.35,4.9,1.9,.5,1.5,54],[26.4,5.55,4.6,2.2,2.2,1.5,52],[28.8,6.0,8.5,7,9,1,54],[31.2,6.2,5,2.5,3.6,1.6,50],[34,6.36,3.2,1.95,2.2,1.5,50],[37,6.72,4.7,1.75,3,2.0,52],[40,6.75,5.2,2.1,3,2.0,52]];
function kf(t){let i=0;while(i<KF.length-2&&t>KF[i+1][0])i++;const a=KF[Math.max(0,i-1)],b=KF[i],c=KF[i+1],d=KF[Math.min(KF.length-1,i+2)],h=c[0]-b[0],k=clamp((t-b[0])/h),k2=k*k,k3=k2*k;return b.map((_,j)=>{const mb=i===0?0:(c[j]-a[j])/(c[0]-a[0])*h,mc=d===c?0:(d[j]-b[j])/(d[0]-b[0])*h;return(2*k3-3*k2+1)*b[j]+(k3-2*k2+k)*mb+(-2*k3+3*k2)*c[j]+(k3-k2)*mc})}
const smoothF=s=>{const f=V(0,0,0);for(let i=-3;i<=3;i++)f.add(frame(s+i*1.3).f);return f.normalize()};
function setCam(t){const s=sRide(t),q=frame(s),f=smoothF(s-1),r=V(-f.z,0,f.x),k=kf(Math.max(6.6,t));const bob=Math.sin(t*5)*.012;
 const p=q.p.clone().addScaledVector(f,-Math.cos(k[1])*k[2]).addScaledVector(r,Math.sin(k[1])*k[2]);p.y=k[3]+bob+Math.sin(t*.8)*.05;const l=q.p.clone().addScaledVector(f,k[4]);l.y=k[5];let fov=k[6];
 if(t<6.6){const e=ss(2.7,6.4,t),a=V(lerp(0,0,e),lerp(40,54,ss(.3,1.7,t)),19),e2=e*e*(3-2*e);const pp=V(lerp(a.x,p.x,e2),lerp(a.y,p.y,Math.pow(e,.62)),lerp(a.z,p.z,e));if(e<1){p.copy(pp)}l.lerpVectors(V(0,0,.6),l,Math.pow(e,.8));fov=lerp(44,50,e)}
 cam.position.copy(p);cam.fov=fov;cam.updateProjectionMatrix();cam.lookAt(l);return{s,q,f}}

/* ---------- interface de jeu ---------- */
const out=document.getElementById('out').getContext('2d');
const grainO=mk(W,H,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);seed=99;grain(g,W,H,16)});
const vig=mk(W,H,g=>{const l=g.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.15);l.addColorStop(0,'rgba(60,30,5,0)');l.addColorStop(1,'rgba(60,30,5,.3)');g.fillStyle=l;g.fillRect(0,0,W,H)});
const ZN=[[6.6,'Vieil Antibes'],[15,'Marché provençal'],[21.6,'Port Vauban'],[30,'Boulevard Albert 1er']];
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const tag=(g,x,y,w,h,c)=>{g.save();g.shadowColor='rgba(40,20,0,.35)';g.shadowBlur=14;g.shadowOffsetY=6;g.fillStyle=c;rr(g,x,y,w,h,6);g.fill();g.restore()};
const bb=(()=>{const p=[];for(let s=S0-6;s<=SEND+6;s+=3)p.push(frame(s).p);const xs=p.map(v=>v.x),zs=p.map(v=>v.z);return{p,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs)}})();
function hud(g,t){const k=back((t-6.7)/.6)*(1-ss(36.9,37.5,t));if(k<=0.01||t<6.7)return;
 // quartier : étiquette qui se déplie
 let zi=0;ZN.forEach((z,i)=>{if(t>=z[0])zi=i});const zt=t-ZN[zi][0],fo=zi?clamp(back(zt/.55),.02,2):1;g.save();g.translate(64,lerp(-200,56,k));tag(g,0,0,430,76,'#fffaf0');g.save();g.translate(0,38);g.scale(1,fo);g.fillStyle=C.navy;g.font='700 34px Poppins';g.textAlign='left';g.fillText(ZN[zi][1],28,12);g.restore();
 SK.forEach((q,i)=>{const x=32+i*82,y=128,e=t-ST[i],on=e>0;const s=on?1+.45*Math.exp(-e*5)*Math.cos(e*14):1;g.save();g.translate(x,y);g.scale(s,s);g.save();g.shadowColor='rgba(40,20,0,.35)';g.shadowBlur=10;g.shadowOffsetY=4;g.fillStyle=on?q[1]:'rgba(255,250,240,.72)';g.beginPath();for(let a=0;a<32;a++){const r=a%2?31:27,b=a/32*6.2832;g.lineTo(Math.cos(b)*r,Math.sin(b)*r)}g.closePath();g.fill();g.restore();icon(g,i,0,0,21,on?'#fffaf0':'rgba(18,40,74,.38)');g.restore()});g.restore();
 // plan
 const mw=300,mh=190;g.save();g.translate(W-64-mw+lerp(420,0,k),H-64-mh);tag(g,0,0,mw,mh,'#fffaf0');g.fillStyle='rgba(18,40,74,.05)';g.fillRect(mw/3,0,mw/3,mh);const sc=Math.min((mw-56)/(bb.x1-bb.x0),(mh-60)/(bb.z1-bb.z0)),ox=(mw-(bb.x1-bb.x0)*sc)/2,oy=(mh-(bb.z1-bb.z0)*sc)/2,X=v=>[ox+(v.x-bb.x0)*sc,oy+(v.z-bb.z0)*sc];
 g.save();rr(g,0,0,mw,mh,6);g.clip();g.fillStyle='#8fd3cc';g.beginPath();for(let s=100;s<=152;s+=4){g.lineTo(...X(at(s,6)))}g.lineTo(mw,mh);g.lineTo(X(at(100,6))[0],mh);g.fill();g.restore();
 g.lineCap=g.lineJoin='round';const ln=(a,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();a.forEach(v=>g.lineTo(...X(v)));g.stroke()};ln(bb.p,'#c5ccd6',10);const s=sRide(t);const done=[];for(let q=S0-6;q<s;q+=2)done.push(frame(q).p);done.push(frame(s).p);ln(done,C.orange,10);
 const hp=X(at(HOME,-4));g.fillStyle=C.teal;g.beginPath();g.moveTo(hp[0]-11,hp[1]);g.lineTo(hp[0],hp[1]-13);g.lineTo(hp[0]+11,hp[1]);g.lineTo(hp[0]+11,hp[1]+11);g.lineTo(hp[0]-11,hp[1]+11);g.fill();
 const r=X(frame(s).p);g.fillStyle='#fff';g.beginPath();g.arc(...r,13,0,7);g.fill();g.fillStyle=C.navy;g.beginPath();g.arc(...r,9,0,7);g.fill();g.restore();
 // compétence obtenue : ruban à trois volets
 SK.forEach((q,i)=>{const e=t-ST[i];if(e<0||e>2.9)return;const u=clamp(back(e/.5),0,1.06)*(1-ss(2.45,2.9,e));g.font='700 46px Poppins';const tw=g.measureText(q[0]).width+190,hh=100,n=4,pw=tw/n*u;g.save();g.translate(W/2-tw*u/2,H-64-hh-20);const off=mk(Math.ceil(tw),hh,c=>{c.fillStyle='#fffaf0';c.fillRect(0,0,tw,hh);c.fillStyle=q[1];c.fillRect(0,0,110,hh);icon(c,i,55,50,36,'#fffaf0');c.fillStyle=C.navy;c.font='700 46px Poppins';c.textAlign='left';c.fillText(q[0],142,67)});
  const sk=(1-clamp(u))*34;for(let j=0;j<n;j++){const y0=j%2?sk:0,y1=j%2?0:sk;g.save();g.transform(Math.max(.001,u),(y1-y0)/(tw/n),0,1,j*pw,y0);g.shadowColor='rgba(40,20,0,.3)';g.shadowBlur=14;g.shadowOffsetY=7;g.drawImage(off,j*tw/n,0,tw/n,hh,0,0,tw/n+.6,hh);g.shadowColor='transparent';g.fillStyle=j%2?`rgba(60,30,0,${.05+.25*(1-clamp(u))})`:'rgba(255,255,255,.06)';g.fillRect(0,0,tw/n+.6,hh);g.restore()}g.restore()})}

/* ---------- image à l'instant t ---------- */
window.renderAt=t=>{
 const s=sRide(t),q=frame(s);for(const it of items)it.fn(it.raw?0:foldU(it,t),t);
 // carte
 const fl=ss(.9,2.7,t);city.visible=t<8;city.userData.set(fl,0,.12);city.position.y=.012-ss(3.4,5,t)*.03;
 // cycliste
 const ru=back((t-3.5)/1.0);rider.visible=t>3.5;rider.position.copy(q.p);rider.position.y=.02;rider.rotation.y=q.a;const kv=clamp((sRide(t+.05)-sRide(t-.05))/.1/SP);
 const c0=frame(s-2).a,c1=frame(s+2).a;const L=rider.userData.lean;L.rotation.x=(c1-c0)*-1.1*kv+Math.sin(s/1.25)*.022*kv+(1-ru)*1.5;L.scale.z=lerp(.06,1,ss(4.1,4.8,t));const stop=ss(36.2,37,t);rider.userData.pose(s,t,Math.max(stop,1-ss(4.9,5.3,t)),ss(36.8,37.3,t));
 tickCos(t);const cr=setCam(t);
 const m0=ss(2.8,5.2,t),m1=1-ss(38,39.4,t);layers.forEach((l,i)=>l.scale.y=Math.max(.01,back(clamp(m0*1.4-i*.15))*m1));far.position.set(cam.position.x*.96,-1,cam.position.z*.96);sunD.lookAt(cam.position);sunD.scale.setScalar(Math.max(.01,m0));
 cl.forEach(([g,p,i])=>{g.position.x=p.x+Math.sin(t*.25+i)*1.5;g.rotation.z=Math.sin(t*.9+i)*.05;g.visible=t>3.6;const k=ss(3.6,5.6,t);g.position.y=p.y+(1-k)*24});
 gulls.forEach(b=>{b.g.visible=t>6;const sp=b.s+Math.sin(t*.35+b.ph)*9,f=frame(sp);b.g.position.copy(at(sp,b.o+Math.cos(t*.5+b.ph)*3));b.g.position.y=b.y+Math.sin(t*1.1+b.ph)*.7;b.g.rotation.y=f.a+(Math.cos(t*.35+b.ph)<0?Math.PI:0);const w=Math.sin(t*7+b.ph)*.6+.15;b.w[0].rotation.x=-w;b.w[1].rotation.x=w});
 const ce=t<6?V(0,0,0).lerp(q.p.clone().addScaledVector(q.f,14),ss(3,6,t)):q.p.clone().addScaledVector(cr.f,14*Math.cos(kf(t)[1]));sun.target.position.copy(ce);sun.position.copy(ce).add(V(-34,62,38));sun.target.updateMatrixWorld();
 renderer.clear();if(t<40.9)renderer.render(scene,cam);
 out.setTransform(1,0,0,1,0,0);
 if(t>38.3){const inn=back((t-38.3)/.7),u=ss(39,40.6,t);card.position.set(0,lerp(-14,0,inn),0);card.rotation.z=(1-inn)*.5;card.userData.set(u,.0,.02);const z=lerp(1,1.025,ss(40.6,45,t));card.scale.setScalar(z);
  const mt=(t-40.7)/4.0;mini.visible=t>40.7;if(mini.visible){const x=lerp(-VW*.58,VW*.6,mt);mini.scale.setScalar(.92);mini.position.set(x,-VH*.5+.36,1.6);mini.rotation.y=.12;mini.userData.pose((x+20)*1.1,t,0,ss(41.6,42,t)*(1-ss(43.6,44,t)))}
  renderer.clearDepth();const bg=ov.background;ov.background=null;renderer.render(ov,ovc)}
 out.drawImage(renderer.domElement,0,0);out.drawImage(vig,0,0);hud(out,t);
 out.globalCompositeOperation='multiply';out.globalAlpha=.55;out.drawImage(grainO,0,0);out.globalAlpha=1;out.globalCompositeOperation='source-over';
 const fi=1-ss(0,.35,t);if(fi>0){out.fillStyle=`rgba(251,244,228,${fi})`;out.fillRect(0,0,W,H)}
};
window.ready=true;
if(new URLSearchParams(location.search).has('play')){const s=performance.now();(function l(){renderAt((performance.now()-s)/1000%DUR);requestAnimationFrame(l)})()}
