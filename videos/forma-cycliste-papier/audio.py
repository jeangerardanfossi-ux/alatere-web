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
def bell(t0,g=.16):
    for k in range(2):
        t=np.arange(int(1.1*SR))/SR; x=sum(a*np.sin(2*np.pi*q*t) for q,a in((2350,1),(3120,.5),(5480,.3)))*np.exp(-5.5*t)*(.75+.25*np.sign(np.sin(2*np.pi*24*t))); add(x,t0+k*.24,g*.5,.1)
B=60/112; BAR=4*B
CH=[(48,[64,67,72,76]),(43,[62,67,71,74]),(45,[64,69,72,76]),(41,[65,69,72,77])]
ML=[[(0,79),(1,76),(1.5,79),(2.5,84),(3.5,83)],[(0,81),(.5,79),(1.5,74),(2.5,76),(3.5,74)],[(0,76),(1,72),(1.5,76),(2.5,81),(3.5,79)],[(0,77),(.5,76),(1.5,72),(2,74),(3,79)]]
ML2=[[(0,84),(.5,83),(1,79),(2,76),(2.5,79),(3,84)],[(0,86),(1,83),(1.5,79),(2.5,83),(3,86)],[(0,88),(.5,86),(1,84),(2,81),(3,84)],[(0,81),(1,84),(1.5,86),(2,84),(3,83)]]
for b in range(21):
    t0=b*BAR; r,c=CH[b%4]; last=b>=19
    if b==20:
        for i,m in enumerate([48,60,64,67,72,79,84]): add(pluck(m,2.6),t0+i*.045,.34,(i-3)*.15)
        add(mal(96,2),t0+.36,.12); break
    if b==19: r,c=CH[1]
    if b<2:
        for i,m in enumerate(c): add(pluck(m),t0+i*B,.3,(i-1.5)*.3)
        continue
    for bt,g in((0,1),(1,.6),(1.5,.75),(2.5,.8),(3,.6),(3.5,.7)):
        for i,m in enumerate(c if bt in(0,1.5,3) else c[::-1]): add(pluck(m,.7),t0+bt*B+i*.011,.15*g,-.35)
    for bt,m in((0,r),(1.5,r),(2,r+7),(3.5,r+7)): add(bass(m),t0+bt*B,.34)
    if b>=3:
        for bt in np.arange(0,4,.5): x=nz(.07,4000,12000); add(x*np.exp(-np.arange(len(x))/600),t0+bt*B,.055 if bt%1 else .035,.4)
        for bt in(1,3): x=nz(.13,900,4500); add(x*np.exp(-np.arange(len(x))/1100),t0+bt*B,.1)
        for bt in(0,2,2.5): t=np.arange(int(.22*SR))/SR; add(np.sin(2*np.pi*(48*t+3*(1-np.exp(-30*t))))*np.exp(-16*t),t0+bt*B,.42)
        for bt,m in(ML2 if 7<=b%12<11 else ML)[b%4]: add(mal(m),t0+bt*B,.17,.25)
# sons de papier, calés sur l'image
add(crinkle(1.9,75),.85,.3)
for i in range(6): add(flap(),1.0+i*.27,.4,(i-2.5)*.2)
add(crinkle(3.2,85),3.2,.26)
for i in range(16): add(flap(),3.5+i*.19,.2,rng.uniform(-.8,.8))
t=6.6
while t<36.5: add(flap(),t,rng.uniform(.04,.1),rng.uniform(-.8,.8)); t+=rng.uniform(.25,.75)
add(crinkle(1.6,90),37.8,.26)
for i in range(6): add(flap(),39.05+i*.24,.38,(i-2.5)*.2)
add(crinkle(1.6,70),39,.24)
bell(5.05); bell(36.95); bell(42.0,.12)
for s in(9.6,14.2,19.4,25.4,31.4):
    add(crinkle(.4,90),s,.16)
    for i,m in enumerate((84,88,91,96)): add(mal(m,1.2),s+i*.06,.17)
# mer et mouettes
sea=nz(9,150,1400); tt=np.arange(len(sea))/SR; add(sea*np.sin(np.pi*tt/9)**1.3*(.6+.4*np.sin(2*np.pi*tt/2.6)),21.5,.12,.3)
for s in(22.6,23.1,25.9,28.2,28.6):
    t=np.arange(int(.34*SR))/SR; w=1500-700*t/.34+250*np.sin(np.pi*t/.34); p=2*np.pi*np.cumsum(w)/SR; add((np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3*p))*np.sin(np.pi*t/.34)**.7,s,.028,.5)
X=np.stack([L,Rr])
rev=np.zeros_like(X)
for d,g in((.031,.2),(.047,.16),(.071,.12),(.113,.08)): k=int(d*SR); rev[:,k:]+=X[::-1,:-k]*g
X=(X+rev)[:,:N]; X=np.tanh(X/np.percentile(np.abs(X),99.9)*.95)*.85; X[:,-SR:]*=np.linspace(1,0,SR)**1.3
with wave.open(sys.argv[1],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((X.T*32767).astype('<i2').tobytes())
