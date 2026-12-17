# FishSpeak — "Kolam Nampak Tenang, Tapi…" (toon 2.5D explainer, 9:16)

- Style: 3D-stylised / toon-shaded 2.5D illustrated explainer. One persistent world (earthen-pond diorama with a cutaway),
  with camera moves and time-of-day changes. Rounded font Fredoka (SIL OFL, `remotion/public/fonts`).
- Story formula: hook → setup → (problem → cause → fix → "Itulah ___") × 3 → mini story → FishSpeak solution → payoff.
- VO: ElevenLabs "Daud" (`scripts/vo.mp3`, 83.3 s, never edited). Script: `SKRIP.md`, `VO_ElevenLabs.txt`, `SCRIPT_CLEAN.txt`.
- Subtitles: bilingual. English on top (translation, word-anchored to the Malay words), Malay below (script wording on VO timings).

Pipeline (from `scripts/`):
1. `python3 transcribe.py vo16.wav words.json` (faster-whisper large-v3, ms)
2. `python3 make_captions.py` → `remotion/src/captions.ts`
3. `python3 gen_timing.py` → `remotion/src/timing.ts` + `vo_times.json`
4. `python3 make_audio.py` → `remotion/public/mix.wav` (−14 LUFS, −1.5 dBTP)
5. `python3 storyboard_remotion.py [n,n]` → `storyboard/`
6. `cd ../remotion && npm run render` → `output/FishSpeak_Toon_KolamTenang_9x16.mp4`

Products shown are the original assets (`cam.png` water-quality camera, `phone.png` WhatsApp bot screen, `logo.png`).
The O₂ meter is a labelled concept illustration (no readings).
