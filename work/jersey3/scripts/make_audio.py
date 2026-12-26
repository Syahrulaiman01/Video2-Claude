# SANTUY BC jersey batch 4 promo (3 days left, no VO): the club's own song (chorus from SONG_IN) + SFX synced to the graphics.
# The synth parts below are still generated but no longer mixed; only the sfx bus is layered over the song.
# Every hit/whoosh is placed from rm/src/timing.json so audio and graphics stay frame-locked.
import numpy as np, wave, os, subprocess, json
from scipy.signal import butter, sosfilt, fftconvolve

P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
SR = 48000; END = TT["END"]; N = int(SR * END)
BEAT = 60 / TT["BPM"]; BAR = 4 * BEAT  # grid starts at TT["OFF"]
rng = np.random.default_rng(27)
db = lambda v: 10 ** (v / 20)
mtof = lambda m: 440 * 2 ** ((m - 69) / 12)

def lp(x, f, o=2): return sosfilt(butter(o, f, "low", fs=SR, output="sos"), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, "high", fs=SR, output="sos"), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], "band", fs=SR, output="sos"), x)
def tt(d): return np.arange(int(d * SR)) / SR
def adsr(n, a=0.005, r=0.05):
    e = np.ones(n); ia = max(1, int(a * SR)); ir = max(1, int(r * SR))
    e[:ia] = np.linspace(0, 1, ia); e[-ir:] *= np.linspace(1, 0, ir); return e
def saw(f, t, ph=0.0):
    return 2 * ((f * t + ph) % 1) - 1

class Bus:
    def __init__(s): s.x = np.zeros((N, 2), np.float32)
    def add(s, sig, at, g=0.0, pan=0.0):
        i = int(round(at * SR))
        if i >= N: return
        if sig.ndim == 1: sig = np.stack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))], 1)
        if i < 0: sig = sig[-i:]; i = 0
        sig = sig[: N - i]; s.x[i:i + len(sig)] += sig * db(g)

drums, bass, music, sfx, verb_send = Bus(), Bus(), Bus(), Bus(), Bus()

# ---------------- instruments ----------------
def kick():
    t = tt(0.45); f = 45 + 95 * np.exp(-t / 0.035)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return (np.sin(ph) * np.exp(-t / 0.22) + 0.25 * hp(rng.normal(0, 1, len(t)), 3000) * np.exp(-t / 0.004))
def snare():
    t = tt(0.3); n = bp(rng.normal(0, 1, len(t)), 1200, 9000)
    return 0.8 * n * np.exp(-t / 0.11) + 0.6 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.06)
def clap():
    t = tt(0.25); n = bp(rng.normal(0, 1, len(t)), 900, 5000); e = np.zeros(len(t))
    for k, o in enumerate((0, 0.011, 0.022)): i = int(o * SR); e[i:] += np.exp(-(t[: len(t) - i]) / (0.012 if k < 2 else 0.09))
    return n * e * 0.6
def hat(open_=False):
    t = tt(0.3 if open_ else 0.06); n = hp(rng.normal(0, 1, len(t)), 7500, 4)
    return n * np.exp(-t / (0.09 if open_ else 0.014))
def tom(f0=90):
    t = tt(0.6); f = f0 * (1 + 0.6 * np.exp(-t / 0.05)); ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.3) + 0.15 * lp(rng.normal(0, 1, len(t)), 1500) * np.exp(-t / 0.05)
def bass_note(m, d):
    t = tt(d); f = mtof(m)
    x = 0.6 * saw(f, t) + 0.4 * np.sin(2 * np.pi * f * t) + 0.5 * np.sin(np.pi * f * t)  # sub
    return lp(x, 420) * adsr(len(t), 0.004, 0.04) * (0.75 + 0.25 * np.exp(-t / 0.08))
def additive(m, d, bright=1.0, decay=0.5, nh=14, detune=(0, 6, -6)):
    t = tt(d); out = np.zeros(len(t))
    for c in detune:
        f = mtof(m) * 2 ** (c / 1200)
        for h in range(1, nh + 1):
            if f * h > 12000: break
            amp = (1 / h) * np.exp(-(h - 1) * (1 - bright) * 0.5) * np.exp(-t * h / (decay * 6 + 1e-6) * (1 - bright * 0.6))
            out += amp * np.sin(2 * np.pi * f * h * t + h * c)
    return out / len(detune)
def brass(ch, d=0.6, g=1.0):
    t = tt(d); x = sum(additive(m, d, bright=0.75, decay=0.35, nh=16) for m in ch)
    sw = 0.55 + 0.45 * np.exp(-t / 0.18)  # filter-like brightness drop
    return lp(x * sw, 5200) * adsr(len(t), 0.012, 0.18) * g
def pluck(m, d=0.22):
    t = tt(d); x = saw(mtof(m), t) + 0.5 * saw(mtof(m) * 1.003, t)
    return lp(x, 2600) * np.exp(-t / 0.08) * adsr(len(t), 0.002, 0.02)
def pad(ch, d):
    t = tt(d); x = np.zeros(len(t))
    for m in ch:
        for c in (-9, -3, 4, 10):
            x += saw(mtof(m) * 2 ** (c / 1200), t, rng.random())
    x = lp(x / (len(ch) * 4), 1500)
    return x * np.minimum(1, t / 0.35) * np.minimum(1, (d - t) / 0.5)
def strings(ch, d):
    t = tt(d); x = np.zeros(len(t))
    for m in ch:
        for c in (-7, 0, 7):
            vib = 1 + 0.003 * np.sin(2 * np.pi * 5.2 * t + m)
            x += saw(mtof(m) * 2 ** (c / 1200) * vib, t, rng.random())
    x = lp(hp(x / (len(ch) * 3), 180), 3200)
    return x * np.minimum(1, t / 0.25) * np.minimum(1, (d - t) / 0.4)
def bell(m, d=2.5):
    t = tt(d); f = mtof(m)
    return sum(np.sin(2 * np.pi * f * r * t) * np.exp(-t / (1.4 / k)) / k for k, r in enumerate((1, 2.0, 3.01, 4.2), 1)) * adsr(len(t), 0.002, 0.3)

# ---------------- sfx ----------------
def impact(big=1.0):
    t = tt(2.4); f = 38 + 60 * np.exp(-t / 0.08); ph = 2 * np.pi * np.cumsum(f) / SR
    boom = np.sin(ph) * np.exp(-t / (0.55 * big))
    crack = lp(rng.normal(0, 1, len(t)), 6000) * np.exp(-t / 0.05) * 0.5
    air = bp(rng.normal(0, 1, len(t)), 2500, 11000) * np.exp(-t / 0.7) * 0.18
    return boom + crack + air
def riser(d=1.5):
    t = tt(d); n = rng.normal(0, 1, len(t)); u = t / d
    bands = [(bp(n, 300, 1500), 1 - u), (bp(n, 1500, 5000), np.sin(np.pi * np.clip(u, 0, 1))), (bp(n, 5000, 13000), u)]
    out = sum(x * w for x, w in bands)
    tone = np.sin(2 * np.pi * np.cumsum(200 + 900 * u ** 2) / SR) * 0.2
    return (out * 0.8 + tone) * u ** 2.2 * adsr(len(t), 0.01, 0.01)
def whoosh(d=0.6, lo=250, hi=5000):
    t = tt(d); x = bp(rng.normal(0, 1, len(t)), lo, hi)
    e = np.sin(np.pi * t / d) ** 2 * (t / d) ** 0.4
    l = x * e * np.linspace(1.3, 0.4, len(t)); r = x * e * np.linspace(0.4, 1.3, len(t))
    return np.stack([l, r], 1)
def swish(d=0.35): return whoosh(d, 1200, 9000)
def tick():
    t = tt(0.05); return hp(rng.normal(0, 1, len(t)), 4000) * np.exp(-t / 0.006) + np.sin(2 * np.pi * 2400 * t) * np.exp(-t / 0.01) * 0.4

# ---------------- harmony ----------------
PROG = [(38, [62, 65, 69]), (34, [62, 65, 70]), (41, [60, 65, 69]), (36, [60, 64, 67])]  # Dm Bb F C
def chord_at(t): return PROG[int(max(0, t - TT['OFF']) // BAR) % 4]

# sections: (start, end) spans for each layer
def active(t, spans): return any(a <= t < b for a, b in spans)
# Upbeat arrangement (no VO to sit under): four-on-the-floor, offbeat bass and open hats, 16th shakers,
# supersaw offbeat stabs and a lead hook. Two "drops": LOOK GOOD. (S3) and the CTA (S7).
def supersaw(m, d, cut=4800, n=7, spread=22):
    t = tt(d); x = np.zeros(len(t))
    for j in range(n):
        c = (j - (n - 1) / 2) / ((n - 1) / 2) * spread
        x += saw(mtof(m) * 2 ** (c / 1200), t, rng.random())
    return lp(x / n, cut)
def lead(m, d):
    t = tt(d); x = supersaw(m, d, 5200, 5, 14) + 0.35 * supersaw(m + 12, d, 6500, 3, 10)
    return x * adsr(len(t), 0.004, 0.05) * (0.7 + 0.3 * np.exp(-t / 0.12))
def stabchord(ch, d=0.17):
    t = tt(d); x = sum(supersaw(m, d, 4200, 5, 18) for m in ch) / len(ch)
    return x * adsr(len(t), 0.003, 0.06)
def shaker():
    t = tt(0.05); return bp(rng.normal(0, 1, len(t)), 6000, 14000) * np.exp(-t / 0.012)

FILLS = [(c - 0.25, c) for c in TT["CUTS"][1:]]
GO = TT["four"]; STOP = TT["S8"] - 0.25
DROP = [(TT["S3"], TT["S4"]), (TT["S7"], STOP)]                  # full-energy sections
MID = [(TT["S2"], TT["S3"]), (TT["S4"], TT["S7"])]
in_fill = lambda t: any(a <= t < b for a, b in FILLS)
ROLL = (TT["orderNow"], TT["url"])                               # snare build into the URL
def drop(t): return active(t, DROP)
RIFF = [0, 1, 2, 1, 3, 2, 1, 2]                                  # chord-tone hook, one bar of 8ths
ACC = [1.0, 0.65, 0.9, 0.6, 1.0, 0.7, 0.85, 0.6]

for k in range(int(END / (BEAT / 4))):
    tm = TT['OFF'] + k * BEAT / 4; sub = k % 4; beat = (k // 4) % 4
    if tm < GO - 0.01 or tm >= STOP: continue
    root, ch = chord_at(tm)
    if ROLL[0] <= tm < ROLL[1]:
        x = (tm - ROLL[0]) / (ROLL[1] - ROLL[0])
        drums.add(snare(), tm, -17 + 12 * x, rng.uniform(-.15, .15))
        if sub == 0: drums.add(kick(), tm, -3)
        if sub % 2 == 0: music.add(stabchord([c + 12 for c in ch], 0.1), tm, -20 + 8 * x)
        continue
    if in_fill(tm):
        drums.add(snare(), tm, -12 + 4 * ((tm % 0.25) / 0.25), rng.uniform(-.2, .2)); continue
    full = drop(tm)
    if sub == 0: drums.add(kick(), tm, -1 if full else -2)
    if sub == 0 and beat in (1, 3): drums.add(clap(), tm, -6); drums.add(snare(), tm, -10 if full else -12)
    if sub == 2: drums.add(hat(True), tm, -15 if full else -19, 0.2)
    else: drums.add(hat(), tm, -22, -0.25)
    drums.add(shaker(), tm, (-22 if full else -27) - (0 if sub % 2 else 3), 0.4)
    # offbeat rolling bass: rest on the kick, notes on the 16ths after it
    if sub != 0:
        m = root + (12 if sub == 2 else 0)
        bass.add(bass_note(m, BEAT / 4 * 0.85), tm, -3 if full else -5)
    # supersaw pump on the offbeat 8th
    if sub == 2: music.add(stabchord([c for c in ch] + [ch[0] + 12]), tm, -12 if full else -17, 0.0)
    # lead hook on 8ths (drops loud, mid sections lighter)
    if sub % 2 == 0 and (full or active(tm, MID)):
        i8 = (k // 2) % 8; note = ([ch[0], ch[1], ch[2], ch[0] + 12][RIFF[i8]]) + 12
        music.add(lead(note, BEAT / 2 * 0.9) * ACC[i8], tm, -11 if full else -18, 0.15 if i8 % 2 else -0.15)
    elif sub % 2 == 1 and tm < TT["S2"]:
        music.add(pluck(ch[(k // 2) % 3] + 12), tm, -20, 0.3)

for b in range(int(END / BAR) + 1):
    tm = TT['OFF'] + b * BAR; root, ch = chord_at(tm)
    if GO - 0.01 <= tm < STOP: music.add(pad([c - 12 for c in ch], BAR + 0.4), tm, -18)

def stab(at, g=-8, d=0.7):
    _, ch = chord_at(at + 0.01); music.add(brass([c - 12 for c in ch] + [ch[0] - 24], d), at, g); verb_send.add(brass(ch, d), at, g - 8)
for at in [TT["four"], TT["jersey"], TT["S2"], TT["hero"], TT["S3"], TT["play"], TT["S4"], TT["rm35"], TT["S5"], TT["rm30"], TT["S6"], TT["rm2"], TT["S7"], TT["gone"], TT["url"]]: stab(at, -6, 0.9)
for at in [TT["days"], TT["w1"], TT["w2"], TT["w3"], TT["look"], TT["atas"], TT["bawah"], TT["sosial"], TT["orderNow"]]: stab(at, -12, 0.4)

# ---------------- outro: sustained chord + sonic signature ----------------
music.add(pad([50, 57, 62, 64, 69], 4.2), TT["S8"], -12)
music.add(strings([62, 69, 74], 4.0), TT["S8"], -16)
bass.add(lp(np.sin(2 * np.pi * mtof(26) * tt(3.5)) * np.exp(-tt(3.5) / 1.6), 200), TT["S8"], -3)
for i, (m, dt) in enumerate([(74, 0.0), (81, 0.25), (86, 0.5)]):
    at = TT["outroText"] + dt
    music.add(brass([m - 12, m], 0.5 if i < 2 else 1.6), at, -9)
    music.add(bell(m + 12, 2.8), at, -18, [-0.3, 0.3, 0][i]); verb_send.add(bell(m + 12, 2.8), at, -14)

# ---------------- SFX ----------------
def coin_sfx():
    o = np.zeros(int(1.8 * SR))
    for j, m in enumerate([88, 95, 100, 93]):
        b = bell(m, 1.6) * (0.9 ** j); i = int(j * 0.045 * SR); o[i:i + len(b)] += b[: len(o) - i]
    n = len(o); x = hp(rng.normal(0, 1, n), 7000) * np.exp(-np.arange(n) / SR / 0.35) * 0.25
    return o + x
for w in TT["CUTS"]: sfx.add(whoosh(0.7), w - 0.4, -14)
for at, big in [(TT["four"], 1.2), (TT["batch"] + 0.45, 0.8), (TT["S2"], 0.6), (TT["w1"], 0.6), (TT["w2"], 0.6), (TT["w3"], 0.8), (TT["hero"], 1.1),
                (TT["S3"], 0.8), (TT["look"], 0.8), (TT["play"], 1.0), (TT["S4"], 0.7), (TT["rm35"], 0.9), (TT["S5"], 0.6), (TT["rm30"], 0.9),
                (TT["S6"], 0.6), (TT["rm2"], 1.0), (TT["S7"], 0.8), (TT["three"], 1.0), (TT["gone"], 0.9), (TT["url"], 1.2), (TT["S8"], 1.1)]:
    sfx.add(impact(big), at, -8 if big >= 1 else -11); verb_send.add(impact(big), at, -18)
for i in range(3): sfx.add(tick(), TT["four"] + i * 0.08, -12)
for i in range(4): sfx.add(tick(), TT["closed"] + i * 0.12, -14)
sfx.add(riser(1.4), TT["url"] - 1.4, -13); sfx.add(riser(0.6), TT["S8"] - 0.6, -16); sfx.add(riser(0.9), TT["hero"] - 0.9, -15); sfx.add(riser(0.7), TT["rm2"] - 0.7, -15)
for at in [TT["days"], TT["order"], TT["jersey"], TT["tagline"], TT["name"], TT["atas"], TT["bawah"], TT["tanpa"], TT["pakai"], TT["sosial"], TT["every"], TT["orderNow"]]:
    sfx.add(swish(0.4), at - 0.1, -17)
for at in (TT["rm35"], TT["rm30"], TT["rm2"]): sfx.add(coin_sfx(), at + 0.05, -12); verb_send.add(coin_sfx(), at + 0.05, -17)
sfx.add(swish(0.5), TT["outroLogo"] - 0.1, -16)

# ---------------- mix ----------------
# sidechain pump on music/bass from the kick grid
duck = np.ones(N)
for k in range(int(END / BEAT)):
    tm = TT['OFF'] + k * BEAT
    if GO <= tm < STOP and not in_fill(tm):
        i = int(tm * SR); n = min(int(0.3 * SR), N - i); x = np.arange(n) / SR
        duck[i:i + n] = np.minimum(duck[i:i + n], 1 - 0.45 * np.exp(-x / 0.09))
def stereo_widen(x, ms=12):
    d = int(ms / 1000 * SR); y = x.copy(); y[d:, 1] = x[:-d, 1] * 0.85 + x[d:, 1] * 0.15; return y
mus = stereo_widen(music.x) * duck[:, None]
bas = bass.x * duck[:, None]
# reverb: decorrelated exponential noise IR
irn = int(2.2 * SR); ir_t = np.arange(irn) / SR
ir = np.stack([lp(rng.normal(0, 1, irn), 6000) * np.exp(-ir_t / 0.55) for _ in range(2)], 1) * 0.03
send = verb_send.x + 0.25 * music.x + 0.15 * sfx.x + 0.08 * drums.x
wet = np.stack([fftconvolve(send[:, c], ir[:, c])[:N] for c in range(2)], 1)
bed = drums.x * db(-1) + bas * db(0) + mus * db(0) + wet * db(-6)
# ---- Santuy song chorus as the bed; SFX sit under the vocal ----
w = wave.open(f"{P}/assets/song.wav"); assert w.getframerate() == SR
w.setpos(int(TT["SONG_IN"] * SR)); song = np.frombuffer(w.readframes(N), np.int16).reshape(-1, 2).astype(np.float32) / 32768
song = np.pad(song, ((0, N - len(song)), (0, 0)))
fi = int(0.02 * SR); song[:fi] *= np.linspace(0, 1, fi)[:, None]
fo2 = int((END - TT["S8"] - 0.6) * SR); song[-fo2:] *= np.linspace(1, 0, fo2)[:, None] ** 1.3   # fade under the outro logo
sfx_l = sfx.x + wet * 0.0
g = np.sqrt(np.mean(song ** 2)) / (np.sqrt(np.mean(sfx.x ** 2)) + 1e-9)
mix = song + sfx.x * g * db(-10)
mix[:, 0] = hp(mix[:, 0], 28); mix[:, 1] = hp(mix[:, 1], 28)

def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/stems", exist_ok=True)
pre = f"{P}/stems/premaster.wav"; wr(pre, mix / (np.abs(mix).max() + 1e-9) * 0.7)
OUT = f"{P}/rm/public/mix.wav"
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"acompressor=threshold=-14dB:ratio=2.5:attack=8:release=120:makeup=1,"
      f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
      f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.84:level=false")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
# trim: if the measured loudness is off target, nudge the gain (limiter keeps the ceiling)
Ival = float([l for l in r.splitlines() if l.strip().startswith("I:")][-1].split()[1])
if abs(Ival + 14) > 0.3:
    tmp = OUT + ".tmp.wav"; os.replace(OUT, tmp)
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", tmp, "-af", f"volume={-14 - Ival:.2f}dB,alimiter=limit=0.84:level=false", "-c:a", "pcm_s16le", OUT], check=True); os.remove(tmp)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    print("trimmed:", [l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
