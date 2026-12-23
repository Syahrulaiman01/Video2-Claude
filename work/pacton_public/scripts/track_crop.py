# Face-tracked medium shot for the intro (102952): the phone camera drifts, so a fixed crop cut off Faisal's hat and face.
# Face centres (scripts/track_<clip>.json, from OpenCV Haar detection on the 1080p proxy) are smoothed and turned into a
# moving crop window rendered from the 4K original: proxy/crop/<clip>_AT.mp4, 1920x1080, 25 fps.
import json, os, subprocess, sys, numpy as np
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
clip = sys.argv[1] if len(sys.argv) > 1 else "102952"
W = 0.62          # crop width as a fraction of the frame: hat-to-waist framing
FY = 0.40         # face centre sits 40% down the crop (inside the letterbox bars)
pts = np.array(json.load(open(f"{P}/scripts/track_{clip}.json")))
t, x, y = pts[:, 0], pts[:, 1], pts[:, 2]
grid = np.arange(0, 17.01, 0.25)
xs, ys = np.interp(grid, t, x), np.interp(grid, t, y)
k = np.exp(-0.5 * (np.arange(-4, 5) / 2.0) ** 2); k /= k.sum()         # ~0.5 s gaussian smoothing
pad = lambda a: np.convolve(np.pad(a, 4, mode="edge"), k, mode="valid")
xs, ys = pad(xs), pad(ys)
cw, ch = int(3840 * W) // 2 * 2, int(2160 * W) // 2 * 2
X = np.clip(xs * 3840 - cw / 2, 0, 3840 - cw); Y = np.clip(ys * 2160 - FY * ch, 0, 2160 - ch)
def lerp(vals):
    e = f"{vals[-1]:.1f}"
    for i in range(len(grid) - 2, -1, -1):
        e = f"if(lt(t,{grid[i+1]:.2f}),{vals[i]:.1f}+({vals[i+1]-vals[i]:.1f})*(t-{grid[i]:.2f})/0.25,{e})"
    return e
vf = f"crop={cw}:{ch}:'{lerp(X)}':'{lerp(Y)}',scale=1920:1080:flags=lanczos,fps=25,format=yuv420p"
out = f"{P}/proxy/crop/{clip}_AT.mp4"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{P}/raw/interview/video_20261223_{clip}.mp4", "-map", "0:v:0", "-vf", vf,
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-g", "25", "-an", out], check=True)
print(out)
