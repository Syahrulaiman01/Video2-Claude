# LinkedIn mix: dialogue (audio/aroll.wav) + an upbeat code-synthesised score (104 BPM: plucked arps, pads, kick/clap/hats,
# drops on the section changes and the 17% -> 1% reveal) + transition hits. Voice ducking; two-pass loudnorm -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000; E = json.load(open(f"{P}/scripts/edl.json")); M = E["marks"]; SECS = E["secs"]; Q = json.load(open(f"{P}/scripts/cues.json"))
DUR = E["end"]; N = int(SR * DUR); rng = np.random.default_rng(11); db = lambda v: 10 ** (v / 20)
w = wave.open(f"{P}/audio/aroll.wav"); d = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
dlg = np.zeros(N, np.float32); d = d[:N]; dlg[:len(d)] = d
hop = SR // 100; env = np.array([np.abs(dlg[i:i + hop]).max() for i in range(0, N, hop)])
act = np.clip(np.convolve((env > db(-38)).astype(float), np.ones(30) / 30, "same") * 2.0, 0, 1); act = np.repeat(act, hop)[:N]
vrms = np.sqrt(np.mean(dlg[act > 0.5] ** 2))
note = lambda m: 440 * 2 ** ((m - 69) / 12)
def pluck(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (3 + 2.5 * k)) for k, a in ((1, 1), (2, .5), (3, .25), (4, .12)))
    return (y * np.minimum(1, t / 0.003)).astype(np.float32)
def pad(chord, dur, att=0.4, rel=0.8):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(np.sin(2 * np.pi * note(m) * t + 0.3 * np.sin(2 * np.pi * 0.2 * t)) + 0.6 * np.sin(2 * np.pi * note(m) * 1.005 * t) for m in chord)
    return (y * np.minimum(1, t / att) * np.minimum(1, np.maximum(0, dur - t) / rel) / len(chord)).astype(np.float32)
def kick(g=1):
    n = int(0.25 * SR); t = np.arange(n) / SR; f = 45 + 110 * np.exp(-t / 0.025)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.11) * g).astype(np.float32)
def bandnoise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0
    y = np.fft.irfft(X, n); return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)
def clap():
    n = int(0.16 * SR); return (bandnoise(n, 900, 6000) * np.exp(-np.arange(n) / SR / 0.05)).astype(np.float32)
def hat(open_=False):
    n = int((0.12 if open_ else 0.04) * SR); return (bandnoise(n, 6000, 14000) * np.exp(-np.arange(n) / SR / (0.05 if open_ else 0.012))).astype(np.float32)
def sub(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) * np.minimum(1, t / 0.01) * np.exp(-t / 0.35)).astype(np.float32)
def whoosh(dur=0.5, lo=300, hi=6000):
    n = int(dur * SR); t = np.arange(n) / SR; return (bandnoise(n, lo, hi) * np.sin(np.pi * t / dur) ** 3).astype(np.float32)
def riser(dur):
    n = int(dur * SR); t = np.arange(n) / SR; return (bandnoise(n, 1000, 10000) * (t / dur) ** 3).astype(np.float32)
def boom(dur=1.6):
    n = int(dur * SR); t = np.arange(n) / SR; f = 38 + 70 * np.exp(-t / 0.06)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.45)).astype(np.float32)
def chime(base, dur=1.0):
    n = int(dur * SR); t = np.arange(n) / SR
    return (sum(np.sin(2 * np.pi * base * r * t) * np.exp(-t / (0.5 / k)) / k for k, r in enumerate((1, 2, 3.01), 1)) / 2).astype(np.float32)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
def st(sig, start, g=1.0, pan=0.0):
    i = int(start * SR)
    if i < 0: sig = sig[-i:]; i = 0
    if i >= N: return
    s = sig[:N - i]; L[i:i + len(s)] += s * g * (1 - pan); R[i:i + len(s)] += s * g * (1 + pan)
B = 60 / 104
PROG = {"tension": [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 55]],     # Am F G Em
        "lift": [[41, 48, 53, 57], [43, 50, 55, 59], [45, 52, 57, 60], [48, 55, 60, 64]]}         # F G Am C
ENERGY = {"hook": (0.8, "tension"), "intro": (0.75, "tension"), "problem": (0.85, "tension"), "approach": (0.9, "lift"),
          "result": (1.1, "lift"), "system": (1.0, "lift"), "scale": (1.15, "lift")}
bounds = [(s, t) for s, t in SECS] + [("end", M["outro"] + 0.6)]
for (sec, s0), (_, s1) in zip(bounds, bounds[1:]):
    e, pk = ENERGY[sec]; prog = PROG[pk]; tb = 0.0 if sec == "hook" else s0; b = 0
    while tb < s1 - 0.02:
        ch = prog[(b // 8) % 4]
        if b % 8 == 0: st(pad([c + 12 for c in ch], 4 * B + 0.8), tb, 0.08 * e)
        arp = [ch[0] + 24, ch[1] + 24, ch[2] + 24, ch[3] + 24, ch[2] + 24, ch[1] + 24, ch[3] + 12, ch[2] + 24]
        st(pluck(note(arp[b % 8]), 0.6), tb, 0.10 * e, pan=(-0.3 if b % 2 else 0.3))
        if b % 2 == 0: st(sub(note(ch[0] - 12), B * 0.9), tb, 0.26 * e)
        if b % 2 == 0: st(kick(), tb, 0.32 * e)
        if b % 4 == 2: st(clap(), tb, 0.06 * e)
        st(hat(b % 2 == 1), tb + (B / 4 if b % 2 == 0 else 0), 0.035 * e)
        tb += B / 2; b += 1
# section changes: riser into a hit, matching the white flash in the picture
for sec, s in SECS[1:]:
    st(riser(1.2), s - 1.2, 0.06); st(boom(), s, 0.38); st(whoosh(0.5), s - 0.25, 0.10)
# hook start impact, reveals
st(boom(2.0), 0.0, 0.5); st(chime(note(81), 1.5), 0.15, 0.06)
for k in ("ph", "ammonia", "dissolved", "without", "calibrating", "maintaining", "iot", "solar", "autofeed", "vision", "shrimp1", "tough"):
    st(chime(note(88), 0.4), Q[k] - 0.08, 0.04); st(whoosh(0.25, 2000, 9000), Q[k] - 0.18, 0.04)
st(riser(1.4), Q["pct1"] - 1.4, 0.09); st(boom(2.2), Q["pct1"] - 0.02, 0.6); st(chime(note(84), 2.0), Q["pct1"], 0.08)
for k in ("fail",): st(boom(1.2), Q[k], 0.35)
for k in ("twin", "whatsapp", "patents", "farms90", "farms20", "ponds"):
    st(whoosh(0.4, 500, 7000), Q[k] - 0.3, 0.07); st(chime(note(81), 1.0), Q[k] - 0.04, 0.06)
# outro: resolve chord + logo sting
o = M["outro"]
st(pad([48, 55, 60, 64, 67], DUR - o, 0.3, 2.0), o, 0.16); st(boom(2.5), o + 1.2, 0.45)
for k, m in enumerate([72, 76, 79, 84]): st(pluck(note(m), 1.6), o + 1.25 + k * 0.09, 0.14)
music = np.stack([L, R], 1)
mus_rms = np.sqrt(np.mean(music[int(M["intro"] * SR):int(M["outro"] * SR)] ** 2)) + 1e-9
music *= vrms * db(-12) / mus_rms
music *= (1 - act * (1 - db(-7)))[:, None]
mix = music + np.stack([dlg, dlg], 1)
fo = int(1.2 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
tmp = f"{P}/audio/mix_raw.wav"
ww = wave.open(tmp, "w"); ww.setnchannels(2); ww.setsampwidth(2); ww.setframerate(SR)
ww.writeframes((mix / max(1, np.abs(mix).max()) * 32767).astype(np.int16).tobytes()); ww.close()
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af", af, "-ar", str(SR), f"{P}/remotion/public/mix.wav"], check=True); os.remove(tmp)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{P}/remotion/public/mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
s = r[r.rindex("Summary"):]; print([l.strip() for l in s.splitlines() if l.strip().startswith(("I:", "Peak:"))])
