import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, useFonts, lin } from "./brand";
import { S1, S2, S34, S5, S6, S7 } from "./Scenes";
import { AminaSignatureOutro } from "./Outro";

export const DURATION = 52.5;
export const OUTRO_AT = 45.42;
// scene windows (absolute seconds) with short crossfades
const SCENES: [number, number, React.FC<{ t: number }>][] = [
  [0, 5.88, S1], [5.88, 14.3, S2], [14.3, 26.2, S34], [26.2, 33.0, S5], [33.0, 39.66, S6], [39.66, OUTRO_AT, S7],
];
const XF = 0.25;

export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#240F46" }}>
      {SCENES.map(([a, b, S], i) => {
        if (t < a - 0.001 || t > b + XF) return null;
        const o = i === 0 ? 1 : lin(t, a, a + XF, 0, 1);
        return <AbsoluteFill key={i} style={{ opacity: o }}><S t={t} /></AbsoluteFill>;
      })}
      {t >= OUTRO_AT && (
        <AbsoluteFill style={{ opacity: lin(t, OUTRO_AT, OUTRO_AT + XF, 0, 1) }}>
          <AminaSignatureOutro t={t - OUTRO_AT} times={{ amina: 0.15, logo: 0.4, noori: 0.6, line: 1.3, cta: 3.5, badges: 3.8, shine: 5.0 }} />
        </AbsoluteFill>
      )}
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
