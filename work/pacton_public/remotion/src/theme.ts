import { Easing, interpolate } from "remotion";
import { END, FPS as TL_FPS } from "./timeline";

export const FPS = TL_FPS;
export const W = 1920;
export const H = 1080;
export const DURATION_S = END;

export const C = {
  navy: "#06182E",
  navy2: "#0B2A4D",
  cyan: "#00D4EF",
  teal: "#19E3C4",
  magenta: "#D25CF2",
  gold: "#F4C15D",
  ice: "#E5F5FF",
  white: "#FFFFFF",
};
/** FishSpeak logo gradient (cyan -> blue -> magenta). */
export const FS_GRAD = "linear-gradient(90deg, #19E3E3 0%, #2C7BFF 50%, #D25CF2 100%)";

export const FONT_DISPLAY = "'Inter Display', 'Inter', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";
/** Cinematic 2:1 letterbox bar height. */
export const BAR = 60;

export const F = (s: number) => Math.round(s * FPS);
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const tween = (t: number, [a, b]: [number, number], [x, y]: [number, number], easing: (n: number) => number = EASE_OUT) =>
  interpolate(t, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
/** 0 -> 1 over [a, a+inD], 1 -> 0 over [b-outD, b]. */
export const fadeWin = (t: number, a: number, b: number, inD = 0.4, outD = 0.4) =>
  Math.min(tween(t, [a, a + inD], [0, 1], EASE_IN_OUT), 1 - tween(t, [b - outD, b], [0, 1], EASE_IN_OUT));
