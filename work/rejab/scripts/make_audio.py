# Rejab mix: VO (gain only) paused at T.CUT; the supplied AMINA clip's ORIGINAL audio (gain only: no speed, pitch or edit) plays in the gap;
# soft synthesised ambient bed + gentle SFX, both fully muted while the clip (Quran recitation + correction) plays.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
A = f"{P}/assets"; OUT = f"{P}/rm/public/mix.wav"; SR = 48000; N = int(SR * TT["END"])
rng = np.random.default_rng(7); db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    assert w.getframerate() == SR; return x if x.shape[1] == 2 else np.repeat(x, 2, 1)
v = load(f"{A}/vo_src.wav"); cut = int(TT["CUT"] * SR)
vo = np.zeros((N, 2), np.float32); vo[:cut] = v[:cut]; r0 = int(TT["R"] * SR); rest = v[cut:][:N - r0]; vo[r0:r0 + len(rest)] = rest
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)]); act = (env > db(-38)).astype(float)
act = np.repeat(np.clip(np.convolve(act, np.ones(25) / 25, "same") * 1.8, 0, 1), hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))
# clip audio: match its speech level to the VO's speech level (single gain)
c = load(f"{A}/clip_audio.wav"); cm = np.abs(c.mean(1)); ce = np.repeat([cm[i:i + hop].max() for i in range(0, len(c), hop)], hop)[:len(c)]
c_rms = np.sqrt(np.mean(c[ce > db(-38)] ** 2)); c = c * (vo_rms / c_rms) * db(-0.5)
clip = np.zeros((N, 2), np.float32); c0 = int(TT["C0"] * SR); clip[c0:c0 + len(c)] = c[:N - c0]
print("clip gain %.1f dB" % (20 * np.log10(vo_rms / c_rms)))
# ---------- ambient bed: slow pad chords (D minor-ish, calm), soft bells; no drums ----------
t = np.arange(N) / SR; music = np.zeros(N, np.float32)
def note(m): return 440 * 2 ** ((m - 69) / 12)
CH = [[50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64], [45, 52, 57, 61]]
BAR = 4.0
def add(sig, st, g=1.0):
    i = int(st * SR)
    if 0 <= i < N: sig = sig[:N - i]; music[i:i + len(sig)] += sig * g
for k in range(int(TT["END"] / BAR) + 1):
    ch = CH[k % 4]; d = BAR + 1.2; n = int(d * SR); tt = np.arange(n) / SR
    pad = sum(np.sin(2 * np.pi * note(m) * tt + 0.25 * np.sin(2 * np.pi * 0.2 * tt + m)) + 0.25 * np.sin(2 * np.pi * note(m) * 2.004 * tt) for m in ch)
    add((pad * np.minimum(1, tt / 1.0) * np.minimum(1, (d - tt) / 1.0)).astype(np.float32), k * BAR, 0.05)
    add((np.sin(2 * np.pi * note(ch[0] - 12) * tt) * np.minimum(1, tt / 0.3) * np.exp(-tt / 2.5)).astype(np.float32), k * BAR, 0.12)
    for j, m in enumerate([ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 12]):
        nb = int(1.6 * SR); tb = np.arange(nb) / SR
        add((np.sin(2 * np.pi * note(m) * tb) * np.exp(-tb / 0.6) * np.minimum(1, tb / 0.004)).astype(np.float32), k * BAR + j * 1.0, 0.045)
music = np.stack([music, music], 1)
music *= vo_rms * db(-13) / (np.sqrt(np.mean(music ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-5)))[:, None]
# ---------- SFX ----------
sfx = np.zeros((N, 2), np.float32)
def place(sig, tm, g, pan=0.0):
    i = int(tm * SR)
    if 0 <= i < N: sig = sig[:N - i] * db(g); sfx[i:i + len(sig), 0] += sig * (1 - pan); sfx[i:i + len(sig), 1] += sig * (1 + pan)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def whoosh(d=0.5):
    n = int(d * SR); tt = np.arange(n) / SR; return (bandnoise(n, 300, 4000) * np.sin(np.pi * tt / d) ** 3).astype(np.float32)
def chime(base=1046.5):
    n = int(1.4 * SR); tt = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * base * r * tt) * np.exp(-tt / (0.6 / k)) / k for k, r in enumerate((1, 1.5, 2, 3), 1)) / 2).astype(np.float32)
def soft():
    n = int(0.12 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 660 * tt) * np.exp(-tt / 0.04)).astype(np.float32)
def sparkle():
    o = np.zeros(int(0.8 * SR), np.float32)
    for k in range(6):
        cc = chime(1568 * 2 ** (rng.integers(0, 8) / 12))[: int(0.4 * SR)] * 0.5; i = int(k * 0.06 * SR); o[i:i + len(cc)] += cc[: len(o) - i]
    return o
for tm in [TT["s2"], TT["s3"], TT["s4"], TT["s5"], TT["s6"], TT["s7"], TT["s8"], TT["R"] - 0.2, TT["s10"], TT["s11"], TT["outro"]]: place(whoosh(), tm - 0.15, -30)
for tm in [TT["tiga"] + 0.1, TT["tiga"] + 0.3, TT["tiga"] + 0.5, TT["sedekah"], TT["solat"], TT["quran"] - 0.3, TT["isnin"], TT["khamis"], TT["d13"], TT["d14"], TT["d15"], TT["d23"], TT["d24"], TT["d25"]]: place(soft(), tm, -28, rng.uniform(-.3, .3))
for tm in [TT["empat"], TT["s5"], TT["s6"], TT["s9"], TT["putih"]]: place(chime(880), tm, -30)
for tm in [0.3, TT["ramadan1"], TT["s7"] + 0.2, TT["allah"], TT["chime"]]: place(sparkle(), tm, -32, 0.1)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-3)))[:, None]
# ---------- mute music & SFX around the clip (recitation + correction) ----------
g = np.ones(N, np.float32); a, b = int((TT["CUT"] - 0.35) * SR), int((TT["R"] - 0.1) * SR); fade = int(0.35 * SR)
g[a:a + fade] = np.linspace(1, 0, fade); g[a + fade:b] = 0; g[b:b + fade] = np.linspace(0, 1, fade)
music *= g[:, None]; sfx *= g[:, None]
mix = vo + clip + music + sfx; fo = int(0.4 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/stems", exist_ok=True); pre = f"{P}/stems/premaster.wav"; wr(pre, mix * 0.5)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
      f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.84:level=false:latency=true")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
print("music under voice: %.1f dB" % (20 * np.log10(np.sqrt(np.mean(music[act > 0.5] ** 2)) / vo_rms)))
print("music+sfx max during clip:", float(np.abs((music + sfx)[int(TT['C0'] * SR):int((TT['C0'] + TT['CLIPLEN']) * SR)]).max()))
