# Prepare Drive assets for Remotion: logos, winner photos, team photos (crops keep everyone), footage clips.
import json, os, subprocess, sys
from PIL import Image
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = f"{P}/assets/drive"; PUB = f"{P}/rm/public"
os.makedirs(f"{PUB}/img", exist_ok=True); os.makedirs(f"{PUB}/clips", exist_ok=True); os.makedirs(f"{PUB}/logos", exist_ok=True)
Image.open(f"{D}/1._Club_Logos_Logo_Santuy_BC").convert("RGB").save(f"{PUB}/logos/santuy_src.png")
Image.open(f"{D}/1._Club_Logos_Logo_McMinton_BC").convert("RGB").save(f"{PUB}/logos/mcminton_src.jpg", quality=95)
for key, f in [("md1", "MD1_BADER_ALEP"), ("md2", "MD_2_AMMAR_AFIZUL"), ("xd1", "XD1_IPIN_RANI"), ("xd2", "XD2_ROL_FATIN")]:
    Image.open(f"{D}/3._Winner_Photos_{f}").convert("RGB").save(f"{PUB}/img/w_{key}.jpg", quality=95)
def team(src, out, cy):  # 16:9 crop of a tall group photo, centred on the people (cy = fraction of height)
    im = Image.open(f"{D}/4._Team_Photos_{src}").convert("RGB"); w, h = im.size; ch = round(w * 9 / 16)
    y0 = max(0, min(h - ch, round(cy * h - ch / 2))); im.crop((0, y0, w, y0 + ch)).resize((1920, 1080), Image.LANCZOS).save(f"{PUB}/img/{out}.jpg", quality=92)
team("Santuy_BC_Teams", "team_santuy", 0.555)
team("McMinton_BC_Teams", "team_mcminton", 0.6)
Image.open(f"{D}/4._Team_Photos_Both_Teams").convert("RGB").resize((1920, 1080), Image.LANCZOS).save(f"{PUB}/img/team_both.jpg", quality=92)

# footage: (name, source stamp, in, length, speed) -> 1080x1920 60 fps H.264, no audio
CLIPS = [
    ("r1", "221617", 1.0, 2.0, 1), ("r2", "230635", 1.4, 2.0, 1), ("r3", "221839", 0.3, 2.0, 1),
    ("m1", "221937", 1.0, 1.8, 1), ("m2", "230729", 4.4, 1.8, 1), ("m3", "221853", 7.3, 1.8, 1),
    ("m4", "232626", 0.4, 1.8, 1), ("m5", "231158", 2.0, 1.8, 1),
    ("c1", "232725", 0.0, 2.04, 0.5),
]
meta = {}
for name, st, a, ln, sp in CLIPS:
    src = f"{D}/5._FM_Moments_Videos_video_20261215_{st}.mp4"
    vf = f"scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,setpts=PTS/{sp},fps=60"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(ln), "-i", src, "-an", "-vf", vf,
                    "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", f"{PUB}/clips/{name}.mp4"], check=True)
    meta[name] = round(ln / sp, 3)
json.dump(meta, open(f"{P}/scripts/clips.json", "w"), indent=1)
print(meta)
