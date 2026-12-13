import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { C, FONT_BODY, FONT_DISPLAY, springAt, tween } from "../theme";
import { useTime } from "./Scene";

export type Box = { x: number; y: number; w: number; h: number };

/** Glassmorphism panel with spring reveal and a one-off light sweep. */
export const GlassCard: React.FC<{
  box: Box;
  start: number;
  variant?: "dark" | "light";
  radius?: number;
  from?: "up" | "left" | "right" | "scale";
  glow?: number; // 0..1 extra cyan glow
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ box, start, variant = "dark", radius = 36, from = "up", glow = 0, children, style }) => {
  const { frame, t } = useTime();
  const p = springAt(frame, start, { damping: 15, stiffness: 120, mass: 0.9 });
  if (t < start - 0.01) return null;
  const off = interpolate(p, [0, 1], [1, 0]);
  const tr =
    from === "up" ? `translateY(${off * 90}px)` : from === "left" ? `translateX(${-off * 140}px)` : from === "right" ? `translateX(${off * 140}px)` : "";
  const sweep = tween(t, [start + 0.25, start + 1.1], [-0.4, 1.4]);
  const dark = variant === "dark";
  return (
    <div
      style={{
        position: "absolute",
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        borderRadius: radius,
        transform: `${tr} scale(${interpolate(p, [0, 1], [0.86, 1])})`,
        opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
        background: dark
          ? "linear-gradient(150deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04) 55%, rgba(0,212,239,0.08))"
          : "linear-gradient(150deg, rgba(255,255,255,0.95), rgba(229,245,255,0.85))",
        border: `1.5px solid ${dark ? "rgba(160,230,255,0.35)" : "rgba(0,123,255,0.18)"}`,
        boxShadow: dark
          ? `0 30px 60px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.25), 0 0 ${30 + glow * 60}px rgba(0,212,239,${0.12 + glow * 0.45})`
          : `0 24px 60px rgba(7,28,53,0.14), 0 0 ${glow * 60}px rgba(0,123,255,${glow * 0.35})`,
        backdropFilter: "blur(18px)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(115deg, transparent ${sweep * 100 - 18}%, rgba(255,255,255,${dark ? 0.22 : 0.6}) ${sweep * 100}%, transparent ${sweep * 100 + 18}%)`,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/** Product card: original cut-out product photo, label chip and an overlay slot for motion graphics. */
export const ProductCard: React.FC<{
  box: Box;
  start: number;
  img: string;
  title: string;
  subtitle?: string;
  imgBox?: Box; // inside-card placement of the photo
  overlay?: React.ReactNode;
  glow?: number;
  from?: "up" | "left" | "right" | "scale";
  imgZoom?: number;
  /** drawn inside the photo's own box (moves with it), e.g. region highlights */
  imgOverlay?: React.ReactNode;
}> = ({ box, start, img, title, subtitle, imgBox, overlay, glow = 0, from, imgZoom = 1, imgOverlay }) => {
  const { t } = useTime();
  const ib = imgBox ?? { x: 24, y: 70, w: box.w - 48, h: box.h - 94 };
  const float = Math.sin((t - start) * 1.6) * 5;
  const settle = tween(t, [start, start + 2.4], [1.08, 1]);
  return (
    <GlassCard box={box} start={start} glow={glow} from={from}>
      <div
        style={{
          position: "absolute",
          left: ib.x,
          top: ib.y,
          width: ib.w,
          height: ib.h,
          transform: `translateY(${float}px) scale(${settle * imgZoom})`,
          filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.35))",
        }}
      >
        <Img src={staticFile(img)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
        {imgOverlay}
      </div>
      {overlay}
      <div style={{ position: "absolute", left: 22, top: 20, display: "flex", flexDirection: "column", gap: 2 }}>
        <div
          style={{
            alignSelf: "flex-start",
            fontFamily: FONT_DISPLAY,
            fontWeight: 800,
            fontSize: 27,
            color: C.white,
            padding: "7px 16px",
            borderRadius: 999,
            background: "linear-gradient(90deg, rgba(0,123,255,0.9), rgba(0,212,239,0.75))",
            boxShadow: "0 6px 18px rgba(0,123,255,0.35)",
            letterSpacing: -0.3,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div style={{ fontFamily: FONT_BODY, fontWeight: 600, fontSize: 20, color: "rgba(229,245,255,0.85)", paddingLeft: 6, marginTop: 6 }}>
            {subtitle}
          </div>
        )}
      </div>
    </GlassCard>
  );
};
