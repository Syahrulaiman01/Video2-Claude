import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { BEAT_F, SECS, SHOTS } from "../timeline";
import { H, W, tween } from "../theme";

/** Beat-cut footage. Every cut lands with a zoom punch; section changes get a whip (motion blur + slide). Slow push between cuts. */
const Shot: React.FC<{ file: string; len: number; whip: boolean; calm: boolean; i: number }> = ({ file, len, whip, calm, i }) => {
  const f = useCurrentFrame();
  const punch = calm ? 0 : tween(f, [0, 7], [0.14, 0]);
  const push = 1 + 0.06 * (f / len);
  const wb = whip ? tween(f, [0, 5], [1, 0]) : 0;
  const dir = i % 2 ? 1 : -1;
  return (
    <AbsoluteFill style={{ transform: `translateX(${dir * wb * 180}px) scale(${push + punch})`, filter: wb > 0.02 ? `blur(${wb * 18}px)` : undefined }}>
      <OffthreadVideo src={staticFile(`proxy/${file}`)} muted style={{ width: W, height: H, objectFit: "cover", filter: "contrast(1.1) saturate(1.12) brightness(1.02)" }} />
    </AbsoluteFill>
  );
};

export const Footage: React.FC = () => {
  const starts = new Set(Object.values(SECS));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SHOTS.map((s, i) => (
        <Sequence key={i} from={s.b0 * BEAT_F} durationInFrames={(s.b1 - s.b0) * BEAT_F + (i === SHOTS.length - 1 ? 12 : 0)}>
          <Shot file={s.file} len={(s.b1 - s.b0) * BEAT_F} whip={starts.has(s.b0) && s.b0 > 0} calm={s.b0 < SECS.bts || s.b0 >= SECS.end} i={i} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
