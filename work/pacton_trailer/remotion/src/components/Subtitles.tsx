import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CAPTIONS } from "../captions";
import { BAR, C, FONT_BODY, FONT_DISPLAY, FPS, tween } from "../theme";

/** Bilingual subtitles in the lower letterbox bar: English on top (larger), Bahasa Melayu below (smaller, softer); spoken word lit on both. */
export const Subtitles: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const i = CAPTIONS.findIndex((c) => t >= c.start && t < c.end);
  if (i < 0) return null;
  const cap = CAPTIONS[i];
  const joinedIn = i > 0 && cap.start - CAPTIONS[i - 1].end < 0.06;
  const joinedOut = i + 1 < CAPTIONS.length && CAPTIONS[i + 1].start - cap.end < 0.06;
  const o = Math.min(joinedIn ? 1 : tween(t, [cap.start, cap.start + 0.12], [0, 1]), joinedOut ? 1 : 1 - tween(t, [cap.end - 0.1, cap.end], [0, 1]));
  const line = (ws: { t: number; w: string }[]) =>
    ws.map((w, k) => {
      const on = t >= w.t && t < (ws[k + 1]?.t ?? cap.end);
      return <span key={k} style={{ color: on ? C.cyan : undefined, margin: "0 0.12em" }}>{w.w}</span>;
    });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: BAR, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: o }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 700, fontSize: 40, lineHeight: 1.15, color: C.white, letterSpacing: 0.5 }}>{line(cap.en)}</div>
        <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontWeight: 500, fontSize: 28, lineHeight: 1.2, color: "rgba(214,232,244,0.78)" }}>{line(cap.bm)}</div>
      </div>
    </AbsoluteFill>
  );
};
