# Trailer mix: dialogue + a code-synthesised trailer score at 120 BPM: act 1 ticking pulse, braams on the title cards,
# riser into a full drum/bass drop, silence before the last line, braam on the end card. Voice ducking; loudnorm -14 LUFS / -1.5 dBTP.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000; E = json.load(open(f"{P}/scripts/edl.json")); M = E["marks"]; CARDS = E["cards"]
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
B = 0.5
def braam(dur=3.0, root=38):
    n = int(dur * SR); t = np.arange(n) / SR; env = np.minimum(1, t / 0.02) * np.exp(-t / 1.1)
    y = sum(np.sign(np.sin(2 * np.pi * note(m) * t * (1 + 0.002 * k))) * 0.5 + np.sin(2 * np.pi * note(m) * t) for k, m in enumerate((root, root + 12, root + 19, root + 24)))
    X = np.fft.rfft(y); f = np.fft.rfftfreq(n, 1 / SR); X *= 1 / (1 + (f / 900) ** 2)
    return (np.fft.irfft(X, n) * env / 4).astype(np.float32)
def tom(f0=90, g=1):
    n = int(0.5 * SR); t = np.arange(n) / SR; f = f0 + 80 * np.exp(-t / 0.03)
    return ((np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.18) + 0.3 * bandnoise(n, 100, 2000) * np.exp(-t / 0.03)) * g).astype(np.float32)
def saw_bass(f, dur):
    n = int(dur * SR); t = np.arange(n) / SR; y = 2 * ((f * t) % 1) - 1
    X = np.fft.rfft(y); fr = np.fft.rfftfreq(n, 1 / SR); X *= 1 / (1 + (fr / 500) ** 4)
    return (np.fft.irfft(X, n) * np.minimum(1, t / 0.005) * np.exp(-t / 0.18)).astype(np.float32)
def tick():
    n = int(0.03 * SR); return (bandnoise(n, 3000, 9000) * np.exp(-np.arange(n) / SR / 0.006)).astype(np.float32)
PROG = [[38, 45, 50, 53], [34, 41, 46, 50], [41, 48, 53, 57], [36, 43, 48, 52]]   # Dm Bb F C
drop, c4, c5, endc = M["drop"], M["card4"], M["card5"], M["end_card"]
# opening: low drone + boom
st(boom(3.0), 0.15, 0.6); st(pad([26, 38, 45], 2.6, 1.0, 1.0), 0.0, 0.25)
# act 1: tick pulse on 8ths, pad, sub on bars; builds a little each card
tb = 2.5; b = 0
while tb < drop - 0.01:
    ch = PROG[(b // 8) % 4]; lvl = 0.6 + 0.4 * (tb / drop)
    if b % 8 == 0: st(pad([c + 12 for c in ch], 4.3, 0.5, 0.8), tb, 0.09 * lvl)
    if tb < c4 + 0.5 or tb >= M["l2"]:
        st(tick(), tb, 0.05 * lvl, pan=0.4 if b % 2 else -0.4)
        if b % 2 == 0: st(sub(note(ch[0] - 12), 0.45), tb, 0.22 * lvl)
        if b % 8 in (0, 3, 6): st(pluck(note(ch[(b // 2) % 4] + 24), 0.8), tb, 0.06 * lvl)
    if tb >= c4 and b % 2 == 0: st(tom(70, 0.35 + 0.4 * (tb - c4) / (drop - c4)), tb)
    tb += B / 2 if tb < c4 else B / 2; b += 1
for c in CARDS:
    if c["text"] in ("ONE DAY.", "ONE FARM.", "ONE STORY."): st(braam(3.2, 38), c["t0"], 0.35); st(boom(2.0), c["t0"], 0.4)
# build into the drop: snare roll + riser
for k in range(int((drop - c4) / 0.125)):
    tt = c4 + k * 0.125; st(clap(), tt, 0.015 + 0.06 * k / ((drop - c4) / 0.125))
st(riser(drop - c4), c4, 0.14)
# act 2: drums + bass + arps
tb = drop; b = 0
while tb < c5 - 0.01:
    ch = PROG[(b // 16) % 4]
    if b % 4 == 0: st(kick(), tb, 0.45)
    if b % 8 == 4: st(clap(), tb, 0.16); st(tom(110, 0.2), tb)
    if b % 16 in (14, 15): st(tom(80, 0.35), tb)
    st(hat(b % 4 == 2), tb, 0.04)
    st(saw_bass(note(ch[0] - 12 + (12 if b % 4 == 3 else 0)), 0.2), tb, 0.13)
    if b % 2 == 0: st(pluck(note([ch[0] + 24, ch[2] + 24, ch[1] + 24, ch[3] + 24][(b // 2) % 4]), 0.5), tb, 0.07, pan=0.3 if b % 4 else -0.3)
    if b % 16 == 0: st(pad([c + 12 for c in ch], 8 * B * 0.5 + 0.5, 0.2, 0.5), tb, 0.08)
    tb += B / 4 * 2; b += 1
st(braam(3.5, 38), drop, 0.5); st(boom(2.5), drop, 0.7)
st(braam(2.5, 41), M["l3_end"], 0.25); st(boom(1.5), M["pct"] - 0.05, 0.35)
# reverse suck into silence, the last line, braam + end card
st(riser(0.9)[::-1].copy(), c5 - 0.05, 0.08); st(sub(note(26), 2.0), M["l5"], 0.12)
st(braam(5.0, 38), endc, 0.6); st(boom(3.5), endc, 0.8); st(pad([38, 45, 50, 53, 57], M["end"] - endc, 0.4, 2.5), endc, 0.18)
for k, m in enumerate([62, 65, 69, 74]): st(pluck(note(m), 2.0), endc + 1.0 + k * 0.12, 0.12)
music = np.stack([L, R], 1)
mus_rms = np.sqrt(np.mean(music[int(M["drop"] * SR):int(M["card5"] * SR)] ** 2)) + 1e-9
music *= vrms * db(-1) / mus_rms
music *= (1 - act * (1 - db(-11)))[:, None]
mix = music + np.stack([dlg, dlg], 1)
fo = int(0.6 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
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
