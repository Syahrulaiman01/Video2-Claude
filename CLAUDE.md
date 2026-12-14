# Standing instructions for this repo

## Video projects
- **Always add subtitles to every video**, even when a brief says "no full subtitles" or doesn't mention them.
  Use the original script wording (not the transcription), split into short phrases (2–6 words) and timed to
  the voice-over's word timestamps; highlight the word being spoken. Keep them clear of headlines and products.
  Reference implementation: `work/fishspeak/scripts/make_captions.py` + `remotion/src/components/Subtitles.tsx`.
- **Subtitles are always bilingual (Bahasa Melayu + English)**, whether the voice-over is in Malay or English.
  - Top line: the VO language, using the original script wording, timed to the VO word timestamps, with the spoken word highlighted.
  - Bottom line: the translation, in a smaller and softer colour, shown with the same phrase. Each translated word lights up in sync with the matching spoken word: anchor it to the matching VO word and interpolate any word without a match.
  - Malay translations follow the user's casual wording: "aquaculture", "farmer", "farm", "Korang tahu tak", "Tapi", "ni".
  - Keep both lines inside one subtitle box, clear of headlines and products. Move other bottom elements, such as source notes, out of the way.
  - Reference implementation: `work/fishspeak_kri_en/scripts/make_captions.py` (`UNITS` phrase pairs + `PAIRS`/`bm_sync` word sync) and `work/fishspeak_kri_en/remotion/src/components/Subtitles.tsx`.
- **Subtitles are always bilingual (Malay + English), word-synchronised**, for every video, Malay or English.
  - Top line: the VO language, in the original script wording, with the spoken word highlighted.
  - Second line: the translation, smaller and softer, highlighted in sync with the spoken word. Each translated word is anchored to the word it translates; unmatched words are interpolated in reading order.
  - English VO: the Malay line follows the user's casual BM style ("korang", "farmer", "farm", "aquaculture", "Tapi", "ni"), using the user's own BM script wording where one exists.
  - Malay VO: the English line is a clear, natural translation.
  - Keep the translation phrase-for-phrase with the top line (same 2–6 word units).
  - Reference implementation: `work/fishspeak_kri_en/scripts/make_captions.py` (`UNITS`, `PAIRS`, `bm_sync`) + `work/fishspeak_kri_en/remotion/src/components/Subtitles.tsx`.
