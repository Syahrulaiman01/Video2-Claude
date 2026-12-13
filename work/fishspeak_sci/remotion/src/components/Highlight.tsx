import React from "react";
import { C, tween } from "../theme";
import { useTime } from "./Scene";

/** Fractional rectangle over an image: x,y,w,h in 0..1 of the image box. */
export type FracRect = { x: number; y: number; w: number; h: number };

/**
 * Highlights a region of an original screenshot with a glowing frame and corner brackets.
 * Only draws on top: the screenshot itself is never altered and no readings are added.
 */
export const RegionHighlight: React.FC<{ rect: FracRect; start: number; end?: number; color?: string; radius?: number }> = ({
  rect,
  start,
  end,
  color = C.cyan,
  radius = 10,
}) => {
  const { t } = useTime();
  const p = tween(t, [start, start + 0.45], [0, 1]);
  const o = end !== undefined ? 1 - tween(t, [end, end + 0.3], [0, 1]) : 1;
  if (p <= 0 || o <= 0) return null;
  const pulse = 0.65 + 0.35 * Math.sin((t - start) * 6);
  const grow = 1.25 - 0.25 * p;
  const L = 18;
  const corner = (pos: React.CSSProperties, b: React.CSSProperties) => (
    <div style={{ position: "absolute", width: L, height: L, ...pos, ...b, borderColor: C.white }} />
  );
  return (
    <div
      style={{
        position: "absolute",
        left: `${rect.x * 100}%`,
        top: `${rect.y * 100}%`,
        width: `${rect.w * 100}%`,
        height: `${rect.h * 100}%`,
        transform: `scale(${grow})`,
        opacity: p * o,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -4,
          borderRadius: radius,
          border: `3px solid ${color}`,
          boxShadow: `0 0 ${18 * pulse}px ${color}, inset 0 0 ${12 * pulse}px rgba(0,212,239,0.35)`,
        }}
      />
      {corner({ left: -12, top: -12 }, { borderLeft: "4px solid", borderTop: "4px solid" })}
      {corner({ right: -12, top: -12 }, { borderRight: "4px solid", borderTop: "4px solid" })}
      {corner({ left: -12, bottom: -12 }, { borderLeft: "4px solid", borderBottom: "4px solid" })}
      {corner({ right: -12, bottom: -12 }, { borderRight: "4px solid", borderBottom: "4px solid" })}
    </div>
  );
};
