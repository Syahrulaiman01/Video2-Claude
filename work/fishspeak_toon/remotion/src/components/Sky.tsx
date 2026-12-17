import React from "react";
import { AbsoluteFill } from "remotion";
import { lookAt } from "../story";
import { rnd } from "./kf";
import { useTime } from "./Scene";

/** Full-frame sky behind the diorama: gradient, stars, moon, sun, clouds. */
export const Sky: React.FC = () => {
  const { t } = useTime();
  const L = lookAt(t);
  return (
    <AbsoluteFill style={{ background: `linear-gradient(180deg, ${L.top} 0%, ${L.bot} 78%)` }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {L.stars > 0 &&
          Array.from({ length: 60 }, (_, i) => (
            <circle key={i} cx={rnd(i) * 1080} cy={120 + rnd(i + 99) * 900} r={1.5 + rnd(i + 7) * 2.2} fill="#FFFFFF" opacity={L.stars * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i)))} />
          ))}
        {L.moon > 0 && (
          <g opacity={L.moon} transform="translate(860 560)">
            <circle r={110} fill="#FFF6D8" opacity={0.12} />
            <circle r={58} fill="#FFF3C4" />
            <circle cx={22} cy={-12} r={52} fill="#E9E2C4" opacity={0.35} />
            <circle cx={-18} cy={10} r={9} fill="#E2D7AE" />
            <circle cx={8} cy={26} r={6} fill="#E2D7AE" />
          </g>
        )}
        {L.sun > 0 && (
          <g opacity={L.sun} transform="translate(870 560)">
            <circle r={150 + 40 * L.heat} fill="#FFF3B0" opacity={0.25 + 0.2 * L.heat} />
            {Array.from({ length: 12 }, (_, i) => (
              <rect key={i} x={-6} y={-118 - 20 * L.heat} width={12} height={34 + 18 * L.heat} rx={6} fill="#FFD25A" transform={`rotate(${i * 30 + t * 12})`} />
            ))}
            <circle r={72 + 10 * L.heat} fill="#FFD25A" />
            <circle r={58 + 10 * L.heat} fill="#FFE27A" />
          </g>
        )}
        {/* soft clouds (day) / heavy clouds (rain) */}
        {[
          [180, 540, 1],
          [520, 470, 0.8],
          [760, 640, 0.7],
        ].map(([x, y, s], i) => {
          const drift = ((t * 14 + i * 300) % 1300) - 150;
          const heavy = L.rain;
          return (
            <g key={i} transform={`translate(${(x + drift) % 1300 - 100} ${y}) scale(${s * (1 + 0.5 * heavy)})`} opacity={0.75 * (1 - L.stars * 0.8) + 0.25 * heavy}>
              <ellipse cx={0} cy={0} rx={110} ry={38} fill={heavy > 0.5 ? "#6F7D92" : "#FFFFFF"} />
              <circle cx={-40} cy={-22} r={44} fill={heavy > 0.5 ? "#7C8AA0" : "#FFFFFF"} />
              <circle cx={30} cy={-34} r={54} fill={heavy > 0.5 ? "#8794A8" : "#FFFFFF"} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Weather in front of the world: rain streaks, heat shimmer, morning fog. */
export const WeatherFx: React.FC = () => {
  const { t } = useTime();
  const L = lookAt(t);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width={1080} height={1920}>
        {L.rain > 0.02 &&
          Array.from({ length: 110 }, (_, i) => {
            const x = ((rnd(i) * 1300 + t * 160) % 1300) - 110;
            const y = ((rnd(i + 50) * 1500 + t * (1400 + rnd(i + 3) * 500)) % 1500) + 380;
            return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 46} stroke="#DCEBFF" strokeWidth={3} strokeLinecap="round" opacity={L.rain * 0.7} />;
          })}
        {L.heat > 0.02 &&
          Array.from({ length: 7 }, (_, i) => {
            const ph = (t * 0.6 + i / 7) % 1;
            const x = 260 + i * 95;
            const y = 900 - ph * 280;
            return <path key={i} d={`M${x} ${y} q14 -20 0 -40 q-14 -20 0 -40`} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={L.heat * 0.6 * Math.sin(Math.PI * ph)} />;
          })}
        {L.fog > 0.02 &&
          [0, 1, 2, 3].map((i) => {
            const x = ((t * (18 + i * 6) + i * 400) % 1600) - 500;
            return <ellipse key={i} cx={x + 300} cy={780 + i * 150} rx={520} ry={70} fill="#FFFFFF" opacity={L.fog * 0.32} />;
          })}
      </svg>
    </AbsoluteFill>
  );
};
