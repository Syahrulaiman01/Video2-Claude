import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CAPTIONS } from "../captions";
import { C, FONT_BODY, FONT_DISPLAY, FPS, tween, EASE_BACK } from "../theme";

/** Bilingual subtitles: English on top (larger), Bahasa Melayu below (smaller, softer); the spoken word lights up on both lines. */
export const Subtitles: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const i = CAPTIONS.findIndex((c) => t >= c.start && t < c.end);
  if (i < 0) return null;
  const cap = CAPTIONS[i];
  const joinedIn = i > 0 && cap.start - CAPTIONS[i - 1].end < 0.06;
  const joinedOut = i + 1 < CAPTIONS.length && CAPTIONS[i + 1].start - cap.end < 0.06;
  const o = Math.min(joinedIn ? 1 : tween(t, [cap.start, cap.start + 0.12], [0, 1]), joinedOut ? 1 : 1 - tween(t, [cap.end - 0.1, cap.end], [0, 1]));
  const pop = tween(t, [cap.start, cap.start + 0.22], [0.92, 1], EASE_BACK);
  const line = (ws: { t: number; w: string }[], big: boolean) =>
    ws.map((w, k) => {
      const next = ws[k + 1]?.t ?? cap.end;
      const on = t >= w.t && t < next;
      return (
        <span key={k} style={{ color: on ? C.cyan : undefined, display: "inline-block", transform: on && big ? "scale(1.06)" : undefined, margin: "0 0.12em" }}>{w.w}</span>
      );
    });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", bottom: 96, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: o, transform: `scale(${pop})`, padding: "14px 26px 16px", borderRadius: 18, background: "rgba(4,16,30,0.72)", backdropFilter: "blur(10px)", textAlign: "center", maxWidth: 960 }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 52, lineHeight: 1.12, color: C.white, letterSpacing: -0.5 }}>{line(cap.en, true)}</div>
          <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 34, lineHeight: 1.2, color: "rgba(214,232,244,0.82)" }}>{line(cap.bm, false)}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
