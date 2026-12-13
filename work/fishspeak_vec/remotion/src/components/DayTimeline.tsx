import React from "react";
import { C, FONT_DISPLAY } from "../theme";

/** Morning → afternoon → night progress rail. `progress` runs 0..1 across the three stops. */
export const DayTimeline: React.FC<{ progress: number; x: number; y: number; width: number; labels: string[]; active: number; opacity?: number }> = ({
  progress,
  x,
  y,
  width,
  labels,
  active,
  opacity = 1,
}) => {
  const n = labels.length;
  return (
    <div style={{ position: "absolute", left: x, top: y, width, height: 80, opacity }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 14, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.25)" }} />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 14,
          height: 6,
          width: width * Math.max(0, Math.min(1, progress)),
          borderRadius: 3,
          background: `linear-gradient(90deg, ${C.cyan}, ${C.white})`,
          boxShadow: `0 0 14px ${C.cyan}`,
        }}
      />
      {labels.map((l, i) => {
        const px = (i / (n - 1)) * width;
        const on = i <= active;
        const cur = i === active;
        return (
          <div key={l} style={{ position: "absolute", left: px, top: 0, transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div
              style={{
                width: cur ? 34 : 24,
                height: cur ? 34 : 24,
                marginTop: cur ? -3 : 2,
                borderRadius: 99,
                background: on ? C.cyan : "rgba(255,255,255,0.35)",
                border: `4px solid ${C.white}`,
                boxShadow: cur ? `0 0 22px ${C.cyan}` : "none",
              }}
            />
            <div
              style={{
                marginTop: 10,
                fontFamily: FONT_DISPLAY,
                fontWeight: 800,
                fontSize: 24,
                letterSpacing: 3,
                color: C.white,
                opacity: on ? 1 : 0.55,
                whiteSpace: "nowrap",
                textShadow: "0 2px 10px rgba(7,28,53,0.5)",
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};
