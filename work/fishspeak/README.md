# FishSpeak – Brand awareness video (9:16)

1080 × 1920 · 30 fps · 48.0 s (VO 46.0 s + 2.4 s logo hold) · H.264 + AAC · Remotion 4 + React + TypeScript

Output: `output/FishSpeak_BrandAwareness_9x16.mp4`

## Rebuild

```bash
python3 scripts/prep_assets.py      # crops products/logo from the supplied images → remotion/public
python3 scripts/make_captions.py    # subtitles: original script wording + VO word timings → remotion/src/captions.ts
python3 scripts/make_audio.py       # VO + synthesised score + SFX → remotion/public/mix.wav (−14 LUFS)
cd remotion && npm install && npm run render
```
Preview: `cd remotion && npm run studio`.

## Timeline (word timestamps from the supplied VO, faster-whisper large-v3)

| # | Time (s) | VO | On screen |
|---|---|---|---|
| 01 Hook | 0.0–5.35 | Orang nampak bela ikan ni macam senang kan? Bagi makan, tunggu besar, lepas tu jual. | Push-in on pond, BELA IKAN / SENANG? slam; BAGI MAKAN (2.4) → TUNGGU BESAR (3.6) → JUAL (5.0) pop; freeze + tape-stop at 5.35 |
| 02 Reality | 5.35–9.8 | Tapi orang yang ada farm je tahu macam mana penatnya. | SENANG? struck through, deep-blue parallax pond, REALITINYA / TAK SEMUDAH ITU. (7.08), burden chips |
| 03 Routine | 9.6–18.6 | Pagi-pagi … Tengah hari … Malam … | Clock + day rail; PAGI — CHECK KOLAM (9.8, droplets, water icons); TENGAH HARI — URUS MAKANAN (11.8, pellets, feeding plan); MALAM — MASIH FIKIR FARM (14.3, moon, house, thought bubbles) |
| 04 Barrier | 18.4–23.7 | Kadang-kadang bukan tak nak guna teknologi, cuma tak tahu nak mula dari mana. | Scattered notebook/spreadsheet/calculator/records/device/phone; TEKNOLOGI? (20.6); NAK MULA DARI MANA? (21.8); magnetic snap + scan (22.6) |
| 05 Reveal | 23.7–26.3 | Sebab tu adanya FishSpeak. | Water-ripple wipe (23.7), original logo (24.4), shine + rings on "FishSpeak" (25.04), product nodes orbit |
| 06 Ecosystem | 26.0–32.8 | Kami nak bantu farmer pantau keadaan air, urus pemberian makanan dan rekod farm … | Bento grid: Camera (26.7) · Auto Feeder (28.2) · Feeding Tray (29.2) · Dashboard (30.0) · WhatsApp Bot (30.6); PANTAU KEADAAN AIR / URUS PEMBERIAN MAKANAN / REKOD OPERASI FARM; highlights on the original screens (31.1) |
| 07 One step | 32.4–37.7 | Tak perlu ubah semuanya … satu langkah kecil pun dah cukup. | Notebook morphs into the real dashboard screenshot (33.4); MULA DENGAN SATU LANGKAH. (35.1); 3-step path, step 1 ticked on "cukup" |
| 08 Message | 37.6–43.0 | Sebab teknologi sepatutnya memudahkan kerja kita, bukan menambah kerja. | MENAMBAH KERJA? dissolves → MEMUDAHKAN KERJA. (39.7); BUKAN MENAMBAH KERJA struck (41.6) |
| 09 Outro | 42.7–48.0 | FishSpeak. Teman digital untuk farm anda. | Drop → ripple → original logo (42.9), Teman Digital Untuk Farm Anda (43.6), Powered by Pacton Technologies, hold, fade to white |

## Reusable components (`remotion/src/components`)
`theme.ts` (brand colours, easing, safe area) · `KineticText` / `Kicker` · `GlassCard` / `ProductCard` · bento grid + `Connectors` / `Node` ·
`DayTimeline` + `AnalogClock` · `RippleReveal` / `RippleRings` · `RegionHighlight` (dashboard + chat highlights) · `PondScene` · `Particles` · `Icons` ·
`Subtitles` (navy pill above the bottom UI zone, spoken word lit cyan) · `SignatureOutro` (reuse unchanged at the end of future FishSpeak videos).

## Asset notes
- Products, dashboard and WhatsApp chat are cropped from the supplied lineup image (only source available); only the white
  background around each product was made transparent. No product, screen or reading was redrawn or altered.
- Logo: `src/logo_v2.webp` (supplied on white). Cropped to the artwork; only the outer white background was made transparent.
  Colours, type and proportions are untouched. In the dark reveal scene it sits on a white brand plate.
- No farm photography was supplied, so pond/farm scenes are illustrated (`PondScene`). To use real photos, swap the
  `<PondScene>` in scenes 01–03 for an `<Img>` with the same push-in/parallax transforms.
- Music and SFX are synthesised in code (`scripts/make_audio.py`); the VO is the supplied file, level-matched only.
