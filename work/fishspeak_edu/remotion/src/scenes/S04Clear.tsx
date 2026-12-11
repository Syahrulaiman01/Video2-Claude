import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { Bubbles, School, SurfaceLine, Underwater, makeSchool } from "../components/Underwater";
import { ConceptTag, OxygenField, TempGradient } from "../components/Science";
import { Icon, IconName } from "../components/Icons";
import { KineticText } from "../components/KineticText";

const DIVE = VO.jernih - 0.1;
const HEAD = VO.belum - 0.12;
const BARS: { icon: IconName; label: string }[] = [
  { icon: "oxygen", label: "Oksigen" },
  { icon: "ph", label: "pH" },
  { icon: "thermo", label: "Suhu" },
];

/** One half of the comparison: the same clear surface, a different (illustrative) picture underneath. */
const Half: React.FC<{ side: 0 | 1; levels: number[]; dive: number; head: number }> = ({ side, levels, dive, head }) => {
  const { frame, t } = useTime();
  const waterTop = 1920 * (1 - dive);
  return (
    <div style={{ position: "absolute", left: side * 540, top: 0, width: 540, height: 1920, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-dive * 900}px)` }}>
        <PondScene palette={PALETTES.bright} sun={{ x: 400, y: 620, r: 34, kind: "sun" }} zoom={1.1} seed={`s4${side}`} horizon={800} width={540} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: waterTop, height: 1920, overflow: "hidden" }}>
        <div style={{ position: "absolute", left: -side * 540, top: -waterTop, width: 1080, height: 1920 }}>
          <Underwater seed={`s4u${side}`} tint={side ? ["#2A9AB8", "#0D5A82", "#08304D"] : ["#1E8FB8", "#0A4E7E", "#062642"]} />
          {side === 1 && <TempGradient opacity={0.55} />}
          <OxygenField density={side ? 0.25 : 0.75} seed={`s4o${side}`} area={{ x: side * 540, y: 500, w: 540, h: 900 }} scale={0.75} />
          <School fish={makeSchool(`s4f${side}`, 6, 700, 1350, 0.5, 0.9)} />
          <Bubbles count={side ? 6 : 18} seed={`s4b${side}`} area={{ x: side * 540, y: 0, w: 540, h: 1920 }} />
        </div>
        {/* illustrative condition bars, no values */}
        <div style={{ position: "absolute", left: 50, right: 50, top: 1000 - waterTop + waterTop * 0, display: "flex", flexDirection: "column", gap: 22 }}>
          {BARS.map((b, i) => {
            const p = springAt(frame, DIVE + 0.6 + i * 0.15, { damping: 16, stiffness: 120 });
            return (
              <div key={b.label} style={{ display: "flex", alignItems: "center", gap: 14, opacity: Math.min(1, p * 1.5) }}>
                <div style={{ width: 70, height: 70, borderRadius: 20, background: "rgba(7,28,53,0.65)", border: "2px solid rgba(0,212,239,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={b.icon} size={46} color={C.white} accent={C.cyan} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, color: C.white, marginBottom: 6 }}>{b.label}</div>
                  <div style={{ height: 14, borderRadius: 7, background: "rgba(229,245,255,0.2)", overflow: "hidden" }}>
                    <div style={{ width: `${levels[i] * p * 100}%`, height: "100%", borderRadius: 7, background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {dive > 0 && dive < 1 && (
        <div style={{ position: "absolute", left: -side * 540, top: 0, width: 1080, height: 1920 }}>
          <SurfaceLine y={waterTop} amp={10} />
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 - head * 80, display: "flex", justifyContent: "center", opacity: 1 - head }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 44, color: C.white, padding: "10px 26px", borderRadius: 999, background: "rgba(7,28,53,0.7)", border: `2px solid ${C.cyan}` }}>{side ? "KOLAM B" : "KOLAM A"}</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1150 - dive * 300, display: "flex", justifyContent: "center", opacity: 1 - dive }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, color: C.navy, padding: "10px 22px", borderRadius: 999, background: "rgba(255,255,255,0.88)" }}>
          <Icon name="check" size={34} color={C.blue} accent={C.cyan} />
          Nampak jernih
        </div>
      </div>
    </div>
  );
};

/** Scene 4 — two ponds that look equally clear; underneath, conditions can differ (concept). */
export const S04Clear: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [16.0, 16.4], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [20.45, 20.75], [0, 1], EASE_IN_OUT);
  const dive = tween(t, [DIVE, DIVE + 0.9], [0, 1], EASE_IN_OUT);
  const head = tween(t, [HEAD - 0.2, HEAD + 0.2], [0, 1], EASE_IN_OUT);
  const neq = springAt(frame, VO.belum + 0.15, { damping: 9, stiffness: 210 });
  return (
    <AbsoluteFill style={{ opacity: 1 - exit, background: C.navy }}>
      <AbsoluteFill style={{ clipPath: `inset(0 ${(1 - enter) * 50}% 0 ${(1 - enter) * 50}%)` }}>
        <Half side={0} levels={[0.8, 0.55, 0.45]} dive={dive} head={head} />
        <Half side={1} levels={[0.35, 0.8, 0.85]} dive={dive} head={head} />
        <div style={{ position: "absolute", left: 537, top: 0, width: 6, height: 1920, background: C.cyan, boxShadow: `0 0 30px ${C.cyan}` }} />
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,28,53,${0.9 * head}) 0%, rgba(7,28,53,${0.75 * head}) 42%, transparent 52%)` }} />
        <ConceptTag x={70} y={1370} opacity={dive} text="ILUSTRASI KONSEP · BUKAN BACAAN SEBENAR" />
      </AbsoluteFill>
      {t >= HEAD - 0.1 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <KineticText text="AIR JERNIH" start={HEAD} size={116} letterSpacing={-4} mode="slam" />
          <div style={{ width: 150, height: 150, margin: "6px 0", borderRadius: 999, background: `linear-gradient(140deg, ${C.blue}, ${C.cyan})`, boxShadow: "0 0 50px rgba(0,212,239,0.7)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 130, lineHeight: 1, color: C.white, transform: `scale(${neq}) rotate(${(1 - neq) * -90}deg)`, paddingBottom: 12, boxSizing: "border-box" }}>
            ≠
          </div>
          <KineticText text={"KUALITI AIR\nYANG BAIK"} start={VO.tentu - 0.1} stagger={0.12} size={96} letterSpacing={-3} accent={["BAIK"]} />
        </div>
      )}
    </AbsoluteFill>
  );
};
