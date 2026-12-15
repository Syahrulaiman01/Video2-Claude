# "Allah Masih Sayang" mix. The supplied lecture audio already carries its own soft music bed,
# so no score is laid under it: the audio is used untouched (gain only, no cuts, no speed change),
# plus a few soft original SFX, and an original synthesised pad + chime under the silent AMINA outro.
# Loudness: -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; N = int(SR * TT["END"])
rng = np.random.default_rng(3); db = lambda v: 10 ** (v / 20)
w = wave.open(f"{P}/assets/vo_src.wav"); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float32) / 32768
vo = np.zeros((N, 2), np.float32); vo[:len(v)] = v[:N]
# AMINA CTA: the user's own approved Zain line from the "Perbaiki Solat" VO (46.75–51.72 s), whole, unchanged
c = wave.open(f"{P}/assets/cta_src.wav"); cv = np.frombuffer(c.readframes(c.getnframes()), np.int16).reshape(-1, 2).astype(np.float32) / 32768
i0 = int(TT["cta"] * SR); vo[i0:i0 + len(cv)] += cv[:N - i0] * db(4)
fx = np.zeros((N, 2), np.float32)
def place(sig, at, g):
    i = int(at * SR); sig = sig[:N - i] * db(g); fx[i:i + len(sig)] += sig[:, None] if sig.ndim == 1 else sig
def env(n, a, r): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / r)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def whoosh(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; return bandnoise(n, 300, 5000) * np.sin(np.pi * t / d) ** 2 * 0.6
def shimmer(d=2.2):
    n = int(d * SR); t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * f * t) * np.exp(-t / (0.5 + 0.2 * k)) * np.minimum(1, t / (0.02 + 0.05 * k)) for k, f in enumerate([1568, 2093, 2637, 3136])) * 0.25
def chime(f=1046.5, d=3.0):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.4)) * np.exp(-t / 1.1) * np.minimum(1, t / 0.003) * 0.5
def thud():
    n = int(0.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (70 - 30 * t) * t) * np.exp(-t / 0.12) + 0.3 * bandnoise(n, 80, 600) * np.exp(-t / 0.05))
def tick():
    n = int(0.04 * SR); t = np.arange(n) / SR; return bandnoise(n, 2500, 7000) * np.exp(-t / 0.006)
def pad(ms, d):
    n = int(d * SR); t = np.arange(n) / SR; f = lambda m: 440 * 2 ** ((m - 69) / 12)
    return sum(np.sin(2 * np.pi * f(m) * t) + 0.4 * np.sin(2 * np.pi * f(m) * 1.004 * t) for m in ms) * np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.5) / len(ms)

for tm in (TT["s2"], TT["s3"], TT["s4"], TT["s5"], TT["s6"], TT["s7"], TT["s8"]): place(whoosh(), tm - 0.55, -38)
place(shimmer(), 6.7, -36)              # hearts light up in the crowd
place(shimmer(), 9.7, -34)              # the sinner's heart too
place(thud(), 13.0, -32)                # stones slide off as he kneels
place(shimmer(3.0), 15.3, -32)          # stones rise as light
place(shimmer(), 21.1, -36)             # golden thread
place(chime(1318.5, 2.2), 24.3, -34)    # MUKMIN
place(shimmer(), 27.7, -36)             # light from the book
place(thud(), 32.8, -28)                # the fall
for k in range(26): place(tick(), 37.2 + k * 0.05 * (1 - k / 40), -40)    # counters
for k in range(26): place(tick(), 38.6 + k * 0.053 * (1 - k / 40), -40)
place(shimmer(3.0), 40.5, -32)
place(whoosh(1.2), 42.4, -36)           # old stones crumble
place(shimmer(3.0), 44.2, -34)          # flowers bloom
o = TT["outro"]; place(pad([60, 64, 67, 72], TT["END"] - o), o, -34); place(pad([48, 55], TT["END"] - o), o, -38)
place(chime(), TT["chime"], -26); place(chime(1318.5), TT["chime"] + 0.12, -32)

mix = vo + fx
tmp = OUT + ".tmp.wav"
with wave.open(tmp, "w") as o_:
    o_.setnchannels(2); o_.setsampwidth(2); o_.setframerate(SR); o_.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", OUT], check=True); os.remove(tmp)
r = subprocess.run(["ffmpeg", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
