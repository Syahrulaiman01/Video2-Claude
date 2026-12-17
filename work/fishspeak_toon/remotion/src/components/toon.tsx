import React from "react";
import { T, springAt, tween } from "../theme";
import { TOON } from "../fonts";
import { camAt, toScreen } from "../camera";
import { useTime } from "./Scene";

export type Part = [string, boolean?];
const SH = "0 10px 0 rgba(22,50,79,0.16), 0 18px 34px rgba(7,28,53,0.22)";

/** Pop-in scale (springy) between a and b with a quick shrink-out. */
export const usePop = (a: number, b: number) => {
  const { t, frame } = useTime();
  if (t < a - 0.01 || t > b) return 0;
  const s = springAt(frame, a, { damping: 11, stiffness: 170, mass: 0.7 });
  const out = tween(t, [b - 0.16, b], [0, 1]);
  return Math.max(0, s * (1 - out));
};

/** Short headline card at the top: white card, ink text, orange keyword (reference: caption with one highlighted word). */
export const Headline: React.FC<{ a: number; b: number; parts: Part[]; size?: number; y?: number }> = ({ a, b, parts, size = 64, y = 300 }) => {
  const s = usePop(a, b);
  if (s <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 70, right: 150, display: "flex", justifyContent: "center", transform: `scale(${s})`, transformOrigin: "50% 50%" }}>
      <div style={{ background: T.paper, borderRadius: 30, padding: "16px 34px 18px", boxShadow: SH, fontFamily: TOON, fontWeight: 700, fontSize: size, lineHeight: 1.08, color: T.ink, textAlign: "center", letterSpacing: -0.5 }}>
        {parts.map(([s2, hi], i) => (
          <span key={i} style={{ color: hi ? T.orange : T.ink }}>{s2}</span>
        ))}
      </div>
    </div>
  );
};

/** Chapter chip, e.g. "BAB 1 · OKSIGEN". */
export const Chip: React.FC<{ a: number; b: number; text: string; y?: number; color?: string }> = ({ a, b, text, y = 205, color = T.ink }) => {
  const s = usePop(a, b);
  if (s <= 0) return null;
  return (
    <div style={{ position: "absolute", top: y, left: 70, right: 150, display: "flex", justifyContent: "center", transform: `scale(${s})` }}>
      <div style={{ background: color, color: T.paper, fontFamily: TOON, fontWeight: 600, fontSize: 34, letterSpacing: 2, padding: "8px 24px 10px", borderRadius: 999, boxShadow: "0 8px 18px rgba(7,28,53,0.25)" }}>{text}</div>
    </div>
  );
};

/** The chapter closer: "ITULAH" tab + big keyword, slightly tilted. */
export const Itulah: React.FC<{ a: number; b: number; text: string; size?: number }> = ({ a, b, text, size = 92 }) => {
  const s = usePop(a, b);
  const { t } = useTime();
  if (s <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 282, left: 60, right: 140, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${s}) rotate(${-2.5 + 0.6 * Math.sin(t * 3)}deg)` }}>
      <div style={{ background: T.orange, color: T.paper, fontFamily: TOON, fontWeight: 700, fontSize: 40, letterSpacing: 3, padding: "6px 26px 8px", borderRadius: "18px 18px 0 0", marginBottom: -2 }}>ITULAH</div>
      <div style={{ background: T.paper, borderRadius: 30, border: `6px solid ${T.orange}`, padding: "12px 34px 16px", boxShadow: SH, fontFamily: TOON, fontWeight: 700, fontSize: size, lineHeight: 1.0, color: T.ink, textAlign: "center", letterSpacing: -1, whiteSpace: "pre-line" }}>{text}</div>
    </div>
  );
};

/** Label tag pinned to a point in the world, with a pointer line (moves with the camera). */
export const Pin: React.FC<{ a: number; b: number; at: [number, number]; off: [number, number]; text: string; color?: string; textColor?: string }> = ({ a, b, at, off, text, color = T.paper, textColor = T.ink }) => {
  const { t } = useTime();
  const s = usePop(a, b);
  if (s <= 0) return null;
  const p = toScreen(camAt(t), at[0], at[1]);
  const q = { x: p.x + off[0] * s, y: p.y + off[1] * s };
  return (
    <>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <line x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke={T.paper} strokeWidth={5} strokeLinecap="round" opacity={s} />
        <circle cx={p.x} cy={p.y} r={10 * s} fill={T.paper} stroke={T.ink} strokeWidth={3} />
      </svg>
      <div style={{ position: "absolute", left: q.x, top: q.y, transform: `translate(-50%, -50%) scale(${s})` }}>
        <div style={{ background: color, color: textColor, fontFamily: TOON, fontWeight: 600, fontSize: 40, padding: "6px 22px 9px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 8px 0 rgba(22,50,79,0.14), 0 12px 24px rgba(7,28,53,0.25)" }}>{text}</div>
      </div>
    </>
  );
};

/** ✓ / ✗ badge in screen space. */
export const Badge: React.FC<{ a: number; b: number; x: number; y: number; ok: boolean; label?: string }> = ({ a, b, x, y, ok, label }) => {
  const s = usePop(a, b);
  if (s <= 0) return null;
  const c = ok ? T.ok : T.red;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${(1 - Math.min(1, s)) * -40}deg)`, display: "flex", alignItems: "center", gap: 12 }}>
      <svg width={104} height={104} viewBox="0 0 104 104">
        <circle cx={52} cy={56} r={46} fill="rgba(7,28,53,0.25)" />
        <circle cx={52} cy={50} r={46} fill={c} stroke={T.paper} strokeWidth={7} />
        {ok ? (
          <path d="M30 52 L46 67 L75 36" stroke={T.paper} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <path d="M34 32 L70 68 M70 32 L34 68" stroke={T.paper} strokeWidth={11} strokeLinecap="round" />
        )}
      </svg>
      {label && <div style={{ background: T.paper, color: c === T.ok ? "#1F9D5B" : "#D93A3F", fontFamily: TOON, fontWeight: 700, fontSize: 40, padding: "6px 20px 9px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(7,28,53,0.25)" }}>{label}</div>}
    </div>
  );
};

/** Small screen-space pill with an icon (clock, thermometer, pH, eye…). */
export const IconChip: React.FC<{ a: number; b: number; x: number; y: number; icon: React.ReactNode; text: string; color?: string; textColor?: string; size?: number }> = ({ a, b, x, y, icon, text, color = T.paper, textColor = T.ink, size = 40 }) => {
  const s = usePop(a, b);
  if (s <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, background: color, color: textColor, fontFamily: TOON, fontWeight: 600, fontSize: size, padding: "8px 24px 10px 14px", borderRadius: 999, whiteSpace: "nowrap", boxShadow: "0 8px 0 rgba(22,50,79,0.14), 0 12px 24px rgba(7,28,53,0.25)" }}>
        {icon}
        <span>{text}</span>
      </div>
    </div>
  );
};

/* ---- tiny icons ---- */
export const IcClock: React.FC<{ c?: string }> = ({ c = T.ink }) => (
  <svg width={44} height={44} viewBox="0 0 44 44"><circle cx={22} cy={22} r={18} fill="none" stroke={c} strokeWidth={4} /><path d="M22 11 V22 L29 27" stroke={c} strokeWidth={4} fill="none" strokeLinecap="round" /></svg>
);
export const IcTherm: React.FC<{ c?: string }> = ({ c = T.red }) => (
  <svg width={30} height={48} viewBox="0 0 30 48"><rect x={9} y={3} width={12} height={30} rx={6} fill="none" stroke={T.ink} strokeWidth={3.5} /><circle cx={15} cy={37} r={8} fill={c} stroke={T.ink} strokeWidth={3.5} /><rect x={13} y={16} width={4} height={18} fill={c} /></svg>
);
export const IcEye: React.FC = () => (
  <svg width={52} height={40} viewBox="0 0 52 40"><path d="M3 20 Q26 -4 49 20 Q26 44 3 20 Z" fill="none" stroke={T.ink} strokeWidth={4} /><circle cx={26} cy={20} r={7} fill={T.ink} /><path d="M8 36 L44 4" stroke={T.red} strokeWidth={5} strokeLinecap="round" /></svg>
);
export const IcBell: React.FC = () => (
  <svg width={44} height={44} viewBox="0 0 44 44"><path d="M10 31 Q12 26 12 18 Q12 8 22 8 Q32 8 32 18 Q32 26 34 31 Z" fill={T.paper} /><circle cx={22} cy={36} r={4} fill={T.paper} /></svg>
);
