import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { Farmer } from "../components/Illustrations";
import { KineticText } from "../components/KineticText";
import { Particles } from "../components/Particles";

/** Scene 4 — a quiet wide shot: the farmer at the pond's edge at dusk. */
export const S04Connection: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [17.6, 18.1], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [19.85, 20.25], [0, 1], EASE_IN_OUT);
  const zoom = tween(t, [17.6, 20.3], [1.0, 1.06], (x) => x);
  return (
    <AbsoluteFill style={{ opacity: enter, background: C.navy }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "30% 70%" }}>
        <PondScene palette={PALETTES.dusk} sun={{ x: 1250, y: 470, r: 54, kind: "sun" }} seed="s4" horizon={560} panX={tween(t, [17.6, 20.3], [0, -30], (x) => x)} />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          {/* bank in the foreground */}
          <path d="M -20 880 Q 300 840 640 870 Q 760 880 820 1100 L -20 1100 Z" fill="#0B1622" />
          <Farmer x={420} y={880} s={1.05} color="#050C15" />
          {/* reflection */}
          <g opacity={0.25} transform="translate(0 1760) scale(1 -1)">
            <Farmer x={420} y={880} s={1.05} color="#050C15" />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(90deg, transparent 40%, rgba(7,28,53,0.55) 100%)" }} />
      <Particles count={24} seed="s4" color="#FFD7B8" opacity={0.35} speed={10} size={[2, 4]} />
      <div style={{ position: "absolute", right: 140, top: 330, width: 900, opacity: 1 - exit }}>
        <KineticText text={"MORE THAN\nJUST A JOB."} start={VO.reality - 0.05} stagger={0.16} size={124} align="right" mode="blur" accent={["JOB."]} letterSpacing={-3} />
      </div>
    </AbsoluteFill>
  );
};
