# "Satu Zikir, 3 Kali" mix: Zain VO (gain only — never cut, shortened or sped up) + an original code-synthesised
# "spiritual cinematic" score (no vocals, no recitation): D Hijaz colour (D Eb F# G A Bb C), ~70 BPM,
# drone + string pad + oud-like Karplus-Strong plucks + soft daf + cinematic booms. The score ducks under the voice,
# and drops to a near-silent pad while the zikr itself is recited (46.4–56.3 s). Loudness -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; END = TT["END"]; N = int(SR * END)
rng = np.random.default_rng(7); db = lambda v: 10 ** (v / 20)
w = wave.open(f"{P}/assets/vo_src.wav"); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float32) / 32768
vo = np.zeros((N, 2), np.float32); vo[:min(N, len(v))] = v[:N]
mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
def put(buf, sig, at, g=0.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    sig = sig[:N - i] * db(g); buf[i:i + len(sig), 0] += sig * np.sqrt((1 - pan) / 2) * 1.41; buf[i:i + len(sig), 1] += sig * np.sqrt((1 + pan) / 2) * 1.41
tt = lambda d: np.arange(int(d * SR)) / SR
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def pad(ms, d, att=1.5, rel=2.0):
    t = tt(d); y = sum(np.sin(2 * np.pi * note(m) * t + np.sin(2 * np.pi * 0.2 * t) * 0.3) + 0.5 * np.sin(2 * np.pi * note(m) * 1.003 * t) + 0.25 * np.sin(2 * np.pi * note(m + 12) * 0.998 * t) for m in ms)
    return y * np.minimum(1, t / att) * np.minimum(1, np.maximum(0, d - t) / rel) / len(ms)
def oud(m, d=1.6):   # Karplus-Strong pluck
    f = note(m); n = int(d * SR); p = int(SR / f); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n):
        out[i] = buf[i % p]; buf[i % p] = 0.5 * (buf[i % p] + buf[(i + 1) % p]) * 0.996
    return out * np.minimum(1, tt(d) / 0.002)
def daf(low=True):
    t = tt(0.5)
    if low: return np.sin(2 * np.pi * (85 - 40 * t) * t) * np.exp(-t / 0.16) + 0.15 * bandnoise(len(t), 100, 800) * np.exp(-t / 0.03)
    return bandnoise(len(t), 900, 6000) * np.exp(-t / 0.04) * 0.6 + np.sin(2 * np.pi * 220 * t) * np.exp(-t / 0.05) * 0.3
def boom(d=3.0):
    t = tt(d); return np.sin(2 * np.pi * (55 - 20 * t / d) * t) * np.exp(-t / 0.9) + 0.4 * bandnoise(len(t), 30, 300) * np.exp(-t / 0.4)
def whoosh(d=0.9): t = tt(d); return bandnoise(len(t), 300, 5000) * np.sin(np.pi * t / d) ** 2 * 0.6
def chime(f=1046.5, d=3.0): t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.4)) * np.exp(-t / 1.1) * np.minimum(1, t / 0.003) * 0.5
def shimmer(d=2.5): t = tt(d); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t / (0.5 + 0.2 * k)) * np.minimum(1, t / (0.02 + 0.05 * k)) for k, f in enumerate([1568, 2093, 2637, 3136])) * 0.25
def tick(): t = tt(0.04); return bandnoise(len(t), 2500, 7000) * np.exp(-t / 0.006)
def clink(): t = tt(0.4); return (np.sin(2 * np.pi * 2350 * t) + 0.5 * np.sin(2 * np.pi * 3700 * t)) * np.exp(-t / 0.08) * 0.5

# ---------- score ----------
BPM = 70; B = 60 / BPM; BAR = 4 * B
HIJ = [50, 51, 54, 55, 57, 58, 60, 62, 63, 66, 67, 69]   # D Hijaz, 2 octaves
CH = [[50, 54, 57], [55, 58, 62], [48, 51, 55], [50, 54, 57]]   # D (hijaz I), Gm, Cm, D
MOT = [[7, 8, 9, 8, 7, 6, 5, 4], [4, 5, 6, 5, 4, 3, 2, 1], [3, 4, 5, 6, 7, 6, 5, 6], [7, 6, 5, 4, 3, 1, 2, 0]]  # oud phrases (scale idx, 8ths)
zA, zB, ap = TT["zikir"], TT["subhan"], TT["apakah"]
def section(t0):
    if t0 >= TT["outro"]: return "outro"
    if zA - 0.2 <= t0 < TT["maksud"]: return "zikir"
    if ap <= t0 < zA: return "hush"
    if TT["maksud"] <= t0 < zB: return "soft"
    return "full" if (TT["room"] - 0.4 <= t0 < ap or t0 >= zB) else "intro"
put(mus, pad([38, 45], END, 3, 3), 0, -18)                      # drone D/A all the way
b = 0
while b * BAR < END:
    t0 = b * BAR; s = section(t0); ch = CH[b % 4]
    g = {"intro": -15, "full": -14, "soft": -17, "hush": -24, "zikir": -30, "outro": -15}[s]
    put(mus, pad(ch, BAR + 1.6), t0, g)
    if s in ("intro", "full", "soft"):
        for k, idx in enumerate(MOT[b % 4]):
            if s == "intro" and k % 2: continue
            put(mus, oud(HIJ[idx] + 12), t0 + k * B / 2 + (0.02 if k % 2 else 0), -19 if s != "soft" else -22, pan=-0.25 if k % 2 else 0.25)
    if s == "full":
        for k in range(4):
            put(mus, daf(True), t0 + k * B, -16 if k in (0, 2) else -22)
            put(mus, daf(False), t0 + k * B + B / 2, -28, pan=0.3)
            if k == 3: put(mus, daf(False), t0 + k * B + 3 * B / 4, -31, pan=-0.3)
    b += 1
# cinematic hits
for at, g in [(3.38, -12), (5.54, -10), (TT["room"], -16), (35.84, -12), (42.92, -8), (zB + 0.17, -8), (TT["semoga"], -14)]: put(mus, boom(), at, g)
# ducking: music sits under the voice (envelope follower on the VO)
e = np.abs(vo).mean(1); k = int(0.25 * SR); e = np.convolve(e, np.ones(k) / k, "same"); act = np.clip(e / 0.02, 0, 1)
mus *= db(-5 * act)[:, None]
# overall score level, and an extra dip while the zikr is recited (smooth 0.6 s ramps)
tm = np.arange(N) / SR; zk = np.clip(np.minimum((tm - (zA - 0.9)) / 0.6, (TT["maksud"] + 0.4 - tm) / 0.6), 0, 1)
mus *= db(-17 - 11 * zk)[:, None]
# ---------- SFX ----------
for at in [TT[k] for k in ("q", "room", "kalimah", "timbang", "apakah", "scroll", "minit", "amal", "semoga")]: put(fx, whoosh(), at - 0.5, -30)
put(fx, whoosh(1.2), zA - 0.6, -32); put(fx, shimmer(3), zA, -34)
for at in (3.38, 3.6, 3.82): put(fx, clink(), at + 0.25, -30)
put(fx, shimmer(), 5.6, -32)
for i in range(int((TT["kalimah"] - TT["room"]) / 1.0)): put(fx, tick(), TT["room"] + 0.5 + i, -40, pan=0.5)   # room clock
for i in range(4): put(fx, whoosh(0.35), 34.05 + i * 0.16, -34)
put(fx, chime(1318.5), 35.9, -30)
for i in range(21): put(fx, clink(), 37.6 + i * (3.8 / 21) + 0.2, -38, pan=-0.4)
put(fx, shimmer(3), 43.0, -28); put(fx, chime(1046.5), 43.0, -28)
for m in TT["M"][:5]: put(fx, chime(1567.98, 1.5), m - 0.1, -38)
put(fx, shimmer(3), zB + 0.12, -28)
for i in range(6): put(fx, whoosh(0.4), TT["scroll"] + 0.3 + i * 0.62, -38, pan=-0.3)
for i in range(int((84.6 - 82.3) / 0.25)): put(fx, tick(), 82.3 + i * 0.25, -38)
for i, at in enumerate((89.4, 90.0, 90.6)): put(fx, chime(1174.7 * 2 ** (i * 4 / 12), 1.6), at, -28)
put(fx, shimmer(3), TT["semoga"] + 0.3, -32)
o = TT["outro"]; put(fx, whoosh(0.8), o - 0.5, -28)
put(mus, pad([62, 66, 69], END - o + 0.3, 0.8, 1.5), o - 0.3, -19)
put(fx, chime(1046.5), TT["chime"], -22); put(fx, chime(1318.5), TT["chime"] + 0.12, -27)
# ---------- master ----------
mix = vo * db(0) + mus + fx
fe = int((END - 1.2) * SR); mix[fe:] *= np.linspace(1, 0, N - fe)[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.8
tmp = OUT + ".tmp.wav"
with wave.open(tmp, "w") as o_:
    o_.setnchannels(2); o_.setsampwidth(2); o_.setframerate(SR); o_.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", OUT], check=True); os.remove(tmp)
r = subprocess.run(["ffmpeg", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
# music level check: voice vs music in the zikr window and elsewhere
def rms(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
for a, c, nm in [(1, 9, "hook"), (12, 27, "story"), (46.6, 56.1, "zikir"), (57.5, 69.5, "maksud"), (71, 96, "end")]:
    i, j = int(a * SR), int(c * SR); print(nm, "voice", round(rms(vo[i:j]), 1), "music", round(rms(mus[i:j]), 1), "fx", round(rms(fx[i:j]), 1))
