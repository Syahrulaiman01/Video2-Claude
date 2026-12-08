import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, random } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondPalette, PondScene } from "../components/PondScene";
import { KineticText } from "../components/KineticText";
import { AnalogClock } from "../components/Clock";
import { DayTimeline } from "../components/DayTimeline";
import { Icon, IconName } from "../components/Icons";
import { RippleRings } from "../components/WaterRipple";

const T_NOON = VO.tengah - 0.05; // 11.75
const T_NIGHT = VO.malam - 0.1; // 14.22

const mix = (a: PondPalette, b: PondPalette, p: number): PondPalette => {
  const out = { ...a };
  (Object.keys(a) as (keyof PondPalette)[]).forEach((k) => {
    if (k === "lightOpacity") out.lightOpacity = a.lightOpacity + (b.lightOpacity - a.lightOpacity) * p;
    else (out as Record<string, unknown>)[k] = interpolateColors(p, [0, 1], [a[k] as string, b[k] as string]);
  });
  return out;
};

const Chip: React.FC<{ icon: IconName; at: number; x: number; y: number; out: number; label: string }> = ({ icon, at, x, y, out, label }) => {
  const { frame, t } = useTime();
  const p = springAt(frame, at, { damping: 11, stiffness: 180 });
  const o = 1 - tween(t, [out, out + 0.3], [0, 1]);
  if (t < at || o <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + Math.sin(t * 2 + x) * 6,
        transform: `translate(-50%, -50%) scale(${p})`,
        opacity: o,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
      }}
    >
      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: 40,
          background: "linear-gradient(150deg, rgba(255,255,255,0.32), rgba(255,255,255,0.1))",
          border: "2px solid rgba(255,255,255,0.6)",
          backdropFilter: "blur(14px)",
          boxShadow: "0 20px 40px rgba(7,28,53,0.25)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon name={icon} size={84} color={C.white} accent={C.cyan} />
      </div>
      <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 26, color: C.white, textShadow: "0 2px 10px rgba(7,28,53,0.6)" }}>{label}</div>
    </div>
  );
};

/** Feed pellets raining onto the water with small splashes. */
const Pellets: React.FC<{ from: number; to: number }> = ({ from, to }) => {
  const { t } = useTime();
  if (t < from || t > to + 1) return null;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {new Array(46).fill(0).map((_, i) => {
        const t0 = from + random(`pt${i}`) * (to - from);
        const life = t - t0;
        if (life < 0 || life > 1.1) return null;
        const x = 400 + random(`px${i}`) * 280 + life * (random(`pv${i}`) - 0.5) * 220;
        const y = 790 + life * life * 520 + life * 120;
        const landed = y > 1140;
        return landed ? (
          <ellipse key={i} cx={x} cy={1150} rx={8 + (life - 0.8) * 60} ry={3 + (life - 0.8) * 12} fill="none" stroke="#fff" strokeWidth={2} opacity={Math.max(0, 1 - (life - 0.8) * 3)} />
        ) : (
          <circle key={i} cx={x} cy={y} r={6 + random(`pr${i}`) * 4} fill="#C98A4B" stroke="#7A4E25" strokeWidth={1.5} />
        );
      })}
    </svg>
  );
};

/** Feeding schedule card: three feeding slots fill in turn (no times or quantities shown). */
const FeedPlan: React.FC<{ at: number; out: number }> = ({ at, out }) => {
  const { frame, t } = useTime();
  const p = springAt(frame, at, { damping: 15 });
  const o = 1 - tween(t, [out, out + 0.3], [0, 1]);
  if (t < at || o <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 190,
        top: 1250,
        width: 700,
        padding: "26px 32px",
        borderRadius: 36,
        background: "linear-gradient(150deg, rgba(255,255,255,0.35), rgba(255,255,255,0.12))",
        border: "2px solid rgba(255,255,255,0.6)",
        backdropFilter: "blur(16px)",
        transform: `translateY(${(1 - p) * 80}px)`,
        opacity: p * o,
        display: "flex",
        alignItems: "center",
        gap: 26,
      }}
    >
      <Icon name="schedule" size={86} color={C.white} accent={C.cyan} />
      <div style={{ flex: 1, display: "flex", gap: 16 }}>
        {[0, 1, 2].map((k) => {
          const f = tween(t, [at + 0.4 + k * 0.42, at + 0.8 + k * 0.42], [0, 1]);
          return (
            <div key={k} style={{ flex: 1, height: 70, borderRadius: 20, background: "rgba(255,255,255,0.25)", overflow: "hidden", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, width: `${f * 100}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.cyan})` }} />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: f }}>
                <Icon name="feed" size={46} color={C.white} accent={C.white} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const House: React.FC<{ at: number }> = ({ at }) => {
  const { frame, t } = useTime();
  const p = springAt(frame, at, { damping: 18, stiffness: 90 });
  if (t < at) return null;
  const glow = 0.8 + 0.2 * Math.sin(t * 3);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - p) * 200}px)` }}>
      <defs>
        <radialGradient id="win">
          <stop offset="0%" stopColor="#FFD98A" stopOpacity={0.9 * glow} />
          <stop offset="100%" stopColor="#FFD98A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d="M 420 1920 C 520 1560, 760 1490, 1120 1470 L 1120 1920 Z" fill="#020812" />
      <g transform="translate(700 1290)">
        <circle cx={120} cy={150} r={170} fill="url(#win)" />
        <path d="M 0 120 L 150 10 L 300 120 L 300 290 L 0 290 Z" fill="#030B16" />
        <path d="M -20 130 L 150 0 L 320 130" stroke="#0A2846" strokeWidth={16} fill="none" strokeLinejoin="round" />
        <rect x={60} y={160} width={70} height={60} rx={6} fill="#FFD98A" opacity={glow} />
        <rect x={180} y={180} width={60} height={110} rx={6} fill="#0A2846" />
      </g>
    </svg>
  );
};

/** Thought bubbles rising from the house: the farmer still thinking about the ponds. */
const Thoughts: React.FC<{ at: number }> = ({ at }) => {
  const { frame, t } = useTime();
  if (t < at) return null;
  const dots = [
    { x: 760, y: 1230, r: 16, d: 0 },
    { x: 720, y: 1170, r: 24, d: 0.12 },
  ];
  const big = springAt(frame, at + 0.28, { damping: 12, stiffness: 140 });
  const items: { icon: IconName; at: number; x: number }[] = [
    { icon: "fish", at: at + 0.45, x: -150 },
    { icon: "waves", at: VO.keadaan1, x: 0 },
    { icon: "question", at: VO.ikan2, x: 150 },
  ];
  return (
    <>
      {dots.map((d, i) => {
        const p = springAt(frame, at + d.d, { damping: 10, stiffness: 200 });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: d.x - d.r,
              top: d.y - d.r + Math.sin(t * 2 + i) * 4,
              width: d.r * 2,
              height: d.r * 2,
              borderRadius: 99,
              background: "rgba(229,245,255,0.92)",
              transform: `scale(${p})`,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 540 - 270,
          top: 800 + Math.sin(t * 1.5) * 8,
          width: 540,
          height: 270,
          borderRadius: 140,
          background: "rgba(229,245,255,0.95)",
          boxShadow: "0 0 60px rgba(0,212,239,0.35)",
          transform: `scale(${big})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {items.map((it, i) => {
          const p = springAt(frame, it.at, { damping: 10, stiffness: 200 });
          return (
            <div key={i} style={{ position: "absolute", left: 270 + it.x - 60, top: 75, transform: `scale(${t < it.at ? 0 : p}) rotate(${Math.sin(t * 2 + i) * 6}deg)` }}>
              <Icon name={it.icon} size={120} color={C.navy} accent={C.blue} stroke={3.6} />
            </div>
          );
        })}
      </div>
    </>
  );
};

/** Scene 03 — the farmer's day: one continuous morning → afternoon → night timeline. */
export const S03Routine: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [9.6, 9.82], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [18.4, 18.75], [0, 1], EASE_IN_OUT);
  const toNoon = tween(t, [T_NOON - 0.3, T_NOON + 0.4], [0, 1], EASE_IN_OUT);
  const toNight = tween(t, [T_NIGHT - 0.3, T_NIGHT + 0.6], [0, 1], EASE_IN_OUT);
  const pal = toNight > 0 ? mix(PALETTES.noon, PALETTES.night, toNight) : mix(PALETTES.dawn, PALETTES.noon, toNoon);
  // sun travels across the sky, then the moon rises
  const sunP = tween(t, [9.6, T_NIGHT], [0, 1], (x) => x);
  const sunX = interpolate(sunP, [0, 1], [150, 980]);
  const sunY = 720 - Math.sin(sunP * Math.PI) * 400;
  const moonP = tween(t, [T_NIGHT, T_NIGHT + 1.6], [0, 1]);
  const sun = toNight < 0.5 ? { x: sunX, y: sunY + toNight * 300, r: 44, kind: "sun" as const } : { x: 300, y: 820 - moonP * 260, r: 46, kind: "moon" as const };
  // clock: 6:30 am → 1 pm → 10:30 pm
  const hours =
    t < T_NOON - 0.3
      ? interpolate(t, [9.6, T_NOON - 0.3], [6.5, 7.4])
      : t < T_NOON + 0.3
        ? interpolate(t, [T_NOON - 0.3, T_NOON + 0.3], [7.4, 13], { easing: EASE_IN_OUT })
        : t < T_NIGHT - 0.3
          ? interpolate(t, [T_NOON + 0.3, T_NIGHT - 0.3], [13, 13.8])
          : t < T_NIGHT + 0.3
            ? interpolate(t, [T_NIGHT - 0.3, T_NIGHT + 0.3], [13.8, 22.5], { easing: EASE_IN_OUT })
            : interpolate(t, [T_NIGHT + 0.3, 18.75], [22.5, 23.3]);
  const active = t < T_NOON ? 0 : t < T_NIGHT ? 1 : 2;
  const progress = interpolate(t, [9.7, T_NOON, T_NIGHT, 17.5], [0, 0.5, 1, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const progressSmooth = Math.min(progress, active === 0 ? tween(t, [9.7, 10.3], [0, 0.04]) : active === 1 ? tween(t, [T_NOON, T_NOON + 0.5], [0.04, 0.5]) : tween(t, [T_NIGHT, T_NIGHT + 0.5], [0.5, 1]));

  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), transform: `scale(${1.08 - enter * 0.08})`, filter: `brightness(${1.6 - enter * 0.6})` }}>
      <PondScene
        palette={pal}
        zoom={tween(t, [9.6, 18.75], [1.04, 1.16], (x) => x)}
        panX={tween(t, [9.6, 18.75], [20, -20], (x) => x)}
        sun={sun}
        stars={toNight}
        seed="s3"
        jetty={false}
      />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(7,28,53,${0.7 + toNight * 0.15}) 0%, rgba(7,28,53,0.35) 30%, rgba(7,28,53,0) 46%)` }} />

      {/* rail + clock */}
      <div style={{ position: "absolute", left: 70, top: 222 }}>
        <AnalogClock hours={hours} size={130} />
      </div>
      <DayTimeline progress={progressSmooth} x={290} y={262} width={680} labels={["PAGI", "TENGAH HARI", "MALAM"]} active={active} />

      {/* headlines */}
      <div style={{ position: "absolute", left: 70, right: 60, top: 420 }}>
        {active === 0 && (
          <>
            <KineticText text="PAGI —" start={VO.pagi} size={70} color={C.cyan} align="left" letterSpacing={0} exit={T_NOON - 0.25} />
            <KineticText text="CHECK KOLAM" start={VO.pagi + 0.25} stagger={0.12} size={112} align="left" letterSpacing={-4} exit={T_NOON - 0.25} />
          </>
        )}
        {active === 1 && (
          <>
            <KineticText text="TENGAH HARI —" start={T_NOON + 0.05} size={70} color={C.cyan} align="left" letterSpacing={0} exit={T_NIGHT - 0.25} />
            <KineticText text="URUS MAKANAN" start={T_NOON + 0.3} stagger={0.12} size={112} align="left" letterSpacing={-4} exit={T_NIGHT - 0.25} />
          </>
        )}
        {active === 2 && (
          <>
            <KineticText text="MALAM —" start={T_NIGHT + 0.1} size={70} color={C.cyan} align="left" letterSpacing={0} exit={18.4} />
            <KineticText text={"MASIH FIKIR\nFARM"} start={VO.kepala + 0.1} stagger={0.14} size={112} align="left" letterSpacing={-4} exit={18.4} />
          </>
        )}
      </div>

      {/* morning: droplets + water checks */}
      {[10.05, 10.55, 11.05].map((d, i) => {
        const p = tween(t, [d - 0.45, d], [0, 1], (x) => x * x);
        return t > d - 0.45 && t < d ? (
          <svg key={i} width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
            <path
              d={`M ${440 + i * 100} ${760 + p * 390} q -14 26 0 34 q 14 -8 0 -34 z`}
              fill="#E5F5FF"
              stroke="#fff"
              strokeWidth={2}
            />
          </svg>
        ) : null;
      })}
      {[10.05, 10.55, 11.05].map((d, i) => (
        <RippleRings key={i} start={d} cx={440 + i * 100} cy={1180} rings={3} maxR={220} duration={1.3} color="#FFFFFF" width={3} />
      ))}
      <Chip icon="thermo" label="Suhu" at={VO.pagi + 0.55} x={250} y={1320} out={T_NOON - 0.3} />
      <Chip icon="ph" label="pH" at={VO.pagi + 0.85} x={540} y={1370} out={T_NOON - 0.3} />
      <Chip icon="oxygen" label="Oksigen" at={VO.pagi + 1.15} x={830} y={1320} out={T_NOON - 0.3} />

      {/* afternoon: feeding */}
      <Pellets from={T_NOON + 0.3} to={T_NIGHT - 0.6} />
      <FeedPlan at={VO.makanan1 - 0.9} out={T_NIGHT - 0.3} />

      {/* night: house, thoughts */}
      <House at={T_NIGHT + 0.1} />
      <Thoughts at={VO.kepala} />
    </AbsoluteFill>
  );
};
