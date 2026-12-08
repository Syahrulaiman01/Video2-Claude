import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { Freeze, useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText } from "../components/KineticText";
import { Icon, IconName } from "../components/Icons";
import { Particles } from "../components/Particles";

export const FREEZE_AT = 5.35;

const STEPS: { label: string; icon: IconName; at: number; x: number }[] = [
  { label: "BAGI MAKAN", icon: "feed", at: VO.bagi, x: 200 },
  { label: "TUNGGU BESAR", icon: "growth", at: VO.besar, x: 540 },
  { label: "JUAL", icon: "sell", at: VO.jual, x: 880 },
];

const Bubble: React.FC<{ step: (typeof STEPS)[number]; i: number }> = ({ step, i }) => {
  const { frame, t } = useTime();
  const p = springAt(frame, step.at - 0.06, { damping: 9, stiffness: 190, mass: 0.7 });
  if (t < step.at - 0.07) return null;
  const bob = Math.sin((t - step.at) * 3 + i) * 10;
  // playful per-icon motion
  const local = t - step.at;
  const iconT =
    step.icon === "feed"
      ? `translateY(${-Math.abs(Math.sin(local * 7)) * 10 * Math.exp(-local)}px)`
      : step.icon === "growth"
        ? `scale(${1 + 0.16 * Math.sin(local * 6) * Math.exp(-local * 1.2)})`
        : `rotate(${Math.sin(local * 8) * 16 * Math.exp(-local * 1.5)}deg)`;
  return (
    <div
      style={{
        position: "absolute",
        left: step.x - 130,
        top: 1010 + bob,
        width: 260,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        transform: `scale(${p})`,
      }}
    >
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: 999,
          background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.98), rgba(229,245,255,0.9) 60%, rgba(0,212,239,0.35))",
          border: `5px solid ${C.white}`,
          boxShadow: `0 24px 50px rgba(7,28,53,0.28), 0 0 0 10px rgba(0,212,239,0.18)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ transform: iconT }}>
          <Icon name={step.icon} size={128} color={C.navy} accent={C.blue} stroke={3.4} />
        </div>
      </div>
      <div
        style={{
          marginTop: 22,
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 34,
          color: C.white,
          background: C.navy,
          padding: "10px 20px",
          borderRadius: 999,
          whiteSpace: "nowrap",
          letterSpacing: 0.5,
          boxShadow: "0 10px 24px rgba(7,28,53,0.3)",
        }}
      >
        {step.label}
      </div>
    </div>
  );
};

const Arrow: React.FC<{ x: number; at: number }> = ({ x, at }) => {
  const { t } = useTime();
  const p = tween(t, [at, at + 0.35], [0, 1]);
  return (
    <svg width={120} height={60} style={{ position: "absolute", left: x - 60, top: 1090, opacity: p }}>
      <path
        d="M10 30 H 96 M 80 14 L 100 30 L 80 46"
        stroke={C.navy}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={150}
        strokeDashoffset={150 * (1 - p)}
      />
    </svg>
  );
};

const HookContent: React.FC = () => {
  const { t } = useTime();
  // rapid push-in, then a slow drift
  const zoom = tween(t, [0, 0.9], [1, 1.2]) + tween(t, [0.9, FREEZE_AT], [0, 0.08], (x) => x);
  const flash = 1 - tween(t, [0, 0.3], [0, 1]);
  return (
    <AbsoluteFill>
      <PondScene palette={PALETTES.bright} zoom={zoom} panY={tween(t, [0, 5], [30, -10])} sun={{ x: 820, y: 560, r: 46, kind: "sun" }} seed="s1" jetty={false} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(229,245,255,0.55) 0%, rgba(229,245,255,0) 40%)" }} />
      <Particles count={26} seed="s1" color={C.white} opacity={0.7} speed={60} />
      <div style={{ position: "absolute", top: 300, left: 0, right: 0 }}>
        <KineticText text="BELA IKAN" start={0.08} stagger={0.2} size={128} color={C.navy} mode="slam" />
        <KineticText
          text="SENANG?"
          start={VO.senang - 0.05}
          size={176}
          color={C.navy}
          accent={["SENANG"]}
          accentFill={`linear-gradient(100deg, ${C.blue}, ${C.cyan})`}
          mode="slam"
          letterSpacing={-5}
          style={{ marginTop: -6, filter: "drop-shadow(0 10px 30px rgba(0,123,255,0.35))" }}
        />
      </div>
      <Arrow x={370} at={VO.besar - 0.25} />
      <Arrow x={710} at={VO.jual - 0.3} />
      {STEPS.map((s, i) => (
        <Bubble key={s.label} step={s} i={i} />
      ))}
      <AbsoluteFill style={{ background: C.white, opacity: flash }} />
    </AbsoluteFill>
  );
};

/** Scene 01 — scroll-stopping hook. Freezes on "jual", then drains of colour. */
export const S01Hook: React.FC = () => {
  const { t } = useTime();
  const k = tween(t, [FREEZE_AT, FREEZE_AT + 0.18], [0, 1], EASE_IN_OUT);
  const shake = t > FREEZE_AT && t < FREEZE_AT + 0.12 ? Math.sin(t * 300) * 6 : 0;
  return (
    <AbsoluteFill
      style={{
        filter: `grayscale(${k * 0.9}) brightness(${1 - k * 0.35}) contrast(${1 + k * 0.1})`,
        transform: `scale(${1 + k * 0.04}) translateX(${shake}px)`,
      }}
    >
      <Freeze at={FREEZE_AT}>
        <HookContent />
      </Freeze>
      {/* freeze-frame bars */}
      <AbsoluteFill style={{ boxShadow: `inset 0 0 ${interpolate(k, [0, 1], [0, 260])}px rgba(7,28,53,0.9)` }} />
    </AbsoluteFill>
  );
};
