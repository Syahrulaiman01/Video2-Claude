# Storyboard for a Remotion project: stills from the real composition -> numbered sheets (reuses the storyboard-frames skill's layout).
import json, os, subprocess, sys, shutil, glob, importlib.util
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SK = "/home/user/Video2-Claude/.claude/skills/storyboard-frames/scripts/storyboard.py"
spec = importlib.util.spec_from_file_location("sb", SK); sb = importlib.util.module_from_spec(spec); spec.loader.exec_module(sb)
SB = f"{P}/storyboard"; plan = json.load(open(f"{SB}/storyboard.json"))
only = {int(x) for x in sys.argv[1].split(",")} if len(sys.argv) > 1 else None
frames = [f for f in plan["frames"] if not only or int(f["n"]) in only]
tmp = f"{SB}/_tmp"; shutil.rmtree(tmp, ignore_errors=True)
subprocess.run(["node", "stills.mjs", tmp] + [f"{f['t']}" for f in frames], cwd=f"{P}/remotion", check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
shots = sorted(glob.glob(f"{tmp}/*.png"))
for f in frames:
    want = f"{float(f['t']):05.1f}"
    p = next(s for s in shots if want in os.path.basename(s))
    shutil.move(p, f"{SB}/frames/{int(f['n']):02d}.png")
shutil.rmtree(tmp, ignore_errors=True)
pages = sb.sheets(SB, plan, (1920, 1080)); sb.write_md(SB, plan, pages)
for p in pages: print(f"{SB}/{p}")
