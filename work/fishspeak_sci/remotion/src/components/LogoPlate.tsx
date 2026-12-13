import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { tween } from "../theme";
import { useTime } from "./Scene";

const AR = 1262 / 1316; // logo.png height / width

/**
 * The original FishSpeak logo on a white brand plate (the artwork is made for a light background).
 * The logo file itself is never recoloured, cropped or reshaped. `p` = reveal progress (spring).
 */
export const LogoPlate: React.FC<{ width: number; p: number; shineAt?: number; glow?: number }> = ({ width, p, shineAt, glow = 1 }) => {
  const { t } = useTime();
  const shine = shineAt !== undefined ? tween(t, [shineAt, shineAt + 0.8], [-0.3, 1.3]) : -1;
  const pad = width * 0.07;
  return (
    <div
      style={{
        position: "relative",
        width: width + pad * 2,
        height: width * AR + pad * 2,
        padding: pad,
        boxSizing: "border-box",
        borderRadius: width * 0.1,
        background: "linear-gradient(155deg, #FFFFFF 0%, #F4FAFF 60%, #E5F5FF 100%)",
        boxShadow: `0 40px 90px rgba(0,0,0,0.45), 0 0 ${80 * glow}px rgba(0,212,239,${0.45 * glow})`,
        transform: `scale(${interpolate(p, [0, 1], [0.75, 1])})`,
        opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: "clamp" }),
        filter: `blur(${interpolate(p, [0, 0.5], [14, 0], { extrapolateRight: "clamp" })}px)`,
        overflow: "hidden",
      }}
    >
      <Img src={staticFile("logo.png")} style={{ width: "100%", display: "block" }} />
      {shine > -0.3 && shine < 1.3 && (
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(110deg, transparent ${shine * 100 - 10}%, rgba(255,255,255,0.65) ${shine * 100}%, transparent ${shine * 100 + 10}%)` }} />
      )}
    </div>
  );
};
