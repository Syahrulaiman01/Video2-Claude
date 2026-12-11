# VO edit: replace the opening "Selamat datang ke Friendly Match Santuy yang ke-24" with the new
# take "Mempersembahkan Friendly Match Santuy yang ke-24" (assets/vo_intro_v2.mp3).
# Output assets/vo_edit.wav + scripts/words_vo.json (old words shifted after the splice).
import json, subprocess, sys, numpy as np
from scipy.io import wavfile
P = sys.argv[1]
OLD_CUT = 3.80          # old take: intro speech ends 3.76, silence until "Kali" at 4.17
NEW_END = 4.47          # new take: speech ends ~4.45 (a small click at 4.50 is dropped)
GAIN = 10 ** (-3.8 / 20)  # new take is ~3.8 dB hotter than the old one
sr, old = wavfile.read(f"{P}/assets/vo_src.wav"); old = old.astype(np.float32)
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{P}/assets/vo_intro_v2.mp3", "-ar", str(sr), "-ac", "2",
                      "-f", "s16le", "-"], capture_output=True, check=True).stdout
new = np.frombuffer(raw, np.int16).reshape(-1, 2).astype(np.float32)[: int(NEW_END * sr)] * GAIN
f = int(0.02 * sr); new[-f:] *= np.linspace(1, 0, f)[:, None]
y = np.concatenate([new, old[int(OLD_CUT * sr):]])
# pause after "...membawa pulang kemenangan?" so the second lineup board stays on screen longer
GAP_AT, GAP = 29.05, 2.0   # edited-VO time (inside the silence 28.96-29.14), seconds of silence
i = int(GAP_AT * sr); y = np.concatenate([y[:i], np.zeros((int(GAP * sr), 2), np.float32), y[i:]])
wavfile.write(f"{P}/assets/vo_edit.wav", sr, np.clip(y, -32768, 32767).astype(np.int16))
D = NEW_END - OLD_CUT
intro = [[0.0, 1.66, "Mempersembahkan"], [1.66, 2.2, "Friendly"], [2.2, 2.38, "Match"], [2.38, 2.98, "Santuy"],
         [2.98, 3.32, "yang"], [3.32, 3.7, "ke"], [3.7, 4.24, "-24."]]
W = json.load(open(f"{P}/scripts/words_vo_src.json"))
rest = [[round(a + D, 2), round(b + D, 2), w] for a, b, w in W if a >= OLD_CUT]
rest = [[round(a + GAP, 2), round(b + GAP, 2), w] if a >= GAP_AT - 0.2 else [a, b, w] for a, b, w in rest]
json.dump(intro + rest, open(f"{P}/scripts/words_vo.json", "w"), ensure_ascii=False)
print("VO", round(len(y) / sr, 2), "s, shift", round(D, 2))
