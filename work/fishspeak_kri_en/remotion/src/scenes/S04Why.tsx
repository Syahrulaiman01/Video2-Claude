import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { HudPanel } from "../components/Sci";
import { FishShape } from "../components/Underwater";
import { Bowl, Coins, Shrimp } from "../components/Glyphs";
import { FONT_BODY, FONT_DISPLAY, MONO, ReportBg, SectionTag } from "../components/Report";

/** Scene 4 — why it matters: not just farming fish and shrimp; food security and farmers' livelihoods. */
export const S04Why: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s4;
  const q = 1 - tween(t, [VO.because1 - 0.2, VO.because1 + 0.1], [0, 1], EASE_IN_OUT);
  const qm = springAt(frame, VO.why, { damping: 9, stiffness: 160 });
  const fish = springAt(frame, VO.fish - 0.1, { damping: 13, stiffness: 150 });
  const shrimp = springAt(frame, VO.shrimp1 - 0.1, { damping: 13, stiffness: 150 });
  const c1 = springAt(frame, VO.food - 0.15, { damping: 15, stiffness: 130 });
  const c2 = springAt(frame, VO.livelihoods - 0.15, { damping: 15, stiffness: 130 });
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={50} seed="s4" color={C.cyan} opacity={0.35} speed={22} />
      <div style={{ position: "absolute", inset: 0, opacity: q }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 60, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 700, lineHeight: 1, color: C.cyan, opacity: 0.12 * qm, transform: `scale(${0.6 + 0.4 * qm})` }}>?</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 290 }}>
          <KineticText text={"BUT WHY DOES\nTHIS MATTER?"} start={VO.why - 0.45} stagger={0.12} size={140} letterSpacing={-5} accent={["MATTER?"]} />
        </div>
      </div>
      {t > VO.because1 - 0.2 && (
        <>
          <SectionTag n="03" label="WHY IT MATTERS" at={VO.because1 - 0.1} />
          <div style={{ position: "absolute", left: 110, width: 820, top: 190 }}>
            <KineticText text={"NOT JUST FARMING\nFISH & SHRIMP"} start={VO.because1} stagger={0.1} size={86} letterSpacing={-3} align="left" accent={["FISH", "SHRIMP"]} />
          </div>
          <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
            <g opacity={Math.min(1, fish)} transform={`translate(300 600) scale(${fish}) translate(-300 -600)`}>
              <FishShape x={300} y={600} s={1.9} color="#CFEFFA" wag={Math.sin(t * 6)} />
            </g>
          </svg>
          <div style={{ position: "absolute", left: 520, top: 480, opacity: Math.min(1, shrimp), transform: `scale(${shrimp})` }}>
            <Shrimp size={330} color="#FFD3C2" accent={C.cyan} />
          </div>
        </>
      )}
      <div style={{ position: "absolute", left: 1010, top: 210, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.cyan, opacity: Math.min(1, c1) }}>IMPACT ON THE NATION</div>
      {[
        { p: c1, y: 260, icon: <Bowl size={140} />, k: "FOOD SECURITY", v: "supporting our nation’s food security" },
        { p: c2, y: 540, icon: <Coins size={140} />, k: "FARMERS’ LIVELIHOODS", v: "supporting the livelihoods of farmers" },
      ].map((c) => (
        <HudPanel key={c.k} x={1010} y={c.y} w={800} h={240} p={c.p}>
          <div style={{ position: "absolute", left: 40, top: 50 }}>{c.icon}</div>
          <div style={{ position: "absolute", left: 220, right: 30, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 52, letterSpacing: -1, color: C.white, lineHeight: 1 }}>{c.k}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 30, color: C.ice, opacity: 0.85 }}>{c.v}</div>
          </div>
        </HudPanel>
      ))}
    </Fade>
  );
};
