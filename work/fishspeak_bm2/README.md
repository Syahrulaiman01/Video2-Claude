# FishSpeak – Brand awareness video, Bahasa Melayu v2 (9:16, VO Daud)

1080 × 1920 · 30 fps · 51.5 s (VO 48.9 s + logo hold) · H.264 + AAC · −14 LUFS · Remotion 4 + React + TypeScript

Output: `output/FishSpeak_BrandAwareness_BM_9x16_v2.mp4`

## Rebuild
```bash
python3 scripts/make_captions.py       # script wording + VO word timings → remotion/src/captions.ts
python3 scripts/make_audio.py          # VO (unchanged) + synthesised score + SFX → remotion/public/mix.wav
cd remotion && npm run render          # node_modules is a symlink to ../../fishspeak/remotion/node_modules
node stills.mjs <dir> 1.0 5.0 ...      # preview stills
```

## Timeline (word timings from the supplied VO, faster-whisper large-v3)
| # | Time (s) | On screen |
|---|---|---|
| 1 | 0–4.3 | Split: weekend + flipping calendar (top) vs farm running 24 jam (bottom); KITA BOLEH CUTI. → full-screen FARM TAK PERNAH CUTI! (2.86, impact) |
| 2 | 3.9–10.3 | Same pond at dawn → Hari Raya (bunting, ketupat) → hujan lebat (thunder on "lebat"); HARI AHAD / HARI RAYA / HUJAN LEBAT; calendar + clock; FARM TETAP KENA JAGA. |
| 3 | 9.9–19.0 | Family dinner, question marks; three stacked cards that each expand full screen: IKAN DAH MAKAN? (Auto Feeder) · AIR KOLAM OKEY? (Water Quality Camera) · FARM ADA MASALAH? (night farm monitoring) |
| 4 | 18.6–21.6 | Farmer at dusk; BUKAN SEKADAR KERJA. → INI TANGGUNGJAWAB. |
| 5 | 20.6–29.0 | Scan line turns it digital; everyday-tech network; DUNIA DAH DIGITAL. → KENAPA TIDAK AKUAKULTUR?; farm node joins |
| 6 | 28.4–31.2 | Ripple to navy; logo upper-middle; KENALI FISHSPEAK; Teknologi Untuk Akuakultur; products floating |
| 7 | 30.8–36.3 | Farmer (top) + Camera / Auto Feeder / Dashboard / WhatsApp Bot (bottom); PENGALAMAN FARMER + TEKNOLOGI PINTAR, joined |
| 8 | 35.8–46.1 | Farm with data network; MASA DEPAN AKUAKULTUR; BUKAN SEKADAR HASIL.; URUS DENGAN LEBIH BIJAK. word by word (impact on BIJAK) |
| 9 | 45.6–51.5 | Navy outro: logo, Teman Digital Untuk Farm Anda., Powered by Pacton Technologies |

## Notes
- Important content stays inside y 220–1400 and away from the right-side buttons; subtitles sit at y ≈ 1440.
- "okey" follows the DBP spelling (brief wrote "OKAY").
- Lifestyle scenes are illustrated (no footage supplied); Pacton is set as text; the logo sits on a white brand plate, unchanged.
- Product images are the original cut-outs; no readings or claims were added.
