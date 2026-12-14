import React from "react";
import { AbsoluteFill } from "remotion";
import { C, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Kicker, KineticText } from "../components/KineticText";
import { HudPanel } from "../components/Sci";
import { Bubbles, School, Underwater, makeSchool } from "../components/Underwater";
import { Icon, IconName } from "../components/Icons";
import { FONT_DISPLAY, MONO, SectionTag } from "../components/Report";

const ITEMS: { icon: IconName; label: string; at: number }[] = [
  { icon: "drop", label: "Water quality", at: VO.water },
  { icon: "feed", label: "Feeding management", at: VO.feeding },
  { icon: "pulse", label: "Livestock health monitoring", at: VO.health - 0.4 },
  { icon: "schedule", label: "Early detection of problems", at: VO.early },
];

/** Scene 8 — four farm-management focus areas, over an underwater research backdrop. */
export const S08Focus: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s8;
  return (
    <Fade a={a} b={b}>
      <Underwater seed="s8u" tint={["#1A7FA8", "#0A4570", "#061E38"]} />
      <School fish={makeSchool("s8", 9, 300, 850, 0.45, 0.8)} opacity={0.5} />
      <Bubbles count={30} seed="s8b" opacity={0.6} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.78), rgba(7,28,53,0.4) 45%, rgba(7,28,53,0.65))" }} />
      <SectionTag n="07" label="FARM MANAGEMENT FOCUS" at={a + 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 140 }}>
        <Kicker text="FROM A FARM MANAGEMENT PERSPECTIVE" start={VO.from} size={28} />
        <div style={{ height: 14 }} />
        <KineticText text="IMPORTANT AREAS TO FOCUS ON" start={VO.from + 0.3} stagger={0.1} size={72} letterSpacing={-2} accent={["FOCUS", "ON"]} />
      </div>
      {ITEMS.map((it, i) => {
        const p = springAt(frame, it.at - 0.12, { damping: 14, stiffness: 150 });
        const x = 110 + i * 435;
        const live = t > it.at - 0.12;
        return (
          <HudPanel key={it.label} x={x} y={380} w={400} h={480} p={live ? p : 0}>
            <div style={{ position: "absolute", left: 30, top: 24, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.cyan, letterSpacing: 2 }}>0{i + 1}</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", justifyContent: "center" }}>
              <div style={{ width: 160, height: 160, borderRadius: 80, background: "rgba(0,212,239,0.12)", border: "2px solid rgba(0,212,239,0.6)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${20 + 20 * Math.max(0, Math.sin((t - it.at) * 4)) * tween(t, [it.at, it.at + 1.5], [1, 0])}px rgba(0,212,239,0.5)` }}>
                <Icon name={it.icon} size={96} color={C.white} accent={C.cyan} />
              </div>
            </div>
            <div style={{ position: "absolute", left: 24, right: 24, top: 290, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 42, lineHeight: 1.1, color: C.white }}>{it.label}</div>
          </HudPanel>
        );
      })}
    </Fade>
  );
};
