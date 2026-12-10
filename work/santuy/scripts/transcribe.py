import json, sys, wave, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[3] if len(sys.argv) > 3 else "medium", device="cpu", compute_type="int8")
w = wave.open(sys.argv[1]); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).reshape(-1, w.getnchannels()).mean(1).astype(np.float32) / 32768
x = x[::3]  # 48k -> 16k
segs, info = m.transcribe(x, word_timestamps=True, vad_filter=False, beam_size=5)
print("lang", info.language, info.language_probability)
out = []
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}", flush=True)
    for wd in s.words: out.append([round(wd.start, 2), round(wd.end, 2), wd.word.strip()])
json.dump(out, open(sys.argv[2], "w"), ensure_ascii=False)
