import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CAPTIONS } from "../captions";
import { C, FONT_BODY, FONT_DISPLAY, FPS, tween } from "../theme";

/** Bilingual subtitles: English on top (larger), Bahasa Melayu below (smaller, softer); the word being spoken lights up on both. */
export const Subtitles: React.FC<{ bottom?: number }> = ({ bottom = 92 }) => {
  const t = useCurrentFrame() / FPS;
  const i = CAPTIONS.findIndex((c) => t >= c.start && t < c.end);
  if (i < 0) return null;
  const cap = CAPTIONS[i];
  // fade only at the edges of a run of subtitles; consecutive lines switch instantly (no flicker)
  const joinedIn = i > 0 && cap.start - CAPTIONS[i - 1].end < 0.06;
  const joinedOut = i + 1 < CAPTIONS.length && CAPTIONS[i + 1].start - cap.end < 0.06;
  const o = Math.min(joinedIn ? 1 : tween(t, [cap.start, cap.start + 0.12], [0, 1]), joinedOut ? 1 : 1 - tween(t, [cap.end - 0.1, cap.end], [0, 1]));
  const line = (ws: { t: number; w: string }[]) =>
    ws.map((w, i) => {
      const next = ws[i + 1]?.t ?? cap.end;
      const on = t >= w.t && t < next;
      return (
        <span key={i} style={{ color: on ? C.cyan : undefined }}>
          {w.w}
          {i < ws.length - 1 ? " " : ""}
        </span>
      );
    });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", bottom, left: 160, right: 160, display: "flex", justifyContent: "center" }}>
        <div style={{ opacity: o, padding: "10px 28px 11px", borderRadius: 14, background: "rgba(4,16,30,0.62)", backdropFilter: "blur(8px)", textAlign: "center", maxWidth: 1500 }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: C.white, letterSpacing: -0.2 }}>{line(cap.en)}</div>
          <div style={{ marginTop: 3, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 29, lineHeight: 1.2, color: "rgba(214,232,244,0.82)" }}>{line(cap.bm)}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
