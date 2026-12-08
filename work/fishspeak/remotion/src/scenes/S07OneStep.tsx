import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { C, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { VO } from "../timing";
import { useTime } from "../components/Scene";
import { KineticText, Kicker } from "../components/KineticText";
import { Icon } from "../components/Icons";
import { Particles } from "../components/Particles";

const MORPH = VO.ubah + 0.25; // notebook → digital
const PATH_IN = VO.mula2 - 0.05;
const STEPS = [
  { n: "01", label: "Pantau air", at: VO.langkah - 0.15, x: 270, y: 1170 },
  { n: "02", label: "Urus makanan", at: VO.langkah + 0.3, x: 690, y: 1310 },
  { n: "03", label: "Rekod farm", at: VO.langkah + 0.7, x: 330, y: 1480 },
];
const PATH = "M 150 1060 C 260 1060, 220 1170, 270 1170 S 560 1250, 690 1310 S 520 1460, 330 1480";

/** Hand-drawn style notebook (the traditional way). */
const Notebook: React.FC<{ draw: number }> = ({ draw }) => (
  <svg width="100%" height="100%" viewBox="0 0 520 640" preserveAspectRatio="none">
    <rect x="0" y="0" width="520" height="640" rx="18" fill="#FFFDF6" />
    <rect x="0" y="0" width="70" height="640" rx="18" fill="#F1E9D6" />
    {new Array(10).fill(0).map((_, i) => (
      <circle key={i} cx="35" cy={50 + i * 60} r="11" fill="none" stroke="#9A8F7A" strokeWidth="4" />
    ))}
    {new Array(12).fill(0).map((_, i) => (
      <line key={i} x1="95" x2="490" y1={80 + i * 46} y2={80 + i * 46} stroke="#BFD9F2" strokeWidth="2" />
    ))}
    {new Array(8).fill(0).map((_, i) => {
      const len = [300, 250, 340, 200, 310, 270, 180, 290][i];
      const p = Math.max(0, Math.min(1, draw * 8 - i));
      return (
        <path
          key={i}
          d={`M 110 ${72 + i * 46} q 20 -10 40 0` + " t 40 0".repeat(Math.floor(len / 40) - 1)}
          stroke="#2B3A55"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={len * 1.2}
          strokeDashoffset={len * 1.2 * (1 - p)}
        />
      );
    })}
  </svg>
);

/** Scene 07 — one small step: notebook morphs into the real FishSpeak dashboard, then a gentle 3-step path. */
export const S07OneStep: React.FC = () => {
  const { frame, t } = useTime();
  const enter = tween(t, [32.4, 32.85], [0, 1], EASE_IN_OUT);
  const exit = tween(t, [37.42, 37.72], [0, 1], EASE_IN_OUT);
  const nb = springAt(frame, 32.5, { damping: 15, stiffness: 110 });
  const m = tween(t, [MORPH, MORPH + 0.85], [0, 1], EASE_IN_OUT);
  const up = tween(t, [PATH_IN - 0.1, PATH_IN + 0.6], [0, 1], EASE_IN_OUT);
  // morphing frame: notebook (520×640) → screen (880×516) → smaller, raised
  const w0 = interpolate(m, [0, 1], [520, 880]);
  const h0 = interpolate(m, [0, 1], [640, 516]);
  const w = interpolate(up, [0, 1], [w0, 620]);
  const h = interpolate(up, [0, 1], [h0, 364]);
  const cy = interpolate(up, [0, 1], [960, 760]);
  const r = interpolate(m, [0, 1], [18, 30]);
  const tilt = interpolate(m, [0, 0.5, 1], [-6, 8, 0]);
  const flash = Math.sin(m * Math.PI);
  const pathLen = 1150;
  const pathP = tween(t, [PATH_IN + 0.2, VO.langkah + 1.0], [0, 1], (x) => x);
  const fishP = tween(t, [VO.langkah - 0.2, VO.cukup + 0.2], [0, 1], EASE_IN_OUT);
  const check = springAt(frame, VO.cukup, { damping: 9, stiffness: 220 });
  return (
    <AbsoluteFill
      style={{
        opacity: enter,
        filter: `blur(${exit * 6}px)`,
        background: `linear-gradient(180deg, ${C.white} 0%, ${C.ice} 60%, #CBEAFF 100%)`,
      }}
    >
      <div style={{ position: "absolute", width: 900, height: 900, left: -300, top: 1200, borderRadius: 999, background: "radial-gradient(circle, rgba(0,212,239,0.22), transparent 70%)" }} />
      <div style={{ position: "absolute", width: 800, height: 800, right: -320, top: 200, borderRadius: 999, background: "radial-gradient(circle, rgba(0,123,255,0.14), transparent 70%)" }} />
      <Particles count={22} seed="s7" color={C.blue} opacity={0.25} speed={14} />

      <div style={{ position: "absolute", top: 300, left: 0, right: 0 }}>
        <Kicker text="TAK PERLU UBAH SEMUANYA" start={VO.tak + 0.1} size={34} color={C.blue} exit={PATH_IN - 0.35} />
      </div>
      <div style={{ position: "absolute", top: 250, left: 0, right: 0 }}>
        <KineticText
          text={"MULA DENGAN\nSATU LANGKAH."}
          start={PATH_IN}
          stagger={0.12}
          size={118}
          color={C.navy}
          accent={["SATU", "LANGKAH."]}
          accentFill={`linear-gradient(100deg, ${C.blue}, ${C.cyan})`}
          letterSpacing={-4}
        />
      </div>

      {/* morphing card */}
      <div
        style={{
          position: "absolute",
          left: 540 - w / 2,
          top: cy - h / 2,
          width: w,
          height: h,
          borderRadius: r,
          transform: `scale(${nb}) rotate(${tilt}deg) perspective(1200px) rotateY(${interpolate(m, [0, 0.5, 1], [0, 16, 0])}deg)`,
          boxShadow: `0 40px 80px rgba(7,28,53,0.18), 0 0 ${flash * 80}px rgba(0,212,239,${flash * 0.6})`,
          overflow: "hidden",
          background: C.white,
          border: `${interpolate(m, [0, 1], [0, 10])}px solid ${C.navy}`,
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: 1 - m, filter: `blur(${m * 12}px)` }}>
          <Notebook draw={tween(t, [32.6, MORPH], [0, 1], (x) => x)} />
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: m, filter: `blur(${(1 - m) * 14}px)` }}>
          <Img src={staticFile("dash_screen.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {/* digital sweep during the morph */}
        {m > 0 && m < 1 && (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: `${m * 120 - 10}%`,
              height: 50,
              background: `linear-gradient(180deg, transparent, rgba(0,212,239,0.75), transparent)`,
            }}
          />
        )}
      </div>

      {/* gentle pathway */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={PATH} stroke="rgba(0,123,255,0.18)" strokeWidth={22} fill="none" strokeLinecap="round" strokeDasharray={pathLen} strokeDashoffset={pathLen * (1 - pathP)} />
        <path d={PATH} stroke={C.blue} strokeWidth={5} fill="none" strokeLinecap="round" strokeDasharray="2 18" opacity={pathP > 0 ? 1 : 0} style={{ clipPath: `inset(0 0 ${(1 - pathP) * 100}% 0)` }} />
      </svg>
      {STEPS.map((s, i) => {
        const p = springAt(frame, s.at, { damping: 11, stiffness: 170 });
        if (t < s.at) return null;
        const first = i === 0;
        return (
          <div
            key={s.n}
            style={{
              position: "absolute",
              ...(s.x > 540 ? { right: 1080 - (s.x + 70) } : { left: s.x - 70 }),
              top: s.y - 70,
              display: "flex",
              alignItems: "center",
              gap: 20,
              flexDirection: s.x > 540 ? "row-reverse" : "row",
              transform: `scale(${p})`,
              transformOrigin: s.x > 540 ? "100% 50%" : "0% 50%",
              opacity: first ? 1 : 0.55,
            }}
          >
            <div
              style={{
                width: 140,
                height: 140,
                borderRadius: 999,
                background: first ? `linear-gradient(140deg, ${C.blue}, ${C.cyan})` : C.white,
                border: `4px solid ${first ? C.white : "rgba(0,123,255,0.35)"}`,
                boxShadow: first ? "0 18px 40px rgba(0,123,255,0.35)" : "0 10px 24px rgba(7,28,53,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 54,
                color: first ? C.white : C.blue,
                position: "relative",
              }}
            >
              {s.n}
              {first && (
                <div style={{ position: "absolute", right: -14, top: -14, transform: `scale(${t >= VO.cukup ? check : 0})` }}>
                  <div style={{ width: 58, height: 58, borderRadius: 99, background: C.white, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 6px 16px rgba(7,28,53,0.2)" }}>
                    <Icon name="check" size={52} color={C.blue} accent={C.blue} stroke={3.4} />
                  </div>
                </div>
              )}
            </div>
            <div style={{ fontFamily: FONT_BODY, fontWeight: 800, fontSize: 42, color: C.navy, whiteSpace: "nowrap" }}>{s.label}</div>
          </div>
        );
      })}
      {/* a small fish travelling the path */}
      {fishP > 0 && (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            offsetPath: `path("${PATH}")`,
            offsetDistance: `${fishP * 100}%`,
            offsetRotate: "auto",
            opacity: fishP < 0.95 ? 1 : 0,
          } as React.CSSProperties}
        >
          <div style={{ transform: "translate(-30px, -30px) scaleX(-1)" }}>
            <Icon name="fish" size={60} color={C.blue} accent={C.cyan} stroke={3.4} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
