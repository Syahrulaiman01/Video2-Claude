# "Kenapa Doa Kita Masih Belum Dimakbulkan?" mix: VO (gain only; one 1.0 s silence inserted before the outro, at a silence between words; nothing cut or sped up)
# + an original code-synthesised reflective score (oud-like plucks, ney-like breathy flute, warm pads; no percussion, no vocals)
# + very few soft SFX. Voice-driven ducking, two-pass loudnorm to -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
A = f"{P}/assets"; OUT = f"{P}/rm/public/mix.wav"; SR = 48000; N = int(SR * TT["END"])
rng = np.random.default_rng(3); db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    return x if x.shape[1] == 2 else np.repeat(x, 2, 1)
v = load(f"{A}/vo_src.wav"); vo = np.zeros((N, 2), np.float32); src = 0; dst = 0
for at, d in TT["GAPS"] + [[1e9, 0]]:
    e = min(int(at * SR), len(v)); seg = v[src:e][:N - dst].copy(); F = int(0.012 * SR)
    if src > 0: seg[:F] *= np.linspace(0, 1, F)[:, None]          # soft edge after an inserted pause
    if d > 0 and len(seg) > F: seg[-F:] *= np.linspace(1, 0, F)[:, None]  # soft edge into the pause (cut sits in a silence between words)
    vo[dst:dst + len(seg)] = seg; dst += len(seg) + int(d * SR); src = e
    if src >= len(v): break
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)]); act = (env > db(-38)).astype(float)
act = np.repeat(np.clip(np.convolve(act, np.ones(30) / 30, "same") * 1.8, 0, 1), hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))

def note(m): return 440 * 2 ** ((m - 69) / 12)
L = np.zeros(N, np.float32); Rr = np.zeros(N, np.float32)
def add(sig, st, g=1.0, pan=0.0):
    i = int(st * SR)
    if i < 0 or i >= N: return
    sig = sig[:N - i] * g; L[i:i + len(sig)] += sig * (1 - pan) ** 0.5; Rr[i:i + len(sig)] += sig * (1 + pan) ** 0.5
def oud(f, d=2.2):  # plucked, bright attack, harmonics decaying faster as they go up, slight pitch settle
    n = int(d * SR); t = np.arange(n) / SR; ph = 2 * np.pi * f * (t + 0.004 * (1 - np.exp(-t / 0.03)))
    y = sum((0.9 ** k) / k * np.sin(k * ph) * np.exp(-t * (1.6 + 1.3 * k)) for k in range(1, 9))
    y += rng.normal(0, 1, n) * np.exp(-t / 0.006) * 0.15
    return (y * np.minimum(1, t / 0.002)).astype(np.float32)
def ney(f, d):  # breathy flute with delayed vibrato
    n = int(d * SR); t = np.arange(n) / SR
    vib = 1 + 0.006 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.8)
    ph = 2 * np.pi * np.cumsum(f * vib) / SR
    y = np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph)
    X = np.fft.rfft(rng.normal(0, 1, n)); fr = np.fft.rfftfreq(n, 1 / SR); X *= np.exp(-((fr - f * 2) / (f * 1.2)) ** 2); br = np.fft.irfft(X, n); br /= np.abs(br).max() + 1e-9
    e = np.minimum(1, t / 0.45) * np.minimum(1, (d - t) / 0.6)
    return ((y + 0.35 * br) * e).astype(np.float32)
def pad(ms, d):
    n = int(d * SR); t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * note(m) * t + 0.3 * np.sin(2 * np.pi * 0.13 * t + m)) + 0.5 * np.sin(2 * np.pi * note(m) * 1.003 * t) + 0.15 * np.sin(2 * np.pi * note(m) * 2.001 * t) for m in ms)
    return (y * np.minimum(1, t / 1.6) * np.minimum(1, (d - t) / 1.6)).astype(np.float32)

BPM = 64; B = 60 / BPM; BAR = 4 * B
MINOR = [[50, 53, 57], [46, 50, 53], [48, 52, 55], [45, 49, 52]]   # Dm Bb C A  (D nahawand colour)
HOPE = [[53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53]]    # F C Dm Bb
def energy(t):
    if t < TT["s3"]: return 0.55                                    # waiting: melancholic, sparse
    if t < TT["s6"]: return 0.65                                    # three reminders: calm, thoughtful
    if t < TT["s7"]: return 0.5                                     # Quran reference: music pulled back
    if t < TT["s8"]: return 0.7 + 0.2 * min(1, (t - TT["s7"]) / 4)  # hardship & wealth: warmer, hopeful
    return 1.1 if t < TT["outro"] else 0.85                         # gentle uplifting climax, calm outro
HOPEFROM = TT["s7"] - 0.5
scale = [62, 64, 65, 67, 69, 70, 73, 74, 76, 77]  # D harmonic minor, upper octave
nb = int(TT["END"] / BAR) + 1; mel = 4
for k in range(nb):
    t0 = k * BAR
    if t0 > TT["END"] - 2.5: break
    ch = (HOPE if t0 >= HOPEFROM else MINOR)[k % 4]; e = energy(t0)
    add(pad([ch[0] - 12] + ch + [ch[0] + 12], BAR + 1.8), t0 - 0.3, 0.035 * e)
    # oud: sparse arpeggio, sparser in the hook and the black climax
    pat = [(0, 0), (1.5, 1), (2, 2), (3, 1)] if TT["s3"] < t0 and not (TT["s6"] <= t0 < TT["s7"]) else [(0, 0), (2, 2)]
    for bt, idx in pat:
        add(oud(note(ch[idx] + 12)), t0 + bt * B, 0.12 * e, rng.uniform(-0.3, 0.3))
    add(oud(note(ch[0] - 12), 3.0), t0, 0.1 * e)
    # ney melody: one or two long notes per bar, from 9.7 s on
    if t0 > TT["s3"]:
        for j, (bt, dur) in enumerate([(0.5, 2.2), (2.6, 1.6)] if e > 0.8 else [(0.8, 3.0)]):
            mel = int(np.clip(mel + rng.choice([-2, -1, 1, 2, 0]), 0, len(scale) - 1))
            m = scale[mel]
            if t0 >= HOPEFROM and m == 73: m = 72  # C natural in the hopeful section
            add(ney(note(m), dur * B), t0 + bt * B, 0.07 * e, 0.15)
music = np.stack([L, Rr], 1)
music *= vo_rms * db(-12) / (np.sqrt(np.mean(music ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-4.5)))[:, None]
fo = int(2.0 * SR); music[-fo:] *= np.linspace(1, 0, fo)[:, None]
music[:int(0.5 * SR)] *= np.linspace(0.5, 1, int(0.5 * SR))[:, None]
# ---------- few, soft SFX ----------
sfx = np.zeros((N, 2), np.float32)
def place(sig, tm, g):
    i = int(tm * SR)
    if 0 <= i < N: sig = sig[:N - i] * db(g); sfx[i:i + len(sig)] += sig[:, None]
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def swell(d=1.2):
    n = int(d * SR); t = np.arange(n) / SR; return (bandnoise(n, 200, 3000) * (t / d) ** 2 * np.minimum(1, (d - t) / 0.08)).astype(np.float32)
def boom():
    n = int(2.0 * SR); t = np.arange(n) / SR; f = 38 + 40 * np.exp(-t / 0.08); return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.7)).astype(np.float32)
def chime(base=987.8, d=3.0):
    n = int(d * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * base * r * t) * np.exp(-t / (1.4 / k)) / k for k, r in enumerate((1, 2.01, 2.76, 4.07), 1)) / 2).astype(np.float32)
def shimmer():
    o = np.zeros(int(1.6 * SR), np.float32)
    for k in range(7):
        c = chime(1318.5 * 2 ** (rng.integers(0, 8) / 12), 1.0) * 0.4; i = int(k * 0.09 * SR); o[i:i + len(c)] += c[: len(o) - i]
    return o
place(boom(), 0.05, -16)
for k, tm in enumerate((TT["s3"], TT["s4"], TT["s5"])): place(boom(), tm + 0.15, -26); place(shimmer(), tm + 0.2, -34)   # numbered reminders
place(shimmer(), TT["tiga"], -34)
place(swell(), TT["s6"] - 0.9, -34)
place(swell(1.0), TT["ujian2"] - 0.9, -32); place(shimmer(), TT["ujian2"] - 0.1, -32)
place(swell(), TT["sabar"] - 1.0, -30); place(shimmer(), TT["sabar"], -28)
place(swell(), TT["outro"] - 1.0, -32)
place(chime(), TT["chime"], -22); place(chime(1318.5), TT["chime"] + 0.12, -28)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-3)))[:, None]
mix = vo + music + sfx; fo = int(0.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/stems", exist_ok=True); pre = f"{P}/stems/premaster.wav"; wr(pre, mix * 0.5); wr(f"{P}/stems/music.wav", music)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
      f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.84:level=false:latency=true")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
print("music under voice: %.1f dB" % (20 * np.log10(np.sqrt(np.mean(music[act > 0.5] ** 2)) / vo_rms)))
