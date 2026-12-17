---
name: toon-explainer-style
description: >-
  "Toon Explainer Style": the user's locked style AND story flow for educational aquaculture reels (first built for
  FishSpeak "Kolam Nampak Tenang, Tapi…", Dec 2026, approved first time). Soft toon / cel-shaded 2.5D illustrated
  explainer: ONE persistent world (a diorama with a cutaway cross-section) that the camera zooms around while the time
  of day changes; white label tags with pointer lines, ✓/✗ badges, an orange keyword per headline, and every chapter
  closed by an "ITULAH ___" tag. Story: hook → setup → (problem → cause in one line of science → fix → "Itulah ___") ×3
  → mini story → solution → payoff. Casual BM ("korang"), bilingual subtitles (EN top, BM bottom). Remotion, 9:16.
  Use whenever the user says "style toon", "style macam video kolam tu", "style agrobuff", "gaya 3D kartun",
  "macam video Itulah", asks for the next educational topic in this series, or asks for an illustrated explainer.
---

# Toon Explainer Style (locked)

First built: `work/fishspeak_toon/` ("Kolam Nampak Tenang, Tapi…", 86.5 s, 9:16, Daud VO). The user said:
"lock style dan flow jalan cerita macam ni". Education comes first; the brand (FishSpeak) can be light or only at the end.

## Locked story flow (the reason the content works)
1. **Hook (≤5 s):** a calm-looking statement + a twist ("Nampak tenang… tapi malam ni ikan boleh lemas").
2. **Setup (~5 s):** the simple world in plain words ("Kolam tanah biasa. Ada air, ada ikan…").
3. **Three chapters**, each 10–15 s, labelled "BAB n · TOPIK":
   problem → cause (one line of real science, no numbers unless sourced) → **"Itulah ___"** (2–4 word name) → fix (one action).
   Open one chapter with "Korang tahu tak?".
4. **Mini story:** "Satu pagi, seorang farmer…" → the consequence (non-graphic) → "Malam tadi, takde siapa tahu…" flashback.
5. **Solution:** what solves the root cause (FishSpeak only if it truly does it; the user may also want no hard sell).
6. **Payoff line:** short and symmetrical ("Satu kolam, satu teman digital").
Script length ~190–220 words → 75–90 s VO. Write the ElevenLabs text with v3 tone tags plus a clean version.
Science must be correct and general; flag anything the user must verify. No invented readings or claims.

## Locked look
- One diorama world for the whole video: grass top face, soil front face with cel bands, water cutaway with light rays
  and glass highlights. Props stay put (tree, hut, aerator, farmer). Camera = keyframed zoom/pan (`camera.ts`).
- Time-of-day looks (`story.ts` LOOKS): dusk, day, night (stars, moon, hut window glow), predawn, hot, rain, mist, morning.
- Header zone (y 200–520): chapter chip (navy pill) + white headline card, Fredoka 700, one **orange #FF9F1C** keyword.
  "ITULAH" = orange tab over a white card with an orange border, slight tilt.
- In-world labels: white pills with a pointer line + dot, pinned to world points (`Pin`). Badges ✓ green / ✗ red with a short label.
- Concept meters say "ilustrasi" and show no numbers. Fish = toon red tilapia (`Fish.tsx`).
- Subtitles at y 1450: EN top (Fredoka 50, highlight orange), BM bottom (Inter 36, softer), per CLAUDE.md rules.
- Audio: marimba score whose mood follows the chapters (hushed hook, playful science, minor tension, sparse story,
  uplifting solution), riser + thump + chime on every "Itulah", pops on every pop-in, ambience SFX; −14 LUFS / −1.5 dBTP.

## Build (copy the template, then replace)
Copy `work/fishspeak_toon/` to a new `work/<name>/` (symlink `remotion/node_modules` to `../../fishspeak/remotion/node_modules`).
Change per video: `SCRIPT_CLEAN.txt`, `make_captions.py` UNITS + PAIRS, `gen_timing.py` CUES, `camera.ts` keys,
`story.ts` LOOKS keys, `World.tsx` props/elements for the new topic, `Overlays.tsx` timeline, `make_audio.py` cues,
DURATION_S. Pipeline order is in `work/fishspeak_toon/README.md`. Always run the storyboard gate
(`storyboard-frames` skill, `scripts/storyboard_remotion.py`) and render only after the user says ok.
