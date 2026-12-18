import React from "react";
import { AbsoluteFill } from "remotion";
import { EASE_IN_OUT, tween } from "../theme";
import { useTime } from "./Scene";

/** Clean corporate cross-fade: fade + slight settle-in scale, fade out at the end. */
export const Fade: React.FC<{ a: number; b: number; children: React.ReactNode; inDur?: number; outDur?: number }> = ({ a, b, children, inDur = 0.45, outDur = 0.3 }) => {
  const { t } = useTime();
  const i = tween(t, [a, a + inDur], [0, 1], EASE_IN_OUT);
  const o = tween(t, [b - outDur, b], [0, 1], EASE_IN_OUT);
  return <AbsoluteFill style={{ opacity: i * (1 - o), transform: `scale(${1.04 - 0.04 * i})` }}>{children}</AbsoluteFill>;
};
