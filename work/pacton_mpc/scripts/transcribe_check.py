# Code-switch check: transcribe each clip forced-English and forced-Malay; per VAD segment keep the version
# with the higher average log-probability. Output transcripts/<clip>.json (+ all.txt) with a lang tag per segment.
import json, glob, os, wave, numpy as np
from faster_whisper import WhisperModel
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = WhisperModel("large-v3", device="cpu", compute_type="int8", cpu_threads=4)
PROMPT = {"en": "Pacton Technologies, FishSpeak, MPC, Malaysia Productivity Corporation, aquaculture, IoT, AI.",
          "ms": "Pacton Technologies, FishSpeak, MPC, Perbadanan Produktiviti Malaysia, akuakultur, IoT, AI."}
def run(x, lang):
    segs, _ = m.transcribe(x, language=lang, word_timestamps=True, vad_filter=True, beam_size=5,
                           condition_on_previous_text=False, initial_prompt=PROMPT[lang])
    return [{"s": round(s.start, 2), "e": round(s.end, 2), "t": s.text.strip(), "lp": round(s.avg_logprob, 3), "lang": lang,
             "w": [[round(q.start, 2), round(q.end, 2), q.word.strip(), round(q.probability, 2)] for q in s.words]} for s in segs]
txt = open(f"{P}/transcripts/all.txt", "w")
for f in sorted(glob.glob(f"{P}/audio/*.wav")):
    b = os.path.basename(f)[:-4]
    w = wave.open(f); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    en, ms = run(x, "en"), run(x, "ms")
    json.dump({"en": en, "ms": ms}, open(f"{P}/transcripts/{b}.both.json", "w"), ensure_ascii=False)
    txt.write(f"\n=== {b} ===\n")
    for tag, segs in (("EN", en), ("MS", ms)):
        for s in segs: txt.write(f"{tag} [{s['s']:6.2f}-{s['e']:6.2f}] ({s['lp']:+.2f}) {s['t']}\n")
    txt.flush(); print(b, flush=True)
print("DONE")
