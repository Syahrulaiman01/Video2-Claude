import { Easing, interpolate, spring } from "remotion";

export const FPS = 30;
export const W = 1080;
export const H = 1920;
/** Total length: VO ends 118.5 s, plus the outro logo hold. */
export const DURATION_S = 122.0;

export const C = {
  navy: "#071C35",
  navy2: "#0B2A4D",
  blue: "#007BFF",
  cyan: "#00D4EF",
  ice: "#E5F5FF",
  white: "#FFFFFF",
};

export const FONT_DISPLAY = "'Inter Display', 'Inter', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";

/** Seconds → frames. */
export const F = (s: number) => Math.round(s * FPS);

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Clamped interpolate over absolute seconds. `t` is the current time in seconds. */
export const tween = (
  t: number,
  [a, b]: [number, number],
  [x, y]: [number, number],
  easing: (n: number) => number = EASE_OUT,
) =>
  interpolate(t, [a, b], [x, y], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Spring starting at absolute second `start`; `frame` is the absolute frame. */
export const springAt = (
  frame: number,
  start: number,
  config: Partial<{ damping: number; stiffness: number; mass: number }> = {},
) =>
  spring({
    frame: frame - F(start),
    fps: FPS,
    config: { damping: 14, stiffness: 140, mass: 0.8, ...config },
  });

/** Mobile-safe area for 9:16 feeds: clear of the top bar, the bottom caption area and the right-side buttons. */
export const SAFE = { top: 220, bottom: 1400, left: 70, right: 930 };
