import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { KineticText } from "../components/KineticText";
import { Shrimp } from "../components/Glyphs";
import { FONT_DISPLAY, INK, MONO, PaperCard, ReportBg, SectionTag, SourceNote } from "../components/Report";

const ROWS = [
  { n: "A", label: "Industry development", at: VO.development },
  { n: "B", label: "Government policies", at: VO.government },
  { n: "C", label: "Production challenges", at: VO.production2 },
];

/** Scene 5 — what KRI's research explores, as a report contents page with a highlighter. */
export const S05Scope: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s5;
  const card = springAt(frame, VO.kri2, { damping: 16, stiffness: 110 });
  const sub = springAt(frame, VO.including - 0.05, { damping: 14, stiffness: 140 });
  return (
    <Fade a={a} b={b}>
      <ReportBg light />
      <SectionTag n="04" label="RESEARCH SCOPE" at={a + 0.2} light />
      <div style={{ position: "absolute", left: 110, width: 760, top: 330 }}>
        <KineticText text={"KRI’S RESEARCH\nALSO EXPLORES…"} start={VO.kri2 - 0.1} stagger={0.12} size={88} letterSpacing={-3} color={INK} align="left" accent={["KRI’S"]} />
      </div>
      <PaperCard x={940} y={150} w={870} h={720} p={card}>
        <div style={{ position: "absolute", left: 50, top: 40, right: 50, fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.blue, fontWeight: 700 }}>CONTENTS</div>
        {ROWS.map((r, i) => {
          const p = tween(t, [r.at - 0.15, r.at + 0.35], [0, 1], EASE_IN_OUT);
          const s = springAt(frame, r.at - 0.15, { damping: 15, stiffness: 160 });
          return (
            <div key={r.n} style={{ position: "absolute", left: 40, right: 40, top: 110 + i * 130, height: 104, opacity: 0.35 + 0.65 * Math.min(1, s) }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 12, background: "rgba(0,123,255,0.12)", transform: `scaleX(${p})`, transformOrigin: "0 50%" }} />
              <div style={{ position: "absolute", left: 18, top: 22, width: 60, height: 60, borderRadius: 30, background: p > 0.5 ? C.blue : "rgba(7,28,53,0.12)", color: C.white, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center" }}>{r.n}</div>
              <div style={{ position: "absolute", left: 104, top: 26, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 46, letterSpacing: -1, color: INK }}>{r.label}</div>
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 40, right: 40, top: 520, height: 150, borderRadius: 14, border: `2px dashed ${C.blue}`, opacity: Math.min(1, sub), transform: `translateY(${(1 - Math.min(1, sub)) * 20}px)` }}>
          <div style={{ position: "absolute", left: 28, top: 30 }}><Shrimp size={150} color={INK} accent={C.blue} /></div>
          <div style={{ position: "absolute", left: 210, top: 26, right: 20 }}>
            <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 2, color: C.blue, fontWeight: 700 }}>INCLUDING</div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 42, color: INK, lineHeight: 1.1, marginTop: 6 }}>The shrimp farming sector</div>
          </div>
        </div>
      </PaperCard>
      <SourceNote from={a + 0.3} to={b + 0.5} light />
    </Fade>
  );
};
