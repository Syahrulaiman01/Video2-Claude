# Contact sheet per folder: for each clip, 4 frames (10/35/60/85%) in a row, labelled with clip name + duration.
import subprocess, sys, glob, os, json
from PIL import Image, ImageDraw
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
folder, out = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(f"{P}/raw/{folder}/*.mp4"))
if len(sys.argv) > 3: files = files[int(sys.argv[3]):int(sys.argv[4])]
TW, TH = 320, 180
rows = []
for f in files:
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).decode())
    row = Image.new("RGB", (TW * 4 + 260, TH), (20, 20, 20)); dr = ImageDraw.Draw(row)
    for k, p in enumerate((0.1, 0.35, 0.6, 0.85)):
        png = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{d*p:.2f}", "-i", f, "-frames:v", "1", "-vf", f"scale={TW}:{TH}", "-f", "image2pipe", "-vcodec", "png", "-"], capture_output=True).stdout
        try:
            import io; row.paste(Image.open(io.BytesIO(png)).convert("RGB"), (260 + k * TW, 0))
        except Exception: pass
    n = os.path.basename(f).replace("video_20261223_", "").replace("dji_fly_20250707_", "")[:24]
    dr.text((8, 70), n, fill=(255, 255, 0)); dr.text((8, 95), f"{d:.1f}s", fill=(255, 255, 255))
    rows.append(row)
sheet = Image.new("RGB", (rows[0].width, TH * len(rows)))
for i, r in enumerate(rows): sheet.paste(r, (0, i * TH))
sheet.save(out, quality=82); print(out, len(rows))
