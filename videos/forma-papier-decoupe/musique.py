# Arrangement original de deux airs du domaine public, joué par la banque de sons libre FluidR3 GM.
# « Jingle Bells » (J. Pierpont, 1857) jusqu'à minuit, puis « We Wish You a Merry Christmas » (traditionnel).
# python3 musique.py musique.wav   (mido, fluidsynth et fluid-soundfont-gm requis)
import mido,random,subprocess,sys,os
random.seed(5); Q=60/224; T=60/168; MID=128*Q; EV=[]   # 32 mesures à 224 = minuit ; puis valse à 168
V=lambda v:max(1,min(127,int(v+random.uniform(-5,5))))
def n(ch,t,m,d,v):
    t=max(0,t+random.uniform(-.004,.004)); EV.append((t,1,ch,m,V(v))); EV.append((t+max(.05,d),0,ch,m,0))
# canal: (programme, volume, panoramique, réverbération)
I={0:(71,92,50,50),1:(9,84,88,60),2:(56,92,74,55),3:(61,82,54,55),4:(48,78,40,70),5:(45,88,34,45),6:(58,96,60,35),7:(32,92,64,20),8:(47,96,64,60),10:(52,74,64,80),11:(0,72,44,35),12:(14,80,90,80),13:(57,84,30,50)}
G,C,Am,D7,A7,G7=(43,(59,62,67)),(48,(60,64,67)),(45,(60,64,69)),(38,(60,62,66)),(45,(61,64,67)),(43,(59,62,65))
CH=[G,G,G,C,Am,D7,D7,G,G,G,G,C,Am,D7,D7,G]+[G,G,G,G,C,G,A7,D7,G,G,G,G,C,G,D7,G7]
VERSE=[[(62,1),(71,1),(69,1),(67,1)],[(62,3),(62,.5),(62,.5)],[(62,1),(71,1),(69,1),(67,1)],[(64,4)],[(64,1),(72,1),(71,1),(69,1)],[(66,4)],[(74,1),(74,1),(72,1),(69,1)],[(71,4)],
 [(62,1),(71,1),(69,1),(67,1)],[(62,4)],[(62,1),(71,1),(69,1),(67,1)],[(64,3),(64,1)],[(64,1),(72,1),(71,1),(69,1)],[(74,1)]*4,[(76,1),(74,1),(72,1),(69,1)],[(67,2),(74,2)]]
J=[[(71,1),(71,1),(71,2)],[(71,1),(71,1),(71,2)],[(71,1),(74,1),(67,1.5),(69,.5)],[(71,4)],[(72,1),(72,1),(72,1.5),(72,.5)],[(72,1),(71,1),(71,1),(71,.5),(71,.5)]]
CHO=J+[[(71,1),(69,1),(69,1),(71,1)],[(69,2),(74,2)]]+J+[[(74,1),(74,1),(72,1),(69,1)],[(67,3)]]
def drum(t,m,v): n(9,t,m,.1,v)
for b,(r,c) in enumerate(CH):
    t0=b*4*Q; full=b>=16; mid=b>=8
    for k in range(4): # pompe : tuba et contrebasse sur 1 et 3, accords sur 2 et 4
        t=t0+k*Q
        if k%2==0:
            m=r if k==0 else (r-5 if r>=43 else r+7)
            if b<31: n(6 if mid else 7,t,m,Q*.8,96); n(7,t,m,Q*.9,84)
        elif b<31:
            for x in c: n(5,t,x,Q*.5,82); n(11,t,x+(12 if full else 0),Q*.45,70)
            if full:
                for x in c: n(13,t,x,Q*.4,52)
        # grelots, tambourin, balais
        drum(t,83,92 if k%2==0 else 112); drum(t+Q/2,83,58); drum(t,54,34+(k%2)*24)
        if b>=2:
            if k%2: drum(t,38 if full else 40,74 if full else 58)
            else: drum(t,36,92 if full else 74)
            drum(t,42,46); drum(t+Q/2,42,30)
    if mid and b<31:
        for x in c: n(4,t0,x+(12 if full else 0),4*Q*.96,54 if not full else 66)
for b,bar in enumerate(VERSE):
    t=b*4*Q
    for m,d in bar:
        if b<8: n(0,t,m+12,d*Q*.9,92); n(1,t,m+24,d*Q,74)
        else: n(2,t,m,d*Q*.85,88); n(0,t,m+12,d*Q*.9,84); n(4,t,m+12,d*Q*.95,72); n(1,t,m+24,d*Q,66)
        t+=d*Q
# réponses entre les phrases
for b,ns in {1:(74,79,83),3:(76,79,84),5:(78,81,86),9:(86,83,79),19:(79,83,86,91),27:(91,86,83,79)}.items():
    for i,m in enumerate(ns): n(1,(b*4+1+i*.5)*Q,m,Q,78); n(0,(b*4+1+i*.5)*Q,m,Q*.45,70)
for b,bar in enumerate(CHO):
    t=(16+b)*4*Q; c=CH[16+b][1]
    for m,d in bar:
        L=d*Q*(.62 if d<=1 else .85); n(2,t,m,L,108); n(3,t,m,L,96); n(3,t,max([x for x in c if x<m] or [m-12]),L,84); n(1,t,m+24,d*Q,84); n(4,t,m+12,d*Q*.95,82); n(10,t,m,d*Q*.9,84)
        t+=d*Q
def roll(t0,t1,m,a,b,ch=8,st=.055):
    t=t0
    while t<t1: n(ch,t,m,st*1.4,a+(b-a)*(t-t0)/(t1-t0)); t+=st
roll(15*4*Q+2*Q,16*4*Q,43,50,100); roll(15*4*Q+2*Q,16*4*Q,38,34,92,9); drum(64*Q,49,104)
roll(31*4*Q,MID-.02,43,50,118); roll(31*4*Q+Q,MID-.02,38,40,110,9)
for i,m in enumerate((67,71,74,77,79,83,86,89)): n(1,31*4*Q+i*Q/2,m+12,Q,84); n(4,31*4*Q+i*Q/2,m,Q*.5,84)
# ---- minuit, en do majeur, à trois temps
W=[(-1,67,1),(0,72,1),(1,72,.5),(1.5,74,.5),(2,72,.5),(2.5,71,.5),(3,69,1),(4,69,1),(5,69,1),(6,74,1),(7,74,.5),(7.5,76,.5),(8,74,.5),(8.5,72,.5),(9,71,1),(10,67,1),(11,67,1),(12,76,1),(13,76,.5),(13.5,77,.5),(14,76,.5),(14.5,74,.5),(15,72,1),(16,69,1),(17,67,.5),(17.5,67,.5),(18,69,1),(19,74,1),(20,71,1),(21,72,2.6)]
for b,m,d in W:
    t=MID+b*T; L=d*T*.86; n(2,t,m,L,112); n(3,t,m,L,100); n(3,t,m-12,L,82); n(10,t,m,d*T*.95,96); n(4,t,m+12,d*T*.96,90); n(1,t,m+12,d*T,88); n(0,t,m+12,L,84)
F,Dm,E7,D9=(41,(57,60,65)),(38,(57,62,65)),(40,(56,62,64)),(38,(57,60,66))
WC=[(48,(60,64,67)),F,D9,G7,E7,Am,Dm,(48,(60,64,67))]
for b,(r,c) in enumerate(WC):
    t=MID+b*3*T; n(6,t,r,T*.85,104); n(7,t,r,T*.9,92); drum(t,36,100); n(12,t,c[-1]+12,2*T,80 if b%2==0 else 56)
    for x in c: n(4,t,x,3*T*.96,72); n(10,t,x,3*T*.96,70)
    for k in(1,2):
        for x in((c if b!=6 or k==1 else G7[1])): n(5,t+k*T,x,T*.5,88); n(11,t+k*T,x+12,T*.5,76); n(13,t+k*T,x,T*.4,58)
        drum(t+k*T,38,66)
    if b==6: n(6,t+2*T,43,T*.8,100)
    for k in range(6): drum(t+k*T/2,83,112 if k%2==0 else 66)
    for k in range(3): drum(t+k*T,54,52)
    if b in(0,4): drum(t,49,104); n(8,t,48,.6,112)
# coda : fanfare et accord final
t=MID+24*T
for i,m in enumerate((67,72,76,79,84,79)): n(2,t+i*T/2,m-(0 if m<84 else 0),T*.4,104); n(1,t+i*T/2,m+12,T,92); n(0,t+i*T/2,m+12,T*.4,84)
for k in range(6): drum(t+k*T/2,83,104 if k%2==0 else 70)
n(6,t,43,T*2.6,96); n(7,t,43,T*2.6,90); roll(t,t+3*T-.03,43,54,120)
for x in(59,62,67): n(4,t,x+12,3*T*.95,76); n(13,t,x,3*T*.9,64)
t=MID+27*T; [n(ch,t,m,.95,v) for ch,ms,v in((2,(72,76,84),112),(3,(60,64,67,72),108),(4,(72,76,79,84),100),(10,(72,76,79),96),(6,(36,),110),(7,(36,),100),(8,(48,),122),(1,(84,96),104),(12,(72,84),90),(11,(48,60,64,67),92)) for m in ms]
drum(t,49,116); drum(t,36,112); drum(t,83,120)
out=sys.argv[1]; mf=mido.MidiFile(ticks_per_beat=960); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000))
for ch,(p,v,pan,rv) in I.items():
    tr.append(mido.Message('program_change',channel=ch,program=p)); [tr.append(mido.Message('control_change',channel=ch,control=c,value=x)) for c,x in((7,v),(10,pan),(91,rv))]
tr.append(mido.Message('control_change',channel=9,control=7,value=88)); last=0
for t,on,ch,m,v in sorted(EV,key=lambda e:(e[0],e[1])):
    k=round(t*1920); tr.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=m,velocity=v,time=k-last)); last=k
mf.save(out+'.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r','44100','-R','1','-C','0','-F',out,'/usr/share/sounds/sf2/FluidR3_GM.sf2',out+'.mid'],check=True); os.remove(out+'.mid')
