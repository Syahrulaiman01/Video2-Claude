import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { CARDS, END, LINES, M } from "../timeline";
import { BAR, C, EASE_BACK, EASE_IN_OUT, FONT_BODY, FONT_DISPLAY, FPS, fadeWin, gradText, tween } from "../theme";

const useT = () => useCurrentFrame() / FPS;

/** Black title cards in trailer style: wide-tracked caps that slowly push in, plus the end card with the original logos. */
export const Cards: React.FC = () => {
  const t = useT();
  const c = CARDS.find((x) => t >= x.t0 && t < x.t1);
  if (!c) return null;
  if (c.text === "END") return <EndCard a={c.t0} />;
  const d = c.t1 - c.t0; const o = fadeWin(t, c.t0, c.t1, Math.min(0.25, d / 4), Math.min(0.25, d / 4));
  const s = tween(t, [c.t0, c.t1], [1.0, 1.08], (n) => n);
  const track = tween(t, [c.t0, c.t1], [18, 30], (n) => n);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      {c.text && (
        <div style={{ opacity: o, transform: `scale(${s})`, textAlign: "center" }}>
          {c.sub === "presents" ? (
            <>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 600, fontSize: 44, letterSpacing: track, color: "rgba(255,255,255,0.92)" }}>{c.text}</div>
              <div style={{ marginTop: 18, fontFamily: FONT_BODY, fontWeight: 300, fontSize: 26, letterSpacing: 14, color: "rgba(255,255,255,0.78)", textTransform: "uppercase" }}>{c.sub}</div>
            </>
          ) : (
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 120, letterSpacing: track, color: C.white, textShadow: "0 0 40px rgba(0,212,239,0.35)" }}>{c.text}</div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

const EndCard: React.FC<{ a: number }> = ({ a }) => {
  const t = useT(); const end = END;
  const lo = fadeWin(t, a + 0.05, end, 0.25, 0.8);
  const s = tween(t, [a, a + 0.5], [1.25, 1], EASE_BACK) * tween(t, [a + 0.5, end], [1, 1.04], (n) => n);
  const tag = tween(t, [a + 1.0, a + 1.8], [0, 1], EASE_IN_OUT);
  const pw = tween(t, [a + 2.0, a + 2.8], [0, 1], EASE_IN_OUT);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: lo, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Img src={staticFile("logo_fishspeak_a.png")} style={{ height: 330, transform: `scale(${s})` }} />
        <div style={{ marginTop: 26, opacity: tag, fontFamily: FONT_DISPLAY, fontWeight: 300, fontSize: 34, letterSpacing: 12, color: C.white, textTransform: "uppercase" }}>Smart Aquaculture, Sustainable Future</div>
        <div style={{ marginTop: 44, opacity: pw, display: "flex", alignItems: "center", gap: 22 }}>
          <span style={{ fontFamily: FONT_BODY, fontWeight: 500, fontSize: 20, letterSpacing: 6, color: "rgba(229,245,255,0.6)", textTransform: "uppercase" }}>Powered by</span>
          <Img src={staticFile("logo_pacton_a.png")} style={{ height: 64 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Big on-screen stamps during the lines: the mortality figure and the patent count, inside the picture area. */
export const Stamps: React.FC = () => {
  const t = useT();
  const l3 = LINES.find((l) => l.key === "l3")!; const l5 = LINES.find((l) => l.key === "l5")!;
  const box = (a: number, b: number, children: React.ReactNode) => {
    if (t < a || t > b) return null;
    const o = fadeWin(t, a, b, 0.2, 0.2); const p = tween(t, [a, a + 0.4], [0, 1], EASE_BACK);
    return (
      <div style={{ position: "absolute", left: 110, top: BAR + 70, opacity: o, transform: `scale(${0.85 + 0.15 * p})`, transformOrigin: "0% 0%", textAlign: "left" }}>{children}</div>
    );
  };
  const one = tween(t, [l3.t0 + 2.85, l3.t0 + 3.2], [0, 1], EASE_BACK);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {box(l3.t0 + 1.35, l3.t1, (
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, lineHeight: 0.9 }}>
          <div style={{ fontFamily: FONT_BODY, fontWeight: 700, fontSize: 22, letterSpacing: 6, color: C.cyan, marginBottom: 10 }}>MORTALITY · KADAR KEMATIAN</div>
          <span style={{ fontSize: 110, color: "rgba(255,255,255,0.85)", textDecoration: one > 0.5 ? "line-through" : "none", textDecorationColor: C.red, textDecorationThickness: 8 }}>17%</span>
          <span style={{ fontSize: 80, color: C.white, margin: "0 18px", opacity: one }}>→</span>
          <span style={{ fontSize: 170, display: "inline-block", opacity: one, transform: `scale(${0.6 + 0.4 * one})`, ...gradText }}>1%</span>
        </div>
      ))}
      {box(l5.t0 + 0.35, l5.t1, (
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 130, lineHeight: 0.9, letterSpacing: -3, ...gradText }}>2 PATENTS</div>
      ))}
    </AbsoluteFill>
  );
};
