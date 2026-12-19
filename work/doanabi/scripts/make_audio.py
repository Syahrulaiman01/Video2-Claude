# "Doa Para Nabi" — original code-synthesised background music (no vocals, no recitation) + soft SFX.
# 120 BPM, D major, I–V–vi–IV (D A Bm G), one chord per bar (2 s). A kalimba-like pluck hook, warm pad, bass,
# soft kick / snap / shaker. Sections: hook (0–4 s, pluck + pad + riser), groove (cards), breakdown (closing),
# outro (pad + chime, fade). A swipe whoosh on every block, a soft ding when each "Jawapan Allah" box appears.
import numpy as np, wave, os, subprocess, json
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TT = json.load(open(f"{P}/rm/src/timing.json"))
OUT = f"{P}/rm/public/mix.wav"; SR = 48000; END = TT["END"]; N = int(SR * END)
rng = np.random.default_rng(11); db = lambda v: 10 ** (v / 20)
L = np.zeros(N); R = np.zeros(N)
def add(sig, at, g=0.0, pan=0.0):
    i = int(at * SR)
    if i >= N or i + len(sig) <= 0: return
    if i < 0: sig = sig[-i:]; i = 0
    sig = sig[:N - i] * db(g); L[i:i + len(sig)] += sig * np.sqrt((1 - pan) / 2) * 1.41; R[i:i + len(sig)] += sig * np.sqrt((1 + pan) / 2) * 1.41
note = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(d * SR)) / SR
def pluck(m, d=0.9):
    t = tt(d); f = note(m)
    y = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 9) + 0.18 * np.sin(2 * np.pi * 4.07 * f * t) * np.exp(-t * 18)
    return y * np.exp(-t * 5.5) * np.minimum(1, t / 0.002)
def bell(m, d=2.2):
    t = tt(d); f = note(m)
    return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(2 * np.pi * 2.76 * f * t) * np.exp(-t * 3)) * np.exp(-t * 1.8) * np.minimum(1, t / 0.004)
def pad(ms, d):
    t = tt(d)
    y = sum(np.sin(2 * np.pi * note(m) * t + 0.4 * np.sin(2 * np.pi * 0.2 * t + m)) + 0.5 * np.sin(2 * np.pi * note(m) * 1.005 * t) for m in ms) / len(ms)
    return y * np.minimum(1, t / 0.5) * np.minimum(1, (d - t) / 0.5)
def bass(m, d=0.24):
    t = tt(d); f = note(m); return (np.sin(2 * np.pi * f * t) + 0.25 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 6) * np.minimum(1, t / 0.004)
def kick():
    t = tt(0.35); return np.sin(2 * np.pi * (48 + 90 * np.exp(-t * 30)) * t) * np.exp(-t * 9)
def noise(n, lo, hi):
    X = np.fft.rfft(rng.normal(0, 1, n)); f = np.fft.rfftfreq(n, 1 / SR); X[(f < lo) | (f > hi)] = 0; y = np.fft.irfft(X, n); return y / (np.abs(y).max() + 1e-9)
SNAP = noise(int(0.18 * SR), 1200, 6000) * np.exp(-tt(0.18) * 30)
SHK = noise(int(0.07 * SR), 5000, 12000) * np.exp(-tt(0.07) * 60)
def whoosh(d=0.6):
    t = tt(d); return noise(len(t), 400, 6000) * np.sin(np.pi * t / d) ** 2
def chime(f=1318.5, d=2.0):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 3)) * np.exp(-t * 1.6)

B = 0.5; BAR = 2.0
CH = [(50, [62, 66, 69]), (45, [61, 64, 69]), (47, [62, 66, 71]), (43, [62, 67, 71])]   # D A Bm G (bass, chord)
ARP = [0, 1, 2, 1, 2, 1, 0, 1]   # 8ths per bar, chord tones (+12 for the top on odd steps of the hook)
HOOK = [[74, 78, 81, 78], [73, 76, 81, 76], [74, 78, 83, 81], [74, 79, 83, 79]]   # catchy 4-note figure per bar (quarters)
c0, cE, oS = TT["card0"], TT["close"], TT["outro"]
SC = [c0 + i * TT["block"] for i in range(8)]   # role-play scene starts; their cards start at + TT["scene"]
nbars = int(np.ceil(END / BAR))
for b in range(nbars):
    t0 = b * BAR; bm, ch = CH[b % 4]
    groove = c0 <= t0 < cE; brk = cE <= t0 < oS; outro = t0 >= oS
    add(pad(ch, BAR + 0.5), t0, -22 if groove else -17)
    if outro: continue
    for k in range(8):                                   # pluck arpeggio
        m = ch[ARP[k]] + (12 if k in (2, 5) else 0)
        add(pluck(m), t0 + k * B / 2 + (0.012 if k % 2 else 0), -20 if groove else -17, pan=-0.3 if k % 2 else 0.3)
    if groove or brk:
        for k, m in enumerate(HOOK[b % 4]):              # the hook melody
            if brk and k % 2: continue
            add(bell(m), t0 + k * B, -21 if groove else -19, pan=0.1)
    if groove:
        for k in range(4):
            tb = t0 + k * B
            add(bass(bm + (12 if k == 3 else 0)), tb, -12); add(bass(bm), tb + 0.25, -17)
            struggle = any(s0 + 0.2 <= tb < s0 + 3.4 for s0 in SC)
            if k in (0, 2): add(kick(), tb, (-12 if k == 0 else -13) - (9 if struggle else 0))
            if k in (1, 3): add(SNAP, tb, -22)
    if t0 >= 2.0 and not outro:
        for k in range(8): add(SHK, t0 + k * B / 2, -30 if k % 2 else -34, pan=0.4)
ML, MR = L.copy(), R.copy()   # music layer only (everything after this line is SFX)
# riser into the first card, a downbeat hit
rt = tt(2.0); add(noise(len(rt), 800, 9000) * (rt / 2.0) ** 2, c0 - 2.0, -26)
add(kick(), c0, -8); add(chime(587.3 * 2, 2.5), c0, -24)
# SFX
DUA_AT = 3.6 - 0.165   # scene time of the du'a turn (scene u runs 0.165 s ahead)
for i, s0 in enumerate(SC):
    if i: add(whoosh(), s0 - 0.5, -28)
    add(chime(1174.7, 2.5), s0 + DUA_AT, -26); add(chime(1760, 2.0), s0 + DUA_AT + 0.1, -32)   # the du'a moment
    add(chime(1567.98, 1.4), s0 - 0.165 + 8.9 + 0.1, -30)   # "Jawapan Allah" box (overlay ANS_AT)
add(whoosh(0.7), cE - 0.5, -28)
for k, f in enumerate([1174.7, 1480, 1760]): add(chime(f, 1.6), SC[5] + DUA_AT + 0.5 + k * 0.15, -32)   # fears become flowers
add(whoosh(0.8), oS - 0.5, -28)
add(chime(1046.5, 3.0), TT["chime"], -20); add(chime(1318.5, 3.0), TT["chime"] + 0.12, -26)
# master: gentle fade at the end
fade = np.ones(N); fe = int((END - 1.2) * SR); fade[fe:] = np.linspace(1, 0, N - fe); L *= fade; R *= fade; ML *= fade; MR *= fade
def write(mix, out, af):
    tmp = out + ".tmp.wav"
    with wave.open(tmp, "w") as o:
        o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", tmp, "-af", af, "-ar", "48000", out], check=True); os.remove(tmp)
    r = subprocess.run(["ffmpeg", "-i", out, "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    print(os.path.basename(out), [l.strip() for l in r.splitlines() if l.strip().startswith(("I:", "Peak:"))][-2:])
full = np.stack([L, R], 1); k = 0.7 / max(1e-9, np.abs(full).max())
write(full * k, OUT, "loudnorm=I=-14:TP=-1.5:LRA=11")
# SFX-only version (no music): same SFX, lifted so the chimes read clearly on their own, limited to -1.5 dBTP
sfx = np.stack([L - ML, R - MR], 1); sfx *= 0.7 / max(1e-9, np.abs(sfx).max())
write(sfx, f"{P}/rm/public/sfx.wav", "loudnorm=I=-19:TP=-1.5:LRA=20")
