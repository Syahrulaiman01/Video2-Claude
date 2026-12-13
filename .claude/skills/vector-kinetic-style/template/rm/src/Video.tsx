import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, useFonts } from "./brand";
import { Finish, inout } from "./kit";
import { S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, T } from "./Scenes";
import { Outro } from "./Outro";
import { Lines, Refs, Scrim } from "./Text";
export const DURATION = T.END;
const SC: [number, number, React.FC<{ t: number }>, number][] = [
  [0, T.s2, S1, 0], [T.s2, T.s3, S2, 0.5], [T.s3, T.s4, S3, 0.6], [T.s4, T.s5, S4, 0.5], [T.s5, T.s6, S5, 0.5], [T.s6, T.s7, S6, 0.5],
  [T.s7, T.s8, S7, 0.6], [T.s8, T.s9, S8, 0.5], [T.s9, T.s10, S9, 0.5], [T.s10, T.s11, S10, 0.5], [T.s11, T.outro, S11, 0.6], [T.outro, T.END + 1, Outro, 0.5],
];
export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#0b1026" }}>
      {SC.map(([a, b, S, x], i) => {
        const nx = i + 1 < SC.length ? SC[i + 1][3] : 0;
        if (t < a - x / 2 || t > b + nx / 2) return null;
        const o = x ? lin(t, a - x / 2, a + x / 2 - 1.5 / FPS, 0, 1, inout) : 1;
        return <AbsoluteFill key={i} style={{ opacity: Math.min(o, 0.999), isolation: "isolate" }}><S t={t} /></AbsoluteFill>;
      })}
      {t < T.outro + 0.3 && <Finish t={t} />}
      <Scrim t={t} />
      <Lines t={t} />
      <Refs t={t} />
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
