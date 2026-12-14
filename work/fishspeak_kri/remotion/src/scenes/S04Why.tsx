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

/** Scene 4 — why it matters: not just farming fish and shrimp; national food supply and farmers' income. */
export const S04Why: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s4;
  const q = 1 - tween(t, [VO.sebab1 - 0.2, VO.sebab1 + 0.1], [0, 1], EASE_IN_OUT);
  const qm = springAt(frame, VO.kenapa + 0.3, { damping: 9, stiffness: 160 });
  const fish = springAt(frame, VO.ikan1 - 0.1, { damping: 13, stiffness: 150 });
  const shrimp = springAt(frame, VO.udang1 - 0.1, { damping: 13, stiffness: 150 });
  const up = tween(t, [VO.industri1 - 0.1, VO.industri1 + 0.5], [0, 1], EASE_IN_OUT);
  const c1 = springAt(frame, VO.bekalan - 0.1, { damping: 15, stiffness: 130 });
  const c2 = springAt(frame, VO.pendapatan - 0.15, { damping: 15, stiffness: 130 });
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={40} seed="s4" color={C.cyan} opacity={0.35} speed={22} />
      {/* question */}
      <div style={{ position: "absolute", inset: 0, opacity: q }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 420, lineHeight: 1, color: C.cyan, opacity: 0.16 * qm, transform: `scale(${0.6 + 0.4 * qm})` }}>?</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 600 }}>
          <KineticText text={"TAPI KENAPA\nPERKARA NI\nPENTING?"} start={VO.kenapa - 0.35} stagger={0.12} size={120} letterSpacing={-4} accent={["PENTING?"]} />
        </div>
      </div>
      {t > VO.sebab1 - 0.2 && (
        <>
          <SectionTag n="03" label="KEPENTINGAN INDUSTRI" at={VO.sebab1 - 0.1} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 310, transform: `translateY(${-up * 30}px)` }}>
            <KineticText text={"BUKAN SEKADAR TERNAK\nIKAN & UDANG"} start={VO.sebab1} stagger={0.1} size={74} letterSpacing={-2} accent={["IKAN", "UDANG"]} />
          </div>
          {/* species */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 260, transform: `translateY(${-up * 40}px) scale(${1 - up * 0.2})`, transformOrigin: "540px 560px" }}>
            <svg width={1080} height={260} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              <g opacity={Math.min(1, fish)} transform={`translate(330 130) scale(${fish}) translate(-330 -130)`}>
                <FishShape x={330} y={130} s={1.8} color="#CFEFFA" wag={Math.sin(t * 6)} />
              </g>
            </svg>
            <div style={{ position: "absolute", left: 580, top: 20, opacity: Math.min(1, shrimp), transform: `scale(${shrimp})` }}>
              <Shrimp size={330} color="#FFD3C2" accent={C.cyan} />
            </div>
          </div>
        </>
      )}
      {/* impacts */}
      {[
        { p: c1, y: 880, icon: <Bowl size={130} />, k: "BEKALAN MAKANAN", v: "memastikan bekalan makanan negara mencukupi" },
        { p: c2, y: 1120, icon: <Coins size={130} />, k: "PENDAPATAN PENTERNAK", v: "menyokong pendapatan para penternak" },
      ].map((c) => (
        <HudPanel key={c.k} x={90} y={c.y} w={900} h={210} p={c.p}>
          <div style={{ position: "absolute", left: 34, top: 40 }}>{c.icon}</div>
          <div style={{ position: "absolute", left: 200, right: 30, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 8 }}>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 50, letterSpacing: -1, color: C.white, lineHeight: 1 }}>{c.k}</div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 28, color: C.ice, opacity: 0.85 }}>{c.v}</div>
          </div>
        </HudPanel>
      ))}
      <div style={{ position: "absolute", left: 90, top: 840, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.cyan, opacity: Math.min(1, c1) }}>KESAN KEPADA NEGARA</div>
    </Fade>
  );
};
