# Composition originale « nuit à New York » : jazz medium swing en do mineur, 140 à la noire, banque de sons libre FluidR3 GM.
# 20 mesures = minuit pile, puis clin d'oeil à « Auld Lang Syne » (air traditionnel, domaine public) en mi bémol majeur.
# python3 musique-jazz.py musique.wav   (mido, numpy, fluidsynth et fluid-soundfont-gm requis)
import mido,random,subprocess,sys,os,wave
import numpy as np
random.seed(27); Q=60/140; EV=[]; CC=[]
SW=lambda b:int(b//1)+(lambda f:f*1.28 if f<=.5 else .64+(f-.5)*.72)(b%1) # croches ternaires
def n(ch,b,m,d,v,lay=0):
    t=max(0,SW(b)*Q+lay+random.uniform(-.006,.006)); e=max(t+.05,SW(b+d)*Q-.015); v=max(1,min(127,int(v+random.uniform(-6,6)))); EV.append((t,2,ch,m,v)); EV.append((e,0,ch,m,0))
def dr(b,m,v): n(9,b,m,.2,v)
# canal: (programme, volume, panoramique, réverbération) piano, vibraphone, contrebasse, trompette bouchée, ténor, trompette, trombone, section, guitare
I={0:(0,88,48,55),1:(11,78,92,75),2:(32,112,62,25),3:(59,104,72,70),4:(66,96,40,65),5:(56,92,76,60),6:(57,88,34,60),7:(61,74,56,65),8:(26,62,28,35)}
# accords : fondamentale à la basse, notes de la gamme utiles à la basse, voicing sans fondamentale
C={'Cm9':(36,(36,39,43,46),(58,62,63,67)),'CmM':(35,(35,38,43,47),(59,62,63,67)),'Cm7b':(34,(34,39,43,46),(58,60,63,67)),'Am7b5':(33,(33,36,39,43),(55,60,63,67)),'Abmaj':(32,(32,36,39,43),(55,58,60,63)),'G7b9':(31,(31,35,38,41),(53,56,59,63)),
 'F13':(29,(29,33,36,39),(57,62,63,67)),'C7b9':(36,(36,40,43,46),(58,61,64,67)),'Fm9':(29,(29,32,36,39),(56,60,63,67)),'Dm7b5':(38,(38,41,44,36),(53,56,60,62)),'Cm6':(36,(36,39,43,45),(57,62,63,67)),
 'Bb13':(34,(34,38,41,44),(56,60,62,67)),'Ebmaj':(39,(39,43,46,38),(55,58,62,65)),'Ab13':(32,(32,36,39,42),(54,60,63,65)),'C7':(36,(36,40,43,46),(58,62,64,67)),'Eb9':(39,(39,43,46,37),(55,58,61,65)),'Db9':(37,(37,41,44,35),(53,59,63,65)),'Eb69':(39,(39,43,46,48),(55,60,65,70))}
G=[('Cm9',),('CmM',),('Cm7b','Am7b5'),('Abmaj','G7b9'),
 ('Cm9',),('F13',),('Cm9',),('C7b9',),('Fm9',),('Dm7b5','G7b9'),('Cm6',),('Dm7b5','G7b9'),
 ('Fm9','Bb13'),('Ebmaj',),('Abmaj',),('Dm7b5','G7b9'),
 ('Cm9',),('Ab13',),('Fm9',),('Bb13',),
 ('Ebmaj','C7'),('Fm9','Bb13'),('Ebmaj','Eb9'),('Abmaj','Db9'),('Fm9','Bb13')]
at=lambda b:C[G[int(b//4)][min(len(G[int(b//4)])-1,int(b%4//(4/len(G[int(b//4)]))))]] if b<100 else C['Eb69']
# contrebasse : deux temps par mesure au début, puis marche avec note d'approche chromatique
for bar in range(25):
    b=bar*4
    if bar<2 or bar in(22,23):
        r,s,_=at(b); r2=at(b+2)[0]; n(2,b,r,1.7,104); n(2,b+2,r2 if r2!=r else s[2],1.2,96); n(2,b+3.5,at(b+4)[0]+(1 if bar%2 else -1),.45,82); continue
    for k in range(4):
        r,s,_=at(b+k); nx=at(b+k+1)[0]
        new=k==0 or at(b+k-1)[0]!=r; ends=at(b+k+1)[0]!=r or k==3
        m=r if new else (nx+(1 if (bar+k)%2 else -1) if ends else s[(k+bar)%3+1]); 
        if m-r>9: m-=12
        while m<28: m+=12
        n(2,b+k,m,.92,102 if k%2==0 else 108)
        if k==3 and bar%4==3: n(2,b+3.5,m,.3,70)
# piano, guitare et vibraphone : accompagnement en contretemps, jamais deux fois le même
RH=[((0,.4),(1.5,1.2)),((.5,.4),(2,1.5)),((1.5,.4),(3.5,.4)),((0,1.4),(2.5,.4)),((1,.4),(2.5,1))]
for bar in range(25):
    b=bar*4; q=bar in(0,1,22,23); lv=0 if q else 1 if bar<16 else 2
    if q: [n(0,b+j*.02,m,3.6,58) for j,m in enumerate(at(b)[2])]; [n(1,b+.04*j,m+12,3.4,54) for j,m in enumerate(at(b)[2])]
    else:
        for o,d in RH[(bar*3+bar//4)%5]: [n(0,b+o,m,d,58+lv*9) for m in at(b+o+(.5 if o%1 else 0) if int(b+o+.5)<100 else b+o)[2]]
    if bar>=4 and not q: [n(8,b+k,m,.35,38+lv*8+(k%2)*8) for k in range(4) for m in at(b+k)[2][:3]]
    if bar in(4,6,8,10,12,14): [n(1,b,m+12,3.5,46) for m in at(b)[2][1:]]
# batterie : balais, puis baguettes à partir de Times Square
for b in range(100):
    bar=b//4; k=b%4; L=0 if bar in(0,1,22,23) else 2 if bar>=16 else 1
    if L: dr(b,51,62+L*9+(k%2)*8); k%2 and dr(b+.5,51,46+L*9); dr(b,36,30+L*8)
    else: dr(b,42,34)
    if k%2: dr(b,44,64+L*8); 
    dr(b,38 if L<2 else 37 if k%2 else 36,(26+k%2*16) if L<2 else 50)
    if L and random.random()<.3: dr(b+.5,38,34+L*8)
for b in(15.5,31.5,47.5): dr(b-.5,38,58); dr(b,38,70); dr(b+.5,49,52)
for i in range(12): dr(76+i/3*1.0 if i%1 else 76+i//3+(i%3)*.32,(38,38,48,38,48,45,38,45,43,38,43,41)[i],62+i*5)
for b in(80,88): dr(b,49,112 if b==80 else 78); dr(b,36,104 if b==80 else 60)
def mel(ch,bar,ns,v,o=0,lay=.012): [n(ch,(bar-1)*4+b,m+o,d*.96,v+(8 if b%1 else 0),lay) for b,m,d in ns]
# appel d'ouverture au piano et vibraphone, soupir de trompette bouchée
mel(3,1,[(.5,67,.5),(1,70,.5),(1.5,72,2.3)],88); mel(3,2,[(.5,71,.5),(1,72,.5),(1.5,74,1),(2.5,71,1.4)],84)
mel(0,3,[(.5,75,.5),(1,79,.5),(1.5,82,.5),(2,81,.5),(2.5,79,.5),(3,75,.9)],74); mel(3,4,[(0,72,1.4),(1.5,70,.5),(2,68,.5),(2.5,67,1.2)],84)
# thème
mel(3,5,[(.5,67,.5),(1,70,.5),(1.5,72,1.8),(3.5,70,.5)],100); mel(3,6,[(0,69,1.4),(1.5,67,.5),(2,65,1.5)],96)
mel(3,7,[(.5,67,.5),(1,70,.5),(1.5,72,1),(2.5,75,1.4)],102); mel(3,8,[(0,73,1.4),(1.5,72,.5),(2,70,.5),(2.5,67,1.3)],98)
mel(3,9,[(.5,68,.5),(1,72,.5),(1.5,75,1.8),(3.5,75,.5)],104); mel(3,10,[(0,74,1.4),(1.5,72,.5),(2,71,1.3),(3.5,68,.5)],100)
mel(3,11,[(0,67,2.6),(3,63,.5),(3.5,62,.5)],96); mel(3,12,[(0,60,1.4)],90)
for bar,ns in((6,[(2.5,79,.5),(3,81,.5),(3.5,84,.4)]),(8,[(3,82,.5),(3.5,79,.4)]),(11,[(1.5,75,.5),(2,79,.5),(2.5,82,.9)])): mel(0,bar,ns,76); mel(1,bar,ns,64)
# pont au saxophone ténor
mel(4,12,[(1.5,62,.5),(2,65,.5),(2.5,68,.5),(3,71,.9)],92)
mel(4,13,[(0,72,1.4),(1.5,70,.5),(2,68,1),(3,67,.5),(3.5,65,.5)],100); mel(4,14,[(0,67,2),(2.5,70,.5),(3,74,.9)],100)
mel(4,15,[(0,72,1.4),(1.5,70,.5),(2,67,1),(3,63,.9)],98); mel(4,16,[(0,65,.9),(1,68,.5),(1.5,74,.5),(2,71,1.4),(3.5,67,.5)],104)
# montée : les cuivres se passent le motif jusqu'à minuit
for bar,ns in((17,[(.5,67,.5),(1,70,.5),(1.5,72,1.6)]),(18,[(.5,68,.5),(1,72,.5),(1.5,75,1.6)]),(19,[(.5,72,.5),(1,75,.5),(1.5,77,1.6)]),(20,[(.5,74,.5),(1,77,.5),(1.5,80,1.3)])):
    v=90+(bar-17)*7; mel(5,bar,ns,v); mel(4,bar,[(b,m-12 if m>74 else m,d) for b,m,d in ns],v); mel(6,bar,[(b,m-12,d) for b,m,d in ns],v-4); mel(7,bar,[(3,m,.4) for m in at(bar*4-1)[2]]+[(3.5,m,.3) for m in at(bar*4-1)[2]] if bar<20 else [(3,m,.8) for m in at(79)[2]],v)
# minuit : Auld Lang Syne, tout l'orchestre, puis la trompette bouchée seule
mel(5,20,[(3,70,.9)],112); T1=[(21,[(0,75,1.4),(1.5,75,.5),(2,75,1),(3,79,.9)]),(22,[(0,77,1.4),(1.5,75,.5),(2,77,1),(3,79,.8)])]
for bar,ns in T1:
    mel(5,bar,ns,114); mel(4,bar,ns,104,-12); 
    for b,m,d in ns: h=[x for x in(y+o for y in at((bar-1)*4+b)[2] for o in(0,12)) if m-13<x<m-2]; [n(7,(bar-1)*4+b,x,d*.9,98,.01) for x in h]; n(6,(bar-1)*4+b,h[0],d*.9,94,.01)
mel(3,23,[(0,63,1.4),(1.5,63,.5),(2,67,1),(3,70,.9)],102); mel(3,24,[(0,72,3.4)],100); mel(4,24,[(1.5,63,.5),(2,65,.5),(2.5,68,1.3)],78); mel(0,24,[(1,79,.5),(1.5,84,.5),(2,83,.5),(2.5,80,.5),(3,77,.8)],68)
mel(3,25,[(0,75,1.4),(1.5,72,.5),(2,72,1),(3,70,.9)],98)
for ch,ms,v in((0,(51,55,60,65,70,75),78),(1,(67,70,72,77,82),70),(2,(39,),104),(3,(75,),92),(4,(67,),76),(6,(58,),68)): [n(ch,100+(j*.09 if ch in(0,1) else 0),m,4.6,v) for j,m in enumerate(ms)]
[n(0,102+j*.25,m,2.5,58) for j,m in enumerate((82,84,87,89,94))]; dr(100,51,84); dr(100,36,60); dr(102.5,53,46)
# l'accompagnement s'écarte quand une note tenue du chant frotte d'un demi-ton
def paires():
    on={}; N=[]
    for e in sorted(EV):
        if e[1]==2: on.setdefault((e[2],e[3]),[]).append(e)
        elif on.get((e[2],e[3])): N.append((on[(e[2],e[3])].pop(0),e))
    return N
P=paires(); X=set()
for a,b in P:
    if a[2] in(3,4,5) and b[0]-a[0]>.3: X|={k for c,d in P if c[2] in(0,1,7,8) and (a[3]-c[3])%12==1 and min(b[0],d[0])-max(a[0],c[0])>.12 for k in(c,d)}
EV=[e for e in EV if e not in X]
if __name__=='__main__':
    out=sys.argv[1]; mf=mido.MidiFile(ticks_per_beat=960); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000))
    M=lambda t,o,*a,**k:CC.append((t,o,mido.Message(*a,**k)))
    for ch,(p,v,pan,rv) in I.items(): M(0,0,'program_change',channel=ch,program=p); [M(0,0,'control_change',channel=ch,control=c,value=x) for c,x in((7,v),(10,pan),(91,rv))]
    M(0,0,'program_change',channel=9,program=40); M(0,0,'control_change',channel=9,control=7,value=100); M(0,0,'control_change',channel=9,control=91,value=45); M(64*Q-.03,1,'program_change',channel=9,program=32); M(88*Q-.03,1,'program_change',channel=9,program=40)
    EV.sort(key=lambda e:(e[0],e[1])); end={}
    for i,(t,o,ch,m,v) in enumerate(EV): # vibrato sur les notes tenues des vents
        if o==2 and ch in(3,4,5): e=next(x[0] for x in EV[i+1:] if x[1]==0 and x[2]==ch and x[3]==m); M(t,1,'control_change',channel=ch,control=1,value=0); e-t>.55 and M(t+.3,1,'control_change',channel=ch,control=1,value=38)
        M(t,o,'note_on' if o else 'note_off',channel=ch,note=m,velocity=v)
    last=0
    for t,o,msg in sorted(CC,key=lambda e:(e[0],e[1])): k=round(t*1920); tr.append(msg.copy(time=k-last)); last=k
    mf.save(out+'.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r','44100','-R','1','-C','0','-F',out,'/usr/share/sounds/sf2/FluidR3_GM.sf2',out+'.mid'],check=True); os.remove(out+'.mid')
    # claquements de doigts sur les temps 2 et 4 des passages feutrés
    with wave.open(out) as w: X=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2).astype(float)
    R=np.random.default_rng(3); pk=np.percentile(np.abs(X),99.8)
    for b in list(range(1,16,2))+list(range(89,100,2)):
        for o in(0,.007,.013):
            k=2400; t=np.arange(k)/44100; F=np.fft.rfft(R.normal(size=k)); f=np.fft.rfftfreq(k,1/44100); s=np.fft.irfft(F*np.exp(-((f-2300)/900)**2),k); s*=np.exp(-t*140)/np.abs(s).max(); i=int((b*Q+o)*44100); X[i:i+k]+=np.outer(s,(.8,1))*pk*.22
    with wave.open(out,'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(44100); w.writeframes(np.clip(X,-32768,32767).astype('<i2').tobytes())
