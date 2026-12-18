import { EASE_IN_OUT, tween } from "../theme";

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mix = (a: string, b: string, p: number) => {
  const A = hex(a), B = hex(b);
  return "#" + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, "0")).join("");
};
/** Keyframed state: each key moves from the previous state to `v` over [t, t+d] (ease in-out), then holds. */
export function track<V>(t: number, keys: { t: number; d: number; v: V }[], blend: (a: V, b: V, p: number) => V): V {
  let cur = keys[0].v;
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (t < k.t) break;
    cur = blend(cur, k.v, tween(t, [k.t, k.t + k.d], [0, 1], EASE_IN_OUT));
  }
  return cur;
}
/** 0→1 between [a, a+inD] and back to 0 over [b-outD, b]. */
export const win = (t: number, a: number, b: number, inD = 0.3, outD = 0.3) =>
  Math.min(tween(t, [a, a + inD], [0, 1]), 1 - tween(t, [b - outD, b], [0, 1]));
