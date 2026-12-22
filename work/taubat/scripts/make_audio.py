# "Dah Berkali-kali Bertaubat" mix: the user's Zain VO, whole and untouched (gain only), plus sound effects only.
# No music at all, as requested. Loudness -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; END = TT["END"]; N = int(SR * END)
rng = np.random.default_rng(11); db = lambda v: 10 ** (v / 20)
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
def tick(): t = tt(0.05); return bandnoise(len(t), 2500, 8000) * np.exp(-t / 0.007)
def pop(f=520): t = tt(0.18); return np.sin(2 * np.pi * (f + 500 * np.exp(-t * 40)) * t) * np.exp(-t / 0.05)
def thud(): t = tt(0.6); return np.sin(2 * np.pi * (48 + 90 * np.exp(-t * 18)) * t) * np.exp(-t / 0.16) + 0.25 * bandnoise(len(t), 100, 2000) * np.exp(-t / 0.03)
def boom(): t = tt(2.0); return np.sin(2 * np.pi * (38 + 60 * np.exp(-t * 6)) * t) * np.exp(-t / 0.6) + 0.15 * bandnoise(len(t), 60, 600) * np.exp(-t / 0.4)
def glitch(d=0.45):
    t = tt(d); g = (np.floor(t * 38) % 2) * (rng.uniform(0.3, 1, len(t)) > 0.5); return bandnoise(len(t), 400, 9000) * g * np.exp(-t / d) * 0.8 + np.sign(np.sin(2 * np.pi * 110 * t)) * 0.15 * g * np.exp(-t / 0.15)
def beat(): t = tt(0.35); return np.sin(2 * np.pi * (58 - 18 * t) * t) * np.exp(-t / 0.08)
def alarm(): t = tt(0.9); f = np.where(t < 0.45, 880, 660); return np.sin(2 * np.pi * f * t) * np.minimum(1, np.minimum(t / 0.02, (0.9 - t) / 0.05)) * (np.mod(t, 0.45) < 0.38) * 0.35
def flipc(): t = tt(0.12); return bandnoise(len(t), 1500, 7000) * np.sin(np.pi * t / 0.12) ** 2
def swish(d=0.6): t = tt(d); return bandnoise(len(t), 1500, 9000) * np.sin(np.pi * t / d) ** 3 * 0.5
def buzz(): t = tt(0.4); return np.sign(np.sin(2 * np.pi * 140 * t)) * np.exp(-t / 0.15) * 0.25 + np.sin(2 * np.pi * 70 * t) * np.exp(-t / 0.2) * 0.3
def rise(d=1.2, f0=300, f1=1200): t = tt(d); f = f0 + (f1 - f0) * (t / d) ** 2; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 2 * 0.3
def step(): t = tt(0.15); return (np.sin(2 * np.pi * 90 * t) * 0.8 + bandnoise(len(t), 200, 1800) * 0.5) * np.exp(-t / 0.03)
# ---------- SFX timeline ----------
for k in ("s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10"): put(fx, whoosh(0.8), TT[k] - 0.45, -26)
put(fx, glitch(), 0.1, -28); put(fx, thud(), 0.2, -24)
for k in range(2, 13): put(fx, tick(), 0.4 + 7.2 * ((k - 1) / 11) ** 0.5, -24, pan=0.2)
for a, f in ((0.9, 660), (4.2, 780), (6.5, 440)): put(fx, pop(f), a, -22)
put(fx, glitch(0.5), 6.35, -24); put(fx, thud(), 6.75, -20)
for i in range(5): put(fx, pop(380 + 60 * i), 8.3 + i * 0.12, -28, pan=-0.6 + 0.3 * i)
for i in range(7): put(fx, flipc(), 10.7 + i * 2.0 / 7, -24)
for a in np.arange(14.2, 21.2, 0.84): put(fx, beat(), a, -18); put(fx, beat(), a + 0.2, -23)
put(fx, thud(), 17.6, -22); put(fx, thud(), 19.1, -22); put(fx, swish(), 19.0, -28)
put(fx, boom(), 21.4, -18); put(fx, glitch(0.6), 21.45, -24); put(fx, alarm(), 21.8, -30); put(fx, swish(0.5), 22.5, -28); put(fx, pop(300), 24.6, -24)
for a in (26.62, 28.68, 31.0): put(fx, pop(600), a, -22); put(fx, thud(), a + 1.05, -20); put(fx, swish(0.3), a + 0.95, -28)
put(fx, swish(1.0), 35.55, -24); put(fx, buzz(), 38.4, -26)
put(fx, boom(), 39.65, -18); put(fx, whoosh(0.6), 40.45, -26); put(fx, pop(500), 42.9, -24); put(fx, whoosh(0.6), 43.0, -26); put(fx, swish(0.5), 44.9, -22)
put(fx, thud(), 45.95, -20); put(fx, rise(1.0, 250, 900), 46.6, -26); put(fx, shimmer(2), 47.4, -28)
put(fx, swish(1.1), 48.15, -26); put(fx, chime(880), 49.6, -26)
put(fx, rise(1.6, 200, 700), 50.8, -28); put(fx, shimmer(3), 52.4, -22); put(fx, chime(1046.5), 52.45, -24); put(fx, chime(1318.5), 52.6, -28)
put(fx, rise(0.9, 300, 800), 54.7, -28); put(fx, rise(1.1, 400, 1200), 56.3, -26); put(fx, chime(1568), 56.3, -30)
for a in np.arange(55.05, 57.4, 0.45): put(fx, step(), a, -26)
put(fx, whoosh(0.8), TT["outro"] - 0.5, -24)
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
for a, c in [(0, 8), (8, 21), (21, 34), (34, 46), (46, 57.4), (57.4, 63)]:
    i, j = int(a * SR), int(c * SR); print(a, c, "voice", round(rms(vo[i:j]), 1), "fx", round(rms(fx[i:j]), 1))
