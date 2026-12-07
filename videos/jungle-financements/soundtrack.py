"""Bande-son synthétisée (ambiance jungle + percussions + marimba) – 40 s, stéréo 48 kHz.
Usage : python3 soundtrack.py sortie.wav
"""
import sys, wave
import numpy as np

SR = 48000
DUR = 40.0
N = int(SR * DUR)
rng = np.random.default_rng(42)
L = np.zeros(N); Rr = np.zeros(N)
t_all = np.arange(N) / SR


def add(sig, start, pan=0.0, gain=1.0):
    i = int(start * SR)
    if i >= N:
        return
    sig = sig[: N - i] * gain
    l = np.cos((pan + 1) * np.pi / 4); r = np.sin((pan + 1) * np.pi / 4)
    L[i:i + len(sig)] += sig * l
    Rr[i:i + len(sig)] += sig * r


def lowpass(x, a):  # one-pole
    y = np.empty_like(x); acc = 0.0
    for i in range(len(x)):
        acc += a * (x[i] - acc); y[i] = acc
    return y


def env(n, att, rel):
    e = np.ones(n)
    a = int(att * SR); r = int(rel * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r)
    return e

# ---- forest air (filtered noise) ----
noise = rng.standard_normal(N)
air = lowpass(noise, 0.02)
air = air / np.abs(air).max()
swell = 0.6 + 0.4 * np.sin(t_all * 0.4)
add(air * swell * 0.12, 0, -0.3); add(np.roll(air, 9000) * swell * 0.12, 0, 0.3)

# ---- birds ----
for _ in range(70):
    st = rng.uniform(0, 37)
    dens = 0.4 if st > 31 else 1.0
    if rng.random() > dens:
        continue
    n_ch = rng.integers(1, 5)
    f0 = rng.uniform(2200, 4800)
    for k in range(n_ch):
        d = rng.uniform(0.05, 0.16); n = int(d * SR); tt = np.arange(n) / SR
        f = f0 * (1 + rng.uniform(-0.35, 0.35) * tt / d)
        ph = 2 * np.pi * np.cumsum(f) / SR
        s = np.sin(ph + 0.6 * np.sin(2 * np.pi * 40 * tt)) * np.sin(np.pi * tt / d) ** 2
        add(s, st + k * rng.uniform(0.09, 0.2), rng.uniform(-0.9, 0.9), 0.05)

# ---- insects (high buzz pulses) ----
for st in np.arange(0, 31, 2.7):
    d = 1.2; n = int(d * SR); tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * 6200 * tt) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * tt))) * np.sin(np.pi * tt / d)
    add(s, st + rng.uniform(0, 1), rng.uniform(-1, 1), 0.012)

# ---- percussion ----
BPM = 100; beat = 60 / BPM

def tom(freq=90, d=0.5):
    n = int(d * SR); tt = np.arange(n) / SR
    f = freq * (1 + 1.2 * np.exp(-tt * 30))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 7)

def shaker(d=0.07):
    n = int(d * SR); x = rng.standard_normal(n)
    x = x - lowpass(x, 0.3)
    return x * np.exp(-np.arange(n) / SR * 60)

pattern = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 0]
t = 5.6
step = 0
while t < 38.5:
    in_s5 = t > 31.2
    if 15.6 < t < 22.2:
        g = 0.35
    else:
        g = 0.55
    if pattern[step % 16]:
        add(tom(80 if step % 8 == 0 else 120, 0.5), t, rng.uniform(-.2, .2), g * (0.6 if in_s5 else 1))
    add(shaker(), t, 0.5 if step % 2 else -0.5, 0.05 if step % 2 else 0.08)
    t += beat / 4 * 2  # 8th notes
    step += 1

# ---- pad chords ----
def pad(freqs, d):
    n = int(d * SR); tt = np.arange(n) / SR; s = np.zeros(n)
    for f in freqs:
        for det in (-0.3, 0.3):
            s += np.sin(2 * np.pi * (f + det) * tt) + 0.3 * np.sin(2 * np.pi * 2 * (f + det) * tt)
    return s / len(freqs) * env(n, d * 0.35, d * 0.4)

A = 220.0
def note(semi):
    return A * 2 ** (semi / 12)
chords = [[-12, -5, 0, 3], [-16, -9, -4, 0], [-9, -5, -2, 3], [-14, -7, -2, 2]]  # Am F C G (approx voicings)
ct = 0.0; ci = 0
while ct < 39:
    d = beat * 8
    add(pad([note(s) for s in chords[ci % 4]], d + 1.5), ct, 0, 0.07 if ct < 31 else 0.1)
    ct += d; ci += 1

# ---- marimba melody for guide + end ----
def marimba(f, d=0.6):
    n = int(d * SR); tt = np.arange(n) / SR
    return (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 4 * f * tt) * np.exp(-tt * 30)) * np.exp(-tt * 6)
penta = [0, 3, 5, 7, 10, 12, 15]
mt = 22.4; k = 0
mel = [0, 2, 4, 3, 5, 4, 2, 1, 2, 4, 6, 5, 4, 2, 3, 0]
while mt < 38:
    add(marimba(note(penta[mel[k % 16]] + 12)), mt, 0.3 * np.sin(k), 0.16)
    mt += beat / 2; k += 1

# ---- whooshes at transitions ----
for x in (5.6, 15.6, 22.2, 31.2):
    d = 1.1; n = int(d * SR); tt = np.arange(n) / SR
    w = rng.standard_normal(n)
    cut = np.clip(0.02 + 0.25 * np.sin(np.pi * tt / d) ** 2, 0, 1)
    y = np.empty(n); acc = 0
    for i in range(n):
        acc += cut[i] * (w[i] - acc); y[i] = acc
    add(y * np.sin(np.pi * tt / d) ** 2, x - 0.6, -0.6 + 1.2 * 0.5, 0.35)

# ---- impact for "C'EST UNE JUNGLE" ----
add(tom(55, 1.6) * 1.0, 12.35, 0, 0.9)
add(shaker(0.4) * 2, 12.35, 0, 0.25)
# ---- final chime ----
for i, s in enumerate([0, 7, 12, 16]):
    add(marimba(note(s + 12), 2.5), 36.8 + i * 0.08, -0.3 + i * 0.2, 0.14)

# ---- master ----
fade = np.ones(N)
fi = int(0.6 * SR); fo = int(1.5 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
L *= fade; Rr *= fade
m = max(np.abs(L).max(), np.abs(Rr).max())
L = np.tanh(L / m * 1.2) * 0.85; Rr = np.tanh(Rr / m * 1.2) * 0.85
data = (np.stack([L, Rr], 1) * 32767).astype('<i2')
with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'soundtrack.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(data.tobytes())
print('ok')
