import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { KineticText } from "../components/KineticText";
import { CORAL, FONT_BODY, INK, MONO, PaperCard, ReportBg, SectionTag } from "../components/Report";

const CW = 780, CH = 440;
const spike = (u: number) => 0.15 + 0.7 * Math.exp(-Math.pow((u - 0.18) / 0.09, 2)) + 0.05 * Math.sin(u * 20) * (u > 0.3 ? 1 : 0) - 0.05 * u;
const steady = (u: number) => 0.22 + 0.38 * u + 0.025 * Math.sin(u * 14);

const Path: React.FC<{ f: (u: number) => number; p: number; color: string; w?: number; dash?: string }> = ({ f, p, color, w = 7, dash }) => {
  const n = 90, k = Math.max(1, Math.round(p * n));
  const pts = new Array(k + 1).fill(0).map((_, i) => `${(i / n) * CW},${CH - f(i / n) * CH}`);
  return <path d={"M " + pts.join(" L ")} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
};

/** Scene 10 — conclusion: success is measured by how well production is sustained, not just today's output (concept chart). */
export const S10Sustain: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s10;
  const card = springAt(frame, VO.kejayaan, { damping: 16, stiffness: 110 });
  const l1 = tween(t, [VO.diukur - 0.3, VO.ini + 0.3], [0, 1], EASE_IN_OUT);
  const l2 = tween(t, [VO.sejauh - 0.2, VO.depan + 0.2], [0, 1], EASE_IN_OUT);
  const swap = t > VO.tetapi2 - 0.1;
  return (
    <Fade a={a} b={b}>
      <ReportBg light />
      <SectionTag n="09" label="KESIMPULAN" at={a + 0.3} light />
      <div style={{ position: "absolute", left: 0, right: 0, top: 320 }}>
        {!swap ? (
          <KineticText text={"BUKAN SEKADAR BERAPA\nBANYAK HASIL HARI INI"} start={VO.kejayaan - 0.1} stagger={0.1} size={70} letterSpacing={-2} color={INK} accent={["HARI", "INI"]} accentFill={`linear-gradient(100deg, ${CORAL}, #E0453A)`} />
        ) : (
          <KineticText text={"TETAPI SEJAUH MANA\nKITA MAMPU KEKALKAN"} start={VO.tetapi2 - 0.05} stagger={0.1} size={70} letterSpacing={-2} color={INK} accent={["KEKALKAN"]} />
        )}
      </div>
      <PaperCard x={90} y={600} w={900} h={720} p={card}>
        <div style={{ position: "absolute", left: 40, top: 30, right: 40, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: C.blue }}>
          <span>PENGELUARAN DARI MASA KE MASA</span>
          <span style={{ color: "rgba(7,28,53,0.55)" }}>● ILUSTRASI KONSEP</span>
        </div>
        <svg width={CW} height={CH} style={{ position: "absolute", left: 70, top: 110, overflow: "visible" }}>
          <line x1={0} x2={0} y1={0} y2={CH} stroke="rgba(7,28,53,0.35)" strokeWidth={3} />
          <line x1={0} x2={CW} y1={CH} y2={CH} stroke="rgba(7,28,53,0.35)" strokeWidth={3} />
          {[0.25, 0.5, 0.75].map((g) => <line key={g} x1={0} x2={CW} y1={CH * g} y2={CH * g} stroke="rgba(7,28,53,0.08)" strokeWidth={2} />)}
          <Path f={spike} p={l1} color={CORAL} w={6} />
          <Path f={steady} p={l2} color={C.blue} w={9} />
        </svg>
        <div style={{ position: "absolute", left: 70, top: 110 + CH + 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK }}>HARI INI</div>
        <div style={{ position: "absolute", right: 50, top: 110 + CH + 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: INK }}>MASA DEPAN →</div>
        <div style={{ position: "absolute", left: 40, right: 40, bottom: 34, display: "flex", gap: 30, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 26, color: INK }}>
          <span style={{ opacity: l1 > 0 ? 1 : 0 }}><span style={{ color: CORAL }}>━</span> Hasil tinggi sekali sahaja</span>
          <span style={{ opacity: l2 > 0 ? 1 : 0 }}><span style={{ color: C.blue }}>━</span> Pengeluaran yang dikekalkan</span>
        </div>
      </PaperCard>
    </Fade>
  );
};
