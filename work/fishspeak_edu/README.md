# FishSpeak – "Air Nampak Bersih, Belum Tentu Ikan Sihat" (edukasi, 9:16, VO Rizal)

1080 × 1920 · 30 fps · 46.5 s (VO 43.2 s + logo hold) · H.264 + AAC · −14 LUFS · Remotion 4 + React + TypeScript

Output: `output/FishSpeak_Edu_AirNampakBersih_9x16.mp4`

## Rebuild
```bash
python3 scripts/make_captions.py       # script wording + VO word timings → remotion/src/captions.ts
python3 scripts/make_audio.py          # VO (unchanged) + synthesised music + SFX → remotion/public/mix.wav
cd remotion && npm run render          # node_modules is a symlink to ../../fishspeak/remotion/node_modules
```

## Timeline
| # | Time (s) | On screen |
|---|---|---|
| 1 | 0–4.4 | Calm, clear pond, AIR NAMPAK BERSIH? → plunge under the surface (1.27) → fish + concept layers → BELUM TENTU IKAN SIHAT! (2.6, impact) |
| 2 | 4.1–8.9 | Pond cross-section; scan reveals oxygen / temperature / pH / monitoring symbols; magnifying lens; APA YANG MATA TAK NAMPAK? |
| 3 | 8.6–16.3 | OKSIGEN TERLARUT (O₂ molecules) → TAHAP pH (0–14 scale) → SUHU AIR (thermometer, warm/cool layers) → KUALITI AIR around the fish → KESIHATAN & TUMBESARAN IKAN |
| 4 | 16.0–20.8 | Split screen: Kolam A / Kolam B both "nampak jernih" → camera goes under → different illustrative condition bars (no values) → AIR JERNIH ≠ KUALITI AIR YANG BAIK |
| 5 | 20.5–26.1 | Farmer at the pond's edge, line of sight to the surface only; scan lifts the veil → PEMERHATIAN + DATA |
| 6 | 25.8–31.4 | Digital space: pond → original Water Quality Camera → original dashboard screenshot, zoom + highlight on its Water Analysis panel; FAHAMI KOLAM MELALUI DATA. |
| 7 | 31.1–37.4 | Network pond → monitoring → dashboard (laptop) → farmer; PANTAU. FAHAMI. BUAT KEPUTUSAN. |
| 8 | 37.0–46.5 | Up through bubbles into navy; KENALI AKUAKULTUR, BERSAMA FISHSPEAK; signature outro: logo, Teman Digital Untuk Farm Anda., Powered by Pacton Technologies |

## Accuracy notes
- Every scientific animation carries an "ILUSTRASI KONSEP" tag; pond A/B bars are marked "BUKAN BACAAN SEBENAR" and have no values.
- No target/ideal values are shown (they depend on species and farming system). The pH scale is the standard 0–14 scale; its pointer is illustrative.
- The dashboard is the original screenshot, only zoomed and outlined; nothing was added to or changed in it.
- The camera is shown as part of monitoring; no claim is made that it measures every parameter on its own.
- Subtitles: script wording ("akuakultur", "okey") on the VO word timings; key words stay cyan once spoken.
- No Pacton artwork was supplied, so the credit is set as text; the logo sits on a white brand plate, unchanged.
