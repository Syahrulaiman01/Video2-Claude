import React from "react";
import { random } from "remotion";
import { C, FONT_BODY, FONT_DISPLAY, H, W } from "../theme";
import { useTime } from "./Scene";

/** Tear-off calendar page; the page flips (rotateX) whenever `key` changes. `since` = seconds since the last change. */
export const CalendarPage: React.FC<{
  top: string; date: string; sub: string; accent?: string; since: number; size?: number; icon?: React.ReactNode;
}> = ({ top, date, sub, accent = C.blue, since, size = 300, icon }) => {
  const flip = Math.min(1, since / 0.28);
  return (
    <div style={{ width: size, height: size * 1.1, perspective: 900 }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: size * 0.08,
          background: C.white,
          boxShadow: "0 30px 60px rgba(0,0,0,0.35)",
          overflow: "hidden",
          transformOrigin: "50% 0%",
          transform: `rotateX(${(1 - flip) * -80}deg)`,
          opacity: 0.3 + flip * 0.7,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ background: accent, color: C.white, fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: size * 0.1, letterSpacing: 4, padding: `${size * 0.05}px 0`, textAlign: "center" }}>{top}</div>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: size * 0.42, lineHeight: 1, color: accent === C.blue ? C.navy : accent, letterSpacing: -4 }}>{date}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontFamily: FONT_BODY, fontWeight: 700, fontSize: size * 0.075, color: "#4A6585", letterSpacing: 2 }}>
            {icon}
            {sub}
          </div>
        </div>
      </div>
    </div>
  );
};

/** Rain streaks + splash rings. */
export const Rain: React.FC<{ intensity: number; seed?: string; width?: number }> = ({ intensity, seed = "rain", width = W }) => {
  const { t } = useTime();
  if (intensity <= 0) return null;
  return (
    <svg width={width} height={H} style={{ position: "absolute", inset: 0, opacity: intensity, pointerEvents: "none" }}>
      {new Array(160).fill(0).map((_, i) => {
        const sp = 1500 + random(`${seed}v${i}`) * 700;
        const y = ((random(`${seed}y${i}`) * (H + 200) + t * sp) % (H + 200)) - 100;
        const x = random(`${seed}x${i}`) * (width + 200) - 100 - y * 0.18;
        return <line key={i} x1={x} y1={y} x2={x - 9} y2={y + 46} stroke="#DCE8F2" strokeWidth={1.6} opacity={0.35 + random(`${seed}o${i}`) * 0.4} />;
      })}
      {new Array(30).fill(0).map((_, i) => {
        const ph = (t * 2 + random(`${seed}s${i}`)) % 1;
        const x = random(`${seed}sx${i}`) * width;
        const y = 620 + random(`${seed}sy${i}`) * 440;
        return <ellipse key={`s${i}`} cx={x} cy={y} rx={4 + ph * 22} ry={1.5 + ph * 5} fill="none" stroke="#DCE8F2" strokeWidth={1.4} opacity={(1 - ph) * 0.6} />;
      })}
    </svg>
  );
};

/** Drifting cloud bank. */
export const Clouds: React.FC<{ opacity: number; dark?: number; seed?: string; width?: number }> = ({ opacity, dark = 0, seed = "cl", width = W }) => {
  const { t } = useTime();
  if (opacity <= 0) return null;
  const col = `rgb(${Math.round(240 - dark * 150)},${Math.round(245 - dark * 145)},${Math.round(250 - dark * 140)})`;
  return (
    <svg width={width} height={H} style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <defs>
        <filter id={`${seed}-blur`}>
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <g filter={`url(#${seed}-blur)`}>
        {new Array(9).fill(0).map((_, i) => {
          const x = ((random(`${seed}x${i}`) * (width + 600) + t * (25 + i * 6)) % (width + 600)) - 300;
          const y = 60 + random(`${seed}y${i}`) * 300;
          return <ellipse key={i} cx={x} cy={y} rx={220 + random(`${seed}r${i}`) * 160} ry={70 + random(`${seed}q${i}`) * 40} fill={col} />;
        })}
      </g>
    </svg>
  );
};

/** Simple standing person silhouette (farmer with hat). Origin = feet centre. */
export const Farmer: React.FC<{ x: number; y: number; s?: number; color?: string; arm?: number; flip?: boolean }> = ({ x, y, s = 1, color = "#06121F", arm = 0, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={color}>
    <ellipse cx={0} cy={-332} rx={58} ry={11} />
    <path d="M -26 -334 Q 0 -372 26 -334 Z" />
    <circle cx={0} cy={-310} r={24} />
    <path d="M -36 -282 Q 0 -294 36 -282 L 44 -150 L 30 -150 L 28 -10 L 6 -10 L 2 -140 L -2 -140 L -6 -10 L -28 -10 L -30 -150 L -44 -150 Z" />
    <path d={`M 34 -276 L ${70 + arm * 40} ${-200 - arm * 70} L ${80 + arm * 44} ${-196 - arm * 72} L 44 -260 Z`} />
    <path d="M -34 -276 L -52 -170 L -40 -168 L -26 -250 Z" />
  </g>
);

/** Warm family dinner, seen side-on: pendant lamp, table, four silhouettes. The farmer sits at `farmerX`. */
export const FamilyDinner: React.FC<{ tilt?: number }> = ({ tilt = 0 }) => {
  const { t } = useTime();
  const flicker = 0.92 + 0.08 * Math.sin(t * 7) * Math.sin(t * 3.1);
  const person = (x: number, s: number, headTilt = 0, key: string, child = false) => (
    <g key={key} transform={`translate(${x} 760) scale(${s})`} fill="#1C0F08">
      <path d="M -95 0 Q -90 -150 0 -165 Q 90 -150 95 0 Z" />
      <g transform={`rotate(${headTilt} 0 -175)`}>
        <circle cx={0} cy={-215} r={child ? 48 : 52} />
        {!child && <path d="M -48 -232 Q 0 -290 48 -232 Q 0 -252 -48 -232 Z" />}
      </g>
    </g>
  );
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="lamp" cx="0.5" cy="0.3" r="0.7">
          <stop offset="0%" stopColor="#FFD7A0" stopOpacity={0.95 * flicker} />
          <stop offset="45%" stopColor="#E8964F" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#2A140A" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A160C" />
          <stop offset="100%" stopColor="#4A2816" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#room)" />
      {/* window with night outside */}
      <rect x={1380} y={150} width={360} height={420} rx={10} fill="#0B1E36" stroke="#5A3520" strokeWidth={14} />
      <line x1={1560} y1={150} x2={1560} y2={570} stroke="#5A3520" strokeWidth={10} />
      <line x1={1380} y1={360} x2={1740} y2={360} stroke="#5A3520" strokeWidth={10} />
      <circle cx={1660} cy={230} r={26} fill="#EAF2FF" opacity={0.85} />
      <ellipse cx={860} cy={420} rx={1100} ry={720} fill="url(#lamp)" />
      {/* pendant lamp */}
      <line x1={860} y1={0} x2={860} y2={190} stroke="#140A05" strokeWidth={4} />
      <path d="M 790 250 Q 860 170 930 250 Z" fill="#140A05" />
      <ellipse cx={860} cy={252} rx={34} ry={10} fill="#FFE3B8" opacity={flicker} />
      {/* people behind table */}
      <g transform={`rotate(${tilt} 860 700)`}>
        {person(460, 1.0, -4, "a")}
        {person(720, 0.78, 6, "b", true)}
        {person(1000, 0.86, -6, "c")}
        {person(1270, 1.05, 0, "farmer")}
      </g>
      {/* table */}
      <path d="M 220 760 L 1520 760 L 1580 840 L 160 840 Z" fill="#6B3A1E" />
      <rect x={160} y={840} width={1420} height={26} fill="#4E2914" />
      <rect x={240} y={866} width={36} height={220} fill="#3A1E0E" />
      <rect x={1460} y={866} width={36} height={220} fill="#3A1E0E" />
      {[460, 720, 1000, 1270].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={790} rx={78} ry={16} fill="#F3E6D4" />
          <ellipse cx={x} cy={786} rx={46} ry={9} fill="#D8B48A" />
        </g>
      ))}
      <path d="M 840 770 q 20 -50 40 0 z" fill="#C46A3A" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${848 + k * 12} ${740 - ((t * 30 + k * 20) % 60)} q -6 -12 0 -24`} stroke="#F3E6D4" strokeWidth={3} fill="none" opacity={0.4} />
      ))}
    </svg>
  );
};

/** Portrait family dinner: lamp, window at night, mother (tudung), child, and the farmer (songkok) in front. */
export const PortraitDinner: React.FC = () => {
  const { t } = useTime();
  const flicker = 0.92 + 0.08 * Math.sin(t * 7) * Math.sin(t * 3.1);
  const body = (s: number) => <path d="M -95 0 Q -90 -150 0 -165 Q 90 -150 95 0 Z" transform={`scale(${s})`} />;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="pd-lamp" cx="0.5" cy="0.35" r="0.6">
          <stop offset="0%" stopColor="#FFD7A0" stopOpacity={0.95 * flicker} />
          <stop offset="45%" stopColor="#E8964F" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#2A140A" stopOpacity={0} />
        </radialGradient>
        <linearGradient id="pd-room" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#24130A" />
          <stop offset="100%" stopColor="#4A2816" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#pd-room)" />
      <rect x={700} y={330} width={280} height={360} rx={10} fill="#0B1E36" stroke="#5A3520" strokeWidth={14} />
      <line x1={840} y1={330} x2={840} y2={690} stroke="#5A3520" strokeWidth={10} />
      <line x1={700} y1={510} x2={980} y2={510} stroke="#5A3520" strokeWidth={10} />
      <circle cx={920} cy={400} r={22} fill="#EAF2FF" opacity={0.85} />
      <ellipse cx={440} cy={900} rx={900} ry={900} fill="url(#pd-lamp)" />
      <line x1={440} y1={0} x2={440} y2={560} stroke="#140A05" strokeWidth={4} />
      <path d="M 370 620 Q 440 540 510 620 Z" fill="#140A05" />
      <ellipse cx={440} cy={622} rx={34} ry={10} fill="#FFE3B8" opacity={flicker} />
      {/* mother (tudung) and child behind the table */}
      <g transform="translate(250 1250)" fill="#1C0F08">
        {body(0.95)}
        <path d="M -62 -150 Q -70 -265 0 -275 Q 70 -265 62 -150 Q 0 -128 -62 -150 Z" />
      </g>
      <g transform="translate(500 1250)" fill="#1C0F08">
        {body(0.7)}
        <circle cx={0} cy={-150} r={36} />
      </g>
      {/* table */}
      <path d="M 40 1250 L 1040 1250 L 1080 1330 L 0 1330 Z" fill="#6B3A1E" />
      <rect x={0} y={1330} width={1080} height={24} fill="#4E2914" />
      <rect x={90} y={1354} width={34} height={400} fill="#3A1E0E" />
      <rect x={950} y={1354} width={34} height={400} fill="#3A1E0E" />
      {[250, 500].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={1278} rx={74} ry={15} fill="#F3E6D4" />
          <ellipse cx={x} cy={1274} rx={44} ry={8} fill="#D8B48A" />
        </g>
      ))}
      <path d="M 360 1262 q 26 -60 52 0 z" fill="#C46A3A" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M ${374 + k * 12} ${1230 - ((t * 30 + k * 20) % 60)} q -6 -12 0 -24`} stroke="#F3E6D4" strokeWidth={3} fill="none" opacity={0.4} />
      ))}
      {/* the farmer, foreground right (songkok) */}
      <g transform="translate(780 1420)" fill="#120904">
        {body(1.6)}
        <circle cx={0} cy={-330} r={78} />
        <rect x={-70} y={-420} width={140} height={58} rx={10} />
      </g>
    </svg>
  );
};

/** Hari Raya decorations: green-gold bunting and hanging ketupat. */
export const RayaDecor: React.FC<{ opacity: number }> = ({ opacity }) => {
  const { t } = useTime();
  if (opacity <= 0) return null;
  const ketupat = (x: number, y: number, s: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y + Math.sin(t * 2 + k) * 6}) rotate(${Math.sin(t * 1.6 + k) * 8}) scale(${s})`}>
      <line x1={0} y1={-140} x2={0} y2={-40} stroke="#E9D9A0" strokeWidth={2} />
      <path d="M 0 -40 L 40 0 L 0 40 L -40 0 Z" fill="#3E9A4E" stroke="#E9C46A" strokeWidth={4} />
      <path d="M -20 -20 L 20 20 M 20 -20 L -20 20 M 0 -40 L 0 40 M -40 0 L 40 0" stroke="#E9C46A" strokeWidth={3} />
      <path d="M 0 40 q -8 30 -20 50 M 0 40 q 8 30 20 50" stroke="#3E9A4E" strokeWidth={4} fill="none" />
    </g>
  );
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <path d="M -20 220 Q 540 360 1100 220" stroke="#E9D9A0" strokeWidth={3} fill="none" />
      {new Array(13).fill(0).map((_, i) => {
        const x = i * 88;
        const y = 220 + Math.sin((i / 12) * Math.PI) * 135 - 6;
        return <path key={i} d={`M ${x} ${y} l 44 0 l -22 52 z`} fill={["#2E8B57", "#E9C46A", "#F4F1DE"][i % 3]} transform={`rotate(${Math.sin(t * 4 + i) * 6} ${x + 22} ${y})`} />;
      })}
      {ketupat(160, 560, 1, 1)}
      {ketupat(930, 520, 0.85, 2)}
      {ketupat(800, 640, 0.6, 3)}
    </svg>
  );
};
