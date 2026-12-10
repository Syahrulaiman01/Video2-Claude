import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { Farmer } from "../components/Illustrations";
import { KineticText } from "../components/KineticText";
import { Particles } from "../components/Particles";

/** Scene 4 — the farmer at the pond's edge at dusk: not just a job, a responsibility. */
export const S04Emotion: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [18.6, 19.0], [0, 1], EASE_IN_OUT);
  const zoom = tween(t, [18.6, 21.6], [1.0, 1.08], (x) => x);
  const swap = tween(t, [VO.kehidupan + 0.3, VO.kehidupan + 0.6], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: enter, background: C.navy, transform: `translateY(${(1 - enter) * 200}px)` }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})`, transformOrigin: "35% 75%" }}>
        <PondScene palette={PALETTES.dusk} sun={{ x: 700, y: 880, r: 60, kind: "sun" }} seed="s4" horizon={960} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d="M -20 1440 Q 300 1400 620 1430 Q 760 1450 820 1940 L -20 1940 Z" fill="#0B1622" />
          <Farmer x={330} y={1440} s={1.45} color="#050C15" />
          <g opacity={0.22} transform="translate(0 2880) scale(1 -1)">
            <Farmer x={330} y={1440} s={1.45} color="#050C15" />
          </g>
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.7) 0%, rgba(7,28,53,0.15) 35%, transparent 50%)" }} />
      <Particles count={24} seed="s4" color="#FFD7B8" opacity={0.35} speed={10} size={[2, 4]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 300, opacity: 1 - swap, transform: `translateY(${-swap * 60}px)` }}>
        <KineticText text={"BUKAN SEKADAR\nKERJA."} start={VO.itulah - 0.05} stagger={0.14} size={120} mode="blur" accent={["KERJA."]} letterSpacing={-4} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
        <KineticText text={"INI\nTANGGUNGJAWAB."} start={VO.kehidupan + 0.45} stagger={0.18} size={98} mode="blur" accent={["TANGGUNGJAWAB."]} letterSpacing={-3} />
      </div>
    </AbsoluteFill>
  );
};
