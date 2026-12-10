import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText } from "../components/KineticText";
import { CalendarPage } from "../components/Illustrations";
import { Icon } from "../components/Icons";
import { Particles } from "../components/Particles";

const DAYS = ["SAT", "SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

/** Scene 1 — split screen: days off flip by on the left, the farm keeps running on the right. */
export const S01Hook: React.FC = () => {
  const { frame, t } = useTime();
  const open = tween(t, [0, 0.55], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [3.2, 3.55], [0, 1], EASE_IN_OUT);
  // calendar speeds up then flips fast
  const idx = Math.min(DAYS.length - 1, Math.floor(Math.pow(Math.max(0, t - 0.2) / 3.2, 0.8) * DAYS.length));
  const stepLen = 3.2 / DAYS.length;
  const since = (t - 0.2) % stepLen;
  const divX = 960 + (1 - open) * 400;
  const nev = springAt(frame, VO.never - 0.04, { damping: 9, stiffness: 220 });
  const shake = t > VO.never && t < VO.never + 0.15 ? Math.sin(t * 260) * 7 : 0;
  return (
    <AbsoluteFill style={{ background: C.navy, transform: `translateX(${shake}px) scale(${1 + exit * 0.06})`, opacity: 1 - exit * 0.4 }}>
      {/* right: the farm, always on */}
      <AbsoluteFill style={{ clipPath: `polygon(${divX + 60}px 0, 1920px 0, 1920px 1080px, ${divX - 60}px 1080px)` }}>
        <PondScene palette={PALETTES.bright} zoom={tween(t, [0, 3.5], [1.25, 1.12], (x) => x)} panX={-260} sun={{ x: 1600, y: 210, r: 40, kind: "sun" }} seed="h1" horizon={470} />
        <div style={{ position: "absolute", right: 120, top: 92, display: "flex", alignItems: "center", gap: 12, padding: "10px 22px", borderRadius: 999, background: "rgba(7,28,53,0.7)", fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 26, color: C.white, letterSpacing: 3 }}>
          <div style={{ width: 14, height: 14, borderRadius: 9, background: "#FF4D5A", opacity: 0.5 + 0.5 * Math.round((Math.sin(t * 8) + 1) / 2) }} />
          FARM · ALWAYS ON
        </div>
      </AbsoluteFill>
      {/* left: the weekend */}
      <AbsoluteFill style={{ clipPath: `polygon(0 0, ${divX + 60}px 0, ${divX - 60}px 1080px, 0 1080px)` }}>
        <AbsoluteFill style={{ background: "linear-gradient(160deg, #FFE8C7 0%, #FFC59A 45%, #F49A6A 100%)" }} />
        <div style={{ position: "absolute", left: 160, top: 120, transform: `rotate(-4deg) scale(${0.9 + open * 0.1})` }}>
          <CalendarPage top={DAYS[idx]} date={String(((idx * 1 + 6) % 30) + 1)} sub="DAY OFF" accent={idx % 7 < 2 ? "#F0544F" : C.blue} since={since} size={300} />
        </div>
        <div style={{ position: "absolute", left: 560, top: 230, opacity: open, transform: `rotate(${Math.sin(t * 2) * 4}deg)` }}>
          <Icon name="coffee" size={150} color="#6B3A1E" accent="#FFFFFF" stroke={3} />
        </div>
      </AbsoluteFill>
      {/* glowing divider */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <line x1={divX + 60} y1={0} x2={divX - 60} y2={1080} stroke={C.cyan} strokeWidth={6} />
        <line x1={divX + 60} y1={0} x2={divX - 60} y2={1080} stroke={C.cyan} strokeWidth={26} opacity={0.25} />
      </svg>
      <Particles count={30} seed="h1" color={C.white} opacity={0.5} speed={50} />
      {/* headline */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 45%, rgba(7,28,53,0.88) 100%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 590 }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "baseline", gap: 34 }}>
          <KineticText text="THE FARM" start={0.12} stagger={0.12} size={118} mode="slam" letterSpacing={-3} />
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              fontSize: 170,
              letterSpacing: -5,
              lineHeight: 1,
              backgroundImage: `linear-gradient(100deg, ${C.cyan}, ${C.blue})`,
              WebkitBackgroundClip: "text",
              color: "transparent",
              transform: `scale(${t < VO.never - 0.04 ? 0 : 0.6 + nev * 0.4 + Math.max(0, 1 - nev) * 0.6})`,
              filter: `drop-shadow(0 0 ${30 * nev}px rgba(0,212,239,0.6))`,
              paddingRight: 6,
            }}
          >
            NEVER
          </div>
        </div>
        <KineticText text="TAKES A DAY OFF." start={VO.never + 0.3} stagger={0.1} size={104} letterSpacing={-3} />
      </div>
    </AbsoluteFill>
  );
};
