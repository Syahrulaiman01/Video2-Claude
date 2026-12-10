# FishSpeak – Brand awareness video, English (16:9)

1920 × 1080 · 30 fps · 43.0 s (VO 40.4 s + logo hold) · H.264 + AAC · −14 LUFS · Remotion 4 + React + TypeScript

Output: `output/FishSpeak_BrandAwareness_EN_16x9.mp4`

## Rebuild
```bash
python3 scripts/make_audio.py          # VO + synthesised score + SFX → remotion/public/mix.wav
cd remotion && npm run render          # node_modules is a symlink to ../../fishspeak/remotion/node_modules
```
Product images and logo are the same prepared assets as the Malay video (`work/fishspeak/scripts/prep_assets.py`).

## Timeline (word timings from the supplied VO, faster-whisper large-v3)
| # | Time (s) | VO | On screen |
|---|---|---|---|
| 1 Hook | 0–3.3 | You might get a day off, but your fish never do. | Split screen: flipping day-off calendar vs farm "always on"; THE FARM **NEVER** (1.98, impact) TAKES A DAY OFF. |
| 2 Reality | 3.3–8.8 | Weekends, public holidays, even when it's pouring outside… | Same pond through dawn → holiday bunting → storm (thunder on "pouring") → night; WEEKENDS / PUBLIC HOLIDAYS / RAIN OR SHINE; calendar + clock |
| 3 Worries | 8.8–17.7 | Sometimes, you're having dinner… Have the fish been fed? … | Warm family dinner, push-in on the farmer, rising question marks; FEEDING? (13.1) · WATER QUALITY? (14.5) · FARM CONDITION? (15.7) |
| 4 Connection | 17.7–20.3 | That's the reality of being a farmer. | Farmer at the pond's edge at dusk, reflection; MORE THAN JUST A JOB. |
| 5 Perspective | 19.9–25.5 | But in a world where almost everything has gone digital… | Scan line turns the pond digital; everyday-tech network; WHY NOT AQUACULTURE? (23.0); farm node joins (23.6) |
| 6 Reveal | 25.4–27.6 | That's why we created FishSpeak. | Ripple into deep navy, original logo on a white brand plate, MEET FISHSPEAK, Your Digital Farming Companion; original products floating in depth |
| 7 Support | 27.4–31.7 | Not to replace a farmer's experience, but to support it with technology. | Farmer feeding the pond ↔ Camera / Auto Feeder / Dashboard / WhatsApp Bot cards with data links; HUMAN EXPERIENCE. + SMART TECHNOLOGY. |
| 8 Future | 31.5–37.5 | Because the future of aquaculture… It's about farming smarter. | Farm landscape with a growing data network; THE FUTURE OF AQUACULTURE; FARM SMARTER. (35.4, impact) |
| 9 Outro | 37.5–43 | FishSpeak. Your digital farming companion. | Navy, ripples, light trails, logo, tagline, Powered by Pacton Technologies, hold, fade |

## Notes
- Subtitles: `scripts/make_captions.py` (script wording + VO word timings) → `remotion/src/captions.ts`, shown by `Subtitles`.
- No family/farmer footage or photos were supplied: dinner, farmer and pond scenes are illustrated.
- No Pacton Technologies artwork was supplied: "Powered by Pacton Technologies" is set as text.
- The logo artwork is made for a light background, so on navy it sits on a white brand plate; the file itself is unchanged.
- Product images are cut from the supplied lineup image; nothing was redrawn, and no readings or claims were added.
