# FishSpeak EN mix: original VO (gain only, never edited) + code-synthesised score (curious -> emotional
# -> uplifting -> calm -> sonic logo) + synthesised SFX cued to the VO word timings.
# Voice-driven ducking keeps the narration dominant; two-pass loudnorm to -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = f"{P}/remotion/public"; SR = 48000; DUR = 43.0; N = int(SR * DUR)
rng = np.random.default_rng(21)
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
def noise_bed(d, lo, hi):
    n = int(round(d * SR)); X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return (y / np.abs(y).max()).astype(np.float32)

# ---- Hook 0 – 3.3: low pulse that tightens, NEVER impact ----
for k in range(8): add(music, kick(0.9), k * 0.4, 0.30)
add(music, pad([45, 52, 57], 3.4, 0.05, 0.4, 0.5), 0, 0.05)
# ---- 3.3 – 17.7: emotional piano (Am F C G), 84 BPM ----
CH2 = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
B2 = 60 / 84; t0 = 3.3; bar = 0
while t0 < 17.7:
    ch = CH2[bar % 4]; d = 4 * B2; warm = t0 > 8.6
    add(music, pad([c - 12 for c in ch], d + 0.6, 0.8, 0.8, 0.2 if warm else 0.3), t0, 0.05)
    for k, off in enumerate((0, 1, 2, 3) if not warm else (0, 1.5, 2.5)):
        add(music, tone(note(ch[(k + bar) % 3] + 12), 2.0, 0.7, (1, .2, .05), 0.01), t0 + off * B2, 0.10)
    add(music, tone(note(ch[0] - 24), d, 1.2, (1, .15)), t0, 0.22)
    if t0 < 8.6:
        for k in range(4): add(music, kick(0.5), t0 + k * B2, 0.10)
    t0 += d; bar += 1
# rain bed
rb = noise_bed(int(2.2 * SR) / SR, 1500, 9000); env = np.minimum(1, np.minimum(np.arange(len(rb)) / SR / 0.3, (len(rb) / SR - np.arange(len(rb)) / SR) / 0.5))
add(music, rb * env, 5.0, 0.06)
# ---- 17.7 – 19.9: breathe ----
add(music, pad([53, 57, 60, 64], 2.8, 0.7, 1.0, 0.25), 17.7, 0.05)
for k, m in enumerate([72, 69, 76]): add(music, tone(note(m), 2.0, 0.8, (1, .2), 0.01), 18.0 + k * 0.6, 0.08)
# ---- 19.9 – 25.5: digital build: 16th plucks + riser ----
B5 = 60 / 110; tb = 19.9; b = 0; CH5 = [[45, 52, 57], [41, 48, 53], [48, 55, 60], [43, 50, 55]]
while tb < 25.4:
    ch = CH5[(b // 8) % 4]; e = 0.5 + 0.5 * (tb - 19.9) / 5.5
    for q in range(2): add(music, tone(note(ch[(b * 2 + q) % 3] + 24), 0.25, 0.06, (1, .4, .15)), tb + q * B5 / 2, 0.10 * e)
    if b % 8 == 0: add(music, pad([c + 12 for c in ch], 8 * B5 + 0.4, 0.5, 0.5, 0.4), tb, 0.04)
    if b % 2 == 0: add(music, tone(note(ch[0]), B5 * 1.8, 0.4, (1, .2)), tb, 0.22 * e)
    tb += B5 / 2 * 2; b += 1
r0, r1 = 24.3, 25.52; n = int((r1 - r0) * SR); tt = np.arange(n) / SR
riser = noise_bed(n / SR, 400, 9000) * (tt / tt[-1]) ** 2 * 0.5 + 0.35 * np.sin(2 * np.pi * np.cumsum(200 + 800 * (tt / tt[-1]) ** 2) / SR) * (tt / tt[-1]) ** 2
add(music, riser.astype(np.float32), r0, 0.16)
# ---- 25.5 – 37.5: uplifting C major, 112 BPM, builds to the climax ----
B3 = 60 / 112; CH3 = [[48, 52, 55], [43, 47, 50], [45, 48, 52], [41, 45, 48]]
tb = 25.52; b = 0
while tb < 37.45:
    e = 0.7 if tb < 26.72 else (1.0 if tb < 31.5 else 1.0 + 0.3 * min(1, (tb - 31.5) / 3.9))
    ch = CH3[(b // 4) % 4]
    for h in range(2):
        m = ch[(b * 2 + h) % 3] + 24 + (12 if (b * 2 + h) % 8 == 7 else 0)
        add(music, tone(note(m), 0.5, 0.16, (1, .3, .1)), tb + h * B3 / 2, 0.14 * e)
    if b % 2 == 0: add(music, tone(note(ch[0]), B3 * 1.9, 0.5, (1, .2)), tb, 0.30 * e)
    if tb >= 26.72:
        add(music, kick(), tb, 0.34 if b % 2 == 0 else (0.2 if tb > 33.5 else 0))
        if b % 2 == 1: add(music, clap(), tb, 0.05 * e)
        for q in range(4): add(music, shaker(), tb + q * B3 / 4, (0.035 if q % 2 else 0.05) * e)
    if b % 4 == 0: add(music, pad([c + 12 for c in ch], 4 * B3 + 0.5, 0.4, 0.4, 0.4), tb, 0.045 * e)
    tb += B3; b += 1
r0, r1 = 34.2, 35.38; n = int((r1 - r0) * SR); tt = np.arange(n) / SR
add(music, (noise_bed(n / SR, 500, 10000) * (tt / tt[-1]) ** 2 * 0.5).astype(np.float32), r0, 0.16)
add(music, pad([48, 55, 60, 64, 67], 2.2, 0.05, 0.6, 0.5), 35.38, 0.07)
# ---- Sonic logo at 37.54 ----
SL = 37.54
for k, m in enumerate([67, 72, 76, 79]): add(music, tone(note(m + 12), 2.2, 0.9, (1, .45, .25, .12), 0.003), SL + k * 0.09, 0.14)
add(music, pad([48, 55, 60, 64, 67], 5.2, 0.4, 2.0, 0.35), SL, 0.06)
add(music, tone(note(36), 3.5, 1.5, (1, .2)), SL, 0.3)

music = np.stack([music, music], 1)
music *= vo_rms * db(-12) / (np.sqrt(np.mean(music[: int(40 * SR)] ** 2)) + 1e-9)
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

def noise_bed(d, lo, hi):
    n = int(round(d * SR)); X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return (y / np.abs(y).max()).astype(np.float32)
def thunder():
    n = int(1.6 * SR); tt = np.arange(n) / SR; y = noise_bed(1.6, 30, 400) * np.exp(-tt / 0.5) * np.minimum(1, tt / 0.02); return y.astype(np.float32)
# hook: calendar flips speed up, NEVER impact
flips = [0.2 + 3.2 * (k / 16) ** 1.25 for k in range(16)]
for tm in flips: place(click(), tm, -30, rng.uniform(-0.4, -0.1))
place(whoosh(0.35, 500, 6000), 0.0, -26); place(thump(), 0.12, -22)
place(thump(0.7), 1.95, -12); place(whoosh(0.3, 800, 7000), 1.8, -28); place(sparkle(), 2.0, -32)
place(pop(), 2.32, -30)
# reality
place(whoosh(0.5), 3.15, -26)
for tm in (3.33, 3.97, 5.79): place(click(), tm, -28); place(whoosh(0.3, 1200, 7000), tm - 0.1, -34)
place(thunder(), 5.84, -14)
place(whoosh(0.6, 150, 2000), 6.75, -30)
for k in range(10): place(droplet(rng.uniform(900, 1500)) * 0.5, 5.2 + k * 0.17, -36, rng.uniform(-0.6, 0.6))
# worries
place(whoosh(0.7, 150, 2000), 8.5, -30)
for k in range(3): place(pop(), 12.3 + k * 0.12, -32)
for tm in (12.9, 14.4, 15.58): place(whoosh(0.35, 600, 6000), tm - 0.1, -32); place(chime(1318.5 if tm < 14 else 1568 if tm < 15 else 1760, 0.8), tm + 0.05, -32)
place(droplet(800), 14.55, -26)
# connection
place(whoosh(0.9, 100, 1500), 17.5, -32)
# new perspective
place(reverse_air(0.6), 19.4, -30); place(whoosh(0.9, 2000, 9000), 19.9, -28)
for k in range(6): place(click(), 20.72 + k * 0.2, -28); place(chime(2093, 0.3), 20.72 + k * 0.2, -40)
place(thump(0.6), 22.9, -22); place(whoosh(0.4, 300, 3000), 22.8, -30)
place(pop(), 23.56, -24); place(chime(1046.5, 1.0), 23.6, -32); place(sparkle(), 24.5, -34)
# reveal
place(droplet(520), 25.38, -18); place(whoosh(0.9, 200, 3000), 25.42, -26)
place(thump(0.9), 26.68, -14); place(sparkle(), 26.7, -28); place(chime(1318.5, 1.6), 26.7, -30)
# support
place(whoosh(0.5), 27.2, -28)
place(whoosh(0.5, 400, 5000), 29.5, -28)
for tm in (29.73, 29.88, 30.03, 30.18): place(click(), tm, -26)
place(thump(0.5), 30.79, -22); place(chime(1568, 1.0), 30.8, -30)
# future
place(whoosh(0.6), 31.3, -28)
for k in range(14): place(click(), 31.56 + k * 0.1, -36, rng.uniform(-0.5, 0.5))
place(whoosh(0.4, 300, 3000), 32.6, -32)
place(thump(1.0), 35.33, -10); place(whoosh(0.4, 600, 7000), 35.2, -26); place(thump(0.6), 36.32, -16); place(sparkle(), 36.4, -30)
# outro
place(droplet(600), 37.5, -16); place(whoosh(1.0, 200, 2500), 37.2, -30); place(sparkle(), 38.25, -34)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-4)))[:, None]

mix = vo + music + sfx
fo = int(0.8 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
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
