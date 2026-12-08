# AMINA "Bekalan Sepanjang Hidup" mix: VO (gain only) + code-synthesised emotional cinematic bed + sound design.
# All timing comes from rm/src/timing.json (same file the video reads), so picture and sound stay locked.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = json.load(open(f"{P}/rm/src/timing.json"))
SR = 48000; DUR = T["END"]; N = int(SR * DUR)
OUT = f"{P}/rm/public/mix.wav"
rng = np.random.default_rng(7)
db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    return x if x.shape[1] == 2 else np.repeat(x, 2, 1)
vo = np.zeros((N, 2), np.float32); v = load(f"{P}/assets/vo_src.wav")[:N]; vo[:len(v)] = v
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)])
act = np.clip(np.convolve((env > db(-38)).astype(float), np.ones(25) / 25, "same") * 1.8, 0, 1)
act = np.repeat(act, hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))
note = lambda m: 440 * 2 ** ((m - 69) / 12)

# ---------- music: slow (70 BPM), D minor -> F major lift. Pad + soft piano + low swell, no drums ----------
music = np.zeros((N, 2), np.float32)
def add(sig, start, g=1.0, pan=0.0):
    i = int(start * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i]; music[i:i + len(sig), 0] += sig * g * (1 - pan); music[i:i + len(sig), 1] += sig * g * (1 + pan)
def piano(f, d=2.5):
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * k * tt) * np.exp(-tt * (1.2 + k * 0.9)) for k, a in ((1, 1), (2, .45), (3, .18), (4, .08)))
    return (y * np.minimum(1, tt / 0.004)).astype(np.float32)
def pad(ch, d, bright=0.3):
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * note(m) * tt + 0.4 * np.sin(2 * np.pi * 0.2 * tt)) + bright * np.sin(2 * np.pi * note(m) * 2.004 * tt) for m in ch)
    e = np.minimum(1, tt / 1.2) * np.minimum(1, (d - tt) / 1.0); return (y * e).astype(np.float32)
B = 60 / 70
# progression per section: dark (Dm Bb F C) until the emotional peak, then hopeful (F C Dm Bb -> F)
DARK = [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]]
HOPE = [[53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53]]
t0 = T["hookSilenceEnd"]  # music enters after the hook's silence
bar = 0; tb = t0
while tb < DUR - 0.5:
    hopeful = tb >= T["s4"]
    ch = (HOPE if hopeful else DARK)[bar % 4]
    lvl = 0.55 if tb < T["s3"] else (0.8 if tb < T["s4"] else 1.0)
    add(pad(ch, 4 * B + 1.2, 0.2 + 0.3 * hopeful), tb, 0.045 * lvl)
    add(pad([ch[0] - 24], 4 * B + 1.2, 0.1), tb, 0.06 * lvl)
    # piano: sparse in the dark part, flowing arpeggio when hopeful
    pat = [0, 2] if not hopeful else [0, 1, 2, 3, 4, 5, 6, 7]
    for q in pat:
        m = ch[q % 3] + 12 + (12 if q in (3, 7) else 0)
        add(piano(note(m)), tb + q * B / 2, 0.06 * lvl * (1.2 if q == 0 else 0.8), (q % 3 - 1) * 0.25)
    bar += 1; tb += 4 * B
# pre-hook: a single low drone under the opening montage, stops dead for the silence
n = int(T["freeze"] * SR); tt = np.arange(n) / SR
drone = (np.sin(2 * np.pi * 55 * tt) + 0.5 * np.sin(2 * np.pi * 82.5 * tt)) * np.minimum(1, tt / 0.3) * (0.6 + 0.4 * tt / T["freeze"])
music[:n] += (drone * 0.05)[:, None].astype(np.float32)
# final resolve on the outro chime
for m in (53, 57, 60, 65, 69): add(piano(note(m), 4), T["chime"], 0.05)
music *= vo_rms * db(-13) / (np.sqrt(np.mean(music[act > 0.5] ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-3)))[:, None]

# ---------- sound design ----------
sfx = np.zeros((N, 2), np.float32)
def place(sig, tm, g, pan=0.0):
    i = int(tm * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i] * db(g); sfx[i:i + len(sig), 0] += sig * (1 - pan); sfx[i:i + len(sig), 1] += sig * (1 + pan)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def whoosh(d=0.5, lo=300, hi=4000):
    n = int(d * SR); tt = np.arange(n) / SR; return (bandnoise(n, lo, hi) * np.sin(np.pi * tt / d) ** 3).astype(np.float32)
def riser(d=1.2):
    n = int(d * SR); tt = np.arange(n) / SR; return (bandnoise(n, 800, 7000) * (tt / d) ** 2.5).astype(np.float32)
def impact():
    n = int(1.8 * SR); tt = np.arange(n) / SR; f = 38 + 60 * np.exp(-tt / 0.06)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.45)
    air = bandnoise(n, 100, 1500) * np.exp(-tt / 0.25) * 0.25
    return (boom + air).astype(np.float32)
def tick(hi=True):
    n = int(0.03 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * (3000 if hi else 2200) * tt) * np.exp(-tt / 0.004)).astype(np.float32)
def chime(base=1046.5, d=2.5):
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * base * r * tt) * np.exp(-tt / (0.9 / k)) / k for k, r in enumerate((1, 1.5, 2, 2.76, 3), 1)); return (y / 2).astype(np.float32)
def sparkle():
    out = np.zeros(int(1.0 * SR), np.float32)
    for k in range(7):
        c = chime(1568 * 2 ** (rng.integers(0, 10) / 12), 0.5) * 0.5; i = int(k * 0.06 * SR); out[i:i + len(c)] += c[: len(out) - i]
    return out
def ui():
    n = int(0.06 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 1400 * tt) * np.exp(-tt / 0.012)).astype(np.float32)
def page():
    n = int(0.25 * SR); tt = np.arange(n) / SR; return (bandnoise(n, 1500, 8000) * np.exp(-tt / 0.06)).astype(np.float32)

# opening montage: fast whooshes past objects
for k, tm in enumerate(T["montage"]): place(whoosh(0.35, 500, 6000), tm, -30, (-1) ** k * 0.4)
place(riser(T["freeze"] - 0.2), 0.2, -34)
place(impact(), T["freeze"], -16)            # everything freezes, then silence
place(impact(), T["ilmu"], -20)               # ILMU AGAMA?
for tm in T["words2"]: place(whoosh(0.4), tm - 0.1, -31)
for k in range(int((T["slow"] - T["busy"]) / 0.25)): place(tick(k % 2 == 0), T["busy"] + k * 0.25 * (1 - k * 0.012), -33)
for tm in T["pages"]: place(page(), tm, -32, 0.2)
place(whoosh(1.2, 150, 1500), T["slow"], -30)
place(sparkle(), T["bersama"], -32)
place(riser(1.5), T["s3"] - 1.5, -36); place(chime(523.25, 4), T["bekalan"], -30)
for k in range(8): place(tick(k % 2 == 0), T["s4"] + k * 0.5, -32)
place(whoosh(0.6), T["tunggu"], -28); place(sparkle(), T["ring"], -30); place(chime(784, 3), T["hariIni"], -30)
for tm in T["features"]: place(whoosh(0.5), tm - 0.15, -29); place(ui(), tm + 0.35, -31)
place(ui(), T["quizQ"], -31); place(ui(), T["focus"], -31)
place(whoosh(0.8, 200, 3000), T["s6"] - 0.2, -29); place(sparkle(), T["amina"], -30)
place(sparkle(), T["noori"], -31); place(chime(1046.5, 2), T["mula"], -31)
place(page(), T["s7"] + 0.1, -32); place(sparkle(), T["dissolve"], -30)
place(impact(), T["kehidupan"], -24); place(chime(659.25, 4), T["kehidupan"] + 0.05, -30)
place(whoosh(0.7), T["outro"], -29); place(chime(1046.5, 3), T["chime"], -24)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-3)))[:, None]

# meaningful silence right after the freeze: mute bed + sfx except the impact tail
s0, s1 = int(T["freeze"] * SR), int(T["hookSilenceEnd"] * SR)
music[s0:s1] = 0

mix = vo + music + sfx
fo = int(0.4 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/stems", exist_ok=True)
pre = f"{P}/stems/premaster.wav"; wr(pre, mix * 0.5)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
      f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.82:level=false:latency=true")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
mus = np.sqrt(np.mean(music[act > 0.5] ** 2)); print("music under voice: %.1f dB" % (20 * np.log10(mus / vo_rms)))
