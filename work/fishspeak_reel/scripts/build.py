# FishSpeak shoot-day highlight reel, 9:16 (TikTok / IG Reels), music only. 125 BPM: one beat = 0.48 s = 12 frames,
# so every cut lands exactly on a beat. Each shot is pre-rendered to 1080x1920 / 25 fps with in-point and speed baked in.
# Outputs scripts/edl.json, proxy/shots/*.mp4 and remotion/src/timeline.ts.
import glob, json, os, subprocess
from PIL import Image, ImageOps
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BEAT = 0.48; INFO = json.load(open(f"{P}/scripts/clips.json"))
# (source, beats, options)  source: "v:<clip>" video, "d:<clip>" drone, "p:<photo>" still.  opts: s=in-point, r=speed, x=crop centre
SECTIONS = [
 ("hook", [("v:104823", 4, dict(s=1.0, r=0.5)), ("v:104834", 4, dict(s=2.0, r=0.5))]),
 ("bts", [("v:100122", 2, dict(s=0.5)), ("v:100334", 2, dict(s=1.0)), ("v:101600", 2, dict(s=0.5, x=0.30)), ("v:102716", 2, dict(s=0.5)),
          ("v:101834", 2, dict(s=1.0, x=0.55)), ("v:102547", 2, dict(s=0.5, x=0.38)), ("v:105254", 2, dict(s=0.2)), ("v:101626", 2, dict(s=0.5))]),
 ("product", [("v:095406", 2, dict(s=1.0, r=0.6)), ("v:100717", 2, dict(s=0.2, r=0.6, x=0.48)), ("v:095238", 2, dict(s=2.0, r=0.6)),
              ("v:100616", 2, dict(s=0.3, r=0.6, x=0.36)), ("v:095210", 2, dict(s=1.0, r=0.6)), ("v:105340", 2, dict(s=1.5, x=0.40))]),
 ("feed", [("v:104344", 2, dict(s=4.0, x=0.45)), ("v:104418", 2, dict(s=1.0, x=0.50)), ("v:104615", 2, dict(s=4.0, r=0.5, x=0.50)),
           ("v:104457", 2, dict(s=0.3, r=0.5, x=0.25)), ("v:114314", 2, dict(s=0.5, r=0.5, x=0.30)), ("v:104813", 2, dict(s=0.3, r=0.5, x=0.30))]),
 ("hand", [("v:105518", 2, dict(s=0.8, x=0.32)), ("v:105340", 2, dict(s=6.0, x=0.45)), ("v:111240", 2, dict(s=3.0, x=0.50)),
           ("v:105558", 2, dict(s=0.5, x=0.38)), ("v:103803", 2, dict(s=9.0, x=0.50)), ("v:105116", 2, dict(s=0.5, x=0.62))]),
 ("photos", [("p:094835", 1, {}), ("p:095307", 1, {}), ("p:095319", 1, {}), ("p:100117", 1, {}), ("p:102704", 1, dict(x=0.62)),
             ("p:102812", 1, {}), ("p:103618", 1, dict(x=0.55)), ("p:100408", 1, {})]),
 ("stat", [("d:102946", 4, dict(s=1.0, r=0.6)), ("d:100630", 4, dict(s=3.0, r=0.6))]),
 ("end", [("d:100544", 12, dict(s=12.0, r=0.5))]),
]
OUT = f"{P}/proxy/shots"; os.makedirs(OUT, exist_ok=True)
def run(args): subprocess.run(["ffmpeg", "-v", "error", "-y"] + args, check=True)
def probe_rot(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream_side_data=rotation", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip()
    return int(float(r)) if r else 0
def shot(src, beats, o):
    kind, clip = src.split(":"); d = beats * BEAT; s = o.get("s", 0.0); r = o.get("r", 1.0); x = o.get("x", 0.5)
    key = f"{kind}_{clip}_{s}_{r}_{x}_{beats}"; out = f"{OUT}/{key}.mp4"
    if os.path.exists(out): return f"shots/{key}.mp4"
    if kind == "p":
        im = ImageOps.exif_transpose(Image.open(glob.glob(f"{P}/raw/photos/IMG_*_{clip}.jpg")[0])).convert("RGB")
        w, h = im.size; cw = min(w, int(h * 9 / 16)); ch = int(cw * 16 / 9)
        x0 = int(max(0, min(w - cw, w * x - cw / 2))); im = im.crop((x0, (h - ch) // 2, x0 + cw, (h - ch) // 2 + ch)).resize((1080, 1920), Image.LANCZOS)
        jpg = f"{OUT}/{key}.jpg"; im.save(jpg, quality=95)
        run(["-loop", "1", "-i", jpg, "-vf", "fps=25,format=yuv420p", "-t", f"{d + 0.12:.3f}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", out])
        os.remove(jpg); return f"shots/{key}.mp4"
    if kind == "d":
        inp = glob.glob(f"{P}/raw/drone/*_{clip}_*")[0]; portrait = probe_rot(inp) % 180 != 0
        sw, sh = (1080, 1920) if portrait else (3840, 2160)
        if not portrait:  # fall back to the 1080p proxy geometry
            sw, sh = map(int, subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", inp], capture_output=True, text=True).stdout.strip().split(","))
    else:
        inp = glob.glob(f"{P}/raw/videos/*_{clip}.mp4")[0]; sw, sh = INFO[clip]["w"], INFO[clip]["h"]
    dur = INFO[clip]["dur"] if kind == "v" else float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", inp]))
    if s + d * r > dur - 0.1: s = max(0, dur - 0.1 - d * r)
    if sh > sw: crop = f"scale=1080:1920:flags=lanczos"
    else:
        cw = int(sh * 9 / 16) // 2 * 2; x0 = int(max(0, min(sw - cw, sw * x - cw / 2)))
        crop = f"crop={cw}:{sh}:{x0}:0,scale=1080:1920:flags=lanczos"
    run(["-ss", f"{s:.3f}", "-i", inp, "-an", "-map", "0:v:0", "-vf", f"{crop},setpts=PTS/{r},fps=25,setsar=1,format=yuv420p",
         "-t", f"{d + 0.12:.3f}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-g", "25", out])
    return f"shots/{key}.mp4"

t = 0; shots, secs = [], []
for name, items in SECTIONS:
    secs.append([name, t])
    for src, beats, o in items:
        shots.append(dict(b0=t, b1=t + beats, file=shot(src, beats, o), src=src)); t += beats
END_BEATS = t
json.dump(dict(shots=shots, secs=secs, beats=END_BEATS, beat=BEAT), open(f"{P}/scripts/edl.json", "w"), indent=1)
open(f"{P}/remotion/src/timeline.ts", "w").write(
    "// Generated by scripts/build.py — do not edit by hand. Times in beats (1 beat = 12 frames at 25 fps, 125 BPM).\n"
    f"export const BEAT_F = 12;\nexport const BEATS = {END_BEATS};\n"
    f"export const SECS: Record<string, number> = {json.dumps(dict(secs))};\n"
    f"export type Shot = {{ b0: number; b1: number; file: string; src: string }};\nexport const SHOTS: Shot[] = {json.dumps(shots)};\n")
print(f"{END_BEATS} beats = {END_BEATS * BEAT:.2f}s, {len(shots)} shots")
