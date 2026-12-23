import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SECS, SHOTS } from "../timeline";
import { F, FPS, H, W, tween } from "../theme";

const GRADE = { cam: "contrast(1.10) saturate(1.06) brightness(1.03)", broll: "contrast(1.10) saturate(1.06) brightness(1.03)", drone: "contrast(1.06) saturate(0.9) brightness(0.98) sepia(0.05)" };

/** Each shot file is pre-rendered at 1080x1350 with its in-point and speed baked in (scripts/shots.py); slow push-in for life. */
const ShotView: React.FC<{ file: string; dur: number; grade: string; punch: boolean }> = ({ file, dur, grade, punch }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const s = 1 + 0.05 * Math.min(1, f / (dur * FPS)) + (punch ? tween(t, [0, 0.45], [0.08, 0]) : 0);
  return (
    <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "50% 42%" }}>
      <OffthreadVideo src={staticFile(`proxy/${file}`)} muted style={{ width: W, height: H, objectFit: "cover", filter: grade }} />
    </AbsoluteFill>
  );
};

export const Footage: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s, i) => {
      const punch = SECS.some(([, t]) => Math.abs(t - s.t0) < 0.05) || i === 0;
      const grade = s.kind === "oncam" ? GRADE.cam : s.src!.startsWith("drone/") ? GRADE.drone : GRADE.broll;
      return (
        <Sequence key={i} from={F(s.t0)} durationInFrames={Math.max(1, F(s.t1) - F(s.t0))}>
          <ShotView file={s.file} dur={s.t1 - s.t0} grade={grade} punch={punch} />
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
