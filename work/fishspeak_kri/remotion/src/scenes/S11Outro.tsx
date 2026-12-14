import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DURATION_S, EASE_IN_OUT, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { SignatureOutro } from "../components/SignatureOutro";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { ReportBg } from "../components/Report";

/** Scene 11 — KENALI INDUSTRI AQUACULTURE · BERSAMA FISHSPEAK → signature outro. */
export const S11Outro: React.FC = () => {
  const { t } = useTime();
  const [a] = SC.s11;
  const enter = tween(t, [a, a + 0.45], [0, 1], EASE_IN_OUT);
  const textOut = tween(t, [VO.fishspeak - 0.3, VO.fishspeak], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <ReportBg />
      <Particles count={50} seed="s11" color={C.cyan} opacity={0.45} speed={14} />
      <SignatureOutro impact={VO.fishspeak} tagline="Teman Digital Untuk Farm Anda." taglineAt={VO.teman - 0.05} end={DURATION_S} accentWords={[1]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 520, opacity: 1 - textOut, transform: `translateY(${-textOut * 120}px) scale(${1 - textOut * 0.1})` }}>
        <KineticText text={"KENALI INDUSTRI\nAQUACULTURE"} start={VO.kenali - 0.05} stagger={0.15} size={100} letterSpacing={-4} accent={["AQUACULTURE"]} />
        <div style={{ height: 50 }} />
        <KineticText text={"BERSAMA\nFISHSPEAK"} start={VO.bersama - 0.08} stagger={0.15} size={110} letterSpacing={-4} mode="slam" color={C.ice} />
      </div>
    </AbsoluteFill>
  );
};
