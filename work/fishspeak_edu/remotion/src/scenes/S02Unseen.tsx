import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PondSection } from "../components/PondSection";
import { Bubbles, School, ScanBeam, makeSchool } from "../components/Underwater";
import { ConceptTag, Lens, OxygenField, TempGradient } from "../components/Science";
import { Icon, IconName } from "../components/Icons";
import { KineticText, Kicker } from "../components/KineticText";

const SURF = 700;
const FISH = makeSchool("s2", 7, 900, 1650, 0.6, 1.1);
const SCAN0 = VO.ada - 0.1;
const SCAN1 = VO.mata + 0.3;
const MARKS: { icon: IconName; label: string; x: number; y: number; at: number }[] = [
  { icon: "oxygen", label: "Oksigen", x: 250, y: 900, at: 0 },
  { icon: "thermo", label: "Suhu", x: 800, y: 1010, at: 0.25 },
  { icon: "ph", label: "pH", x: 330, y: 1230, at: 0.5 },
  { icon: "sensor", label: "Pemantauan", x: 760, y: 1320, at: 0.75 },
];

/** Scene 2 — pond cross-section; a scan reveals what the eye can't see (concept visual). */
export const S02Unseen: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [4.1, 4.6], [0, 1], EASE_IN_OUT);
  const zoomIn = 2.1 - enter * 1.1;
  const scan = tween(t, [SCAN0, SCAN1], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [8.55, 8.85], [0, 1], EASE_IN_OUT);
  const lensP = springAt(frame, VO.tak1, { damping: 14, stiffness: 120 });
  const reveal = (y: number) => (scan * (1920 - SURF) + SURF > y ? 1 : 0);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, enter * 2), transform: `scale(${zoomIn * (1 + exit * 0.2)})`, transformOrigin: "50% 65%" }}>
      <PondSection surface={SURF}>
        <School fish={FISH} />
        <Bubbles count={20} seed="s2b" area={{ x: 150, y: SURF, w: 780, h: 1100 }} />
        {/* concept layers, uncovered by the scan */}
        <AbsoluteFill style={{ clipPath: `inset(0 0 ${(1 - scan) * 100}% 0)` }}>
          <TempGradient opacity={0.7} top={SURF} />
          <OxygenField density={0.55} seed="s2o" area={{ x: 120, y: SURF + 60, w: 840, h: 1050 }} scale={0.7} />
          <AbsoluteFill style={{ background: "rgba(0,212,239,0.06)", backgroundImage: "linear-gradient(rgba(0,212,239,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,239,0.25) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </AbsoluteFill>
        {MARKS.map((m) => {
          const p = springAt(frame, SCAN0 + 0.2 + m.at * (SCAN1 - SCAN0), { damping: 12, stiffness: 170 });
          if (!reveal(m.y)) return null;
          return (
            <div key={m.label} style={{ position: "absolute", left: m.x - 80, top: m.y - 80, width: 160, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, transform: `scale(${p})` }}>
              <div style={{ width: 118, height: 118, borderRadius: 999, background: "rgba(7,28,53,0.6)", border: `3px solid ${C.cyan}`, boxShadow: "0 0 30px rgba(0,212,239,0.5)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={m.icon} size={70} color={C.white} accent={C.cyan} />
              </div>
              <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 28, color: C.white, textShadow: "0 2px 10px rgba(0,0,0,0.6)" }}>{m.label}</div>
            </div>
          );
        })}
      </PondSection>
      <ScanBeam p={scan} y0={SURF} y1={1830} label="IMBASAN" />
      <Lens x={560} y={1120} r={150} p={lensP * (1 - tween(t, [VO.nampak + 0.2, 8.85], [0, 1]))}>
        <OxygenField density={1} seed="lens" area={{ x: 420, y: 980, w: 280, h: 280 }} scale={1.4} />
      </Lens>
      <ConceptTag y={SURF + 24} opacity={scan > 0 ? 1 : 0} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
        <Kicker text="DALAM AKUAKULTUR" start={VO.dalam1} size={36} color={C.navy} exit={VO.mata - 0.4} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 250 }}>
        <KineticText text={"APA YANG MATA\nTAK NAMPAK?"} start={VO.mata - 0.15} stagger={0.1} size={112} letterSpacing={-4} color={C.navy} accent={["NAMPAK?"]} />
      </div>
    </AbsoluteFill>
  );
};
