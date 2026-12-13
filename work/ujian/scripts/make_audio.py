# "Ujian Tanda Kasih Allah" mix: the approved VO untouched (gain only, no cuts, no speed change)
# + an original code-synthesised soft piano score with a warm pad (no vocals, no recitation)
# + light rain ambience where it rains on screen and a few soft SFX. Voice-driven ducking, loudnorm -14 LUFS.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
A = f"{P}/assets"; OUT = f"{P}/rm/public/mix.wav"; SR = 48000; N = int(SR * TT["END"])
rng = np.random.default_rng(7); db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    return x if x.shape[1] == 2 else np.repeat(x, 2, 1)
v = load(f"{A}/vo_src.wav"); vo = np.zeros((N, 2), np.float32); vo[:min(N, len(v))] = v[:N]
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)]); act = (env > db(-38)).astype(float)
act = np.repeat(np.clip(np.convolve(act, np.ones(30) / 30, "same") * 1.8, 0, 1), hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))

note = lambda m: 440 * 2 ** ((m - 69) / 12)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def add(sig, st, g=1.0, pan=0.0):
    i = int(st * SR)
    if i < 0 or i >= N: return
    sig = sig[:N - i] * g; L[i:i + len(sig)] += sig * (1 - pan) ** 0.5; R[i:i + len(sig)] += sig * (1 + pan) ** 0.5
def piano(f, d=3.2, vel=1.0):
    n = int(d * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        y += (vel ** (0.4 + k * 0.15)) / k ** 1.3 * np.sin(2 * np.pi * fk * t) * np.exp(-t * (0.9 + 0.55 * k) * (f / 400) ** 0.3)
    y += rng.normal(0, 1, n) * np.exp(-t / 0.004) * 0.03 * vel
    return (y * np.minimum(1, t / 0.004) * np.minimum(1, (d - t) / 0.3)).astype(np.float32)
def pad(ms, d):
    n = int(d * SR); t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * note(m) * t + 0.3 * np.sin(2 * np.pi * 0.11 * t + m)) + 0.45 * np.sin(2 * np.pi * note(m) * 1.004 * t) for m in ms)
    return (y * np.minimum(1, t / 1.8) * np.minimum(1, (d - t) / 1.8)).astype(np.float32)

BPM = 72; B = 60 / BPM; BAR = 4 * B
SAD = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]      # Am F C G
WARM = [[53, 57, 60], [55, 59, 62], [52, 55, 59], [57, 60, 64]]     # F G Em Am
HOPE = [[48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60]]     # C G Am F
def section(t):
    if t < TT["s3"] + 3.2: return SAD, 0.6
    if t < TT["s7"]: return WARM, 0.8
    if t < TT["s8"]: return WARM, 0.5          # du'a: pulled back
    if t < TT["s9"]: return HOPE, 0.85
    if t < TT["s11"]: return HOPE, 1.0
    if t < TT["outro"]: return HOPE, 1.15
    return HOPE, 0.9
mel = [76, 74, 72, 71, 72, 69, 67, 69]
for k in range(int(TT["END"] / BAR) + 1):
    t0 = k * BAR
    if t0 > TT["END"] - 2.0: break
    prog, e = section(t0); ch = prog[k % 4]
    add(pad([ch[0] - 12] + ch, BAR + 2.0), t0 - 0.3, 0.03 * e)
    add(piano(note(ch[0] - 24), 4.0, 0.8), t0, 0.16 * e)
    arp = [ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1], ch[0] + 12, ch[2]]
    for j, m in enumerate(arp):
        if e < 0.7 and j % 2: continue
        add(piano(note(m), 2.6, 0.55 + 0.1 * (j == 0)), t0 + j * B / 2, 0.11 * e, rng.uniform(-0.35, 0.35))
    if e >= 0.85 and t0 > TT["s3"]:
        for j, bt in enumerate((0, 2, 3) if e > 1 else (0, 2)):
            m = mel[(k * 3 + j) % len(mel)]
            m = min(m, ch[2] + 12) if (m - ch[0]) % 12 not in (0, 3, 4, 7, 2) else m
            add(piano(note(m), 3.0, 0.75), t0 + bt * B, 0.12 * e, 0.2)
music = np.stack([L, R], 1)
music *= vo_rms * db(-13) / (np.sqrt(np.mean(music ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-4.5)))[:, None]
fo = int(2.0 * SR); music[-fo:] *= np.linspace(1, 0, fo)[:, None]
music[:int(1.2 * SR)] *= np.linspace(0.2, 1, int(1.2 * SR))[:, None]

# ---------- ambience + SFX ----------
sfx = np.zeros((N, 2), np.float32)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def place(sig, tm, g):
    i = int(tm * SR)
    if 0 <= i < N: sig = sig[:N - i] * db(g); sfx[i:i + len(sig)] += sig[:, None] if sig.ndim == 1 else sig
rain_env = np.zeros(N, np.float32)
for a, b in [(0.3, 19.0), (27.8, 36.4), (58.8, 62.4), (66.5, 70.8)]:
    ia, ib = int(a * SR), int(b * SR); f = int(0.9 * SR); seg = np.ones(ib - ia); seg[:f] = np.linspace(0, 1, f); seg[-f:] = np.linspace(1, 0, f); rain_env[ia:ib] = np.maximum(rain_env[ia:ib], seg)
rain_env[int(4.3 * SR):int(13.4 * SR)] *= 1.4
r = np.stack([bandnoise(N, 1500, 9000), bandnoise(N, 1500, 9000)], 1) * 0.6 + np.stack([bandnoise(N, 300, 1200)] * 2, 1) * 0.25
sfx += (r * rain_env[:, None] * db(-30)).astype(np.float32)
def thunder(d=3.0):
    n = int(d * SR); t = np.arange(n) / SR; y = bandnoise(n, 30, 260) * np.exp(-t / 0.9) * np.minimum(1, t / 0.05); return y.astype(np.float32)
def whoosh(d=0.9):
    n = int(d * SR); t = np.arange(n) / SR; return (bandnoise(n, 400, 4000) * np.sin(np.pi * t / d) ** 2).astype(np.float32)
def chime(base=987.8, d=3.0):
    n = int(d * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * base * r * t) * np.exp(-t / (1.4 / k)) / k for k, r in enumerate((1, 2.01, 2.76, 4.07), 1)) / 2).astype(np.float32)
def shimmer():
    o = np.zeros(int(1.6 * SR), np.float32)
    for k in range(7):
        c = chime(1318.5 * 2 ** (rng.integers(0, 8) / 12), 1.0) * 0.4; i = int(k * 0.09 * SR); o[i:i + len(c)] += c[: len(o) - i]
    return o
def thud():
    n = int(0.5 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (90 + 60 * np.exp(-t / 0.03)) * t) * np.exp(-t / 0.09)).astype(np.float32)
place(thunder(), 5.3, -14); place(thunder(), 5.95, -20)
for tm in (TT["s2"], TT["s3"], TT["s4"], TT["s5"], TT["s6"], TT["s8"], TT["s9"], TT["s10"], TT["s11"]): place(whoosh(), tm - 0.55, -34)
for k, tm in enumerate((9.85, 10.35, 10.75, 11.15)): place(thud(), tm + 0.5, -26)
place(shimmer(), 16.7, -28); place(shimmer(), 19.4, -32)
place(whoosh(0.7), 29.6, -32)
for tm in (42.2, 43.35, 44.55): place(chime(1174.7, 1.6), tm, -32)
place(shimmer(), 47.3, -32); place(shimmer(), 57.6, -32); place(shimmer(), 66.0, -32); place(shimmer(), 68.6, -34)
place(whoosh(1.6), 74.0, -30); place(shimmer(), 74.6, -28)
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
