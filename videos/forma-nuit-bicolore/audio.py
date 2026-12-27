# Bruitages synthétisés, mixés avec la musique : python3 audio.py musique.wav son.wav
import numpy as np, wave, sys
SR=44100; N=45*SR; rng=np.random.default_rng(4); L=np.zeros(N+SR*4); Rr=np.zeros(N+SR*4)
def add(x,t,g=1,pan=0):
    i=int(t*SR)
    if i<0 or i>=N: return
    L[i:i+len(x)]+=x*g*np.cos((pan+1)*np.pi/4); Rr[i:i+len(x)]+=x*g*np.sin((pan+1)*np.pi/4)
f=lambda m:440*2**((m-69)/12)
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
MID=16*4*60/112; SFX=.5 # niveau des bruitages
def boom(t0,g,pan):
    t=np.arange(int(1.5*SR))/SR; x=np.sin(2*np.pi*(42*t+5*(1-np.exp(-18*t))))*np.exp(-5*t)+.5*nz(1.5,60,900)*np.exp(-6*t); add(x,t0,g,pan)
    n=int(1.2*SR); c=np.zeros(n+2000)
    for _ in range(70): i=int((rng.random()**.7)*n); c[i:i+300]+=rng.normal(size=300)*np.exp(-np.arange(300)/60)*rng.random()
    c=bp(c,1500,9000); add(c/np.abs(c).max(),t0+.35,g*.22,pan)
B=60/112
# papier
def whoosh(t0,g,pan):
    n=int(.42*SR); t=np.arange(n)/SR; add(nz(.42,300,2600)*np.sin(np.pi*t/.42)**2,t0-.12,g,pan)
ST=[0]+[k*60/140 for k in(8,16,24,32,40,48,56,64,88)]
for k,t in enumerate(ST): # chaque tableau : la feuille se déplie, puis les couches se dressent
    if k: add(crinkle(.6,130),t-.45,.42); [add(flap(),t-.42+i*.075,.36,(i-2)*.3) for i in range(5)]
    add(crinkle(1.1,60),t+.3,.17); [add(flap(),t+.35+i*.1,.17,rng.uniform(-.8,.8)) for i in range(8)]
for i,(t,h) in enumerate([(ST[k+1]+o,h) for k,o,h in[(k,.72,1.72) for k in range(7)]+[(7,.8,2.3)]]):
    d=1 if i%2==0 else -.4
    whoosh(t,.3,d*.4); add(flap(),t+.3,.6,d*.5); add(crinkle(.55,120),t+.25,.3,d*.5); whoosh(t+h+.45,.2,d*.4)
tr=nz(3.6,45,300); q=np.arange(len(tr))/SR; add(tr*np.sin(np.pi*q/3.6)*(.75+.25*np.sin(2*np.pi*4.67*q)**2),23.9,.2,.2) # métro aérien
# ville : rumeur, klaxons, foule
city=nz(34,60,420); q=np.arange(len(city))/SR; add(city*np.minimum(1,q/3)*np.minimum(1,(34-q)/2),.3,.05)
wind=nz(3.8,180,1500); q=np.arange(len(wind))/SR; add(wind*np.sin(np.pi*np.clip(q/3.8,0,1))**.7*(.65+.35*np.sin(2*np.pi*q/1.5)),0,.2) # vol au-dessus de la baie
whoosh(.35,.4,-.4); whoosh(3,.4,.3)
sea=nz(5,150,1200); q=np.arange(len(sea))/SR; add(sea*np.sin(np.pi*q/5)**1.3*(.6+.4*np.sin(2*np.pi*q/2.6)),6.4,.13,.3)
def crowd(t0,d,g,env): # rumeur de foule et applaudissements, sans voix de synthèse
    n=int(d*SR); t=np.arange(n)/SR; x=sum(nz(d,lo,hi)*(.6+.4*np.sin(2*np.pi*rng.uniform(.3,1.1)*t+rng.uniform(0,6))) for lo,hi in((350,900),(600,1600),(1000,2600)))/3; add(x*env(t/d),t0,g)
    for _ in range(int(d*90)): u=rng.random(); y=nz(.04,900,4200); add(y*np.exp(-np.arange(len(y))/300),t0+u*d,g*.35*rng.uniform(.3,1)*env(np.array([u]))[0],rng.uniform(-.8,.8))
crowd(27.4,7,.07,lambda u:u); crowd(MID-.05,5.4,.24,lambda u:np.minimum(1,u*22)*(1-u)**1.2)
for _ in range(230): # applaudissements du petit-déjeuner BNI
    t=20.9+rng.beta(1.6,1.6)*2.7; x=nz(.045,900,4200); add(x*np.exp(-np.arange(len(x))/330),t,.05*rng.uniform(.4,1),rng.uniform(-.7,.7))
for k,t in enumerate((0,.22,.55,1.0,1.3,1.75,2.2,2.65,3.1)): boom(MID+t,.42 if k<2 else .27,(-1)**k*.5)
X=np.stack([L,Rr])
rev=np.zeros_like(X)
for d,g in((.031,.2),(.047,.17),(.071,.13),(.113,.1),(.171,.06)): k=int(d*SR); rev[:,k:]+=X[::-1,:-k]*g
X=(X+rev)[:,:N]
with wave.open(sys.argv[1]) as w: Z=np.frombuffer(w.readframes(-1),'<i2').reshape(-1,2).T/32768
Z=np.pad(Z[:,:N],((0,0),(0,max(0,N-Z.shape[1])))); Z=Z/np.percentile(np.abs(Z),99.8)
X=Z*.5+np.tanh(X*SFX*.62)*.8; X/=max(1,np.abs(X).max()/.98); X[:,-int(.9*SR):]*=np.linspace(1,0,int(.9*SR))**1.3
with wave.open(sys.argv[2],'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((X.T*32767).astype('<i2').tobytes())
