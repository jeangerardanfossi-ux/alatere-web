import sys; sys.path.insert(0,'pylib')
import cv2,numpy as np,json
from PIL import Image,ImageDraw,ImageFont
from prep0 import key
OUT='/home/user/alatere-web/videos/forma-nuit-bicolore/art/'; rng=np.random.default_rng(7); META={}
P=cv2.imread('art/paper.jpg',0).astype(np.float32); P/=P.mean()
def tex(h,w,sc=1.0):
    q=cv2.resize(P,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA); q=np.block([[q,q[:,::-1]],[q[::-1],q[::-1,::-1]]]); y,x=rng.integers(0,q.shape[0]-h),rng.integers(0,q.shape[1]-w); return q[y:y+h,x:x+w]
E=lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def over(D,Da,C,a): # premul
    return C*a[...,None]+D*(1-a[...,None]), a+Da*(1-a)
ss=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
# pièce en silhouette : R = luminosité, G = lumière chaude, B = 0, A = découpe
def finish(name,C,a,edge,sh=None,keepbase=False,**kw):
    M=60; C=cv2.copyMakeBorder(C,M,M,M,M,cv2.BORDER_REPLICATE); a=cv2.copyMakeBorder(a,M,M,M,M,cv2.BORDER_CONSTANT,value=0); h,w=a.shape
    r,g,b=[C[...,k]/255 for k in range(3)]; L=.3*r+.59*g+.11*b; warm=ss(.78,.95,r)*ss(.2,.38,r-b)
    if name in('dos','lance','profil'):
        lit=np.maximum(ss(.68,.86,L)*ss(-.02,.05,r-b),.42*ss(.65,.85,r)*ss(.25,.5,r-b))
    elif name=='patinoire': lit=np.maximum(ss(.62,.82,L),warm)
    elif name=='boule': lit=ss(.2,.8,L)
    elif name.startswith('feu') or name=='lune': lit=np.ones_like(L)
    elif name in('tsg','tsd','tour'): lit=ss(.6,.85,r)*ss(.12,.3,r-b)
    elif name=='bni': # la vitrine est la seule source de lumière : tout l'intérieur s'allume, les personnages restent sombres
        yy,xx=np.mgrid[0:h,0:w]; box=ss(400,410,xx-M)*(1-ss(1640,1650,xx-M)) if False else 1; lit=np.maximum(ss(.36,.56,r)*ss(.08,.24,r-b)*ss(.22,.34,L)*((yy-M>455)&(yy-M<1130)&(xx-M>352)&(xx-M<1677)),ss(.7,.85,L)*((yy-M>300)&(yy-M<420)))
    elif name.startswith('taxi'): lit=.16*warm
    elif name.startswith('foule'): lit=.3*warm
    else: lit=warm
    q=lambda x,n:np.round(np.clip(x,0,1)*n)/n*255
    im=Image.fromarray(np.dstack([q(L,24),q(lit,12),L*0,q(a,32)]).astype(np.uint8),'RGBA'); im.save(OUT+name+'.webp',lossless=True,quality=60,method=3)
    META[name]=dict(w=w-2*M,h=h-2*M,m=M,**kw)
def cut(name,src,box,s=1.0,edge=5,C=None,a=None,post=None,**kw):
    if src not in K: K[src]=key(src)
    C,a=K[src]; x0,x1,y0,y1=box; C,a=C[y0:y1,x0:x1].copy(),a[y0:y1,x0:x1].copy()
    # ne garde que la pièce principale
    if kw.pop('solo',False):
        L=cv2.connectedComponentsWithStats(cv2.dilate((a>.4).astype(np.uint8),E(5))); k=1+np.argmax(L[2][1:,4]); a*=(L[1]==k)
    if s!=1: C=cv2.resize(C,None,fx=s,fy=s,interpolation=cv2.INTER_LANCZOS4 if s>1 else cv2.INTER_AREA); a=np.clip(cv2.resize(a,(C.shape[1],C.shape[0]),interpolation=cv2.INTER_CUBIC if s>1 else cv2.INTER_AREA),0,1)
    if post: C=post(np.clip(C,0,255))
    finish(name,np.clip(C,0,255).astype(np.float32),a.astype(np.float32),edge,**kw)
K={}
logo=Image.open('/home/user/alatere-web/public/marques/forma-titre.webp').convert('RGBA'); logo=logo.crop(logo.getbbox()); print('logo',logo.size)
q0=np.asarray(logo).astype(int); ink=((q0[...,:3].min(2)<235)&(q0[...,3]>60)).any(0); xs=np.flatnonzero(ink); gaps=[(b-a,a,b) for a,b in zip(xs[:-1],xs[1:]) if b-a>4]; _,ga,gb=max(gaps); A1,A2=logo.crop((xs[0],0,ga+1,logo.height)),logo.crop((gb,0,xs[-1]+1,logo.height)); k2=int(A2.width*1.0); a1=A1.resize((int(A1.width*.86),int(A1.height*.86)),Image.LANCZOS)
stk=Image.new('RGBA',(max(a1.width,A2.width),int(a1.height*.98+A2.height)),(255,255,255,0)); stk.paste(a1,((stk.width-a1.width)//2,0)); stk.paste(A2,((stk.width-A2.width)//2,int(a1.height*.98)))
def stamp(cx,cy,w,rot=0,one=False):
    logo=globals()['logo'] if one else stk
    def f(C):
        l=logo.resize((w,int(w*logo.height/logo.width)),Image.LANCZOS)
        if rot: l=l.rotate(rot,expand=True,resample=Image.BICUBIC)
        im=Image.fromarray(C.astype(np.uint8)); q=np.asarray(l).astype(np.float32); x,y=int(cx-l.width/2),int(cy-l.height/2); A=C.copy(); r=A[y:y+l.height,x:x+l.width]; al=q[...,3:]/255
        shade=np.clip(r.mean(2,keepdims=True)/235,.6,1.05); A[y:y+l.height,x:x+l.width]=r*(1-al)+r*np.clip(q[...,:3]/250,0,1)*al; return A
    return f
S=1.7
bx=(340,718,112,1010)
cut('dos','cyc',bx,S,5,post=stamp((524-340)*S,(396-112)*S,int(132*S)),cx=(529-340)*S,hip=(526-112)*S,l=[(395-340)*S,(494-340)*S],r=[(562-340)*S,(660-340)*S])
bx=(1230,1806,60,1010); cut('lance','cyc',bx,S,5,post=stamp((1455-1230)*S,(402-60)*S,int(116*S),7))
bx=(84,976,1082,1970); cut('profil','cyc',bx,1.15,5,post=stamp((418-84)*1.15,(1362-1082)*1.15,int(108*1.15),62,True),wheels=[[(268-84)*1.15,(1792-1082)*1.15,150*1.15],[(790-84)*1.15,(1792-1082)*1.15,150*1.15]])
cut('pont','bridge',(0,2048,169,1700),.9,4)
cut('ville1','sky',(95,1954,155,808),1,4); cut('ville2','sky',(93,1955,926,1956),1,4)
cut('liberte','liberty',(346,1701,64,1991),1,5)
cut('voilier','water',(1356,1904,114,722),.8,0); cut('ferry','water',(110,1296,249,725),.8,0)
cut('vague1','water',(98,1950,823,1336),1,0); cut('vague2','water',(98,1950,1426,1944),1,0)
cut('esb','esb',(659,1389,55,1996),1,5)
cut('brique1','brown',(93,761,80,1984),.9,0); cut('brique2','brown',(1245,1963,238,1987),.9,0)
for n,b in dict(taxid=(126,645,340,807),taxif=(768,1280,339,807),taxic=(1340,1983,444,737),lampe=(263,510,939,1779),hotdog=(750,1295,1015,1778),vapeur=(1520,1873,943,1780)).items(): cut(n,'cars',b,1,0)
cut('noel','trees',(81,801,119,1279),1,5,solo=True); cut('sapin','trees',(781,1370,213,1072),1,5,solo=True); cut('arbre','trees',(1341,1963,255,1078),1,4,solo=True); cut('lampadaire','trees',(1313,1501,1082,1900),1,4,solo=True); cut('caleche','trees',(125,1273,1345,1901),1,4,solo=True); cut('banc','trees',(1461,1915,1625,1911),1,4,solo=True)
cut('bow','park',(91,1955,317,925),1,4); cut('patinoire','park',(94,1953,1222,1792),1,4)
cut('flatiron','flat',(408,1641,119,1943),1,6)
F=lambda s,w=700: ImageFont.truetype(f'fonts/p{w}.ttf',s)
def sign(C):
    im=Image.fromarray(C.astype(np.uint8)); d=ImageDraw.Draw(im); d.text((1024,325+38),'BNI · Infomerciales, 60 secondes chrono',font=F(54),fill=(255,240,214),anchor='mm'); return np.asarray(im).astype(np.float32)
cut('bni','bni',(0,2048,635,2048),1,5,post=sign)
cut('tsg','ts',(69,833,95,1979),1,5); cut('tsd','ts',(1217,1979,238,1979),1,5)
cut('tour','tower',(226,795,71,1985),1,5); cut('boule','tower',(1147,1924,625,1418),.8,5)
# --- pièces découpées par le code dans la même feuille froissée
def layers(w,h,L,ss=2):
    C=np.zeros((h,w,3),np.float32); A=np.zeros((h,w),np.float32)
    for draw,col,edge,sha in L:
        m=Image.new('L',(w*ss,h*ss)); draw(ImageDraw.Draw(m),ss); a=cv2.resize(np.asarray(m),(w,h),interpolation=cv2.INTER_AREA).astype(np.float32)/255
        b=cv2.dilate(a,E(edge)) if edge else a; s=cv2.GaussianBlur(np.roll(np.roll(b,6,0),4,1),(0,0),5)*sha*A
        C=C*(1-s[...,None])+np.array([10,12,40],np.float32)*s[...,None]
        for al,c in(((b,(250,246,236)),(a,col)) if edge else ((a,col),)):
            T=np.clip(np.array(c,np.float32)*(1+(tex(h,w,.6)[...,None]-1)*1.25),0,255); n=al+A*(1-al); C=(T*al[...,None]+C*(A*(1-al))[...,None])/np.maximum(n[...,None],1e-3); A=n
    return C,A
el=lambda x,y,rx,ry=None:(lambda d,k:d.ellipse([(x-rx)*k,(y-(ry or rx))*k,(x+rx)*k,(y+(ry or rx))*k],fill=255))
al=lambda *f:(lambda d,k:[g(d,k) for g in f])
pg=lambda pts:(lambda d,k:d.polygon([(x*k,y*k) for x,y in pts],fill=255))
def ln(pts,w):
    def f(d,k):
        d.line([(x*k,y*k) for x,y in pts],fill=255,width=int(w*k),joint='curve')
        for x,y in pts: d.ellipse([(x-w/2)*k,(y-w/2)*k,(x+w/2)*k,(y+w/2)*k],fill=255)
    return f
C,A=layers(420,420,[(el(210,210,196),(250,232,186),4,0),(al(el(150,140,42),el(270,190,30),el(180,280,52),el(300,300,22),el(255,95,18)),(232,205,150),0,.3)]); finish('lune',C,A,0,sh=(8,12,14,.4))
for i,(c1,c2) in enumerate((((150,158,214),(186,192,234)),((122,132,196),(160,168,220)),((170,164,214),(206,200,236)))):
    r=np.random.default_rng(i+3); base=al(*[el(80+k*85,170-55*np.sin((k+.6)/5.4*3.14)-r.uniform(0,18),62+r.uniform(0,26)) for k in range(6)],pg([(40,170),(570,170),(570,226),(40,226)]),el(50,190,38),el(560,190,38)); top=al(*[el(150+k*85,190-30*np.sin((k+.6)/4*3.14),44+r.uniform(0,14)) for k in range(4)])
    C,A=layers(620,250,[(base,c1,4,0),(top,c2,3,.4)]); finish(f'nuage{i+1}',C,A,0)
for i,cs in enumerate((((255,196,64),(255,240,190)),((60,200,205),(210,250,245)),((240,98,60),(255,206,150)))):
    L=[]
    for q,(n,r0,r1,c) in enumerate(((22,60,300,cs[0]),(18,40,200,cs[1]))):
        L.append((al(*[pg([(320+np.cos(t)*r0-np.sin(t)*3,320+np.sin(t)*r0+np.cos(t)*3),(320+np.cos(t)*r*.96-np.sin(t)*9,320+np.sin(t)*r*.96+np.cos(t)*9),(320+np.cos(t)*r,320+np.sin(t)*r),(320+np.cos(t)*r*.96+np.sin(t)*9,320+np.sin(t)*r*.96-np.cos(t)*9),(320+np.cos(t)*r0+np.sin(t)*3,320+np.sin(t)*r0-np.cos(t)*3)]) for k in range(n) for t in[(k+q*.5)/n*6.283] for r in[r1*(1 if k%2 else .84)]]),c,0,.4))
    C,A=layers(640,640,L); finish(f'feu{i+1}',C,A,0,sh=(5,8,6,.35))
def crowd(name,seed,n=9):
    r=np.random.default_rng(seed); w,h=1500,560; coats=[(196,62,58),(38,120,122),(228,142,46),(62,84,160),(120,160,72),(150,78,140),(216,190,120)]; hairs=[(60,40,34),(118,72,40),(206,160,84),(36,30,36),(160,86,48)]; L=[]
    for k in r.permutation(n):
        x=90+k*(w-180)/(n-1)+r.uniform(-14,14); y=300+r.uniform(-50,26); c=np.array(coats[(k*3+seed)%7]); hr=hairs[r.integers(5)]; m=r.integers(3)
        for sd in(-1,1):
            up=r.random()<.72; hx,hy=(x+sd*(88+r.uniform(-14,16)),y-120+r.uniform(-30,20)) if up else (x+sd*96,y+190); L.append((ln([(x+sd*56,y+92),(x+sd*92,y+20 if up else y+130),(hx,hy)],34),tuple(c*.86),3,.4)); L.append((el(hx,hy-8,20),[(240,236,226),(240,190,150),(70,60,80)][m],2,.4))
        L.append((lambda d,k2,x=x,y=y:d.rounded_rectangle([(x-74)*k2,(y+48)*k2,(x+74)*k2,(h+60)*k2],radius=46*k2,fill=255),tuple(c),4,.5))
        L.append((ln([(x,y+120),(x,h)],5),tuple(c*.72),0,.2)); L.append((el(x,y,48,54),hr,4,.45))
        s=coats[(k*5+2+seed)%7]; L.append((lambda d,k2,x=x,y=y:d.rounded_rectangle([(x-52)*k2,(y+38)*k2,(x+52)*k2,(y+70)*k2],radius=15*k2,fill=255),s,2,.4))
        if k%2: L+= [(pg([(x-38,y-30),(x+38,y-30),(x+6,y-136)]),coats[(k+seed+4)%7],3,.4),(al(pg([(x-26,y-62),(x+30,y-54),(x+25,y-70),(x-20,y-78)])),(255,236,170),0,.1),(el(x+6,y-138,13),(255,214,90),2,.3)]
        else: L+= [(lambda d,k2,x=x,y=y:d.pieslice([(x-54)*k2,(y-64)*k2,(x+54)*k2,(y+44)*k2],180,360,fill=255),coats[(k+seed+1)%7],3,.4),(lambda d,k2,x=x,y=y:d.rounded_rectangle([(x-56)*k2,(y-20)*k2,(x+56)*k2,(y+2)*k2],radius=9*k2,fill=255),(244,236,220),0,.3),(el(x,y-66,15),(244,236,220),2,.3)]
    C,A=layers(w,h,L); finish(name,C,A,0)
crowd('foule1',1); crowd('foule2',4)
cv2.imwrite(OUT+'papier.jpg',cv2.resize(cv2.imread('art/paper.jpg'),(1200,1200)),[1,84]); json.dump(META,open(OUT+'meta.json','w'))
