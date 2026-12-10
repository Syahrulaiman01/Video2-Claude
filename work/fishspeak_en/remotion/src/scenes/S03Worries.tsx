import React from "react";
import { AbsoluteFill, random } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { FamilyDinner } from "../components/Illustrations";
import { Icon } from "../components/Icons";
import { PALETTES, PondScene } from "../components/PondScene";

const HEAD = { x: 1270, y: 520 }; // the farmer's head at the table

/** Mini visual: feed pellets dropping into water. */
const FeedViz: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  return (
    <svg width={360} height={220} viewBox="0 0 360 220">
      <rect y={130} width={360} height={90} fill="#0A6FA3" />
      {new Array(18).fill(0).map((_, i) => {
        const life = ((t - s) * 0.9 + random(`fv${i}`)) % 1;
        const x = 120 + random(`fx${i}`) * 120 + life * (random(`fd${i}`) - 0.5) * 80;
        const y = 20 + life * life * 120;
        return y < 130 ? <circle key={i} cx={x} cy={y} r={6} fill="#C98A4B" stroke="#7A4E25" /> : <ellipse key={i} cx={x} cy={134} rx={10 + (life - 0.8) * 80} ry={3} fill="none" stroke="#fff" opacity={1 - life} />;
      })}
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${60 + k * 110 + Math.sin(t * 3 + k) * 8} 170 q 18 -16 36 0 q -18 16 -36 0`} fill="#7FD8E6" opacity={0.8} />
      ))}
    </svg>
  );
};
/** Mini visual: water drop with ripples and water-check icons (no readings). */
const WaterViz: React.FC<{ s: number }> = ({ s }) => {
  const { t } = useTime();
  const ph = ((t - s) * 0.8) % 1;
  return (
    <svg width={360} height={220} viewBox="0 0 360 220">
      <rect y={140} width={360} height={80} fill="#0A6FA3" />
      {[0, 0.33, 0.66].map((o, k) => {
        const q = (ph + o) % 1;
        return <ellipse key={k} cx={180} cy={150} rx={20 + q * 150} ry={5 + q * 26} fill="none" stroke="#fff" strokeWidth={2} opacity={1 - q} />;
      })}
      <path d={`M 180 ${30 + ph * 90} q -22 38 0 52 q 22 -14 0 -52 z`} fill={C.cyan} opacity={1 - ph * 0.5} />
      <g transform="translate(28 20) scale(1.1)">
        <Icon name="thermo" size={56} color={C.white} accent={C.cyan} />
      </g>
      <g transform="translate(270 20) scale(1.1)">
        <Icon name="ph" size={56} color={C.white} accent={C.cyan} />
      </g>
    </svg>
  );
};

const QUESTIONS = [
  { label: "FEEDING?", at: VO.fed - 0.25, x: 420, kind: "feed" },
  { label: "WATER QUALITY?", at: VO.water - 0.1, x: 960, kind: "water" },
  { label: "FARM CONDITION?", at: VO.everything - 0.1, x: 1500, kind: "farm" },
] as const;

/** Scene 3 — dinner with family, the mind drifts back to the farm. */
export const S03Worries: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [8.6, 9.0], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [17.55, 17.95], [0, 1], EASE_IN_OUT);
  const push = tween(t, [8.6, 12.6], [1, 1.12], EASE_IN_OUT);
  const qPhase = tween(t, [VO.fed - 0.6, VO.fed], [0, 1], EASE_IN_OUT);
  const dim = qPhase * 0.55;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: "#1C0F08" }}>
      <AbsoluteFill
        style={{
          transform: `scale(${push + qPhase * 0.04}) translateY(${qPhase * 120}px)`,
          transformOrigin: `${HEAD.x}px ${HEAD.y}px`,
          filter: `brightness(${1 - dim}) blur(${qPhase * 3}px)`,
        }}
      >
        <FamilyDinner tilt={0} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(10,5,2,0.65) 100%)" }} />

      {/* drifting thoughts */}
      {new Array(6).fill(0).map((_, i) => {
        const s0 = VO.suddenly + 0.2 + i * 0.22;
        if (t < s0) return null;
        const life = (t - s0) / 2.4;
        const x = HEAD.x - 40 + Math.sin(t * 1.4 + i) * 40 + (i - 2.5) * 50;
        const y = HEAD.y - 120 - life * 260;
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y, opacity: Math.max(0, 1 - life) * (1 - qPhase), fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 70 + (i % 3) * 22, color: "rgba(255,225,190,0.85)", transform: `rotate(${(i - 2.5) * 8}deg)` }}>
            ?
          </div>
        );
      })}
      {[0, 1, 2].map((k) => {
        const p = springAt(frame, VO.wondering - 0.2 + k * 0.12, { damping: 10, stiffness: 200 });
        if (t < VO.wondering - 0.2 + k * 0.12) return null;
        return <div key={k} style={{ position: "absolute", left: HEAD.x - 70 - k * 60 - (10 + k * 6), top: HEAD.y - 110 - k * 70, width: 20 + k * 12, height: 20 + k * 12, borderRadius: 99, background: "rgba(229,245,255,0.9)", transform: `scale(${p})`, opacity: 1 - qPhase * 0.6 }} />;
      })}

      {/* the three questions */}
      {QUESTIONS.map((q, i) => {
        const p = springAt(frame, q.at, { damping: 13, stiffness: 130 });
        if (t < q.at) return null;
        const active = i === QUESTIONS.length - 1 || t < QUESTIONS[i + 1].at;
        return (
          <div
            key={q.label}
            style={{
              position: "absolute",
              left: q.x - 190,
              top: 150 + Math.sin(t * 1.5 + i) * 8,
              width: 380,
              transform: `translateY(${(1 - p) * 120}px) scale(${(0.7 + p * 0.3) * (active ? 1.04 : 0.96)})`,
              opacity: Math.min(1, p * 1.4) * (active ? 1 : 0.7),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
            }}
          >
            <div
              style={{
                width: 380,
                height: 240,
                borderRadius: 32,
                overflow: "hidden",
                position: "relative",
                border: `2px solid ${active ? C.cyan : "rgba(229,245,255,0.35)"}`,
                boxShadow: active ? `0 0 40px rgba(0,212,239,0.45), 0 24px 50px rgba(0,0,0,0.45)` : "0 24px 50px rgba(0,0,0,0.45)",
                background: "linear-gradient(160deg, #0B2A4D, #071C35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {q.kind === "feed" && <FeedViz s={q.at} />}
              {q.kind === "water" && <WaterViz s={q.at} />}
              {q.kind === "farm" && (
                <div style={{ position: "absolute", inset: 0, transform: "scale(0.2)", transformOrigin: "0 0", width: 1920, height: 1080 }}>
                  <PondScene palette={PALETTES.night} sun={{ x: 1500, y: 180, r: 50, kind: "moon" }} stars={1} seed="q3" horizon={480} />
                </div>
              )}
            </div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 46, letterSpacing: -1, color: active ? C.white : "rgba(229,245,255,0.8)", whiteSpace: "nowrap", textShadow: "0 4px 18px rgba(0,0,0,0.6)" }}>
              {q.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
