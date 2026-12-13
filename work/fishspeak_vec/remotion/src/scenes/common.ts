import { interpolateColors } from "remotion";
import { PondPalette } from "../components/PondScene";

/** Blend two pond palettes. */
export const mixPalette = (a: PondPalette, b: PondPalette, p: number): PondPalette => {
  const out = { ...a };
  (Object.keys(a) as (keyof PondPalette)[]).forEach((k) => {
    if (k === "lightOpacity") out.lightOpacity = a.lightOpacity + (b.lightOpacity - a.lightOpacity) * p;
    else (out as Record<string, unknown>)[k] = interpolateColors(p, [0, 1], [a[k] as string, b[k] as string]);
  });
  return out;
};

/** Walk a list of [time, palette] keys with smooth blends of `blend` seconds. */
export const paletteAt = (t: number, keys: [number, PondPalette][], blend = 0.5): PondPalette => {
  let pal = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [k, p] = keys[i];
    if (t >= k + blend) pal = p;
    else if (t > k) {
      const q = (t - k) / blend;
      const e = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      pal = mixPalette(pal, p, e);
    }
  }
  return pal;
};
