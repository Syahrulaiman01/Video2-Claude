import React from "react";
import { interpolate } from "remotion";
import { C, EASE_OUT, F, FONT_DISPLAY, springAt, tween } from "../theme";
import { useTime } from "./Scene";

type Props = {
  text: string;
  start: number; // absolute seconds
  stagger?: number; // seconds between words
  size?: number;
  color?: string;
  /** words (upper-case match) painted with the accent gradient */
  accent?: string[];
  accentFill?: string;
  weight?: number;
  align?: "left" | "center" | "right";
  lineHeight?: number;
  letterSpacing?: number;
  style?: React.CSSProperties;
  /** absolute second at which the text leaves (mask out upwards) */
  exit?: number;
  mode?: "mask" | "slam" | "blur";
  maxWidth?: number;
};

/** Word-by-word kinetic headline: masked rise, slam (scale+blur) or soft blur-in. */
export const KineticText: React.FC<Props> = ({
  text,
  start,
  stagger = 0.08,
  size = 96,
  color = C.white,
  accent = [],
  accentFill = `linear-gradient(100deg, ${C.cyan}, ${C.blue})`,
  weight = 900,
  align = "center",
  lineHeight = 1.02,
  letterSpacing = -2,
  style,
  exit,
  mode = "mask",
  maxWidth,
}) => {
  const { frame, t } = useTime();
  const lines = text.split("\n");
  let idx = 0;
  const exitP = exit !== undefined ? tween(t, [exit, exit + 0.35], [0, 1]) : 0;
  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: weight,
        fontSize: size,
        lineHeight,
        letterSpacing,
        color,
        textAlign: align,
        maxWidth,
        ...style,
      }}
    >
      {lines.map((line, li) => (
        <div
          key={li}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: align === "center" ? "center" : align === "left" ? "flex-start" : "flex-end",
            columnGap: size * 0.26,
          }}
        >
          {line.split(" ").map((w, wi) => {
            const i = idx++;
            const s0 = start + i * stagger;
            const p = springAt(frame, s0, { damping: 16, stiffness: 170, mass: 0.7 });
            const norm = (x: string) => x.replace(/[^\p{L}\d-]/gu, "").toUpperCase();
            const isAccent = accent.some((a) => norm(a) === norm(w));
            const paint: React.CSSProperties = isAccent
              ? { backgroundImage: accentFill, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }
              : {};
            let inner: React.CSSProperties = {};
            if (mode === "mask") {
              inner = { transform: `translateY(${interpolate(p, [0, 1], [105, 0])}%)` };
            } else if (mode === "slam") {
              const sc = interpolate(p, [0, 1], [1.9, 1]);
              inner = {
                transform: `scale(${sc})`,
                opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: "clamp" }),
                filter: `blur(${interpolate(p, [0, 0.6], [14, 0], { extrapolateRight: "clamp" })}px)`,
              };
            } else {
              const q = tween(t, [s0, s0 + 0.6], [0, 1], EASE_OUT);
              inner = { opacity: q, filter: `blur(${(1 - q) * 16}px)`, transform: `translateY(${(1 - q) * 24}px)` };
            }
            const out = exitP
              ? { transform: `translateY(${-exitP * 110}%)`, opacity: 1 - exitP }
              : {};
            return (
              <span
                key={wi}
                style={{
                  display: "inline-block",
                  overflow: mode === "mask" ? "hidden" : "visible",
                  paddingBottom: size * 0.08,
                  marginBottom: -size * 0.08,
                  verticalAlign: "top",
                }}
              >
                <span style={{ display: "inline-block", ...out }}>
                  <span style={{ display: "inline-block", ...inner, ...paint, paddingRight: isAccent ? 4 : 0 }}>
                    {w}
                  </span>
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Small spaced-out label above headlines. */
export const Kicker: React.FC<{
  text: string;
  start: number;
  color?: string;
  size?: number;
  align?: "left" | "center";
  style?: React.CSSProperties;
  exit?: number;
}> = ({ text, start, color = C.cyan, size = 30, align = "center", style, exit }) => {
  const { t } = useTime();
  const p = tween(t, [start, start + 0.5], [0, 1]);
  const o = exit !== undefined ? 1 - tween(t, [exit, exit + 0.3], [0, 1]) : 1;
  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        fontWeight: 700,
        fontSize: size,
        letterSpacing: size * 0.28,
        color,
        textAlign: align,
        opacity: p * o,
        transform: `translateY(${(1 - p) * 14}px)`,
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export const frameOf = F;
