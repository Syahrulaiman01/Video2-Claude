# FishSpeak — "13 Years, Record Still Unbroken" (EN, 16:9, corporate scientific research style)

This is the English landscape version of `work/fishspeak_kri`. The layouts were rebuilt for 1920×1080 in two columns: headline on the left, data or graphic on the right.

- **Output:** `output/FishSpeak_KRI_AquacultureRecord_EN_16x9_Bilingual.mp4` (bilingual EN + BM subtitles, current), plus the earlier English-only cut `output/FishSpeak_KRI_AquacultureRecord_EN_16x9.mp4` (1920×1080, H.264/AAC, 1:34, −14 LUFS). The approved storyboard is in `output/fishspeak_kri_en_storyboard_p*.jpg`.
- **VO:** `src/vo.mp3` (Victor), untouched; it is the master timeline. Word timings are in `scripts/words.json`. "in the following seasons?" (58.06–59.06 s) was re-transcribed from a clip because the full pass dropped it.
- **Subtitles:** bilingual. `scripts/make_captions.py` holds the EN/BM phrase pairs (`UNITS`). The EN line uses the original script wording on the VO timings, with the spoken word highlighted. The BM line is a casual translation following the user’s BM script wording. Timings come from `scripts/gen_timing.py` (`remotion/src/timing.ts`), and scene windows are in `remotion/src/sceneTimes.ts`.
- **Audio:** `python3 scripts/make_audio.py` produces `remotion/public/mix.wav`.
- **Storyboard:** `python3 scripts/storyboard_remotion.py [n,n]`
- **Render:** `cd remotion && npm run render`

## Data shown (source: KRI, "Malaysia's Aquaculture Sector: Growth, Policy and Resilience", 11 Dec 2026)
- 2012: over 634,000 metric tonnes (the record).
- 2025: around 500,000 metric tonnes.
- 21.2% lower than the record.

The bars are drawn in proportion. The season and conclusion charts are labelled "CONCEPT ILLUSTRATION" and carry no figures. The camera and dashboard images are the original assets, unmodified.
