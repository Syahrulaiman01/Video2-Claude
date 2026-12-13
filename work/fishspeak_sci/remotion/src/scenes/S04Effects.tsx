import React from "react";
import { AbsoluteFill, interpolateColors, random } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Bubbles, FishShape, School, Underwater, makeSchool } from "../components/Underwater";
import { ConceptTag, OxygenField } from "../components/Science";
import { GlowLine, HudFrame, HudGrid, HudPanel, SciPellet, PelletDefs, Silt } from "../components/Sci";
import { RippleReveal } from "../components/WaterRipple";
import { KineticText, Kicker } from "../components/KineticText";

const T1 = VO.kualiti - 0.15;
const T2 = VO.ikan3 - 0.15;
const T3 = VO.duit - 0.15;

const Step: React.FC<{ n: number; text: string; at: number; accent: string }> = ({ n, text, at, accent }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
    <div style={{ textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: C.cyan, marginBottom: 10 }}>{`KESAN ${n} / 3`}</div>
    <KineticText text={text} start={at} stagger={0.12} size={110} letterSpacing={-4} accent={[accent]} />
  </div>
);

/** Scene 4 — over time: water quality drops, fish stress, wasted feed (concept visuals). */
export const S04Effects: React.FC = () => {
  const { frame, t } = useTime();
  const exit = tween(t, [18.85, 19.15], [0, 1], EASE_IN_OUT);
  const murk = tween(t, [12.8, 15.2], [0, 1], (x) => x);
  const top = interpolateColors(murk, [0, 1], ["#1E8FB8", "#5E7F5A"]);
  const mid = interpolateColors(murk, [0, 1], ["#0A4E7E", "#36503A"]);
  const bot = interpolateColors(murk, [0, 1], ["#062642", "#1C2A1E"]);
  const stressPanel = springAt(frame, T2 + 0.3, { damping: 16, stiffness: 120 });
  const wastePanel = springAt(frame, T3 + 0.3, { damping: 16, stiffness: 120 });
  const eaten = tween(t, [T3 + 0.4, T3 + 1.4], [0, 0.55], EASE_IN_OUT);
  const wasted = tween(t, [T3 + 0.6, T3 + 1.6], [0, 0.45], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit }}>
      <RippleReveal start={12.6} duration={0.6} cx={540} cy={1300}>
        {/* 1 — water quality */}
        <Underwater seed="s4" tint={[top, mid, bot]} />
        <Silt cx={540} cy={1700} spread={900} amount={0.4 + murk * 0.6} seed="s4s" />
        <OxygenField density={0.7 - murk * 0.55} seed="s4o" area={{ x: 60, y: 600, w: 960, h: 800 }} scale={0.75} />
        <School fish={makeSchool("s4", 5, 800, 1300, 0.5, 0.9)} opacity={0.7} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <PelletDefs />
          {new Array(40).fill(0).map((_, i) => <SciPellet key={i} x={200 + random(`p${i}`) * 680} y={1690 - random(`q${i}`) * 50} r={8} />)}
        </svg>
        <div style={{ position: "absolute", left: 70, top: 1250, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, color: C.ice, opacity: tween(t, [T1 + 0.4, T1 + 0.8], [0, 1]) }}>↑ sisa makanan terurai</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
          <Kicker text="LAMA-LAMA…" start={VO.lama} size={40} exit={T1 - 0.3} />
        </div>
        {t > T1 - 0.05 && <Step n={1} text={"KUALITI AIR\nTERJEJAS"} at={T1} accent="TERJEJAS" />}
        <ConceptTag x={70} y={1320} />

        {/* 2 — stress */}
        <RippleReveal start={T2} duration={0.55} cx={540} cy={1000}>
          <Underwater seed="s4b" tint={["#4E7A6A", "#2A4A4C", "#12242E"]} seabed={false} />
          <Bubbles count={12} seed="s4bb" opacity={0.4} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            {new Array(5).fill(0).map((_, i) => {
              const jx = Math.sin(t * (7 + i) + i * 3) * 120 + Math.sin(t * 13 + i) * 30;
              const jy = Math.cos(t * (5 + i) + i) * 60;
              return <FishShape key={i} x={250 + i * 140 + jx} y={760 + (i % 3) * 110 + jy} s={0.7} color="#C7EAF4" flip={Math.cos(t * (7 + i) + i * 3) < 0} wag={Math.sin(t * 22 + i)} />;
            })}
          </svg>
          <HudFrame x={160} y={660} w={760} h={420} p={tween(t, [T2 + 0.2, T2 + 0.5], [0, 1])} label="PERGERAKAN TIDAK MENENTU" color="#FF8A7A" />
          <HudPanel x={90} y={1140} w={900} h={200} p={stressPanel}>
            <div style={{ position: "absolute", left: 28, top: 18, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: C.ice }}>TANDA STRES (KONSEP)</div>
            <div style={{ position: "absolute", left: 30, top: 60, width: 840, height: 120 }}>
              <GlowLine w={840} h={120} f={(u) => 0.5 + Math.sin(u * 40 + t * 6) * (0.1 + u * 0.35) * (0.6 + 0.4 * Math.sin(u * 13))} p={tween(t, [T2 + 0.3, T2 + 1.3], [0, 1])} color="#FF8A7A" width={4} />
            </div>
          </HudPanel>
          <Step n={2} text={"IKAN\nSTRES"} at={T2 + 0.05} accent="STRES" />
        </RippleReveal>

        {/* 3 — wasted money */}
        <RippleReveal start={T3} duration={0.55} cx={540} cy={1000}>
          <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
          <HudGrid w={1080} h={1920} opacity={0.1} />
          <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <PelletDefs />
            {new Array(30).fill(0).map((_, i) => {
              const ph = ((t - T3) * 0.6 + random(`w${i}`)) % 1;
              const x = 150 + random(`wx${i}`) * 780;
              const goesDown = i % 2 === 0;
              const y = 640 + ph * 420 * (goesDown ? 1 : 0.4);
              return <SciPellet key={i} x={x + (goesDown ? 0 : Math.sin(ph * 6) * 20)} y={y} r={9} o={goesDown ? 1 - ph * 0.7 : 1 - ph} />;
            })}
          </svg>
          {new Array(6).fill(0).map((_, i) => {
            const ph = ((t - T3) * 0.5 + i / 6) % 1;
            return (
              <div key={i} style={{ position: "absolute", left: 180 + i * 130, top: 700 + ph * 300, width: 70, height: 70, borderRadius: 999, border: `3px solid rgba(247,196,67,${1 - ph})`, color: `rgba(247,196,67,${1 - ph})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 24, filter: `blur(${ph * 4}px)` }}>RM</div>
            );
          })}
          <HudPanel x={90} y={1100} w={900} h={240} p={wastePanel}>
            <div style={{ position: "absolute", left: 28, top: 18, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: C.ice }}>MAKANAN YANG DIBERI (KONSEP)</div>
            {[{ l: "Dimakan ikan", v: eaten, c: C.cyan }, { l: "Tak habis · terbuang", v: wasted, c: "#FF8A7A" }].map((b, i) => (
              <div key={b.l} style={{ position: "absolute", left: 28, right: 28, top: 70 + i * 80 }}>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: C.white, marginBottom: 8 }}>{b.l}</div>
                <div style={{ height: 18, borderRadius: 9, background: "rgba(229,245,255,0.15)" }}>
                  <div style={{ width: `${b.v * 100}%`, height: "100%", borderRadius: 9, background: b.c, boxShadow: `0 0 18px ${b.c}` }} />
                </div>
              </div>
            ))}
          </HudPanel>
          <Step n={3} text={"DUIT MAKANAN\nMEMBAZIR"} at={T3 + 0.05} accent="MEMBAZIR" />
        </RippleReveal>
      </RippleReveal>
    </AbsoluteFill>
  );
};
