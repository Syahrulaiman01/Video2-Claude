# FishSpeak toon explainer "Kolam nampak tenang" mix: original VO (gain only, never edited) + code-synthesised playful score
# (marimba plucks, soft bass, light percussion; mood follows the story chapters) + synthesised SFX cued to VO word timings.
# Voice-driven ducking keeps the narration dominant; two-pass loudnorm to -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = f"{P}/remotion/public"; SR = 48000; DUR = 86.5; N = int(SR * DUR)
rng = np.random.default_rng(33)
db = lambda v: 10 ** (v / 20)
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{P}/scripts/vo.mp3", "-ar", str(SR), "-ac", "2", f"{P}/scripts/vo48.wav"], check=True)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    return x
vo = np.zeros((N, 2), np.float32); v = load(f"{P}/scripts/vo48.wav")[:N]; vo[:len(v)] = v
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)])
act = (env > db(-36)).astype(float)
act = np.clip(np.convolve(act, np.ones(25) / 25, "same") * 1.8, 0, 1)
act = np.repeat(act, hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))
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
def marimba(m, g=1.0):
    return tone(note(m), 0.6, 0.18, (1, 0.0, 0.25, 0.0, 0.08), 0.002) * g
# mood sections: (start, end, chords, energy, perc)
MAJ = [[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]]      # C Am F G
MIN = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 56, 59]]      # Am F G E
SAD = [[57, 60, 64], [53, 57, 60]]
SECT = [
    (0.0, T["kolam1"] - 0.1, SAD, 0.5, 0),            # hook: hushed
    (T["kolam1"] - 0.1, T["malam2"], MAJ, 0.9, 1),    # setup + day science: playful
    (T["malam2"], T["itulah1"], MIN, 0.75, 1),        # night -> dawn: tense
    (T["itulah1"], T["lepas1"], MAJ, 0.9, 1),         # fix
    (T["lepas1"], T["itulah2"], MIN, 0.8, 1),         # ammonia
    (T["itulah2"], T["panas"], MAJ, 0.9, 1),
    (T["panas"], T["satu1"], MIN, 0.85, 1),           # weather
    (T["satu1"], T["fs1"] - 0.1, SAD, 0.55, 0),       # morning story + flashback: sparse
    (T["fs1"] - 0.1, T["fs3"], MAJ, 1.05, 1),         # FishSpeak: uplifting
]
B = 60 / 108
for a, b, ch, e, perc in SECT:
    tb = a; k = 0
    while tb < b - 0.05:
        c = ch[(k // 8) % len(ch)]
        if perc or k % 2 == 0:
            m = c[(k * 2 + (k // 4)) % 3] + 12 + (12 if k % 8 == 6 else 0)
            add(music, marimba(m), tb, 0.11 * e)
        if k % 4 == 0: add(music, tone(note(c[0] - 12), B * 1.9, 0.5, (1, .3)), tb, 0.2 * e)
        if k % 8 == 0: add(music, pad(c, 8 * B / 2 + 0.5, 0.4, 0.5, 0.2), tb, 0.045 * (1.4 if not perc else 1))
        if perc:
            if k % 4 == 0: add(music, kick(0.7), tb, 0.18 * e)
            if k % 2 == 1: add(music, shaker(), tb, 0.03 * e)
            if k % 8 == 4: add(music, clap(), tb, 0.02 * e)
        tb += B / 2; k += 1
# low drone under the dawn crisis and the flashback
for a, b in ((T["subuh1"] - 0.3, T["itulah1"]), (T["malam3"], T["fs1"] - 0.1)):
    add(music, pad([33, 40], b - a, 0.6, 0.6, 0.1), a, 0.08)
# risers into each "Itulah"
for k in ("itulah1", "itulah2", "itulah3", "itulah4"):
    n = int(0.9 * SR); tt = np.arange(n) / SR
    add(music, (noise_bed(0.9, 600, 9000) * (tt / tt[-1]) ** 2).astype(np.float32), T[k] - 0.9, 0.06)
# sonic logo
SL = T["fs3"]
for k, m in enumerate([67, 72, 76, 79]): add(music, tone(note(m + 12), 2.2, 0.9, (1, .45, .25, .12), 0.003), SL + k * 0.09, 0.13)
add(music, pad([48, 55, 60, 64, 67], 5.5, 0.4, 2.2, 0.35), SL, 0.06)
add(music, tone(note(36), 3.5, 1.5, (1, .2)), SL, 0.28)
music = np.stack([music, music], 1)
music *= vo_rms * db(-13) / (np.sqrt(np.mean(music[: int(80 * SR)] ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-5)))[:, None]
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
def bubbles(d=1.0, n=8, lo=500, hi=1100):
    out = np.zeros(int(d * SR), np.float32)
    for k in range(n):
        dr = droplet(rng.uniform(lo, hi)) * 0.5; i = int(rng.uniform(0, d - 0.25) * SR); out[i:i + len(dr)] += dr[: len(out) - i]
    return out
def ping():
    return (chime(1318.5, 0.5) * 0.6 + np.concatenate([np.zeros(int(0.12 * SR)), chime(1760, 0.5)])[: int(0.5 * SR)]).astype(np.float32)
def buzz(d=0.5):
    n = int(d * SR); tt = np.arange(n) / SR; return (np.sign(np.sin(2 * np.pi * 180 * tt)) * 0.3 * (np.sin(2 * np.pi * 9 * tt) > 0)).astype(np.float32)
def motor(d):
    n = int(d * SR); tt = np.arange(n) / SR
    y = bandnoise(n, 90, 700) * 0.5 + np.sin(2 * np.pi * 52 * tt) * 0.3
    return (y * np.minimum(1, tt / 0.3) * np.minimum(1, (d - tt) / 0.4)).astype(np.float32)
def rain_bed(d):
    n = int(d * SR); tt = np.arange(n) / SR
    return (bandnoise(n, 1500, 9000) * np.minimum(1, tt / 0.6) * np.minimum(1, (d - tt) / 0.8)).astype(np.float32)
def chirp():
    n = int(0.16 * SR); tt = np.arange(n) / SR; f = 3200 + 1400 * np.sin(2 * np.pi * 14 * tt)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / tt[-1]) * 0.5).astype(np.float32)
# pops for every overlay that pops in (headlines, pins, badges, chips)
POPS = ["lemas", "kolam1", "siang1", "air1", "ikan1", "makanan1", "korang1", "siang2", "tapi2", "alga1", "alga2", "bila", "subuh1", "hidupkan", "kincir",
        "lepas1", "air2", "amm2", "bagi", "panas", "terik", "suhu1", "ph1", "satu1", "ikan4", "terapung1", "malam3", "masalahnya", "fs1", "hantar", "jadi6", "satu7"]
for k in POPS: place(pop(), T[k] - 0.05, -27)
for k in ("okay", "jatuh2", "habiskan", "sempat"): place(chime(1568, 0.5), T[k] - 0.05, -30); place(pop(), T[k] - 0.05, -26)
place(thump(0.5), T["tercungapcungap"] - 0.1, -22); place(glitch(), T["tercungapcungap"] - 0.05, -32)
for k in ("itulah1", "itulah2", "itulah3", "itulah4"): place(thump(0.6), T[k] - 0.05, -16); place(chime(1046.5, 0.9), T[k], -28); place(sparkle(), T[k] + 0.1, -36)
# hook
place(reverse_air(0.8), 0.0, -32); place(bubbles(1.4, 6, 400, 800), 0.6, -30); place(thump(0.7), T["lemas"] - 0.05, -18)
# camera moves
for k in ("kolam1", "korang1", "subuh1", "lepas1", "tenggelam", "panas", "satu1", "malam3", "waktu", "fs1", "satu7"):
    place(whoosh(0.5, 250, 3500), T[k] - 0.35, -30)
# oxygen science
place(bubbles(1.6, 12), T["alga1"], -30); place(bubbles(1.0, 5, 300, 600), T["guna"], -34)
for k in range(3): place(tick(), T["subuh1"] + k * 0.25, -30)
place(bubbles(1.4, 10, 900, 1500), T["naik"], -30)
place(motor(3.4), T["hidupkan"] + 0.05, -26); place(plunge(), T["hidupkan"] + 0.1, -26); place(bubbles(2.5, 22), T["kincir"], -28)
# feed + ammonia
for k in range(10): place(tick(), T["lepas1"] + 0.2 + k * 0.06, -30)
place(plunge(), T["tenggelam"] - 0.1, -30); place(scan(1.2), T["amm1"] - 0.2, -34)
place(whoosh(0.6, 800, 6000), T["tapi3"] - 0.1, -30)
for k in ("bagi", "sikitsikit", "berapa", "habiskan"): place(droplet(900), T[k] + 0.9, -28)
# weather
place(whoosh(0.8, 2000, 8000), T["terik"] - 0.2, -34); place(rain_bed(T["satu1"] - T["hujan"] + 0.4), T["hujan"] - 0.4, -24)
place(thunder(), T["hujan"] - 0.1, -12); place(thunder(), T["itulah3"] - 0.05, -14)
# morning story
for k in range(4): place(chirp(), T["satu1"] + 0.2 + k * 0.35, -32)
place(thump(0.6), T["terapung1"] - 0.05, -18); place(glitch(), T["terapung1"], -34)
place(reverse_air(0.7), T["malam3"] - 0.7, -28)
for k in range(3): place(pop(), T["tadi"] + k * 0.3, -30)
# solution
place(scan(1.8), T["pantau"] - 0.1, -30)
for k in ("oks5", "amm5", "ph5", "suhu5", "salinity"): place(click(), T[k] - 0.05, -26); place(chime(2093, 0.3), T[k] - 0.02, -38)
place(ping(), T["amaran"] - 0.05, -22); place(buzz(0.5), T["bahaya"] - 0.05, -30)
place(motor(3.0), T["sempat"] + 0.3, -28); place(bubbles(2.0, 16), T["sempat"] + 0.4, -30)
# outro
place(reverse_air(0.8), T["fs3"] - 0.8, -28); place(droplet(600), T["fs3"] - 0.1, -16); place(sparkle(), T["fs3"] + 0.5, -34)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-4)))[:, None]
mix = vo + music + sfx
fo = int(0.8 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/scripts/stems", exist_ok=True)
wr(f"{P}/scripts/stems/pre.wav", mix * 0.5)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{P}/scripts/stems/pre.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
m = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", r.stderr, re.S).group(0))
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
      f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", f"{P}/scripts/stems/pre.wav", "-af", af, "-ar", str(SR), f"{PUB}/mix.wav"], check=True)
print("measured", m["input_i"], m["input_tp"])
