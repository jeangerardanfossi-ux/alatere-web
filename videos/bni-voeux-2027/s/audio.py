import numpy as np,json,wave
from numpy.random import default_rng
r=default_rng(3);d=json.load(open('snd.json'));SR=48000;B=d['B'];D=d['DROP'];N=int(d['END']*SR);L=np.zeros(N+SR*3);Rr=L.copy();mL=L.copy();mR=L.copy()
def add(t,x,g=1,p=0,mus=False):
  i=int(t*SR)
  if i<0:x=x[-i:];i=0
  a,b=(mL,mR) if mus else (L,Rr)
  n=min(len(x),len(a)-i);a[i:i+n]+=x[:n]*g*np.cos((p+1)*np.pi/4)*1.3;b[i:i+n]+=x[:n]*g*np.sin((p+1)*np.pi/4)*1.3
T=lambda s:np.arange(int(s*SR))/SR
def filt(x,lo,hi):
  X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(f/hi)**4)*(f/lo)**2/(1+(f/lo)**2);return np.fft.irfft(X,len(x))
ns=lambda s:r.standard_normal(int(s*SR))
def click(p=1):
  t=T(.12);return filt(ns(.12),1400,7000)*np.exp(-t*90)*.9+np.sin(2*np.pi*1900*p*t)*np.exp(-t*70)*.35+np.sin(2*np.pi*620*p*t)*np.exp(-t*55)*.5
def boom(s=1.2,f=55):
  t=T(s);return np.sin(2*np.pi*(f*t+30*(1-np.exp(-t*22))/22*3))*np.exp(-t*4.5)+filt(ns(s),60,900)*np.exp(-t*7)*.9
def whoosh(s,up=True):
  t=T(s);e=np.sin(np.pi*np.linspace(0,1,len(t))**(1.6 if up else .6))**2;return filt(ns(s),500,3800)*e
# hook
add(0,whoosh(.5),.5,.5);add(d['T_HIT'],boom(1.5),.95);add(1.0,boom(1.2,60),.6,-.3)
for i in range(150):
  t=d['T_HIT']+abs(r.gamma(2.0,.38));
  if t<2.5:add(t,click(r.uniform(.55,1.4)),r.uniform(.08,.32),r.uniform(-.9,.9))
add(1.8,whoosh(1.0),.4)
for t in d['bni']:add(t,click(.6),.75);add(t,boom(.35,90),.3)
add(d['plate'],boom(.5,80),.5);add(d['plate'],click(.5),.7)
for i,t in enumerate(d['lands']):add(t,click([1,1.12,1.26,1.5,1.68][i%5]),.75,(i%5-2)*.25);add(d['launches'][i],whoosh(.3),.16,(i%5-2)*.3)
for w in d['waves']:
  for k in range(6):add(w+.02+k*.07,click(.4),.1,r.uniform(-.6,.6))
add(D-1.35,whoosh(1.4),.5)
add(D,boom(2,48),1.0)
for i,t in enumerate(d['fw']):
  q=T(1.5);x=filt(ns(1.5),80,1400)*np.exp(-q*5)+boom(1.5,65)*.5;cr=filt(ns(1.5),3000,11000)*(r.random(len(q))<.012)*6*np.exp(-((q-.55)/.35)**2);add(t,x+cr,.34,r.uniform(-.7,.7))
# musique
m=lambda n:440*2**((n-69)/12)
def pluck(n,s=.5):
  t=T(s);f=m(n);return sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(5+h*3.5))/h**1.3 for h in range(1,7))
def mar(n,s=.45):
  t=T(s);f=m(n);return np.sin(2*np.pi*f*t)*np.exp(-t*8)+.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t*22)
def bass(n,s=.4):
  t=T(s);f=m(n);return np.tanh(1.8*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.exp(-t*3.2)*np.minimum(1,t*300)*np.minimum(1,(s-t)*60)
def pad(ns_,s):
  t=T(s);e=np.minimum(1,t*9)*np.minimum(1,(s-t)*7);return sum(sum(np.sin(2*np.pi*m(n)*(1+dd)*h*t+h)/h**1.7 for h in(1,2,3,4)) for n in ns_ for dd in(-.0025,.003))*e*.2
def kick():t=T(.3);return np.sin(2*np.pi*(48*t+110*(1-np.exp(-t*38))/38))*np.exp(-t*11)
def clap():t=T(.22);return filt(ns(.22),900,6500)*(np.exp(-t*24)+.6*np.exp(-np.abs(t-.014)*300))
def hat():t=T(.06);return filt(ns(.06),6500,14000)*np.exp(-t*70)
ch=[(60,64,67),(55,59,62),(57,60,64),(53,57,60)];mel=[72,76,79,76, 74,79,83,79, 72,76,81,76, 72,77,81,84]
for bar in range(-8,4):
  t0=D+bar*4*B
  if t0<3.1 or t0>d['END']-.2:continue
  c=ch[bar%4];F=bar>=0;lay=(bar+8)
  last=bar==3
  if last or t0+4*B>d['END']:pass
  add(t0,pad(c,4*B),.20 if F else .11,0,True)
  for b in range(4):
    t=t0+b*B
    if t>d['END']-.3:break
    add(t,kick(),.8 if F else .6,0,True)
    add(t+B/2,bass(c[0]-24,.2),.34,0,True);add(t,bass(c[0]-24,.22),.3,0,True)
    if b%2 and lay>=2:add(t,clap(),.34 if F else .22,0,True)
    if lay>=1:
      for q in(0,.5):add(t+B*q,hat(),.10 if q==0 else .17,.3,True)
    n=mel[(bar%4)*4+b];add(t,(pluck if F else mar)(n),.27 if F else .24,-.25,True)
    if lay>=3:add(t+B/2,mar(c[b%3]+12),.17,.35,True)
    if F:add(t,pluck(n+12),.11,.2,True);add(t+B/2,pluck(c[(b+1)%3]+24),.1,.4,True)
add(D+12*B,pad((60,64,67,72),1.0),.25,0,True)
# sidechain léger + mix
rev=np.zeros(int(1.1*SR));rev[:]=r.standard_normal(len(rev))*np.exp(-np.arange(len(rev))/SR*5.5)*.011
def cv(x):n=len(x)+len(rev);return np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(rev,n),n)[:len(x)]
o=np.stack([L*.8+mL*.62+cv(L+mL*.7),Rr*.8+mR*.62+cv(Rr+mR*.6)],1)[:N]
o=np.tanh(o/np.percentile(np.abs(o),99.7)*.85);o[-int(.35*SR):]*=np.linspace(1,0,int(.35*SR))[:,None]
w=wave.open('a.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((o*.89*32767).astype('<i2').tobytes());w.close()
