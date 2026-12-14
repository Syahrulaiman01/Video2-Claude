# FishSpeak "13 years, record unbroken" EN 16:9 (corporate research style) mix: original VO (gain only, never edited) + code-synthesised score (curious -> emotional
# -> uplifting -> calm -> sonic logo) + synthesised SFX cued to the VO word timings.
# Voice-driven ducking keeps the narration dominant; two-pass loudnorm to -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = f"{P}/remotion/public"; SR = 48000; DUR = 93.8; N = int(SR * DUR)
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

T = json.load(open(f"{P}/scripts/vo_times.json"))
# ---- corporate research score: steady pulse, piano-like plucks, soft pads (A minor -> C major lift at the conclusion) ----
B = 60 / 96
CHA = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]   # Am F C G
CHB = [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]]   # C G Am F
LIFT = T["because2"]
add(music, pad([57, 64, 69], 1.5, 0.05, 0.5, 0.4), 0, 0.06)
tb = 0.0; b = 0
while tb < T["discover"] - 0.3:
    lift = tb >= LIFT
    ch = (CHB if lift else CHA)[(b // 8) % 4]
    # energy map: punchy hook, calmer explanation, build at the question, fuller conclusion
    if tb < 9.5: e = 0.9
    elif tb < T["so"]: e = 0.7
    elif tb < T["from"]: e = 0.8
    elif tb < LIFT: e = 0.85
    else: e = 1.0 + 0.15 * min(1, (tb - LIFT) / 8)
    m = ch[(b * 2) % 3] + 24 + (12 if b % 8 == 7 else 0)
    add(music, tone(note(m), 0.5, 0.16, (1, .5, .2, .08)), tb, 0.085 * e)
    if b % 2 == 0: add(music, tone(note(ch[0] - 12), B * 1.9, 0.6, (1, .25)), tb, 0.2 * e)
    if b % 8 == 0: add(music, pad([c for c in ch], 8 * B / 2 + 0.6, 0.6, 0.6, 0.25), tb, 0.05)
    if tb >= 0.15:
        if b % 4 == 0: add(music, kick(0.8), tb, 0.22 * e)
        if b % 4 == 2: add(music, clap(), tb, 0.025 * e)
        if b % 2 == 1: add(music, shaker(), tb, 0.022 * e)
    tb += B / 2; b += 1
for r0, r1 in ((T["pct"] - 1.1, T["pct"] - 0.05), (T["remains"] - 1.0, T["remains"] - 0.05), (T["thats3"] - 1.0, T["thats3"] - 0.1), (T["discover"] - 1.4, T["discover"] - 0.1)):
    n = int((r1 - r0) * SR); tt = np.arange(n) / SR
    add(music, (noise_bed(n / SR, 500, 9000) * (tt / tt[-1]) ** 2 * 0.5).astype(np.float32), r0, 0.12)
add(music, pad([48, 55, 60, 64], 4.0, 0.5, 1.0, 0.35), T["discover"] - 0.2, 0.06)
for k, m in enumerate([72, 76, 79]): add(music, tone(note(m), 1.6, 0.6, (1, .2), 0.01), T["discover"] + k * 0.6, 0.06)
SL = T["fishspeak"]
for k, m in enumerate([67, 72, 76, 79]): add(music, tone(note(m + 12), 2.2, 0.9, (1, .45, .25, .12), 0.003), SL + k * 0.09, 0.14)
add(music, pad([48, 55, 60, 64, 67], 6.0, 0.4, 2.4, 0.35), SL, 0.06)
add(music, tone(note(36), 3.5, 1.5, (1, .2)), SL, 0.3)

music = np.stack([music, music], 1)
music *= vo_rms * db(-12) / (np.sqrt(np.mean(music[: int(86 * SR)] ** 2)) + 1e-9)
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
def tick():
    n = int(0.025 * SR); tt = np.arange(n) / SR
    return ((np.sin(2 * np.pi * 4200 * tt) * 0.5 + bandnoise(n, 3000, 10000) * 0.5) * np.exp(-tt / 0.004)).astype(np.float32)
def scan(d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR; f = 900 + 500 * np.sin(2 * np.pi * 0.8 * tt)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * tt)) * np.sin(np.pi * tt / d) ** 2
    return (y * 0.6 + bandnoise(n, 3000, 9000) * 0.15 * np.sin(np.pi * tt / d)).astype(np.float32)
def plunge():
    n = int(1.1 * SR); tt = np.arange(n) / SR
    y = bandnoise(n, 80, 1800) * np.exp(-tt / 0.35) * np.minimum(1, tt / 0.01)
    bub = np.zeros(n, np.float32)
    for k in range(10):
        dr = droplet(rng.uniform(300, 700)) * 0.5; i = int(rng.uniform(0.05, 0.8) * SR); bub[i:i + len(dr)] += dr[: n - i]
    return (y + bub).astype(np.float32)
# hook: impact on the headline, year axis ticking, record pin
place(thump(1.0), 0.12, -8); place(whoosh(0.3, 300, 5000), 0.05, -24); place(glitch(), 0.14, -32)
place(thump(0.5), 0.62, -20)
place(pop(), 0.9, -26); place(chime(1568, 0.6), 0.95, -34)
for k in range(13): place(tick(), 1.0 + (T["y2012a"] + 0.4 - 1.0) * k / 13, -36)
place(chime(1318.5, 0.8), T["record1"], -32)
place(thump(0.4), T["yrs13"], -24)
# source card + 2012 figure
place(whoosh(0.6, 200, 3000), T["according"] - 0.4, -28); place(click(), T["according"] + 0.1, -26)
place(whoosh(0.5, 300, 4000), T["produced"] - 0.3, -30); place(pop(), T["produced"], -28)
for k in range(10): place(tick(), T["n634"] - 0.5 + k * 0.11, -36)
place(thump(0.5), T["n634"] + 0.6, -18); place(chime(1568, 0.6), T["tonnes1"] + 0.3, -32)
# comparison
place(whoosh(0.6, 200, 3000), T["y2025"] - 1.0, -28)
place(scan(1.4), T["y2025"] - 0.1, -34); place(pop(), T["n500"], -28)
place(thump(0.7), T["pct"] - 0.05, -14); place(glitch(), T["pct"], -30)
# why it matters
place(whoosh(0.6, 200, 3000), T["why"] - 0.5, -28); place(thump(0.5), T["why"] - 0.3, -22)
for key in ("fish", "shrimp1"): place(pop(), T[key] - 0.1, -26)
for key in ("food", "livelihoods"): place(whoosh(0.3, 600, 6000), T[key] - 0.2, -30); place(click(), T[key] - 0.1, -26)
# study scope
place(whoosh(0.6, 200, 3000), T["kri2"] - 0.5, -28)
for key in ("development", "government", "production2", "including"): place(click(), T[key] - 0.1, -26); place(chime(2093, 0.3), T[key] - 0.05, -40)
# question
place(whoosh(0.6, 200, 3000), T["so"] - 0.4, -28)
place(pop(), T["grow"] - 0.1, -28); place(thump(0.7), T["remains"] - 0.05, -14); place(sparkle(), T["remains"], -34)
place(scan(1.2), T["long"] - 0.2, -34)
# seasons
place(whoosh(0.6, 200, 3000), T["imagine"] - 0.4, -28)
place(scan(0.9), T["excellent"] - 0.3, -34); place(chime(1318.5, 0.6), T["excellent"] + 0.3, -32)
for k in range(2): place(pop(), T["following"] + k * 0.6, -28)
place(thump(0.8), T["thats3"] - 0.1, -12); place(whoosh(0.3, 300, 5000), T["thats3"] - 0.15, -24)
# focus areas
place(droplet(560), T["from"] - 0.4, -20); place(whoosh(0.7, 200, 3000), T["from"] - 0.4, -28)
for key in ("water", "feeding", "health", "early"): place(pop(), T[key] - 0.12, -26); place(chime(1568, 0.4), T[key] - 0.08, -38)
# tech & data
place(whoosh(0.6, 200, 3000), T["technology"] - 0.4, -28)
place(click(), T["technology"] - 0.1, -26); place(scan(1.2), T["data"] - 0.1, -32)
for key in ("understand", "informed"): place(pop(), T[key] - 0.1, -26)
# conclusion
place(whoosh(0.6, 200, 3000), T["because2"] - 0.4, -28)
place(scan(1.6), T["much"] - 0.3, -36); place(thump(0.5), T["consistently"] - 0.05, -20); place(scan(1.6), T["consistently"] - 0.2, -34)
place(chime(1046.5, 0.8), T["future"], -30)
# outro
place(reverse_air(0.8), T["discover"] - 0.8, -28); place(thump(0.5), T["aq9"] - 0.08, -22)
place(droplet(600), T["fishspeak"] - 0.2, -16); place(whoosh(1.0, 200, 2500), T["fishspeak"] - 0.4, -30); place(sparkle(), T["fishspeak"] + 0.6, -34)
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
