import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Bubbles, FishShape, School, Underwater, makeSchool } from "../components/Underwater";
import { ConceptTag, OxygenField, PhScale, TempGradient, Thermometer } from "../components/Science";
import { RippleReveal } from "../components/WaterRipple";
import { Icon } from "../components/Icons";
import { KineticText } from "../components/KineticText";

const T_O2 = VO.kandungan - 0.1;
const T_PH = VO.tahap - 0.12;
const T_TEMP = VO.suhu - 0.12;
const T_ALL = VO.semua - 0.1;
const FISH = makeSchool("s3", 7, 760, 1300, 0.6, 1.2);

const Badge: React.FC<{ n: number; label: string; start: number; text: string }> = ({ n, label, start, text }) => (
  <div style={{ position: "absolute", left: 0, right: 0, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
    <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, letterSpacing: 6, color: C.cyan, opacity: 0.9 }}>{`FAKTOR ${n} / 3`}</div>
    <KineticText text={text} start={start} stagger={0.1} size={label === "o2" ? 112 : 124} letterSpacing={-4} accent={[text.split(" ").slice(-1)[0]]} />
  </div>
);

/** Scene 3 — the three water-quality factors, then together around the fish (concept visuals, no target values). */
export const S03Factors: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [8.55, 8.95], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [16.0, 16.3], [0, 1], EASE_IN_OUT);
  const o2 = tween(t, [T_O2, VO.oksigen + 0.6], [0.1, 1]);
  const phP = tween(t, [T_PH + 0.2, T_PH + 0.7], [0, 1], EASE_IN_OUT);
  const pointer = 7 + Math.sin((t - T_PH) * 2.4) * 2.6;
  const level = 0.35 + 0.4 * tween(t, [T_TEMP, T_TEMP + 0.9], [0, 1], EASE_IN_OUT) + Math.sin(t * 3) * 0.03;
  const orbit = springAt(frame, T_ALL + 0.2, { damping: 14, stiffness: 110 });
  const link = tween(t, [VO.mempengaruhi - 0.1, VO.mempengaruhi + 0.5], [0, 1]);
  const NODES = [
    { a: -90, icon: "oxygen" as const, label: "OKSIGEN" },
    { a: 30, icon: "ph" as const, label: "pH" },
    { a: 150, icon: "thermo" as const, label: "SUHU" },
  ];
  const CX = 540, CY = 840, R = 290;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), clipPath: `circle(${enter * 120}% at 50% 55%)` }}>
      {/* 1 — dissolved oxygen */}
      <Underwater seed="s3a" tint={["#1E8FB8", "#0A4E7E", "#062642"]} />
      <School fish={FISH} />
      <OxygenField density={o2} seed="s3o" area={{ x: 0, y: 560, w: 1080, h: 820 }} />
      <Bubbles count={24} seed="s3b" />
      <Badge n={1} label="o2" start={VO.oksigen - 0.15} text={"OKSIGEN\nTERLARUT"} />
      <ConceptTag y={1340} x={70} />

      {/* 2 — pH */}
      <RippleReveal start={T_PH} duration={0.6} cx={540} cy={900}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E5E8F 0%, ${C.navy2} 55%, ${C.navy} 100%)` }} />
        <School fish={makeSchool("s3p", 4, 1100, 1300, 0.5, 0.8)} opacity={0.5} />
        <Bubbles count={14} seed="s3pb" opacity={0.4} />
        <PhScale x={90} y={820} w={900} p={phP} pointer={pointer} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 1030, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, color: "rgba(229,245,255,0.75)", opacity: phP }}>Skala pH 0–14 · penunjuk ilustrasi</div>
        <Badge n={2} label="ph" start={VO.ph - 0.1} text="TAHAP pH" />
      </RippleReveal>

      {/* 3 — temperature */}
      <RippleReveal start={T_TEMP} duration={0.6} cx={540} cy={900}>
        <Underwater seed="s3t" tint={["#2B95B5", "#0B557F", "#072B47"]} seabed={false} />
        <TempGradient opacity={tween(t, [T_TEMP, T_TEMP + 0.6], [0, 1])} />
        <School fish={makeSchool("s3t", 4, 950, 1300, 0.6, 1)} opacity={0.6} />
        <Thermometer x={540} y={640} h={620} level={level} />
        <div style={{ position: "absolute", left: 120, top: 700, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: "#FFB48A", letterSpacing: 3 }}>LEBIH PANAS</div>
        <div style={{ position: "absolute", right: 120, top: 1180, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: C.cyan, letterSpacing: 3 }}>LEBIH SEJUK</div>
        <Badge n={3} label="t" start={VO.suhu - 0.08} text="SUHU AIR" />
      </RippleReveal>

      {/* all together around the fish */}
      <RippleReveal start={T_ALL} duration={0.7} cx={540} cy={CY}>
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #0F5FB8 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
        <Bubbles count={18} seed="s3ab" opacity={0.35} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <circle cx={CX} cy={CY} r={R * orbit} fill="none" stroke={C.cyan} strokeWidth={2} strokeDasharray="6 12" opacity={0.6} transform={`rotate(${t * 12} ${CX} ${CY})`} />
          {NODES.map((n, i) => {
            const a = ((n.a + Math.sin(t * 0.8) * 4) * Math.PI) / 180;
            const x = CX + Math.cos(a) * R * orbit;
            const y = CY + Math.sin(a) * R * orbit;
            const L = Math.hypot(x - CX, y - CY) - 120;
            return (
              <g key={i} opacity={link}>
                <line x1={x} y1={y} x2={CX + (Math.cos(a) * 120)} y2={CY + Math.sin(a) * 120} stroke={C.cyan} strokeWidth={3} strokeDasharray={`10 ${L}`} strokeDashoffset={-((t * 200 + i * 40) % (L + 10))} />
                <line x1={x} y1={y} x2={CX + Math.cos(a) * 120} y2={CY + Math.sin(a) * 120} stroke={C.cyan} strokeWidth={1.5} opacity={0.5} />
              </g>
            );
          })}
          <g transform={`translate(0 ${Math.sin(t * 2) * 8})`}>
            <circle cx={CX} cy={CY} r={130 * orbit} fill="rgba(0,212,239,0.1)" stroke="rgba(0,212,239,0.6)" strokeWidth={2} />
            <FishShape x={CX} y={CY} s={1.5 * orbit} color="#C7EAF4" wag={Math.sin(t * 8)} />
          </g>
        </svg>
        {NODES.map((n, i) => {
          const a = ((n.a + Math.sin(t * 0.8) * 4) * Math.PI) / 180;
          const x = CX + Math.cos(a) * R * orbit;
          const y = CY + Math.sin(a) * R * orbit;
          const p = springAt(frame, T_ALL + 0.3 + i * 0.12, { damping: 11, stiffness: 170 });
          return (
            <div key={i} style={{ position: "absolute", left: x - 75, top: y - 75, width: 150, height: 150, borderRadius: 999, background: "rgba(7,28,53,0.8)", border: `3px solid ${C.cyan}`, boxShadow: "0 0 34px rgba(0,212,239,0.55)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${p})` }}>
              <Icon name={n.icon} size={64} color={C.white} accent={C.cyan} />
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, color: C.white, marginTop: 2 }}>{n.label}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
          <KineticText text="KUALITI AIR" start={T_ALL + 0.15} stagger={0.12} size={124} letterSpacing={-4} accent={["AIR"]} />
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1165 }}>
          <div style={{ textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 60, color: C.cyan, opacity: tween(t, [VO.kesihatan - 0.3, VO.kesihatan], [0, 1]), marginBottom: 4 }}>↓</div>
          <KineticText text={"KESIHATAN &\nTUMBESARAN IKAN"} start={VO.kesihatan - 0.05} stagger={0.14} size={76} letterSpacing={-2} accent={["KESIHATAN", "TUMBESARAN"]} />
        </div>
      </RippleReveal>
    </AbsoluteFill>
  );
};
