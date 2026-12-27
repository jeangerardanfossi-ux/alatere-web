# « Balade à minuit », composition originale pour petit groupe de jazz : trompette, saxophone alto, piano, contrebasse, batterie aux balais. 140 à la noire.
# Jazz modal, trompette espacée et presque sans vibrato. À minuit, « Auld Lang Syne » (air traditionnel, domaine public).
# Aucune synthèse : notes réelles de l'University of Iowa (Musical Instrument Samples, libres pour tout projet) ;
# caisse claire aux balais, toms et grosse caisse : échantillons de la banque libre FluidR3 (fluidsynth et mido requis).
# python3 musique-groupe.py musique.wav [dossier des enregistrements, téléchargés au premier lancement]   (numpy, ffmpeg requis)
import numpy as np,subprocess,sys,os,re,wave,urllib.request as U,urllib.parse as P,concurrent.futures as F
SR=44100; Q=60/140; DUR=46; rng=np.random.default_rng(27); OUT=sys.argv[1]; DIR=sys.argv[2] if len(sys.argv)>2 else 'enregistrements'; os.makedirs(DIR,exist_ok=True)
SW=lambda b:int(b//1)+(lambda f:f*1.26 if f<=.5 else .63+(f-.5)*.74)(b%1) # croches ternaires
NN='C Db D Eb E F Gb G Ab A Bb B'.split(); nom=lambda m:NN[m%12]+str(m//12-1); num=lambda s:NN.index(s[:-1])+12*(int(s[-1])+1)
B='https://theremin.music.uiowa.edu/sound files/MIS/'
def rd(rep,f):
    o=os.path.join(DIR,f)
    if not os.path.exists(o): b=U.urlopen(U.Request(P.quote(B+rep+f,safe=':/'),headers={'User-Agent':'music-client/1.0'}),timeout=90).read(); open(o,'wb').write(b)
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',o,'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout,'f4').reshape(-1,2).astype(float)
env=lambda x,h=441:20*np.log10(np.sqrt((x[:len(x)//h*h].mean(1).reshape(-1,h)**2).mean(1))+1e-9)
def coupe(x,n): # sépare une gamme chromatique en n notes : seuil qui donne exactement le bon compte
    db=env(x)
    for th in range(-62,-22,2):
        on=db>max(db.max()+th,-90); s=[]; i=0
        while i<len(on):
            if on[i]:
                j=i
                while j<len(on) and on[j:j+12].any(): j+=1
                if j-i>18: s.append((i,j))
                i=j
            else: i+=1
        if len(s)==n: return [x[max(0,i*441-300):j*441] for i,j in s]
    raise SystemExit('découpe impossible')
def attaques(x,n): # cordes pincées
    db=env(x); on=[]; last=-99
    for i in range(6,len(db)-10):
        if db[i:i+4].max()-db[i-6:i-1].mean()>11 and db[i:i+8].max()>db.max()-22 and i-last>45: on.append(i); last=i
    assert len(on)==n,(len(on),n); on.append(len(db)); return [x[max(0,on[k]*441-500):on[k+1]*441-900] for k in range(n)]
def justesse(x,m,t0=.35,n=32768): # écart en demi-tons, mesuré sur les harmoniques
    q=x[int(t0*SR):int(t0*SR)+n].mean(1); S=abs(np.fft.rfft((q-q.mean())*np.hanning(len(q)),262144)); fr=SR/262144; c=np.arange(-.6,.6,.01); z=440*2**((m+c-69)/12); return c[int(np.argmax([sum(np.log(S[int(round(k*a/fr))]+1e-6) for k in range(1,7)) for a in z]))]
def hauteur(x,m,t0,n):
    q=x[int(t0*SR):int(t0*SR)+n].mean(1); q=q-q.mean(); n=len(q); a=np.fft.irfft(abs(np.fft.rfft(q*np.hanning(n),4*n))**2)[:n]; p=SR/(440*2**((m-69)/12)); k=np.arange(int(p*.95),int(p*1.06)+2); i=k[a[k].argmax()]; y=a[i-1:i+2]; return 12*np.log2(SR/(i+.5*(y[0]-y[2])/(y[0]-2*y[1]+y[2]))/440)+69-m
def charge():
    J=[('tp',l,a,'Brass/Bbtrumpet/','Trumpet.novib.%s.%s%s.aiff'%(l,a,b)) for l,a,b in(('mf','E3','B3'),('mf','C4','B4'),('mf','C5','B5'),('pp','C4','B4'),('pp','C5','B5'))]
    J+=[('cb',s,a,'Strings/doublebass/','Bass.pizz.ff.sul%s.%s%s.aiff'%(s,a,b)) for s,a,b in(('E','E1','B1'),('A','A1','B1'),('A','C2','B2'),('D','D2','B2'),('G','G2','B2'))]
    J+=[('sx','mf',a,'Woodwinds/altosaxophone/','AltoSax.NoVib.mf.%s%s.aiff'%(a,b)) for a,b in(('Db3','B3'),('C4','B4'),('C5','Ab5'))]
    J+=[('pn',l,nom(m),'Piano_Other/piano/','Piano.%s.%s.aiff'%(l,nom(m))) for l in('pp','mf') for m in PN]
    J+=[('cy',k,'',r,f) for k,r,f in(('ride','Percussion/cymbals/suspended cymbals/stick/','21ride.stick.normal.mf.aif'),('ride2','Percussion/cymbals/suspended cymbals/stick/','21ride.stick.normal.ff.aif'),('dome','Percussion/cymbals/suspended cymbals/stick/','21ride.stick.bell.mf.aif'),('pied','Percussion/cymbals/hihat/','hihat.footclose.mf.aif'),('roule','Percussion/cymbals/suspended cymbals/rolls/','18crash.mallet.roll.aif'),('crash','Percussion/cymbals/suspended cymbals/mallet/','18crash.mallet.ff.aif'))]
    with F.ThreadPoolExecutor(4) as ex: R=list(ex.map(lambda j:rd(j[3],j[4]),J))
    N={}
    for (i,l,a,_,f),x in zip(J,R):
        if i=='cy': d=env(x); k=max(0,int(np.argmax(d>d.max()-(30 if l!='roule' else 45)))*441-250); N[i,l]=x[k:]; continue
        if i=='pn': d=env(x); k=max(0,int(np.argmax(d>d.max()-9))*441-500); y=x[k:k+7*SR]; m=num(a); N[i,l,m]=(y,justesse(y,m)); continue
        lo=num(a); n=9 if 'C5Ab5' in f else 12-lo%12; vent=i in('tp','sx'); L=(coupe if vent else attaques)(x,n)
        if vent: # le vrai début du souffle, sans le bruit de clés qui précède
            for k,y in enumerate(L): d=env(y,220); h=max(0,int(np.argmax(d>np.percentile(d,80)-15))*220-440); L[k]=y[h:]
        for k,y in enumerate(L): N[i,l,lo+k]=(y,hauteur(y,lo+k,.5,22050) if vent else justesse(y,lo+k,.12,16384))
    return N
# --- partition : (accord, basse, notes pour la marche, piano) ---
A={'Dm':(38,(38,41,45,36),(53,57,60,64)),'Dm2':(38,(38,40,41,45),(55,59,62,67)),'G13':(31,(31,35,38,41),(53,57,59,62)),'Cmaj':(36,(36,40,43,35),(52,55,57,62)),'Fly':(29,(29,33,36,40),(52,57,59,64)),'Em':(40,(40,43,47,38),(55,59,62,64)),'A7':(33,(33,37,40,43),(55,58,61,65)),
 'Bbly':(34,(34,38,41,45),(55,60,62,67)),'Am':(33,(33,36,40,43),(55,60,64,67)),'Ably':(32,(32,36,39,43),(55,60,62,67)),'Gm':(31,(31,34,38,41),(53,57,58,62)),'C13':(36,(36,40,43,46),(52,55,58,62)),'Fmaj':(29,(29,33,36,40),(52,55,57,60)),'Dsus':(38,(38,43,45,36),(52,55,60,64)),'D7b':(38,(38,42,45,36),(54,57,60,63)),'D7':(38,(38,42,45,36),(54,57,60,64)),
 'Gmaj':(31,(31,35,38,42),(52,57,59,62)),'E7':(28,(28,32,35,38),(56,59,62,65)),'D13':(38,(38,42,45,36),(54,59,60,64)),'Cm6':(36,(36,39,43,45),(51,55,57,62)),'fin':(31,(31,35,38,42),(59,62,64,69))}
SOLO=[(b+56,m,d) for b,m,d in((0,76,.5),(.5,79,.5),(1,81,.5),(1.5,84,1),(2.5,81,.5),(3,79,.5),(3.5,76,.5),(4,77,.5),(4.5,73,.5),(5,70,.5),(5.5,69,1),(6.5,73,.5),(7,76,.5),(7.5,79,.45))]
REP=[(b,m,d) for b,m,d in((10.5,81,.5),(11,79,.5),(11.5,74,.8),(18,79,.5),(18.5,76,.5),(19,74,.8),(46.5,77,.5),(47,79,.5),(47.5,82,.7),(94.5,79,.5),(95,83,.5),(95.5,86,.5),(96,83,1.4))] # réponses de la main droite
PN=sorted({m for a in A.values() for m in a[2]}|{m for _,m,_ in SOLO+REP})
G=['Dm','Dm2','Dm','G13','Dm2','Cmaj','Fly',('Em','A7'),'Bbly','Bbly','Am','Ably','Gm','C13','Fmaj','A7','Dm','Bbly','Am','D7b',('Gmaj','E7'),('Am','D13'),('Gmaj','G13'),('Cmaj','Cm6'),('Am','D7')]
def at(b):
    if b>=100: return A['fin']
    g=G[int(b//4)]; return A[g if isinstance(g,str) else g[int(b%4>=2)]]
# trompette : (mesure, nuance, [(temps, note, durée)]) ; les notes d'une même phrase sont liées sauf la première
T=[(1,.3,[(1,69,2.7)]),(2,.4,[(.5,72,.5),(1,74,2.7)]),(3,.45,[(2.5,69,.5),(3,72,.5),(3.5,74,1.9),(5.5,71,.5),(6,69,1.8)]),
 (5,.4,[(.5,67,.5),(1,69,1.5),(2.5,65,1.4)]),(6,.35,[(0,64,2.6)]),(7,.5,[(1,72,.5),(1.5,76,2.6)]),(8,.45,[(.5,74,.5),(1,71,.9),(2.5,70,.5),(3,69,.8)]),
 (9,.55,[(1,74,.5),(1.5,76,1.4),(3,77,1),(4,74,1.4),(5.5,72,.5),(6,69,1.7)]),
 (13,.55,[(1,70,.5),(1.5,74,.5),(2,77,2),(4,76,1.5),(5.5,74,.5),(6,69,1.4)]),
 (17,.6,[(.5,74,.5),(1,77,.5),(1.5,76,2.2)]),(18,.7,[(.5,74,.5),(1,77,.5),(1.5,81,2.2)]),(19,.75,[(.5,76,.5),(1,79,.5),(1.5,81,1),(2.5,79,.5),(3,76,1)]),(20,.8,[(0,75,1.5),(1.5,74,.5),(2,72,.8)]),
 (20,.85,[(3,62,.95)]),(21,.95,[(0,67,1.5),(1.5,67,.5),(2,67,1),(3,71,1),(4,69,1.5),(5.5,67,.5),(6,69,1),(7,71,.9)]),(23,.6,[(0,67,1.5),(1.5,67,.5),(2,71,1),(3,74,1),(4,76,3.2)]),
 (25,.4,[(0,67,1.5),(1.5,64,.5),(2,64,1),(3,62,1)]),(26,.35,[(0,67,3.6)])]
# saxophone alto : réponses, solo au Flatiron, puis harmonie avec la trompette
X=[(4,.4,[(1.5,65,.5),(2,64,1.8)]),(6,.5,[(2.5,67,.5),(3,69,.5),(3.5,71,.5),(4,72,1)]),(8,.4,[(1,67,.9),(2.5,61,.5),(3,64,.8)]),
 (9,.5,[(1,70,.5),(1.5,72,1.4),(3,74,1),(4,70,1.4),(5.5,69,.5),(6,65,1.7)]),
 (11,.75,[(.5,64,.5),(1,67,.5),(1.5,71,.5),(2,72,.5),(2.5,71,.5),(3,67,.5),(3.5,69,1.2)]),(12,.8,[(1,67,.5),(1.5,70,.5),(2,74,.5),(2.5,75,.5),(3,72,.5),(3.5,70,.5),(4,65,1.3)]),
 (14,.45,[(0,70,1.4),(1.5,69,.5),(2,64,1.5)]),(17,.55,[(.5,69,.5),(1,74,.5),(1.5,72,2.2)]),(18,.62,[(.5,70,.5),(1,74,.5),(1.5,77,2.2)]),(19,.68,[(.5,72,.5),(1,76,.5),(1.5,77,1),(2.5,76,.5),(3,72,1)]),(20,.72,[(0,72,1.5),(1.5,69,.5),(2,66,.8)]),
 (20,.75,[(3,57,.95)]),(21,.82,[(0,62,1.5),(1.5,62,.5),(2,62,1),(3,68,1),(4,64,1.5),(5.5,64,.5),(6,66,1),(7,66,.9)]),(23,.5,[(0,62,1.5),(1.5,62,.5),(2,65,1),(3,71,1),(4,72,1.4),(5.5,71,.5),(6,69,1.3)]),(25,.32,[(0,60,1.5),(1.5,60,.5),(2,60,1),(3,57,1)]),(26,.3,[(0,62,3.6)])]
BUS={k:np.zeros((DUR*SR,2)) for k in('tp','sx','cb','pn','cy','bt')}
def pose(k,x,t,g,pan=0):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    x=x[:DUR*SR-i]; BUS[k][i:i+len(x)]+=x*g*np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*1.414
def lire(x,pos): # interpolation sinus cardinal fenêtré sur 24 points : aucun artefact numérique
    i=np.floor(pos).astype(int); f=pos-i; o=np.zeros((len(pos),2))
    for k in range(-11,13): d=f-k; w=np.sinc(d)*np.cos(np.pi*np.clip(d/12,-1,1)/2)**2; j=i+k; ok=(j>=0)&(j<len(x)); o+=x[np.clip(j,0,len(x)-1)]*(w*ok)[:,None]
    return o
def souffle(N,part,ins,pan):
    for bar,dy,ns in part:
        for k,(b,m,d) in enumerate(ns):
            lie=k>0 and not(ns[k-1][1]==m); fin=k==len(ns)-1; lay=.03 if dy<.8 else .012 # légèrement au fond du temps
            t=SW((bar-1)*4+b)*Q+lay+rng.normal(0,.006); e=SW((bar-1)*4+b+d)*Q+lay
            if fin: e+=.05
            L='mf' if ins=='sx' or dy>=.55 or m<60 else 'pp'; x,tu=N[ins,L,m]; n=int((e-t+.35)*SR); s=np.arange(n)/SR; D=e-t
            c=-100*tu+3*np.sin(2*np.pi*.7*s+rng.uniform(0,6)) # justesse et infime instabilité du souffle
            if k==0: c-=rng.uniform(35,70)*np.exp(-s/.035)
            elif lie: c+=np.clip((ns[k-1][1]-m)*100,-110,110)*np.exp(-s/.018)
            if D>1: c+=9*np.sin(2*np.pi*5.1*(s-.75))*np.clip((s-.75)/.5,0,1)
            dep=(.13 if lie else .0)*SR; pos=dep+np.cumsum(2**(c/1200)); pos=np.minimum(pos,len(x)-int(.25*SR)); y=lire(x,pos)
            ref=np.sqrt((x[int(.5*SR):int(1.5*SR)]**2).mean()); amp=(.32+.68*dy)
            sh=np.interp(s,[0,min(.12,D*.3),D*.55,D],[.8,.95,1.06,.8 if fin else .93]); 
            att=np.clip(s/(.022 if lie else .004),0,1); rel=np.where(s>D,np.exp(-(s-D)/(.075 if fin else .018)),1)*np.clip((n/SR-s)/.03,0,1)
            pose(ins,y*(sh*att*rel)[:,None]/ref*amp,t,1,pan)
def basse(N):
    CB={m:N[min((k for k in N if k[0]=='cb' and k[2]==m),key=lambda k:'EADG'.index(k[1]) if m<33 else abs('EADG'.index(k[1])-(1 if m<38 else 2 if m<43 else 3)))] for m in range(28,48)}
    L=[]
    for bar in range(25):
        b=bar*4
        if bar<1 or bar in(23,): L+=[(b,at(b)[0],1.9,.85),(b+2,at(b+2)[0] if at(b+2)[0]!=at(b)[0] else at(b)[1][2],1.4,.8),(b+3.5,at(b+4)[0]+1,.5,.6)]; continue
        for k in range(4):
            r,s,_=at(b+k); nx=at(b+k+1)[0]; neuf=k==0 or at(b+k-1)[0]!=r; bout=k==3 or nx!=r
            m=r if neuf else nx+(1 if (bar+k)%2 else -1) if bout else s[(k+bar)%3+1]
            while m<28: m+=12
            while m>46: m-=12
            L.append((b+k,m,1,.95 if k%2 else .88))
            if k==3 and bar%4==1: L.append((b+3.5,m,.45,.5))
    L.append((100,31,4.6,.9)); L.sort()
    for b,m,d,v in L:
        t=SW(b)*Q+rng.normal(-.004,.005); x,tu=CB[m]; n=int((d*Q+.05)*SR); s=np.arange(n)/SR; y=lire(x,np.arange(n)*2**(-tu/12)); rf=np.sqrt((x[600:600+12000]**2).mean()); pose('cb',y*np.clip((n/SR-s)/.05,0,1)[:,None]/rf*v,t-.008,1,-.05)
RH=[((1.5,1.8),),((0,.5),(2.5,1.2)),((1.5,.4),(3.5,.45)),((.5,2.4),),((1,.4),(2.5,.9))]
def piano(N):
    def ac(b,d,v,st=0,g='pp'):
        for j,m in enumerate(at(b+.01)[2]):
            x,tu=N['pn',g,m]; t=SW(b)*Q+.012+j*(st or .004)+rng.normal(0,.003); n=int((d*Q+.3)*SR); s=np.arange(n)/SR; y=lire(x,np.arange(n)*2**(-tu/12)); rf=10**(env(N['pn',g,m][0][:int(.6*SR)],1764).max()/20); pose('pn',y*np.where(s>d*Q,np.exp(-(s-d*Q)/.09),1)[:,None]*np.clip((n/SR-s)/.03,0,1)[:,None]/rf*v*rng.uniform(.88,1.08),t,1,-.32)
    for bar in range(25):
        b=bar*4
        if bar in(0,1,22,23): ac(b,1.95 if len(G[bar])==2 else 3.8,.7,.03); len(G[bar])==2 and ac(b+2,1.9,.65,.03); continue
        if bar in(20,21): [ac(b+o,d,.85,0,'mf') for o,d in((0,.6),(1.5,.4),(2,.8),(3.5,.4))]; continue
        for o,d in RH[(bar*3+bar//3)%5]: ac(b+o+(0 if o!=1.5 or isinstance(G[bar],str) else 0),d,.62+.02*max(0,bar-12),0,'mf' if bar>=16 else 'pp')
    ac(100,4.6,.75,.06)
    for b,m,d in SOLO+REP: # main droite, note à note
        x,tu=N['pn','mf',m]; v=1.15 if 56<=b<64 else .7; n=int((d*Q*1.05+.25)*SR); s=np.arange(n)/SR; rf=10**(env(x[:int(.6*SR)],1764).max()/20); pose('pn',lire(x,np.arange(n)*2**(-tu/12))*np.where(s>d*Q,np.exp(-(s-d*Q)/.07),1)[:,None]*np.clip((n/SR-s)/.03,0,1)[:,None]/rf*v*(1.1 if b%1 else 1),SW(b)*Q+.015+rng.normal(0,.004),1,-.22)
def cymbales(N):
    def cy(k,t,g,d,pan,h=1): x=N['cy',k]; n=int(min(d*4,len(x)/SR-.1)*SR); s=np.arange(n)/SR; doux=(.22+.78*np.clip(s/.035,0,1)) if k in('ride','pied') else 1; pose('cy',lire(x,np.arange(n)*h)*(doux*np.exp(-s/d)*np.clip((n/SR-s)/.1,0,1))[:,None]/abs(x).max()*g,t-.004,1,pan)
    for b in range(2,100):
        bar=b//4; k=b%4; f=.55 if bar in(0,1,22,23) else 1 if bar<16 else 1.25 if bar<20 else 1.5; hum=lambda:rng.normal(0,.005)
        cy('ride',SW(b)*Q+hum(),f*(.52 if k%2 else .42)*rng.uniform(.85,1.1),.5,.36,rng.uniform(.997,1.003))
        if k%2 and bar not in(0,22,23): cy('ride',SW(b+.5)*Q+hum(),f*.27*rng.uniform(.8,1.1),.4,.36,rng.uniform(.997,1.003))
        if k%2: cy('pied',b*Q+hum(),.13*min(1.1,f),.3,-.28)
    x=N['cy','roule']; d=env(x); p=int(np.argmax(np.convolve(d,np.ones(20)/20,'same')))*441; n0=int(6*Q*SR); p=max(p,n0); r=x[p-n0:p+int(.4*SR)].copy(); r*=(np.clip(np.arange(len(r))/n0,0,1)**2*np.clip((len(r)-np.arange(len(r)))/9000,0,1))[:,None]; pose('cy',r/abs(r).max()*.24,80*Q-n0/SR,1,.1)
    cy('crash',80*Q,.38,1.4,.12); cy('crash',88*Q,.13,1.6,-.15); cy('crash',100*Q,.12,2,.12)
    for j in range(5,0,-1): cy('dome',80*Q-j,.24,.7,.2) # compte à rebours sur le dôme de la cymbale
def batterie(N): # balais sur la caisse claire, grosse caisse effleurée, relances de fin de phrase
    import mido; E=[]; c=lambda b,m,v: E.append((max(0,SW(b)*Q+rng.normal(0,.004)),m,int(np.clip(v+rng.normal(0,4),1,127))))
    for b in range(4,100):
        bar=b//4; k=b%4; f=0 if bar in(1,22,23) else 1 if bar<10 else 1.25 if bar<16 else 1.6
        c(b,40,46+12*f) if k%2==0 else c(b,38,52+16*f); c(b,36,24+12*f)
        if f and rng.random()<.35: c(b+.5,38,30+14*f)
        if f>1 and rng.random()<.22: c(b+.5,36,44+8*f)
    for bar in(4,8,10,14): b=bar*4-1.5; [c(b+o,m,v) for o,m,v in((0,38,62),(.5,38,72),(1,45,66),(1.5,38,58))] # relances
    for o,m,v in((0,38,56),(.5,38,62),(1,48,62),(1.5,45,62),(2,38,64),(2.5,43,64),(3,41,66),(3.5,36,66)): c(60+o,m,v)
    for j in range(12): c(76+j//3+(0,.36,.5)[j%3],(38,38,48,38,48,45,38,45,43,38,43,41)[j],56+j*3)
    c(80,36,78); c(80,38,72); c(88,36,60); c(100,36,60)
    mf=mido.MidiFile(ticks_per_beat=960); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000)); tr.append(mido.Message('program_change',channel=9,program=40)); L=[]
    for t,m,v in E: L+=[(t,1,m,v),(t+.35,0,m,0)]
    last=0
    for t,o,m,v in sorted(L): k=round(t*1920); tr.append(mido.Message('note_on' if o else 'note_off',channel=9,note=m,velocity=v,time=k-last)); last=k
    f=OUT+'.bt'; mf.save(f+'.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.6','-r',str(SR),'-R','0','-C','0','-F',f+'.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f+'.mid'],check=True)
    with wave.open(f+'.wav') as w: x=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2)/32768.
    os.remove(f+'.mid'); os.remove(f+'.wav'); pose('bt',x,0,1)
def filtre(X,pts): f=np.fft.rfftfreq(len(X),1/SR); g=10**(np.interp(np.log10(np.maximum(f,10)),np.log10([p[0] for p in pts]),[p[1] for p in pts])/20); return np.fft.irfft(np.fft.rfft(X,axis=0)*g[:,None],len(X),axis=0)
if __name__=='__main__':
    N=charge()
    souffle(N,T,'tp',.12); souffle(N,X,'sx',-.2)
    for f in(basse,piano,cymbales,batterie): f(N)
    # couleur : trompette proche et chaude, contrebasse boisée, cymbales douces
    BUS['tp']=filtre(BUS['tp'],[(60,-20),(150,0),(300,2),(1500,0),(4000,-2),(9000,-6),(20000,-14)]); BUS['sx']=filtre(BUS['sx'],[(60,-20),(130,0),(300,1),(2000,0),(5000,-3),(12000,-9),(20000,-16)]); BUS['bt']=filtre(BUS['bt'],[(30,-10),(60,0),(2000,0),(7000,-4),(18000,-14)]); BUS['cb']=filtre(BUS['cb'],[(30,-12),(45,0),(120,1),(400,0),(900,3),(4000,-2),(12000,-14)]); BUS['pn']=filtre(BUS['pn'],[(60,-24),(140,-4),(300,0),(6000,-2),(16000,-8)]); BUS['cy']=filtre(BUS['cy'],[(100,-30),(300,-6),(1000,0),(5000,-2),(9000,-7),(18000,-16)])
    for k,db in(('tp',-18),('sx',-19.5),('cb',-21),('pn',-24),('cy',-33.5),("bt",-30.5)): x=BUS[k]; z=x[int(16*Q*SR):int(64*Q*SR)]; z=z[(z**2).mean(1)>1e-9]; e=np.sqrt((z**2).mean(1)); BUS[k]=x*10**(db/20)/np.sqrt((z[e>np.percentile(e,40)]**2).mean())
    # une même pièce pour tout le quartet : petites réflexions puis extinction d'environ 1,2 s
    n=int(1.7*SR); s=np.arange(n)/SR; ir=np.stack([rng.normal(size=n),rng.normal(size=n)],1)*np.exp(-s/.17)[:,None]*np.clip((s-.012)/.02,0,1)[:,None]; ir=filtre(ir,[(80,-18),(250,0),(2500,-3),(6000,-12),(16000,-30)]); ir/=np.sqrt((ir**2).sum(0))
    for d,a in((.011,.5),(.017,.4),(.023,.35),(.031,.3)): ir[int(d*SR),0]+=a*.5; ir[int((d+.003)*SR),1]+=a*.5
    dry=sum(BUS.values()); snd=BUS['tp']*.34+BUS['sx']*.32+BUS['bt']*.25+BUS['pn']*.3+BUS['cb']*.08+BUS['cy']*.3; m=len(dry)+n; wet=np.fft.irfft(np.fft.rfft(snd,m,axis=0)*np.fft.rfft(ir,m,axis=0),m,axis=0)[:len(dry)]
    M=dry+wet; M/=abs(M).max()*1.05
    for k in BUS: np.save(OUT+'.'+k+'.npy',BUS[k].astype('f4')) if '--pistes' in sys.argv else None
    with wave.open(OUT,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((M*32767).astype('<i2').tobytes())
