# Pre-render every B-roll shot (exact in-point, slow motion baked in) to proxy/shots/<key>.mp4 at 25 fps, so the
# composition only plays each file from frame 0 at normal speed: frame-accurate, no playbackRate maths.
import json, os, re, subprocess
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = open(f"{P}/remotion/src/timeline.ts").read()
shots = json.loads(re.search(r"SHOTS: Shot\[\] = (\[.*?\n\]);", s, re.S).group(1))
os.makedirs(f"{P}/proxy/shots", exist_ok=True)
import glob
def rotation(f):
    r = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream_side_data=rotation", "-of", "csv=p=0", f], capture_output=True, text=True).stdout.strip()
    return int(float(r)) if r else 0
def source(x):
    """Portrait DJI clips (rotation side data) are read from the original file, auto-rotated to 1080x1920, and a 16:9 band is
    cut out of them; everything else comes from its 1080p proxy."""
    folder, clip = x["src"][:-4].split("/")
    if folder == "drone":
        raw = glob.glob(f"{P}/raw/drone/*_{clip}_*")[0]
        if rotation(raw) % 180:
            y = x.get("y", 0.45)
            return raw, f"crop=1080:608:0:{int((1920 - 608) * y)},scale=1920:1080:flags=lanczos,"
    return f"{P}/proxy/{x['src']}", ""
for x in shots:
    if x["kind"] != "broll": continue
    dur = x["t1"] - x["t0"] + 0.2; key = f"{x['src'][:-4].replace('/', '_')}_{x['srcIn']:.2f}_{x['rate']:.3f}_{dur:.2f}_{x.get('y', 0.45):.2f}"
    inp, vf = source(x)
    out = f"{P}/proxy/shots/{key}.mp4"
    if not os.path.exists(out):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{x['srcIn']:.3f}", "-i", inp, "-an", "-map", "0:v:0",
                        "-vf", f"{vf}setpts=PTS/{x['rate']},fps=25,setsar=1,format=yuv420p", "-t", f"{dur:.3f}",
                        "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-g", "25", out], check=True)
    x["clipFile"] = f"shots/{key}.mp4"
s = re.sub(r"(SHOTS: Shot\[\] = )\[.*?\n\];", lambda m: m.group(1) + json.dumps(shots, indent=1) + ";", s, flags=re.S)
s = s.replace("rate?: number };", "rate?: number; clipFile?: string };")
open(f"{P}/remotion/src/timeline.ts", "w").write(s)
print(len([x for x in shots if x["kind"] == "broll"]), "shots")
