import React from "react";
import { AbsoluteFill } from "remotion";
import { C, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { KineticText } from "../components/KineticText";
import { HudPanel } from "../components/Sci";
import { Bubbles, School, Underwater, makeSchool } from "../components/Underwater";
import { Icon, IconName } from "../components/Icons";
import { FONT_DISPLAY, MONO, SectionTag } from "../components/Report";

const ITEMS: { icon: IconName; label: string; at: number }[] = [
  { icon: "drop", label: "Kualiti air", at: VO.kualiti },
  { icon: "feed", label: "Pemakanan", at: VO.pemakanan },
  { icon: "pulse", label: "Pemantauan kesihatan ternakan", at: VO.pemantauan },
  { icon: "schedule", label: "Bertindak lebih awal", at: VO.bertindak },
];

/** Scene 8 — four management areas to focus on, over an underwater research backdrop. */
export const S08Focus: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s8;
  return (
    <Fade a={a} b={b}>
      <Underwater seed="s8u" tint={["#1A7FA8", "#0A4570", "#061E38"]} />
      <School fish={makeSchool("s8", 7, 500, 1350, 0.45, 0.8)} opacity={0.5} />
      <Bubbles count={26} seed="s8b" opacity={0.6} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.75), rgba(7,28,53,0.35) 40%, rgba(7,28,53,0.6))" }} />
      <SectionTag n="07" label="FOKUS PENGURUSAN" at={a + 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 320 }}>
        <KineticText text={"PERKARA YANG PERLU\nDIBERI PERHATIAN"} start={VO.antara} stagger={0.1} size={76} letterSpacing={-2} accent={["PERHATIAN"]} />
      </div>
      {ITEMS.map((it, i) => {
        const p = springAt(frame, it.at - 0.12, { damping: 14, stiffness: 150 });
        const x = 90 + (i % 2) * 465, y = 600 + Math.floor(i / 2) * 400;
        const live = t > it.at - 0.12;
        return (
          <HudPanel key={it.label} x={x} y={y} w={435} h={370} p={live ? p : 0}>
            <div style={{ position: "absolute", left: 30, top: 24, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.cyan, letterSpacing: 2 }}>0{i + 1}</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center" }}>
              <div style={{ width: 140, height: 140, borderRadius: 70, background: "rgba(0,212,239,0.12)", border: `2px solid rgba(0,212,239,0.6)`, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 ${20 + 20 * Math.max(0, Math.sin((t - it.at) * 4)) * tween(t, [it.at, it.at + 1.5], [1, 0])}px rgba(0,212,239,0.5)` }}>
                <Icon name={it.icon} size={84} color={C.white} accent={C.cyan} />
              </div>
            </div>
            <div style={{ position: "absolute", left: 24, right: 24, top: 240, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 40, lineHeight: 1.1, color: C.white }}>{it.label}</div>
          </HudPanel>
        );
      })}
    </Fade>
  );
};
