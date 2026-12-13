# FishSpeak – "Tabiat Makan Ikan" (gaya vektor, 9:16, VO Rizal)

1080 × 1920 · 30 fps · 44.5 s (VO 41.1 s + logo hold) · H.264 + AAC · −14 LUFS · Remotion 4 + React + TypeScript

Output: `output/FishSpeak_Vektor_TabiatMakan_9x16.mp4`

## Rebuild
```bash
python3 scripts/make_captions.py       # script wording + VO word timings → remotion/src/captions.ts
python3 scripts/make_audio.py          # VO (unchanged) + synthesised marimba score + SFX → remotion/public/mix.wav
cd remotion && npm run render          # node_modules is a symlink to ../../fishspeak/remotion/node_modules
```

## Vector style kit (`remotion/src/components/Vec.tsx`)
Flat colours from the FishSpeak palette + warm accents (feed, gold, coral), 6 px navy outlines, hard offset shadows.
`VFish` (character fish with moods: happy / eager / full / stressed / calm, belly + mouth), `Pellet`, `PelletRain`,
`FlatPond`, `FlatCard`, `Stamp`, `Marker`, `Chip`, `CircleWipe`, `DotBg`.

## Timeline
| # | Time (s) | On screen |
|---|---|---|
| 1 | 0–4.5 | Fish gobbling feed and swelling; BANYAK MAKAN = CEPAT BESAR? → SILAP TU! stamp (3.5) |
| 2 | 4.3–8.7 | Circle wipe to blue; LEBIH BANYAK ≠ LEBIH BAIK; concept curve "manfaat vs jumlah makanan" with a "berlebihan" zone |
| 3 | 8.4–13.0 | Flat pond: fish says KENYANG! and turns away; uneaten feed sinks and piles up; MAKANAN TERKUMPUL |
| 4 | 12.6–19.2 | LAMA-LAMA… three cards: KUALITI AIR TERJEJAS · IKAN STRES · DUIT MAKANAN MEMBAZIR |
| 5 | 18.9–26.0 | NAK BESARKAN IKAN: APA? (✓) → BILA? (clock) → BERAPA BANYAK? (measuring cup) |
| 6 | 25.6–30.6 | Fish rush to the feed, then ease off; feeding-response meter (concept); FAHAMI TABIAT PEMAKANAN IKAN; SANGAT PENTING |
| 7 | 30.2–37.0 | "Lebih banyak makanan" struck out → card flip → PENGURUSAN LEBIH BIJAK + feeding plan (pagi / tengah hari / petang, no amounts) |
| 8 | 36.6–44.5 | Circle wipe to navy; KENALI AKUAKULTUR BERSAMA FISHSPEAK; signature outro |

## Notes
- No products are shown (the script is purely educational); the logo is the original file on its white plate.
- Concept visuals (curve, response meter) are labelled ILUSTRASI KONSEP and carry no numbers; the feeding plan shows no amounts or frequencies as rules.
- Subtitles use the script wording ("Ingat…", "akuakultur"); whisper heard "Ingatkan" and "aquaculture".
