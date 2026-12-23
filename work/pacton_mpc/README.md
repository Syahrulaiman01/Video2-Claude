# Pacton × MPC — FishSpeak documentary (16:9, ~4:26)

Cinematic interview / corporate documentary for the MPC Geran Produktiviti R&D project shoot (Slim River, Perak).
Only Encik Faisal is interviewed; soundbites were cut from his own words, covered with the site B-roll and drone shots
(scenery or scenery-with-product only — no crowd, visitor or car shots).

Footage (`raw/`, `proxy/`, `audio/`) stays local and is not committed; `scripts/files.tsv` + `scripts/fetch.sh` re-download it.

## Pipeline
1. `scripts/fetch.sh` — download the Drive folder; `scripts/proxies.sh` — 1080p proxies; `scripts/crops.py` — 4K punch-in crops.
2. `scripts/transcribe_check.py` — Whisper large-v3, forced EN and forced MS per clip (`transcripts/*.both.json`).
3. `scripts/edit.py` — the paper edit (EDL): soundbites on word timings, cuts, B-roll placement, chapter markers →
   `remotion/src/timeline.ts`, `audio/aroll.wav` (cleaned dialogue), `scripts/vo_words.json`.
4. `scripts/shots.py` — pre-renders every B-roll shot (exact in-point, slow motion baked in). Portrait DJI clips are read from the
   original (rotation metadata) and a 16:9 band is cut (`^y` in the EDL picks its height). **Run after every `edit.py`.**
5. `scripts/make_captions.py` — bilingual subtitles, EN top / BM bottom, word-synced; `scripts/gen_cues.py` — graphic cues.
6. `scripts/make_audio.py` — synthesised cinematic score + transitions, ducking, −14 LUFS / −1.5 dBTP → `remotion/public/mix.wav`.
7. `remotion/` — composition (grade, letterbox, title, chapter cards, lower third, data panels, logo outro).
   Storyboard: `node sb.mjs ../storyboard/storyboard.json ../storyboard/frames`; render: `npm run render`.

Logos: `remotion/public/logo_*_a.png` are the official artwork from the supplied logo file, lifted off its black background only.
Numbers on screen are only those Encik Faisal states (17% → 1%, 2 patents, 90–100 farms, Aceh 20+ farms · 420 ponds, 24 hours).

## Output
- `output/Pacton_FishSpeak_MPC_Dokumentari_16x9.mp4` — H.264 1920×1080 25 fps, AAC 320k, 4:26, −13.9 LUFS, ~353 MB.
  Kept local (over GitHub's 100 MB file limit); re-render with `npm run render` in `remotion/`.
- `output/storyboard_v1_p*.jpg` — approved storyboard.
