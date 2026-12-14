import React from "react";
import { C, EASE_IN_OUT, EASE_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { KineticText } from "../components/KineticText";
import { CORAL, FONT_BODY, FONT_DISPLAY, INK, MONO, ReportBg, SectionTag, SourceNote } from "../components/Report";

const BASE = 1250, HMAX = 640, BW = 270;
const H12 = HMAX, H25 = (HMAX * 500) / 634; // bar heights in proportion to the stated figures
const X12 = 180, X25 = 630;

/** Scene 3 — 2012 vs 2025 bars, then the 21.2% gap. */
export const S03Compare: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s3;
  const g12 = tween(t, [a + 0.2, a + 0.9], [0, 1], EASE_OUT);
  const g25 = tween(t, [VO.y2025 - 0.1, VO.n500 + 0.2], [0, 1], EASE_IN_OUT);
  const lab25 = tween(t, [VO.n500 - 0.1, VO.n500 + 0.3], [0, 1]);
  const gap = tween(t, [VO.pct - 0.4, VO.pct + 0.2], [0, 1], EASE_IN_OUT);
  const pct = springAt(frame, VO.pct - 0.05, { damping: 11, stiffness: 170 });
  const head1 = 1 - tween(t, [VO.maksudnya - 0.1, VO.maksudnya + 0.2], [0, 1]);
  const rec = tween(t, [VO.tertinggi - 0.1, VO.tertinggi + 0.3], [0, 1]);
  const Bar: React.FC<{ x: number; h: number; p: number; fill: string; top: string; sub: string; year: string; o?: number }> = ({ x, h, p, fill, top, sub, year, o = 1 }) => (
    <>
      <div style={{ position: "absolute", left: x, top: BASE - h * p, width: BW, height: h * p, background: fill, borderRadius: "10px 10px 0 0", boxShadow: "0 20px 40px rgba(7,28,53,0.18)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 26, textAlign: "center", opacity: o }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 64, color: C.white, letterSpacing: -2, lineHeight: 1 }}>{top}</div>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 24, color: "rgba(255,255,255,0.85)", marginTop: 6 }}>{sub}</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: x, width: BW, top: BASE + 16, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 38, color: INK, opacity: p > 0 ? 1 : 0 }}>{year}</div>
    </>
  );
  return (
    <Fade a={a} b={b}>
      <ReportBg light />
      <SectionTag n="02" label="PERBANDINGAN PENGELUARAN" at={a + 0.2} light />
      <div style={{ position: "absolute", left: 0, right: 0, top: 320, opacity: head1 }}>
        <div style={{ textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 104, letterSpacing: -3, color: INK, opacity: tween(t, [a + 0.2, a + 0.6], [0, 1]) }}>
          2012 <span style={{ color: "rgba(7,28,53,0.35)", fontSize: 70 }}>vs</span> <span style={{ color: C.blue }}>2025</span>
        </div>
        <div style={{ textAlign: "center", fontFamily: MONO, fontSize: 26, letterSpacing: 2, color: "rgba(7,28,53,0.6)", marginTop: 8 }}>pengeluaran aquaculture (tan metrik)</div>
      </div>
      {t > VO.pct - 0.2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 300 }}>
          <KineticText text={"MASIH 21.2%\nLEBIH RENDAH"} start={VO.pct - 0.15} stagger={0.1} size={100} letterSpacing={-3} color={INK} accentFill={`linear-gradient(100deg, ${CORAL}, #E0453A)`} accent={["21.2%"]} />
          <div style={{ textAlign: "center", fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: "rgba(7,28,53,0.7)", marginTop: 6, opacity: rec }}>berbanding rekod tertinggi 2012</div>
        </div>
      )}
      {/* baseline */}
      <div style={{ position: "absolute", left: 120, right: 120, top: BASE, height: 3, background: "rgba(7,28,53,0.4)" }} />
      <Bar x={X12} h={H12} p={g12} fill={INK} top="634 ribu+" sub="tan metrik" year="2012" />
      <Bar x={X25} h={H25} p={g25} fill={C.blue} top="~500 ribu" sub="tan metrik" year="2025" o={lab25} />
      {/* record reference line + gap */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={X12} x2={X12 + (X25 + BW + 40 - X12) * gap} y1={BASE - H12} y2={BASE - H12} stroke={INK} strokeWidth={3} strokeDasharray="12 10" opacity={0.6} />
        <rect x={X25} y={BASE - H12} width={BW} height={(H12 - H25) * gap} fill={CORAL} opacity={0.14} />
        <path d={`M ${X25 + BW + 18} ${BASE - H12} h 16 v ${(H12 - H25) * gap} h -16`} stroke={CORAL} strokeWidth={5} fill="none" opacity={gap} />
      </svg>
      <div style={{ position: "absolute", left: X25, width: BW, top: BASE - H12 + (H12 - H25) / 2 - 42, textAlign: "center", transform: `scale(${pct})`, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 68, letterSpacing: -2, color: CORAL }}>−21.2%</div>
      <div style={{ position: "absolute", left: X12, width: BW, top: BASE - H12 - 52, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: INK, opacity: g12 * (1 - gap) }}>★ REKOD</div>
      <SourceNote from={a} to={b + 0.5} light />
    </Fade>
  );
};
