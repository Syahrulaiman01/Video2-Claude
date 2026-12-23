# Documentary mix: Encik Faisal's interview dialogue (audio/aroll.wav, cleaned in edit.py) + a code-synthesised cinematic score
# (felt-piano arpeggios, warm pads, low pulse; D minor tension for the challenge -> F/Bb major lift for solution & impact ->
# warm resolve) + soft transitions cued to chapter cards and data graphics. Voice-driven ducking; two-pass loudnorm -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
M = json.loads(re.search(r"M: Record<string, number> = (\{.*?\});", open(f"{P}/remotion/src/timeline.ts").read(), re.S).group(1))
Q = json.load(open(f"{P}/scripts/cues.json"))
DUR = M["end"]; N = int(SR * DUR)
rng = np.random.default_rng(7); db = lambda v: 10 ** (v / 20)
w = wave.open(f"{P}/audio/aroll.wav"); d = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
dlg = np.zeros(N, np.float32); d = d[:N]; dlg[:len(d)] = d

# voice activity (for ducking)
hop = SR // 100; mono = np.abs(dlg)
env = np.array([mono[i:i + hop].max() for i in range(0, N, hop)])
act = (env > db(-38)).astype(float); act = np.clip(np.convolve(act, np.ones(40) / 40, "same") * 2.0, 0, 1)
act = np.repeat(act, hop)[:N]; vrms = np.sqrt(np.mean(dlg[act > 0.5] ** 2))

note = lambda m: 440 * 2 ** ((m - 69) / 12)
def piano(f, dur, g=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * k * (1 + 0.0004 * k * k) * t) * np.exp(-t * (1.2 + 0.9 * k)) for k, a in ((1, 1), (2, .45), (3, .18), (4, .08)))
    y *= np.minimum(1, t / 0.006); return (y * g).astype(np.float32)
def pad(chord, dur, att=1.2, rel=1.5, bright=0.25):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * note(m) * t + 0.4 * np.sin(2 * np.pi * 0.13 * t)) + 0.6 * np.sin(2 * np.pi * note(m) * 1.004 * t)
            + bright * np.sin(2 * np.pi * note(m) * 2.002 * t) for m in chord)
    e = np.minimum(1, t / att) * np.minimum(1, np.maximum(0, dur - t) / rel); return (y * e / len(chord)).astype(np.float32)
def sub(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.02) * np.exp(-t / 0.5)).astype(np.float32)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)
def whoosh(dur=0.8, lo=200, hi=3500):
    n = int(dur * SR); t = np.arange(n) / SR; return (bandnoise(n, lo, hi) * np.sin(np.pi * t / dur) ** 3).astype(np.float32)
def riser(dur=1.6):
    n = int(dur * SR); t = np.arange(n) / SR; return (bandnoise(n, 800, 9000) * (t / dur) ** 2.5).astype(np.float32)
def boom(dur=2.5):
    n = int(dur * SR); t = np.arange(n) / SR; f = 34 + 50 * np.exp(-t / 0.08)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.7) * np.minimum(1, t / 0.005)).astype(np.float32)
def chime(base, dur=1.5):
    n = int(dur * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * base * r * t) * np.exp(-t / (0.7 / k)) / k for k, r in enumerate((1, 2, 3.01), 1)) / 2).astype(np.float32)
def add(buf, sig, start, g=1.0):
    i = int(start * SR)
    if i < 0: sig = sig[-i:]; i = 0
    if i >= len(buf): return
    sig = sig[:len(buf) - i]; buf[i:i + len(sig)] += sig * g

L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def st(sig, start, g=1.0, pan=0.0): add(L, sig, start, g * (1 - pan)); add(R, sig, start, g * (1 + pan))

BPM = 76; B = 60 / BPM
# sections: (start, end, chord progression, energy) — tension minor through the challenge, lift from the solution on
Dm = [[50, 57, 62, 65], [46, 53, 58, 62], [41, 48, 53, 57], [48, 55, 60, 64]]          # Dm Bb F C
LIFT = [[41, 48, 53, 57], [48, 55, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62]]        # F C Dm Bb
HOPE = [[46, 53, 58, 62], [41, 48, 53, 57], [48, 55, 60, 64], [50, 57, 62, 65]]        # Bb F C Dm
SEC = [(0, M["ch2"], Dm, 0.7), (M["ch2"], M["ch4"], LIFT, 0.85), (M["ch4"], M["nation"], HOPE, 1.0), (M["nation"], M["outro"] + 1.0, LIFT, 0.9)]
for s0, s1, prog, e in SEC:
    tb = s0; b = 0
    while tb < s1 - 0.05:
        ch = prog[(b // 8) % 4]
        if b % 8 == 0:
            st(pad([c + 12 for c in ch], 8 * B + 1.6), tb, 0.10 * e)
            st(sub(note(ch[0] - 12), 8 * B), tb, 0.30 * e)
        arp = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 24, ch[3] + 12, ch[2] + 12, ch[1] + 24, ch[2] + 12]
        st(piano(note(arp[b % 8]), 2.4), tb, 0.11 * e * (1.15 if b % 4 == 0 else 1), pan=(-0.25 if b % 2 else 0.25))
        if e >= 0.85 and b % 2 == 0:          # soft heartbeat pulse once the story lifts
            st(sub(note(ch[0] - 24) * 2, 0.35), tb, 0.22 * (e - 0.6))
        if e >= 1.0 and b % 4 == 2: st(bandnoise(int(0.06 * SR), 4000, 12000) * np.exp(-np.arange(int(0.06 * SR)) / SR / 0.015), tb, 0.05)
        tb += B / 2; b += 1
# opening: low drone under the hook, swell into the title
st(pad([38, 45, 50], M["title"] + 1.0, 2.0, 1.0, 0.1), 0, 0.10)
st(riser(1.8), M["title"] - 1.8, 0.10); st(boom(), M["title"], 0.55); st(chime(note(74), 2.4), M["title"] + 0.05, 0.10)
for k, m in enumerate([62, 69, 74]): st(piano(note(m + 12), 3.0), M["title"] + 0.5 + k * 0.35, 0.10)
# chapter cards: whoosh + soft hit
for k in ("ch1", "ch2", "ch3", "ch4"):
    st(whoosh(1.0), M[k] - 0.55, 0.16); st(boom(1.8), M[k] - 0.02, 0.32); st(chime(note(81), 1.6), M[k] + 0.05, 0.05)
# data graphics: gentle ticks
for k in ("feed", "mortality0", "automation0", "ph", "ammonia", "dissolved", "iot", "solar", "autofeed", "vision", "shrimp1", "nanobubble", "insitu"):
    st(chime(note(86), 0.5), Q[k] - 0.08, 0.035)
for k in ("farmhands", "pct1", "twin", "patents", "farms20", "ponds"):
    st(whoosh(0.5, 500, 6000), Q[k] - 0.4, 0.06); st(chime(note(81), 1.2), Q[k] - 0.05, 0.06)
# team photo spam: shutter snap per print, then the 90-100 farms panel tick
snap_n = int(0.09 * SR); snap = (bandnoise(snap_n, 1800, 11000) * np.exp(-np.arange(snap_n) / SR / 0.014)).astype(np.float32)
thud = (bandnoise(int(0.12 * SR), 60, 400) * np.exp(-np.arange(int(0.12 * SR)) / SR / 0.03)).astype(np.float32)
for i in range(11):
    tt = Q["farms90"] - 2.0 + 0.1 + i * 0.34
    st(snap, tt - 0.01, 0.05, 0.25 if i % 2 else -0.25); st(thud, tt, 0.07)
st(whoosh(0.5, 500, 6000), Q["farms90"] + 2.5, 0.06); st(chime(note(81), 1.2), Q["farms90"] + 2.85, 0.06)
# closing: swell on "100+ farms", resolve into the logo
st(riser(2.2), Q["farms100"] - 2.0, 0.08); st(boom(3.0), Q["farms100"] + 0.05, 0.45)
st(pad([41, 48, 53, 57, 60, 65], DUR - Q["farms100"], 0.4, 3.0, 0.3), Q["farms100"], 0.16)
for k, m in enumerate([65, 69, 72, 77]): st(piano(note(m + 12), 3.5), Q["farms100"] + 0.4 + k * 0.4, 0.12)
st(chime(note(77), 3.0), M["outro"] + 4.4, 0.10)

music = np.stack([L, R], 1)
# level: music bed ~ -20 dB under the dialogue while he speaks, up to ~ -9 dB in breathers / cards
mus_rms = np.sqrt(np.mean(music[int(M["intro"] * SR):int(M["ch4"] * SR)] ** 2)) + 1e-9
music *= vrms * db(-11) / mus_rms
music *= (1 - act * (1 - db(-9)))[:, None]
fi = int(1.2 * SR); music[:fi] *= np.linspace(0, 1, fi)[:, None]
mix = music + np.stack([dlg, dlg], 1)
fo = int(1.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
tmp = f"{P}/audio/mix_raw.wav"
ww = wave.open(tmp, "w"); ww.setnchannels(2); ww.setsampwidth(2); ww.setframerate(SR)
pk = np.abs(mix).max(); ww.writeframes((mix / max(1, pk) * 32767).astype(np.int16).tobytes()); ww.close()
# two-pass loudnorm
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af", af, "-ar", str(SR), f"{P}/remotion/public/mix.wav"], check=True)
os.remove(tmp)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{P}/remotion/public/mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print(r[r.rindex("Summary"):])
