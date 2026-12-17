import { continueRender, delayRender, staticFile } from "remotion";

/** Fredoka (SIL OFL, from @fontsource/fredoka): the rounded toon headline font. Loaded before any frame renders. */
export const TOON = "'Fredoka', 'Inter', sans-serif";
const h = delayRender("fredoka");
Promise.all(
  [500, 600, 700].map((w) => {
    const f = new FontFace("Fredoka", `url(${staticFile(`fonts/fredoka-latin-${w}-normal.woff2`)}) format('woff2')`, { weight: String(w) });
    return f.load().then((ff) => document.fonts.add(ff));
  }),
).then(() => continueRender(h), () => continueRender(h));
