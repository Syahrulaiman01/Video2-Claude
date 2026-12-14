import React from "react";
import { C } from "../theme";

/** Line-art shrimp, 200×120 box. */
export const Shrimp: React.FC<{ size?: number; color?: string; accent?: string }> = ({ size = 200, color = C.white, accent = C.cyan }) => (
  <svg width={size} height={size * 0.6} viewBox="0 0 200 120" style={{ overflow: "visible" }} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M40 40 C 70 10, 140 10, 165 45 C 180 68, 168 95, 140 98 L 120 98" />
    <path d="M60 30 C 64 46, 64 58, 60 70 M85 22 C 90 40, 90 60, 86 78 M110 22 C 116 42, 116 64, 110 86 M135 30 C 142 50, 142 72, 134 94" stroke={accent} strokeWidth={4} />
    <path d="M120 98 L 100 112 M120 98 L 104 88 L 92 100" />
    <path d="M40 40 C 28 44, 20 52, 22 62 C 30 58, 40 56, 48 58" />
    <circle cx={36} cy={46} r={3.5} fill={color} />
    <path d="M30 42 C 10 30, 0 20, -10 4 M34 40 C 24 22, 22 10, 26 -6" strokeWidth={3} />
    <path d="M60 70 L 56 92 M80 76 L 78 98 M100 82 L 100 104" strokeWidth={3} />
  </svg>
);

/** Rice bowl (food supply). */
export const Bowl: React.FC<{ size?: number; color?: string; accent?: string }> = ({ size = 120, color = C.white, accent = C.cyan }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 24 H42 C42 34 34 41 24 41 C14 41 6 34 6 24 Z" />
    <path d="M12 24 C12 17 18 14 24 14 C30 14 36 17 36 24" stroke={accent} />
    <path d="M18 9 L22 5 M26 9 L30 5" stroke={accent} />
    <path d="M17 44 H31" />
  </svg>
);

/** Coins stack (income). */
export const Coins: React.FC<{ size?: number; color?: string; accent?: string }> = ({ size = 120, color = C.white, accent = C.cyan }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx={20} cy={12} rx={12} ry={5} stroke={accent} />
    <path d="M8 12 V20 C8 23 13 25 20 25 C27 25 32 23 32 20 V12" stroke={accent} />
    <path d="M8 20 V28 C8 31 13 33 20 33" />
    <path d="M8 28 V36 C8 39 13 41 20 41" />
    <circle cx={33} cy={33} r={10} />
    <path d="M33 28 V38 M30 30.5 H35 C36.5 30.5 36.5 33 35 33 H31 C29.5 33 29.5 35.5 31 35.5 H36" strokeWidth={2.4} />
  </svg>
);
