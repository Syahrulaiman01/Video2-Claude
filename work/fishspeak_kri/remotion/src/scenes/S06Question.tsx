import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Particles } from "../components/Particles";
import { Kicker } from "../components/KineticText";
import { FONT_BODY, FONT_DISPLAY, MONO, ReportBg, SectionTag } from "../components/Report";

/** Scene 6 — the question: not just growing, but lasting for the long term. */
export const S06Question: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s6;
  const p1 = springAt(frame, VO.bukan2 - 0.1, { damping: 14, stiffness: 150 });
  const p2 = springAt(frame, VO.tetapi1 - 0.05, { damping: 11, stiffness: 170 });
  const dim = tween(t, [VO.tetapi1, VO.tetapi1 + 0.4], [0, 1], EASE_IN_OUT);
  const arrow = tween(t, [VO.jangka - 0.2, VO.panjang + 0.4], [0, 1], EASE_IN_OUT);
  const q = tween(t, [VO.pastikan - 0.2, VO.pastikan + 0.3], [0, 1]);
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={40} seed="s6" color={C.cyan} opacity={0.35} speed={22} />
      <SectionTag n="05" label="PERSOALAN" at={a + 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 330 }}>
        <Kicker text="PERSOALANNYA SEKARANG…" start={VO.persoalannya} size={34} />
        <div style={{ textAlign: "center", marginTop: 26, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 40, lineHeight: 1.3, color: C.ice, opacity: q }}>Macam mana nak pastikan<br />industri ni…</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: Math.min(1, p1) * (1 - dim * 0.55), transform: `scale(${(0.9 + 0.1 * p1) * (1 - dim * 0.15)})` }}>
        <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: C.ice }}>BUKAN SEKADAR</div>
        <div style={{ position: "relative", display: "inline-block", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 130, letterSpacing: -5, color: C.white, lineHeight: 1.05 }}>
          BERKEMBANG
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 880, textAlign: "center", opacity: Math.min(1, p2), transform: `scale(${0.7 + 0.3 * p2})` }}>
        <div style={{ fontFamily: MONO, fontSize: 30, letterSpacing: 4, color: C.cyan }}>TETAPI MAMPU</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 160, letterSpacing: -6, lineHeight: 1.05, background: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 30px rgba(0,212,239,0.35))" }}>BERTAHAN</div>
      </div>
      {/* long-term arrow */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <line x1={110} x2={110 + 840 * arrow} y1={1250} y2={1250} stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />
        {arrow > 0.97 && <path d="M 950 1250 l -26 -18 M 950 1250 l -26 18" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const x = 110 + i * 160;
          return x <= 110 + 840 * arrow ? <circle key={i} cx={x} cy={1250} r={10} fill={C.navy} stroke={C.cyan} strokeWidth={4} /> : null;
        })}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 40, letterSpacing: 6, color: C.white, opacity: tween(t, [VO.jangka, VO.jangka + 0.4], [0, 1]) }}>JANGKA MASA PANJANG</div>
    </Fade>
  );
};
