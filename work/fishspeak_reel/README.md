# FishSpeak · Shoot Day Reel (9:16, TikTok / IG Reels)

Music-only highlight of the shoot day, built from the Drive folder (videos + photos) plus scenery-only drone shots
from `work/pacton_mpc`. 125 BPM: every cut is on a beat (12 frames at 25 fps).

- `scripts/fetch.sh` — download the footage listed in `scripts/files.tsv` into `raw/` (gitignored).
- `scripts/build.py` — edit list (sections of beats), pre-renders every shot to 1080×1920 in `proxy/shots/`, writes `remotion/src/timeline.ts`.
- `scripts/make_audio.py` — synthesised future-house score, −14 LUFS / −1.5 dBTP → `remotion/public/mix.wav`.
- `remotion/` — captions (EN top / BM bottom), logo slam, photo burst, 17% → 1% figure, end card with the original logos.

Render: `cd remotion && npm run render` → `output/FishSpeak_ShootDay_Reel_9x16.mp4`.
