# Music-only score for the reel, synthesised in code: 125 BPM future-house. Filtered intro build -> drop 1 (logo slam) ->
# groove -> breakdown -> snare-roll build with shutter clicks over the photo burst -> drop 2 on the 17% -> 1% figure -> outro sting.
# Two-pass loudnorm to -14 LUFS / -1.5 dBTP (TikTok / Instagram).
import json, os, subprocess, wave, numpy as np
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = json.load(open(f"{P}/scripts/edl.json")); S = dict(E["secs"]); B = E["beat"]; NB = E["beats"]
SR = 48000; DUR = NB * B + 0.5; N = int(DUR * SR); rng = np.random.default_rng(5)
note = lambda m: 440 * 2 ** ((m - 69) / 12)
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32); BUS = {k: np.zeros((N, 2), np.float32) for k in ("drums", "music")}
def put(bus, sig, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    s = sig[:N - i]; BUS[bus][i:i + len(s), 0] += s * g * (1 - pan); BUS[bus][i:i + len(s), 1] += s * g * (1 + pan)
def lp(y, fc):
    X = np.fft.rfft(y); f = np.fft.rfftfreq(len(y), 1 / SR); X *= 1 / (1 + (f / fc) ** 4); return np.fft.irfft(X, len(y)).astype(np.float32)
def bn(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return (y / (np.abs(y).max() + 1e-9)).astype(np.float32)
def kick():
    n = int(0.3 * SR); t = np.arange(n) / SR; f = 48 + 120 * np.exp(-t / 0.03)
    return (np.tanh(1.6 * np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-t / 0.16) + 0.2 * bn(n, 2000, 8000) * np.exp(-t / 0.004)).astype(np.float32)
def clap():
    n = int(0.25 * SR); t = np.arange(n) / SR; e = np.exp(-t / 0.09) + sum(np.exp(-(t - d) ** 2 / 2e-6) for d in (0, 0.01, 0.02)) * 0.5
    return (bn(n, 800, 7000) * e / 2).astype(np.float32)
def hat(o=False):
    n = int((0.18 if o else 0.05) * SR); return (bn(n, 7000, 15000) * np.exp(-np.arange(n) / SR / (0.07 if o else 0.012))).astype(np.float32)
def saw(f, dur, det=(-0.12, 0, 0.12), cut=4000):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(2 * ((f * 2 ** (d / 12) * t + k * 0.31) % 1) - 1 for k, d in enumerate(det)) / len(det)
    return lp(y * np.minimum(1, t / 0.01) * np.minimum(1, np.maximum(0, dur - t) / 0.05), cut)
def pluck(f, dur=0.35):
    n = int(dur * SR); t = np.arange(n) / SR; y = sum(a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (6 + 4 * k)) for k, a in ((1, 1), (2, .6), (3, .3), (4, .15)))
    return (y * np.minimum(1, t / 0.002)).astype(np.float32)
def bass(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR; y = np.tanh(2 * np.sin(2 * np.pi * f * t)) + 0.4 * np.sin(4 * np.pi * f * t)
    return (y * np.minimum(1, t / 0.005) * np.minimum(1, np.maximum(0, dur - t) / 0.02)).astype(np.float32)
def riser(dur, lo=500):
    n = int(dur * SR); t = np.arange(n) / SR; sw = 2 * ((np.cumsum(lo + 3000 * (t / dur) ** 2) / SR) % 1) - 1
    return ((bn(n, 1500, 12000) * 0.7 + 0.3 * sw) * (t / dur) ** 2.5).astype(np.float32)
def impact(dur=2.0):
    n = int(dur * SR); t = np.arange(n) / SR; f = 40 + 90 * np.exp(-t / 0.05)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.5) + 0.4 * bn(n, 200, 6000) * np.exp(-t / 0.15)).astype(np.float32)
def shutter():
    n = int(0.12 * SR); t = np.arange(n) / SR
    return (bn(n, 2000, 10000) * (np.exp(-t / 0.008) + 0.7 * np.exp(-((t - 0.05) ** 2) / 2e-5))).astype(np.float32)
def whoosh(dur=0.4):
    n = int(dur * SR); t = np.arange(n) / SR; return (bn(n, 400, 8000) * np.sin(np.pi * t / dur) ** 2).astype(np.float32)
# F#m - D - A - E (vi-IV-I-V in A)
PROG = [[42, 49, 54, 57], [38, 45, 50, 54], [45, 52, 57, 61], [40, 47, 52, 56]]
HOOK = [69, 73, 76, 73, 74, 73, 69, 71]          # lead motif, one note per 8th, per bar of 4 beats
def bar_chord(bt): return PROG[int(bt // 4) % 4]
def section(bt):
    for k in ("end", "stat", "photos", "hand", "feed", "product", "bts", "hook"):
        if bt >= S[k]: return k
FULL = ("bts", "product", "feed", "stat")
for bt8 in range(NB * 2):
    bt = bt8 / 2; t = bt * B; sec = section(bt); ch = bar_chord(bt); on = bt8 % 2 == 0
    if sec in FULL or (sec == "end" and bt < S["end"] + 4):
        if on: put("drums", kick(), t, 0.9)
        else: put("drums", hat(True), t, 0.18)
        if on and int(bt) % 2 == 1: put("drums", clap(), t, 0.45)
        put("drums", hat(), t + B / 4, 0.10)
        put("music", bass(note(ch[0] - 12 + (12 if bt8 % 4 == 3 else 0)), B / 2 * 0.9), t, 0.34)
        if on: put("music", saw(note(ch[1] + 12), B * 0.45, cut=5000), t + B / 2 * 0, 0.0)
        put("music", pluck(note(HOOK[bt8 % 8] + (12 if sec == "stat" else 0))), t, 0.16, pan=0.25 if bt8 % 2 else -0.25)
        for m in ch[1:]: put("music", saw(note(m + 12), B / 2 * 0.8, cut=3500 if sec != "stat" else 6000), t, 0.07)
    elif sec == "hook":   # filtered build
        if on: put("drums", lp(kick(), 300), t, 0.6)
        for m in ch[1:]: put("music", lp(saw(note(m + 12), B / 2 * 0.8), 600 + 2600 * bt / S["bts"]), t, 0.08)
        if bt8 % 2: put("drums", hat(), t, 0.05 * bt / S["bts"])
    elif sec == "hand":   # breakdown: chords + lead, light percussion
        if bt8 % 8 == 0: [put("music", saw(note(m + 12), 4 * B, cut=2500), t, 0.08) for m in ch]
        put("music", pluck(note(HOOK[bt8 % 8])), t, 0.14, pan=0.3 if bt8 % 2 else -0.3)
        if on and int(bt) % 2 == 1: put("drums", clap(), t, 0.25)
        put("drums", hat(), t + B / 4, 0.06)
        if on: put("music", bass(note(ch[0] - 12), B * 0.9), t, 0.18)
    elif sec == "photos":  # build: snare roll gets denser, shutter on every beat
        prog = (bt - S["photos"]) / (S["stat"] - S["photos"])
        div = 2 if prog < 0.5 else 4
        for k in range(div // 2):
            put("drums", clap(), t + k * B / div, 0.15 + 0.35 * prog)
        if on: put("music", shutter(), t, 0.6); put("drums", lp(kick(), 400), t, 0.5)
        for m in ch[1:]: put("music", lp(saw(note(m + 12), B / 2 * 0.8), 800 + 5000 * prog), t, 0.08)
    elif sec == "end":     # held chord after the first bar
        if bt8 == int(S["end"] + 4) * 2: [put("music", saw(note(m + 12), DUR - t, cut=3000), t, 0.09) for m in [45, 52, 57, 61, 64]]
# transitions
put("music", riser(S["bts"] * B - 0.2), 0.2, 0.22); put("drums", impact(), S["bts"] * B, 0.9)
put("music", riser((S["stat"] - S["photos"]) * B), S["photos"] * B, 0.25); put("drums", impact(), S["stat"] * B, 1.0)
for k in ("product", "feed", "hand", "photos", "end"): put("music", whoosh(), S[k] * B - 0.2, 0.25)
for m, d in zip([69, 73, 76, 81], range(4)): put("music", pluck(note(m), 1.5), (S["end"] + 4) * B + d * 0.12, 0.25)
put("drums", impact(3.0), (S["end"] + 4) * B, 0.6)
# sidechain pump on the music bus from the kicks (full sections only)
pump = np.ones(N, np.float32); tt = np.arange(int(B * SR)) / SR; env = 1 - 0.55 * np.exp(-tt / 0.09)
for bt in range(NB):
    if section(bt) in FULL or (section(bt) == "end" and bt < S["end"] + 4):
        i = int(bt * B * SR); pump[i:i + len(env)] = np.minimum(pump[i:i + len(env)], env[:N - i])
mix = BUS["drums"] + BUS["music"] * pump[:, None]
fo = int(0.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
tmp = f"{P}/audio/mix_raw.wav"; os.makedirs(f"{P}/audio", exist_ok=True)
w = wave.open(tmp, "w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((mix / np.abs(mix).max() * 0.9 * 32767).astype(np.int16).tobytes()); w.close()
m = subprocess.run(["ffmpeg", "-hide_banner", "-i", tmp, "-af", "loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = (f"acompressor=threshold=-14dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={j['input_i']}:measured_TP={j['input_tp']}"
      f":measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", tmp, "-af", af, "-ar", str(SR), f"{P}/remotion/public/mix.wav"], check=True); os.remove(tmp)
r = subprocess.run(["ffmpeg", "-hide_banner", "-i", f"{P}/remotion/public/mix.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
s = r[r.rindex("Summary"):]; print([l.strip() for l in s.splitlines() if l.strip().startswith(("I:", "Peak:"))])
