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

const BX = 120, BASE = 1260, BW = 150, GAP = 70, HH = 360;

/** Scene 7 — a farmer's high harvest in one season; can it be kept up season after season? (concept, no figures) */
export const S07Seasons: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s7;
  const panel = springAt(frame, VO.bayangkan, { damping: 16, stiffness: 110 });
  const far = springAt(frame, VO.farmer1 - 0.1, { damping: 14, stiffness: 130 });
  const g1 = tween(t, [VO.tinggi - 0.3, VO.tinggi + 0.5], [0, 1], EASE_OUT);
  const head2 = t > VO.tapi3 - 0.1;
  const fin = tween(t, [VO.itulah - 0.2, VO.itulah + 0.2], [0, 1], EASE_IN_OUT);
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={30} seed="s7" color={C.cyan} opacity={0.3} speed={20} />
      <SectionTag n="06" label="SENARIO" at={a + 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 320, opacity: 1 - fin }}>
        {!head2 ? (
          <KineticText text={"HASIL TINGGI\nSATU MUSIM"} start={VO.farmer1 - 0.1} stagger={0.15} size={104} letterSpacing={-4} accent={["TINGGI"]} />
        ) : (
          <KineticText text={"MUSIM-MUSIM\nSETERUSNYA?"} start={VO.tapi3 - 0.05} stagger={0.15} size={104} letterSpacing={-4} accent={["SETERUSNYA?"]} />
        )}
      </div>
      <div style={{ opacity: 1 - fin }}>
        <HudPanel x={90} y={640} w={900} h={700} p={panel}>
          <div style={{ position: "absolute", left: 30, top: 24, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 3, color: C.ice }}>HASIL MENGIKUT MUSIM</div>
        </HudPanel>
        <ConceptTag x={560} y={656} opacity={Math.min(1, panel)} />
        {/* farmer */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: Math.min(1, far) }}>
          <Farmer x={830} y={BASE} s={1.1} color="#CFE7F5" arm={Math.sin(t * 2) * 0.2} />
        </svg>
        <div style={{ position: "absolute", left: 0, top: BASE, width: 1080, height: 3, background: "rgba(229,245,255,0.4)" }} />
        {[0, 1, 2].map((i) => {
          const x = BX + i * (BW + GAP);
          if (i === 0) {
            return (
              <div key={i}>
                <div style={{ position: "absolute", left: x, top: BASE - HH * g1, width: BW, height: HH * g1, borderRadius: "10px 10px 0 0", background: `linear-gradient(180deg, ${C.cyan}, ${C.blue})`, boxShadow: "0 0 30px rgba(0,212,239,0.35)" }} />
                <div style={{ position: "absolute", left: x - 20, width: BW + 40, top: BASE - HH - 60, textAlign: "center", fontFamily: FONT_BODY, fontWeight: 800, fontSize: 26, color: C.cyan, opacity: g1 }}>Hasil tinggi</div>
                <div style={{ position: "absolute", left: x - 20, width: BW + 40, top: BASE + 14, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.ice }}>MUSIM 1</div>
              </div>
            );
          }
          const at = VO.kekalkan + (i - 1) * 0.6;
          const p = springAt(frame, at, { damping: 13, stiffness: 150 });
          return (
            <div key={i} style={{ opacity: Math.min(1, p) }}>
              <div style={{ position: "absolute", left: x, top: BASE - HH, width: BW, height: HH, borderRadius: "10px 10px 0 0", border: `3px dashed ${C.ice}`, borderBottom: "none", opacity: 0.6 }} />
              <div style={{ position: "absolute", left: x, width: BW, top: BASE - HH / 2 - 60, textAlign: "center", fontSize: 100, fontWeight: 900, color: C.white, transform: `scale(${p})` }}>?</div>
              <div style={{ position: "absolute", left: x - 20, width: BW + 40, top: BASE + 14, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.ice }}>MUSIM {i + 1}</div>
            </div>
          );
        })}
      </div>
      {t > VO.itulah - 0.2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 620 }}>
          <KineticText text={"ITULAH\nCABARANNYA"} start={VO.itulah - 0.1} stagger={0.2} size={130} letterSpacing={-5} mode="slam" accent={["CABARANNYA"]} />
          <div style={{ textAlign: "center", marginTop: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 38, color: C.ice, opacity: tween(t, [VO.fikirkan - 0.5, VO.fikirkan], [0, 1]) }}>yang perlu kita fikirkan</div>
        </div>
      )}
    </Fade>
  );
};
