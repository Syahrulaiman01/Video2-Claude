// SANTUY BC 2027 broadcast identity: deep purple, jet black, vibrant pink, white type.
import React from "react";
import { continueRender, delayRender, interpolate, spring, staticFile, Easing } from "remotion";

export const FPS = 60;
export const W = 1920;
export const H = 1080;
// broadcast title-safe: 5% each side (96 px / 54 px); we keep content well inside it
export const SAFE_X = 120;
export const SAFE_Y = 70;

export const C = {
  black: "#060409",
  ink: "#0D0816",
  deep: "#1E0838",
  purple: "#3D0F73",
  violet: "#7A2BE2",
  pink: "#FF2E8F",
  pinkHot: "#FF5CAB",
  white: "#FFFFFF",
  mist: "#CFC3E6",
};
export const DISPLAY = "Barlow Condensed";
export const BODY = "Plus Jakarta Sans";

let fontsDone = false;
export const useFonts = () => {
  const [handle] = React.useState(() => (fontsDone ? null : delayRender("fonts")));
  React.useEffect(() => {
    if (!handle) return;
    const f = (fam: string, file: string, weight: string, style = "normal") =>
      new FontFace(fam, `url(${staticFile(`fonts/${file}.woff2`)})`, { weight, style });
    const faces = [
      f(DISPLAY, "barlow-600", "600"), f(DISPLAY, "barlow-800", "800"), f(DISPLAY, "barlow-900", "900"),
      f(DISPLAY, "barlow-800i", "800", "italic"), f(DISPLAY, "barlow-900i", "900", "italic"),
      f(BODY, "jakarta-500", "500"), f(BODY, "jakarta-700", "700"), f(BODY, "jakarta-800", "800"),
    ];
    Promise.all(faces.map((x) => x.load())).then((loaded) => {
      loaded.forEach((x) => document.fonts.add(x));
      fontsDone = true;
      continueRender(handle);
    });
  }, [handle]);
};

// ---------- time helpers (seconds) ----------
const CL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const EO = Easing.bezier(0.16, 1, 0.3, 1); // expo-ish out: broadcast "settle"
export const EIO = Easing.bezier(0.65, 0, 0.35, 1);
export const EI = Easing.bezier(0.7, 0, 0.84, 0);
export const lin = (t: number, a: number, b: number, from: number, to: number, ease: (x: number) => number = EO) =>
  interpolate(t, [a, b], [from, to], { ...CL, easing: ease });
export const sp = (t: number, at: number, cfg: { damping?: number; stiffness?: number; mass?: number } = {}) =>
  t < at ? 0 : spring({ frame: (t - at) * FPS, fps: FPS, config: { damping: 20, stiffness: 140, mass: 0.9, ...cfg } });
// visibility envelope: fade in over [a, a+i], out over [b-o, b]
export const env = (t: number, a: number, b: number, i = 0.25, o = 0.25) =>
  Math.min(lin(t, a, a + i, 0, 1), lin(t, b - o, b, 1, 0, EI));
export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
