import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, useFonts, lin } from "./brand";
import { S1, S2, S3, S4, S5, S6, S7 } from "./Scenes";
import { Grade } from "./cine";
import { AminaSignatureOutro } from "./Outro";
import T from "./timing.json";

export const DURATION = T.END;
// scene windows; each scene fades in over its own XF (hard cut where the story wants a jolt)
const SCENES: [number, number, React.FC<{ t: number }>, number][] = [
  [0, T.s2, S1, 0], [T.s2, T.s3, S2, 0.35], [T.s3, T.s4, S3, 0.6], [T.s4, T.s5, S4, 0.4],
  [T.s5, T.s6, S5, 0.3], [T.s6, T.s7, S6, 0.35], [T.s7, T.outro, S7, 0.4],
];

export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const ot = t - T.outro;
  return (
    <AbsoluteFill style={{ background: "#05010c" }}>
      {SCENES.map(([a, b, S, xf], i) => {
        const nextXf = i < SCENES.length - 1 ? SCENES[i + 1][3] : 0.5;
        if (t < a - 0.001 || t > b + nextXf) return null;
        const o = xf === 0 ? 1 : lin(t, a, a + xf, 0, 1);
        return <AbsoluteFill key={i} style={{ opacity: o }}><S t={t} /></AbsoluteFill>;
      })}
      {ot >= 0 && (
        <AbsoluteFill style={{ opacity: lin(t, T.outro, T.outro + 0.5, 0, 1) }}>
          <AminaSignatureOutro t={ot} cta="Jom Muat Turun AMINA"
            times={{ amina: 0.15, logo: 0.25, noori: 0.55, line: 0.9, cta: 1.9, badges: 2.15, shine: T.chime - T.outro }} />
          {/* purple-to-lavender lift at the bottom */}
          <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(196,154,245,0) 55%, rgba(196,154,245,0.28) 100%)", pointerEvents: "none" }} />
        </AbsoluteFill>
      )}
      <Grade t={t} vignette={t < T.s4 ? 0.85 : 0.6} grain={0.08} />
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
