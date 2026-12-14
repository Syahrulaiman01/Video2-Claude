# FishSpeak — "13 Tahun, Masih Belum Pecah Rekod" (corporate scientific research style, 9:16)

- **Output:** `output/FishSpeak_KRI_RekodAkuakultur_9x16.mp4` (1080×1920, H.264/AAC, 2:02, −14 LUFS). The approved storyboard is in `output/fishspeak_kri_storyboard_p*.jpg`.
- **VO:** `src/vo.mp3` (Rizal), untouched; it is the master timeline. Word timings come from `scripts/words.json` (faster-whisper large-v3).
- **Subtitles:** `scripts/make_captions.py` uses the original script wording. It aligns the script to whisper's words (difflib), so differing spellings such as 634,000 → "634 ribu" or 21.2% → "21.2 peratus" still map. Phrases are 2–6 words, and a number is never split from its unit.
- **Timings:** `scripts/gen_timing.py` writes `remotion/src/timing.ts` (cue words), and `remotion/src/sceneTimes.ts` sets the scene windows.
- **Audio:** `python3 scripts/make_audio.py` builds `remotion/public/mix.wav`. It has a synthesised corporate pulse score and SFX, voice ducking, and loudnorm at −14 LUFS / −1.5 dBTP.
- **Storyboard:** `python3 scripts/storyboard_remotion.py [3,7]` writes `storyboard/`, reusing the layout from the storyboard-frames skill.
- **Render:** `cd remotion && npm run render`

## Data shown (from the brief; source KRI, "Malaysia's Aquaculture Sector: Growth, Policy and Resilience", 11 Dec 2026)
- 2012: more than 634 thousand metric tonnes (the record).
- 2025: about 500 thousand metric tonnes.
- 21.2% lower than the record.

The bar heights follow the ratio 500/634. No yearly figures between 2012 and 2025 are shown. The season and conclusion graphs are concept illustrations without numbers. The FishSpeak camera and dashboard are the original images, unmodified.
