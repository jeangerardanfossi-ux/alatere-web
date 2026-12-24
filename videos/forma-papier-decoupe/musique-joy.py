# Arrangement original de « Joy to the World » (L. Mason, 1839, d'après Haendel, domaine public), banque de sons libre FluidR3 GM.
# 140 à la noire : deux couplets de 40 temps en ré = minuit pile, puis reprise en mi et accord final.
# python3 musique-joy.py musique.wav   (mido, fluidsynth et fluid-soundfont-gm requis)
import mido,random,subprocess,sys,os
random.seed(7); Q=60/140; MID=80*Q; EV=[]
V=lambda v:max(1,min(127,int(v+random.uniform(-5,5))))
def n(ch,t,m,d,v):
    t=max(0,t+random.uniform(-.004,.004)); EV.append((t,1,ch,m,V(v))); EV.append((t+max(.05,d),0,ch,m,0))
def drum(t,m,v): n(9,t,m,.1,v)
def roll(t0,t1,m,a,b,ch=8,st=.055):
    t=t0
    while t<t1: n(ch,t,m,st*1.4,a+(b-a)*(t-t0)/(t1-t0)); t+=st
# canal: (programme, volume, panoramique, réverbération)
I={0:(71,92,50,50),1:(9,84,88,60),2:(56,94,74,55),3:(61,84,54,55),4:(48,82,40,70),5:(45,88,34,45),6:(58,96,60,35),7:(32,92,64,20),8:(47,96,64,60),10:(52,78,64,80),11:(0,72,44,35),12:(14,80,90,80),13:(57,84,30,50)}
# mélodie en ré, une ligne par mesure à deux temps : (note, durée en noires)
ME=[[(74,1),(73,.75),(71,.25)],[(69,1.5),(67,.5)],[(66,1),(64,1)],[(62,1.5),(69,.5)],[(71,1.5),(71,.5)],[(73,1.5),(73,.5)],[(74,1.5),(74,.5)],
 [(74,.5),(73,.5),(71,.5),(69,.5)],[(69,.75),(67,.25),(66,.5),(74,.5)],[(74,.5),(73,.5),(71,.5),(69,.5)],[(69,.75),(67,.25),(66,.5),(66,.5)],
 [(66,.5),(66,.5),(66,.5),(66,.25),(67,.25)],[(69,1.5),(67,.25),(66,.25)],[(64,.5),(64,.5),(64,.5),(64,.25),(66,.25)],[(67,1.5),(66,.25),(64,.25)],
 [(62,.5),(74,1),(71,.5)],[(69,.75),(67,.25),(66,.5),(67,.5)],[(66,1),(64,1)],[(62,2)],[]]
D,G,A,A7=(38,(62,66,69)),(43,(62,67,71)),(45,(61,64,69)),(45,(61,64,67))
HA=[(D,A),(D,D),(D,A7),(D,D),(G,G),(A,A7),(D,D),(D,D),(D,D),(D,D),(D,D),(D,D),(D,D),(A7,A7),(A7,A7),(D,G),(D,D),(D,A7),(D,D),(D,A7)]
def play(t0,bars,k,lv): # lv : 0 léger, 1 moyen, 2 plein, 3 minuit ; k : transposition
    for i,b in enumerate(bars):
        L=lv[i] if isinstance(lv,list) else lv; t=t0+i*2*Q
        for j,(r,c) in enumerate(HA[b]):
            tt=t+j*Q; r=r+k; c=[x+k for x in c]
            m=r if j==0 or HA[b][0]!=HA[b][1] else (r-5 if r-5>=36 else r+7)
            n(7,tt,m,Q*.8,88+L*4)
            if L: n(6,tt,m,Q*.7,84+L*7)
            for x in c: n(5,tt+Q/2,x,Q*.4,80+L*3); n(11,tt+Q/2,x+(12 if L>1 else 0),Q*.35,64+L*5)
            if L>1:
                for x in c: n(13,tt+Q/2,x,Q*.35,50+L*3)
            for x in c:
                if L: n(4,tt,x+(12 if L>1 else 0),Q*.98,50+L*8)
                if L>1: n(10,tt,x,Q*.98,52+L*7)
            # grelots en croches, charleston et caisse claire à contretemps
            drum(tt,83,104 if L else 92); drum(tt+Q/2,83,70); drum(tt+Q/4,83,36); drum(tt+3*Q/4,83,36)
            drum(tt,36,74+L*9); drum(tt+Q/2,38 if L>1 else 40,46+L*10); drum(tt+Q/2,54,40+L*6)
            if L>1 and j: drum(tt+3*Q/4,38,44)
        p=t
        for m,d in ME[b]:
            m+=k; e=d*Q*(.88 if d>.5 else .8)
            if L==0: n(0,p,m+12,e,96); n(1,p,m+24,d*Q,82); n(5,p,m+12,e,84)
            else:
                n(2,p,m,e,90+L*8); n(1,p,m+24 if m<76 else m+12,d*Q,72+L*5); n(0,p,m+12,e,78); n(4,p,m+12,d*Q*.96,68+L*8)
                if L>1:
                    c=[x+k for x in HA[b][min(1,int((p-t)/Q+.01))][1]]; n(3,p,m,e,84+L*6); n(3,p,max([x for x in c if x<m-2] or [m-12]),e,82); n(10,p,m,d*Q*.96,70+L*9)
            p+=d*Q
        if L==3 and i%2==0: n(12,t,[x+k for x in HA[b][0][1]][-1]+12,2*Q,72)
# couplet 1 : léger, l'orchestre entre à « let every heart » ; couplet 2 : plein
play(0,range(20),0,[0]*7+[1]*13)
play(40*Q,range(20),0,2)
# réponses pendant les notes tenues (« and heaven and nature sing »)
for v,g in((0,0),(40,14)):
    for b,ns in((12,(62,62,62,62)),(14,(61,61,61,61))):
        for i,m in enumerate(ns): n(3,(v+b*2+i*.5)*Q-Q*0,m,Q*.4,78+g); n(6,(v+b*2+i*.5)*Q,m-12,Q*.4,76+g)
    for i,m in enumerate((74,78,81,86,85,81,79,76)): n(1,(v+36+i*.5)*Q,m+12,Q,80); n(4,(v+36+i*.5)*Q,m,Q*.45,66+g)
drum(14*Q,49,70); roll(38*Q,40*Q-.02,45,46,104); roll(38*Q,40*Q-.02,38,30,92,9); drum(40*Q,49,106)
roll(77*Q,MID-.02,47,46,122); roll(78*Q,MID-.02,38,36,112,9)
# minuit, un ton plus haut : première phrase entière puis la conclusion
play(MID,[0,1,2,3,4,5,6,15,16,17],2,3)
for b in(0,8,14): drum(MID+b*Q,49,108); n(8,MID+b*Q,40,.6,114)
for i,m in enumerate((76,80,83,88)): n(1,MID+(6+i*.5)*Q,m,Q,84)
roll(MID+18*Q,MID+20*Q-.02,47,50,122)
# accord final en mi, avec un dernier éclat de cloches
t=MID+20*Q
for ch,ms,v in((2,(68,71,76),114),(3,(59,64,68,71),108),(4,(64,68,71,76,80,88),102),(10,(64,68,71,76),100),(6,(40,),112),(7,(40,),102),(12,(76,83),92),(11,(52,64,68,71),92),(13,(56,59,64),84)):
    for m in ms: n(ch,t,m,4*Q,v)
roll(t,t+3.2*Q,40,112,90); drum(t,49,118); drum(t,36,114)
for i in range(7): drum(t+i*Q/2,83,108-i*8)
for i,m in enumerate((76,80,83,88,92,95,100)): n(1,t+i*Q/4,m,Q*2,92); 
out=sys.argv[1]; mf=mido.MidiFile(ticks_per_beat=960); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=500000))
for ch,(p,v,pan,rv) in I.items():
    tr.append(mido.Message('program_change',channel=ch,program=p)); [tr.append(mido.Message('control_change',channel=ch,control=c,value=x)) for c,x in((7,v),(10,pan),(91,rv))]
tr.append(mido.Message('control_change',channel=9,control=7,value=88)); last=0
for t,on,ch,m,v in sorted(EV,key=lambda e:(e[0],e[1])):
    k=round(t*1920); tr.append(mido.Message('note_on' if on else 'note_off',channel=ch,note=m,velocity=v,time=k-last)); last=k
mf.save(out+'.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.5','-r','44100','-R','1','-C','0','-F',out,'/usr/share/sounds/sf2/FluidR3_GM.sf2',out+'.mid'],check=True); os.remove(out+'.mid')
