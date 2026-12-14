# Standing instructions for this repo

## Video projects
- **Always add subtitles to every video**, even when a brief says "no full subtitles" or doesn't mention them.
  Use the original script wording (not the transcription), split into short phrases (2–6 words) and timed to
  the voice-over's word timestamps; highlight the word being spoken. Keep them clear of headlines and products.
  Reference implementation: `work/fishspeak/scripts/make_captions.py` + `remotion/src/components/Subtitles.tsx`.
- **Subtitles are always bilingual (English + Bahasa Melayu)**, whether the voice-over is in Malay or English.
  - **English is always the top line and Malay always the bottom line**, whatever the VO language. This is the user's fixed preference.
  - The top (English) line is the larger one. The bottom (Malay) line is smaller and in a softer colour. Both show the same phrase.
  - The line in the VO language uses the original script wording on the VO word timestamps. For an English VO that is the top line; for a Malay VO it is the bottom line.
  - The other line is the translation, with each word lit in sync with the matching spoken word. Anchor each translated word to the word it translates, and interpolate words without a match in reading order.
  - Highlight the word being spoken on both lines.
  - Malay text follows the user's casual wording: "aquaculture", "farmer", "farm", "Korang tahu tak", "Tapi", "ni". Use the user's own BM script wording where one exists. English text is a clear, natural translation when the VO is Malay.
  - Keep the translation phrase-for-phrase with the VO line (same 2–6 word units).
  - Keep both lines inside one subtitle box, clear of headlines and products. Move other bottom elements, such as source notes, out of the way.
  - Reference implementation: `work/fishspeak_kri_en/scripts/make_captions.py` (`UNITS` phrase pairs + `PAIRS`/`bm_sync` word sync) and `work/fishspeak_kri_en/remotion/src/components/Subtitles.tsx`. For a Malay VO, swap the roles: time the Malay words from the VO and anchor the English words to them, keeping English on top.
