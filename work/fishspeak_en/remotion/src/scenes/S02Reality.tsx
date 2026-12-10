import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { CalendarPage, Clouds, Rain } from "../components/Illustrations";
import { AnalogClock } from "../components/Clock";
import { Icon } from "../components/Icons";
import { paletteAt } from "./common";

const T_HOL = VO.publicH - 0.05;
const T_RAIN = VO.even - 0.1;
const T_EVE = VO.farm1 - 0.4;

const WORDS = [
  { text: "WEEKENDS", at: VO.weekends - 0.05 },
  { text: "PUBLIC HOLIDAYS", at: VO.publicH },
  { text: "RAIN OR SHINE", at: VO.pouring - 0.05 },
];

/** Scene 2 — one pond through weekends, holidays, storms and nights. */
export const S02Reality: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [3.2, 3.55], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [8.6, 8.95], [0, 1], EASE_IN_OUT);
  const pal = paletteAt(t, [
    [0, PALETTES.dawn],
    [T_HOL, PALETTES.holiday],
    [T_RAIN, PALETTES.rain],
    [T_EVE, PALETTES.dusk],
    [VO.needs, PALETTES.night],
  ], 0.45);
  const rain = tween(t, [T_RAIN, T_RAIN + 0.4], [0, 1]) * (1 - tween(t, [T_EVE, T_EVE + 0.5], [0, 1]));
  const flash = t > VO.pouring && t < VO.pouring + 0.25 ? 1 - (t - VO.pouring) / 0.25 : 0;
  const stars = tween(t, [VO.needs, VO.needs + 0.6], [0, 1]);
  const phase = t < T_HOL ? 0 : t < T_RAIN ? 1 : t < T_EVE ? 2 : 3;
  const phaseStart = [3.2, T_HOL, T_RAIN, T_EVE][phase];
  const cal = [
    { top: "SATURDAY", date: "14", sub: "WEEKEND", accent: C.blue },
    { top: "HOLIDAY", date: "31", sub: "PUBLIC HOLIDAY", accent: "#F0544F" },
    { top: "MONDAY", date: "2", sub: "HEAVY RAIN", accent: "#4A6585", icon: <Icon name="cloud" size={30} color="#4A6585" accent={C.blue} /> },
    { top: "SUNDAY", date: "8", sub: "9:30 PM", accent: C.navy2 },
  ][phase];
  const hours = interpolate(t, [3.2, T_HOL, T_RAIN, T_EVE, 8.95], [7, 10, 15, 19, 21.5], { extrapolateRight: "clamp" });
  const sunX = interpolate(t, [3.2, T_EVE + 0.5], [500, 1750], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), clipPath: `circle(${enter * 150}% at 50% 50%)` }}>
      <PondScene
        palette={pal}
        zoom={tween(t, [3.2, 9], [1.05, 1.18], (x) => x)}
        panX={tween(t, [3.2, 9], [40, -60], (x) => x)}
        sun={phase < 2 ? { x: sunX, y: 300 - Math.sin(((sunX - 500) / 1250) * Math.PI) * 120, r: 44, kind: "sun" } : phase === 3 ? { x: 1500, y: 160, r: 42, kind: "moon" } : null}
        stars={stars}
        seed="s2"
        horizon={560}
      />
      <Clouds opacity={tween(t, [T_RAIN - 0.3, T_RAIN + 0.3], [0, 1]) * (1 - tween(t, [T_EVE, T_EVE + 0.6], [0, 0.8]))} dark={0.75} seed="s2c" />
      <Rain intensity={rain} />
      {/* holiday bunting */}
      {phase === 1 && (
        <svg width={1920} height={1080} style={{ position: "absolute", inset: 0, opacity: tween(t, [T_HOL, T_HOL + 0.3], [0, 1]) }}>
          <path d="M -20 40 Q 960 210 1940 40" stroke="#FFFFFF" strokeWidth={3} fill="none" />
          {new Array(22).fill(0).map((_, i) => {
            const x = i * 92;
            const y = 40 + Math.sin((i / 21) * Math.PI) * 125 - 6;
            const sw = Math.sin(t * 4 + i) * 6;
            return <path key={i} d={`M ${x} ${y} l 46 0 l -23 ${56} z`} fill={[C.blue, "#F0544F", "#FFD24A", C.cyan][i % 4]} transform={`rotate(${sw} ${x + 23} ${y})`} />;
          })}
        </svg>
      )}
      <AbsoluteFill style={{ background: `rgba(255,255,255,${flash * 0.7})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(7,28,53,0.78) 0%, rgba(7,28,53,0.35) 45%, transparent 70%)" }} />
      {/* keywords */}
      <div style={{ position: "absolute", left: 120, top: 300, display: "flex", flexDirection: "column", gap: 10 }}>
        {WORDS.map((w, i) => {
          const p = springAt(frame, w.at, { damping: 15, stiffness: 170 });
          if (t < w.at) return null;
          const current = i === WORDS.length - 1 || t < WORDS[i + 1].at;
          return (
            <div key={w.text} style={{ overflow: "hidden", paddingBottom: 6 }}>
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: current ? 112 : 70,
                  letterSpacing: -3,
                  lineHeight: 1.02,
                  color: current ? C.white : "rgba(229,245,255,0.45)",
                  transform: `translateY(${(1 - p) * 110}%)`,
                  ...(current ? { backgroundImage: `linear-gradient(100deg, ${C.white} 40%, ${C.cyan})`, WebkitBackgroundClip: "text", color: "transparent" } : {}),
                }}
              >
                {w.text}
              </div>
            </div>
          );
        })}
        <div style={{ marginTop: 14, fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 38, letterSpacing: 8, color: C.cyan, opacity: tween(t, [VO.farm1, VO.farm1 + 0.4], [0, 1]) }}>
          THE FARM STILL NEEDS YOU
        </div>
      </div>
      {/* calendar + clock */}
      <div style={{ position: "absolute", right: 150, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <CalendarPage {...cal} since={t - phaseStart} size={290} />
        <div style={{ filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))" }}>
          <AnalogClock hours={hours} size={170} face="rgba(7,28,53,0.55)" />
        </div>
      </div>
    </AbsoluteFill>
  );
};
