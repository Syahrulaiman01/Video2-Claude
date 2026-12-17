import React from "react";

/** Toon red tilapia, side view, facing right at scale 1 (≈ 90 px long). Cel-shaded: flat body, darker belly band, soft highlight. */
export const Fish: React.FC<{ x: number; y: number; s?: number; flip?: boolean; rot?: number; gasp?: number; belly?: boolean; tail?: number }> = ({
  x, y, s = 1, flip = false, rot = 0, gasp = 0, belly = false, tail = 0,
}) => {
  const body = belly ? "#E9B7A6" : "#FF8C69";
  const shade = belly ? "#C99383" : "#E5604A";
  const fin = belly ? "#C98E7C" : "#F06A4E";
  const id = `fc${Math.round(x)}_${Math.round(y)}_${s}`.replace(/\./g, "");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s} ${(belly ? -1 : 1) * s})`}>
      <ellipse cx={2} cy={4} rx={40} ry={18} fill="#0B3B5A" opacity={0.18} />
      <g transform={`rotate(${tail} -28 0)`}>
        <path d="M-26 0 L-56 -20 Q-50 0 -56 20 Z" fill={fin} />
        <path d="M-50 -14 L-40 0 L-50 14" stroke={shade} strokeWidth={2} fill="none" opacity={0.6} />
      </g>
      <path d="M-14 -16 Q4 -36 22 -16 Z" fill={fin} />
      <path d="M-6 16 Q4 28 14 16 Z" fill={fin} />
      <clipPath id={id}>
        <ellipse cx={0} cy={0} rx={38} ry={21} />
      </clipPath>
      <ellipse cx={0} cy={0} rx={38} ry={21} fill={body} />
      <g clipPath={`url(#${id})`}>
        <ellipse cx={-2} cy={16} rx={44} ry={12} fill={shade} />
        <ellipse cx={-6} cy={-12} rx={22} ry={5} fill="#FFFFFF" opacity={0.35} />
        <path d="M8 -20 Q14 0 8 20" stroke={shade} strokeWidth={2.5} fill="none" opacity={0.7} />
      </g>
      <path d="M-4 2 Q4 8 0 12" stroke={shade} strokeWidth={2} fill="none" opacity={0.6} />
      {belly ? (
        <g stroke="#5B3A30" strokeWidth={2.4} strokeLinecap="round">
          <path d="M19 -8 L27 0 M27 -8 L19 0" />
        </g>
      ) : (
        <>
          <circle cx={22} cy={-4} r={6.5} fill="#FFFFFF" />
          <circle cx={23.5} cy={-4} r={3.6} fill="#16324F" />
          <circle cx={24.6} cy={-5.4} r={1.2} fill="#FFFFFF" />
        </>
      )}
      {gasp > 0.05 ? <ellipse cx={37} cy={1} rx={3 + 2 * gasp} ry={4 + 3 * gasp} fill="#7A2E26" /> : <path d="M33 4 Q37 5 38 2" stroke="#7A2E26" strokeWidth={2} fill="none" />}
    </g>
  );
};
