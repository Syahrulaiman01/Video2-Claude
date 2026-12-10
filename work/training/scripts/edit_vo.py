# VO edit: training ends at 12 AM, not 12.30 AM. Cut the spoken ".30" (14.62-14.86 s) out of
# assets/vo_src.wav -> assets/vo_edit.wav (8 ms crossfade), and shift the word timestamps to match.
import json, sys, numpy as np
from scipy.io import wavfile
P = sys.argv[1]; A, B = 14.62, 14.86; D = B - A
sr, x = wavfile.read(f"{P}/assets/vo_src.wav")
ia, ib, f = int(A * sr), int(B * sr), int(0.008 * sr)
r = np.linspace(0, 1, f)[:, None] if x.ndim > 1 else np.linspace(0, 1, f)
xa, xb = x[:ia].astype(float), x[ib:].astype(float)
y = np.concatenate([xa[:-f], xa[-f:] * (1 - r) + xb[:f] * r, xb[f:]])
wavfile.write(f"{P}/assets/vo_edit.wav", sr, y.astype(np.int16))
W = json.load(open(f"{P}/scripts/words_vo_src.json"))
out = []
for s, e, w in W:
    if w == ".30" and A - 0.05 <= s <= B: continue
    if s >= B - 0.05: s, e = round(s - D, 2), round(e - D, 2)
    out.append([s, e, w])
json.dump(out, open(f"{P}/scripts/words_vo.json", "w"), ensure_ascii=False)
