import React from "react";

/** A generic paper receipt (illustration, not a real document): zig-zag edge, lines of "text", a total bar. */
export const Receipt: React.FC<{ x: number; y: number; rot?: number; s?: number; o?: number; tint?: string }> = ({ x, y, rot = 0, s = 1, o = 1, tint = "#FFFFFF" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 150, height: 210, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, opacity: o, filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.35))" }}>
    <svg width={150} height={210} viewBox="0 0 150 210">
      <path d={`M0 0 H150 V198 ${Array.from({ length: 10 }, (_, i) => `L${150 - i * 15 - 7.5} 210 L${150 - (i + 1) * 15} 198`).join(" ")} Z`} fill={tint} />
      <rect x={20} y={18} width={70} height={10} rx={5} fill="#7A8BA0" />
      {[44, 62, 80, 98, 116, 134].map((yy, i) => (
        <g key={i}>
          <rect x={20} y={yy} width={60 + ((i * 37) % 30)} height={7} rx={3.5} fill="#B9C6D4" />
          <rect x={112} y={yy} width={20} height={7} rx={3.5} fill="#B9C6D4" />
        </g>
      ))}
      <rect x={20} y={160} width={112} height={2} fill="#B9C6D4" />
      <rect x={20} y={170} width={40} height={10} rx={5} fill="#40546B" />
      <rect x={96} y={170} width={36} height={10} rx={5} fill="#40546B" />
    </svg>
  </div>
);
