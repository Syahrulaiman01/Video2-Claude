# On-camera crop proxies rendered from the 4K originals (sharp punch-ins): proxy/crop/<clip>_<code>.mp4, 1920x1080.
import subprocess, os, re
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(f"{P}/scripts/edit.py").read()
CROPS = eval(re.search(r"CROPS = (\{.*?\n\})", src, re.S).group(1))
os.makedirs(f"{P}/proxy/crop", exist_ok=True)
for clip, d in CROPS.items():
    for code, (x0, y0, w) in d.items():
        out = f"{P}/proxy/crop/{clip}_{code}.mp4"
        if os.path.exists(out): continue
        cw, ch = int(3840 * w) // 2 * 2, int(2160 * w) // 2 * 2
        vf = f"crop={cw}:{ch}:{int(3840 * x0)}:{int(2160 * y0)},scale=1920:1080:flags=lanczos,format=yuv420p"
        subprocess.run(["nice", "-n", "10", "ffmpeg", "-v", "error", "-y", "-i", f"{P}/raw/interview/video_20261223_{clip}.mp4", "-map", "0:v:0",
                        "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-an", out], check=True)
        print(out)
