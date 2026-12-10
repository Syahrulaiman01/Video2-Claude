import React from "react";
import { C } from "../theme";

export type IconName =
  | "feed" | "fish" | "growth" | "sell" | "drop" | "thermo" | "oxygen" | "ph" | "notebook" | "sheet"
  | "calc" | "clipboard" | "sensor" | "phone" | "house" | "camera" | "chart" | "check" | "chat"
  | "waves" | "schedule" | "pulse" | "question" | "card" | "cart" | "map" | "home" | "video" | "cloud" | "coffee";

/** Line icons on a 48×48 grid, stroked in brand colours. */
export const Icon: React.FC<{ name: IconName; size?: number; color?: string; accent?: string; stroke?: number; style?: React.CSSProperties }> = ({
  name,
  size = 64,
  color = C.white,
  accent = C.cyan,
  stroke = 3,
  style,
}) => {
  const s = { fill: "none", stroke: color, strokeWidth: stroke, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const a = { ...s, stroke: accent };
  const dot = (cx: number, cy: number, r = 2.4, f = accent) => <circle cx={cx} cy={cy} r={r} fill={f} />;
  const fish = (
    <>
      <path {...s} d="M6 24c6-8 16-10 26-4l6-6v20l-6-6C22 34 12 32 6 24z" />
      {dot(14, 22, 2, color)}
      <path {...a} d="M22 19c2 3 2 7 0 10" />
    </>
  );
  const body: Record<IconName, React.ReactNode> = {
    feed: (
      <>
        <path {...s} d="M8 20h24l-3 16a4 4 0 0 1-4 3H15a4 4 0 0 1-4-3z" />
        <path {...s} d="M32 22l8-6" />
        {dot(16, 14)}{dot(22, 10)}{dot(26, 15)}{dot(19, 6, 2)}
      </>
    ),
    fish,
    growth: (
      <>
        <g transform="translate(0 6) scale(.8)">{fish}</g>
        <path {...a} d="M38 30V8M31 15l7-7 7 7" />
      </>
    ),
    sell: (
      <>
        <path {...s} d="M24 6h16v16L22 40 8 26z" />
        <circle {...a} cx="33" cy="13" r="3" />
        <path {...a} d="M17 26l8-8M20 30l6-6" />
      </>
    ),
    drop: (
      <>
        <path {...s} d="M24 6s13 14 13 23a13 13 0 0 1-26 0C11 20 24 6 24 6z" />
        <path {...a} d="M18 30a6 6 0 0 0 6 6" />
      </>
    ),
    thermo: (
      <>
        <path {...s} d="M20 28V10a4 4 0 0 1 8 0v18a8 8 0 1 1-8 0z" />
        <circle cx="24" cy="34" r="4" fill={accent} />
        <path {...a} d="M24 30V16" />
      </>
    ),
    oxygen: (
      <>
        <circle {...s} cx="18" cy="28" r="10" />
        <circle {...a} cx="34" cy="16" r="6" />
        <circle {...s} cx="36" cy="34" r="3" />
      </>
    ),
    ph: (
      <>
        <path {...s} d="M24 6s13 14 13 23a13 13 0 0 1-26 0C11 20 24 6 24 6z" />
        <text x="24" y="34" textAnchor="middle" fontSize="12" fontWeight="800" fill={accent} fontFamily="Inter">pH</text>
      </>
    ),
    notebook: (
      <>
        <rect {...s} x="10" y="6" width="28" height="36" rx="3" />
        <path {...s} d="M6 12h6M6 20h6M6 28h6M6 36h6" />
        <path {...a} d="M18 16h14M18 23h14M18 30h9" />
      </>
    ),
    sheet: (
      <>
        <rect {...s} x="6" y="8" width="36" height="32" rx="3" />
        <path {...s} d="M6 18h36M6 28h36M18 8v32M30 8v32" />
        <rect x="19" y="19" width="10" height="8" fill={accent} opacity=".8" />
      </>
    ),
    calc: (
      <>
        <rect {...s} x="10" y="5" width="28" height="38" rx="4" />
        <rect {...a} x="15" y="10" width="18" height="8" rx="1.5" />
        {dot(17, 25, 2, color)}{dot(24, 25, 2, color)}{dot(31, 25, 2, color)}
        {dot(17, 32, 2, color)}{dot(24, 32, 2, color)}{dot(31, 32, 2)}
        {dot(17, 38, 2, color)}{dot(24, 38, 2, color)}{dot(31, 38, 2)}
      </>
    ),
    clipboard: (
      <>
        <rect {...s} x="9" y="8" width="30" height="35" rx="3" />
        <rect {...a} x="17" y="4" width="14" height="8" rx="2" />
        <path {...s} d="M15 22l3 3 5-6M27 22h6M15 33l3 3 5-6M27 33h6" />
      </>
    ),
    sensor: (
      <>
        <rect {...s} x="17" y="16" width="14" height="26" rx="3" />
        <path {...s} d="M24 42v4" />
        <path {...a} d="M12 12a17 17 0 0 1 24 0M16 7a11 11 0 0 1 16 0" transform="translate(0 2)" />
        {dot(24, 26)}
      </>
    ),
    phone: (
      <>
        <rect {...s} x="13" y="4" width="22" height="40" rx="4" />
        <path {...s} d="M21 39h6" />
        <path {...a} d="M18 14h12M18 20h8M18 26h12" />
      </>
    ),
    house: (
      <>
        <path {...s} d="M6 22L24 8l18 14" />
        <path {...s} d="M11 19v22h26V19" />
        <rect x="20" y="28" width="8" height="13" fill={accent} />
      </>
    ),
    camera: (
      <>
        <path {...s} d="M6 12h30v8H6z" />
        <path {...s} d="M14 20v6a7 7 0 0 0 14 0v-6" />
        <circle cx="21" cy="26" r="3" fill={accent} />
        <path {...a} d="M38 30c3 2 3 6 0 8M42 27c5 4 5 10 0 14" />
      </>
    ),
    chart: (
      <>
        <path {...s} d="M6 42h36M6 6v36" />
        <rect x="12" y="26" width="6" height="12" rx="1.5" fill={color} />
        <rect x="22" y="18" width="6" height="20" rx="1.5" fill={accent} />
        <rect x="32" y="10" width="6" height="28" rx="1.5" fill={color} />
      </>
    ),
    check: (
      <>
        <circle {...s} cx="24" cy="24" r="18" />
        <path {...a} d="M15 24l6 6 12-13" strokeWidth={stroke * 1.4} />
      </>
    ),
    chat: (
      <>
        <path {...s} d="M8 10h32v22H22l-9 8v-8H8z" />
        <path {...a} d="M15 18h18M15 25h11" />
      </>
    ),
    waves: (
      <>
        <path {...s} d="M4 18c5-5 10-5 15 0s10 5 15 0 10-5 10 0" />
        <path {...a} d="M4 28c5-5 10-5 15 0s10 5 15 0 10-5 10 0" />
        <path {...s} d="M4 38c5-5 10-5 15 0s10 5 15 0 10-5 10 0" />
      </>
    ),
    schedule: (
      <>
        <rect {...s} x="6" y="9" width="36" height="32" rx="4" />
        <path {...s} d="M6 18h36M15 5v8M33 5v8" />
        {dot(15, 26)}{dot(24, 26, 2.4, color)}{dot(33, 26)}{dot(15, 34, 2.4, color)}{dot(24, 34)}
      </>
    ),
    pulse: (
      <>
        <path {...s} d="M4 26h9l4-10 6 20 6-16 4 6h11" />
        {dot(38, 26)}
      </>
    ),
    card: (
      <>
        <rect {...s} x="5" y="11" width="38" height="26" rx="4" />
        <path {...s} d="M5 19h38" />
        <path {...a} d="M11 30h10" />
      </>
    ),
    cart: (
      <>
        <path {...s} d="M4 8h6l5 22h22l4-15H12" />
        <circle cx="18" cy="38" r="3" fill={accent} />
        <circle cx="33" cy="38" r="3" fill={accent} />
      </>
    ),
    map: (
      <>
        <path {...s} d="M24 44s13-13 13-24a13 13 0 0 0-26 0c0 11 13 24 13 24z" />
        <circle {...a} cx="24" cy="20" r="5" />
      </>
    ),
    home: (
      <>
        <path {...s} d="M6 22L24 8l18 14v20H6z" />
        <path {...a} d="M17 31a10 10 0 0 1 14 0M20 35a5 5 0 0 1 8 0" />
      </>
    ),
    video: (
      <>
        <rect {...s} x="5" y="10" width="38" height="28" rx="5" />
        <path d="M20 17v14l11-7z" fill={accent} />
      </>
    ),
    cloud: (
      <>
        <path {...s} d="M14 36h22a8 8 0 0 0 0-16 12 12 0 0 0-23-2 9 9 0 0 0 1 18z" />
        <path {...a} d="M17 41l-2 4M25 41l-2 4M33 41l-2 4" />
      </>
    ),
    coffee: (
      <>
        <path {...s} d="M8 18h26v12a10 10 0 0 1-10 10h-6A10 10 0 0 1 8 30z" />
        <path {...s} d="M34 22h3a5 5 0 0 1 0 10h-3" />
        <path {...a} d="M16 6c-2 3 2 5 0 8M24 6c-2 3 2 5 0 8" />
      </>
    ),
    question: (
      <>
        <path {...s} d="M16 16a8 8 0 1 1 11 7c-2 1-3 3-3 5v2" />
        {dot(24, 38, 2.6, color)}
      </>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" style={style}>
      {body[name]}
    </svg>
  );
};
