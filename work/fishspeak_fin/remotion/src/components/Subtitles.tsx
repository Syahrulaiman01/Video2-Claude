import React from "react";
import { AbsoluteFill } from "remotion";
import { CAPTIONS } from "../captions";
import { C, FONT_BODY, FONT_DISPLAY, tween } from "../theme";

import { useTime } from "./Scene";

/**
 * Bilingual subtitles (Malay VO, English closing line). Top line (larger): English translation, each word lit in sync with the Malay word it
 * translates. Bottom line (smaller, softer): original BM script wording on the VO word timings. Spoken word highlighted on both.
 */
export const Subtitles: React.FC<{ y?: number }> = ({ y = 1440 }) => {
  const { t } = useTime();
  const cap = CAPTIONS.find((c) => t >= c.start && t < c.end);
  if (!cap) return null;
  const p = tween(t, [cap.start, cap.start + 0.14], [0, 1]);
  const o = Math.min(p, 1 - tween(t, [cap.end - 0.08, cap.end], [0, 1]));
  const line = (ws: { t: number; w: string }[], on: string) =>
    ws.map((w, i) => {
      const next = ws[i + 1]?.t ?? cap.end;
      const lit = t >= w.t && t < next;
      return (
        <span key={i} style={{ color: lit ? on : undefined }}>
          {w.w}
          {i < ws.length - 1 ? " " : ""}
        </span>
      );
    });
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: y, left: 70, right: 130, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            maxWidth: 860,
            padding: "12px 30px 14px",
            borderRadius: 30,
            background: "rgba(7,28,53,0.82)",
            border: "1.5px solid rgba(0,212,239,0.35)", backdropFilter: "blur(12px)",
            boxShadow: "0 12px 30px rgba(7,28,53,0.3)",
            opacity: o,
            transform: `translateY(${(1 - p) * 12}px) scale(${0.94 + p * 0.06})`,
            textAlign: "center",
          }}
        >
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 46, lineHeight: 1.12, color: C.white }}>{line(cap.enw, C.cyan)}</div>
          <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 36, lineHeight: 1.2, color: "rgba(229,245,255,0.78)" }}>{line(cap.words, C.cyan)}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
