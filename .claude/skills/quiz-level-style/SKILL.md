---
name: quiz-level-style
description: >-
  "Quiz Level Style" (gaya quiz): the user's locked style for AMINA Islamic knowledge QUIZ videos on a voice-over
  (Dec 2026, from a TikTok "Level 1–7" quiz reference). A hook on a climbing path of numbered arches with the glowing
  faceless figure, then LEVEL 1…N: an illustrated theme background per level, a LEVEL pill + progress dots, a
  "LEVEL N" title sweep, a dark question card with word-timed text (current word underlined, key words orange),
  A–D answer pills sliding in, a 3-2-1 ring timer with ticks, then the right answer turns green with a ✓ and a
  big answer caption with an optional Arabic badge and source. A mid-video hook back on the path, a "?/N" score
  CTA, then the official AMINA outro. 9:16, Remotion. Use whenever the user asks for a quiz / kuiz / "soalan
  level", "teka", "uji ilmu", "berapa markah anda", "gaya quiz", "macam video quiz tu", or any quiz content,
  even without naming the style.
---

# Quiz Level Style

Locked on 13 Dec 2026, from the user's reference (a 117 s TikTok "Level 1–7" quiz). The style was drawn fresh in our own look: it reuses the glowing faceless figure and the flat-vector kit from `vector-kinetic-style`. Never copy the reference's questions, art, watermark or brand.

- `template/` is the working build. It was verified with a 5-level sample (`scripts/quiz_src.json`, sample questions only) and a demo render (`work/quizdemo/output/Quiz_Demo_9x16.mp4`).
- **The first real quiz video the user approves becomes the reference.** Note in this file anything they change.

## Locked identity

| Layer | Rule |
|---|---|
| Structure | Hook on the **Path** (numbered arches climbing into mist, the figure walking), then Level 1…N, then a **mid hook** on the Path after about 60 % of the levels, with arches lit up to the current level. Then the **CTA** on the Path: a "?/N" speech bubble and "Tulis skor anda di komen… cabar kawan", then the AMINA outro |
| Level screen | Theme background in the top 60 % (`THEMES` in `Themes.tsx`: book, night, sea, desert, clouds, garden, forest; add more as needed). Top-left: a **LEVEL n** pill (gold border) with progress dots (gold for done, orange glowing for current). A big **LEVEL n** sweep title until the question starts |
| Question card | Dark glass card (`rgba(14,14,22,0.88)`, radius 28) at top 920. Jakarta 800 at 52/46 px. Words light up on their VO time, the current word gets an orange underline, and `*key*` words are orange `#ff9a3c` |
| Options | Four pills, A–D, at top 1180 + i×92, each with a gold letter disc. They slide in one by one (0.2 s apart) right after the question is read |
| Timer | A ring timer at top 760: the number 3/2/1 on each spoken count, an orange ring (red on 1) that drains, a pulse and a clock tick |
| Reveal | The correct pill turns green `#2fbf71` with a white ✓ and the others dim to 38 %. A light flash. A big answer caption at top 300 (76 px, word-timed). An optional Arabic badge (Amiri on cream) and a source line in teal |
| Audio | The VO, gain only. The music is original: synthesised, curious and upbeat (110 BPM marimba plucks, soft kick, shaker, pad), dropping to a tense pulse during each 3-2-1. Ticks on the counts, a ding on each reveal, a whoosh on each level, a riser into the last level, and the outro chime. −14 LUFS |
| End | The AMINA outro (`Outro.tsx`, with `head` and `sub` props, e.g. "UJI ILMU / AGAMA ANDA"). AMINA appears only in the outro. Never "AMINA AI" |

## Content rules (must)

- **Facts must be correct.** Only use questions with a clear, verifiable answer: from the Quran (with surah and ayah) or a sahih hadith (with collection and number). Avoid disputed or weak-hadith "facts". If unsure, tell the user and leave it out.
- **Never invent Arabic.** Show Arabic only when certain, such as a single word or name, or when the user supplied it. Ask for an ustaz check before upload.
- **Plausible wrong options:** they should be plausible but not misleading. Never put a prophet's or a companion's name in a mocking context.
- **Spelling:** Malay spelling on screen should be correct ("al-Quran", "Nabi ﷺ"). Write the options the way they are spoken.
- **Break pattern:** use new questions, a new theme order and a new hook line for every video.

## Workflow

1. **Script:** if the user sends only a topic, draft the quiz first. Write a hook, N questions (5–7), 4 options each with one correct answer, a mid hook, a CTA and the outro line. Get approval. They then record the VO, reading per level: "Level n. <question> Tiga, dua, satu. <answer + short explanation>."
2. **Set up:**
   1. Copy `template/rm` and `template/scripts` into `work/<proj>/`.
   2. Run `cp -al work/quizdemo/rm/node_modules work/<proj>/rm/`.
   3. Convert the VO: `ffmpeg -i vo.mp3 -ar 48000 -ac 2 assets/vo_src.wav`.
3. **Transcribe:**
   1. Make a 16 kHz mono copy: `ffmpeg -i vo.mp3 -ac 1 -ar 16000 scripts/vo16k.wav`.
   2. Run `python3 scripts/transcribe.py scripts/vo16k.wav scripts/words_raw.json`.
4. **Write `scripts/quiz_src.json`** with the exact spoken text:
   - `hook[]`
   - `levels[]`, each with `theme`, `say`, `q`, `opts`, `correct` (0–3), `count`, `ans`, `ar`, `ref`
   - `mid {after, lines}`
   - `cta[]`
   - `outroVO`
   - `outroHead` and `outroSub`

   Mark highlight words with `*…*`.
5. **Align:** `python3 scripts/build_quiz.py` matches every word to the transcript with fuzzy matching, and interpolates any misses. It writes `rm/src/quiz.json` and `timing.json`, and prints each level's start, question, count, reveal and end times. Check them. Use `--synthetic` to preview without a VO.
6. **Stills check:**
   1. Run `bash .claude/skills/vector-kinetic-style/template/scripts/stills.sh work/<proj> <out> …` for each level start, question, count and reveal moment.
   2. Run `sheet.py` on the output folder.
   3. Look for: long questions overflowing the card (keep questions to 15 words or fewer, and options short), and the answer caption colliding with theme art (move the theme's moon or sun).
7. **Storyboard:** use the `storyboard-frames` skill before the full render, unless the user says just do it.
8. **Audio:** run `python3 scripts/make_audio.py`.
9. **Render:** `cd rm && npx remotion render src/index.ts QuizVideo out/raw.mp4 --browser-executable=… --crf=18`.
10. **Finish:** run the `qa.py` pop/static check, do the final x264 encode (same flags as `vector-kinetic-style`), then commit, push and send the file.

## Gotchas

- `Outro.tsx` already has a local variable named `h1`, so the headline props are called `head` and `sub`.
- Path arches: `k = 0.72^i`, with the base at `300 + 950k`, so the path climbs and the numbers stack upward. Clouds stay above y 500 so they don't hide the arches.
- Answer text sits at top 300 to 560. Keep theme moons and suns at y 560 or lower, or off to the side.
- Synthetic timing makes the last answer short. With a real VO, every level ends when the next "Level" word is spoken.
