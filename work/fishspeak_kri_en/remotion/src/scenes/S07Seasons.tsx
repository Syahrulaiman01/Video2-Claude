import React from "react";
import { C, EASE_IN_OUT, EASE_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { HudPanel } from "../components/Sci";
import { ConceptTag } from "../components/Science";
import { Farmer } from "../components/Illustrations";
import { FONT_BODY, MONO, ReportBg, SectionTag } from "../components/Report";

const BX = 1050, BASE = 790, BW = 140, GAP = 60, HH = 380;

/** Scene 7 — an excellent harvest this season; can it be maintained in the following seasons? (concept, no figures) */
export const S07Seasons: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s7;
  const panel = springAt(frame, VO.imagine, { damping: 16, stiffness: 110 });
  const far = springAt(frame, VO.farmer2 - 0.1, { damping: 14, stiffness: 130 });
  const g1 = tween(t, [VO.excellent - 0.2, VO.harvest + 0.5], [0, 1], EASE_OUT);
  const head2 = t > VO.maintain - 0.5;
  const fin = tween(t, [VO.thats3 - 0.2, VO.thats3 + 0.2], [0, 1], EASE_IN_OUT);
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={40} seed="s7" color={C.cyan} opacity={0.3} speed={20} />
      <SectionTag n="06" label="SCENARIO" at={a + 0.3} />
      <div style={{ position: "absolute", left: 110, width: 800, top: 300, opacity: 1 - fin }}>
        {!head2 ? (
          <KineticText text={"AN EXCELLENT\nHARVEST THIS\nSEASON"} start={VO.imagine} stagger={0.12} size={100} letterSpacing={-4} align="left" accent={["EXCELLENT"]} />
        ) : (
          <KineticText text={"BUT IN THE\nFOLLOWING\nSEASONS?"} start={VO.maintain - 0.45} stagger={0.12} size={100} letterSpacing={-4} align="left" accent={["SEASONS?"]} />
        )}
      </div>
      <div style={{ opacity: 1 - fin }}>
        <HudPanel x={990} y={150} w={820} h={740} p={panel}>
          <div style={{ position: "absolute", left: 30, top: 24, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: C.ice }}>HARVEST BY SEASON</div>
        </HudPanel>
        <ConceptTag x={1490} y={166} opacity={Math.min(1, panel)} text="CONCEPT ILLUSTRATION" />
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: Math.min(1, far) }}>
          <Farmer x={1700} y={BASE} s={1.05} color="#CFE7F5" arm={Math.sin(t * 2) * 0.2} />
        </svg>
        <div style={{ position: "absolute", left: 990, width: 820, top: BASE, height: 3, background: "rgba(229,245,255,0.4)" }} />
        {[0, 1, 2].map((i) => {
          const x = BX + i * (BW + GAP);
          if (i === 0) {
            return (
              <div key={i}>
                <div style={{ position: "absolute", left: x, top: BASE - HH * g1, width: BW, height: HH * g1, borderRadius: "10px 10px 0 0", background: `linear-gradient(180deg, ${C.cyan}, ${C.blue})`, boxShadow: "0 0 30px rgba(0,212,239,0.35)" }} />
                <div style={{ position: "absolute", left: x - 60, width: BW + 120, top: BASE - HH - 50, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, whiteSpace: "nowrap", color: C.cyan, opacity: g1 }}>Excellent harvest</div>
                <div style={{ position: "absolute", left: x - 30, width: BW + 60, top: BASE + 14, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.ice }}>SEASON 1</div>
              </div>
            );
          }
          const at = VO.following - 0.1 + (i - 1) * 0.4;
          const p = springAt(frame, at, { damping: 13, stiffness: 150 });
          return (
            <div key={i} style={{ opacity: Math.min(1, p) }}>
              <div style={{ position: "absolute", left: x, top: BASE - HH, width: BW, height: HH, borderRadius: "10px 10px 0 0", border: `3px dashed ${C.ice}`, borderBottom: "none", opacity: 0.6 }} />
              <div style={{ position: "absolute", left: x, width: BW, top: BASE - HH / 2 - 60, textAlign: "center", fontSize: 100, fontWeight: 900, color: C.white, transform: `scale(${p})` }}>?</div>
              <div style={{ position: "absolute", left: x - 30, width: BW + 60, top: BASE + 14, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, color: C.ice }}>SEASON {i + 1}</div>
            </div>
          );
        })}
      </div>
      {t > VO.thats3 - 0.2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
          <KineticText text={"THAT’S THE\nCHALLENGE"} start={VO.thats3 - 0.1} stagger={0.2} size={150} letterSpacing={-6} mode="slam" accent={["CHALLENGE"]} />
          <div style={{ textAlign: "center", marginTop: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, color: C.ice, opacity: tween(t, [VO.think - 0.5, VO.think], [0, 1]) }}>we need to think about</div>
        </div>
      )}
    </Fade>
  );
};
