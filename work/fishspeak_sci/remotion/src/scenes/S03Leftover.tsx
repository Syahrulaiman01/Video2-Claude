import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PondSection } from "../components/PondSection";
import { FishShape, School, makeSchool } from "../components/Underwater";
import { ConceptTag, Lens } from "../components/Science";
import { HudFrame, SinkingFeed, Silt } from "../components/Sci";
import { KineticText } from "../components/KineticText";

const SURF = 640;
const BED = 1500;
const DROP = VO.makanan2 - 0.25;

/** Scene 3 — cross-section: the fish are full, uneaten feed sinks and settles on the bottom. */
export const S03Leftover: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [8.35, 8.8], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [12.65, 12.95], [0, 1], EASE_IN_OUT);
  const full = tween(t, [VO.kenyang - 0.3, VO.kenyang + 0.2], [0, 1]);
  const turn = tween(t, [VO.makanan2, VO.makanan2 + 0.6], [0, 1], EASE_IN_OUT);
  const pile = tween(t, [VO.habis, VO.kolam + 0.3], [0, 1]);
  const lens = springAt(frame, VO.terkumpul, { damping: 14, stiffness: 120 });
  const fy = 960 + Math.sin(t * 2) * 10;
  const fx = 520 - turn * 200;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), transform: `scale(${1.15 - enter * 0.15})` }}>
      <PondSection surface={SURF} leftBank={110} rightBank={110}>
        <School fish={makeSchool("s3", 4, 1150, 1350, 0.45, 0.6)} opacity={0.5} />
        <SinkingFeed start={DROP} count={44} x0={220} x1={860} surface={SURF} floor={BED} rate={10} speed={300} seed="s3" pileRise={60 * pile} />
        <Silt cx={540} cy={BED} spread={500} amount={pile * 0.8} seed="s3s" />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <FishShape x={fx} y={fy} s={1.4 + full * 0.1} color="#C7EAF4" flip={turn > 0.5} wag={Math.sin(t * 6)} />
        </svg>
      </PondSection>
      <HudFrame x={fx - 170} y={fy - 110} w={340} h={220} p={full} label="KENYANG" />
      <div style={{ position: "absolute", left: fx - 160, top: fy + 130, width: 320, opacity: full, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: C.ice, textAlign: "center" }}>respons makan menurun</div>
      <Lens x={780} y={BED - 140} r={130} p={lens}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, transform: "scale(2)", transformOrigin: `780px ${BED - 40}px` }}>
          <SinkingFeed start={DROP} count={44} x0={220} x1={860} surface={SURF} floor={BED} rate={10} speed={300} seed="s3" pileRise={60 * pile} />
        </svg>
      </Lens>
      <ConceptTag x={70} y={SURF + 30} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, opacity: 1 - tween(t, [VO.terkumpul - 0.35, VO.terkumpul - 0.1], [0, 1]) }}>
        <KineticText text={"KALAU IKAN\nDAH KENYANG…"} start={VO.kalau} stagger={0.12} size={96} letterSpacing={-3} color={C.navy} accent={["KENYANG…"]} />
      </div>
      {t > VO.terkumpul - 0.12 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
          <KineticText text={"MAKANAN\nTERKUMPUL"} start={VO.terkumpul - 0.1} stagger={0.14} size={112} letterSpacing={-4} color={C.navy} mode="slam" accent={["TERKUMPUL"]} />
        </div>
      )}
    </AbsoluteFill>
  );
};
