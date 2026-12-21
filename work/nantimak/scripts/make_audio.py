# "Nanti Mak Ajar..." mix. The user's Zain VO plays whole and untouched (gain only) from 0.
# Original synthesised score (piano + strings; no vocals, no recitation, no azan): warm piano -> near silence in the
# empty house -> strings for the regret -> uplifting for the morning and AMINA. Ducked under the voice. -14 LUFS.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; END = TT["END"]; N = int(SR * END)
rng = np.random.default_rng(7); db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    return a.reshape(-1, w.getnchannels()) if w.getnchannels() == 2 else np.repeat(a[:, None], 2, 1)
vo = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
src = load(f"{P}/assets/vo_src.wav"); vo[:min(N, len(src))] += src[:N]
def put(buf, sig, at, g=0.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i] * db(g); buf[i:i + len(sig), 0] += sig * np.sqrt((1 - pan) / 2) * 1.41; buf[i:i + len(sig), 1] += sig * np.sqrt((1 + pan) / 2) * 1.41
tt = lambda d: np.arange(int(d * SR)) / SR
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def piano(m, d=3.0, vel=1.0):
    t = tt(d); f = note(m)
    y = sum(a * np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k * k)) * np.exp(-t * (1.1 + 0.9 * k)) for k, a in enumerate([1, 0.45, 0.22, 0.1, 0.05], 1))
    return y * np.minimum(1, t / 0.004) * vel
def strings(ms, d, att=1.6, rel=2.2):
    t = tt(d); y = sum(np.sin(2 * np.pi * note(m) * t + 0.4 * np.sin(2 * np.pi * 5.2 * t) * 0.02) + 0.5 * np.sin(2 * np.pi * note(m) * 1.004 * t) + 0.3 * np.sin(2 * np.pi * note(m + 12) * 0.997 * t) for m in ms)
    return y * np.minimum(1, t / att) * np.minimum(1, np.maximum(0, d - t) / rel) / len(ms)
def whoosh(d=0.9): t = tt(d); return bandnoise(len(t), 300, 5000) * np.sin(np.pi * t / d) ** 2 * 0.6
def chime(f=1046.5, d=3.0): t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.4)) * np.exp(-t / 1.1) * np.minimum(1, t / 0.003) * 0.5
def shimmer(d=2.5): t = tt(d); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t / (0.5 + 0.2 * k)) * np.minimum(1, t / (0.02 + 0.05 * k)) for k, f in enumerate([1568, 2093, 2637, 3136])) * 0.25
def beat(): t = tt(0.35); return np.sin(2 * np.pi * (60 - 20 * t) * t) * np.exp(-t / 0.08)
def plop(): t = tt(0.5); return np.sin(2 * np.pi * (180 * np.exp(-t * 9) + 70) * t) * np.exp(-t / 0.12) + 0.2 * bandnoise(len(t), 200, 1200) * np.exp(-t / 0.03)

def tick(hi=1.0): t = tt(0.06); return bandnoise(len(t), 2500, 7000) * np.exp(-t / 0.008) * hi
def flip(): t = tt(0.25); return bandnoise(len(t), 1500, 8000) * np.sin(np.pi * t / 0.25) ** 3 * 0.6
def page(): t = tt(0.9); return bandnoise(len(t), 600, 7000) * (np.sin(np.pi * t / 0.9) ** 2) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)) * 0.6
def step(): t = tt(0.18); return (np.sin(2 * np.pi * 85 * t) * 0.8 + bandnoise(len(t), 200, 1500) * 0.5) * np.exp(-t / 0.035)
def tap(): t = tt(0.05); return bandnoise(len(t), 1000, 5000) * np.exp(-t / 0.006)
def bird(f0):
    t = tt(0.16); return np.sin(2 * np.pi * np.cumsum(f0 + 1400 * np.sin(np.pi * t / 0.16)) / SR) * np.sin(np.pi * t / 0.16) ** 2 * 0.4
# ---------- score: 66 BPM ----------
B = 60 / 66; BAR = 4 * B
WARM = [(48, [48, 52, 55]), (57, [57, 60, 64]), (53, [53, 57, 60]), (55, [55, 59, 62])]   # C Am F G
SAD = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [48, 52, 55]), (55, [55, 59, 62])]     # Am F C G
HOPE = [(53, [53, 57, 60]), (48, [48, 52, 55]), (55, [55, 59, 62]), (57, [57, 60, 64])]   # F C G Am
MW = [[64, 67, 72, None], [72, 71, 69, None], [69, 72, 65, None], [67, None, 62, None]]
MS = [[76, 74, 72, None], [72, 71, 69, None], [67, 69, 72, 74], [74, 71, None, None]]
MH = [[72, 74, 76, 77], [76, 72, None, 67], [74, 76, 79, None], [76, 74, 72, None]]
def bar(t0, prog, mel, b, g, arps=6, strg=True, melody=True):
    root, ch = prog[b % 4]
    if strg: put(mus, strings(ch, BAR + 1.5), t0, g - 5)
    put(mus, piano(root - 12, 4.0, 0.9), t0, g - 1)
    for k in range(arps):
        m = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0] + 12, ch[2]][k % 8]
        put(mus, piano(m, 2.4, 0.55), t0 + k * BAR / arps, g - 7, pan=-0.2 if k % 2 else 0.2)
    if melody:
        for k, m in enumerate(mel[b % 4]):
            if m: put(mus, piano(m, 3.0, 0.8), t0 + k * B, g - 3, pan=0.1)
t0, b = 0.0, 0
while t0 < 32.8 - BAR * 0.6:   # warm home, then time passing (busier arps)
    bar(t0, WARM, MW, b, -13, arps=6 if t0 < 17.4 else 8, strg=t0 > 8, melody=True); b += 1; t0 += BAR
# empty house: single sparse notes
for k, m in enumerate([69, 64, 65, 60, 64]): put(mus, piano(m, 4.0, 0.6), 33.2 + k * 2.6, -20)
put(mus, strings([45, 52, 57], 9.0, 4.0, 3.0), 37.5, -24)
t0, b = 46.4, 0
while t0 < 71.0:   # regret: strings + piano
    bar(t0, SAD, MS, b, -14 if 57 < t0 < 70 else -16, arps=4, melody=t0 > 55); b += 1; t0 += BAR
put(mus, strings([53, 57, 60, 65], 7.0, 2.5, 2.5), 71.0, -15)   # du'a: a held swell
t0, b = 75.6, 0
while t0 < END:   # morning, AMINA, closing, outro
    bar(t0, HOPE, MH, b, -12 if t0 < TT["outro"] else -15, arps=8, melody=t0 > 77); b += 1; t0 += BAR
tm = np.arange(N) / SR
mus *= np.clip((tm - 75.6) / 1.5, 0, 1)[:, None] * (tm >= 75.6)[:, None] + (tm < 75.6)[:, None]
# ducking under the voice (smoothed envelope)
env = np.abs(vo[:, 0]); k = int(0.25 * SR); env = np.convolve(env, np.ones(k) / k, "same"); env = np.clip(env / 0.05, 0, 1)
mus *= db(-5 * env)[:, None] * db(-14)
# ---------- SFX ----------
for a in np.arange(0.5, 17.4, 1.0): put(fx, tick(), a, -36, pan=0.4)
a = 17.4
while a < 32.8:   # the clock runs faster as the years go by
    put(fx, tick(), a, -32, pan=0.4); a += 0.9 if a < 20.1 else 0.22 if a < 23.4 else 0.6
put(fx, flip(), 18.6, -26, pan=0.3)
for a in np.arange(20.15, 23.3, 0.28): put(fx, flip(), a, -30 + rng.uniform(-2, 2), pan=0.3)
put(fx, shimmer(2), 23.6, -32); put(fx, shimmer(2), 25.9, -32)
put(fx, page(), 7.3, -22); put(fx, page(), 48.9, -22)
for a in (51.9, 53.0, 54.1): put(fx, page(), a, -34)
r = bandnoise(int(40 * SR), 700, 9000) * 0.5; r *= np.minimum(1, np.minimum(tt(40) / 2.5, (40 - tt(40)) / 2.5)); put(fx, r, 33.3, -27)
put(fx, whoosh(1.4), 32.9, -32)
for i, a in enumerate(np.arange(46.45, 48.6, 0.38)): put(fx, step(), a, -22, pan=0.4 - i * 0.12)
put(fx, shimmer(2.5), 59.0, -30); put(fx, shimmer(3.5), 67.9, -28)
for a in np.arange(73.6, 79.5, 0.9) + rng.uniform(0, 0.3, 7): put(fx, bird(2600 + rng.uniform(0, 900)), a, -30, pan=-0.5); put(fx, bird(3000), a + 0.18, -33, pan=-0.5)
put(fx, chime(1318.5), 75.4, -32)
put(fx, tap(), 77.9, -26); put(fx, tap(), 79.1, -28); put(fx, whoosh(0.9), 79.3, -26)
for a in (82.6, 84.25, 85.85, 87.35): put(fx, whoosh(0.5), a - 0.2, -30); put(fx, tap(), a + 0.5, -30)
put(fx, whoosh(0.9), 89.4, -28)
for a in np.arange(90.2, 96.5, 1.1) + rng.uniform(0, 0.3, 6): put(fx, bird(2800 + rng.uniform(0, 700)), a, -32, pan=-0.4)
put(fx, whoosh(0.8), TT["outro"] - 0.5, -28)
put(fx, chime(1046.5), TT["chime"], -22); put(fx, chime(1318.5), TT["chime"] + 0.12, -27)
# ---------- master ----------
mix = vo + mus + fx
fe = int((END - 1.2) * SR); mix[fe:] *= np.linspace(1, 0, N - fe)[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.8
tmp = OUT + ".tmp.wav"
with wave.open(tmp, "w") as o_:
    o_.setnchannels(2); o_.setsampwidth(2); o_.setframerate(SR); o_.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", OUT], check=True); os.remove(tmp)
r = subprocess.run(["ffmpeg", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
def rms(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
for a, c, nm in [(0, 17, "home"), (17.4, 32.8, "years"), (33, 46, "empty"), (48, 71, "regret"), (77, 89, "app"), (90, 97, "close"), (97.2, 102, "outro")]:
    i, j = int(a * SR), int(c * SR); print(nm, "voice", round(rms(vo[i:j]), 1), "music", round(rms(mus[i:j]), 1), "fx", round(rms(fx[i:j]), 1))
