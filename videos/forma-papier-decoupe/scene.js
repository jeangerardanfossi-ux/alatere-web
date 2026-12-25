// Papier découpé : window.renderAt(t) dessine l'instant t (0 à 45 s) dans #out, 1080 x 1920.
const W=1080,H=1920,out=document.getElementById('out'),g=out.getContext('2d',{willReadFrequently:true});
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},back=x=>{x=clamp(x);const c=1.5;return 1+(c+1)*(x-1)**3+c*(x-1)**2},eo=x=>1-(1-clamp(x))**3;
const rnd=s=>{let a=s*7919+13;return()=>{a=(a*16807+11)%2147483647;return a/2147483647}};
const mk=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';f&&f(x,w,h);return c};
const C={navy:'#1d2a56',cream:'#fbf4e4',orange:'#dd6420',teal:'#1f7f74',green:'#6a9a35',gold:'#dfa32c',blue:'#2c7da0',rose:'#c23a5f',violet:'#7a4a9a'};
const B=60/112,ST=[10,19.5,29,38.5,48,57.5,68].map(x=>x*60/140) /* arrivée en avion avant ST[0] ; temps de la musique à 140 */,MID=64*B,END=72*B;

/* ---------- pièces ---------- */
const load=u=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=u});
const M=await(await fetch('/art/meta.json')).json(),A={},DK={};
await Promise.all([600,700,800].map(w=>document.fonts.load(`${w} 40px Poppins`)));
const paper=await load('/art/papier.jpg'),logo=await load('/logo.webp');
await Promise.all(Object.keys(M).map(async n=>{A[n]=await load(`/art/${n}.webp`);const i=A[n];DK[n]=mk(i.width>>1,i.height>>1,(x,w,h)=>{x.drawImage(i,0,0,w,h);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(24,28,84,.86)';x.fillRect(0,0,w,h)})}));
// feuille froissée teintée
const sheet=(col,w=W,h=H,sc=1.25,k=1,ox=0,oy=0)=>mk(w,h,x=>{x.fillStyle=col;x.fillRect(0,0,w,h);x.globalCompositeOperation='multiply';x.globalAlpha=k;x.filter='brightness(1.22) contrast(1.25)';for(let i=0;i*1920*sc<w+ox;i++)for(let j=0;j*1920*sc<h+oy;j++){x.save();x.translate(i*1920*sc-ox+(i%2?1920*sc:0),j*1920*sc-oy+(j%2?1920*sc:0));x.scale(i%2?-sc:sc,j%2?-sc:sc);x.drawImage(paper,0,0);x.restore()}});
const SKY=['#3d3a92','#34509c','#2a6f94','#6a4a9e','#4f7fc0','#27506e','#8a3d5c','#2b2f7a','#f8efdc'].map((c,i)=>sheet(c,W,H,1.25,i==8?.5:.95,i*170,i*90));

// dessine une pièce : x centre, y pied, h hauteur, u dépliage 0..1, dk assombrissement
function piece(n,x,y,h,o={}){const m=M[n],im=A[n],k=h/m.h,u=o.u??1;if(u<=.01||h<2)return;const w=im.width*k,hh=im.height*k,mm=m.m*k,dk=o.dk||0;g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);if(o.flip)g.scale(-1,1);if(o.sx)g.scale(o.sx,1);
 const a0=g.globalAlpha,draw=(sy,sh,dy,dh,d)=>{g.drawImage(im,0,sy*im.height,im.width,sh*im.height,-w/2,dy,w,dh);if(d>.01){const D=DK[n];g.globalAlpha=a0*clamp(d);g.drawImage(D,0,sy*D.height,D.width,sh*D.height,-w/2,dy,w,dh);g.globalAlpha=a0}};
 if(u>=.999&&u<=1.001)draw(0,1,mm-hh,hh,dk);
 else{// accordéon : chaque bande se redresse
  const N=o.N||6,e=u>1?u:Math.sin(clamp(u)*Math.PI/2);let yy=mm*e;for(let i=N-1;i>=0;i--){const bh=hh/N*e;yy-=bh;const q=1-clamp(u);g.save();g.transform(1,0,(i%2?1:-1)*q*.5,1,-(i%2?1:-1)*q*.5*(yy+bh/2),0);draw(i/N,1/N,yy,bh+.7,dk+(i%2?.75:.1)*q);g.restore()}}
 g.restore()}

/* ---------- cycliste ---------- */
const KC=.563;
function rider(x,y,t,o={}){const s=(o.s||1)*KC,L=o.throw||0,im=A.dos,m=M.dos,bob=Math.sin(t*9.4)*4*s/KC,sway=Math.sin(t*4.7)*.022;
 g.save();g.translate(x,y+Math.abs(bob)*.4);g.rotate(sway+(o.rot||0));
 // retournement de la feuille entre « de dos » et « lance »
 const f=Math.cos(L*Math.PI);g.scale(Math.max(.03,Math.abs(f)),1);
 if(f<0){piece('lance',(o.lx||28)*s,0,M.lance.h*s,{rot:-.03+Math.sin(t*9)*.012});g.restore();return}
 g.scale(s,s);const P=m.m,ox=-(m.cx+P),oy=-(m.h+P),hip=m.hip+P,ph=t*4.7,xl=m.l[1]+P,xr=m.r[0]+P-6,part=(sx,sw,sy,sh,ky)=>g.drawImage(im,sx,sy,sw,sh,ox+sx,oy+hip+(sy-hip)*ky,sw,sh*ky);
 const hb=im.height-hip;part(0,xl+1,hip,hb,1-.17*(.5-.5*Math.cos(ph)));part(xr-1,im.width-xr+1,hip,hb,1+.2*(.5-.5*Math.cos(ph)));part(xl,xr-xl,hip,hb,1);
 g.drawImage(im,0,0,im.width,hip+1,ox,oy+bob*1.1,im.width,hip+1);g.restore()}
function side(x,y,h,t,o={}){const m=M.profil,k=h/m.h;g.save();g.translate(x,y);g.rotate((o.rot||0)+Math.sin(t*4.7)*.008);
 // rayons qui tournent, vus entre ceux de la pièce
 for(const[wx,wy,r]of m.wheels){g.save();g.translate((wx-m.w/2)*k,(wy-m.h)*k);g.rotate(t*6.5);g.strokeStyle='rgba(24,28,70,.75)';g.lineWidth=5*k;g.beginPath();for(let i=0;i<7;i++){const a=i/7*6.283;g.moveTo(0,0);g.lineTo(Math.cos(a)*r*.93*k,Math.sin(a)*r*.93*k)}g.stroke();g.restore()}
 piece('profil',0,Math.sin(t*9.4)*-1.5,h);g.restore()}

/* ---------- vue subjective : sol en perspective ---------- */
const GX=2400,GL=7,GN=2048;
function groundTex(kind){const pal={pont:['#a87a52','#a87a52'],rue:['#565d88','#e6e9f4'],place:['#4b4f86','#d9d6ee']}[kind],P=sheet('#ffffff',1400,GN,.7,.9),X=v=>(v/GX+1)*700;return mk(1400,GN,(x,w,h)=>{const r=rnd(5);
 if(kind==='pont'){x.fillStyle='#2f69a8';x.fillRect(0,0,w,h);for(let i=0;i<240;i++){x.fillStyle=['#4d8cc4','#235489','#79b0d8','#f0c878'][r()*4|0];x.globalAlpha=.55;x.fillRect(r()*w,r()*h,30+r()*90,5+r()*7)}x.globalAlpha=1;x.fillStyle=C.cream;x.fillRect(X(-800),0,X(800)-X(-800),h);x.fillStyle=pal[0];x.fillRect(X(-770),0,X(770)-X(-770),h);for(let y=0;y<h;y+=32){x.fillStyle=`rgba(${r()<.5?'70,38,20':'255,226,180'},${.08+r()*.16})`;x.fillRect(X(-770),y,X(770)-X(-770),30);x.fillStyle='rgba(60,30,20,.5)';x.fillRect(X(-770),y,X(770)-X(-770),3)}x.fillStyle=C.cream;for(const v of[-60])x.fillRect(X(v),0,16,h)}
 else{x.fillStyle=pal[1];x.fillRect(0,0,w,h);x.fillStyle='#aeb5d4';for(let y=0;y<h;y+=146){x.fillRect(0,y,w,4)}for(const v of[-1500,-1150,1150,1500])x.fillRect(X(v),0,4,h);x.fillStyle='#8f97c0';x.fillRect(X(-830),0,X(830)-X(-830),h);x.fillStyle=C.cream;x.fillRect(X(-805),0,X(805)-X(-805),h);x.fillStyle=pal[0];x.fillRect(X(-790),0,X(790)-X(-790),h);
  for(let y=0;y<h;y+=292){x.fillStyle='rgba(20,20,50,.35)';x.fillRect(X(-10)+3,y+8,14,150);x.fillStyle='#f3c74e';x.fillRect(X(-10),y,14,150)}
  x.fillStyle=C.cream;for(let v=-760;v<760;v+=190)x.fillRect(X(v),1500,30,190)}
 x.globalCompositeOperation='multiply';x.drawImage(P,0,0)})}
const GT={pont:groundTex('pont'),rue:groundTex('rue'),place:groundTex('place')};
const PG=640; // hauteur du sol sous l'horizon à d=1
function ground(tex,hy,z,u=1){const T=GT[tex];let y=hy+4;while(y<H){const st=y<hy+500?1:2,d=PG/(y-hy),d2=PG/(y+st-hy);let v=(((d2+z)%GL)+GL)%GL/GL*GN,sh=clamp((d-d2)/GL*GN,1,GN);if(v+sh>GN)sh=Math.max(1,GN-v);const w=2*GX/d2;
  // le sol se déroule depuis le spectateur
  if((H-y)/(H-hy)<u)g.drawImage(T,0,GN-v-sh,1400,sh,W/2-w/2,y,w,st+.6);y+=st}}
const pj=(hy,X,d,Y=0)=>[W/2+X/d,hy+(PG-Y)/d];

/* ---------- journaux ---------- */
const NEWS=[['Automatisation','gestion de fichiers',C.blue],['Automatisation','gestion des emails',C.orange],['Automatisation','réseaux sociaux',C.rose],['Automatisation','publicité en ligne',C.gold],['Automatisation',"de l'apprentissage de langues",C.teal],['Automatisation','des infomerciales du BNI','#b8232f'],['Automatisation','de la prospection',C.violet],['Automatisation','de votre vie',C.green]];
function icon(x,i,c){x.strokeStyle=x.fillStyle=c;x.lineWidth=.09;x.lineCap=x.lineJoin='round';const P=(...p)=>{x.beginPath();p.forEach((q,j)=>x[j?'lineTo':'moveTo'](...q))};
 if(i==0){P([-.6,-.4],[-.15,-.4],[0,-.22],[.6,-.22],[.6,.45],[-.6,.45]);x.closePath();x.fill()}
 if(i==1){x.strokeRect(-.6,-.4,1.2,.8);P([-.6,-.38],[0,.1],[.6,-.38]);x.stroke()}
 if(i==2){x.beginPath();x.moveTo(0,.52);x.bezierCurveTo(-1,-.1,-.5,-.78,0,-.28);x.bezierCurveTo(.5,-.78,1,-.1,0,.52);x.fill()}
 if(i==3){P([-.55,-.16],[-.2,-.16],[.4,-.5],[.4,.42],[-.2,.12],[-.55,.12]);x.closePath();x.fill();P([-.3,.12],[-.18,.52]);x.lineWidth=.16;x.stroke();x.lineWidth=.09;x.beginPath();x.arc(.42,-.04,.24,-.9,.9);x.stroke()}
 if(i==4){x.beginPath();x.roundRect(-.62,-.5,1.24,.8,.14);x.stroke();P([-.3,.3],[-.36,.6],[0,.3]);x.stroke();x.font='800 .5px Poppins';x.textAlign='center';x.fillText('Hi!',0,.08)}
 if(i==5){x.beginPath();x.arc(0,.1,.5,0,7);x.stroke();P([0,.1],[.22,-.14]);x.stroke();P([0,-.42],[0,-.6]);x.stroke();P([-.16,-.62],[.16,-.62]);x.stroke()}
 if(i==6){x.beginPath();x.arc(-.1,-.1,.45,0,7);x.stroke();P([.24,.24],[.6,.6]);x.lineWidth=.16;x.stroke();x.beginPath();x.arc(-.1,-.24,.13,0,7);x.fill();x.beginPath();x.arc(-.1,.17,.24,Math.PI,0);x.closePath();x.fill()}
 if(i==7){x.beginPath();x.arc(0,0,.28,0,7);x.fill();for(let k=0;k<8;k++){const a=k*.7854;P([Math.cos(a)*.42,Math.sin(a)*.42],[Math.cos(a)*.62,Math.sin(a)*.62]);x.stroke()}}}
const wrap=(x,s,w)=>{const L=[''];for(const q of s.split(' ')){const n=(L.at(-1)+' '+q).trim();if(x.measureText(n).width>w&&L.at(-1))L.push(q);else L[L.length-1]=n}return L};
const NW=680,NH=560,NP=NEWS.map(([a,b,c],i)=>mk(NW+80,NH+80,x=>{x.translate(40,40);const r=rnd(i+2),pth=()=>{x.beginPath();const P=[];for(let k=0;k<=24;k++)P.push([k*NW/24,r()*5]);for(let k=1;k<=18;k++)P.push([NW-r()*4,k*NH/18]);for(let k=23;k>=0;k--)P.push([k*NW/24,NH-r()*6]);for(let k=17;k>0;k--)P.push([r()*4,k*NH/18]);P.forEach((p,j)=>x[j?'lineTo':'moveTo'](...p));x.closePath()};
 pth();x.shadowColor='rgba(12,14,50,.5)';x.shadowBlur=22;x.shadowOffsetX=8;x.shadowOffsetY=14;x.fillStyle='#f6eedb';x.fill();x.shadowColor='transparent';x.save();x.clip();
 x.fillStyle=C.navy;x.textAlign='center';x.font='700 25px Poppins';x.fillText("LE JOURNAL DE L'AN 2027",NW/2,42);x.fillRect(30,56,NW-60,3);x.font='600 15px Poppins';x.textAlign='left';x.fillText('New York, 31 décembre 2026',32,80);x.textAlign='right';x.fillText('Édition spéciale IA',NW-32,80);x.fillRect(30,90,NW-60,1.5);
 x.textAlign='left';x.fillStyle=c;x.font='800 74px Poppins';x.fillText(a,30,168);x.fillStyle=C.navy;x.font='800 64px Poppins';const L=wrap(x,b,NW-56);L.forEach((l,k)=>x.fillText(l,30,240+k*66));
 const y=240+(L.length-1)*66+30,h=NH-y-28;x.fillStyle=c;x.fillRect(32,y,210,h);x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.moveTo(32,y);x.lineTo(242,y);x.lineTo(32,y+h);x.fill();x.save();x.translate(137,y+h/2);x.scale(h*.4,h*.4);icon(x,i,'#fffaf0');x.restore();
 x.fillStyle='#b9b4a6';for(let k=0;k<2;k++)for(let q=y+4;q<y+h-4;q+=17)x.fillRect(264+k*196,q,k&&q>y+h-26?90:178,6);
 x.globalCompositeOperation='multiply';x.globalAlpha=.8;x.filter='brightness(1.28) contrast(1.15)';x.drawImage(paper,i*120,i*90,1100,900,0,0,NW,NH);x.filter='none';x.globalAlpha=1;const G=x.createLinearGradient(NW/2-26,0,NW/2+26,0);G.addColorStop(0,'rgba(80,60,40,0)');G.addColorStop(.48,'rgba(80,60,40,.22)');G.addColorStop(.52,'rgba(255,255,255,0)');G.addColorStop(1,'rgba(80,60,40,0)');x.fillStyle=G;x.fillRect(0,0,NW,NH);x.restore()}));
const // journaux : tableau de départ, délai du lancer, durée tenue (deux journaux dans le tableau du BNI)
NW_=[[0,1.15,1.65],[1,1.15,1.65],[2,1.15,1.65],[3,1.15,1.65],[4,1.15,1.65],[5,.95,2.03],[5,1.3,1.78],[6,1.05,2.2]],TN=NW_.map(([k,d])=>ST[k]+d),HOLD=NW_.map(q=>q[2]),NI=i=>i==6?7:i;
// position tenue de chaque journal, main de départ
const NPOS=[[715,1130,.92],[358,640,.92],[715,1130,.92],[540,560,1],[715,1130,.92],[283,560,.73],[797,585,.73],[715,1130,.92]];
const isP=i=>i%2==0;
function news(i,t,hand){const a=t-TN[i];if(a<0)return;const[X,Y,S]=NPOS[i],e=a-HOLD[i]-.45;if(e>.5)return;let x,y,s,rot,op;const p=eo(a/.5);
 x=lerp(hand[0],X,p);y=lerp(hand[1],Y,p)-Math.sin(p*Math.PI)*170;s=lerp(.16,S,p);rot=(1-p)*-7+Math.sin(t*1.7)*.018-.02;op=back((a-.24)/.34);
 if(e>0){const q=eo(e/.45)*clamp(e/.2);x=lerp(X,74+i*62,q);y=lerp(Y,246,q)-Math.sin(q*3.14)*60;s=lerp(S,.07,q);rot=q*1.2;op=1-ss(0,.2,e)*.9}
 g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);const im=NP[i],hw=im.width/2;op=Math.max(.06,op);
 // moitié gauche puis moitié droite, pliées sur le même axe
 for(const sd of[-1,1]){g.save();g.scale(Math.min(1.03,op),1);g.transform(1,sd*(1-clamp(op))*.35,0,1,0,0);g.drawImage(im,sd<0?0:hw,0,hw,im.height,sd<0?-hw:0,-im.height/2,hw+(sd<0?.5:0),im.height);if(op<.98){g.globalAlpha=(1-op)*(sd<0?.25:.55);g.fillStyle='#1d2350';g.fillRect(sd<0?-hw+40:0,-im.height/2+40,hw-40,im.height-80)}g.restore()}
 g.restore()}

/* ---------- interface ---------- */
const TAG=['Brooklyn Bridge','Statue de la Liberté','Empire State Building','Central Park','Flatiron Building','Petit-déjeuner BNI','Times Square'];
function slip(x,y,w,h,c,k=1){g.save();g.shadowColor='rgba(10,12,44,.45)';g.shadowBlur=14;g.shadowOffsetX=4;g.shadowOffsetY=8;g.fillStyle=c;g.beginPath();g.moveTo(x+2,y);g.lineTo(x+w,y+3);g.lineTo(x+w-3,y+h);g.lineTo(x,y+h-2);g.closePath();g.fill();g.shadowColor='transparent';g.clip();g.globalCompositeOperation='multiply';g.globalAlpha=.4;g.drawImage(paper,x%300,y%300,w*1.4,h*1.4,x,y,w,h);g.restore()}
function hud(i,t){const s=i<0?t:t-ST[i],tag=TAG[i]??'Arrivée aux USA',u=back((s-.55)/.45),o=1-ss(END-.9,END-.4,t);if(o<=0)return;g.save();g.globalAlpha=1;g.translate(0,-(1-o)*320);
 g.font='700 38px Poppins';const w=g.measureText(tag).width+56;if(u>.02){g.save();g.translate(44,150);g.scale(u,1);slip(0,0,w,70,C.cream);g.fillStyle=C.navy;g.textAlign='left';g.fillText(tag,28,48);g.restore()}
 const k=back((t-.7)/.5);if(k>.02){const T=Math.max(0,MID-t),after=t>=MID;g.save();g.translate(W-44,150);g.scale(k,1);slip(-232,0,232,96,after?C.orange:C.cream);g.fillStyle=after?'#fffaf0':T<10?'#c0302a':C.navy;g.textAlign='center';g.font='800 42px Poppins';const n=Math.ceil(T-1e-6),q=x=>String(x).padStart(2,'0');g.fillText(after?`00:00:${q(Math.floor(t-MID))}`:`23:59:${q(60-n)}`,-116,50);g.font='600 20px Poppins';g.fillText(after?'1er janvier 2027':'31 décembre 2026',-116,80);g.restore()}
 for(let j=0;j<8;j++){const v=back((t-.9-j*.07)/.4);if(v<=.02)continue;const on=t-TN[j]-HOLD[j]-.85,b=on>0?1+.5*Math.exp(-on*7)*Math.cos(on*16):1;g.save();g.translate(74+j*62,262);g.scale(v*b,v*b);slip(-26,-26,52,52,on>0?NEWS[j][2]:'#c9cde2');g.scale(20,20);icon(g,j,on>0?'#fffaf0':'#7f86ab');g.restore()}
 g.restore()}

/* ---------- décors ---------- */
const SP=.95; // vitesse d'avance (unités de profondeur par seconde)
const R0=rnd(9),FLK=[...Array(70)].map(()=>[R0()*W,R0()*H,5+R0()*13,60+R0()*130,R0()*6]);
function snow(t,k=1,cx=0,cy=0){for(const[x,y,r,v,a]of FLK){const yy=(y+t*v)%(H+60)-30,xx=x+Math.sin(t*.9+a)*40;const q=cx?ss(105,165,Math.hypot(xx-cx,(yy-cy)*.8)):1;if(q<.02)continue;g.save();g.translate(xx,yy);g.rotate(t*.8+a);g.globalAlpha=.92*k*q;g.fillStyle='rgba(16,20,60,.25)';hex(r,3,4);g.fillStyle='#fffdf6';hex(r,0,0);g.restore()}}
const hex=(r,x,y)=>{g.beginPath();for(let i=0;i<6;i++)g[i?'lineTo':'moveTo'](x+Math.cos(i*1.047)*r*(i%2?.8:1),y+Math.sin(i*1.047)*r);g.fill()};
const glow=(x,y,r,c,a)=>{const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,c);G.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalCompositeOperation='lighter';g.globalAlpha=a;g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r);g.restore()};
function sky(s,t,o={}){const u=back((s-.25)/.6);if(o.moon){const[x,y,h]=o.moon;glow(x,y-h/2,h*1.5,'#ffe9b0',.28*clamp(u));piece('lune',x,y+(1-u)*-500,h,{rot:.03*Math.sin(t)})}
 (o.clouds||[]).forEach(([n,x,y,h,v],i)=>{const e=eo((s-.2-i*.09)/.7),sd=x>540?1:-1;piece('nuage'+n,x+sd*(1-e)*700+v*s,y+Math.sin(t*1.2+i)*5,h,{flip:i%2})})}
// props en perspective, du plus loin au plus près ; le cycliste est à d=1
function street(s,t,hy,P,who){const L=P.map(p=>({p,d:p.z-SP*s*(p.v??1)})).filter(q=>q.d>.3&&q.d<14).sort((a,b)=>b.d-a.d);let done=false;const go=()=>{done=true;who()};for(const{p,d}of L){if(!done&&d<1)go();const u=back((s-(p.t??.25+.05*Math.max(0,9-d)))/.6),[x,y]=pj(hy,p.X,d,p.Y||0);if(x<-700||x>W+700)continue;g.save();g.globalAlpha=clamp((d-.3)/.2);piece(p.n,x,y,p.h/d,{u,flip:p.f,dk:p.nd?.04:clamp((d-1.6)*.05,0,.45),rot:p.sw?Math.sin(t*1.3+p.z)*p.sw:0});g.restore();p.after&&p.after(x,y,d,u)}if(!done)go()}
const lat=(s,i)=>{i=NI(i);const a=ST[Math.min(i,6)]+s-TN[i];return -245*ss(-.75,-.1,a)*(1-ss(HOLD[i]+.3,HOLD[i]+.95,a))};
function hero(i,t,s){const a=t-TN[NI(i)],th=ss(-.42,-.3,a)*(1-ss(.18,.3,a)),e=eo((s-.35)/.75),x=540+lat(s,i),y=1662+(1-e)*760;g.save();g.fillStyle='rgba(16,16,50,.3)';g.beginPath();g.ellipse(x+14,y-6,120*e,20,0,0,7);g.fill();g.restore();rider(x,y,t,{throw:th});return[x+175,y-820]}
const lamps=(n,X,h,z0,dz,k,o={})=>[...Array(k)].flatMap((_,i)=>[{n,X:-X,z:z0+i*dz,h,...o},{n,X,z:z0+i*dz+dz/2,h,...o}]);
let hand=[540,900];

const SC=[
/* 1 Brooklyn Bridge */(s,t)=>{const hy=1022;sky(s,t,{moon:[850,560,190],clouds:[[1,180,620,150,9],[2,930,790,130,-8],[3,80,880,110,6]]});
 piece('ville1',540,hy+20,250*1.5,{u:back((s-.3)/.6),dk:.3});piece('ville2',560,hy+30,560,{u:back((s-.45)/.6),dk:.1});ground('pont',hy,s*SP,eo((s+.1)/.7));
 const z=s*SP;
 // câbles et suspentes en bandes de papier
 const u=eo((s-.5)/.8),rail=(f)=>{for(const sd of[-1,1]){for(let k=14;k>=0;k--){const d=k*.62+.62-(z%.62);if(d<.34||d>8)continue;const Y=x=>150+2300*Math.pow(clamp((x+z-1.2)/7.2),2.1)*(1)+260,[x0,y0]=pj(hy,sd*785,d),[x1,y1]=pj(hy,sd*785,d,Math.min(Y(d),2600)*u),[x2,y2]=pj(hy,sd*785,d,118*u);g.lineCap='round';for(const[c,o]of[['rgba(20,20,60,.35)',5],['#f2e2c4',0]]){g.strokeStyle=c;g.lineWidth=9/d;g.beginPath();g.moveTo(x0+o,y0+o);g.lineTo(x1+o,y1+o);g.stroke();const d2=d+.62,[xa,ya]=pj(hy,sd*785,d2,118*u),[xb,yb]=pj(hy,sd*785,d2,Math.min(Y(d2),2600)*u);g.lineWidth=16/d;g.beginPath();g.moveTo(x2+o,y2+o);g.lineTo(xa+o,ya+o);g.stroke();g.strokeStyle=o?c:'#d9b98c';g.lineWidth=30/d;g.beginPath();g.moveTo(x1+o,y1+o);g.lineTo(xb+o,yb+o);g.stroke()}g.fillStyle='#fff0b8';g.beginPath();g.arc(x1,y1,14/d*u,0,7);g.fill()}}};
 street(s,t,hy,[{n:'pont',X:0,nd:1,z:9.6,h:5200,t:.7,dkk:1}],()=>{});rail();
 street(s,t,hy,[...lamps('lampe',700,820,1.7,1.9,5,{t:1})],()=>{hand=hero(0,t,s)})},
/* 2 Statue de la Liberté */(s,t)=>{sky(s,t,{moon:[215,1010,150],clouds:[[2,150,1130,130,10],[1,930,700,150,-10],[3,890,1010,120,-6]]});
 const e=x=>back((s-x)/.65);piece('ville1',420-s*14,1235,330,{u:e(.35),dk:.35});piece('ville1',1200-s*14,1235,330,{u:e(.42),dk:.35,flip:1});
 for(const[n,y,h,p,d,x0]of[['vague2',1330,250,26,.5,200],['vague1',1380,270,50,.62,-80]]){const vw=M[n].w*h/M[n].h-5;for(let k=0;k<3;k++)piece(n,x0+k*vw-s*p+Math.sin(t*1.5+d*9)*12,y+Math.sin(t*2+d*7)*9,h,{u:e(d),dk:.12,flip:k%2});
  if(d<.6){const lx=590+ss(1.0,1.9,s)*270-s*6;glow(lx,560,420,'#ffd98a',.32*clamp(e(.8)));piece('liberte',lx,1345,1010,{u:e(.62),N:8});const[fx,fy]=[lx-150,372];glow(fx,fy,120+Math.sin(t*13)*12,'#ffb84a',.75*clamp(e(1)));piece('voilier',930-s*36,1350+Math.sin(t*1.8)*8,230,{u:e(.8),rot:Math.sin(t*1.5)*.05})}}
 piece('ferry',150+s*62,1405+Math.sin(t*1.6)*8,235,{u:e(.85),rot:Math.sin(t*1.3)*.02,flip:1});
 for(let k=0;k<3;k++)piece('vague2',100+k*(M.vague2.w*280/M.vague2.h-5)-s*95+Math.sin(t*1.7)*14,1500+Math.sin(t*2.1+2)*9,280,{u:e(.72),flip:k%2});
 quay(s,t,'#d9c4a0','#8d6d58',1488,eo((s-.3)/.6));for(let k=0;k<4;k++)piece('lampe',210+k*620-s*250,1545,700,{u:e(.9+k*.08)});profile(1,t,s)},
/* 3 Empire State Building */(s,t)=>{const hy=1022;sky(s,t,{moon:[880,560,170],clouds:[[3,170,640,150,9],[1,960,820,130,-8]]});
 piece('ville2',300,hy+40,520,{u:back((s-.3)/.6),dk:.42});piece('ville1',820,hy+30,360,{u:back((s-.35)/.6),dk:.42,flip:1});ground('rue',hy,s*SP+3.2,eo((s+.1)/.7));
 street(s,t,hy,ESBP,()=>{hand=hero(2,t,s)})},
/* 4 Central Park */(s,t)=>{const e=x=>back((s-x)/.65);sky(s,t,{moon:[860,640,180],clouds:[[1,170,640,150,10],[2,900,850,130,-9]]});
 piece('ville2',300-s*10,1110,600,{u:e(.3),dk:.3});piece('esb',820-s*12,1130,760,{u:e(.42),dk:.28});piece('ville2',1240-s*10,1110,520,{u:e(.36),dk:.35,flip:1});
 [['sapin',40,470],['arbre',230,430],['sapin',420,380],['arbre',690,400],['sapin',860,470],['arbre',1060,460],['sapin',1240,480],['sapin',1420,440]].forEach(([n,x,h],k)=>piece(n,x-s*34,1165,h,{u:e(.5+k*.04),dk:.2,flip:k%2}));
 snowBank(1130,1400,'#dfe6f6',s*.5,eo((s-.35)/.6));piece('bow',560-s*46,1240,300*1.15,{u:e(.65)});piece('patinoire',560-s*60,1435,330*1.18,{u:e(.72),N:4});piece('noel',160-s*70,1420,690,{u:e(.85)});[...Array(9)].forEach((_,k)=>{});
 snowBank(1400,1500,'#f1f4fb',s*1.4,eo((s-.4)/.6));quay(s,t,'#f3f5fb','#7a86b4',1488,eo((s-.3)/.6),1);piece('caleche',1500-s*265,1555,400,{u:e(.9),rot:Math.sin(t*9)*.006,flip:1});for(let k=0;k<4;k++){piece('lampadaire',330+k*700-s*250,1545,640,{u:e(.95+k*.07)});piece('banc',560+k*700-s*250,1552,150,{u:e(1+k*.07)})}profile(3,t,s)},
/* 5 Flatiron */(s,t)=>{const hy=1022;sky(s,t,{moon:[190,620,170],clouds:[[2,900,600,150,-9],[3,130,860,120,8],[1,960,860,120,-6]]});
 piece('ville1',540,hy+30,420,{u:back((s-.3)/.6),dk:.42});ground('rue',hy,s*SP+1.4,eo((s+.1)/.7));street(s,t,hy,FLP,()=>{hand=hero(4,t,s)})},
/* 6 BNI */(s,t)=>{const e=x=>back((s-x)/.65),z=1+.035*ss(0,4.8,s);sky(s,t,{moon:[900,460,150],clouds:[[3,170,470,140,8]]});piece('ville2',540-s*8,900,560,{u:e(.3),dk:.3});piece('esb',250-s*8,900,560,{u:e(.4),dk:.25});
 g.save();g.translate(540,1420);g.scale(z,z);g.translate(-540,-1420);glow(540,1150,700,'#ffd080',.25*clamp(e(.9)));piece('brique1',-60,1395,1270,{u:e(.5)});piece('brique2',1140,1395,1230,{u:e(.55)});piece('bni',540,1440,1085,{u:e(.65),N:7});
 // la trotteuse du chrono et les applaudissements
 if(s>1.4){const k=1440-1085+(1155/1.413*1.0)*0;}g.restore();
 quay(s,t,'#e6e9f4','#5a6190',1488,eo((s-.3)/.6),1);[['lampe',-20,690],['noel',1010,560]].forEach(([n,x,h],k)=>piece(n,x+60-s*20,1550,h,{u:e(.95+k*.1)}));profile(5,t,s)},
/* 7 Times Square */(s,t)=>{const hy=1022,a=t-MID;sky(s,t,{clouds:[[2,180,560,130,6],[3,930,600,120,-6]]});
 piece('ville2',540,hy+30,520,{u:back((s-.3)/.6),dk:.4});const v=ss(0,5.4,s),z=Math.min(s,5.4);ground('place',hy,z*SP*.9,eo((s+.1)/.7));
 tower(s,t,hy,v);street(z,t,hy,TSP,()=>{hand=hero(6,t,s)});if(a>0)fire(a,t);big27(s,hy,v,a);if(a>-.05)party(a,t);countdown(t)}];

const ESBP=[{n:'esb',X:-160,nd:1,z:12.4,h:9300,t:.55,v:.8,after:(x,y,d,u)=>glow(x,y-9300/d*.86,300,'#ffdf90',.4*clamp(u))},
 ...[2.2,3.3,4.4,5.5,6.6,7.7].flatMap((z,i)=>[{n:i%2?'brique1':'brique2',X:-1290-i*30,z,h:2700,f:!(i%2)},{n:i%2?'brique2':'brique1',X:1290+i*30,z:z+.3,h:2700}]),
 ...lamps('lampe',900,900,1.6,1.6,4),{n:'taxid',X:470,z:3.4,h:470,v:.55},{n:'taxif',X:-480,z:7.4,h:470,v:1.55},{n:'taxif',X:-470,z:11.5,h:470,v:1.7},{n:'vapeur',X:-420,z:3.9,h:760},{n:'hotdog',X:1010,z:2.7,h:640},{n:'noel',X:-1000,z:4.6,h:1000}];
const FLP=[{n:'flatiron',X:60,nd:1,z:9.2,h:6100,t:.55,v:.72},...[2.1,3.2,4.3].flatMap((z,i)=>[{n:i%2?'brique2':'brique1',X:-1330,z,h:2500},{n:i%2?'brique1':'brique2',X:1330,z:z+.4,h:2500,f:1}]),
 ...lamps('lampe',900,900,1.9,1.7,3),{n:'taxif',X:-470,z:5.6,h:470,v:1.6},{n:'taxid',X:500,z:3.1,h:470,v:.6},{n:'taxid',X:430,z:4.9,h:470,v:.7},{n:'hotdog',X:-1010,z:2.9,h:640,f:1},{n:'vapeur',X:300,z:5.4,h:760},{n:'arbre',X:1000,z:3.6,h:1000},{n:'sapin',X:-960,z:4.7,h:900}];
const TSP=[...[7.4,8.6,9.8].flatMap((z,i)=>[{n:'tsg',X:-1180,z:z-.4,h:3500},{n:'tsd',X:1180,z:z-.2,h:3300}]),{n:'tsg',X:-1330,z:6.1,h:3500},{n:'tsd',X:1330,z:6.3,h:3400},{n:'taxid',X:480,z:7.6,h:470,v:.8},...lamps('lampe',1000,900,7,1.6,2),
 ...[6.35,6.9,7.5,8.2,9,10].flatMap((z,i)=>[{n:i%2?'foule1':'foule2',X:-1250+(i%3)*30,z,h:600,sw:.012,t:.8+i*.04},{n:i%2?'foule2':'foule1',X:1250-(i%3)*30,z:z+.1,h:600,sw:.012,t:.82+i*.04,f:1}])];
function tower(s,t,hy,v){const h=lerp(840,1010,v),y=hy+70,u=back((s-.5)/.7),a=t-MID;glow(540,y-h*.7,460,'#6fb4ff',.3*clamp(u));piece('tour',540+h*.018,y,h,{u,N:8});if(u<.95)return;
 // la boule descend le long du mât jusqu'à minuit
 const p=clamp((t-MID+5.35)/5.35),by=lerp(y-h*1.06,y-h*.9,p),bs=lerp(120,150,v);glow(540,by,260,a>0?'#fff0a8':'#ffd27a',.55+.2*Math.sin(t*9));piece('boule',540,by+bs/2,bs,{rot:Math.sin(t*1.2)*.12});
}
function big27(s,hy,v,a){const h=lerp(840,1010,v),y=hy+70;if(a>=0){const k=back(a/.45);g.save();g.translate(540,y-h*.62);g.scale(k,k);g.rotate(-.03);g.font='800 210px Poppins';g.textAlign='center';for(const[c,o]of[['rgba(16,16,60,.5)',10],['#fffaf0',0]]){g.strokeStyle=g.fillStyle=c;g.lineWidth=26;g.lineJoin='round';g.strokeText('2027',o,o*1.4);g.fillText('2027',o,o*1.4)}['2','0','2','7'].forEach((q,j)=>{g.fillStyle=[C.orange,C.gold,C.teal,C.rose][j];const w=['','2','20','202'][j];g.textAlign='left';g.fillText(q,-g.measureText('2027').width/2+g.measureText(w).width,0)});g.restore()}}
function countdown(t){const n=Math.ceil(MID-t-1e-6);if(n>5||n<1)return;const f=1-(MID-t)%1,k=back(f/.28),o=1-ss(.82,1,f);cd(n,.7,540,590,k,o)}
function cd(n,s,x,y,k,o){g.save();g.globalAlpha=o;g.translate(x,y);g.scale(k*s,s);g.rotate(.03);slip(-150,-190,300,350,[C.rose,C.orange,C.gold,C.teal,C.blue][n-1]);g.fillStyle='#fffaf0';g.font='800 300px Poppins';g.textAlign='center';g.fillText(n,0,92);g.restore()}
const FW=[[210,640,520,1,0],[870,560,560,2,.22],[540,420,620,3,.55],[160,900,430,2,1.0],[930,880,470,1,1.3],[380,520,520,3,1.75],[760,700,520,1,2.2],[230,560,560,2,2.65],[850,520,520,3,3.1],[520,640,600,1,3.5]];
function fire(a,t){for(const[x,y,h,n,d]of FW){const q=(a-d)/1.5;if(q<=0||q>=1)continue;const e=eo(q*1.8);g.save();g.globalAlpha=1-ss(.65,1,q);glow(x,y,h*.7,['#ffd27a','#7fe6ff','#ff9a7a'][n-1],.5*(1-q));piece('feu'+n,x,y+h*e/2+q*q*70,h*e,{});g.restore()}}
const R1=rnd(21),CF=[...Array(170)].map(()=>[R1()*W,-R1()*1500,R1()*6,260+R1()*330,[C.orange,C.gold,C.teal,C.rose,C.blue,C.green,'#fffaf0'][R1()*7|0],12+R1()*16]);
function party(a,t){for(const[x,y,p,v,c,r]of CF){const yy=y+a*v+260;if(yy<-30||yy>H+30)continue;g.save();g.translate(x+Math.sin(t*2+p)*46,yy);g.rotate(p+t*2.4);g.scale(1,Math.cos(t*6+p));g.fillStyle=c;g.fillRect(-r/2,-r/3,r,r*.66);g.restore()}
}
function ribbon(a){const k=back((a-.35)/.5)*(1-ss(3.7,4.1,a));if(k>.02){g.save();g.translate(540,1372);g.scale(k,1);g.rotate(-.025);slip(-420,-74,840,148,C.cream);g.fillStyle=C.orange;g.font='800 78px Poppins';g.textAlign='center';g.fillText('Bonne année 2027 !',0,28);g.restore()}}
/* premier plan des vues de profil */
const QT={};function quay(s,t,c1,c2,y,u,snowy){const k=c1+c2,T=QT[k]??=mk(1600,H-y,(x,w,h)=>{x.fillStyle=c1;x.fillRect(0,0,w,h);x.fillStyle='rgba(60,60,110,.22)';for(let i=0;i<8;i++)x.fillRect(i*200,0,4,86);x.fillStyle='#fffaf0';x.fillRect(0,86,w,9);x.fillStyle=c2;x.fillRect(0,95,w,h);x.fillStyle='rgba(16,16,50,.35)';x.fillRect(0,95,w,8);x.fillStyle='#f6d27a';for(let i=0;i<4;i++)x.fillRect(i*400+40,290,210,15);x.globalCompositeOperation='multiply';x.drawImage(sheet('#fff',w,h,.7,.9),0,0)});
 const x=-((s*250)%1600),yy=y+(1-u)*460;g.save();g.shadowColor='rgba(10,12,44,.5)';g.shadowBlur=20;g.shadowOffsetY=-8;g.fillStyle=c1;g.fillRect(0,yy,W,20);g.restore();g.drawImage(T,x,yy);g.drawImage(T,x+1600,yy)}
const SB={};function snowBank(y,y2,c,k,u){const T=SB[y]??=mk(2400,y2-y+120,(x,w,h)=>{x.beginPath();x.moveTo(0,h);for(let i=0;i<=60;i++)x.lineTo(i*40,30+Math.sin(i*.42+y)*16+Math.sin(i*.17)*12);x.lineTo(w,h);x.closePath();x.save();x.shadowColor='rgba(20,24,70,.45)';x.shadowBlur=16;x.shadowOffsetY=-6;x.fillStyle='#fff';x.fill();x.restore();x.clip();x.drawImage(sheet(c,w,h,.9,.9),0,6)});g.drawImage(T,-k*60-60,y-30+(1-u)*600)}
function profile(i,t,s){const e=eo((s-.35)/.8),a=t-TN[i],x=lerp(-420,470,e)+ss(3.6,5,s)*160+Math.sin(t*.9)*14,y=1712,h=670;g.save();g.fillStyle='rgba(16,16,50,.3)';g.beginPath();g.ellipse(x+10,y-4,300,18,0,0,7);g.fill();g.restore();side(x,y,h,t,{rot:-.05*(Math.exp(-((a/.16)**2))+(i==5?Math.exp(-(((t-TN[6])/.16)**2)):0))});hand=[x+150,y-420]}

/* ---------- arrivée aux USA, vue du ciel ---------- */
const AHY=560,ACH=2500,pat=c=>{const p=g.createPattern(sheet(c,1500,1500,.8,.9),'repeat');return p};
const PT={mer:pat('#2b6c9c'),herbe:pat('#5f9a58'),ville:pat('#6a6fa8'),quai:pat('#d9c7a2'),parc:pat('#4d8b4a'),a:pat('#fbf3e0'),b:pat('#e6d8bb'),c:pat('#c9b893'),d:pat('#dd6420')};
const LAND=[ // contours (X, profondeur) : Brooklyn, New Jersey, Manhattan, Central Park, île de la Liberté
 ['herbe',[[1750,3.7],[2300,3.1],[5200,2.6],[16000,6],[16000,15],[4300,15],[2700,9],[2050,6.4],[1600,5.2]]],
 ['herbe',[[-3300,4.6],[-2750,5.6],[-3000,7.4],[-3900,10],[-5200,15],[-16000,15],[-16000,5],[-6000,3.7]]],
 ['ville',[[-150,5.25],[300,5.15],[850,5.6],[1500,6.6],[2000,8],[2300,10],[2500,15],[-3000,15],[-2100,10],[-1500,7.6],[-800,5.9]]],
 ['parc',[[-900,9.7],[700,9.7],[800,12.4],[-1000,12.4]]],
 ['quai',[[-1640,4.62],[-1390,4.5],[-1040,4.55],[-940,4.8],[-1140,5.02],[-1540,5]]]];
const CITY=[...[[-560,6.3,'ville2',1500],[380,6.15,'ville2',1750,1],[1000,6.9,'ville1',1300],[-900,7.2,'ville2',1700,1],[200,7.3,'ville2',1900],[1500,8.1,'ville2',1500,1],[-300,8.5,'ville2',1700],[900,8.9,'ville2',1800],[-1500,9.2,'ville1',1500],[1700,10.6,'ville2',1600],[-1900,12.6,'ville2',1700],[1200,13,'ville2',1700,1],[-300,13.2,'ville2',1700]].map(([X,z,n,h,f],i)=>({X,z,n,h,f,t:.75+i*.035})),
 {X:-120,z:8,n:'esb',h:3300,t:1.05,nd:1},{X:520,z:5.8,n:'flatiron',h:900,t:1.1,nd:1},{X:-1290,z:4.76,n:'liberte',h:1950,t:.7,nd:1},
 ...[[1900,4.6],[2250,4.2],[2050,5.1],[2700,4.5],[2350,3.7],[1750,5.5],[-3150,5],[-3000,5.9],[-3500,5.4]].map(([X,z],i)=>({X,z,n:i%3==1?'arbre':'sapin',h:420,t:.85+i*.03})),
 {X:2500,z:5.3,n:'brique1',h:700,t:.9},{X:3100,z:5,n:'brique2',h:700,t:.95},{X:3300,z:6.6,n:'ville1',h:1000,t:.9},{X:-3900,z:7.4,n:'ville1',h:900,t:.9},
 ...[[-600,10.2],[-100,10],[450,10.3],[-300,11.2],[250,11.4]].map(([X,z],i)=>({X,z,n:i%2?'arbre':'sapin',h:560,t:1.1+i*.04})),
 {X:-650,z:4.1,n:'voilier',h:360,t:.9,sw:.06},{X:850,z:4.35,n:'ferry',h:230,t:.95,sw:.03,mv:-150},{X:-2300,z:5.4,n:'voilier',h:330,t:1,sw:.06}];
const CLD=[[-2900,8.6,2150,1,560],[2100,7,2050,2,500],[1750,4.4,1500,1,430],[-1050,2.3,780,2,380],[1000,2.6,1450,3,380]];
function arrival(s,t){const adv=.34*s+.05*s*s*.6,P=(X,z,Y=0)=>{const d=z-adv;return[W/2+X/d,AHY+(ACH-Y)/d,d]};
 sky(s,t,{moon:[830,470,150]});const ue=eo((s+.12)/.65);
 // l'océan se déroule jusqu'à l'horizon
 g.save();g.beginPath();g.rect(0,lerp(H,AHY,ue),W,H);g.clip();const G0=g.createLinearGradient(0,AHY,0,H);g.translate(0,(-adv*0)|0);g.fillStyle=PT.mer;g.fillRect(0,0,W,H);G0.addColorStop(0,'rgba(255,214,150,.42)');G0.addColorStop(.12,'rgba(120,170,220,.16)');G0.addColorStop(1,'rgba(10,20,70,.38)');g.fillStyle=G0;g.fillRect(0,AHY,W,H);
 for(let k=0;k<26;k++){const z=1.4+((k*.37-adv)%9.62+9.62)%9.62,y=AHY+ACH/z;if(y>H+20)continue;g.lineWidth=11/z;for(const[c,o]of[['rgba(10,24,74,.3)',10/z],['rgba(205,232,246,.62)',0]]){g.strokeStyle=c;g.beginPath();for(let j=-7;j<8;j++){const x=W/2+(j*620+((k*271)%620)+Math.sin(t*1.3+k)*40)/z*1.0,w=110/z;g.moveTo(x-w,y+o);g.quadraticCurveTo(x-w/2,y-46/z+o,x,y+o);g.quadraticCurveTo(x+w/2,y-46/z+o,x+w,y+o)}g.stroke()}}
 g.restore();
 // terres découpées, posées l'une après l'autre
 LAND.forEach(([m,p],i)=>{const u=back((s-.35-i*.09)/.5);if(u<.02)return;const q=p.map(([X,z])=>P(X,Math.max(z,adv+.7)));const cy=q.reduce((a,b)=>a+b[1],0)/q.length;g.save();g.translate(0,cy*(1-u));g.scale(1,u);const path=()=>{g.beginPath();q.forEach((a,j)=>g[j?'lineTo':'moveTo'](a[0],a[1]));g.closePath()};
  path();g.save();g.shadowColor='rgba(8,12,50,.55)';g.shadowBlur=16;g.shadowOffsetY=11;g.fillStyle='#fffaf0';g.fill();g.restore();g.lineJoin='round';g.lineWidth=9;g.strokeStyle='#fffaf0';g.stroke();g.fillStyle=PT[m];g.fill();
  if(m=='ville'){g.clip();g.strokeStyle='rgba(255,214,130,.6)';for(let X=-2800;X<2600;X+=330){const a=P(X,5.2),b=P(X,15);g.lineWidth=2.5;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}for(let z=5.4;z<15;z+=.42){const a=P(-3200,z),b=P(3200,z);g.lineWidth=9/a[2];g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}}g.restore()});
 const[gx,gy]=P(100,7.4);glow(gx,gy-60,520,'#ffc870',.34*ss(.9,1.8,s));
 // immeubles et monuments se dressent comme dans un livre animé
 let br=false;for(const c of[...CITY].sort((a,b)=>b.z-a.z)){if(!br&&c.z<5.9){br=true;span(s,P)}const[x,y,d]=P(c.X+(c.mv||0)*s,c.z);if(d<.6)continue;piece(c.n,x,y,c.h/d,{u:back((s-c.t)/.6),flip:c.f,dk:c.nd?0:clamp((d-4.6)*.05,0,.32),rot:c.sw?Math.sin(t*1.7+c.X)*c.sw:0,N:c.n=='liberte'?8:6})}
 const[tx,ty,td]=P(-1290-290,4.76,1880);glow(tx,ty,85,'#ffb84a',.7*ss(1.1,1.5,s));
 const cl=(near)=>CLD.forEach(([X,z,Y,n,h],i)=>{const d=z-adv*1.9;if(d<.55||(d<1.5)!=near)return;const x=W/2+(X+Math.sign(X)*(1-eo((s-.05-i*.05)/.7))*1700)/d;g.save();g.globalAlpha=clamp((d-.55)/.35);piece('nuage'+n,x,AHY+(ACH-Y)/d+Math.sin(t+i)*6,h/d*1.15,{flip:i%2});g.restore()});
 cl(false);paperPlane(s,t);cl(true);
 const k=back((s-1.35)/.45)*(1-ss(3.55,3.8,s));if(k>.02){g.save();g.translate(540,392);g.scale(k,1);g.rotate(-.02);slip(-425,-66,850,132,C.cream);g.fillStyle=C.orange;g.font='800 66px Poppins';g.textAlign='center';g.fillText('Bienvenue à New York !',0,24);g.restore()}}
function span(s,P){const u=back((s-1.05)/.6);if(u<.02)return;const A0=[980,6.15],A1=[2150,5.75],at=(k,Y)=>P(lerp(A0[0],A1[0],k),lerp(A0[1],A1[1],k),Y*u),L=(p,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()},cab=k=>{const a=k<.25?(.25-k)/.25:k>.75?(k-.75)/.25:null;return a!=null?lerp(760,170,a**.8):170+590*((k-.5)/.25)**2};g.lineCap='round';
 const K=[...Array(41)].map((_,i)=>i/40);for(const[o,c1,c2]of[[5,'rgba(8,12,50,.4)','rgba(8,12,50,.4)'],[0,'#fff3d6','#c98f5e']]){g.save();g.translate(o,o);L(K.map(k=>at(k,cab(k))),4,c1);for(const k of K)L([at(k,cab(k)),at(k,150)],1.6,c1);L([at(0,150),at(1,150)],15,c1);L([at(0,150),at(1,150)],9,c2);g.restore()}
 for(const k of[.25,.75]){const[x,y,d]=at(k,0);piece('pont',x,y,850/d*1.08,{u})}}
function paperPlane(s,t){const e=eo((s-.02)/.75),dv=ss(3.3,4.3,s),x=540+Math.sin(t*1.25)*26,y=lerp(900,0,e)+Math.sin(t*2.1)*12+dv*150;g.save();g.translate(x,1640+y);g.rotate(Math.sin(t*1.25+.6)*.035);const z=1+dv*.16;g.scale(z,z);const f=back((s-.2)/.6),wy=lerp(-330,0,clamp(f,0,1.05)),wx=lerp(120,455,clamp(f,0,1.05));
 const N0=[0,-400],tri=(p,m,sh)=>{g.save();g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.closePath();if(sh){g.shadowColor='rgba(8,12,50,.55)';g.shadowBlur=30;g.shadowOffsetY=26}g.fillStyle='#fffaf0';g.fill();g.shadowColor='transparent';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='#fffdf6';g.stroke();g.fillStyle=PT[m];g.fill();g.restore()};
 tri([N0,[-52,62],[0,172]],'c',1);tri([N0,[52,62],[0,172]],'b',0); // quille
 tri([N0,[-wx,wy],[-52,62]],'b',1);tri([N0,[wx,wy],[52,62]],'a',1); // ailes
 for(const d of[-1,1]){tri([[d*wx*.62,lerp(-400,wy,.62)],[d*wx,wy],[d*lerp(52,wx,.62),lerp(62,wy,.62)]],'d',0);g.strokeStyle='rgba(120,90,60,.35)';g.lineWidth=3;g.beginPath();g.moveTo(0,-400);g.lineTo(d*wx*.5,lerp(62,wy,.5));g.stroke()}
 tri([N0,[-52,62],[0,34],[52,62]],'a',0);
 g.fillStyle='rgba(20,20,60,.28)';g.beginPath();g.ellipse(6,20,70,13,0,0,7);g.fill();rider(0,26,t,{s:.8});g.restore()}

/* carte finale */
function final(s,t){const e=x=>back((s-x)/.6);g.save();const tri=(p,c,d)=>{const k=eo((s-d)/.5);g.save();g.translate((p[0][0]>540?1:-1)*(1-k)*300,(p[0][1]>900?1:-1)*(1-k)*300);g.shadowColor='rgba(40,30,20,.4)';g.shadowBlur=18;g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](...q));g.closePath();g.fillStyle=c;g.fill();g.restore()};
 tri([[0,0],[430,0],[0,300]],C.orange,.2);tri([[0,0],[250,0],[0,470]],C.gold,.3);tri([[W,0],[650,0],[W,300]],C.teal,.25);tri([[W,0],[830,0],[W,470]],C.green,.35);
 g.textAlign='center';const line=(txt,y,f,c,d)=>{const u=e(d);if(u<.02)return;g.save();g.translate(540,y);g.scale(1,u);g.font=f;g.fillStyle=c;g.fillText(txt,0,0);g.restore()};
 line("En 2027, on peut tout",470,'700 62px Poppins',C.navy,.5);line("automatiser avec l'IA.",548,'700 62px Poppins',C.navy,.58);
 line('Et vous, que',700,'800 104px Poppins',C.orange,.95);line('souhaitez-vous',812,'800 104px Poppins',C.orange,1.05);line('automatiser ?',924,'800 104px Poppins',C.orange,1.15);
 const l=e(1.5);if(l>.02){const w=560,h=w*logo.height/logo.width;g.save();g.translate(540,1050);g.scale(l,l);g.globalCompositeOperation='multiply';g.drawImage(logo,-w/2,-h/2,w,h);g.restore()}line('alatere-web.com',1152,'600 40px Poppins',C.navy,1.65);
 piece('ville1',300,1560,270,{u:e(.7),dk:.1});piece('ville1',980,1560,270,{u:e(.75),dk:.1,flip:1});
 [['pont',205,330,1],['esb',450,415,1.08],['flatiron',645,300,1.16],['liberte',880,400,1.24]].forEach(([n,x,h,d])=>piece(n,x,1590,h,{u:e(d)}));quay(s,t,'#f0e3c8','#5a6190',1560,eo((s-.3)/.6));
 side(lerp(-380,1100,clamp((s-1.3)/5.4)),1770,440,t);for(const[k,x]of[[0,40],[1,1035]])piece('lampe',x,1650,370,{u:e(1.3+k*.1)});g.restore()}

/* ---------- feuille qui se déplie pour ouvrir chaque tableau ---------- */
function unfold(img,q){const N=5,e=eo(q);let y=0;for(let i=0;i<N;i++){const u=clamp(e*N*.62-i*.42+.02),h=H/N*Math.sin(u*Math.PI/2);if(h<1)break;if(i==N-1||clamp(e*N*.62-(i+1)*.42+.02)<=0||1){g.save();g.shadowColor='rgba(8,10,40,.55)';g.shadowBlur=30;g.shadowOffsetY=14;g.fillStyle='#223';if(u<1)g.fillRect(0,y,W,h);g.restore()}g.drawImage(img,0,i*H/N,W,H/N,0,y,W,h+1);g.fillStyle=`rgba(12,14,50,${(i%2?.5:.12)*(1-u)})`;g.fillRect(0,y,W,h+1);y+=h}
 // plis encore visibles
 g.fillStyle=`rgba(255,255,255,${.14})`;for(let i=1;i<N;i++)if(q>=1)g.fillRect(0,i*H/N,W,2)}
const LEAD=.42,FIN=[0,...ST,END];
function body(i,t){const s=t-FIN[i];g.drawImage(SKY[i],0,0);const k=.16*(1-ss(.6,2.2,s));if(k>0)for(let j=1;j<5;j++){g.fillStyle=`rgba(255,255,255,${k})`;g.fillRect(0,j*H/5,W,3);g.fillStyle=`rgba(10,12,50,${k})`;g.fillRect(0,j*H/5+3,W,4)}
 if(i==8)return final(s,t);if(!i){arrival(s,t);snow(t,clamp(s*2)*.8,540,1330);hud(-1,t);return}i--;SC[i](s,t);if(i!=5)snow(t,clamp(s*2),isP(i)?540+lat(s,i):hand[0]-190,isP(i)?1085:1330);if(i==6)ribbon(t-MID);news(NI(i),t,hand);if(i==5)news(6,t,hand);hud(i,t)}
const VG=mk(W,H,x=>{const G=x.createRadialGradient(W/2,H/2,H*.38,W/2,H/2,H*.68);G.addColorStop(0,'rgba(10,10,40,0)');G.addColorStop(1,'rgba(10,10,40,.34)');x.fillStyle=G;x.fillRect(0,0,W,H)});
window.renderAt=t=>{t=clamp(t,0,44.999);g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingQuality='high';let i=FIN.length-1;while(i&&t<FIN[i])i--;body(i,t);const n=FIN[i+1];if(n&&t>n-LEAD)unfold(SKY[i+1],(t-n+LEAD)/LEAD);if(i<8)g.drawImage(VG,0,0)};
window.ready=true;
