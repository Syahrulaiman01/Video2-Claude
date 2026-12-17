import { VO } from "./timing";
import { lerp, mix, track } from "./components/kf";

/** Time-of-day looks for the one persistent world. */
export type Look = { top: string; bot: string; tint: string; tintA: number; stars: number; sun: number; moon: number; fog: number; rain: number; heat: number };
const L = (top: string, bot: string, tint: string, tintA: number, o: Partial<Look> = {}): Look => ({ top, bot, tint, tintA, stars: 0, sun: 0, moon: 0, fog: 0, rain: 0, heat: 0, ...o });
export const LOOKS = {
  dusk: L("#2E2A6B", "#FF9F7A", "#3A2470", 0.28, { stars: 0.3 }),
  day: L("#4FC3F0", "#D6F4FF", "#000000", 0, { sun: 1 }),
  night: L("#081232", "#1D3263", "#0A1A4A", 0.55, { stars: 1, moon: 1 }),
  predawn: L("#10204A", "#5A6FAE", "#1A2A66", 0.42, { stars: 0.5, moon: 0.4 }),
  hot: L("#FF9F3A", "#FFE7A0", "#FF8A00", 0.12, { sun: 1, heat: 1 }),
  rain: L("#4E5D73", "#98A6B8", "#3A4A66", 0.32, { rain: 1 }),
  mist: L("#B8C8DA", "#F6E7E1", "#7D8DA8", 0.16, { fog: 1 }),
  morning: L("#6CCBF5", "#FFF0D2", "#000000", 0, { sun: 0.8 }),
};
const blendLook = (a: Look, b: Look, p: number): Look => ({
  top: mix(a.top, b.top, p), bot: mix(a.bot, b.bot, p), tint: mix(a.tint, b.tint, p), tintA: lerp(a.tintA, b.tintA, p),
  stars: lerp(a.stars, b.stars, p), sun: lerp(a.sun, b.sun, p), moon: lerp(a.moon, b.moon, p), fog: lerp(a.fog, b.fog, p),
  rain: lerp(a.rain, b.rain, p), heat: lerp(a.heat, b.heat, p),
});
const S = (t: number, d: number, v: Look) => ({ t, d, v });
const KEYS = [
  S(0, 0, LOOKS.dusk),
  S(VO.kolam1 - 0.2, 0.8, LOOKS.day),
  S(VO.malam2 - 0.15, 0.9, LOOKS.night),
  S(VO.subuh1 - 0.3, 0.8, LOOKS.predawn),
  S(VO.lepas1 - 0.2, 0.8, LOOKS.day),
  S(VO.panas - 0.2, 0.6, LOOKS.hot),
  S(VO.hujan - 0.35, 0.7, LOOKS.rain),
  S(VO.satu1 - 0.2, 0.9, LOOKS.mist),
  S(VO.malam3 - 0.15, 0.6, LOOKS.night),
  S(VO.jadi6 - 0.2, 1.0, LOOKS.morning),
  S(VO.satu7 - 0.2, 0.8, LOOKS.day),
];
export const lookAt = (t: number) => track(t, KEYS, blendLook);

/** Concept oxygen level 0..1 (illustration only, not a reading). */
export const oxyAt = (t: number) =>
  track(
    t,
    [
      { t: 0, d: 0, v: 0.6 },
      { t: VO.alga1, d: 1.6, v: 0.95 },
      { t: VO.malam2, d: 3.4, v: 0.5 },
      { t: VO.subuh1, d: 2.2, v: 0.14 },
      { t: VO.hidupkan + 0.4, d: 2.4, v: 0.9 },
      { t: VO.lepas1, d: 1.0, v: 0.7 },
      { t: VO.malam3, d: 1.5, v: 0.25 },
      { t: VO.jadi6, d: 2.0, v: 0.8 },
    ],
    lerp,
  );

/** Is the aerator spinning? */
export const aeratorOn = (t: number) => (t >= VO.hidupkan && t < VO.lepas1 + 0.6) || t >= VO.sempat + 0.3;
