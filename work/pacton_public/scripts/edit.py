import numpy as np
# Paper edit -> timeline. Every interview soundbite is cut on Encik Faisal's own word timings; B-roll covers jump cuts.
# Outputs: remotion/src/timeline.ts (video track + markers), audio/aroll.wav (interview dialogue track, 48 kHz),
#          scripts/vo_words.json (spoken words on the timeline, for the subtitles).
import json, os, subprocess, numpy as np, wave
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 25; SR = 48000

# ---------- paper edit ----------
# Soundbite: clip, transcript language, first word ~a, last word ~b, cuts (src ranges removed), visuals (src-time ranges -> shot).
# Shot codes: "A" on-camera wide, "AM" on-camera medium (punch-in from 4K), "AC" on-camera crop (4K clip with crew at the edge),
#             "<folder>/<clip>@<srcIn>[x<rate>]" B-roll.  Gaps: music breathers with B-roll.
EDL = [
 dict(gap=3.2, mark="open", vis=[(0, 3.2, "drone/095932@13.6x0.8")]),
 dict(key="hook", clip="103402", lang="en", a=5.68, b=15.98, vis=[(None, 9.35, "drone/095932@16.16x0.8"), (9.35, 12.2, "AM"), (12.2, None, "drone/102946@0.5x0.8")]),
 dict(gap=4.6, mark="title", vis=[(0, 4.6, "drone/100630@2.9x0.8^0.12")]),
 dict(key="intro", clip="102952", lang="en", a=2.42, b=15.02, vis=[(None, 9.9, "AT"), (9.9, 12.9, "broll/100547@0.3x0.6"), (12.9, None, "AT")]),
 dict(gap=2.6, mark="ch1", vis=[(0, 2.6, "broll/104813@0.2x0.5")]),
 dict(key="prob_ms", clip="103117", lang="ms", a=0.0, b=10.22, tight=True, vis=[(None, 5.9, "A"), (5.9, None, "broll/104445@0x0.6")]),
 dict(key="prob_en", clip="103117", lang="en", a=10.64, b=20.14, vis=[(None, 12.4, "AM"), (12.4, 16.1, "broll/feed_pellets@0.3x0.8"), (16.1, 18.4, "broll/104813@3.0x0.5"), (18.4, None, "broll/farmer_trolley@4.4x0.7")]),
 dict(key="water", clip="103402", lang="en", a=17.16, a_src=17.10, b=57.56, cuts=[(39.80, 40.30), (43.30, 43.78), (44.42, 44.72), (46.44, 46.90)],
      vis=[(None, 23.6, "broll/paddlewheel_on@0x1.0"), (23.6, 25.5, "drone/102946@2.5x0.7"), (25.5, 28.6, "A"), (28.6, 33.2, "broll/100616@0x0.6"),
           (33.2, 36.8, "broll/100603@0x0.6"), (36.8, 42.95, "broll/sensor_adjust@0x1.0"), (42.95, 47.8, "broll/101811@4.8x0.6"), (47.8, 50.5, "AM"),
           (50.5, 55.6, "broll/literate_scene@0.6x1.0"), (55.6, None, "A")]),
 dict(gap=2.6, mark="ch2", vis=[(0, 2.6, "broll/105128@0x0.6")]),
 dict(key="sol", clip="103502", lang="en", a=0.0, b=15.92,
      vis=[(None, 4.6, "A"), (4.6, 8.6, "broll/100724@1.5x0.6"), (8.6, 12.0, "broll/100616@3.0x0.6"), (12.0, None, "broll/110317@4.5x0.6")]),
 dict(key="born", clip="103151", lang="en", a=0.0, b=15.26, vis=[(None, 4.2, "AM"), (4.2, 8.3, "broll/drone_product_pullback@0.3x0.8"), (8.3, 10.3, "drone/103052@0x0.6"), (10.3, None, "broll/tablet_dashboard@9.5x0.55")]),
 dict(gap=2.6, mark="ch3", vis=[(0, 2.6, "broll/tech_wiring@1.5x0.8")]),
 dict(key="tech", clip="103626", lang="en", a=0.44, a_src=1.62, b=13.6, vis=[(None, 1.95, "A"), (1.95, 4.3, "broll/solar_panel@0.4x0.8"), (4.3, 6.55, "broll/100724@0x0.6"), (6.55, 10.3, "A"), (10.3, None, "broll/105340@0x0.6")]),
 dict(key="twin", clip="103720", lang="en", a=16.82, b=30.6, vis=[(None, 20.8, "A"), (20.8, 24.0, "broll/105116@0x0.6"), (24.0, 27.7, "broll/105340@4.0x0.6"), (27.7, None, "A")]),
 dict(key="wa", clip="103803", lang="en", a=0.70, a_src=1.16, b=3.78, vis=[(None, 1.9, "A"), (1.9, None, "broll/whatsapp_bot@2.9x0.7")]),
 dict(key="nano", clip="104024", lang="en", a=5.10, b=16.56, vis=[(None, 9.3, "broll/100155@0.6x0.8"), (9.3, 13.6, "broll/100155@3.8x0.8"), (13.6, None, "broll/100616@5.0x0.5")]),
 dict(gap=2.6, mark="ch4", vis=[(0, 2.6, "drone/100544@12x0.8")]),
 dict(key="impact", clip="103803", lang="en", a=7.60, b=37.32, cuts=[(17.30, 19.54)],
      vis=[(None, 8.6, "A"), (8.6, 12.3, "broll/cv_product@5.9x0.6"), (12.3, 17.2, "broll/shrimp_tray@6.5x1.0"), (18.96, 22.0, "A"),
           (22.0, 26.4, "drone/100544@14x0.8"), (26.4, 33.3, "drone/095408@7x0.8^0.8"), (33.3, None, "drone/100544@23.5x0.8^0.2")]),
 dict(key="nation", clip="104024", lang="en", a=22.22, b=25.68, vis=[(None, None, "drone/100544@18.9x0.8")]),
 dict(gap=10.5, mark="outro", vis=[(0, 4.0, "drone/100630@3.6x0.6^0.12")]),
]
# On-camera framing. Proxies are 1920x1080; crop windows (fractions of the 4K frame) are rendered from the 4K originals.
CROPS = {  # clip: {code: (x0, y0, w)}
 "102952": {"AC": (0.32, 0.28, 0.40), "AT": (0.0, 0.0, 0.62)}, "103035": {"AC": (0.30, 0.24, 0.50)}, "103338": {"AM": (0.10, 0.15, 0.60)},
 "103117": {"AM": (0.10, 0.18, 0.60)}, "103402": {"AM": (0.08, 0.15, 0.60)}, "103502": {"AM": (0.05, 0.15, 0.60)}, "103151": {"AM": (0.10, 0.15, 0.60)},
}
ZOOM = {"104024": (1.4, 0.47, 0.42)}   # 1080p clip: gentle punch-in (scale, centre x, centre y) done in the composition

import re as _re

_ENV = {}
def energy(clip):
    """10 ms RMS envelope (dB) of the interview audio, for placing cuts in real gaps."""
    if clip not in _ENV:
        import numpy as _np
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/raw/interview/video_20261223_{clip}.mp4", "-vn", "-ac", "1", "-ar", "16000",
                              "-af", "highpass=f=80", "-f", "f32le", "-"], capture_output=True).stdout
        x = _np.frombuffer(raw, _np.float32)
        _ENV[clip] = 20 * _np.log10(_np.sqrt(_np.convolve(x ** 2, _np.ones(160) / 160, "same")[::160] + 1e-12))
    return _ENV[clip]
def gap_point(clip, lo, hi):
    """Quietest 10 ms point between lo and hi (s): the natural pause between two words."""
    e = energy(clip); i0, i1 = max(0, int(lo * 100)), max(int(lo * 100) + 1, int(hi * 100))
    seg = e[i0:i1]; return (i0 + int(seg.argmin())) / 100, float(seg.min())
def onset_after(clip, t, thr):
    e = energy(clip); i = int(t * 100)
    while i < len(e) - 1 and e[i] < thr: i += 1
    return i / 100

def speech_end(clip, w0, limit):
    """Whisper word ends run early; end the soundbite where the audio actually goes quiet after the last word."""
    out = subprocess.run(["ffmpeg", "-v", "info", "-ss", f"{w0:.3f}", "-t", f"{max(0.3, limit - w0 + 0.6):.3f}", "-i", f"{P}/raw/interview/video_20261223_{clip}.mp4",
                          "-vn", "-af", "highpass=f=80,silencedetect=n=-32dB:d=0.12", "-f", "null", "-"], capture_output=True, text=True).stderr
    st = [w0 + float(x) for x in _re.findall(r"silence_start: ([\d.]+)", out) if float(x) > 0.15]
    return (st[0] + 0.12) if st else 0.0

def words(clip, lang):
    d = json.load(open(f"{P}/transcripts/video_20261223_{clip}.both.json"))[lang]
    return [w for s in d for w in s["w"]]
def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{P}/proxy/{path}"]).decode())

tl = 0.0; aroll, broll, marks, vo_words, audio_pieces = [], [], {}, [], []
for e in EDL:
    if "gap" in e:
        marks[e["mark"]] = round(tl, 3)
        for v0, v1, s in e["vis"]: broll.append((tl + v0, tl + v1, s))
        tl += e["gap"]; continue
    W = words(e["clip"], e["lang"])
    i0 = min(range(len(W)), key=lambda i: abs(W[i][0] - e["a"])); i1 = min(range(len(W)), key=lambda i: abs(W[i][0] - e["b"]))
    a = max(0, W[i0][0] - 0.10); b = W[i1][1] + 0.22
    if i1 + 1 < len(W): b = min(b, W[i1 + 1][0] - 0.03)
    if not e.get("tight"): b = max(b, speech_end(e["clip"], W[i1][0], W[i1 + 1][0] if i1 + 1 < len(W) else W[i1][1] + 1.5))
    if i0 > 0:
        # start in the real pause before the first word (whisper glues word ends to the next start)
        g, gdb = gap_point(e["clip"], max(W[i0 - 1][0] + 0.12, W[i0][0] - 0.45), W[i0][0] + 0.04)
        fl = float(np.percentile(energy(e["clip"]), 10))
        if gdb < fl + 12: a = max(g, onset_after(e["clip"], g, fl + 12) - 0.08)
        else:  # no true silence (words run together): start as soon as the previous word has died away
            en_ = energy(e["clip"]); lo_ = int(max(W[i0 - 1][0] + 0.12, W[i0][0] - 0.45) * 100)
            a = next((k / 100 for k in range(lo_, int(g * 100) + 1) if en_[k] < gdb + 6), g)
    if "a_src" in e: a = e["a_src"]
    if i1 + 1 < len(W):
        # never run into the next word's onset
        g, gdb = gap_point(e["clip"], max(W[i1][0] + 0.12, W[i1 + 1][0] - 0.45), W[i1 + 1][0] + 0.04)
        if gdb < float(np.percentile(energy(e["clip"]), 10)) + 12: b = min(b, g)
    # let the last word decay fully: never stop while the voice is still audible (only if it dies within 0.15 s)
    _en = energy(e["clip"]); _fl = float(np.percentile(_en, 10)); _k = int(round(b * 100)); _k0 = _k
    while _k < len(_en) - 1 and _k - _k0 < 15 and _en[_k] > _fl + 10: _k += 1
    if _en[_k] <= _fl + 10: b = _k / 100
    # source ranges kept
    keep, cur = [], a
    for c0, c1 in sorted(e.get("cuts", [])):
        keep.append((cur, c0)); cur = c1
    keep.append((cur, b))
    start_tl = tl
    def src2tl(s):
        acc = start_tl
        for k0, k1 in keep:
            if s <= k1: return acc + max(0, s - k0)
            acc += k1 - k0
        return acc
    marks[e["key"]] = round(tl, 3)
    for k0, k1 in keep:
        aroll.append(dict(t0=round(tl, 3), t1=round(tl + k1 - k0, 3), clip=e["clip"], srcIn=round(k0, 3)))
        audio_pieces.append((e["clip"], k0, k1, tl)); tl += k1 - k0
    for w in W[i0:i1 + 1]:
        if any(c0 <= w[0] < c1 for c0, c1 in e.get("cuts", [])): continue
        vo_words.append([round(src2tl(w[0]), 3), round(src2tl(w[1]), 3), w[2], e["key"], e["lang"]])
    for v0, v1, s in e["vis"]:
        t0 = start_tl if v0 is None else src2tl(v0); t1 = tl if v1 is None else src2tl(v1)
        broll.append((t0, t1, s if "/" in s else f"@{e['clip']}:{s}"))
    marks[e["key"] + "_end"] = round(tl, 3)
marks["end"] = round(tl, 3)

# resolve shots: B-roll entries and on-camera framing codes
shots = []
for t0, t1, s in sorted(broll):
    if s.startswith("@"):
        clip, code = s[1:].split(":")
        shots.append(dict(t0=round(t0, 3), t1=round(t1, 3), kind="oncam", clip=clip, code=code)); continue
    path, rest = s.split("@"); y = None
    if "^" in rest: rest, y = rest.split("^"); y = float(y)      # vertical band position for portrait drone clips (0 top .. 1 bottom)
    src, rate = (rest.split("x") + ["1"])[:2]; src, rate = float(src), float(rate)
    d = dur(path + ".mp4"); need = (t1 - t0) * rate
    if src + need > d - 0.05:
        nsrc = max(0, d - 0.05 - need)
        if nsrc + need > d - 0.05: rate = (d - 0.1) / (t1 - t0); nsrc = 0
        print(f"  adjust {path}: src {src}->{nsrc:.2f} rate {rate:.2f}"); src = nsrc
    shots.append(dict(t0=round(t0, 3), t1=round(t1, 3), kind="broll", src=path + ".mp4", srcIn=round(src, 3), rate=round(rate, 3), **({"y": y} if y is not None else {})))
END = tl + 0.0
json.dump(vo_words, open(f"{P}/scripts/vo_words.json", "w"), ensure_ascii=False)
open(f"{P}/remotion/src/timeline.ts", "w").write(
    "// Generated by scripts/edit.py — do not edit by hand.\n"
    f"export const FPS = {FPS};\nexport const END = {END:.3f};\n"
    f"export const M: Record<string, number> = {json.dumps(marks, indent=1)};\n"
    "export type ARoll = { t0: number; t1: number; clip: string; srcIn: number };\n"
    f"export const AROLL: ARoll[] = {json.dumps(aroll, indent=1)};\n"
    "export type Shot = { t0: number; t1: number; kind: 'oncam' | 'broll'; clip?: string; code?: string; src?: string; srcIn?: number; rate?: number };\n"
    f"export const SHOTS: Shot[] = {json.dumps(shots, indent=1)};\n"
    f"export const CROPS: Record<string, Record<string, number[]>> = {json.dumps({k: {c: list(v) for c, v in d.items()} for k, d in CROPS.items()})};\n"
    f"export const ZOOM: Record<string, number[]> = {json.dumps({k: list(v) for k, v in ZOOM.items()})};\n")

# ---------- dialogue track: interview audio pieces with 15 ms crossfades at each cut, cleaned ----------
N = int((END + 0.5) * SR); out = np.zeros(N, np.float32)
cache = {}
for clip, k0, k1, t in audio_pieces:
    if clip not in cache:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/raw/interview/video_20261223_{clip}.mp4", "-vn", "-ac", "1", "-ar", str(SR),
                              "-af", "highpass=f=80,lowpass=f=14000,afftdn=nr=10:nf=-45,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=120:makeup=2",
                              "-f", "f32le", "-"], capture_output=True).stdout
        cache[clip] = np.frombuffer(raw, np.float32)
    x = cache[clip][int(k0 * SR):int(k1 * SR)].copy(); f = int(0.015 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    i = int(t * SR); out[i:i + len(x)] += x[:N - i]
os.makedirs(f"{P}/audio", exist_ok=True)
w = wave.open(f"{P}/audio/aroll.wav", "w"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print(f"timeline {END:.2f}s  ({int(END // 60)}:{END % 60:04.1f}), {len(aroll)} A-roll pieces, {len(shots)} shots")
for k, v in marks.items(): print(f"  {k:10s} {v:7.2f}")
