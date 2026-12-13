# FishSpeak — "Tabiat Makan Ikan" (Scientific Documentary style, 9:16)

A remake of the vector video (`work/fishspeak_vec`) in **Scientific Documentary Motion Graphics** style.
It keeps the same VO (Rizal), script, subtitles and scene timings.

- **Output:** `output/FishSpeak_Saintifik_TabiatMakan_9x16.mp4` (1080×1920, H.264/AAC, 44.5 s, −14 LUFS)
- **VO:** `src/vo.mp3`, untouched, and the master timeline. Word timings come from `scripts/words.json` (faster-whisper) and are mapped in `remotion/src/timing.ts`.
- **Subtitles:** `scripts/make_captions.py` writes `remotion/src/captions.ts`. They use the script wording, split into 2–6 word phrases, with the spoken word highlighted.
- **Audio:** `python3 scripts/make_audio.py` builds `remotion/public/mix.wav`. It contains a synthesised score, scientific SFX and voice ducking, with loudnorm at −14 LUFS / −1.5 dBTP.
- **Render:** `cd remotion && npm run render`

## Scenes
1. **Hook.** Pellets sink toward a fish inside a HUD measuring frame, then the "SILAP TU!" slam.
2. **Benefit curve.** A concept curve rises, plateaus and drops in the "BERLEBIHAN" zone.
3. **Pond cross-section.** The fish is full; a lens zooms in on the pellets piling up on the bottom.
4. **Three effects** (water quality, stress, wasted money), shown with murky water, erratic movement and concept bars.
5. **APA? BILA? BERAPA BANYAK?** shown as HUD cards.
6. **Feeding response.** Fish rush to the surface, then slow down; a concept curve tracks it.
7. **"Lebih banyak makanan" crossed out**, replaced by a management loop (monitor, measure, schedule, review).
8. **Outro.** "Kenali akuakultur bersama FishSpeak" and the signature logo.

Every graph and indicator is labelled "ILUSTRASI KONSEP" and carries no numbers or ideal values. No products are shown, because the script is educational.
