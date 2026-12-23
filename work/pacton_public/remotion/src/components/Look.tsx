import React from "react";
import { AbsoluteFill } from "remotion";
import { BAR } from "../theme";

/** Cinematic finish: teal shadows / warm highlights wash, soft vignette and a 2:1 letterbox. */
export const Look: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,70,90,0.16) 0%, rgba(0,0,0,0) 45%, rgba(255,150,70,0.07) 100%)", mixBlendMode: "soft-light" }} />
    <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,8,16,0.42) 100%)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: BAR, background: "#000" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: BAR, background: "#000" }} />
  </AbsoluteFill>
);
