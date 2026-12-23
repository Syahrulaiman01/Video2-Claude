# Trailer cut (16:9, ~60 s): cinematic highlight of the interview day. Every cut sits on the 120 BPM beat grid (0.5 s).
# Outputs scripts/edl.json, proxy/shots/*.mp4 (pre-rendered, in-point and speed baked in), audio/aroll.wav,
# scripts/vo_words.json and remotion/src/timeline.ts.
import glob, json, math, os, subprocess, numpy as np, wave
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000; BEAT = 0.5
card = lambda text, d, sub=None: dict(kind="card", text=text, sub=sub, d=d)
shot = lambda code, d: dict(kind="shot", code=code, d=d)
line = lambda key, clip, a, b, crop, cuts=(), mark=None: dict(kind="line", key=key, clip=clip, a=a, b=b, crop=crop, cuts=list(cuts), mark=mark)
CAM = {"103402": (0.13, 0.07, 0.60), "103151": (0.10, 0.15, 0.60), "103720": (0.14, 0.02, 0.70), "103803": (0.13, 0.0, 0.70)}
E = [
 card("PACTON TECHNOLOGIES", 2.5, "presents"),
 shot("drone/100630@3.0x0.6^0.12", 3.0), shot("drone/095932@13.6x0.8", 2.0),
 card("ONE DAY.", 1.0),
 shot("interview/103035@4.5", 2.0), shot("broll/111240@3.0", 2.0),
 card("ONE FARM.", 1.0),
 shot("drone/100544@12x0.8", 2.0),
 line("l1", "103402", 9.38, 11.88, CAM["103402"], cuts=[(10.6, 10.95)]),
 shot("drone/102946@0.3x0.7^0.5", 2.0),
 card("ONE STORY.", 1.0),
 shot("interview/104024@1.0", 1.5),
 line("l2", "103151", 0.30, 1.86, CAM["103151"], mark="drop"),
 shot("broll/105518@14.5", 1.0), shot("broll/100616@0.5", 1.0), shot("broll/101811@1.5", 1.0), shot("broll/100724@1.0", 1.0),
 shot("broll/104813@0.8", 1.0), shot("broll/105340@6.5", 1.0), shot("broll/100547@1.5", 1.0), shot("interview/104024@14", 1.0),
 shot("drone/095606@2.0x0.7", 1.0), shot("broll/105136@0.5", 1.0),
 line("l3", "103151", 9.10, 12.28, CAM["103151"], mark="pct"),
 shot("broll/110737@1.0", 1.0), shot("broll/105116@1.0", 1.0), shot("broll/110317@4.5", 1.0), shot("drone/101000@0x0.8", 1.0),
 line("l4", "103720", 19.27, 23.66, CAM["103720"], cuts=[(20.15, 20.75)]),
 shot("broll/105518@5.0", 0.5), shot("interview/103035@20", 0.5), shot("broll/111240@12", 0.5), shot("broll/100155@4.0", 0.5),
 shot("drone/095408@7x0.8^0.8", 0.5), shot("broll/104550@2.0", 0.5),
 card("", 1.0),
 line("l5", "103803", 7.62, 8.70, CAM["103803"], mark="patents"),
 card("END", 6.0),
]
def words(clip):
    d = json.load(open(f"{P}/transcripts/video_20261223_{clip}.both.json"))["en"]; return [w for s in d for w in s["w"]]
def probe(f, e): return subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", e, "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip()
def fdur(f): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode())
OUT = f"{P}/proxy/shots"; os.makedirs(OUT, exist_ok=True)
def render(key, inp, ss, vf, dur):
    out = f"{OUT}/{key}.mp4"
    if not os.path.exists(out):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{ss:.3f}", "-i", inp, "-an", "-map", "0:v:0", "-vf", vf + ",setsar=1,format=yuv420p",
                        "-t", f"{dur + 0.12:.3f}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-g", "25", out], check=True)
    return f"shots/{key}.mp4"
def broll(code, d):
    path, rest = code.split("@"); y = 0.45
    if "^" in rest: rest, y = rest.split("^"); y = float(y)
    src, rate = (rest.split("x") + ["1"])[:2]; src, rate = float(src), float(rate)
    folder, clip = path.split("/"); inp = f"{P}/proxy/{path}.mp4"; crop = ""
    if folder == "drone":
        raw = glob.glob(f"{P}/raw/drone/*_{clip}_*")[0]; r = probe(raw, "stream_side_data=rotation")
        if r and int(float(r)) % 180: inp = raw; crop = f"crop=1080:608:0:{int((1920 - 608) * y)},"
    D = fdur(inp)
    if src + d * rate > D - 0.1: src = max(0, D - 0.1 - d * rate)
    vf = f"{crop}scale=1920:1080:flags=lanczos,setpts=PTS/{rate},fps=25"
    return render(f"{folder}_{clip}_{src:.2f}_{rate}_{d}_{y}", inp, src, vf, d)
def oncam(clip, ss, d, crop):
    raw = f"{P}/raw/interview/video_20261223_{clip}.mp4"; sw, sh = map(int, probe(raw, "stream=width,height").split(","))
    x0, y0, w = crop; cw = int(sw * w) // 2 * 2; ch = int(cw * 9 / 16) // 2 * 2
    vf = f"crop={cw}:{ch}:{int(sw * x0)}:{int(sh * y0)},scale=1920:1080:flags=lanczos,fps=25"
    return render(f"cam_{clip}_{ss:.3f}_{d:.3f}_{x0}_{y0}_{w}", raw, ss, vf, d)

seen = set(); t = 0.0; shots, cards, pieces, vo, marks, lines = [], [], [], [], {}, []
for e in E:
    if e["kind"] == "card":
        cards.append(dict(t0=t, t1=t + e["d"], text=e["text"], sub=e["sub"])); marks.setdefault("end_card" if e["text"] == "END" else f"card{len(cards)}", t)
        t += e["d"]; continue
    if e["kind"] == "shot":
        shots.append(dict(t0=t, t1=t + e["d"], file=broll(e["code"], e["d"]), src=e["code"])); t += e["d"]; continue
    keep, cur = [], e["a"]
    for c0, c1 in e["cuts"]: keep.append((cur, c0)); cur = c1
    keep.append((cur, e["b"])); speech = sum(b - a for a, b in keep)
    d = math.ceil((speech + 0.2) / BEAT) * BEAT; t_sp = t + 0.08; acc = t_sp
    for a, b in keep:
        pieces.append(dict(t0=acc, clip=e["clip"], a=a, b=b))
        shots.append(dict(t0=acc if acc > t_sp else t, t1=acc + b - a if (a, b) != keep[-1] else t + d, file=oncam(e["clip"], a - (acc - t if acc == t_sp else 0), (acc + b - a if (a, b) != keep[-1] else t + d) - (acc if acc > t_sp else t), e["crop"]), src="cam/" + e["clip"]))
        for wi, w in enumerate(words(e["clip"])):
            if w[1] > a + 0.08 and w[0] < b - 0.05 and (e["clip"], wi) not in seen:
                seen.add((e["clip"], wi)); vo.append([round(acc + max(0, w[0] - a), 3), round(acc + min(w[1], b) - a, 3), w[2], e["key"], "en"])
        acc += b - a
    marks[e["key"]] = round(t, 3); marks[e["key"] + "_end"] = round(t + d, 3); lines.append(dict(key=e["key"], t0=t, t1=t + d))
    if e["mark"]: marks[e["mark"]] = round(t + d, 3)
    t += d
END = round(t, 3); marks["end"] = END
json.dump(vo, open(f"{P}/scripts/vo_words.json", "w"), ensure_ascii=False)
json.dump(dict(shots=shots, cards=cards, marks=marks, lines=lines, end=END), open(f"{P}/scripts/edl.json", "w"), indent=1)
open(f"{P}/remotion/src/timeline.ts", "w").write(
    "// Generated by scripts/build.py — do not edit by hand.\n"
    f"export const END = {END};\nexport const M: Record<string, number> = {json.dumps(marks)};\n"
    f"export type Shot = {{ t0: number; t1: number; file: string; src: string }};\nexport const SHOTS: Shot[] = {json.dumps(shots)};\n"
    f"export type CardT = {{ t0: number; t1: number; text: string; sub: string | null }};\nexport const CARDS: CardT[] = {json.dumps(cards)};\n"
    f"export const LINES: {{ key: string; t0: number; t1: number }}[] = {json.dumps(lines)};\n")
# dialogue
N = int((END + 0.5) * SR); out = np.zeros(N, np.float32); cache = {}
for p in pieces:
    if p["clip"] not in cache:
        raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/raw/interview/video_20261223_{p['clip']}.mp4", "-vn", "-ac", "1", "-ar", str(SR),
                              "-af", "highpass=f=80,lowpass=f=14000,afftdn=nr=10:nf=-45,acompressor=threshold=-24dB:ratio=2.5:attack=8:release=120:makeup=2",
                              "-f", "f32le", "-"], capture_output=True).stdout
        cache[p["clip"]] = np.frombuffer(raw, np.float32)
    x = cache[p["clip"]][int(p["a"] * SR):int(p["b"] * SR)].copy(); f = int(0.012 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f); i = int(p["t0"] * SR); out[i:i + len(x)] += x
w = wave.open(f"{P}/audio/aroll.wav", "w"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
print(f"END {END:.2f}s, {len(shots)} shots"); print(marks)
