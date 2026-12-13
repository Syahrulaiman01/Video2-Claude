# Quiz mix: the VO (gain only, never cut or sped up; optional for previews) + an original synthesised curious/upbeat
# loop (marimba-like plucks, soft kick, shaker, pad; no vocals) that drops to a tense pulse during each 3-2-1,
# clock ticks on each count, a bright "ding" + shimmer on every reveal, a whoosh on each level, a riser into the last level.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
Q = json.load(open(f"{P}/rm/src/quiz.json")); TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; N = int(SR * TT["END"]); rng = np.random.default_rng(5); db = lambda v: 10 ** (v / 20)
vo = np.zeros((N, 2), np.float32); VO = f"{P}/assets/vo_src.wav"
if os.path.exists(VO):
    w = wave.open(VO); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    x = x if x.shape[1] == 2 else np.repeat(x, 2, 1); vo[:min(N, len(x))] = x[:N]
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)]); act = (env > db(-38)).astype(float)
act = np.repeat(np.clip(np.convolve(act, np.ones(30) / 30, "same") * 1.8, 0, 1), hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2)) if act.sum() > SR else 0.08
note = lambda m: 440 * 2 ** ((m - 69) / 12)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def add(sig, st, g=1.0, pan=0.0):
    i = int(st * SR)
    if i < 0 or i >= N: return
    sig = sig[:N - i] * g; L[i:i + len(sig)] += sig * (1 - pan) ** 0.5; R[i:i + len(sig)] += sig * (1 + pan) ** 0.5
def mallet(f, d=0.6):
    n = int(d * SR); t = np.arange(n) / SR
    return ((np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * f * 3.98 * t) * np.exp(-t * 30)) * np.exp(-t * 7) * np.minimum(1, t / 0.002)).astype(np.float32)
def kick():
    n = int(0.35 * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * (50 + 90 * np.exp(-t / 0.025)) * t) * np.exp(-t / 0.12)).astype(np.float32)
def noise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)
SH = noise(int(0.06 * SR), 5000, 12000) * np.exp(-np.arange(int(0.06 * SR)) / SR / 0.015)
def pad(ms, d):
    n = int(d * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * note(m) * t) + 0.4 * np.sin(2 * np.pi * note(m) * 1.005 * t) for m in ms) * np.minimum(1, t / 0.6) * np.minimum(1, (d - t) / 0.6)).astype(np.float32)
BPM = 110; B = 60 / BPM; BAR = 4 * B
PROG = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]]   # Am F G Em
counts = [(L_["count"] - 0.1, L_["reveal"]) for L_ in Q["levels"]]
tense = lambda t: any(a <= t < b for a, b in counts)
for k in range(int(TT["END"] / B) + 1):
    t0 = k * B; bar = int(t0 / BAR); ch = PROG[bar % 4]
    if t0 > TT["outro"] + 2.5: break
    if t0 >= TT["outro"]: continue
    if k % 4 == 0: add(pad([ch[0] - 12] + ch, BAR + 0.6), t0, 0.022)
    if tense(t0):
        add(kick(), t0, 0.35); add(mallet(note(ch[0] + 12), 0.25), t0 + B / 2, 0.08)
        continue
    add(kick(), t0, 0.22 if k % 2 == 0 else 0.0)
    for j in range(2): add(SH, t0 + j * B / 2, 0.05 * (0.6 + 0.4 * j), 0.3)
    seq = [ch[0], ch[2], ch[1] + 12, ch[2]]
    add(mallet(note(seq[k % 4] + 12)), t0, 0.12, rng.uniform(-0.3, 0.3)); add(mallet(note(seq[(k + 2) % 4] + 12)), t0 + B / 2, 0.07, rng.uniform(-0.3, 0.3))
for k in range(int((TT["END"] - TT["outro"]) / 1.6) + 1): add(pad([53, 57, 60, 65], 2.2), TT["outro"] + k * 1.6, 0.02)   # outro bed
for k, m in enumerate((72, 76, 79, 84)): add(mallet(note(m), 1.2), TT["outro"] + 0.2 + k * 0.18, 0.08)
music = np.stack([L, R], 1); music *= vo_rms * db(-15) / (np.sqrt(np.mean(music[:int(TT["outro"] * SR)] ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-5)))[:, None]
sfx = np.zeros((N, 2), np.float32)
def place(sig, tm, g):
    i = int(tm * SR)
    if 0 <= i < N: s = sig[:N - i] * db(g); sfx[i:i + len(s)] += s[:, None]
def tick():
    n = int(0.08 * SR); t = np.arange(n) / SR; return (noise(n, 2000, 7000) * np.exp(-t / 0.01) + np.sin(2 * np.pi * 1800 * t) * np.exp(-t / 0.015) * 0.5).astype(np.float32)
def ding():
    n = int(1.6 * SR); t = np.arange(n) / SR; return (sum(np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, d in ((1318.5, 2.5), (1975.5, 3.5), (2637, 5))) / 2).astype(np.float32)
def whoosh(d=0.7):
    n = int(d * SR); t = np.arange(n) / SR; return (noise(n, 300, 5000) * np.sin(np.pi * t / d) ** 2).astype(np.float32)
def riser(d=2.0):
    n = int(d * SR); t = np.arange(n) / SR; return (noise(n, 500, 8000) * (t / d) ** 2.5).astype(np.float32)
def chime(base=987.8, d=3.0):
    n = int(d * SR); t = np.arange(n) / SR; return (sum(np.sin(2 * np.pi * base * r * t) * np.exp(-t / (1.4 / k)) / k for k, r in enumerate((1, 2.01, 2.76, 4.07), 1)) / 2).astype(np.float32)
for L_ in Q["levels"]:
    place(whoosh(), L_["start"] - 0.2, -26)
    for c in (L_["countW"] if len(L_["countW"]) >= 3 else [L_["count"] + i for i in range(3)]): place(tick(), c, -20)
    place(ding(), L_["reveal"], -18)
place(riser(), Q["levels"][-1]["start"] - 2.0, -30)
place(chime(), TT["chime"], -22); place(chime(1318.5), TT["chime"] + 0.12, -28)
sfx *= vo_rms / 0.1
mix = vo + music + sfx; fo = int(0.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/stems", exist_ok=True); pre = f"{P}/stems/premaster.wav"; wr(pre, mix * 0.5)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
      f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.84:level=false:latency=true")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print("VO:" , os.path.exists(VO), [l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
