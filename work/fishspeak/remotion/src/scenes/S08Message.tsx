import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_DISPLAY, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { Kicker } from "../components/KineticText";
import { Particles } from "../components/Particles";

const SWAP = VO.memudahkan - 0.4;

/** Letters that dissolve upwards into particles. */
const Dissolve: React.FC<{ text: string; start: number; size: number; color: string }> = ({ text, start, size, color }) => {
  const { t } = useTime();
  return (
    <span style={{ display: "inline-flex" }}>
      {text.split("").map((ch, i) => {
        const p = tween(t, [start + i * 0.02, start + i * 0.02 + 0.32], [0, 1]);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontSize: size,
              color,
              opacity: 1 - p,
              filter: `blur(${p * 14}px)`,
              transform: `translateY(${-p * 60}px) scale(${1 + p * 0.3})`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/** Letters that rise in one by one. */
const Build: React.FC<{ text: string; start: number; size: number; fill: string; stagger?: number }> = ({ text, start, size, fill, stagger = 0.035 }) => {
  const { t } = useTime();
  return (
    <span style={{ display: "inline-flex" }}>
      {text.split("").map((ch, i) => {
        const p = tween(t, [start + i * stagger, start + i * stagger + 0.55], [0, 1]);
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              fontSize: size,
              backgroundImage: fill,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              opacity: p,
              filter: `blur(${(1 - p) * 10}px)`,
              transform: `translateY(${(1 - p) * 50}px)`,
            }}
          >
            {ch}
          </span>
        );
      })}
    </span>
  );
};

/** Scene 08 — the brand message. Calm, typography only. */
export const S08Message: React.FC = () => {
  const { t } = useTime();
  const enter = tween(t, [37.55, 37.85], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [42.75, 43.1], [0, 1], EASE_IN_OUT);
  const q1 = tween(t, [VO.sebab2 + 0.08, VO.sebab2 + 0.6], [0, 1]);
  const qmark = tween(t, [SWAP + 0.3, SWAP + 0.6], [0, 1]);
  const dot = tween(t, [SWAP + 0.75, SWAP + 1.1], [0, 1]);
  const strike = tween(t, [VO.menambah, VO.menambah + 0.5], [0, 1], EASE_IN_OUT);
  const bukan = tween(t, [VO.bukan - 0.05, VO.bukan + 0.4], [0, 1]);
  const breathe = tween(t, [37.7, 43], [1, 1.035], (x) => x);
  const grad = `linear-gradient(100deg, ${C.blue} 10%, ${C.cyan} 90%)`;
  return (
    <AbsoluteFill style={{ opacity: enter * (1 - exit), background: `radial-gradient(ellipse at 50% 45%, ${C.white} 0%, ${C.ice} 75%, #D4EEFF 100%)` }}>
      <Particles count={26} seed="s8" color={C.cyan} opacity={0.35} speed={10} size={[2, 5]} />
      <AbsoluteFill style={{ transform: `scale(${breathe})` }}>
        <div style={{ position: "absolute", top: 640, left: 0, right: 0 }}>
          <Kicker text="TEKNOLOGI" start={VO.teknologi2} size={36} color={C.blue} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 730,
            left: 0,
            right: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: -4,
            lineHeight: 1,
          }}
        >
          <div style={{ position: "relative", height: 140, width: 1080, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "absolute", opacity: q1, filter: `blur(${(1 - q1) * 12}px)` }}>
              {t < SWAP ? (
                <span style={{ fontSize: 120, color: C.navy }}>MENAMBAH</span>
              ) : (
                <Dissolve text="MENAMBAH" start={SWAP} size={120} color={C.navy} />
              )}
            </div>
            <div style={{ position: "absolute", top: -6 }}>
              {t >= VO.memudahkan - 0.05 && <Build text="MEMUDAHKAN" start={VO.memudahkan - 0.05} size={122} fill={grad} />}
            </div>
          </div>
          <div style={{ marginTop: 18, fontSize: 120, color: C.navy, opacity: q1, display: "flex", alignItems: "baseline" }}>
            KERJA
            <span style={{ position: "relative", display: "inline-block", width: 70 }}>
              <span style={{ position: "absolute", left: 4, bottom: 0, opacity: 1 - qmark, transform: `scale(${1 - qmark * 0.5})` }}>?</span>
              <span style={{ position: "absolute", left: 4, bottom: 0, opacity: dot, color: C.cyan }}>.</span>
              &nbsp;
            </span>
          </div>
        </div>
        {/* "bukan menambah kerja" — understated and crossed out */}
        <div
          style={{
            position: "absolute",
            top: 1110,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: bukan * 0.8,
            transform: `translateY(${(1 - bukan) * 20}px)`,
          }}
        >
          <div style={{ position: "relative", fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, letterSpacing: 6, color: "#5C7391" }}>
            BUKAN MENAMBAH KERJA
            <div
              style={{
                position: "absolute",
                left: -10,
                top: "50%",
                height: 5,
                width: `calc(${strike * 100}% + 20px)`,
                background: C.cyan,
                borderRadius: 3,
              }}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
