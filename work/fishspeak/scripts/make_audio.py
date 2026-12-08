# FishSpeak mix: original VO (gain only, never edited) + code-synthesised score (curious -> emotional
# -> uplifting -> calm -> sonic logo) + synthesised SFX cued to the VO word timings.
# Voice-driven ducking keeps the narration dominant; two-pass loudnorm to -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = f"{P}/remotion/public"; SR = 48000; DUR = 48.0; N = int(SR * DUR)
rng = np.random.default_rng(7)
db = lambda v: 10 ** (v / 20)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{P}/src/vo.mp3", "-ar", str(SR), "-ac", "2", f"{P}/scripts/vo48.wav"], check=True)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    return x
vo = np.zeros((N, 2), np.float32); v = load(f"{P}/scripts/vo48.wav")[:N]; vo[:len(v)] = v

# ---------- voice activity ----------
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)])
act = (env > db(-36)).astype(float)
act = np.clip(np.convolve(act, np.ones(25) / 25, "same") * 1.8, 0, 1)
act = np.repeat(act, hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))

t_all = np.arange(N) / SR
def note(m): return 440 * 2 ** ((m - 69) / 12)
def tone(f, d, dec, harm=(1, .35, .12), att=0.005, detune=0.0):
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * (k + 1) * (1 + detune) * tt) for k, a in enumerate(harm))
    e = np.minimum(1, tt / att) * np.exp(-tt / dec); return (y * e).astype(np.float32)
def pad(chord, d, att=0.6, rel=0.6, bright=0.3):
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * note(m) * tt + 0.3 * np.sin(2 * np.pi * 0.2 * tt)) + bright * np.sin(2 * np.pi * note(m) * 2.003 * tt)
            + 0.5 * np.sin(2 * np.pi * note(m) * 0.997 * tt) for m in chord)
    e = np.minimum(1, tt / att) * np.minimum(1, np.maximum(0, (d - tt)) / rel); return (y * e).astype(np.float32)
def kick(g=1):
    n = int(0.18 * SR); tt = np.arange(n) / SR; f = 48 + 80 * np.exp(-tt / 0.03)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.08) * g).astype(np.float32)
def clap():
    n = int(0.14 * SR); y = np.diff(np.concatenate([[0], rng.normal(0, 1, n)])) * np.exp(-np.arange(n) / SR / 0.045); return y.astype(np.float32)
def shaker():
    n = int(0.05 * SR); return (np.diff(np.concatenate([[0], rng.normal(0, 1, n)])) * np.exp(-np.arange(n) / SR / 0.012)).astype(np.float32)

music = np.zeros(N, np.float32)
def add(buf, sig, start, g=1.0):
    i = int(start * SR)
    if i >= len(buf) or i < 0: return
    sig = sig[:len(buf) - i]; buf[i:i + len(sig)] += sig * g

# ---- Section 1: 0 – 5.35 playful (C major, 120 BPM), then tape-stop on the freeze ----
FREEZE = 5.35
m1 = np.zeros(int(6.0 * SR), np.float32); B = 0.5
CH1 = [[60, 64, 67], [55, 59, 62], [57, 60, 64], [53, 57, 60]]
for b in range(12):
    tb = b * B; ch = CH1[(b // 2) % 4]
    for h in range(2):
        m = ch[(b * 2 + h) % 3] + 12
        add(m1, tone(note(m), 0.35, 0.09, (1, .5, .2, .08)), tb + h * B / 2, 0.20)   # marimba-ish
    if b % 2 == 0: add(m1, tone(note(ch[0] - 24), 0.9, 0.3, (1, .3)), tb, 0.35)
    if b >= 2: add(m1, kick(0.8), tb, 0.30 if b % 2 == 0 else 0)
    if b % 2 == 1 and b >= 2: add(m1, clap(), tb, 0.05)
    for q in range(2): add(m1, shaker(), tb + q * B / 2, 0.03)
# tape stop over 0.38 s
ts0 = int(FREEZE * SR); L = int(0.38 * SR)
speed = np.linspace(1, 0, L) ** 1.5; pos = ts0 + np.cumsum(speed)
stop = np.interp(pos, np.arange(len(m1)), m1) * np.linspace(1, 0, L)
m1[ts0:ts0 + L] = stop; m1[ts0 + L:] = 0
music[:len(m1)] += m1

# ---- Section 2: 5.7 – 23.7 emotional (A minor, slow) ----
CH2 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
B2 = 60 / 76
t0 = 5.75; bar = 0
while t0 < 23.6:
    ch = CH2[bar % 4]; d = 4 * B2
    night = 14.2 < t0 < 18.4
    add(music, pad([c - 12 for c in ch], d + 0.6, 0.9, 0.8, 0.15 if night else 0.3), t0, 0.045 if night else 0.05)
    # felt-piano notes, sparse
    for k, off in enumerate((0, 1.5, 2.5) if not night else (0, 2)):
        m = ch[(k + bar) % 3] + 12
        add(music, tone(note(m), 2.0, 0.7, (1, .2, .05), 0.01), t0 + off * B2, 0.11)
    add(music, tone(note(ch[0] - 24), d, 1.2, (1, .15)), t0, 0.22)
    # soft heartbeat pulse in the day/routine section
    if 9.6 < t0 < 14.2:
        for k in range(4): add(music, kick(0.5), t0 + k * B2, 0.12)
    if t0 > 18.4:   # uncertain ticking in the technology-barrier beat
        for k in range(8): add(music, tone(2400, 0.03, 0.006, (1,)), t0 + k * B2 / 2, 0.05)
    t0 += d; bar += 1
music[int(23.6 * SR):int(25.1 * SR)] *= np.linspace(1, 0.2, int(25.1 * SR) - int(23.6 * SR))

# riser 23.0 -> 25.04
r0, r1 = 23.0, 25.04; n = int((r1 - r0) * SR); tt = np.arange(n) / SR
ns = rng.normal(0, 1, n); X = np.fft.rfft(ns); X[: int(len(X) * 0.02)] = 0; ns = np.fft.irfft(X, n)
riser = ns / np.abs(ns).max() * (tt / tt[-1]) ** 2 * 0.5 + 0.35 * np.sin(2 * np.pi * np.cumsum(200 + 700 * (tt / tt[-1]) ** 2) / SR) * (tt / tt[-1]) ** 2
add(music, riser.astype(np.float32), r0, 0.18)

# ---- Section 3: 25.04 – 37.7 uplifting (C major, 112 BPM) ----
B3 = 60 / 112; CH3 = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]]  # C G Am F
tb = 25.04; b = 0
while tb < 37.7:
    e = 0.65 if tb > 32.45 else 1.0
    ch = CH3[(b // 4) % 4]
    for h in range(2):
        m = ch[(b * 2 + h) % 3] + 24 + (12 if (b * 2 + h) % 8 == 7 else 0)
        add(music, tone(note(m), 0.5, 0.16, (1, .3, .1)), tb + h * B3 / 2, 0.15 * e)
    if b % 2 == 0: add(music, tone(note(ch[0]), B3 * 1.9, 0.5, (1, .2)), tb, 0.30 * e)
    if tb < 32.45:
        add(music, kick(), tb, 0.34 if b % 2 == 0 else 0)
        if b % 2 == 1: add(music, clap(), tb, 0.05)
        for q in range(4): add(music, shaker(), tb + q * B3 / 4, 0.035 if q % 2 else 0.05)
    if b % 4 == 0: add(music, pad([c + 12 for c in ch], 4 * B3 + 0.5, 0.4, 0.4, 0.4), tb, 0.045 * e)
    tb += B3; b += 1

# ---- Section 4: 37.7 – 42.8 breathe ----
for k, (ch, d) in enumerate([([53, 57, 60, 64], 2.6), ([48, 52, 55, 59], 2.8)]):
    add(music, pad(ch, d + 0.8, 0.8, 0.9, 0.25), 37.75 + k * 2.55, 0.045)
for k, m in enumerate([72, 76, 79, 76, 74]): add(music, tone(note(m), 2.0, 0.8, (1, .2), 0.01), 38.0 + k * 0.95, 0.08)

# ---- Sonic logo: 42.9 ----
SL = 42.9
for k, m in enumerate([67, 72, 76, 79]):
    add(music, tone(note(m + 12), 2.2, 0.9, (1, .45, .25, .12), 0.003), SL + k * 0.09, 0.14)  # bell
add(music, pad([48, 55, 60, 64, 67], 4.8, 0.4, 1.8, 0.35), SL, 0.06)
add(music, tone(note(36), 3.5, 1.5, (1, .2)), SL, 0.3)

music = np.stack([music, music], 1)
music *= vo_rms * db(-12) / (np.sqrt(np.mean(music[: int(45 * SR)] ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-5)))[:, None]

# ---------- SFX ----------
sfx = np.zeros((N, 2), np.float32)
def place(sig, tm, g, pan=0.0):
    i = int(tm * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i] * db(g); sfx[i:i + len(sig), 0] += sig * (1 - pan); sfx[i:i + len(sig), 1] += sig * (1 + pan)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def whoosh(d=0.4, lo=300, hi=4500):
    n = int(d * SR); tt = np.arange(n) / SR; return (bandnoise(n, lo, hi) * np.sin(np.pi * tt / d) ** 3).astype(np.float32)
def pop():
    n = int(0.1 * SR); tt = np.arange(n) / SR; f = rng.uniform(480, 640)
    return (np.sin(2 * np.pi * (f * tt + 2600 * tt * tt)) * np.exp(-tt / 0.03)).astype(np.float32)
def click():
    n = int(0.03 * SR); tt = np.arange(n) / SR
    return ((np.sin(2 * np.pi * 3200 * tt) * 0.6 + bandnoise(n, 2000, 9000) * 0.4) * np.exp(-tt / 0.005)).astype(np.float32)
def droplet(f0=700):
    n = int(0.22 * SR); tt = np.arange(n) / SR; f = f0 + 1700 * (1 - np.exp(-tt / 0.03))
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.045)).astype(np.float32)
def thump(d=0.35):
    n = int(d * SR); tt = np.arange(n) / SR; f = 40 + 80 * np.exp(-tt / 0.05)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.12)).astype(np.float32)
def chime(base=1046.5, d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * base * r * tt) * np.exp(-tt / (0.5 / k)) / k for k, r in enumerate((1, 1.5, 2, 3), 1)) / 2).astype(np.float32)
def sparkle():
    out = np.zeros(int(0.8 * SR), np.float32)
    for k in range(7):
        c = chime(1568 * 2 ** (rng.integers(0, 10) / 12), 0.45) * 0.5; i = int(k * 0.05 * SR); out[i:i + len(c)] += c[: len(out) - i]
    return out
def glitch():
    n = int(0.12 * SR); y = bandnoise(n, 800, 7000) * (np.sign(np.sin(2 * np.pi * 37 * np.arange(n) / SR)) * 0.5 + 0.5)
    return (y * np.exp(-np.arange(n) / SR / 0.06)).astype(np.float32)
def reverse_air(d=0.6):
    w = whoosh(d, 2000, 9000); return (w * np.linspace(0, 1, len(w)) ** 2).astype(np.float32)

for tm, g in [(0.06, -20), (0.28, -26), (1.47, -18)]: place(thump(), tm, g); place(whoosh(0.3, 600, 6000), tm - 0.12, -28)
for tm in (2.34, 3.56, 4.94): place(pop(), tm, -20, rng.uniform(-0.3, 0.3)); place(sparkle(), tm + 0.02, -36)
for tm in (3.37, 4.70): place(whoosh(0.25, 1500, 7000), tm, -34)
place(thump(0.5), FREEZE, -16); place(glitch(), FREEZE, -26)
place(whoosh(0.35, 2000, 8000), 5.55, -30)                       # strike-through
place(whoosh(0.6, 150, 1500), 6.5, -30); place(thump(0.6), 7.08, -24)
for k in range(4): place(pop(), 7.98 + k * 0.25, -32)
place(whoosh(0.5), 9.55, -28)
for tm in (10.05, 10.55, 11.05): place(droplet(rng.uniform(600, 900)), tm, -24, rng.uniform(-0.3, 0.3))
for tm in (10.37, 10.67, 10.97): place(click(), tm, -30)
place(whoosh(0.6), 11.45, -28); [place(click(), 11.5 + k * 0.06, -38) for k in range(6)]
for k in range(8): place(droplet(rng.uniform(1100, 1500)) * 0.4, 12.4 + k * 0.21, -34, rng.uniform(-0.4, 0.4))
for tm in (12.97, 13.39, 13.81): place(click(), tm, -32)
place(whoosh(0.8, 150, 2000), 13.95, -26); [place(click(), 14.0 + k * 0.05, -40) for k in range(8)]
for tm in (15.9, 16.02, 16.18): place(pop(), tm, -30)
for tm in (16.35, 17.22, 17.6): place(pop(), tm, -26)
place(whoosh(0.5), 18.35, -28)
for k in range(6): place(thump(0.2), 18.6 + k * 0.16, -34)
place(click(), 20.64, -32); place(thump(0.6), 21.81, -24); place(whoosh(0.4, 300, 3000), 21.7, -32)
for k in range(6): place(click(), 22.64 + 0.45 + k * 0.04, -28); place(pop(), 22.64 + 0.45 + k * 0.04, -38)
place(reverse_air(0.6), 22.6, -32)
place(droplet(520), 23.66, -18); place(whoosh(0.9, 200, 3000), 23.72, -26)
place(thump(0.9), 25.04, -14); place(sparkle(), 25.06, -28); place(chime(1318.5, 1.6), 25.06, -30)
for k in range(5): place(pop(), 25.6 + k * 0.07, -34)
for tm in (26.69, 28.24, 29.15, 29.96, 30.61): place(whoosh(0.35, 600, 6000), tm - 0.12, -30); place(click(), tm + 0.05, -26)
for tm in (31.11, 31.36): place(click(), tm, -26); place(chime(2093, 0.4), tm, -38)
place(sparkle(), 31.95, -34)
place(whoosh(0.5), 32.4, -28); place(reverse_air(0.7), 33.0, -32); place(sparkle(), 33.75, -34)
place(whoosh(0.35, 800, 6000), 35.1, -32)
for tm in (35.89, 36.34, 36.74): place(pop(), tm, -26)
place(chime(1568, 1.0), 37.22, -28)
place(whoosh(0.6, 300, 3000), 37.6, -32); place(reverse_air(0.8), 39.0, -34); place(sparkle(), 39.62, -36)
place(whoosh(0.3, 2000, 8000), 41.62, -34)
place(droplet(600), 42.9, -16); place(whoosh(1.0, 200, 2500), 42.6, -30); place(sparkle(), 43.5, -34)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-4)))[:, None]

mix = vo + music + sfx
fo = int(0.7 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/scripts/stems", exist_ok=True)
wr(f"{P}/scripts/stems/pre.wav", mix * 0.5)
wr(f"{P}/scripts/stems/music.wav", music); wr(f"{P}/scripts/stems/sfx.wav", sfx)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{P}/scripts/stems/pre.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S).group(0))
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{P}/scripts/stems/pre.wav", "-af", af, "-ar", str(SR), f"{PUB}/mix.wav"], check=True)
print("measured", m["input_i"], m["input_tp"])
