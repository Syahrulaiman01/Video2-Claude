import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { Particles } from "../components/Particles";
import { Kicker } from "../components/KineticText";
import { FONT_BODY, FONT_DISPLAY, MONO, ReportBg, SectionTag } from "../components/Report";

/** Scene 6 — the big question: not just grow, but remain sustainable in the long run. */
export const S06Question: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s6;
  const p1 = springAt(frame, VO.grow - 0.4, { damping: 14, stiffness: 150 });
  const p2 = springAt(frame, VO.remains - 0.1, { damping: 11, stiffness: 170 });
  const dim = tween(t, [VO.remains, VO.remains + 0.4], [0, 1], EASE_IN_OUT);
  const arrow = tween(t, [VO.sustainable - 0.1, VO.run], [0, 1], EASE_IN_OUT);
  const q = tween(t, [VO.build - 0.3, VO.build + 0.2], [0, 1]);
  return (
    <Fade a={a} b={b}>
      <ReportBg />
      <Particles count={50} seed="s6" color={C.cyan} opacity={0.35} speed={22} />
      <SectionTag n="05" label="THE BIG QUESTION" at={a + 0.3} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 150 }}>
        <Kicker text="SO, THE BIG QUESTION IS…" start={VO.big - 0.2} size={34} />
        <div style={{ textAlign: "center", marginTop: 20, fontFamily: FONT_BODY, fontWeight: 700, fontSize: 44, color: C.ice, opacity: q }}>How can we build an industry that…</div>
      </div>
      <div style={{ position: "absolute", left: 110, width: 760, top: 380, textAlign: "center", opacity: Math.min(1, p1) * (1 - dim * 0.55), transform: `scale(${(0.9 + 0.1 * p1) * (1 - dim * 0.12)})` }}>
        <div style={{ fontFamily: MONO, fontSize: 32, letterSpacing: 4, color: C.ice }}>DOESN’T JUST</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 170, letterSpacing: -6, color: C.white, lineHeight: 1.05 }}>GROW</div>
      </div>
      <div style={{ position: "absolute", left: 900, width: 60, top: 470, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 80, color: C.cyan, opacity: Math.min(1, p2) }}>→</div>
      <div style={{ position: "absolute", left: 940, width: 920, top: 400, textAlign: "center", opacity: Math.min(1, p2), transform: `scale(${0.7 + 0.3 * p2})` }}>
        <div style={{ fontFamily: MONO, fontSize: 32, letterSpacing: 4, color: C.cyan }}>BUT REMAINS</div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 112, letterSpacing: -4, lineHeight: 1.05, background: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`, WebkitBackgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 30px rgba(0,212,239,0.35))" }}>SUSTAINABLE</div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={300} x2={300 + 1320 * arrow} y1={770} y2={770} stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />
        {arrow > 0.97 && <path d="M 1620 770 l -26 -18 M 1620 770 l -26 18" stroke={C.cyan} strokeWidth={6} strokeLinecap="round" />}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 300 + i * 210;
          return x <= 300 + 1320 * arrow ? <circle key={i} cx={x} cy={770} r={10} fill={C.navy} stroke={C.cyan} strokeWidth={4} /> : null;
        })}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 806, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 38, letterSpacing: 6, color: C.white, opacity: tween(t, [VO.long - 0.5, VO.long - 0.1], [0, 1]) }}>IN THE LONG RUN</div>
    </Fade>
  );
};
