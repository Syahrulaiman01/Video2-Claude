import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { M, SHOTS } from "../timeline";
import { F, FPS, H, W, tween } from "../theme";

const GRADE = {
  cam: "contrast(1.14) saturate(0.92) brightness(1.0)",
  broll: "contrast(1.16) saturate(0.9) brightness(0.98)",
  drone: "contrast(1.12) saturate(0.82) brightness(0.95)",
};

/** Pre-rendered shot files (scripts/build.py). Act 1 drifts slowly; after the drop every cut lands with a punch-in and a short shake. */
const ShotView: React.FC<{ file: string; dur: number; grade: string; act2: boolean; i: number }> = ({ file, dur, grade, act2, i }) => {
  const f = useCurrentFrame(); const t = f / FPS; const p = Math.min(1, f / (dur * FPS));
  const drift = act2 ? 1.04 + 0.04 * p : 1.02 + 0.06 * p;
  const punch = act2 ? tween(t, [0, 0.3], [0.07, 0]) : 0;
  const shake = act2 ? tween(t, [0, 0.35], [1, 0]) : 0;
  const dx = shake * 9 * Math.sin(t * 90 + i), dy = shake * 6 * Math.cos(t * 77 + i);
  return (
    <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) scale(${drift + punch})` }}>
      <OffthreadVideo src={staticFile(`proxy/${file}`)} muted style={{ width: W, height: H, objectFit: "cover", filter: grade }} />
    </AbsoluteFill>
  );
};

export const Footage: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s, i) => {
      const grade = s.src.startsWith("cam/") ? GRADE.cam : s.src.startsWith("drone/") ? GRADE.drone : GRADE.broll;
      return (
        <Sequence key={i} from={F(s.t0)} durationInFrames={Math.max(1, F(s.t1) - F(s.t0))}>
          <ShotView file={s.file} dur={s.t1 - s.t0} grade={grade} act2={s.t0 >= M.drop - 0.01 && !s.src.startsWith("cam/")} i={i} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
