import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Particles } from "../components/Particles";
import { HudGrid, HudPanel, PelletDefs, SciPellet } from "../components/Sci";
import { KineticText } from "../components/KineticText";

const LensArt: React.FC = () => (
  <svg width={170} height={170}>
    <PelletDefs />
    <circle cx={85} cy={85} r={70} fill="rgba(0,212,239,0.08)" stroke={C.white} strokeWidth={6} />
    {[[70, 70], [100, 80], [80, 104]].map(([x, y], i) => <SciPellet key={i} x={x} y={y} r={18} />)}
  </svg>
);
const DialArt: React.FC = () => {
  const { t } = useTime();
  const a = t * 1.6;
  return (
    <svg width={170} height={170}>
      <circle cx={85} cy={85} r={68} fill="none" stroke="rgba(229,245,255,0.35)" strokeWidth={10} />
      {[0.12, 0.45, 0.78].map((u, i) => {
        const ang = u * Math.PI * 2 - Math.PI / 2;
        return <circle key={i} cx={85 + Math.cos(ang) * 68} cy={85 + Math.sin(ang) * 68} r={11} fill={C.cyan} style={{ filter: "drop-shadow(0 0 8px #00D4EF)" }} />;
      })}
      <line x1={85} y1={85} x2={85 + Math.cos(a) * 54} y2={85 + Math.sin(a) * 54} stroke={C.white} strokeWidth={6} strokeLinecap="round" />
      <circle cx={85} cy={85} r={8} fill={C.white} />
    </svg>
  );
};
const GaugeArt: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  const lv = 0.2 + 0.5 * tween(t, [s + 0.2, s + 1.0], [0, 1], EASE_IN_OUT);
  return (
    <svg width={170} height={170}>
      <rect x={55} y={14} width={60} height={142} rx={12} fill="rgba(229,245,255,0.1)" stroke={C.white} strokeWidth={5} />
      <rect x={61} y={150 - lv * 130} width={48} height={lv * 130} rx={6} fill={C.cyan} opacity={0.85} />
      {new Array(6).fill(0).map((_, i) => <line key={i} x1={120} x2={i % 2 ? 136 : 146} y1={30 + i * 22} y2={30 + i * 22} stroke={C.white} strokeWidth={4} strokeLinecap="round" />)}
    </svg>
  );
};

const ROWS = [
  { q: "APA?", sub: "jenis makanan", at: VO.apa - 0.1, y: 520 },
  { q: "BILA?", sub: "masa & kekerapan", at: VO.bila - 0.1, y: 830 },
  { q: "BERAPA BANYAK?", sub: "jumlah setiap kali", at: VO.berapa - 0.1, y: 1140 },
];

/** Scene 5 — not only WHAT to feed, but WHEN and HOW MUCH. */
export const S05When: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [18.85, 19.3], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [25.7, 26.0], [0, 1], EASE_IN_OUT);
  const dim = tween(t, [VO.tapi1 - 0.1, VO.tapi1 + 0.3], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), transform: `scale(${1.06 - enter * 0.06})` }}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, #0E4A8F 0%, ${C.navy2} 45%, ${C.navy} 100%)` }} />
      <HudGrid w={1080} h={1920} opacity={0.08} />
      <Particles count={50} seed="s5" color={C.cyan} opacity={0.4} speed={25} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 240 }}>
        <KineticText text="NAK BESARKAN IKAN," start={VO.nak - 0.05} stagger={0.12} size={80} letterSpacing={-3} />
        <div style={{ textAlign: "center", marginTop: 14, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, letterSpacing: 5, color: C.cyan, opacity: tween(t, [VO.bukan1, VO.bukan1 + 0.3], [0, 1]) }}>
          {t < VO.tapi1 ? "BUKAN SEKADAR TAHU…" : "TAPI KENA TAHU JUGA…"}
        </div>
      </div>
      {ROWS.map((r, i) => {
        const p = springAt(frame, r.at, { damping: 15, stiffness: 140 });
        if (t < r.at) return null;
        const isApa = i === 0;
        const hl = !isApa && t > r.at + 0.1;
        return (
          <div key={r.q} style={{ position: "absolute", inset: 0, opacity: isApa ? 1 - dim * 0.5 : 1, transform: isApa ? `scale(${1 - dim * 0.08})` : "none", transformOrigin: `540px ${r.y + 125}px` }}>
            <HudPanel x={90} y={r.y} w={900} h={250} p={p}>
              {hl && <div style={{ position: "absolute", inset: 0, borderRadius: 28, border: `3px solid ${C.cyan}`, boxShadow: "inset 0 0 40px rgba(0,212,239,0.25)" }} />}
              <div style={{ position: "absolute", left: 30, top: 40 }}>
                {i === 0 && <LensArt />}
                {i === 1 && <DialArt />}
                {i === 2 && <GaugeArt s={r.at} />}
              </div>
              <div style={{ position: "absolute", left: 240, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: i === 2 ? 76 : 96, letterSpacing: -3, lineHeight: 1, color: hl ? C.cyan : C.white }}>{r.q}</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 32, color: C.ice, opacity: 0.85, marginTop: 8 }}>{r.sub}</div>
              </div>
              {isApa && dim > 0 && <div style={{ position: "absolute", right: 34, top: 85, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 64, color: C.cyan, opacity: dim }}>✓</div>}
            </HudPanel>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
