# Transcribe every interview clip (code-switched Malay/English, language detected per segment) with word timestamps -> transcripts/<clip>.json + all.txt
import json, sys, glob, os, wave, numpy as np
from faster_whisper import WhisperModel
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = WhisperModel("large-v3", device="cpu", compute_type="int8", cpu_threads=4)
os.makedirs(f"{P}/transcripts", exist_ok=True)
txt = open(f"{P}/transcripts/all.txt", "w")
for f in sorted(glob.glob(f"{P}/audio/*.wav")):
    b = os.path.basename(f)[:-4]
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    segs, info = m.transcribe(x, language=None, multilingual=True, word_timestamps=True, vad_filter=True, beam_size=5, condition_on_previous_text=False, initial_prompt="Pacton Technologies, FishSpeak, MPC, Malaysia Productivity Corporation, aquaculture, IoT, AI.")
    segs = list(segs)
    json.dump([{"s": round(s.start, 2), "e": round(s.end, 2), "t": s.text.strip(),
                "w": [[round(q.start, 2), round(q.end, 2), q.word.strip(), round(q.probability, 2)] for q in s.words]} for s in segs],
              open(f"{P}/transcripts/{b}.json", "w"), ensure_ascii=False)
    txt.write(f"\n=== {b} ===\n" + "".join(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text.strip()}\n" for s in segs)); txt.flush()
    print(b, len(segs), flush=True)
print("DONE")
