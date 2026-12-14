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

/** Scene 11 — DISCOVER THE WORLD OF AQUACULTURE · WITH FISHSPEAK → signature outro. */
export const S11Outro: React.FC = () => {
  const { t } = useTime();
  const [a] = SC.s11;
  const enter = tween(t, [a, a + 0.45], [0, 1], EASE_IN_OUT);
  const textOut = tween(t, [VO.fishspeak - 0.3, VO.fishspeak], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <ReportBg />
      <Particles count={60} seed="s11" color={C.cyan} opacity={0.45} speed={14} />
      <SignatureOutro impact={VO.fishspeak} tagline="Your Digital Farming Companion." taglineAt={VO.your - 0.05} end={DURATION_S} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, opacity: 1 - textOut, transform: `translateY(${-textOut * 80}px) scale(${1 - textOut * 0.1})` }}>
        <KineticText text={"DISCOVER THE WORLD\nOF AQUACULTURE"} start={VO.discover - 0.05} stagger={0.12} size={110} letterSpacing={-4} accent={["AQUACULTURE"]} />
        <div style={{ height: 30 }} />
        <KineticText text="WITH FISHSPEAK" start={VO.aq9 + 0.3} stagger={0.15} size={90} letterSpacing={-3} mode="slam" color={C.ice} />
      </div>
    </AbsoluteFill>
  );
};
