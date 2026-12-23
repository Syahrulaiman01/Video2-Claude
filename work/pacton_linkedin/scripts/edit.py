# LinkedIn cut (4:5, ~2 min): information only, complete sentences, no grant/agency mentions.
# Outputs remotion/src/timeline.ts, audio/aroll.wav (cleaned dialogue), scripts/vo_words.json.
import json, os, subprocess, numpy as np, wave
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FPS = 25; SR = 48000
# Visual codes: "A" on-camera (4:5 crop per clip, see CROPS), "<folder>/<clip>@<srcIn>[x<rate>][^<band y>]" B-roll.
EDL = [
 dict(key="hook", clip="103402", a=9.46, b=15.42, cuts=[(12.48, 13.22)], sec="hook",
      vis=[(None, 12.48, "drone/102946@0.3x0.7"), (12.48, None, "A")]),
 dict(key="intro", clip="102952", a=5.76, b=15.02, sec="intro",
      vis=[(None, 9.9, "A"), (9.9, 12.9, "broll/100547@0.3x0.6"), (12.9, None, "A")]),
 dict(key="ph", clip="103402", a=28.76, b=36.52, cuts=[(29.62, 29.92)], sec="problem",
      vis=[(None, 32.1, "broll/100616@0x0.6"), (32.1, None, "broll/110317@0x0.6")]),
 dict(key="fail", clip="103402", a=36.84, b=57.56, cuts=[(39.78, 40.36), (44.18, 44.78), (46.16, 47.0), (52.84, 53.48)], sec="problem",
      vis=[(None, 42.9, "drone/095722@0x0.7^0.5"), (42.9, 47.8, "broll/101811@0x0.6"), (47.8, 50.5, "A"),
           (50.5, 55.6, "broll/104445@0x0.6"), (55.6, None, "A")]),
 dict(key="sol", clip="103502", a=0.0, b=15.92, sec="approach",
      vis=[(None, 4.6, "A"), (4.6, 8.7, "broll/104550@0x0.6"), (8.7, 12.0, "broll/100603@0x0.6"), (12.0, None, "drone/095734@0x0.7^0.5")]),
 dict(key="born", clip="103151", a=0.0, b=15.26, sec="result",
      vis=[(None, 4.2, "A"), (4.2, 8.3, "drone/100220@0x0.8"), (8.3, None, "drone/103052@0x0.6")]),
 dict(key="tech", clip="103626", a=0.0, b=5.94, sec="system",
      vis=[(None, 1.95, "A"), (1.95, 4.3, "drone/095722@2.5x0.7^0.5"), (4.3, None, "drone/095606@2.0x0.7")]),
 dict(key="twin", clip="103720", a=18.20, b=27.54, sec="system",
      vis=[(None, 20.8, "A"), (20.8, 24.0, "broll/105340@0x0.6"), (24.0, None, "broll/105116@0x0.6")]),
 dict(key="wa", clip="103803", a=0.70, b=3.78, sec="system",
      vis=[(None, 2.5, "A"), (2.5, None, "broll/105518@1.0x0.6")]),
 dict(key="patents", clip="103803", a=7.60, b=16.86, cuts=[(13.10, 14.50)], sec="scale",
      vis=[(None, None, "A")]),
 dict(key="scale", clip="103803", a=19.00, b=37.32, sec="scale",
      vis=[(None, 22.3, "drone/100544@12x0.8^0.45"), (22.3, 26.3, "drone/101000@0x0.7"), (26.3, 30.0, "A"),
           (30.0, 34.0, "drone/100544@23.5x0.8^0.0"), (34.0, None, "drone/095408@7x0.8^1.0")]),
 dict(gap=4.8, mark="outro", vis=[(0, 4.8, "drone/100630@3.6x0.6^0.12")]),
]
# 4:5 on-camera windows: (centre x, top y, width) as fractions of the source frame.
CROPS = {"103402": (0.48, 0.04, 0.38), "102952": (0.44, 0.08, 0.30), "103502": (0.44, 0.04, 0.38), "103151": (0.38, 0.04, 0.38),
         "103626": (0.49, 0.0, 0.45), "103720": (0.50, 0.0, 0.45), "103803": (0.50, 0.0, 0.45)}

def words(clip):
    d = json.load(open(f"{P}/transcripts/video_20261223_{clip}.both.json"))["en"]
    return [w for s in d for w in s["w"]]
def dur(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{P}/proxy/{path}"]).decode())

tl = 0.4; pieces, vis_all, marks, vo_words, secs = [], [], {}, [], []
for e in EDL:
    if "gap" in e:
        marks[e["mark"]] = round(tl, 3)
        for v0, v1, s in e["vis"]: vis_all.append((tl + v0, tl + v1, s, None))
        tl += e["gap"]; continue
    W = words(e["clip"])
    i0 = min(range(len(W)), key=lambda i: abs(W[i][0] - e["a"])); i1 = min(range(len(W)), key=lambda i: abs(W[i][0] - e["b"]))
    a = max(0, W[i0][0] - 0.08); b = W[i1][1] + 0.18
    if i1 + 1 < len(W): b = min(b, W[i1 + 1][0] - 0.03)
    if i0 > 0: a = max(a, W[i0 - 1][1] + 0.02)
    keep, cur = [], a
    for c0, c1 in sorted(e.get("cuts", [])): keep.append((cur, c0)); cur = c1
    keep.append((cur, b))
    start_tl = tl
    def src2tl(s):
        acc = start_tl
        for k0, k1 in keep:
            if s <= k1: return acc + max(0, s - k0)
            acc += k1 - k0
        return acc
    marks[e["key"]] = round(tl, 3); secs.append((e["sec"], round(tl, 3)))
    for k0, k1 in keep:
        pieces.append(dict(t0=round(tl, 3), t1=round(tl + k1 - k0, 3), clip=e["clip"], srcIn=round(k0, 3))); tl += k1 - k0
    for w in W[i0:i1 + 1]:
        if any(c0 <= w[0] < c1 for c0, c1 in e.get("cuts", [])): continue
        vo_words.append([round(src2tl(w[0]), 3), round(src2tl(w[1]), 3), w[2], e["key"], "en"])
    for v0, v1, s in e["vis"]:
        vis_all.append((start_tl if v0 is None else src2tl(v0), tl if v1 is None else src2tl(v1), s, e["clip"]))
    marks[e["key"] + "_end"] = round(tl, 3)
END = round(tl, 3); marks["end"] = END
# first frames: the hook visual starts at 0
vis_all = sorted(vis_all); vis_all[0] = (0.0,) + vis_all[0][1:]

shots = []
for t0, t1, s, clip in vis_all:
    if s == "A":   # split on-camera shots at dialogue cuts so every piece is lip-synced
        for p in pieces:
            a, b = max(p["t0"], t0), min(p["t1"], t1)
            if p["clip"] == clip and b - a > 0.02:
                shots.append(dict(t0=round(a, 3), t1=round(b, 3), kind="oncam", clip=clip, srcIn=round(p["srcIn"] + a - p["t0"], 3), crop=CROPS[clip]))
        continue
    path, rest = s.split("@"); y = None
    if "^" in rest: rest, y = rest.split("^"); y = float(y)
    src, rate = (rest.split("x") + ["1"])[:2]; src, rate = float(src), float(rate)
    d = dur(path + ".mp4"); need = (t1 - t0) * rate
    if src + need > d - 0.05:
        nsrc = max(0, d - 0.05 - need)
        if nsrc + need > d - 0.05: rate = (d - 0.1) / (t1 - t0); nsrc = 0
        print(f"  adjust {path}: src {src}->{nsrc:.2f} rate {rate:.2f}"); src = nsrc
    shots.append(dict(t0=round(t0, 3), t1=round(t1, 3), kind="broll", src=path + ".mp4", srcIn=round(src, 3), rate=round(rate, 3), **({"y": y} if y is not None else {})))
json.dump(vo_words, open(f"{P}/scripts/vo_words.json", "w"), ensure_ascii=False)
json.dump(dict(shots=shots, marks=marks, secs=secs, end=END), open(f"{P}/scripts/edl.json", "w"), indent=1)

# dialogue track
N = int((END + 0.5) * SR); out = np.zeros(N, np.float32); cache = {}
for p in pieces:
    clip = p["clip"]
    if clip not in cache:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/raw/interview/video_20261223_{clip}.mp4", "-vn", "-ac", "1", "-ar", str(SR),
                              "-af", "highpass=f=80,lowpass=f=14000,afftdn=nr=10:nf=-45,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=120:makeup=2",
                              "-f", "f32le", "-"], capture_output=True).stdout
        cache[clip] = np.frombuffer(raw, np.float32)
    k0, k1 = p["srcIn"], p["srcIn"] + p["t1"] - p["t0"]
    x = cache[clip][int(k0 * SR):int(k1 * SR)].copy(); f = int(0.015 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    i = int(p["t0"] * SR); out[i:i + len(x)] += x[:N - i]
w = wave.open(f"{P}/audio/aroll.wav", "w"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print(f"timeline {END:.2f}s ({int(END // 60)}:{END % 60:04.1f}), {len(shots)} shots")
for k, v in marks.items(): print(f"  {k:12s} {v:7.2f}")
