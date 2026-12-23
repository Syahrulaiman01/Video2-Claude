import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { M, SHOTS } from "../timeline";
import { BAR, FPS, tween } from "../theme";

/** Teal/orange trailer grade, vignette, film grain flicker, 2.39:1 letterbox, white flash on the drop and light flicker on act-2 cuts. */
export const Look: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const drop = t >= M.drop - 0.02 && t < M.drop + 0.5 ? 1 - tween(t, [M.drop, M.drop + 0.5], [0, 1]) : 0;
  const cut = SHOTS.filter((s) => s.t0 > M.drop + 0.1 && !s.src.startsWith("cam/")).some((s) => t >= s.t0 && t < s.t0 + 0.08) ? 0.18 : 0;
  const grain = 0.035 + 0.02 * Math.abs(Math.sin(f * 12.9898));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,90,110,0.30) 0%, rgba(0,60,80,0.10) 50%, rgba(255,140,60,0.16) 100%)", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(0,0,0,0) 50%, rgba(0,6,12,0.6) 100%)" }} />
      <AbsoluteFill style={{ background: `rgba(255,255,255,${grain})`, mixBlendMode: "overlay" }} />
      {(drop > 0 || cut > 0) && <AbsoluteFill style={{ background: "#fff", opacity: Math.max(0.85 * drop, cut) }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: BAR, background: "#000" }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: BAR, background: "#000" }} />
    </AbsoluteFill>
  );
};
