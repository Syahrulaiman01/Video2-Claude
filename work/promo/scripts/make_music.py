# AMINA promo (30 s): original code-synthesised, cheerful magical score (no vocals, no Quran recitation).
# 120 BPM, F major (F C Dm Bb), oud-like plucks, bells, warm pads, soft bass, light modern percussion + soft SFX on the cuts.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = f"{P}/rm/public/music.wav"; SR = 48000; END = 30.0; N = int(SR * END)
T = dict(mode=4.0, quran=7.5, studio=11.0, cikgu=14.5, solat=18.0, kuiz=21.0, fam=24.0, outro=26.0, chime=28.0)
rng = np.random.default_rng(11); db = lambda v: 10 ** (v / 20)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def add(sig, st, g=1.0, pan=0.0):
    i = int(st * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i] * g; L[i:i + len(sig)] += sig * np.sqrt(1 - pan) ; R[i:i + len(sig)] += sig * np.sqrt(1 + pan)
nf = lambda m: 440 * 2 ** ((m - 69) / 12)
def env(n, a, d):
    t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-t / d)
def pluck(f, d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; ph = 2 * np.pi * f * t
    y = sum((0.85 ** k) / k * np.sin(k * ph) * np.exp(-t * (3 + 2.2 * k)) for k in range(1, 8)); return (y * np.minimum(1, t / 0.003)).astype(np.float32)
def bell(f, d=1.4):
    n = int(d * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (0.9 / k)) / k for k, r in enumerate((1, 2.0, 3.01, 4.2), 1)) * np.minimum(1, t / 0.002)).astype(np.float32)
def pad(ms, d):
    n = int(d * SR); t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * nf(m) * t) + 0.4 * np.sin(2 * np.pi * nf(m) * 1.004 * t) + 0.2 * np.sin(4 * np.pi * nf(m) * t) for m in ms)
    return (y * np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.4)).astype(np.float32)
def bass(f, d):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)) * np.minimum(1, t / 0.01) * np.exp(-t / 0.6)
def noise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)
def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR; f = 50 + 90 * np.exp(-t / 0.03); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.12)).astype(np.float32)
SH = noise(int(0.06 * SR), 6000, 14000) * np.exp(-np.arange(int(0.06 * SR)) / SR / 0.018)
CL = noise(int(0.2 * SR), 900, 5000) * np.exp(-np.arange(int(0.2 * SR)) / SR / 0.05)
B = 0.5; BAR = 2.0
PROG = [[53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53]]  # F C Dm Bb
MEL = [72, 74, 76, 77, 79, 81, 84]
for k in range(int(END / BAR) + 1):
    t0 = k * BAR
    if t0 >= END - 0.5: break
    ch = PROG[k % 4]; intro = t0 < 1.2; fam = T["fam"] <= t0 < T["outro"]
    add(pad([ch[0] - 12] + ch, BAR + 0.5), t0, 0.022 if not intro else 0.03)
    if t0 >= 1.0:
        for j in range(4): add(bass(nf(ch[0] - 24), 0.5), t0 + j * B, 0.16 if not fam else 0.1)
        arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0] + 12, ch[2]]
        for j, m in enumerate(arp): add(pluck(nf(m + 12)), t0 + j * B / 2 + 0.25 * (t0 < 2), 0.07, (-0.35, 0.35)[j % 2])
        # bell motif (two-bar phrase), playful extra notes in the quiz section
        for j, (bt, idx) in enumerate([(0, 2), (1, 4), (1.5, 3), (2.5, 5), (3, 4)] if k % 2 == 0 else [(0, 4), (0.5, 3), (1.5, 2), (2, 1), (3, 0)]):
            add(bell(nf(MEL[idx])), t0 + bt * B, 0.05, 0.2)
        if T["kuiz"] <= t0 < T["fam"]:
            for j in range(8): add(bell(nf(MEL[(j * 3 + k) % 7] + 12), 0.5), t0 + j * B / 2 + B / 4, 0.025, (-0.5, 0.5)[j % 2])
    # percussion: soft and light; lighter in the family moment
    if t0 >= 2.0:
        for j in range(4):
            if j % 2 == 0 or not fam: add(kick(), t0 + j * B, 0.32 if not fam else 0.2)
            if j % 2 == 1 and t0 >= T["mode"] and not fam: add(CL, t0 + j * B, 0.12)
        for j in range(16):
            if not fam or j % 2 == 0: add(SH, t0 + j * B / 4, 0.05 * (1.0 if j % 2 else 0.6), (-0.4, 0.4)[j % 2])
# ---- SFX ----
def whoosh(d=0.5):
    n = int(d * SR); t = np.arange(n) / SR; y = noise(n, 400, 7000); return (y * np.sin(np.pi * t / d) ** 2).astype(np.float32)
def shimmer():
    o = np.zeros(int(1.4 * SR), np.float32)
    for k in range(8):
        c = bell(nf(84 + int(rng.integers(0, 12))), 0.8) * 0.35; i = int(k * 0.06 * SR); o[i:i + len(c)] += c[:len(o) - i]
    return o
def riser(d=1.15):
    n = int(d * SR); t = np.arange(n) / SR; f = 200 + 1400 * (t / d) ** 2
    return ((np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 + noise(n, 2000, 9000) * 0.5) * (t / d) ** 2).astype(np.float32)
def impact():
    n = int(1.6 * SR); t = np.arange(n) / SR; f = 40 + 70 * np.exp(-t / 0.06)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.5) + noise(n, 3000, 12000) * np.exp(-t / 0.25) * 0.4).astype(np.float32)
add(riser(), 0.05, 0.25); add(impact(), 1.2, 0.6); add(shimmer(), 1.25, 0.5)
add(pad([53, 57, 60, 65, 69], 2.2), 1.2, 0.03)
for i, k in enumerate(("mode", "quran", "studio", "cikgu", "solat", "kuiz", "fam", "outro")): add(whoosh(), T[k] - 0.35, 0.22, (-0.3, 0.3)[i % 2])
add(shimmer(), T["mode"] + 1.6, 0.3); add(shimmer(), T["quran"] + 1.9, 0.25); add(shimmer(), T["studio"] + 1.5, 0.3)
add(bell(nf(88), 1.0), T["solat"] + 1.25, 0.14); add(bell(nf(84), 1.0), T["solat"] + 1.4, 0.12)      # notification ding
for j, m in enumerate((72, 76, 79, 84)): add(bell(nf(m + 12), 1.2), T["kuiz"] + 1.9 + j * 0.08, 0.1)  # achievement
add(shimmer(), T["outro"] + 0.9, 0.35)
for j, m in enumerate((77, 81, 84, 89)): add(bell(nf(m), 2.5), T["chime"] + j * 0.09, 0.13)          # AMINA signature chime
add(pad([41, 53, 57, 60, 65], 2.6), T["chime"], 0.035)
mix = np.stack([L, R], 1)
fo = int(1.4 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5
w = wave.open(f"{P}/scripts/pre.wav", "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix / (np.abs(mix).max() + 1e-9) * 0.7, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{P}/scripts/pre.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.84:level=false")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", f"{P}/scripts/pre.wav", "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
os.remove(f"{P}/scripts/pre.wav")
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
