import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, useFonts, lin } from "./brand";
import { S1, S2, S3, S4, S5, S6, S7, S8 } from "./Scenes";
import { Grade } from "./cine";
import { AminaSignatureOutro } from "./Outro";
import T from "./timing.json";

export const DURATION = T.END;
// [start, end, scene, fade-in]; S2 handles its own shatter, S3 starts on a white flash (hard cut)
const SCENES: [number, number, React.FC<{ t: number }>, number][] = [
  [0, T.s2, S1, 0], [T.s2, T.s3, S2, 0.15], [T.s3, T.s4, S3, 0], [T.s4, T.s5, S4, 0.25],
  [T.s5, T.s6, S5, 0.3], [T.s6, T.s7, S6, 0.3], [T.s7, T.s8, S7, 0.3], [T.s8, T.outro, S8, 0.35],
];

export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const ot = t - T.outro;
  return (
    <AbsoluteFill style={{ background: "#14052e" }}>
      {SCENES.map(([a, b, S, xf], i) => {
        const nextXf = i < SCENES.length - 1 ? SCENES[i + 1][3] : 0.45;
        if (t < a - 0.001 || t > b + Math.max(nextXf, 0.02)) return null;
        const o = xf === 0 ? 1 : lin(t, a, a + xf, 0, 1);
        return <AbsoluteFill key={i} style={{ opacity: o }}><S t={t} /></AbsoluteFill>;
      })}
      {ot >= 0 && (
        <AbsoluteFill style={{ opacity: lin(t, T.outro, T.outro + 0.4, 0, 1) }}>
          <AminaSignatureOutro t={ot} cta="JOM MUAT TURUN AMINA"
            times={{ amina: 0.1, logo: 0.15, noori: 0.35, line: 0.5, cta: 0.95, badges: 1.25, shine: T.chime - T.outro }} />
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(196,154,245,0) 55%, rgba(196,154,245,0.3) 100%)", pointerEvents: "none" }} />
        </AbsoluteFill>
      )}
      <Grade t={t} vignette={0.5} grain={0.05} />
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
