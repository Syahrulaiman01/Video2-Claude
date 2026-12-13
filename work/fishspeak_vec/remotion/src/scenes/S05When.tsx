import React from "react";
import { AbsoluteFill } from "remotion";
import { EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { DotBg, FlatCard, Pellet, V, VFish } from "../components/Vec";

const SackArt: React.FC = () => (
  <svg width={170} height={170} viewBox="0 0 170 170">
    <path d="M 40 40 Q 32 18 54 22 L 116 22 Q 138 18 130 40 L 140 150 Q 85 164 30 150 Z" fill={V.sand} stroke={V.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 52 22 Q 85 44 118 22" stroke={V.ink} strokeWidth={5} fill="none" />
    {[0, 1, 2].map((k) => <Pellet key={k} x={62 + k * 24} y={104 + (k % 2) * 10} r={10} />)}
  </svg>
);
const ClockArt: React.FC = () => {
  const { t } = useTime();
  return (
    <svg width={170} height={170} viewBox="0 0 170 170">
      <circle cx={85} cy={88} r={66} fill={V.white} stroke={V.ink} strokeWidth={7} />
      {new Array(12).fill(0).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={85 + Math.sin(a) * 52} y1={88 - Math.cos(a) * 52} x2={85 + Math.sin(a) * 58} y2={88 - Math.cos(a) * 58} stroke={V.ink} strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" />;
      })}
      <line x1={85} y1={88} x2={85 + Math.sin(t * 1.2) * 32} y2={88 - Math.cos(t * 1.2) * 32} stroke={V.ink} strokeWidth={8} strokeLinecap="round" />
      <line x1={85} y1={88} x2={85 + Math.sin(t * 9) * 48} y2={88 - Math.cos(t * 9) * 48} stroke={V.coral} strokeWidth={5} strokeLinecap="round" />
      <circle cx={85} cy={88} r={7} fill={V.ink} />
      <rect x={70} y={6} width={30} height={14} rx={6} fill={V.ink} />
    </svg>
  );
};
const CupArt: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  const fill = 0.25 + 0.45 * tween(t, [s + 0.2, s + 1.0], [0, 1], EASE_IN_OUT);
  return (
    <svg width={170} height={170} viewBox="0 0 170 170">
      <path d="M 34 30 L 136 30 L 124 150 L 46 150 Z" fill={V.white} stroke={V.ink} strokeWidth={7} strokeLinejoin="round" />
      <clipPath id="cupc"><path d="M 34 30 L 136 30 L 124 150 L 46 150 Z" /></clipPath>
      <rect x={30} y={150 - fill * 120} width={110} height={130} fill={V.pellet} clipPath="url(#cupc)" />
      {[0, 1, 2, 3].map((k) => <line key={k} x1={110} x2={128 - k * 2} y1={60 + k * 24} y2={60 + k * 24} stroke={V.ink} strokeWidth={5} strokeLinecap="round" />)}
    </svg>
  );
};

const ROWS = [
  { q: "APA?", sub: "nak bagi makan", at: VO.apa - 0.1, y: 480, bg: V.white, tile: V.sand, Art: () => <SackArt /> },
  { q: "BILA?", sub: "masa bagi makan", at: VO.bila - 0.1, y: 790, bg: V.cyan, tile: V.white, Art: () => <ClockArt /> },
  { q: "BERAPA BANYAK?", sub: "jumlah setiap kali", at: VO.berapa - 0.1, y: 1100, bg: V.gold, tile: V.white, Art: (p: { s: number }) => <CupArt s={p.s} /> },
];

/** Scene 5 — growing fish: not only WHAT to feed, but WHEN and HOW MUCH. */
export const S05When: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [18.85, 19.25], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [25.7, 26.0], [0, 1], EASE_IN_OUT);
  const dimApa = tween(t, [VO.tapi1 - 0.1, VO.tapi1 + 0.3], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit, clipPath: `inset(0 ${(1 - enter) * 100}% 0 0)` }}>
      <DotBg bg={V.ink} dot="rgba(0,212,239,0.14)" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 245, textAlign: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 1.05 }}>
        <div style={{ fontSize: 80, letterSpacing: -2, color: V.white, transform: `scale(${springAt(frame, VO.nak, { damping: 12, stiffness: 200 })})` }}>NAK BESARKAN IKAN,</div>
        <div style={{ fontSize: 46, letterSpacing: 4, color: V.cyan, opacity: tween(t, [VO.bukan1, VO.bukan1 + 0.3], [0, 1]), marginTop: 10 }}>
          {t < VO.tapi1 ? "BUKAN SEKADAR TAHU…" : "TAPI KENA TAHU JUGA…"}
        </div>
      </div>
      {/* small fish growing big, until the questions arrive */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - tween(t, [VO.apa - 0.4, VO.apa - 0.1], [0, 1]) }}>
        <VFish x={540} y={880} s={0.4 + tween(t, [VO.besarkan, VO.apa - 0.3], [0, 1.0], EASE_IN_OUT)} mood="happy" />
      </svg>
      {ROWS.map((r, i) => {
        const isApa = i === 0;
        const sc = isApa ? 1 - dimApa * 0.12 : 1;
        return (
          <div key={r.q} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: isApa ? 1 - dimApa * 0.45 : 1, transform: `scale(${sc})`, transformOrigin: `540px ${r.y + 120}px` }}>
            <FlatCard x={80} y={r.y} w={840} h={250} at={r.at} bg={r.bg} from={i % 2 ? "right" : "left"}>
              <div style={{ position: "absolute", left: 26, top: 26, width: 186, height: 186, borderRadius: 30, background: r.tile, border: `${V.OUT}px solid ${V.ink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <r.Art s={r.at} />
              </div>
              <div style={{ position: "absolute", left: 250, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: i === 2 ? 74 : 96, letterSpacing: -3, lineHeight: 1, color: V.ink }}>{r.q}</div>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 32, color: V.ink, opacity: 0.75, marginTop: 8 }}>{r.sub}</div>
              </div>
              {isApa && dimApa > 0 && (
                <div style={{ position: "absolute", right: 30, top: 80, width: 86, height: 86, borderRadius: 999, background: V.green, border: `${V.OUT}px solid ${V.ink}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${dimApa})` }}>
                  <svg width={50} height={50}><path d="M 8 26 L 20 38 L 42 12" stroke={V.white} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              )}
            </FlatCard>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
