import React from "react";
import { AbsoluteFill, random } from "remotion";
import { EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { FlatPond, Pellet, V, VFish } from "../components/Vec";

const SURF = 620;
const BED = 1500;
const DROP0 = VO.makanan2 - 0.2;

/** Scene 3 — the fish is full; uneaten feed sinks and piles up on the pond bottom. */
export const S03Leftover: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [8.35, 8.75], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [12.65, 12.95], [0, 1], EASE_IN_OUT);
  const full = tween(t, [VO.kenyang - 0.3, VO.kenyang + 0.3], [0, 1], EASE_IN_OUT);
  const bubble = springAt(frame, VO.kenyang - 0.05, { damping: 11, stiffness: 220 });
  const turn = tween(t, [VO.makanan2 + 0.2, VO.makanan2 + 0.6], [0, 1], EASE_IN_OUT);
  const pile = tween(t, [VO.habis, VO.kolam + 0.4], [0, 1]);
  const head = springAt(frame, VO.terkumpul - 0.1, { damping: 12, stiffness: 190 });
  const N = 34;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 300}px)` }}>
      <FlatPond surface={SURF} bed={BED}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          {/* sinking feed */}
          {new Array(N).fill(0).map((_, i) => {
            const s0 = DROP0 + i * 0.085;
            if (t < s0) return null;
            const x = 160 + random(`l${i}`) * 760;
            const restY = BED - 14 - Math.floor(random(`lk${i}`) * 4) * 16 - (Math.abs(x - 540) < 260 ? 12 : 0);
            const y = Math.min(restY, SURF - 120 + (t - s0) * (520 + random(`lv${i}`) * 200));
            return <Pellet key={i} x={x + Math.sin((t - s0) * 3 + i) * (y < restY ? 10 : 0)} y={y} r={11} />;
          })}
          {/* murky haze above the pile */}
          <ellipse cx={540} cy={BED - 30} rx={420 * pile} ry={70 * pile} fill={V.murky} opacity={0.35 * pile} />
          {/* fish: full, turning away from food */}
          <g transform={`translate(${540 - turn * 120} ${1000 + Math.sin(t * 2.4) * 10})`}>
            <VFish x={0} y={0} s={1.25} belly={0.35 + full * 0.65} mood={full > 0.5 ? "full" : "happy"} flip={turn > 0.5} />
          </g>
        </svg>
        {/* KENYANG speech bubble */}
        {t > VO.kenyang - 0.05 && (
          <div style={{ position: "absolute", left: 590 - turn * 360, top: 760, transform: `scale(${bubble})`, transformOrigin: "10% 100%" }}>
            <div style={{ position: "relative", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 64, color: V.ink, background: V.white, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 40, padding: "10px 34px", boxShadow: `8px 8px 0 ${V.ink}` }}>
              KENYANG!
              <div style={{ position: "absolute", left: 40, bottom: -30, width: 0, height: 0, borderLeft: "18px solid transparent", borderRight: "18px solid transparent", borderTop: `30px solid ${V.ink}` }} />
            </div>
          </div>
        )}
      </FlatPond>
      {/* scoop pouring feed at the surface */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${880 + Math.sin(t * 4) * 6} ${SURF - 90}) scale(0.8) rotate(${-25 - tween(t, [DROP0 - 0.4, DROP0], [0, 30])})`} opacity={tween(t, [DROP0 - 0.6, DROP0 - 0.3], [0, 1])}>
          <path d="M -90 -40 L 60 -40 L 40 60 L -70 60 Z" fill={V.gold} stroke={V.ink} strokeWidth={V.OUT} strokeLinejoin="round" />
          <rect x={58} y={-20} width={120} height={26} rx={12} fill={V.blue} stroke={V.ink} strokeWidth={V.OUT} />
          {[0, 1, 2].map((k) => <Pellet key={k} x={-50 + k * 34} y={-46} r={11} />)}
        </g>
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 270, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 76, letterSpacing: -2, color: V.ink, lineHeight: 1.05, opacity: tween(t, [VO.kalau, VO.kalau + 0.3], [0, 1]) * (1 - tween(t, [VO.terkumpul - 0.4, VO.terkumpul - 0.15], [0, 1])) }}>
        KALAU IKAN<br />DAH <span style={{ background: V.gold, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 16, padding: "0 16px" }}>KENYANG…</span>
      </div>
      {/* headline */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 230, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 1.02, transform: `scale(${0.6 + head * 0.4})`, opacity: Math.min(1, head * 2) }}>
        <div style={{ fontSize: 96, color: V.ink, letterSpacing: -3 }}>MAKANAN</div>
        <div style={{ display: "inline-block", fontSize: 104, letterSpacing: -3, color: V.white, background: V.coral, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 22, padding: "0 26px", boxShadow: `10px 10px 0 ${V.ink}` }}>TERKUMPUL</div>
      </div>
      {/* arrow to the pile */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: pile }}>
        <path d={`M 880 1240 Q 930 1340 820 ${BED - 70}`} stroke={V.ink} strokeWidth={10} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - pile} />
        <path d={`M 800 ${BED - 110} L 816 ${BED - 66} L 862 ${BED - 82}`} stroke={V.ink} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={pile > 0.9 ? 1 : 0} />
      </svg>
    </AbsoluteFill>
  );
};
