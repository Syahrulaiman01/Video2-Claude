import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { CalendarPage, Clouds, Farmer, Rain, RayaDecor } from "../components/Illustrations";
import { AnalogClock } from "../components/Clock";
import { Icon } from "../components/Icons";
import { KineticText } from "../components/KineticText";
import { paletteAt } from "./common";

const T_RAYA = VO.hari2 - 0.05;
const T_RAIN = VO.tengah1 - 0.05;
const T_JAGA = VO.farm1 - 0.1;
const WORDS = [
  { text: "HARI AHAD", at: VO.hari1 },
  { text: "HARI RAYA", at: T_RAYA },
  { text: "HUJAN LEBAT", at: VO.hujan - 0.1 },
];

/** Scene 2 — the same farm on a Sunday, on Hari Raya, in a downpour: it still needs looking after. */
export const S02Duty: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [3.85, 4.25], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [9.9, 10.25], [0, 1], EASE_IN_OUT);
  const pal = paletteAt(t, [[0, PALETTES.dawn], [T_RAYA, PALETTES.holiday], [T_RAIN, PALETTES.rain]], 0.45);
  const rain = tween(t, [T_RAIN, T_RAIN + 0.4], [0, 1]);
  const flash = t > VO.lebat && t < VO.lebat + 0.25 ? 1 - (t - VO.lebat) / 0.25 : 0;
  const jaga = tween(t, [T_JAGA - 0.2, T_JAGA + 0.3], [0, 1], EASE_IN_OUT);
  const phase = t < T_RAYA ? 0 : t < T_RAIN ? 1 : 2;
  const phaseStart = [3.85, T_RAYA, T_RAIN][phase];
  const cal = [
    { top: "AHAD", date: "7", sub: "PAGI", accent: C.blue },
    { top: "SYAWAL", date: "1", sub: "HARI RAYA", accent: "#2E8B57" },
    { top: "ISNIN", date: "15", sub: "HUJAN LEBAT", accent: "#4A6585", icon: <Icon name="cloud" size={26} color="#4A6585" accent={C.blue} /> },
  ][phase];
  const hours = interpolate(t, [3.85, T_RAYA, T_RAIN, 10.2], [7, 9.5, 16, 18.5], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), clipPath: `inset(${(1 - enter) * 100}% 0 0 0)` }}>
      <AbsoluteFill style={{ transform: `translateY(${(1 - enter) * 300}px)` }}>
        <PondScene
          palette={pal}
          zoom={tween(t, [3.85, 10.3], [1.04, 1.16], (x) => x)}
          panY={tween(t, [3.85, 10.3], [60, -40], (x) => x)}
          sun={phase < 2 ? { x: 300 + (t - 3.85) * 120, y: 700, r: 46, kind: "sun" } : null}
          seed="s2"
          horizon={1000}
        />
        <RayaDecor opacity={tween(t, [T_RAYA, T_RAYA + 0.3], [0, 1]) * (1 - tween(t, [T_RAIN - 0.1, T_RAIN + 0.2], [0, 1]))} />
        <Clouds opacity={tween(t, [T_RAIN - 0.3, T_RAIN + 0.3], [0, 1])} dark={0.75} seed="s2c" />
        <Rain intensity={rain} />
        {/* farmer in a raincoat still checking the pond */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: tween(t, [T_JAGA - 0.6, T_JAGA], [0, 1]) }}>
          <path d="M -20 1560 Q 300 1520 640 1545 L 640 1940 L -20 1940 Z" fill="#1A262E" />
          <Farmer x={300} y={1560} s={1.2} color="#0E1A22" />
          <path d="M 330 1200 L 470 1270 L 330 1290 Z" fill="#FFE9A8" opacity={0.25} />
        </svg>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(255,255,255,${flash * 0.7})` }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,28,53,0.75) 0%, rgba(7,28,53,0.25) 40%, transparent 55%)" }} />
      {/* keywords, stacked */}
      <div style={{ position: "absolute", left: 70, top: 300, display: "flex", flexDirection: "column", gap: 4, opacity: 1 - jaga, transform: `translateY(${-jaga * 120}px)` }}>
        {WORDS.map((w, i) => {
          const p = springAt(frame, w.at, { damping: 15, stiffness: 170 });
          if (t < w.at) return null;
          const current = i === WORDS.length - 1 || t < WORDS[i + 1].at;
          return (
            <div key={w.text} style={{ overflow: "hidden", paddingBottom: 6 }}>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: current ? 100 : 60, letterSpacing: -3, lineHeight: 1.02, color: current ? C.white : "rgba(229,245,255,0.5)", transform: `translateY(${(1 - p) * 110}%)`, ...(current ? { backgroundImage: `linear-gradient(100deg, ${C.white} 40%, ${C.cyan})`, WebkitBackgroundClip: "text", color: "transparent" } : {}) }}>
                {w.text}
              </div>
            </div>
          );
        })}
      </div>
      {/* calendar + clock, top right */}
      <div style={{ position: "absolute", right: 70, top: 250, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, opacity: 1 - jaga * 0.6, transform: `scale(${1 - jaga * 0.15})` }}>
        <CalendarPage {...cal} since={t - phaseStart} size={180} />
        <AnalogClock hours={hours} size={130} face="rgba(7,28,53,0.55)" />
      </div>
      {/* all together */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 560 }}>
        <KineticText text={"FARM TETAP\nKENA JAGA."} start={T_JAGA} stagger={0.14} size={140} letterSpacing={-5} accent={["JAGA."]} />
      </div>
    </AbsoluteFill>
  );
};
