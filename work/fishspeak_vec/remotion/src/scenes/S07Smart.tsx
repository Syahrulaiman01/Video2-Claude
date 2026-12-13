import React from "react";
import { AbsoluteFill, random } from "remotion";
import { EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { DotBg, Pellet, V, VFish } from "../components/Vec";

const FLIP = VO.tapi2 - 0.1;
const PLAN = [
  { label: "Pagi", at: VO.kita + 0.2 },
  { label: "Tengah hari", at: VO.kita + 0.55 },
  { label: "Petang", at: VO.kita + 0.9 },
];

const Mound: React.FC = () => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <ellipse cx={540} cy={1172} rx={250} ry={22} fill="rgba(7,28,53,0.15)" />
    {new Array(9).fill(0).map((_, b) =>
      new Array(13 - b).fill(0).map((__, k) => (
        <Pellet key={`${b}-${k}`} x={540 + (k - (12 - b) / 2) * 30 + (random(`m${b}${k}`) - 0.5) * 6} y={1150 - b * 25} r={15} />
      )),
    )}
  </svg>
);

/** Scene 7 — it's not that the fish need more feed; we need smarter management. */
export const S07Smart: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [30.2, 30.6], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [36.7, 37.0], [0, 1], EASE_IN_OUT);
  const flip = tween(t, [FLIP, FLIP + 0.5], [0, 1], EASE_IN_OUT);
  const strike = tween(t, [VO.makanan7 - 0.1, VO.makanan7 + 0.35], [0, 1], EASE_IN_OUT);
  const pileP = springAt(frame, VO.bukan2 - 0.2, { damping: 11, stiffness: 160 });
  const shake = Math.sin(t * 9) * 14 * tween(t, [VO.bukan2, VO.bukan2 + 0.3], [0, 1]);
  const big = springAt(frame, VO.pengurusan - 0.08, { damping: 10, stiffness: 210 });
  const bulb = springAt(frame, VO.bijak - 0.05, { damping: 8, stiffness: 240 });
  const sideA = flip < 0.5;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), transform: `translateY(${(1 - enter) * 200}px)` }}>
      <DotBg bg={sideA ? V.ice : V.cyan} dot={sideA ? "rgba(0,123,255,0.12)" : "rgba(7,28,53,0.12)"} />
      <AbsoluteFill style={{ transform: `perspective(1600px) rotateY(${flip < 0.5 ? flip * 180 : (flip - 1) * 180}deg)` }}>
        {sideA ? (
          <AbsoluteFill>
            <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 70, letterSpacing: -2, lineHeight: 1.08, color: V.ink, opacity: tween(t, [VO.kadang, VO.kadang + 0.3], [0, 1]) }}>
              BUKAN IKAN<br />YANG PERLUKAN…
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 0, transform: `scale(${pileP})`, transformOrigin: "540px 1150px" }}>
              <Mound />
            </div>
            <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
              <VFish x={860 + shake} y={1040} s={0.85} flip mood="calm" />
            </svg>
            <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}>
              <div style={{ position: "relative", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 78, letterSpacing: -3, lineHeight: 1.05, textAlign: "center", color: V.ink, background: V.white, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 26, padding: "10px 30px", boxShadow: `10px 10px 0 ${V.ink}`, opacity: Math.min(1, pileP * 2) }}>
                LEBIH BANYAK<br />MAKANAN
                <svg width={620} height={240} style={{ position: "absolute", left: -20, top: -20, overflow: "visible" }}>
                  <line x1={0} y1={200} x2={620 * strike} y2={200 - 180 * strike} stroke={V.coral} strokeWidth={22} strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </AbsoluteFill>
        ) : (
          <AbsoluteFill style={{ transform: "scaleX(1)" }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 245, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 56, letterSpacing: -2, color: V.ink, opacity: tween(t, [VO.kita - 0.1, VO.kita + 0.2], [0, 1]) }}>
              TAPI KITA YANG PERLUKAN
            </div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 340, textAlign: "center", transform: `scale(${t > VO.pengurusan - 0.08 ? 1.4 - big * 0.4 : 0})`, opacity: Math.min(1, big * 2) }}>
              <div style={{ display: "inline-block", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 96, letterSpacing: -3, lineHeight: 1.04, color: V.white, background: V.ink, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 26, padding: "8px 30px", boxShadow: `10px 10px 0 ${V.blue}` }}>
                PENGURUSAN<br /><span style={{ color: V.gold }}>LEBIH BIJAK</span>
              </div>
            </div>
            {/* lightbulb */}
            <svg width={160} height={200} style={{ position: "absolute", left: 880, top: 430, transform: `scale(${bulb}) rotate(${(1 - bulb) * 40}deg)`, overflow: "visible" }}>
              {new Array(6).fill(0).map((_, i) => {
                const a = (-150 + i * 24) * (Math.PI / 180);
                return <line key={i} x1={80 + Math.cos(a) * 70} y1={80 + Math.sin(a) * 70} x2={80 + Math.cos(a) * 92} y2={80 + Math.sin(a) * 92} stroke={V.ink} strokeWidth={7} strokeLinecap="round" />;
              })}
              <circle cx={80} cy={80} r={52} fill={V.gold} stroke={V.ink} strokeWidth={7} />
              <rect x={58} y={126} width={44} height={34} rx={8} fill={V.white} stroke={V.ink} strokeWidth={6} />
            </svg>
            {/* feeding plan card */}
            <div style={{ position: "absolute", left: 90, top: 700, width: 900, background: V.white, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 34, boxShadow: `12px 12px 0 ${V.ink}`, padding: "26px 34px", boxSizing: "border-box", opacity: tween(t, [FLIP + 0.3, FLIP + 0.6], [0, 1]) }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 46, color: V.ink, marginBottom: 14 }}>Pelan pemberian makanan</div>
              {PLAN.map((p, i) => {
                const q = springAt(frame, p.at, { damping: 11, stiffness: 200 });
                return (
                  <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 22, padding: "14px 0", borderTop: i ? `3px dashed rgba(7,28,53,0.2)` : "none" }}>
                    <div style={{ width: 64, height: 64, borderRadius: 18, border: `5px solid ${V.ink}`, background: q > 0.5 ? V.green : V.ice, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {q > 0.5 && <svg width={40} height={40} style={{ transform: `scale(${q})` }}><path d="M 6 21 L 16 31 L 34 9" stroke={V.white} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    </div>
                    <div style={{ flex: 1, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 40, color: V.ink }}>{p.label}</div>
                    <svg width={140} height={50}>
                      {[0, 1, 2].map((k) => <Pellet key={k} x={30 + k * 40} y={26} r={13} o={q} />)}
                    </svg>
                  </div>
                );
              })}
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10, padding: "14px 20px", background: V.ice, borderRadius: 20, border: `4px solid ${V.ink}`, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 32, color: V.ink, opacity: tween(t, [VO.cara, VO.cara + 0.3], [0, 1]) }}>
                <svg width={60} height={38} viewBox="0 0 100 62"><path d="M 4 31 Q 50 -14 96 31 Q 50 76 4 31 Z" fill={V.white} stroke={V.ink} strokeWidth={8} /><circle cx={50} cy={31} r={15} fill={V.blue} /></svg>
                Pantau respons ikan & sukat jumlahnya
              </div>
            </div>
          </AbsoluteFill>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
