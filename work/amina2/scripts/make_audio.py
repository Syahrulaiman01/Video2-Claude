# AMINA video #2 (Seisi Keluarga) mix: original VO (gain only) + code-synthesised cheerful music bed (no outside samples)
# + soft synthesised SFX, voice-driven ducking, two-pass loudnorm to -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = f"{P}/hf/assets"; OUT = f"{P}/rm/public/mix.wav"; SR = 48000; DUR = 52.5; N = int(SR * DUR)
rng = np.random.default_rng(11)
db = lambda v: 10 ** (v / 20)
def load(p):
    w = wave.open(p); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).astype(np.float32) / 32768
    assert w.getframerate() == SR; return x if x.shape[1] == 2 else np.repeat(x, 2, 1)
vo = np.zeros((N, 2), np.float32); v = load(f"{A}/vo_src.wav")[:N]; vo[:len(v)] = v

# ---------- voice activity (for ducking and level matching) ----------
mono = np.abs(vo.mean(1)); hop = SR // 100
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)])
act = (env > db(-38)).astype(float)
act = np.clip(np.convolve(act, np.ones(25) / 25, "same") * 1.8, 0, 1)
act = np.repeat(act, hop)[:N]
vo_rms = np.sqrt(np.mean(vo[act > 0.5] ** 2))

# ---------- music: 112 BPM, F major, I-V-vi-IV ----------
BPM = 92; B = 60 / BPM; t = np.arange(N) / SR
def note(m): return 440 * 2 ** ((m - 69) / 12)
CH = [[53, 57, 60], [48, 52, 55], [50, 53, 57], [46, 50, 53]]  # F C Dm Bb
music = np.zeros(N, np.float32)
def add(sig, start, g=1.0):
    i = int(start * SR)
    if i >= N or i < 0: return
    sig = sig[:N - i]; music[i:i + len(sig)] += sig * g
def tone(f, d, dec, harm=(1, .35, .12), att=0.005):
    n = int(d * SR); tt = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * (k + 1) * tt) for k, a in enumerate(harm))
    e = np.minimum(1, tt / att) * np.exp(-tt / dec); return (y * e).astype(np.float32)
def energy(time):  # arrangement: light intro, full from the logo, softer under the timer, lift at the end card
    if time < 14.3: return 0.5
    if 39.6 < time < 45.4: return 0.6
    return 0.85
nbeats = int(DUR / B) + 1
for b in range(nbeats):
    tb = b * B; bar = b // 4; ch = CH[bar % 4]; e = energy(tb)
    if tb > 51.4: break
    # pluck arpeggio on eighths
    for h in range(2):
        m = ch[(b * 2 + h) % 3] + 12 + (12 if (b * 2 + h) % 6 == 5 else 0)
        add(tone(note(m), 0.5, 0.18, (1, .25, .08)), tb + h * B / 2, 0.16 * e)
    # bass on beats 1 and 3
    if b % 2 == 0: add(tone(note(ch[0] - 12), B * 1.8, 0.45, (1, .2)), tb, 0.32 * e)
    # soft kick on 1 and 3 (not in the intro), light clap on 2 and 4
    if False:
        n = int(0.16 * SR); tt = np.arange(n) / SR; f = 50 + 70 * np.exp(-tt / 0.03)
        add((np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.07)).astype(np.float32), tb, 0.38 * e)
    if False:
        n = int(0.12 * SR); y = rng.normal(0, 1, n); y = np.diff(np.concatenate([[0], y])) * np.exp(-np.arange(n) / SR / 0.04)
        add(y.astype(np.float32), tb, 0.05 * e)
    # shaker sixteenths
    for q in range(0):
        n = int(0.05 * SR); y = np.diff(np.concatenate([[0], rng.normal(0, 1, n)])) * np.exp(-np.arange(n) / SR / 0.012)
        add(y.astype(np.float32), tb + q * B / 4, (0.025 if q % 2 else 0.04) * e)
    # warm pad, one per bar
    if b % 4 == 0:
        d = 4 * B + 0.4; n = int(d * SR); tt = np.arange(n) / SR
        pad = sum(np.sin(2 * np.pi * note(m) * tt + 0.3 * np.sin(2 * np.pi * 0.25 * tt)) + 0.3 * np.sin(2 * np.pi * note(m) * 2.003 * tt) for m in ch)
        envp = np.minimum(1, tt / 0.6) * np.minimum(1, (d - tt) / 0.5)
        add((pad * envp).astype(np.float32), tb, 0.09 * e)
# final resolve chord on the logo shine
for m in (53, 57, 60, 65):
    add(tone(note(m), 1.4, 0.7, (1, .3, .1), 0.01), 50.4, 0.12)
fo = int(1.0 * SR); music[:int(0.3 * SR)] *= np.linspace(0.3, 1, int(0.3 * SR))
music = np.stack([music, music], 1)
music *= vo_rms * db(-11) / (np.sqrt(np.mean(music ** 2)) + 1e-9)
music *= (1 - act * (1 - db(-4.5)))[:, None]

# ---------- SFX ----------
sfx = np.zeros((N, 2), np.float32)
def place(sig, tm, g, pan=0.0):
    i = int(tm * SR)
    if i >= N: return
    sig = sig[:N - i] * db(g); sfx[i:i + len(sig), 0] += sig * (1 - pan); sfx[i:i + len(sig), 1] += sig * (1 + pan)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
def whoosh(d=0.35):
    n = int(d * SR); tt = np.arange(n) / SR; y = bandnoise(n, 400, 5000); e = np.sin(np.pi * tt / d) ** 3; return (y * e).astype(np.float32)
def pop():
    n = int(0.09 * SR); tt = np.arange(n) / SR; f = rng.uniform(520, 680)
    y = np.sin(2 * np.pi * (f * tt + 2400 * tt * tt)) * np.exp(-tt / 0.025); return y.astype(np.float32)
def tick():
    n = int(0.04 * SR); tt = np.arange(n) / SR; return (np.sin(2 * np.pi * 2200 * tt) * np.exp(-tt / 0.008)).astype(np.float32)
def chime(base=1046.5):
    n = int(1.2 * SR); tt = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * base * r * tt) * np.exp(-tt / (0.5 / k)) / k for k, r in enumerate((1, 1.5, 2, 3), 1)); return (y / 2).astype(np.float32)
def sparkle():
    out = np.zeros(int(0.7 * SR), np.float32)
    for k in range(6):
        c = chime(1568 * 2 ** (rng.integers(0, 8) / 12))[: int(0.4 * SR)] * 0.5; i = int(k * 0.05 * SR); out[i:i + len(c)] += c[: len(out) - i]
    return out
def thump():
    n = int(0.25 * SR); tt = np.arange(n) / SR; f = 45 + 90 * np.exp(-tt / 0.04)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.1)).astype(np.float32)
EV = {
    "pop": [0.0, 0.5, 1.6, 2.1, 2.4, 1.0, 1.5, 2.2, 6.3, 7.96, 10.34, 10.6, 10.85, 16.98, 21.0, 21.25, 21.37, 21.49, 22.05, 23.45, 24.28, 24.9, 33.02, 33.78, 35.26, 36.44, 38.04, 42.7, 48.9, 49.2, 49.35],
    "whoosh": [5.88, 8.96, 15.85, 19.4, 20.9, 21.96, 23.26, 26.2, 29.8, 33.0, 39.66, 45.42],
    "thump": [4.32, 26.85],
    "tick": [30.1 + k * 0.42 for k in range(6)] + [40.0 + k * 0.5 for k in range(5)],
    "chime": [15.5, 42.34, 50.4],
    "sparkle": [14.3, 27.7, 32.2, 46.2],
}
for tm in EV["pop"]: place(pop(), tm, -26, rng.uniform(-0.3, 0.3))
for tm in EV["whoosh"]: place(whoosh(), tm - 0.08, -30, rng.uniform(-0.2, 0.2))
for tm in EV["thump"]: place(thump(), tm, -22)
for tm in EV["tick"]: place(tick(), tm, -32, 0.1)
for tm in EV["chime"]: place(chime(), tm, -30)
for tm in EV["sparkle"]: place(sparkle(), tm, -33, 0.15)
sfx *= vo_rms / 0.1 * (1 - act * (1 - db(-3)))[:, None]

mix = vo + music + sfx
fo = int(0.3 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
def wr(p, x):
    w = wave.open(p, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(x, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
os.makedirs(f"{P}/stems", exist_ok=True)
pre = f"{P}/stems/premaster.wav"; wr(pre, mix * 0.5)
wr(f"{P}/stems/music.wav", music); wr(f"{P}/stems/sfx.wav", sfx); wr(f"{P}/stems/voice.wav", vo)
# two-pass loudnorm
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", pre, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
m = json.loads(r[r.rindex("{"):r.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
      f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,alimiter=limit=0.84:level=false:latency=true")
subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", pre, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", OUT], check=True)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", OUT, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print([l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
mus = np.sqrt(np.mean(music[act > 0.5] ** 2)); print("music under voice while speaking: %.1f dB" % (20 * np.log10(mus / vo_rms)))
