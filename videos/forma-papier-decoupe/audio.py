# Bande-son originale synthétisée (aucun échantillon externe) : 112 bpm, 21 mesures = 45 s.
import numpy as np, wave, sys
SR=44100; N=45*SR; rng=np.random.default_rng(4); L=np.zeros(N+SR*4); Rr=np.zeros(N+SR*4)
def add(x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0 or i>=N: return
    L[i:i+len(x)]+=x*g*np.cos((pan+1)*np.pi/4); Rr[i:i+len(x)]+=x*g*np.sin((pan+1)*np.pi/4)
f=lambda m:440*2**((m-69)/12)
def pluck(m,d=1.1,br=.5):
    p=int(SR/f(m)); n=int(d*SR); b=rng.uniform(-1,1,p); b=np.convolve(np.r_[b,b,b],np.ones(5)/5,'same')[p:2*p]; out=np.zeros(n)
    for i in range(0,n,p):
        k=min(p,n-i); out[i:i+k]=b[:k]; b=.996*(br*b+(1-br)*np.roll(b,1))
    return out*np.minimum(1,(n-np.arange(n))/2000)
def mal(m,d=.9):
    t=np.arange(int(d*SR))/SR; w=2*np.pi*f(m); return (np.sin(w*t)*np.exp(-5*t)+.35*np.sin(4*w*t)*np.exp(-16*t)+.12*np.sin(10*w*t)*np.exp(-40*t))*np.minimum(1,t*600)
def bass(m,d=.5):
    t=np.arange(int(d*SR))/SR; w=2*np.pi*f(m); return (np.sin(w*t)+.25*np.sin(2*w*t))*np.exp(-4*t)*np.minimum(1,t*200)
def bp(x,lo,hi):
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); X*=1/(1+(lo/np.maximum(q,1))**4)/(1+(q/hi)**4); return np.fft.irfft(X,len(x))
def nz(d,lo,hi): x=bp(rng.normal(size=int(d*SR)),lo,hi); return x/np.abs(x).max()
def crinkle(d,dens=60):
    x=np.zeros(int(d*SR)+2000)
    for _ in range(int(d*dens)):
        i=int(rng.uniform(0,d)*SR); n=int(rng.uniform(60,900)); x[i:i+n]+=rng.normal(size=n)*np.exp(-np.arange(n)/(n/4))*rng.uniform(.1,1)**2
    x=bp(x,1400,8500); return x/np.abs(x).max()
def flap(): # une page qui claque
    n=int(.2*SR); t=np.arange(n)/SR; return nz(.2,500,5000)*np.minimum(1,t/.05)*np.exp(-np.maximum(0,t-.05)*38)
MID=16*4*60/112
def bell(t0,g=.16):
    for k in range(2):
        t=np.arange(int(1.1*SR))/SR; x=sum(q2*np.sin(2*np.pi*q*t) for q,q2 in((2350,1),(3120,.5),(5480,.3)))*np.exp(-5.5*t)*(.75+.25*np.sign(np.sin(2*np.pi*24*t))); add(x,t0+k*.24,g*.5,.1)
def horn(ms,d,at=.03):
    t=np.arange(int(d*SR))/SR; e=np.minimum(1,t/at)*np.minimum(1,(d-t)/.08); return sum(sum(np.sin(2*np.pi*f(m)*(1+.002*np.sin(33*t))*h*t)/h**1.25 for h in range(1,8)) for m in ms)*e/len(ms)
def boom(t0,g,pan):
    t=np.arange(int(1.5*SR))/SR; x=np.sin(2*np.pi*(42*t+5*(1-np.exp(-18*t))))*np.exp(-5*t)+.5*nz(1.5,60,900)*np.exp(-6*t); add(x,t0,g,pan)
    n=int(1.2*SR); c=np.zeros(n+2000)
    for _ in range(70): i=int((rng.random()**.7)*n); c[i:i+300]+=rng.normal(size=300)*np.exp(-np.arange(300)/60)*rng.random()
    c=bp(c,1500,9000); add(c/np.abs(c).max(),t0+.35,g*.22,pan)
B=60/112; BAR=4*B; SW=.63 # croches ternaires
sw=lambda b: np.floor(b)+(SW if b%1==.5 else b%1)
# fa majeur, jazz de club : Fmaj7 Dm7 Gm7 C7
CH=[(41,[57,60,64,69]),(38,[53,57,60,65]),(43,[53,58,62,65]),(36,[52,58,62,64])]
WB=[[41,45,48,45],[38,41,45,44],[43,46,50,46],[36,40,43,40]]
ML=[[(0,72),(1.5,76),(2,77),(3.5,72)],[(0,74),(.5,72),(1.5,69),(2.5,72)],[(0,70),(1,74),(1.5,77),(2.5,81),(3.5,79)],[(0,76),(.5,74),(1.5,70),(2.5,72)]]
ML2=[[(0,81),(.5,84),(1.5,81),(2.5,77),(3,79)],[(0,81),(1.5,77),(2,74),(3.5,72)],[(0,74),(.5,77),(1,81),(2,82),(3.5,81)],[(0,79),(1.5,76),(2.5,74),(3,72)]]
kick=lambda: (lambda t: np.sin(2*np.pi*(48*t+3*(1-np.exp(-30*t))))*np.exp(-16*t))(np.arange(int(.22*SR))/SR)
def drums(t0,soft=1):
    for bt in(0,1,1.5,2,3,3.5): x=nz(.16,6000,14000); add(x*np.exp(-np.arange(len(x))/1500),t0+sw(bt)*B,.05*soft,.35)
    for bt in(1,3): x=nz(.2,1200,6500); add(x*np.exp(-np.arange(len(x))/1700),t0+bt*B,.085*soft,-.1)
    for bt in(0,2): add(kick(),t0+bt*B,.3*soft)
for b in range(16):
    t0=b*BAR; r,c=CH[b%4]
    if b<2:
        for i,m in enumerate(c): add(pluck(m,1.6),t0+i*B,.26,(i-1.5)*.3)
        if b==1: [add(mal(m,1.5),t0+(2+i*.5)*B,.13) for i,m in enumerate((72,76,79,84))]
        continue
    for bt in(0,1.5,2.5) if b%2 else (.5,2,3.5):
        for i,m in enumerate(c): add(pluck(m,.8,.55),t0+sw(bt)*B+i*.008,.13,-.35)
    for i,m in enumerate(WB[b%4]): add(bass(m+(0 if m>=40 else 12)-0,.6),t0+i*B,.36)
    drums(t0)
    if b>=3:
        for bt,m in(ML2 if b in(7,8,9,10,14) else ML)[b%4]: add(mal(m,1.3),t0+sw(bt)*B,.16,.25)
    if 11<=b<15: add(horn([x+0 for x in c[1:]],.28),t0+sw(3.5)*B,.05,.3)
# minuit : Auld Lang Syne (domaine public)
AL=[(-1,60,1),(0,65,1.5),(1.5,65,.5),(2,65,1),(3,69,1),(4,67,1.5),(5.5,65,.5),(6,67,1),(7,69,1),(8,65,1.5),(9.5,65,.5),(10,69,1),(11,72,1),(12,74,3),(15,72,1),(16,77,3.6)]
for bt,m,d in AL:
    t0=MID+bt*B; add(horn([m],d*B*.95),t0,.17,.1); add(horn([m-12],d*B*.95),t0,.08,-.3); add(mal(m+12,1.6),t0,.13,.3)
AC=[(0,41,[57,60,65]),(4,36,[58,60,64]),(8,41,[57,60,65]),(10,41,[57,63,65]),(12,46,[58,62,65]),(14,36,[58,60,64]),(16,41,[57,60,65,69])]
for i,(bt,rr,c) in enumerate(AC):
    n=(AC[i+1][0] if i+1<len(AC) else 20)-bt
    for q in range(0,n if i<6 else 1,2 if i<6 else 9):
        add(bass(rr+(12 if rr<40 else 0),1.0),MID+(bt+q)*B,.4)
        for k,m in enumerate(c): add(pluck(m,2.4 if i==6 else 1.2),MID+(bt+q)*B+k*.02,.19,(k-1)*.35)
    add(horn(c,n*B*.96,.08),MID+bt*B,.075,-.1)
for b in range(4): drums(MID+b*BAR,.9)
for t0 in(MID,MID+16*B): x=nz(2.2,4000,14000); add(x*np.exp(-np.arange(len(x))/22000),t0,.16)
# papier
def whoosh(t0,g,pan):
    n=int(.42*SR); t=np.arange(n)/SR; add(nz(.42,300,2600)*np.sin(np.pi*t/.42)**2,t0-.12,g,pan)
ST=[0]+[k*9*B for k in range(1,7)]+[72*B]
for k,t in enumerate(ST): # chaque tableau : la feuille se déplie, puis les couches se dressent
    if k: add(crinkle(.6,130),t-.45,.42); [add(flap(),t-.42+i*.075,.36,(i-2)*.3) for i in range(5)]
    add(crinkle(1.1,60),t+.3,.17); [add(flap(),t+.35+i*.1,.17,rng.uniform(-.8,.8)) for i in range(8)]
for i,(t,h) in enumerate(zip([s+o for s,o in zip(ST,(1.6,1.4,1.4,1.4,1.4,1.4,1.05))],(2,2.1,2.1,2.1,2.1,2.1,2.2))):
    d=1 if i%2==0 else -.4
    whoosh(t,.3,d*.4); add(flap(),t+.3,.6,d*.5); add(crinkle(.55,120),t+.25,.3,d*.5); whoosh(t+h+.45,.2,d*.4)
    for k,m in enumerate((84,88,91)): add(mal(m,.8),t+h+.85+k*.05,.1,-.6)
    for k,m in enumerate((77,81,84,89)): add(mal(m,1.2),t+.32+k*.055,.13)
bell(.95); bell(10.75,.1); bell(40.2,.12)
# ville : rumeur, klaxons, foule
city=nz(34,60,420); q=np.arange(len(city))/SR; add(city*np.minimum(1,q/3)*np.minimum(1,(34-q)/2),.3,.05)
for t,p in((12.9,-.6),(13.1,-.6),(22.9,.6)): add(horn([65,69],.17),t,.035,p)
sea=nz(7,150,1200); q=np.arange(len(sea))/SR; add(sea*np.sin(np.pi*q/7)**1.3*(.6+.4*np.sin(2*np.pi*q/2.6)),4.6,.13,.3)
def crowd(t0,d,g,env):
    n=int(d*SR); t=np.arange(n)/SR; x=np.zeros(n)
    for _ in range(46):
        p=rng.uniform(170,420)*(1+.12*np.sin(2*np.pi*rng.uniform(.3,1.3)*t+rng.uniform(0,6))+.01*np.sin(2*np.pi*6*t)); ph=2*np.pi*np.cumsum(p)/SR+rng.uniform(0,6); x+=(np.sin(ph)+.6*np.sin(2*ph)+.5*np.sin(3*ph)+.3*np.sin(4*ph))*(.5+.5*np.sin(2*np.pi*rng.uniform(.4,1.6)*t+rng.uniform(0,6)))
    x=bp(x,400,2600); x=x/np.abs(x).max()+.5*nz(d,700,3200); add(x*env(t/d),t0,g)
crowd(29.0,5.4,.07,lambda u:u); crowd(MID-.05,5.4,.24,lambda u:np.minimum(1,u*22)*(1-u)**1.2)
for n in range(5,0,-1): add(mal(72,.5),MID-n,.3); x=nz(.06,1500,7000); add(x*np.exp(-np.arange(len(x))/500),MID-n,.2)
for _ in range(230): # applaudissements du petit-déjeuner BNI
    t=25.0+rng.beta(1.6,1.6)*3.6; x=nz(.045,900,4200); add(x*np.exp(-np.arange(len(x))/330),t,.05*rng.uniform(.4,1),rng.uniform(-.7,.7))
for k,t in enumerate((0,.22,.55,1.0,1.3,1.75,2.2,2.65,3.1,3.5)): boom(MID+t,.42 if k<2 else .27,(-1)**k*.5)
X=np.stack([L,Rr])
rev=np.zeros_like(X)
for d,g in((.031,.2),(.047,.17),(.071,.13),(.113,.1),(.171,.06)): k=int(d*SR); rev[:,k:]+=X[::-1,:-k]*g
X=(X+rev)[:,:N]; X=np.tanh(X/np.percentile(np.abs(X),99.8)*.9)*.85; X[:,-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))**1.3
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((X.T*32767).astype('<i2').tobytes())
