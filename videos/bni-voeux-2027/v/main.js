import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import RAPIER from '@dimforge/rapier3d-compat';
const M=window.MEMBERS, V3=THREE.Vector3;
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const outBack=x=>1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2);
const B=.45, T_HIT=.9, W0=3.15, WP=1.8, DROP=16.65, END=22.95;
const COL=['#d8232a','#0b62c4','#ffc61a','#1c9a4b','#f47b20','#ffffff','#25b3d9'];
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});const LK=location.search.includes('4x5'),VH=LK?1350:1920;if(LK)document.body.classList.add('lk');R.setSize(1080,VH);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NeutralToneMapping;
document.getElementById('c').appendChild(R.domElement);
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(LK?18.43:26,1080/VH,1,200);
S.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
const sun=new THREE.DirectionalLight('#fff4e2',2.1);sun.position.set(-9,24,20);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-16,right:16,top:20,bottom:-14,near:1,far:70});sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(sun);
const floorM=new THREE.ShadowMaterial({color:'#03213f',opacity:.3});
const floor=new THREE.Mesh(new THREE.PlaneGeometry(300,300),floorM);floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;S.add(floor);
const gc=document.createElement('canvas');gc.width=540;gc.height=960;const gx=gc.getContext('2d'),gT=new THREE.CanvasTexture(gc);gT.colorSpace=THREE.SRGBColorSpace;S.background=gT;
const hx=(a,b,k)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),k).getHexString();
function paintBg(k){const g=gx.createLinearGradient(0,0,0,960);g.addColorStop(0,hx('#1683cf','#050a20',k));g.addColorStop(.5,hx('#2f9fe2','#0c1a42',k));g.addColorStop(.72,hx('#4bb3ec','#1a3272',k));g.addColorStop(1,hx('#2a93d6','#0a1638',k));gx.fillStyle=g;gx.fillRect(0,0,540,960);gT.needsUpdate=true}
// --- bricks
const plastic=(c,o={})=>new THREE.MeshPhysicalMaterial({color:c,roughness:.28,clearcoat:.6,clearcoatRoughness:.15,...o});
function brickGeo(w,h,d,nx,nz){const g=[new RoundedBoxGeometry(w-.02,h-.02,d,2,.035)];const r=Math.min(w/nx,d/nz)*.3;
 for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const c=new THREE.CylinderGeometry(r,r,.11,14);c.translate((i+.5)*w/nx-w/2,h/2+.045,(j+.5)*d/nz-d/2);g.push(c.toNonIndexed())}
 return mergeGeometries(g.map(x=>{const y=x.index?x.toNonIndexed():x;return y}))}
// digits : [col,row] row 0 = bottom
const D={2:[[0,0],[1,0],[2,0],[0,1],[0,2],[1,2],[2,2],[2,3],[0,4],[1,4],[2,4]],
0:[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[2,2],[0,3],[2,3],[0,4],[1,4],[2,4]],
7:[[1,0],[1,1],[1.5,2],[2,3],[0,4],[1,4],[2,4]],
6:[[0,0],[1,0],[2,0],[0,1],[2,1],[0,2],[1,2],[2,2],[0,3],[0,4],[1,4],[2,4]]};
const CW=.84,RH=.94,LH=.47,DX=2.84,X0=-(3*DX+3*CW)/2,PH=5.7,PY=PH+.3,DC=['#e0202b','#ffc414','#ffffff','#ff7a1a'];
const digit=(n,i)=>D[n].map(([x,y])=>({i,row:y,x:X0+i*DX+(x+.5)*CW,y:y*RH}));
const pieces=c=>[0,1].flatMap(l=>((c.row+l)%2?[CW]:[CW/2,CW/2]).map((w,k,a)=>({i:c.i,x:c.x-CW/2+w*(k+.5),y:c.y+(l+.5)*LH,w,l,k})));
const plateG=brickGeo(11.5,.3,1.1,24,2),plateM=plastic('#1c9a4b');
const pl=new THREE.Mesh(plateG,plateM);pl.castShadow=pl.receiveShadow=true;S.add(pl);
const ped=new THREE.Group();{const b=new THREE.Mesh(new RoundedBoxGeometry(11.4,PH,1.1,3,.05),plastic('#c8202f'));b.castShadow=b.receiveShadow=true;const t=await new THREE.TextureLoader().loadAsync('bnilogo.png');t.colorSpace=THREE.SRGBColorSpace;const w=new THREE.Mesh(new RoundedBoxGeometry(8.2,3.9,.04,2,.02),new THREE.MeshStandardMaterial({color:'#f4f4f4'}));w.position.z=.56;const a=t.image.height/t.image.width;const f=new THREE.Mesh(new THREE.PlaneGeometry(7,7*a),new THREE.MeshStandardMaterial({map:t}));f.position.z=.6;ped.add(b,w,f);S.add(ped)}
// --- 2026 + physics
await RAPIER.init();
const src=[[2,0],[0,1],[2,2],[6,3]].map(([n,i])=>digit(n,i)),dst=[[2,0],[0,1],[2,2],[7,3]].map(([n,i])=>digit(n,i));
const old=[];src.forEach((cs,i)=>{const free=dst[i].slice();for(const c of cs){const q=free.findIndex(d=>d.row===c.row&&(i<3?d.x===c.x:true));const d=q<0?null:free.splice(q,1)[0];const dp=d&&pieces(d);pieces(c).forEach((p,j)=>old.push({...p,y:p.y+.3,c:DC[i],dst:dp&&dp[j]}))}if(free.length)throw 'dst'});
const world=new RAPIER.World({x:0,y:-22,z:0});world.timestep=1/60;world.integrationParameters.numSolverIterations=16;
world.createCollider(RAPIER.ColliderDesc.cuboid(60,.5,60).setTranslation(0,-.5,0).setFriction(.8));
world.createCollider(RAPIER.ColliderDesc.cuboid(5.75,.15,.55).setTranslation(0,.15,0));
for(const o of old){o.b=world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(o.x,o.y,0));world.createCollider(RAPIER.ColliderDesc.cuboid(o.w/2-.01,LH/2-.005,.42).setFriction(.55).setRestitution(.15).setDensity(.6),o.b)}
const ballB=world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(20,9,0));world.createCollider(RAPIER.ColliderDesc.ball(1.55),ballB);
const PIV=new V3(1,23.2,-1.2);const ballPos=t=>{const a=mix(.72,-.95,cl((t+.18)/1.25));const aa=.95*Math.cos(cl((t-.27)/1.9)*Math.PI);return new V3(PIV.x+Math.sin(aa)*20,PIV.y-Math.cos(aa)*20,PIV.z+1.3)};
const ball2=world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(-20,3,0));world.createCollider(RAPIER.ColliderDesc.ball(1.5),ball2);
const ball2Pos=t=>new V3(mix(-13,13,cl((t-1.35)/1.0)),1.95+Math.pow(mix(-1,1,cl((t-1.35)/1.0)),2)*1.6,.5);
const NF=176;const rec=[];const ballR=[];
for(let f=0;f<NF;f++){const t=f/60;ballB.setNextKinematicTranslation(ballPos(t));ball2.setNextKinematicTranslation(ball2Pos(t));
 rec.push(old.map(o=>o.b).map(b=>{const p=b.translation(),q=b.rotation();return[p.x,p.y,p.z,q.x,q.y,q.z,q.w]}));const bx=ballPos(t).x;for(const o of old)if(!o.on&&(t>1.35||(t>T_HIT-.3&&bx<X0+o.i*DX+3*CW+1.75))){o.on=1;o.b.setBodyType(RAPIER.RigidBodyType.Dynamic,true)}world.step()}
const groups={};old.forEach((o,i)=>{(groups[o.w]??=[]).push(i)});
const inst=Object.entries(groups).map(([w,ids])=>{const m=new THREE.InstancedMesh(brickGeo(+w,LH,.84,w>.6?2:1,2),plastic('#fff'),ids.length);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;ids.forEach((id,k)=>m.setColorAt(k,new THREE.Color(old[id].c)));S.add(m);return{m,ids}});
old.forEach((o,i)=>{const side=i%2?1:-1,u=rnd(),h=rnd()*rnd();const rr=3.2*(1-h)*Math.sqrt(u),a=rnd()*6.28;o.pile=new V3(side*7.4+Math.cos(a)*rr,.25+h*2.6,-2.6+Math.sin(a)*rr);o.pq=new THREE.Quaternion().setFromEuler(new THREE.Euler(rnd()*.9,rnd()*6,rnd()*.9));o.pd=rnd()*.22});
const ballM=new THREE.Mesh(new THREE.SphereGeometry(1.55,48,32),new THREE.MeshPhysicalMaterial({color:'#2a2d33',metalness:.7,roughness:.3}));ballM.castShadow=true;S.add(ballM);
const ballM2=ballM.clone();S.add(ballM2);
const cable=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,1,8),ballM.material),cable2=cable.clone();S.add(cable,cable2);
// --- logo bricks
const bigG=brickGeo(1.6,1,.8,4,2),faceG=new THREE.PlaneGeometry(1.5,.9375);
const TL=new THREE.TextureLoader();
const mk=async(id,c)=>{const t=await TL.loadAsync(`faces/${id}.png`);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.generateMipmaps=true;const g=new THREE.Group();const b=new THREE.Mesh(bigG,plastic(c));b.castShadow=b.receiveShadow=true;const f=new THREE.Mesh(faceG,new THREE.MeshStandardMaterial({map:t,color:'#7d7d7d',roughness:.6,envMapIntensity:.5,emissive:'#fff',emissiveMap:t,emissiveIntensity:.5}));f.position.z=.404;f.receiveShadow=true;g.add(b,f);g.visible=false;S.add(g);return g};
const rest=[];for(let y=0;y<5;y++)for(const x of[3,1,5,0,6,2,4])rest.push({x:(x-3)*1.62,y:y*1.0+1.17,z:.99});
const comp=[],bnis=[];
const mem=M.filter(m=>m[0]!='bni'),ord=mem.map((_,i)=>mem[(i*12+3)%35]);{const a=ord.findIndex(m=>m[0]=='aviva');[ord[a],ord[28]]=[ord[28],ord[a]]}
// répartit les cartons texte et les logos sombres
for(let i=0;i<35;i++){const m=ord[i];comp.push({id:m[0],name:m[1],g:await mk(m[0],COL[(i*3+(i/7|0))%7]),slot:rest[i],w:i/5|0,k:i%5})}
// --- builders
const fc=document.createElement('canvas');fc.width=256;fc.height=64;const fx=fc.getContext('2d');fx.fillStyle='#ffcf3a';fx.fillRect(0,0,256,64);fx.fillStyle='#1b1b1b';for(const x of[116,140]){fx.beginPath();fx.arc(x,26,4,0,7);fx.fill()}fx.lineWidth=3.5;fx.strokeStyle='#1b1b1b';fx.beginPath();fx.arc(128,32,13,.35,2.8);fx.stroke();
const fT=new THREE.CanvasTexture(fc);fT.colorSpace=THREE.SRGBColorSpace;
const headM=[plastic('#fff',{map:fT}),plastic('#ffcf3a'),plastic('#ffcf3a')],skin=headM[1];
const G={leg:new RoundedBoxGeometry(.27,.5,.34,2,.03),hip:new RoundedBoxGeometry(.58,.14,.34,2,.03),arm:new THREE.CapsuleGeometry(.085,.36,4,10),hand:new THREE.SphereGeometry(.1,12,10),head:new THREE.CylinderGeometry(.215,.215,.36,24),hat:new THREE.SphereGeometry(.27,24,12,0,6.3,0,1.57),brim:new THREE.CylinderGeometry(.32,.32,.045,24),vest:new THREE.BoxGeometry(.1,.5,.36)};
{const t=new THREE.CylinderGeometry(.31,.42,.56,4,1);t.rotateY(Math.PI/4);t.scale(1,1,.62);G.tor=t.toNonIndexed();G.tor.computeVertexNormals()}
G.arm.translate(0,-.2,0);
const pant=['#1d3557','#2b2d33','#0b62c4','#5a4632'].map(c=>plastic(c)),tors=COL.map(c=>plastic(c)),hats=['#ffc61a','#ffffff','#f47b20','#d8232a'].map(c=>plastic(c));
function builder(i){const g=new THREE.Group(),p={};const a=(ge,m,x,y,z,par=g)=>{const o=new THREE.Mesh(ge,m);o.position.set(x,y,z);o.castShadow=true;par.add(o);return o};
 for(const s of[-1,1]){const l=new THREE.Group();l.position.set(s*.15,.5,0);a(G.leg,pant[i%4],0,-.25,0,l);g.add(l);p[s<0?'ll':'lr']=l;const r=new THREE.Group();r.position.set(s*.35,1.06,0);a(G.arm,tors[i%7],0,0,0,r);a(G.hand,skin,0,-.47,0,r);g.add(r);p[s<0?'al':'ar']=r}
 a(G.hip,pant[i%4],0,.55,0);a(G.tor,tors[i%7],0,.88,0);const h=a(G.head,headM,0,1.36,0);h.rotation.y=Math.PI;a(G.hat,hats[(i*3)%4],0,1.47,0);a(G.brim,hats[(i*3)%4],0,1.48,.05);g.userData=p;S.add(g);return g}
const tops=[[0,-.85],[0,0],[0,.85],[1,-.45],[1,.45],[2,-.45],[2,.45],[3,-.85],[3,0],[3,.85]].map(([i,d])=>[X0+i*DX+1.5*CW+d,PY+5*RH+.08,0]);
comp.forEach((c,i)=>{c.f=builder(i);c.f.visible=false;const A=c.k<3;c.pz=A?12.6:7.4;c.px=A?(c.k-1)*2.95:(c.k-3.5)*4.0;c.sc=A?1.62:1.72;c.side=c.w%2?1:-1;
 let n=i;if(i>=25){const q=tops[(i-25)];c.home=new V3(...q);c.th=DROP-.7+(i-25)*.08}else{const row=i<14?0:1,k=row?i-14:i,N=row?11:14;c.home=new V3((((k*5)%N)+.5)/N*11.4-5.7+(rnd()-.5)*.2,0,row?7.2:5.6);c.th=null}
 c.j=rnd();c.hy=(rnd()-.5)*.7});
const waveT=w=>W0+w*WP;
comp.forEach(c=>{c.launch=waveT(c.w)+WP*.75+c.k*.1125;c.land=c.launch+.45});
window.SND={B,T_HIT,DROP,END,lands:comp.map(c=>c.land),launches:comp.map(c=>c.launch),ped:W0-.3,waves:[0,1,2,3,4,5,6].map(waveT)};
{const L=old.filter(o=>o.dst).sort((a,b)=>a.dst.i-b.dst.i||a.dst.y-b.dst.y||a.dst.x-b.dst.x);L.forEach((o,m)=>{const q=m*35/L.length,c=comp[q|0];o.tl=m===L.length-1?DROP:Math.min(DROP-.03,c.land+.28+(q%1)*.12);o.q0=new THREE.Quaternion()});window.SND.rebuild=L.map(o=>o.tl)}
// --- fireworks
const sp=document.createElement('canvas');sp.width=sp.height=64;{const x=sp.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}
const FW=[];const fcol=['#ff3b47','#ffc83d','#5bb8ff','#5dff9b','#ffffff','#ff8a3d'];
for(let i=0;i<15;i++)FW.push({t:DROP+(i<3?.02+i*.06:.45+(i-3)*B*.98),x:[-4.6,4.4,0,-3,3.6,-5.4,1,5.3,-1.5][i%9],y:[16.5,17.5,20,21,15.5,19,18,20.5,15][i%9]+rnd()-(LK?4:0),r:4+rnd()*2.2,c:fcol[i%6],s:rnd()*1e5|0});
window.SND.fw=FW.map(f=>f.t);
const NP=120,TR=9,fwG=new THREE.BufferGeometry(),fp=new Float32Array(FW.length*NP*TR*3),fcA=new Float32Array(fp.length);fwG.setAttribute('position',new THREE.BufferAttribute(fp,3));fwG.setAttribute('color',new THREE.BufferAttribute(fcA,3));
const fwP=new THREE.Points(fwG,new THREE.PointsMaterial({size:.42,map:new THREE.CanvasTexture(sp),vertexColors:true,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,fog:false}));fwP.frustumCulled=false;S.add(fwP);
FW.forEach(f=>{f.d=[];for(let i=0;i<NP;i++){const z=rnd()*2-1,a=rnd()*6.283,q=Math.sqrt(1-z*z),v=.82+rnd()*.25;f.d.push([q*Math.cos(a)*v,z*v,q*Math.sin(a)*v])}f.cc=new THREE.Color(f.c)});
const conf=new THREE.InstancedMesh(new THREE.BoxGeometry(.2,.1,.14),plastic('#fff'),220);conf.frustumCulled=false;const cf=[];for(let i=0;i<220;i++){conf.setColorAt(i,new THREE.Color(COL[i%7]));const s=i%2?1:-1;cf.push({s,vx:-s*(2+rnd()*9),vy:13+rnd()*11,vz:rnd()*1.6-1.2,r:rnd()*9,a:rnd()*6,d:rnd()*.2,z:2+rnd()*4})}S.add(conf);
const fl=new THREE.PointLight('#fff',0,80,1.2);fl.position.set(0,17,9);S.add(fl);
const O=new THREE.Object3D(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),P=new V3(),P2=new V3(),Hm=new THREE.Matrix4().makeScale(0,0,0);
const el=i=>document.getElementById(i);
function pose(c,t){const f=c.f,u=f.userData,w=waveT(c.w),a=w-.12+c.k*.035;if(t<a){f.visible=false;return}f.visible=true;
 let carry=0,walk=0,jump=0,wave=0;const arr=w+.42;
 if(t<c.launch+.12){const k=ss(a,arr+c.k*.03,t);f.position.set(mix(c.side*13,c.px,k),0,c.pz);f.rotation.y=(1-ss(.8,1,k))*-c.side*1.2;walk=k<1?1:0;carry=1;f.scale.setScalar(1);if(k>=1)jump=0;
  const pr=ss(c.launch-.16,c.launch-.04,t)*(1-ss(c.launch-.04,c.launch+.08,t));f.scale.set(1+.1*pr,1-.16*pr,1+.1*pr)}
 else{const t0=c.launch+.12,d=.75,k=cl((t-t0)/d);P.set(c.px,0,c.pz);
  const h=c.th?new V3(c.px*.95,0,6.4+c.k*.1):c.home;f.position.lerpVectors(P,h,ss(0,1,k));f.rotation.y=k<1?Math.PI*(1-ss(.8,1,k)):c.hy;walk=k<1?1:0;f.scale.setScalar(1);f.position.y=Math.abs(Math.sin(k*Math.PI*3))*.25*(k<1);wave=k>=1?1:0;
  if(c.th){const j=cl((t-c.th)/.7);if(j>0){const e=ss(0,1,j);f.position.lerpVectors(h,c.home,e);f.position.y=mix(0,c.home.y,1-Math.pow(1-j,2.2))+Math.sin(j*Math.PI)*1.6;f.rotation.y=j<1?j*6.283:0}}
  if(k>=1&&t>t0+d&&(!c.th||t<c.th||t>c.th+.7)){const am=t>DROP?.85:.22;const ph=((t/B+(t>DROP?(c.j>.5?.5:0):c.j))%1);f.position.y+=am*4*ph*(1-ph)*(.6+.4*c.j)}}
 const s=Math.sin(t*26+c.j*6)*.75*walk;u.ll.rotation.x=s;u.lr.rotation.x=-s;
 if(carry){u.al.rotation.x=u.ar.rotation.x=-Math.PI+.05;u.al.rotation.z=.12;u.ar.rotation.z=-.12}
 else{const cheer=t>DROP?1:(wave?.45:0);const sw=Math.sin(t*2*Math.PI/B+c.j*6)*.35;u.al.rotation.x=mix(-s,-2.8+sw,cheer);u.ar.rotation.x=mix(s,-2.8-sw,cheer);u.al.rotation.z=-.25*cheer;u.ar.rotation.z=.25*cheer}}
function render(t){
 const night=ss(DROP-.05,DROP+.55,t);paintBg(night);floorM.opacity=mix(.3,.45,night);
 S.environmentIntensity=mix(.62,.4,night);sun.intensity=mix(2.1,2.0,night);
 // camera
 const c0=ss(0,1.0,t),c1=ss(2.1,3.2,t),c2=ss(DROP-.4,DROP+1.1,t);
 let dist=mix(mix(47,48.5,c0),52,c1);dist=mix(dist,50,c2);if(LK)dist/=mix(1,.86,c1);const pitch=mix(mix(.12,.14,c0),mix(.3,.27,c2),c1),yaw=mix(.12,mix(-.035,.035,ss(W0,DROP,t)),c1)*(1-c2)+c2*mix(.035,-.07,ss(DROP,END,t));
 const ty=mix(4.1,mix(5.1,5.45,c2),c1)+(LK?mix(-.3,mix(-1.15,.35,c2),c1):0),sh=Math.max(0,1-Math.abs(t-T_HIT-.13)/.45)*(t>T_HIT+.12?1:0)+Math.max(0,1-Math.abs(t-W0+.2)/.3)*.7*(t>W0-.3)+Math.max(0,1-(t-DROP)/.4)*(t>DROP)*.7;
 cam.position.set(Math.sin(yaw)*Math.cos(pitch)*dist,ty+Math.sin(pitch)*dist,Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(Math.sin(t*71)*.16*sh,ty+Math.sin(t*93)*.2*sh,0);
 // old bricks
 const f=cl(t*60,0,NF-1.001),i0=f|0,k=f-i0;
 const get=(id,p,q)=>{const a=rec[i0][id],b=rec[i0+1][id];p.set(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k));q.set(a[3],a[4],a[5],a[6]).slerp(Q2.set(b[3],b[4],b[5],b[6]),k)};
 O.scale.set(1,1,1);for(const {m,ids} of inst){ids.forEach((id,n)=>{const o=old[id];get(id,O.position,O.quaternion);const e=cl((t-2.1-o.pd)/.45);if(e>0){const g=ss(0,1,e);O.position.lerp(o.pile,g);O.position.y+=Math.sin(e*Math.PI)*3.2;O.quaternion.slerp(o.pq,g)}if(o.dst&&t>o.tl-.6){const u=cl((t-o.tl+.6)/.6),g=u*u*(3-2*u);O.position.lerpVectors(o.pile,P.set(o.dst.x,PY+o.dst.y,0),g);O.position.y+=Math.sin(u*Math.PI)*2.4+(1-u)*0;O.quaternion.copy(o.pq).slerp(Q.identity(),g)}O.updateMatrix();m.setMatrixAt(n,O.matrix)});m.instanceMatrix.needsUpdate=true}
{const up=ss(2.35,2.65,t),e=cl((t-(W0-.3)+.4)/.4),y=(1-e*e)*18,a=t-(W0-.3),q=a>0&&a<.3?Math.sin(a/.3*Math.PI)*.05:0;ped.visible=e>0;ped.position.set(0,PH/2+y,0);ped.scale.set(1+q*.3,1-q,1);if(t<2.65)pl.position.set(0,.15,-up*30);else pl.position.set(0,PH+.15+y-q*PH/2,0);pl.visible=t<2.65||e>0}
 const bp=ballPos(t);ballM.position.copy(bp);ballM.visible=cable.visible=t<2.35;const bp2=ball2Pos(t);ballM2.position.copy(bp2);ballM2.visible=cable2.visible=t>1.3&&t<2.36;
 for(const[c,b,pv]of[[cable,bp,PIV],[cable2,bp2,new V3(0,30,-1)]]){P.copy(pv).sub(b);c.scale.y=P.length();c.position.copy(b).addScaledVector(P,.5);c.quaternion.setFromUnitVectors(new V3(0,1,0),P.normalize())}
 // companies
 for(const c of comp){pose(c,t);const w=waveT(c.w);c.g.visible=c.f.visible;if(!c.g.visible)continue;const s=c.slot;
  if(t<c.launch){c.g.position.copy(c.f.position);c.g.position.y+=1.62*c.f.scale.y+c.sc*.5+Math.abs(Math.sin((t-w)*12))*.06*(t<w+.5);c.g.position.z+=.1;c.g.scale.setScalar(c.sc);c.g.rotation.set(-.14,c.f.rotation.y*.35+yaw*.8,Math.sin((t-w)*5+c.k)*.025)}
  else if(t<c.land){const e=(t-c.launch)/.45,g=e*e*(3-2*e);P.set(c.px,1.62+c.sc*.5,c.pz);P2.set(s.x,s.y,s.z);c.g.position.lerpVectors(P,P2,g);c.g.position.y+=Math.sin(Math.pow(e,.8)*Math.PI)*3.2;c.g.position.z+=Math.sin(e*Math.PI)*3;c.g.scale.setScalar(mix(c.sc,1,g));c.g.rotation.set(-.14*(1-g),0,-c.side*Math.sin(e*Math.PI)*.7)}
  else{const q=Math.max(0,1-(t-c.land)/.16);c.g.position.set(s.x,s.y,s.z);c.g.rotation.set(0,0,0);c.g.scale.set(1+.14*q,1-.16*q,1+.14*q);
   if(t>DROP){const d=t-DROP-.1-(s.x+5+s.y)*.035;const q2=d>0&&d<.3?Math.sin(d/.3*Math.PI):0;c.g.position.z=s.z+q2*.45}}}
 // fireworks
 let li=0;const LC=new THREE.Color('#fff');fwP.visible=conf.visible=t>=DROP-.01;
 if(fwP.visible){let n=0;FW.forEach(F=>{const a=t-F.t;if(a>=0&&a<1.8){const l=Math.exp(-a*3.2);if(l>li){li=l;LC.copy(F.cc)}}
  for(let i=0;i<NP;i++)for(let j=0;j<TR;j++){const q=a-j*.028;const o=n*3;n++;if(a<0||q<0||a>1.75){fcA[o]=fcA[o+1]=fcA[o+2]=0;fp[o+1]=-99;continue}
   const e=F.r*(1-Math.exp(-q*3.4)),d=F.d[i];fp[o]=F.x+d[0]*e;fp[o+1]=F.y+d[1]*e-q*q*.9;fp[o+2]=-9+d[2]*e*.5;
   let br=(1-j/TR)*Math.pow(1-a/1.75,1.2)*1.25;if(a>.9)br*=.55+.45*Math.sin(i*7+t*60);const wh=Math.max(0,1-a*2.6);fcA[o]=(F.cc.r+wh)*br;fcA[o+1]=(F.cc.g+wh)*br;fcA[o+2]=(F.cc.b+wh)*br}});
  fwG.attributes.position.needsUpdate=fwG.attributes.color.needsUpdate=true;
  cf.forEach((c,i)=>{const a=Math.max(0,t-DROP-c.d);const dr=1.1,ex=(1-Math.exp(-dr*a))/dr;O.position.set(c.s*8.5+c.vx*ex,1+(c.vy+7/dr)*ex-7/dr*a,c.z+c.vz*ex);if(O.position.y<.06){O.position.y=.06;O.rotation.set(0,c.r,0)}else O.rotation.set(a*c.r,c.a+a*3,a*c.r*.7);O.scale.setScalar(a>0?1:0);O.updateMatrix();conf.setMatrixAt(i,O.matrix)});conf.instanceMatrix.needsUpdate=true}
 fl.intensity=li*40;fl.color.copy(LC);
 R.render(S,cam);
 // text
 const show=(id,a,b,y=50)=>{const e=el(id),i=cl((t-a)/.28),o=cl((t-b)/.18);e.style.opacity=i>0&&o<1?(1-o)*cl(i*2):0;e.style.transform=`translateY(${(1-outBack(i))*y-o*40}px) scale(${mix(.86,1,outBack(i))})`};
 show('h1',-.3,2.3);show('h2',T_HIT+.13,2.3,90);show('m',W0+.08,DROP-.8);
 const n=comp.filter(c=>t>=waveT(c.w)+.1+c.k*.07).length;el('n').textContent=Math.max(1,n);el('s').textContent=n>1?'entreprises':'entreprise';
 const lt=Math.max(-9,...comp.map(c=>waveT(c.w)+.1+c.k*.07).filter(x=>x<=t));el('n').style.transform=`scale(${1+.1*Math.max(0,1-(t-lt)/.14)})`;
 show('f1',DROP+.02,99,120);show('f3',DROP+.9,99,60);el('fl').style.opacity=Math.max(0,1-(t-DROP)/.22)*(t>=DROP)*.75}
window.seek=render;render(0);window.ready=true;
