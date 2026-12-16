# SANTUY BC 24th FM post-match recap: original synthesised sports score (120 BPM, D minor) + synced SFX + the supplied VO.
# Every hit/whoosh is placed from rm/src/timing.json so audio and graphics stay frame-locked.
import numpy as np, wave, os, subprocess, json
from scipy.signal import butter, sosfilt, fftconvolve

P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
SR = 48000; END = TT["END"]; N = int(SR * END)
BEAT = 60 / TT["BPM"]; BAR = 4 * BEAT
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
def chord_at(t): return PROG[int(t // BAR) % 4]

# sections
def active(t, spans): return any(a <= t < b for a, b in spans)
GO = TT["tamat"]; STOP = TT["S10"] - 0.5
FILLS = [(c - 0.5, c) for c in TT["CUTS"][1:] if c not in (TT["S5"],)]
KICK = [(GO, STOP)]; SNARE = [(TT["S2"], STOP)]; HATS = [(GO, STOP)]; BASS = [(GO, STOP)]; ARP = [(TT["S2"], STOP)]
in_fill = lambda t: any(a <= t < b for a, b in FILLS)
ROLL = (TT["PAUSE1"], TT["S5"])  # snare build out of the VO stop into the first winner

for k in range(int(END / (BEAT / 4))):
    tm = k * BEAT / 4; sub = k % 4; beat = (k // 4) % 4
    if ROLL[0] <= tm < ROLL[1]:
        x = (tm - ROLL[0]) / (ROLL[1] - ROLL[0])
        if sub % 2 == 0 or x > 0.5: drums.add(snare(), tm, -18 + 12 * x, rng.uniform(-.15, .15))
        if sub == 0: drums.add(kick(), tm, -4)
        continue
    if in_fill(tm):
        if sub % 2 == 0: drums.add(snare() * (0.5 + 0.5 * ((tm % 0.5) / 0.5)), tm, -9, rng.uniform(-.2, .2))
        continue
    if sub == 0 and active(tm, KICK): drums.add(kick(), tm, -2)
    if sub == 0 and beat in (1, 3) and active(tm, SNARE): drums.add(snare(), tm, -7); drums.add(clap(), tm, -9)
    if active(tm, HATS):
        if sub == 2 and tm >= TT["S3"]: drums.add(hat(True), tm, -21, 0.25)
        else: drums.add(hat(), tm, -24 if sub % 2 else -20, -0.2 if sub % 2 else 0.2)
    if sub == 2 and beat == 3 and GO <= tm < TT["S2"]: drums.add(tom(95), tm, -9)
    if sub % 2 == 0 and active(tm, BASS):
        root, _ = chord_at(tm); m = root + (12 if (sub == 2 and beat % 2) else 0)
        bass.add(bass_note(m, BEAT / 2 * 0.92), tm, -4)
    if active(tm, ARP):
        _, ch = chord_at(tm)
        m = [ch[0], ch[2], ch[1], ch[2], ch[0] + 12, ch[2], ch[1], ch[2]][k % 8]
        music.add(pluck(m), tm, -19 + (2 if sub == 0 else 0), 0.35 if k % 2 else -0.35)

for b in range(int(END / BAR) + 1):
    tm = b * BAR; root, ch = chord_at(tm)
    if tm < STOP: music.add(pad([c - 12 for c in ch], BAR + 0.4), tm, -17)
    if TT["S3"] <= tm < STOP: music.add(strings(ch, BAR + 0.3), tm, -17)
    # celebratory brass line over the instrumental winners/results stretch
    if TT["S5"] <= tm < TT["S7"] - 0.5:
        for j, (off, dd) in enumerate([(0, 0.45), (BEAT * 1.5, 0.45), (BEAT * 3, 0.9)]):
            music.add(brass([ch[(j + b) % 3], ch[(j + b) % 3] + 12], dd), tm + off, -15, [-0.2, 0.2, 0][j])

def stab(at, g=-8, d=0.7):
    _, ch = chord_at(at + 0.01); music.add(brass([c - 12 for c in ch] + [ch[0] - 24], d), at, g); verb_send.add(brass(ch, d), at, g - 8)
SLOTS = [TT["S5"] + i * TT["SLOT"] for i in range(4)]
for at in [TT["tamat"], TT["ed"], TT["S2"], TT["clips"], TT["S3"], TT["draw"], TT["S4"], TT["pairs"], TT["S6"], TT["MD"], TT["XD"], TT["WD"], TT["S7"], TT["S8"], TT["both"], TT["S9"]]: stab(at, -6, 0.9)
for at in [TT["santuy"], TT["mcm"], TT["level"], TT["scoreL"], TT["scoreR"], TT["wins"]] + [s + 0.55 for s in SLOTS]: stab(at, -10, 0.45)

# ---------------- outro: sustained chord + sonic signature ----------------
music.add(pad([50, 57, 62, 64, 69], 4.2), TT["S10"], -12)
music.add(strings([62, 69, 74], 4.0), TT["S10"], -16)
bass.add(lp(np.sin(2 * np.pi * mtof(26) * tt(3.5)) * np.exp(-tt(3.5) / 1.6), 200), TT["S10"], -3)
for i, (m, dt) in enumerate([(74, 0.0), (81, 0.25), (86, 0.5)]):
    at = TT["outroText"] + dt
    music.add(brass([m - 12, m], 0.5 if i < 2 else 1.6), at, -9)
    music.add(bell(m + 12, 2.8), at, -18, [-0.3, 0.3, 0][i]); verb_send.add(bell(m + 12, 2.8), at, -14)

# ---------------- SFX ----------------
def chime():
    o = np.zeros(int(1.8 * SR))
    for j, m in enumerate([88, 95, 100]):
        b = bell(m, 1.6) * (0.85 ** j); i = int(j * 0.06 * SR); o[i:i + len(b)] += b[: len(o) - i]
    return o
for w in TT["CUTS"]: sfx.add(whoosh(0.7), w - 0.4, -14)
for at, big in [(TT["tamat"], 0.8), (TT["ed"], 1.1), (TT["S2"], 0.6), (TT["mcm"], 0.7), (TT["S3"], 0.6), (TT["scoreL"], 0.8), (TT["scoreR"], 0.8), (TT["draw"], 1.2),
                (TT["S4"], 0.6), (TT["pairs"], 0.8), (TT["S6"], 0.7), (TT["WD"] + 2.6, 0.9), (TT["S7"], 0.7), (TT["S8"], 0.6), (TT["both"], 0.8), (TT["S9"], 0.7), (TT["S10"], 1.1)] + [(s + 0.55, 1.0) for s in SLOTS]:
    sfx.add(impact(big), at, -8 if big >= 1 else -11); verb_send.add(impact(big), at, -18)
for at in [TT["wins"]] + [s + 0.6 for s in SLOTS]: sfx.add(chime(), at, -14); verb_send.add(chime(), at, -18)
sfx.add(riser(1.2), TT["draw"] - 1.2, -14)
sfx.add(riser(1.2), TT["S5"] - 1.2, -13)
sfx.add(riser(0.6), TT["S10"] - 0.6, -16)
sfx.add(swish(), TT["friendly"] - 0.1, -15); sfx.add(swish(), TT["recap"] - 0.1, -16)
sfx.add(swish(0.45), TT["santuy"] - 0.3, -15, -0.5); sfx.add(swish(0.45), TT["mcm"] - 0.2, -15, 0.5)
for at in [TT["eight"], TT["aksi"]]: sfx.add(swish(0.4), at - 0.1, -16)
for s in SLOTS:
    sfx.add(whoosh(0.6), s - 0.2, -15, 0.3); sfx.add(swish(0.4), s + 0.85, -17); sfx.add(tick(), s + 1.15, -18)
for a, n in [(TT["MD"], 4), (TT["XD"], 2), (TT["WD"], 2)]:
    sfx.add(swish(0.5), a - 0.05, -16)
    for i in range(n): sfx.add(swish(0.35), a + 0.35 + i * 0.32, -18, 0.4); sfx.add(tick(), a + 1.0 + i * 0.32, -17)
L7 = (TT["S8"] - TT["S7"]) / 5
for i in range(1, 5): sfx.add(swish(0.35), TT["S7"] + i * L7 - 0.12, -15, -0.4 if i % 2 else 0.4)
for at in [TT["games"], TT["spirit"]]: sfx.add(swish(0.4), at - 0.1, -17)
sfx.add(swish(0.45), TT["S8"] + 0.15, -16, -0.5); sfx.add(swish(0.45), TT["mcm2"] - 0.25, -16, 0.5)
sfx.add(swish(0.4), TT["both"] + 0.95, -16)
sfx.add(swish(0.4), TT["next"] - 0.1, -16); sfx.add(swish(0.5), TT["outroLogo"] - 0.1, -16)

# ---------------- mix ----------------
# sidechain pump on music/bass from the kick grid
duck = np.ones(N)
for k in range(int(END / BEAT)):
    tm = k * BEAT
    if active(tm, KICK) and not in_fill(tm):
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
# ---- voiceover: placed at OFF, gain only; bed ducks under it ----
# the VO is split at SPLIT1 and SPLIT2 (raw VO seconds, both inside silences); each piece keeps its own words untouched
w = wave.open(f"{P}/assets/vo_src.wav"); v = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
vo = np.zeros((N, 2), np.float32)
cuts = [0, int(TT["SPLIT1"] * SR), int(TT["SPLIT2"] * SR), len(v)]
starts = [TT["OFF"], TT["OFF"] + TT["P1"], TT["OFF"] + TT["P1"] + TT["P2"]]
for (c0, c1), s0 in zip(zip(cuts[:-1], cuts[1:]), starts):
    seg = v[c0:c1].copy(); f = int(0.01 * SR); seg[:f] *= np.linspace(0, 1, f)[:, None]; seg[-f:] *= np.linspace(1, 0, f)[:, None]
    i0 = int(s0 * SR) + c0; seg = seg[: N - i0]; vo[i0:i0 + len(seg)] += seg
mono = np.abs(vo.mean(1)); hop = SR // 100
env_ = np.array([mono[i:i + hop].max() for i in range(0, N, hop)]); act = (env_ > db(-36)).astype(float)
act = np.repeat(np.clip(np.convolve(act, np.ones(30) / 30, "same") * 2.0, 0, 1), hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))
g_bed = vo_rms * db(-6) / (np.sqrt(np.mean(bed ** 2)) + 1e-9)
bed *= g_bed; fx = sfx.x * g_bed  # SFX keep their level relative to the music
mix = vo + bed * (1 - act * (1 - db(-7)))[:, None] + fx * (1 - act * (1 - db(-4)))[:, None]
print("bed under voice: %.1f dB" % (20 * np.log10(np.sqrt(np.mean((bed * db(-7))[act > 0.5] ** 2)) / vo_rms)))
mix[:, 0] = hp(mix[:, 0], 28); mix[:, 1] = hp(mix[:, 1], 28)
fo = int(0.9 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None] ** 1.5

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
