import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DURATION_S, EASE_IN_OUT, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { SignatureOutro } from "../components/SignatureOutro";
import { Bubbles, School, Underwater, makeSchool } from "../components/Underwater";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";

/** Scene 8 — up out of the water into the navy signature outro: KENALI AKUAKULTUR, BERSAMA FISHSPEAK, logo, tagline. */
export const S08Outro: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [36.95, 37.3], [0, 1], EASE_IN_OUT);
  const navy = tween(t, [37.4, 38.3], [0, 1], EASE_IN_OUT);
  const textOut = tween(t, [VO.fishspeak - 0.3, VO.fishspeak], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: enter }}>
      <AbsoluteFill style={{ transform: `translateY(${navy * 500}px)` }}>
        <Underwater seed="s8u" tint={["#1E8FB8", "#0A4E7E", "#062642"]} />
        <School fish={makeSchool("s8", 6, 700, 1400, 0.6, 1)} />
      </AbsoluteFill>
      <Bubbles count={60} seed="s8b" speed={420} opacity={1 - navy * 0.7} />
      <AbsoluteFill style={{ opacity: navy, background: `radial-gradient(ellipse at 50% 40%, #0E4A8F 0%, ${C.navy2} 40%, ${C.navy} 100%)` }} />
      <AbsoluteFill style={{ opacity: navy }}>
        <Particles count={50} seed="s8p" color={C.cyan} opacity={0.5} speed={14} />
      </AbsoluteFill>
      <SignatureOutro impact={VO.fishspeak} tagline="Teman Digital Untuk Farm Anda." taglineAt={VO.teman - 0.05} end={DURATION_S} accentWords={[1]} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, opacity: 1 - textOut, transform: `translateY(${-textOut * 120}px) scale(${1 - textOut * 0.1})` }}>
        <KineticText text={"KENALI\nAKUAKULTUR"} start={VO.kenali - 0.05} stagger={0.2} size={130} letterSpacing={-5} accent={["AKUAKULTUR"]} />
        <div style={{ height: 50 }} />
        <KineticText text={"BERSAMA\nFISHSPEAK"} start={VO.bersama - 0.08} stagger={0.2} size={110} letterSpacing={-4} mode="slam" color={C.ice} />
      </div>
    </AbsoluteFill>
  );
};
