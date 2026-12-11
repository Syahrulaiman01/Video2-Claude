import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PondSection } from "../components/PondSection";
import { Farmer } from "../components/Illustrations";
import { Bubbles, School, ScanBeam, makeSchool } from "../components/Underwater";
import { ConceptTag, OxygenField, TempGradient } from "../components/Science";
import { Icon, IconName } from "../components/Icons";
import { KineticText, Kicker } from "../components/KineticText";

const SURF = 1080;
const HEADP = { x: 175, y: 692 };
const SCAN0 = VO.semestinya - 0.1;
const SCAN1 = SCAN0 + 1.1;
const FISH = makeSchool("s5", 6, 1120, 1700, 0.5, 0.9);
const DATA: { icon: IconName; label: string; x: number; y: number }[] = [
  { icon: "oxygen", label: "Oksigen", x: 450, y: 1200 },
  { icon: "thermo", label: "Suhu", x: 830, y: 1200 },
  { icon: "ph", label: "pH", x: 640, y: 1290 },
];

const Eye: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 100 62">
    <path d="M 4 31 Q 50 -14 96 31 Q 50 76 4 31 Z" fill="none" stroke={C.white} strokeWidth={6} />
    <circle cx={50} cy={31} r={15} fill={C.cyan} />
    <circle cx={55} cy={26} r={5} fill={C.white} />
  </svg>
);

/** Scene 5 — the farmer sees the surface; data adds what lies beneath. Observation + data. */
export const S05Observe: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [20.45, 20.85], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [25.8, 26.1], [0, 1], EASE_IN_OUT);
  const scan = tween(t, [SCAN0, SCAN1], [0, 1], EASE_IN_OUT);
  const cone = tween(t, [VO.pemerhatian - 0.3, VO.pemerhatian + 0.3], [0, 1]) * (1 - scan * 0.6);
  const glint = (Math.sin(t * 5) + 1) / 2;
  const plus = springAt(frame, VO.mencukupi - 0.1, { damping: 10, stiffness: 190 });
  const push = tween(t, [20.45, 26.1], [1.04, 1.12], (x) => x);
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: C.navy }}>
      <AbsoluteFill style={{ transform: `scale(${push})`, transformOrigin: "50% 60%" }}>
        <PondSection surface={SURF} leftBank={260} sky={["#2C6FB8", "#FFD9B0"]}>
          <School fish={FISH} />
          <Bubbles count={14} seed="s5b" area={{ x: 260, y: SURF, w: 700, h: 800 }} />
          {/* what the eye can't see: murky veil, lifted by the scan */}
          <AbsoluteFill style={{ clipPath: `inset(${SURF + scan * 900}px 0 0 0)`, background: "rgba(7,28,53,0.72)" }}>
            {["?", "?", "?"].map((q, i) => (
              <div key={i} style={{ position: "absolute", left: [470, 760, 600][i], top: [1230, 1330, 1500][i] + Math.sin(t * 2 + i) * 10, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 84, color: "rgba(229,245,255,0.4)" }}>{q}</div>
            ))}
          </AbsoluteFill>
          <AbsoluteFill style={{ clipPath: `inset(0 0 ${(1 - scan) * 100}% 0)` }}>
            <TempGradient opacity={0.5} top={SURF} />
            <OxygenField density={0.5} seed="s5o" area={{ x: 280, y: SURF + 40, w: 700, h: 760 }} scale={0.65} />
            <AbsoluteFill style={{ top: SURF, backgroundImage: "linear-gradient(rgba(0,212,239,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.22) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
          </AbsoluteFill>
        </PondSection>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <path d="M -20 1070 L 300 1070 Q 330 1076 340 1090 L 260 1830 L -20 1830 Z" fill="#3A2A1C" />
          <path d="M -20 1070 L 300 1070 Q 330 1076 340 1090" stroke="#4E7A3A" strokeWidth={14} fill="none" />
          <Farmer x={170} y={1072} s={1.25} color="#0B1622" />
          {/* line of sight: only the surface */}
          <path d={`M ${HEADP.x + 20} ${HEADP.y} L 1080 ${SURF - 10} L 420 ${SURF + 6} Z`} fill={`rgba(255,246,216,${0.22 * cone})`} />
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={520 + i * 150} cy={SURF + 2} rx={30 + glint * 12} ry={4} fill="#FFFFFF" opacity={cone * (0.4 + glint * 0.5) * (i % 2 ? glint : 1 - glint)} />
          ))}
        </svg>
        {DATA.map((d, i) => {
          if (scan * 900 + SURF < d.y) return null;
          const p = springAt(frame, SCAN0 + 0.2 + i * 0.25, { damping: 12, stiffness: 170 });
          return (
            <div key={d.label} style={{ position: "absolute", left: d.x - 70, top: d.y - 70, width: 140, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transform: `scale(${p})` }}>
              <div style={{ width: 104, height: 104, borderRadius: 999, background: "rgba(7,28,53,0.7)", border: `3px solid ${C.cyan}`, boxShadow: "0 0 26px rgba(0,212,239,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={d.icon} size={62} color={C.white} accent={C.cyan} />
              </div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: C.white }}>{d.label}</div>
            </div>
          );
        })}
        <ScanBeam p={scan} y0={SURF} y1={1900} />
      </AbsoluteFill>
      <ConceptTag x={70} y={SURF + 30} opacity={scan > 0.2 ? 1 : 0} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.55) 0%, transparent 32%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
        <Kicker text="DALAM INDUSTRI AKUAKULTUR" start={VO.industri - 0.2} size={32} color={C.ice} exit={VO.pemerhatian - 0.35} />
      </div>
      {t > VO.pemerhatian - 0.2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ opacity: tween(t, [VO.pemerhatian - 0.2, VO.pemerhatian + 0.2], [0, 1]) }}>
            <Eye size={90} />
          </div>
          <KineticText text="PEMERHATIAN" start={VO.pemerhatian - 0.05} size={118} letterSpacing={-4} mode="slam" />
          {t > VO.mencukupi - 0.1 && (
            <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `scale(${1.5 - plus * 0.5})`, opacity: Math.min(1, plus * 2) }}>
              <div style={{ width: 92, height: 92, borderRadius: 999, background: `linear-gradient(140deg, ${C.blue}, ${C.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 76, color: C.white, boxShadow: "0 0 40px rgba(0,212,239,0.7)", paddingBottom: 8, boxSizing: "border-box" }}>+</div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 118, letterSpacing: -4, backgroundImage: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent" }}>DATA</div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
