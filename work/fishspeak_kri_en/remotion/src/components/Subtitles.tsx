import React from "react";
import { AbsoluteFill } from "remotion";
import { CAPTIONS } from "../captions";
import { C, FONT_BODY, FONT_DISPLAY, tween } from "../theme";
import { useTime } from "./Scene";

// Important words stay cyan once spoken; every other word is cyan only while it is being spoken.
const KEY = new Set(["13", "record", "634,000", "500,000", "21.2", "percent", "sustainable", "consistently", "FishSpeak.", "digital"]);

/** Bilingual subtitle band (EN + BM): short phrases on a navy glass pill; the word being spoken lights up cyan. */
export const Subtitles: React.FC<{ y?: number }> = ({ y = 908 }) => {
  const { t } = useTime();
  const cap = CAPTIONS.find((c) => t >= c.start && t < c.end);
  if (!cap) return null;
  const p = tween(t, [cap.start, cap.start + 0.14], [0, 1]);
  const o = Math.min(p, 1 - tween(t, [cap.end - 0.08, cap.end], [0, 1]));
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: y, left: 200, right: 200, display: "flex", justifyContent: "center" }}>
        <div
          style={{
            maxWidth: 1400,
            padding: "10px 30px 12px",
            borderRadius: 26,
            background: "rgba(7,28,53,0.78)",
            border: "1.5px solid rgba(0,212,239,0.35)",
            boxShadow: "0 12px 30px rgba(7,28,53,0.3)",
            backdropFilter: "blur(12px)",
            opacity: o,
            transform: `translateY(${(1 - p) * 12}px) scale(${0.94 + p * 0.06})`,
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 42,
            lineHeight: 1.15,
            letterSpacing: -0.5,
            textAlign: "center",
            color: C.white,
          }}
        >
          {cap.words.map((w, i) => {
            const next = cap.words[i + 1]?.t ?? cap.end;
            const on = (t >= w.t && t < next) || (KEY.has(w.w) && t >= w.t);
            return (
              <span key={i} style={{ color: on ? C.cyan : C.white, transition: "none" }}>
                {w.w}
                {i < cap.words.length - 1 ? " " : ""}
              </span>
            );
          })}
          {/* Malay translation line */}
          <div style={{ marginTop: 4, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 31, lineHeight: 1.2, letterSpacing: 0, color: "rgba(229,245,255,0.82)" }}>
            {cap.bmw.map((w, i) => {
              const next = cap.bmw[i + 1]?.t ?? cap.end;
              const on = t >= w.t && t < next;
              return (
                <span key={i} style={{ color: on ? C.cyan : undefined }}>
                  {w.w}
                  {i < cap.bmw.length - 1 ? " " : ""}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
