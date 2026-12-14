import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Particles } from "../components/Particles";
import { KineticText } from "../components/KineticText";
import { MONO, ReportBg, FONT_BODY, FONT_DISPLAY } from "../components/Report";

const X0 = 120, X1 = 960, Y = 1130;
const YEARS = new Array(14).fill(0).map((_, i) => 2012 + i);
const xOf = (i: number) => X0 + ((X1 - X0) * i) / 13;

/** Hook — "13 TAHUN, MASIH BELUM PECAH REKOD!" within the first seconds, over a 2012→2025 year axis. */
export const S01Hook: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s1;
  const run = tween(t, [1.0, VO.y2012a + 0.4], [0, 1], EASE_IN_OUT);
  const yr = Math.round(2012 + run * 13);
  const pin = springAt(frame, 0.9, { damping: 12, stiffness: 160 });
  const brace = tween(t, [VO.tahun13 - 0.1, VO.tahun13 + 0.5], [0, 1], EASE_IN_OUT);
  const pulse = t > VO.rekod1 ? 1 + 0.12 * Math.max(0, Math.sin((t - VO.rekod1) * 6)) * Math.exp(-(t - VO.rekod1) * 1.2) : 1;
  const hx = X0 + (X1 - X0) * run;
  return (
    <Fade a={a - 0.3} b={b}>
      <ReportBg />
      <Particles count={40} seed="s1" color={C.cyan} opacity={0.35} speed={20} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 236, display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.ice, opacity: tween(t, [0.05, 0.4], [0, 1]) }}>
        <span><span style={{ color: C.cyan }}>●</span> DATA INDUSTRI</span><span>AQUACULTURE · MALAYSIA</span>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 330 }}>
        <KineticText text="13 TAHUN," start={0.12} stagger={0.1} size={190} letterSpacing={-8} mode="slam" accent={["13"]} />
        <div style={{ height: 16 }} />
        <KineticText text={"MASIH BELUM\nPECAH REKOD!"} start={0.6} stagger={0.12} size={112} letterSpacing={-4} accent={["REKOD!"]} />
      </div>
      {/* year axis */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={X0} x2={X1} y1={Y} y2={Y} stroke="rgba(229,245,255,0.3)" strokeWidth={4} />
        <line x1={X0} x2={hx} y1={Y} y2={Y} stroke={C.cyan} strokeWidth={6} style={{ filter: "drop-shadow(0 0 8px #00D4EF)" }} />
        {YEARS.map((y, i) => (
          <line key={y} x1={xOf(i)} x2={xOf(i)} y1={Y - (i % 13 === 0 ? 22 : 12)} y2={Y + (i % 13 === 0 ? 22 : 12)} stroke={xOf(i) <= hx + 1 ? C.cyan : "rgba(229,245,255,0.4)"} strokeWidth={i % 13 === 0 ? 5 : 3} />
        ))}
        {/* 13-year brace */}
        <path d={`M ${X0} ${Y + 70} L ${X0} ${Y + 90} L ${X0 + (X1 - X0) * brace} ${Y + 90} ${brace > 0.99 ? `L ${X1} ${Y + 70}` : ""}`} stroke={C.ice} strokeWidth={3} fill="none" opacity={brace} />
        {/* record pin at 2012 */}
        <g transform={`translate(${X0} ${Y - 40}) scale(${pin * pulse})`} opacity={Math.min(1, pin)}>
          <path d="M0 0 C -30 -30, -38 -60, -38 -80 A 38 38 0 1 1 38 -80 C 38 -60, 30 -30, 0 0 Z" fill={C.cyan} />
          <path d="M0 -100 L 7 -86 L 22 -84 L 11 -73 L 14 -58 L 0 -66 L -14 -58 L -11 -73 L -22 -84 L -7 -86 Z" fill={C.navy} />
        </g>
        {/* now marker */}
        {run > 0.98 && <circle cx={X1} cy={Y} r={14} fill={C.white} stroke={C.cyan} strokeWidth={5} />}
      </svg>
      <div style={{ position: "absolute", left: X0 - 100, width: 200, top: Y + 36, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.cyan, opacity: pin }}>2012</div>
      <div style={{ position: "absolute", left: X0 - 40, top: Y - 210, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: C.navy, background: C.cyan, padding: "4px 12px", borderRadius: 6, opacity: pin }}>REKOD</div>
      <div style={{ position: "absolute", left: X1 - 100, width: 200, top: Y + 36, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 30, color: run > 0.98 ? C.white : "rgba(229,245,255,0.5)" }}>2025</div>
      {/* moving year readout */}
      <div style={{ position: "absolute", left: hx - 110, width: 220, top: Y - 300, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 56, color: C.white, opacity: run > 0.02 && run < 0.985 ? 1 : 0, fontVariantNumeric: "tabular-nums" }}>{yr}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: Y + 108, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 44, letterSpacing: 4, color: C.ice, opacity: brace }}>13+ TAHUN</div>
    </Fade>
  );
};
