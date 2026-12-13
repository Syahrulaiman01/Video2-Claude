import React from "react";
import { AbsoluteFill, random } from "remotion";
import { EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { CircleWipe, DotBg, FlatCard, Pellet, V, VFish } from "../components/Vec";

const CARDS = [
  { at: VO.kualiti - 0.15, title: "KUALITI AIR", sub: "TERJEJAS", color: V.murky, kind: "water" },
  { at: VO.ikan3 - 0.12, title: "IKAN", sub: "STRES", color: V.coral, kind: "fish" },
  { at: VO.duit - 0.12, title: "DUIT MAKANAN", sub: "MEMBAZIR", color: V.gold, kind: "money" },
] as const;
const Y0 = 430;
const CH = 290;

const WaterArt: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  const m = tween(t, [s + 0.2, s + 1.2], [0, 1], EASE_IN_OUT);
  return (
    <svg width={300} height={250} viewBox="0 0 300 250">
      <rect x={20} y={20} width={260} height={210} rx={28} fill={V.water} stroke={V.ink} strokeWidth={6} />
      <rect x={23} y={23} width={254} height={204} rx={25} fill={V.murky} opacity={m * 0.85} />
      {new Array(7).fill(0).map((_, i) => {
        const ph = (t * 0.6 + random(`wa${i}`)) % 1;
        return <circle key={i} cx={50 + random(`wx${i}`) * 200} cy={215 - ph * 180} r={5 + random(`wr${i}`) * 6} fill="#5F7A3C" opacity={m * (1 - ph)} />;
      })}
      <path d={`M 20 70 Q 80 ${55 + Math.sin(t * 3) * 8} 150 70 T 280 70`} stroke={V.white} strokeWidth={5} fill="none" opacity={1 - m * 0.6} />
    </svg>
  );
};
const FishArt: React.FC = () => (
  <svg width={300} height={250} viewBox="0 0 300 250" style={{ overflow: "visible" }}>
    <VFish x={150} y={130} s={0.95} mood="stressed" />
  </svg>
);
const MoneyArt: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  return (
    <svg width={300} height={250} viewBox="0 0 300 250" style={{ overflow: "visible" }}>
      {/* feed sack with a leak */}
      <path d="M 70 60 Q 60 30 90 34 L 190 34 Q 220 30 210 60 L 225 220 Q 140 240 55 220 Z" fill={V.sand} stroke={V.ink} strokeWidth={6} strokeLinejoin="round" />
      <text x={140} y={150} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={34} fill={V.ink}>FEED</text>
      {new Array(4).fill(0).map((_, i) => <Pellet key={i} x={230 + i * 8} y={200 + ((t * 120 + i * 30) % 60)} r={8} o={1 - ((t * 2 + i * 0.25) % 1)} />)}
      {new Array(5).fill(0).map((_, i) => {
        const ph = ((t - s) * 0.8 + i * 0.2) % 1;
        if (t < s + i * 0.12) return null;
        return (
          <g key={`c${i}`} transform={`translate(${190 + ph * 140} ${120 - ph * 150 + Math.sin(ph * 6 + i) * 10}) rotate(${ph * 300})`} opacity={1 - ph}>
            <circle r={20} fill={V.gold} stroke={V.ink} strokeWidth={5} />
            <text y={8} textAnchor="middle" fontFamily="Inter" fontWeight={900} fontSize={20} fill={V.ink}>RM</text>
          </g>
        );
      })}
    </svg>
  );
};

/** Scene 4 — over time: water quality drops, fish get stressed, feed money is wasted. */
export const S04Effects: React.FC = () => {
  const { frame, t } = useTime();
  const exit = tween(t, [18.85, 19.15], [0, 1], EASE_IN_OUT);
  const open = tween(t, [12.6, 13.0], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ opacity: 1 - exit, transform: `scale(${1 - exit * 0.08})` }}>
      <CircleWipe at={12.6} colors={[V.gold, V.ice]} cx={540} cy={1500} dur={0.5} />
      <AbsoluteFill style={{ clipPath: `circle(${open * 130}% at 50% 78%)` }}>
        <DotBg />
        <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center" }}>
          <span style={{ display: "inline-block", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 92, letterSpacing: -3, color: V.ink, transform: `scale(${springAt(frame, VO.lama - 0.05, { damping: 12, stiffness: 200 })})` }}>LAMA-LAMA…</span>
        </div>
        {CARDS.map((c, i) => {
          const pop = springAt(frame, c.at + 0.25, { damping: 9, stiffness: 230 });
          return (
            <FlatCard key={c.title} x={70} y={Y0 + i * (CH + 30)} w={860} h={CH} at={c.at} from={i % 2 ? "right" : "left"}>
              <div style={{ position: "absolute", left: 10, top: 18 }}>
                {c.kind === "water" && <WaterArt s={c.at} />}
                {c.kind === "fish" && <FishArt />}
                {c.kind === "money" && <MoneyArt s={c.at} />}
              </div>
              <div style={{ position: "absolute", left: 330, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: 10 }}>
                <div style={{ fontFamily: FONT_BODY, fontWeight: 900, fontSize: 24, letterSpacing: 4, color: V.blue }}>{`KESAN ${i + 1}`}</div>
                <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 56, letterSpacing: -2, lineHeight: 1, color: V.ink }}>{c.title}</div>
                <div style={{ alignSelf: "flex-start", fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 60, letterSpacing: -2, lineHeight: 1.05, color: c.kind === "money" ? V.ink : V.white, background: c.color, border: `${V.OUT}px solid ${V.ink}`, borderRadius: 16, padding: "0 18px", transform: `scale(${pop}) rotate(${(1 - pop) * -8}deg)`, transformOrigin: "0 50%" }}>
                  {c.sub}
                </div>
              </div>
            </FlatCard>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
