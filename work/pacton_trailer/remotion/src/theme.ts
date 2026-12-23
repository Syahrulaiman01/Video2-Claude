import { Easing, interpolate } from "remotion";

export const FPS = 25;
export const W = 1920;
export const H = 1080;
export const BAR = 132;  // 2.39:1 letterbox
export const C = { navy: "#06182E", cyan: "#00D4EF", teal: "#19E3C4", magenta: "#D25CF2", red: "#FF5A6E", white: "#FFFFFF" };
/** FishSpeak logo gradient (cyan -> blue -> magenta). */
export const FS_GRAD = "linear-gradient(90deg, #19E3E3 0%, #2C7BFF 50%, #D25CF2 100%)";
export const FONT_DISPLAY = "'Inter Display', 'Inter', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";
export const F = (s: number) => Math.round(s * FPS);
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);
export const EASE_BACK = Easing.bezier(0.34, 1.56, 0.64, 1);
export const tween = (t: number, [a, b]: [number, number], [x, y]: [number, number], easing: (n: number) => number = EASE_OUT) =>
  interpolate(t, [a, b], [x, y], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
export const fadeWin = (t: number, a: number, b: number, inD = 0.3, outD = 0.3) =>
  Math.min(tween(t, [a, a + inD], [0, 1], EASE_IN_OUT), 1 - tween(t, [b - outD, b], [0, 1], EASE_IN_OUT));
export const gradText: React.CSSProperties = { background: FS_GRAD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };
