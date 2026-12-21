# "Hati Yang Kembali Bersinar" mix. The supplied istighfar recording (used with the owner's permission) plays
# untouched (gain only; a short fade on its last, non-speech second) from SA. It carries its own bed and water drips,
# so the original score (soft piano + strings, no vocals, no recitation, never an azan) plays before and after it only.
# Outro: the user's own approved Zain CTA line (from the "Perbaiki Solat" VO), whole. Loudness -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; END = TT["END"]; N = int(SR * END)
rng = np.random.default_rng(5); db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, 2).astype(np.float32) / 32768
vo = np.zeros((N, 2), np.float32); mus = np.zeros((N, 2)); fx = np.zeros((N, 2))
src = load(f"{P}/assets/src.wav").copy(); n1 = int(1.0 * SR); src[-n1:] *= np.linspace(1, 0, n1)[:, None] ** 1.5
i0 = int(TT["SA"] * SR); vo[i0:i0 + len(src)] += src[:N - i0]
cta = load(f"{P}/assets/cta_src.wav"); c0 = int(TT["cta"] * SR); vo[c0:c0 + len(cta)] += cta[:N - c0] * db(4)
def put(buf, sig, at, g=0.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i] * db(g); buf[i:i + len(sig), 0] += sig * np.sqrt((1 - pan) / 2) * 1.41; buf[i:i + len(sig), 1] += sig * np.sqrt((1 + pan) / 2) * 1.41
tt = lambda d: np.arange(int(d * SR)) / SR
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def piano(m, d=3.0, vel=1.0):
    t = tt(d); f = note(m)
    y = sum(a * np.sin(2 * np.pi * f * k * t * (1 + 0.0004 * k * k)) * np.exp(-t * (1.1 + 0.9 * k)) for k, a in enumerate([1, 0.45, 0.22, 0.1, 0.05], 1))
    return y * np.minimum(1, t / 0.004) * vel
def strings(ms, d, att=1.6, rel=2.2):
    t = tt(d); y = sum(np.sin(2 * np.pi * note(m) * t + 0.4 * np.sin(2 * np.pi * 5.2 * t) * 0.02) + 0.5 * np.sin(2 * np.pi * note(m) * 1.004 * t) + 0.3 * np.sin(2 * np.pi * note(m + 12) * 0.997 * t) for m in ms)
    return y * np.minimum(1, t / att) * np.minimum(1, np.maximum(0, d - t) / rel) / len(ms)
def whoosh(d=0.9): t = tt(d); return bandnoise(len(t), 300, 5000) * np.sin(np.pi * t / d) ** 2 * 0.6
def chime(f=1046.5, d=3.0): t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.4)) * np.exp(-t / 1.1) * np.minimum(1, t / 0.003) * 0.5
def shimmer(d=2.5): t = tt(d); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t / (0.5 + 0.2 * k)) * np.minimum(1, t / (0.02 + 0.05 * k)) for k, f in enumerate([1568, 2093, 2637, 3136])) * 0.25
def beat(): t = tt(0.35); return np.sin(2 * np.pi * (60 - 20 * t) * t) * np.exp(-t / 0.08)
def plop(): t = tt(0.5); return np.sin(2 * np.pi * (180 * np.exp(-t * 9) + 70) * t) * np.exp(-t / 0.12) + 0.2 * bandnoise(len(t), 200, 1200) * np.exp(-t / 0.03)

# ---------- score: 64 BPM, one chord per bar ----------
B = 60 / 64; BAR = 4 * B
SAD = [(57, [57, 60, 64]), (53, [53, 57, 60]), (48, [48, 52, 55]), (55, [55, 59, 62])]     # Am F C G
HOPE = [(48, [48, 52, 55]), (55, [55, 59, 62]), (57, [57, 60, 64]), (53, [53, 57, 60])]    # C G Am F
MEL = [[76, 74, 72, None], [72, 71, 69, None], [67, 69, 72, 74], [74, 71, None, None]]
SA, CL, O = TT["SA"], TT["close"], TT["outro"]
def bar(t0, prog, b, g, mel=True, arp=True):
    root, ch = prog[b % 4]
    put(mus, strings(ch, BAR + 1.5), t0, g - 4)
    put(mus, piano(root - 12, 4.0, 0.9), t0, g - 1)
    if arp:
        for k, m in enumerate([ch[0], ch[1], ch[2], ch[1] + 12, ch[2], ch[1]]):
            put(mus, piano(m, 2.4, 0.55), t0 + k * BAR / 6 + (0.01 if k % 2 else 0), g - 7, pan=-0.2 if k % 2 else 0.2)
    if mel:
        for k, m in enumerate(MEL[b % 4]):
            if m: put(mus, piano(m + (0 if prog is SAD else 0), 3.0, 0.8), t0 + k * B, g - 3, pan=0.1)
# part 1: hook → role play → hadith → turn (sad, gentle; melody enters with the role play, thins under the hadith)
b = 0; t0 = 0.0
while t0 < SA - 0.5:
    sec = "hook" if t0 < TT["rp1"] else "rp" if t0 < TT["hadis"] else "had" if t0 < TT["turn"] else "turn"
    bar(t0, SAD if sec != "turn" else HOPE[3:] + HOPE[:3], b, {"hook": -16, "rp": -13, "had": -16, "turn": -15}[sec], mel=sec in ("rp", "turn"), arp=sec != "hook")
    b += 1; t0 += BAR
# a swell into the istighfar, then silence (the recording has its own bed)
put(mus, strings([57, 60, 64, 69], 3.2, 2.0, 1.2), SA - 3.2, -15)
# part 2: hope theme rises out of the recording's tail, carries the closing words and the outro
b = 0; t0 = SA + 19.2
while t0 < END:
    bar(t0, HOPE, b, -14 if t0 < O else -18, mel=t0 < O + 1, arp=True); b += 1; t0 += BAR
fade_in = np.clip((np.arange(N) / SR - (SA + 19.2)) / 2.5, 0, 1); part2 = np.arange(N) / SR >= SA + 19.2
mus[part2] *= fade_in[part2][:, None]
# music under the CTA voice
tm = np.arange(N) / SR; mus *= db(-6 * np.clip(np.minimum((tm - TT["cta"] + 0.3) / 0.4, (TT["cta"] + 5.3 - tm) / 0.4), 0, 1))[:, None]
# ---------- SFX ----------
for k in range(3): put(fx, beat(), 0.4 + k * 1.1, -16); put(fx, beat(), 0.62 + k * 1.1, -20)   # heartbeat under the hook
for a in [TT[k] for k in ("rp1", "rp2", "rp3", "rp4", "hadis", "turn")]: put(fx, whoosh(), a - 0.5, -31)
for a in TT["SIN"]: put(fx, plop(), a, -16)
put(fx, whoosh(0.5), TT["rp2"] + 0.55, -30)                                    # the shout
r = bandnoise(int(4.6 * SR), 800, 9000) * 0.5; r *= np.minimum(1, np.minimum(tt(4.6) / 0.6, (4.6 - tt(4.6)) / 0.8)); put(fx, r, TT["rp4"] - 0.3, -30)   # rain
put(fx, shimmer(3), TT["turn"] + 1.6, -30)                                     # kneeling, the light comes
put(fx, shimmer(3.5), SA + 19.4, -30); put(fx, chime(1046.5), SA + 19.5, -30)   # the heart shines
put(fx, whoosh(0.8), O - 0.5, -28)
put(fx, chime(1046.5), TT["chime"], -22); put(fx, chime(1318.5), TT["chime"] + 0.12, -27)
# ---------- master ----------
mix = vo + mus + fx
fe = int((END - 1.2) * SR); mix[fe:] *= np.linspace(1, 0, N - fe)[:, None]
mix /= max(1e-9, np.abs(mix).max()) / 0.8
tmp = OUT + ".tmp.wav"
with wave.open(tmp, "w") as o_:
    o_.setnchannels(2); o_.setsampwidth(2); o_.setframerate(SR); o_.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", OUT], check=True); os.remove(tmp)
r = subprocess.run(["ffmpeg", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
def rms(x): return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-12)
for a, c, nm in [(0, 4, "hook"), (4, 20, "roleplay"), (20, 31, "hadis"), (36, 53, "istighfar"), (55, 61, "close"), (63, 68, "cta")]:
    i, j = int(a * SR), int(c * SR); print(nm, "voice", round(rms(vo[i:j]), 1), "music", round(rms(mus[i:j]), 1), "fx", round(rms(fx[i:j]), 1))
