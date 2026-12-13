import React from "react";
import { AbsoluteFill } from "remotion";
import { EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { CircleWipe, DotBg, FlatCard, Pellet, V } from "../components/Vec";

const CARD = { x: 90, y: 700, w: 900, h: 640 };
// concept curve in card coordinates: rises, levels off, then dips (no numbers)
const PX = (u: number) => 110 + u * 700;
const PY = (u: number) => 470 - (u < 0.55 ? Math.sin((u / 0.55) * Math.PI / 2) * 330 : 330 - Math.pow((u - 0.55) / 0.45, 1.6) * 150);
const PATH = new Array(61).fill(0).map((_, i) => `${i ? "L" : "M"} ${PX(i / 60)} ${PY(i / 60)}`).join(" ");

/** Scene 2 — more feed isn't automatically better (concept curve). */
export const S02NotBetter: React.FC = () => {
  const { frame, t } = useTime();
  const open = tween(t, [4.35, 4.85], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [8.4, 8.7], [0, 1], EASE_IN_OUT);
  const draw = tween(t, [VO.lebih1, VO.baik + 0.3], [0, 1], (x) => x);
  const dotU = draw;
  const zone = tween(t, [VO.lebih2 - 0.1, VO.lebih2 + 0.3], [0, 1]);
  const neq = springAt(frame, VO.tak1 - 0.05, { damping: 9, stiffness: 230 });
  const word = (txt: string, at: number, size: number, color: string) => {
    if (t < at) return null;
    const p = springAt(frame, at, { damping: 12, stiffness: 200 });
    return <span style={{ display: "inline-block", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size, letterSpacing: -size * 0.04, color, transform: `translateY(${(1 - p) * 50}px)`, opacity: Math.min(1, p * 2) }}>{txt}</span>;
  };
  return (
    <AbsoluteFill style={{ opacity: 1 - exit, transform: `translateY(${-exit * 120}px)` }}>
      <CircleWipe at={4.3} colors={[V.cyan, V.blue]} cx={540} cy={760} dur={0.55} />
      <AbsoluteFill style={{ clipPath: `circle(${open * 120}% at 50% 40%)` }}>
        <DotBg bg={V.blue} dot="rgba(255,255,255,0.12)" />
        <div style={{ position: "absolute", left: 0, right: 0, top: 240, display: "flex", flexDirection: "column", alignItems: "center", gap: 0, lineHeight: 1.05 }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 30, letterSpacing: 6, color: V.ice, opacity: tween(t, [VO.dalam1, VO.dalam1 + 0.4], [0, 1]), marginBottom: 12 }}>DALAM AKUAKULTUR</div>
          <div style={{ height: 112 }}>{word("LEBIH BANYAK", VO.lebih1 - 0.08, 108, V.white)}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 26, height: 140 }}>
            {t >= VO.tak1 - 0.05 && (
              <div style={{ width: 120, height: 120, borderRadius: 999, background: V.coral, border: `${V.OUT}px solid ${V.ink}`, boxShadow: `8px 8px 0 ${V.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 104, color: V.white, transform: `scale(${neq}) rotate(${(1 - neq) * 180}deg)`, paddingBottom: 10, boxSizing: "border-box" }}>≠</div>
            )}
            {word("LEBIH BAIK", VO.lebih2 - 0.08, 108, V.gold)}
          </div>
        </div>
        <FlatCard x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} at={4.75}>
          <svg width={CARD.w - 12} height={CARD.h - 12} style={{ position: "absolute", left: 0, top: 0 }}>
            {/* "too much" zone */}
            <rect x={PX(0.62)} y={60} width={(PX(1) - PX(0.62)) * zone} height={430} fill={V.coral} opacity={0.18} rx={14} />
            <text x={PX(0.81)} y={100} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={28} fill={V.coral} opacity={zone}>BERLEBIHAN</text>
            {/* axes */}
            <path d="M 110 60 L 110 490 L 840 490" stroke={V.ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 828 478 L 846 490 L 828 502" stroke={V.ink} strokeWidth={6} fill="none" strokeLinecap="round" />
            <text x={475} y={545} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={30} fill={V.ink}>Jumlah makanan →</text>
            <text x={70} y={275} textAnchor="middle" fontFamily="Inter" fontWeight={800} fontSize={30} fill={V.ink} transform="rotate(-90 70 275)">Manfaat kepada ikan</text>
            <path d={PATH} stroke={V.blue} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
            {draw > 0.02 && (
              <g transform={`translate(${PX(dotU)} ${PY(dotU)})`}>
                <circle r={22} fill={dotU > 0.62 ? V.coral : V.cyan} stroke={V.ink} strokeWidth={5} />
              </g>
            )}
            {/* growing pile of feed under the axis */}
            {new Array(Math.floor(draw * 14)).fill(0).map((_, i) => (
              <g key={i} transform={`translate(${PX((i + 0.5) / 14) - 0} 0)`}>
                {new Array(1 + Math.floor(i / 3)).fill(0).map((__, k) => <Pellet key={k} x={0} y={470 - k * 16} r={7} />)}
              </g>
            ))}
          </svg>
          <div style={{ position: "absolute", right: 22, top: 18, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 20, letterSpacing: 2, color: V.ink, background: V.ice, border: `3px solid ${V.ink}`, borderRadius: 999, padding: "4px 14px" }}>ILUSTRASI KONSEP</div>
        </FlatCard>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
