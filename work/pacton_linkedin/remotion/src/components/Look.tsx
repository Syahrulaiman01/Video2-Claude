import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SECS } from "../timeline";
import { FPS, tween } from "../theme";

/** Grade wash, vignette, top/bottom shading for the text zones, and a quick flash on each new section. */
export const Look: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const flash = Math.max(0, ...SECS.slice(1).map(([, s]) => (t >= s - 0.02 && t < s + 0.3 ? 1 - tween(t, [s, s + 0.3], [0, 1]) : 0)));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,70,90,0.16) 0%, rgba(0,0,0,0) 45%, rgba(255,150,70,0.07) 100%)", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,8,16,0.45) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,12,22,0.62) 0%, rgba(3,12,22,0) 16%, rgba(3,12,22,0) 70%, rgba(3,12,22,0.62) 100%)" }} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff", opacity: 0.55 * flash }} />}
    </AbsoluteFill>
  );
};
