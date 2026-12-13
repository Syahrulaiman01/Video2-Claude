---
name: vector-kinetic-style
description: >-
  "Vector Kinetic Style" (gaya vektor): the user's locked style for AMINA Islamic reminder videos on a supplied
  voice-over (first built for "Ujian Tanda Kasih Allah", Dec 2026, approved "Terbaik vektor"). Flat-vector
  illustrated metaphor scenes with ONE glowing white faceless protagonist who carries through every scene, slow
  camera pushes/pans, mood colour by scene (night blue for pain, dusk orange for journey, gold light for hope),
  and a top text block: the spoken Malay line word-timed with red (pain) and gold (hope) keywords, then the
  Arabic text and its source. Soft original piano score, rain ambience, official AMINA outro. 9:16, Remotion.
  Use whenever the user says "gaya vektor", "style vektor", "vector", "macam video Ujian tu", "watak bercahaya",
  "style noorkinetic / graphic motion macam video TikTok tu", or sends a VO + script for an Islamic reminder and
  asks for "graphic motion + vektor", even without naming it.
---

# Vector Kinetic Style

First built for **"Ujian Tanda Kasih Allah"** (`work/ujian/`, 13 Dec 2026): 81.6 s, 11 scenes plus the AMINA outro, on an ElevenLabs VO ("Zain"). The user approved it with "Terbaik vektor". The style was inspired by a TikTok flat-vector reminder reference. Everything is drawn fresh in code: never copy a reference's scenes, watermark or brand.

What changes per video and what stays locked:
- **Per video:** the VO, the scenes (one visual metaphor per idea), the on-screen lines and keywords, the Arabic texts and references, and the score's sections.
- **Locked:** the identity below, the components in `template/rm/src/` and the AMINA outro.

## Locked identity

| Layer | Rule |
|---|---|
| Protagonist | One glowing white faceless figure (`Figure` in `fig.tsx`), posed by joint angles. It has a white glow (drop-shadow) and an optional golden heart in its chest (`heart` prop) for faith, steadiness or reward. Others are dim blue silhouettes (`glow={0}`). Helpers and kindness are warm cream `#ffe6b0`. Never a face, never a depiction of prophets, and never anything that represents Allah: light from above (`Spot`, `Glow`) is a metaphor for care, not a depiction |
| Art | Flat vector: gradient skies (`Grad`, oversized so camera moves never show an edge), layered ridges, city skylines with lit windows, rain, trees, lamps, flowers that bloom, building cut-aways, a river with stones, and a floating island with a gate of light. Deterministic only (`rand(i)`), never `Math.random` |
| Colour by mood | Pain is night navy `#0b1230`→`#2a3a66` with rain. Journey and effort are dusk `#5a4a7e`→`#e0907a`→`#f7c07e`. Hope and reward are gold and cream `#ffe6b8` with `Dust` and beams |
| Motion | Each scene has a slow camera (`Cam`, push 1.0→1.12 or a pull-back reveal) and eased pose changes (`poseAt`, `breathe`). Crossfades are 0.5–0.6 s. Opacity is clamped to 0.999 with `isolation: isolate`, to avoid a one-frame compositing snap. Objects ease in with no bouncy overshoot |
| Top text | The spoken line goes at the top (top 170), in Jakarta 800 at 54 px (48 px if longer than 14 words). Words light up on their VO time (0.3 → 1 opacity). Red `#ff6b6b` marks pain words and gold `#ffc94a` marks hope words. Below it goes the Arabic (Amiri, 50 px, cream) and the source (Jakarta 28 px, teal `#8fe3d0`). A dark scrim sits behind the top 36 %. No bottom subtitles |
| Layout | Key action sits between screen y 700 and 1450. Ground is around y 1330 in world space (`Cam` defaults to `sy = cy + 90`). Nothing important goes under y 1600 (TikTok UI) or above y 150 |
| Audio | The VO with gain only: never cut, shortened or sped up. The score is an original synthesised soft piano (arpeggios, bass and a sparse melody) with a pad, at 72 BPM: Am F C G for pain, F G Em Am for the turn, and C G Am F for hope. It sits about 17 dB under the voice and ducks 4.5 dB. Rain ambience plays only while rain is on screen. SFX are soft: thunder, whooshes on scene changes, thuds, shimmer on light or reward moments, and the outro chime. Loudness is −14 LUFS / −1.5 dBTP |
| End | The official AMINA outro (`Outro.tsx`): logo, Cikgu Amina, Noori, store badges, a "JOM MUAT TURUN AMINA" CTA and the tagline. Adjust its headline to match the VO's closing line. AMINA appears **only** in the outro, never in the reminder itself. Never "AMINA AI" |

## Content rules (must)

- **Arabic and references:**
  - Never invent hadith, ayat or Arabic.
  - Show Arabic only for texts you are certain of, or ones the user supplied.
  - Tell the user it should be checked by an ustaz.
  - Label summaries as "maksud" or "maksud ringkas", and use "Rujuk maksud:" when only a reference is shown.
- **Correct over-claims in scripts.** For example, "orang yang tak diuji ialah yang Allah murka" goes too far. Never imply that hardship means Allah's hatred, or that wealth means His approval.
- **Spelling:** use correct Malay spelling on screen, such as "meredai" and "agama-Mu", and write ﷺ for "SAW".
- **Break pattern:** every video gets new metaphors and a new scene order. Keep the identity, not the scenes.

## Workflow

1. **Set up:**
   1. Copy `template/rm` and `template/scripts` into `work/<proj>/`.
   2. Hard-link `node_modules` from an existing project: `cp -al work/ujian/rm/node_modules work/<proj>/rm/`.
   3. Rename the composition id in `Root.tsx`.
2. **VO:**
   1. `ffmpeg -i vo.mp3 -ar 48000 -ac 2 assets/vo_src.wav`
   2. Make a 16 kHz mono copy: `ffmpeg -i vo.mp3 -ac 1 -ar 16000 scripts/vo16k.wav`
   3. `python3 scripts/transcribe.py scripts/vo16k.wav scripts/words_raw.json` (faster-whisper large-v3, `ms`).
   4. If the source audio is English, use `language="en"`.
3. **Lines:** edit `PH` in `scripts/make_lines.py`.
   - Use the user's exact script, split into on-screen phrases. Wrap hope words in `*…*` and pain words in `!…!`.
   - Run it. It must print no `MISMATCH`, and it writes `rm/src/lines.json`.
4. **Plan scenes:** one scene per idea or sentence group, each starting at a sentence start.
   - Put the cut times in `timing.json` (`s2…sN`, `outro`, `nak`, `jom`, `amina`, `chime`, `END` ≈ VO end + 1.5 s).
   - Put the Arabic and its sources in `REFS` in `Text.tsx`, as `[start, end, arabic or "", source]`.
5. **Build scenes** in `Scenes.tsx`.
   - The approved file is a worked example: replace the scene bodies and reuse the helpers (`Cam`, `kf`, `poseAt`, `breathe`, `flash`, `Bolt`) and everything in `env.tsx` and `fig.tsx`.
   - List the scenes in `SC` in `Video.tsx`.
   - Add new props to `env.tsx` when a metaphor needs them.
6. **Check stills:**
   1. Run `scripts/stills.sh work/<proj> <out> 3 8 15 …`.
   2. Run `python3 scripts/sheet.py <out> sheet.jpg 6`, then look at the sheet.
   3. Look for: a figure floating (seated with no seat), props not attached to hands, text overlapping a moon or orbs, exposed edges after camera moves, empty frames.
7. **Storyboard:** follow the `storyboard-frames` skill before the full render. Skip it only when the user explicitly says to just produce it ("hasilkan", "buat terus").
8. **Audio:** edit the scene keys and SFX times in `scripts/make_audio.py`, then run it. It writes `rm/public/mix.wav` and prints the loudness.
9. **Render** (about 5 min for 80 s):
   `npx remotion render src/index.ts <Id> out/raw.mp4 --browser-executable=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/*/ | head -1)chrome-headless-shell --log=error --crf=18`
10. **QA:**
    - Run `python3 scripts/qa.py out/raw.mp4`. Every `POP` must be explained, and there must be no `STATIC` runs.
    - Check loudness with `ebur128`.
11. **Final encode:**
    `ffmpeg -i out/raw.mp4 -c:v libx264 -preset slow -crf 18 -maxrate 10M -bufsize 20M -profile:v high -level 4.0 -pix_fmt yuv420p -vf "scale=in_range=full:out_range=tv" -color_range tv -g 30 -keyint_min 30 -sc_threshold 0 -c:a aac -b:a 192k -ar 48000 -movflags +faststart output/<Name>_9x16.mp4`
12. **Deliver:** commit, push and send the file. Give the user a scene-by-scene table plus the references list, with the ustaz-check note.

## Pose cheat-sheet (`fig.tsx`)

- **Angles:** angles are measured from straight down, and + means forward. `hip` is the height above the ground in units; the figure is about 200 units tall.
- **Poses:** `P.stand`, `sad`, `sit`, `sitSad`, `kneelDua`, `push`, `carry` (arms up, for a load on top), `reach`, `stop`, `firm`, `cry` (seated, hands to face) and `joy`.
- **Walking:** `walk(phase, stride)`.
- **Blending:** blend poses with `lerpPose(a, b, k)`, and over time with `poseAt(t, [[time, pose], …])`.
- **Seated poses** need a bench, step or stool drawn under the hip.
- **Something held overhead** goes at `hand ≈ y − (hip + 64 + 66) × h/200`.

## Known gotchas

- Chrome snaps one frame when opacity reaches exactly 1. Always use `Math.min(0.999, o)` together with `isolation: "isolate"`.
- Wrap wide props such as `River` and `Ground` in a positioned div for multi-zone pans. Their own `left` is relative to the world origin.
- `Grad` and `Ground` are oversized on purpose. Scenes drawn in raw 1080 px divs still need the root background colour to match.
- The Whisper transcript splits "bertubi -tubi" and "Masing -masing" into two words each. `make_lines.py` joins tokens until they match.
