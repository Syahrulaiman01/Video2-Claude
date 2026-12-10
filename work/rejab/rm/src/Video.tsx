import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, useFonts } from "./brand";
import { Grade } from "./kit";
import { Captions, Outro, S1, S10, S11, S2, S3, S4, S5, S6, S7, S8, S9, T } from "./Scenes";
export const DURATION = T.END;
const SC: [number, number, React.FC<{ t: number }>][] = [
  [0, T.s2, S1], [T.s2, T.s3, S2], [T.s3, T.s4, S3], [T.s4, T.s5, S4], [T.s5, T.s6, S5], [T.s6, T.s7, S6], [T.s7, T.s8, S7],
  [T.s8, T.R - 0.05, S8], [T.R - 0.05, T.s10, S9], [T.s10, T.s11, S10], [T.s11, T.outro, S11], [T.outro, T.END + 1, Outro],
];
export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS, X = 0.3;
  return (
    <AbsoluteFill style={{ background: "#021a15" }}>
      {SC.map(([a, b, S], i) => {
        if (t < a - X || t > b + X) return null;
        const o = (i === 0 ? 1 : lin(t, a - X, a + 0.05, 0, 1)) * (i === SC.length - 1 ? 1 : 1 - lin(t, b - 0.05, b + X, 0, 1));
        return <AbsoluteFill key={i} style={{ opacity: o }}><S t={t} /></AbsoluteFill>;
      })}
      <Captions t={t} />
      <Grade t={t} />
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
