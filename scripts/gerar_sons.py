"""Gera efeitos sonoros e uma música de caixinha de música originais (sem direitos de autor).
Uso: python3 scripts/gerar_sons.py assets/sons
"""
import sys, wave, numpy as np

SR = 44100
out = sys.argv[1]
rng = np.random.default_rng(7)

def save(name, x, peak=0.9):
    x = np.asarray(x, dtype=np.float64)
    x = x / (np.max(np.abs(x)) + 1e-9) * peak
    st = np.stack([x, x], axis=1)
    with wave.open(f"{out}/{name}.wav", "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())

def t(d): return np.arange(int(SR * d)) / SR

def fade(x, a=0.003, r=0.02):
    n = len(x); e = np.ones(n)
    ai, ri = int(SR*a), int(SR*r)
    e[:ai] = np.linspace(0, 1, ai); e[-ri:] = np.linspace(1, 0, ri)
    return x * e

def lowpass(x, k):
    return np.convolve(x, np.ones(k)/k, mode="same")

# pop: bolha curta com queda de tom
tt = t(0.09)
f = 900 * np.exp(-tt * 25) + 300
pop = np.sin(2*np.pi*np.cumsum(f)/SR) * np.exp(-tt*45)
save("pop", fade(pop), 0.8)

# whoosh: ruído filtrado com envelope em sino
tt = t(0.55)
n = rng.standard_normal(len(tt))
env = np.sin(np.pi * tt / tt[-1]) ** 2
wh = lowpass(n, 18) * env - lowpass(n, 60) * env * 0.6
save("whoosh", fade(wh, 0.01, 0.05), 0.6)

# sino: parciais inarmónicas tipo sininho
def bell(f0, d=1.6, amp=1.0):
    tt = t(d); x = np.zeros_like(tt)
    for ratio, a, dec in [(1, 1, 2.5), (2.76, .5, 4), (5.4, .25, 6), (8.93, .12, 9)]:
        x += a * np.sin(2*np.pi*f0*ratio*tt) * np.exp(-tt*dec)
    return fade(x * amp, 0.002, 0.1)
_b2 = np.pad(bell(1568, 1.4, .6), (int(SR*.12), 0)); _b1 = bell(1046.5); _b2 = np.pad(_b2, (0, max(0, len(_b1)-len(_b2))))[:len(_b1)]
save("sino", _b1 + _b2, 0.7)

# brilho: vários sininhos agudos rápidos (estrelinha)
br = np.zeros(int(SR*1.0))
for i, fr in enumerate([2093, 2637, 3136, 3951, 3136]):
    s = bell(fr, 0.7, 0.5); o = int(SR*0.06*i)
    br[o:o+len(s)] += s[:len(br)-o]
save("brilho", br, 0.55)

# tique: clique suave para a contagem dos dias
tt = t(0.05)
tick = np.sin(2*np.pi*1800*tt) * np.exp(-tt*120)
save("tique", fade(tick, 0.001, 0.01), 0.6)

# música: caixinha de música, melodia original em Dó maior, 84 bpm, 44 s
bpm = 84; beat = 60 / bpm
mel = [("E5",1),("G5",1),("C6",2),("B5",1),("A5",1),("G5",2),("A5",1),("G5",1),("E5",1),("D5",1),("C5",4),
       ("D5",1),("E5",1),("G5",2),("A5",1),("C6",1),("B5",2),("A5",1),("G5",1),("E5",1),("F5",1),("G5",4)]
bass = ["C3","A2","F2","G2"]
NOTE = {"C":-9,"D":-7,"E":-5,"F":-4,"G":-2,"A":0,"B":2}
def hz(n): return 440 * 2 ** ((NOTE[n[0]] + 12*(int(n[1])-4)) / 12)
def mbox(f0, d):
    tt = t(d); x = (np.sin(2*np.pi*f0*tt) + .3*np.sin(2*np.pi*f0*2*tt) + .08*np.sin(2*np.pi*f0*3.01*tt))
    return fade(x * np.exp(-tt*3.2), 0.002, 0.05)
total = 44.0
mus = np.zeros(int(SR*total) + SR*3)
pos = 0.0
while pos < total:
    for n, b in mel:
        if pos >= total: break
        s = mbox(hz(n), 1.6) * 0.55; o = int(SR*pos); mus[o:o+len(s)] += s
        pos += b * beat * 0.5
bpos, i = 0.0, 0
while bpos < total:
    f0 = hz(bass[i % 4]); s = mbox(f0, 3.0) * 0.35 + mbox(f0*1.5, 3.0) * 0.15
    o = int(SR*bpos); mus[o:o+len(s)] += s; bpos += 4*beat; i += 1
mus = mus[:int(SR*total)]
fo = int(SR*2); mus[-fo:] *= np.linspace(1, 0, fo)
save("musica-caixinha", mus, 0.8)
print("ok")
