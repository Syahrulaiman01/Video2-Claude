import React from "react";
import { C } from "../theme";

/** Analog clock; `hours` is a decimal clock time (e.g. 6.5 = 6:30). */
export const AnalogClock: React.FC<{ hours: number; size?: number; face?: string; ink?: string; accent?: string }> = ({
  hours,
  size = 140,
  face = "rgba(255,255,255,0.16)",
  ink = C.white,
  accent = C.cyan,
}) => {
  const hA = ((hours % 12) / 12) * 360;
  const mA = ((hours % 1) * 360) % 360;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="46" fill={face} stroke={ink} strokeWidth="3" />
      {new Array(12).fill(0).map((_, i) => (
        <line
          key={i}
          x1="50"
          y1="9"
          x2="50"
          y2={i % 3 === 0 ? 17 : 13}
          stroke={ink}
          strokeWidth={i % 3 === 0 ? 3 : 1.6}
          strokeLinecap="round"
          transform={`rotate(${i * 30} 50 50)`}
          opacity={0.85}
        />
      ))}
      <line x1="50" y1="50" x2="50" y2="28" stroke={ink} strokeWidth="5" strokeLinecap="round" transform={`rotate(${hA} 50 50)`} />
      <line x1="50" y1="50" x2="50" y2="17" stroke={accent} strokeWidth="3" strokeLinecap="round" transform={`rotate(${mA} 50 50)`} />
      <circle cx="50" cy="50" r="4.5" fill={accent} />
    </svg>
  );
};
