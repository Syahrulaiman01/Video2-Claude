import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { FPS, lin, useFonts } from "./brand";
import { inout } from "./kit";
import { Outro } from "./Outro";
import { LevelScene, PathScene, Q } from "./Quiz";
import TJ from "./timing.json";
const T = TJ as unknown as Record<string, number>;
export const DURATION = T.END;
type Sc = [number, number, (t: number) => React.ReactNode];
const SC: Sc[] = [[0, Q.hook.end, (t) => <PathScene t={t} S={Q.hook} lit={0} />]];
Q.levels.forEach((L, i) => {
  SC.push([L.start, L.end, (t) => <LevelScene t={t} i={i} />]);
  if (Q.mid && Q.mid.after === i + 1) SC.push([Q.mid.start, Q.mid.end, (t) => <PathScene t={t} S={Q.mid!} lit={i + 1} />]);
});
SC.push([Q.cta.start, T.outro, (t) => <PathScene t={t} S={Q.cta} lit={Q.total} cta />]);
SC.push([T.outro, T.END + 1, (t) => <Outro t={t} head={Q.outroHead} sub={Q.outroSub} />]);
const X = 0.4;
export const Video: React.FC = () => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill style={{ background: "#0b0b14" }}>
      {SC.map(([a, b, R], i) => {
        if (t < a - X / 2 || t > b + X / 2) return null;
        const o = i ? lin(t, a - X / 2, a + X / 2 - 1.5 / FPS, 0, 1, inout) : 1;
        return <AbsoluteFill key={i} style={{ opacity: Math.min(o, 0.999), isolation: "isolate" }}>{R(t)}</AbsoluteFill>;
      })}
      <Audio src={staticFile("mix.wav")} />
    </AbsoluteFill>
  );
};
