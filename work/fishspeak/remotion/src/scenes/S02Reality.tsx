import React from "react";
import { AbsoluteFill } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { PALETTES, PondScene } from "../components/PondScene";
import { KineticText, Kicker } from "../components/KineticText";
import { Particles } from "../components/Particles";
import { Icon, IconName } from "../components/Icons";

const BURDENS: { label: string; icon: IconName; x: number; y: number; at: number }[] = [
  { label: "Kualiti air", icon: "drop", x: 110, y: 1190, at: VO.farm1 + 0.9 },
  { label: "Makanan", icon: "feed", x: 600, y: 1150, at: VO.farm1 + 1.15 },
  { label: "Kesihatan ikan", icon: "fish", x: 170, y: 1330, at: VO.farm1 + 1.4 },
  { label: "Cuaca", icon: "waves", x: 660, y: 1300, at: VO.farm1 + 1.65 },
];

/** Scene 02 — the reality: deep blue, parallax pond, controlled headline reveal. */
export const S02Reality: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [5.42, 5.85], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [9.55, 9.95], [0, 1], EASE_IN_OUT);
  const strike = tween(t, [5.55, 5.85], [0, 1]);
  const senangOut = tween(t, [5.95, 6.25], [0, 1]);
  return (
    <AbsoluteFill style={{ opacity: enter, background: C.navy }}>
      <PondScene
        palette={PALETTES.deep}
        zoom={tween(t, [5.4, 10], [1.12, 1.24], (x) => x)}
        panX={tween(t, [5.4, 10], [-30, 30], (x) => x)}
        panY={-40}
        sun={{ x: 280, y: 520, r: 30, kind: "moon" }}
        aerators
        stars={0.4}
        seed="s2"
      />
      {/* light rays + fog for depth */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(200deg, rgba(0,212,239,0.18) 0%, transparent 30%), repeating-linear-gradient(105deg, rgba(160,230,255,0.06) 0 40px, transparent 40px 120px)",
          transform: `translateX(${tween(t, [5.4, 10], [-40, 40], (x) => x)}px)`,
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(7,28,53,0) 0%, rgba(7,28,53,0.75) 85%)" }} />
      <Particles count={36} seed="s2" color={C.cyan} opacity={0.5} speed={24} />

      {/* what people imagine, crossed out */}
      <div
        style={{
          position: "absolute",
          top: 430,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          fontSize: 176,
          letterSpacing: -6,
          color: "rgba(229,245,255,0.9)",
          opacity: 1 - senangOut,
          transform: `scale(${1 - senangOut * 0.15})`,
          filter: `blur(${senangOut * 10}px)`,
        }}
      >
        <span style={{ position: "relative" }}>
          SENANG?
          <span
            style={{
              position: "absolute",
              left: -20,
              top: "52%",
              height: 18,
              width: `${strike * 108}%`,
              background: C.cyan,
              borderRadius: 9,
              boxShadow: `0 0 24px ${C.cyan}`,
              transform: "rotate(-4deg)",
            }}
          />
        </span>
      </div>

      <div style={{ position: "absolute", top: 560, left: 0, right: 0, opacity: 1 - exit, transform: `translateY(${-exit * 60}px)` }}>
        <Kicker text="REALITINYA" start={VO.tapi + 0.55} size={44} color={C.cyan} />
        <div style={{ height: 28 }} />
        <KineticText text={"TAK SEMUDAH\nITU."} start={VO.farm1} stagger={0.16} size={128} color={C.white} accent={["ITU"]} letterSpacing={-4} />
      </div>

      {BURDENS.map((b, i) => {
        const p = springAt(frame, b.at, { damping: 18, stiffness: 120 });
        if (t < b.at) return null;
        return (
          <div
            key={b.label}
            style={{
              position: "absolute",
              left: b.x,
              top: b.y + Math.sin(t * 1.4 + i) * 8,
              opacity: p * 0.9 * (1 - exit),
              transform: `translateY(${(1 - p) * 40}px)`,
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 26px 14px 16px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.08)",
              border: "1.5px solid rgba(160,230,255,0.3)",
              backdropFilter: "blur(10px)",
              fontFamily: FONT_BODY,
              fontWeight: 700,
              fontSize: 34,
              color: C.ice,
            }}
          >
            <Icon name={b.icon} size={46} color={C.ice} accent={C.cyan} />
            {b.label}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
