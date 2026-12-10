# Cut the montage clips: rotate to upright, crop a landscape 16:9 window (1080x608) around the action, drop audio.
import subprocess, json, os
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CLIPS = [  # name, source, in (s), length (s), crop centre (0..1 of the upright frame height)
    ("tech_a", "v1208_231226", 1.0, 2.3, 0.44),   # coach demonstrates overhead swing
    ("tech_b", "v1124_230527", 0.9, 2.3, 0.52),   # overhead smash at the net
    ("foot_a", "v1124_231147", 0.4, 1.8, 0.58),   # net lunges, footwork drill
    ("foot_b", "v1208_223929", 0.8, 1.8, 0.66),   # forward lunge to the net
    ("conf_a", "v1208_223908", 2.4, 1.7, 0.60),   # jump smash in a game
    ("conf_b", "v1208_225049", 0.3, 1.8, 0.50),   # multi-shuttle drill
    ("conf_c", "v1208_233441", 5.6, 1.7, 0.52),   # participant practising with a coach, smiling
    ("conf_d", "v1208_230135", 9.6, 1.8, 0.58),   # participant ready stance
]
out = {}
for n, src, t0, d, cy in CLIPS:
    y = int(min(max(cy * 1920 - 304, 0), 1920 - 608))
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-ss", str(t0), "-t", str(d), "-i", f"{P}/assets/drive/{src}",
                    "-vf", f"crop=1080:608:0:{y},fps=60", "-an", "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p",
                    f"{P}/rm/public/clips/{n}.mp4"], check=True)
    out[n] = {"src": src, "in": t0, "len": d, "cropY": y}
json.dump(out, open(f"{P}/scripts/clips.json", "w"), indent=1)
print(json.dumps(out))
