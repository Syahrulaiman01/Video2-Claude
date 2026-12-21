// The one living room the whole story happens in (world space 1080×1920). Lighting, weather and time are props,
// so the room can go from warm lamp-lit nights, through years of passing days, to the cold empty night and the morning.
import React from "react";
import { mix } from "./kit";
import { rand } from "./brand";

export type RoomState = { t: number; sky: number; rain: number; lamp: number; clockH: number; cal: number; year: number; cool: number; morning: number; tick?: boolean };
const lerp3 = (a: string, b: string, c: string, k: number) => (k < 0.5 ? mix(a, b, k * 2) : mix(b, c, (k - 0.5) * 2));
const MONTH = ["JAN", "FEB", "MAC", "APR", "MEI", "JUN", "JUL", "OGO", "SEP", "OKT", "NOV", "DIS"];

export const RoomBack: React.FC<{ r: RoomState }> = ({ r }) => {
  const { t, sky } = r, sway = Math.sin(t * 0.9) * 6 + (r.rain > 0 ? Math.sin(t * 2.1) * 8 * r.rain : 0);
  const wall = mix(mix("#e9d2b0", "#3a3560", r.cool), "#f4e2c4", r.morning * 0.6);
  const skyTop = lerp3("#0b1436", "#f2a66a", "#8fc6ea", sky), skyLow = lerp3("#1e2a5a", "#ffd39a", "#d8eef8", sky);
  const sunY = 860 - 380 * Math.max(0, sky - 0.35), moonO = Math.max(0, 1 - sky * 2.2);
  const day = Math.floor(r.cal), fr = r.cal - day, num = (n: number) => ((n % 30) + 30) % 30 + 1, mon = MONTH[Math.floor(r.cal / 30) % 12];
  const ang = (h: number, len: number) => [850 + Math.sin(h * Math.PI / 6) * len, 480 - Math.cos(h * Math.PI / 6) * len];
  const hh = ang(r.clockH, 32), mm = ang(r.clockH * 12, 46);
  return <g>
    <defs>
      <linearGradient id="wall" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix(wall, "#000", 0.18)} /><stop offset="1" stopColor={wall} /></linearGradient>
      <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={skyTop} /><stop offset="1" stopColor={skyLow} /></linearGradient>
      <clipPath id="win"><rect x={310} y={430} width={300} height={420} /></clipPath>
      <linearGradient id="floor" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={mix(mix("#a8754a", "#3a3050", r.cool), "#c08a58", r.morning * 0.4)} /><stop offset="1" stopColor={mix(mix("#6e4a2e", "#1e1a30", r.cool), "#8a5e38", r.morning * 0.4)} /></linearGradient>
    </defs>
    <rect x={-400} y={-200} width={1880} height={1470} fill="url(#wall)" />
    <rect x={-400} y={1080} width={1880} height={190} fill={mix(wall, "#5a3a22", 0.35)} />
    <rect x={-400} y={1076} width={1880} height={8} fill={mix(wall, "#3a2412", 0.5)} />
    {/* window */}
    <g clipPath="url(#win)">
      <rect x={310} y={430} width={300} height={420} fill="url(#sky)" />
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={320 + rand(i) * 280} cy={440 + rand(i + 20) * 220} r={1.5 + rand(i + 40) * 1.5} fill="#fff" opacity={moonO * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}
      <circle cx={520} cy={540} r={30} fill="#fff4d0" opacity={moonO} /><circle cx={534} cy={530} r={28} fill={skyTop} opacity={moonO} />
      <circle cx={400} cy={sunY} r={46} fill="#fff3c4" opacity={Math.min(1, Math.max(0, sky - 0.35) * 3)} />
      <path d="M310 850 L310 760 Q380 730 440 770 Q520 720 610 760 L610 850Z" fill={lerp3("#0a1230", "#7a5a5a", "#7ab07a", sky)} />
      {r.rain > 0 && Array.from({ length: 40 }).map((_, i) => { const y = ((rand(i + 3) * 460 + t * 900) % 460) + 420; const x = 300 + rand(i + 9) * 320; return <line key={i} x1={x} y1={y} x2={x - 6} y2={y + 26} stroke="#b8cce8" strokeWidth={2} opacity={0.6 * r.rain} />; })}
    </g>
    <rect x={302} y={422} width={316} height={436} fill="none" stroke="#f3ece0" strokeWidth={14} />
    <path d="M460 430 V850 M310 640 H610" stroke="#f3ece0" strokeWidth={9} />
    <rect x={290} y={856} width={340} height={16} rx={4} fill="#e8dfcf" />
    {/* curtains */}
    <path d={`M240 400 C250 600 ${236 + sway} 800 ${250 + sway} 980 L330 980 C${318 + sway * 0.6} 800 330 600 318 400Z`} fill={mix("#b46a7a", "#5a4a7a", r.cool)} />
    <path d={`M680 400 C670 600 ${684 + sway} 800 ${670 + sway} 980 L590 980 C${602 + sway * 0.6} 800 590 600 602 400Z`} fill={mix("#b46a7a", "#5a4a7a", r.cool)} />
    <rect x={224} y={392} width={472} height={12} rx={6} fill="#7a5032" />
    {/* clock */}
    <circle cx={850} cy={480} r={64} fill="#fbf6ea" stroke="#6a4428" strokeWidth={9} />
    {Array.from({ length: 12 }).map((_, i) => { const a = (i / 12) * Math.PI * 2; return <line key={i} x1={850 + Math.sin(a) * 52} y1={480 - Math.cos(a) * 52} x2={850 + Math.sin(a) * (i % 3 ? 47 : 42)} y2={480 - Math.cos(a) * (i % 3 ? 47 : 42)} stroke="#4a3020" strokeWidth={i % 3 ? 2.5 : 5} />; })}
    <line x1={850} y1={480} x2={hh[0]} y2={hh[1]} stroke="#2a1a10" strokeWidth={7} strokeLinecap="round" />
    <line x1={850} y1={480} x2={mm[0]} y2={mm[1]} stroke="#2a1a10" strokeWidth={4} strokeLinecap="round" />
    <circle cx={850} cy={480} r={6} fill="#b0402a" />
    {/* calendar (tear-off) */}
    <g>
      <rect x={668} y={566} width={120} height={150} rx={8} fill="#fbf6ea" stroke="#c8b8a0" strokeWidth={3} />
      <rect x={668} y={566} width={120} height={36} rx={8} fill="#c0463a" />
      <text x={728} y={592} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={20} fill="#fff">{mon} {r.year}</text>
      <text x={728} y={680} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={58} fill="#2a2a34">{num(day + 1)}</text>
      {fr > 0.02 && <g transform={`translate(0 602) scale(1 ${1 - fr}) translate(0 -602)`} opacity={1 - fr * 0.6}>
        <rect x={668} y={602} width={120} height={114} fill="#fbf6ea" stroke="#c8b8a0" strokeWidth={2} />
        <text x={728} y={680} textAnchor="middle" fontFamily="Jakarta" fontWeight={800} fontSize={58} fill="#2a2a34">{num(day)}</text>
      </g>}
      <circle cx={700} cy={566} r={5} fill="#555" /><circle cx={756} cy={566} r={5} fill="#555" />
    </g>
    {/* bookshelf */}
    <g>
      <rect x={30} y={720} width={200} height={540} fill="#7a5032" />
      {[0, 1, 2, 3].map((k) => <rect key={k} x={42} y={740 + k * 128} width={176} height={104} fill="#4a2e1a" />)}
      {Array.from({ length: 20 }).map((_, i) => { const k = Math.floor(i / 5), j = i % 5, h = 70 + rand(i) * 28; return <rect key={i} x={50 + j * 33} y={844 + k * 128 - h} width={26} height={h} rx={3} fill={["#2f6a5a", "#a04a3a", "#3a4a8a", "#c08a3a", "#6a3a6a"][(i * 3) % 5]} opacity={0.9} />; })}
    </g>
    {/* standing lamp */}
    <g>
      <rect x={1004} y={760} width={10} height={480} fill="#3a2a20" /><ellipse cx={1009} cy={1244} rx={50} ry={12} fill="#3a2a20" />
      <path d="M950 770 L1068 770 L1044 680 L974 680Z" fill={mix("#d8c4a0", "#ffe7b0", r.lamp)} />
    </g>
    {/* sofa */}
    <g>
      <rect x={600} y={990} width={520} height={210} rx={40} fill={mix("#6a5a8a", "#3a3458", r.cool)} />
      <rect x={640} y={1150} width={480} height={100} rx={26} fill={mix("#7a6a9a", "#433c66", r.cool)} />
      <rect x={590} y={1080} width={80} height={180} rx={30} fill={mix("#5a4a7a", "#322c50", r.cool)} />
      <rect x={640} y={1250} width={20} height={30} fill="#3a2a20" /><rect x={1060} y={1250} width={20} height={30} fill="#3a2a20" />
    </g>
    <rect x={-400} y={1266} width={1880} height={900} fill="url(#floor)" />
    {Array.from({ length: 10 }).map((_, i) => <line key={i} x1={-400} y1={1300 + i * i * 9} x2={1480} y2={1300 + i * i * 9} stroke="rgba(0,0,0,0.12)" strokeWidth={2} />)}
  </g>;
};
// sejadah on the floor (folded: smaller, neat)
export const Sejadah: React.FC<{ x: number; y: number; w?: number; folded?: number; o?: number }> = ({ x, y, w = 420, folded = 0, o = 1 }) => {
  const W = w * (1 - 0.55 * folded);
  return <g opacity={o} transform={`translate(${x} ${y})`}>
    <path d={`M${-W / 2 + 40} -40 L${W / 2 + 40} -40 L${W / 2} 40 L${-W / 2} 40Z`} fill="#17604a" stroke="#d8b04a" strokeWidth={5} />
    <path d={`M${-W / 2 + 60} -28 L${W / 2 + 22} -28 L${W / 2 - 14} 28 L${-W / 2 + 18} 28Z`} fill="none" stroke="rgba(216,176,74,0.6)" strokeWidth={2.5} />
  </g>;
};
// light that sits over everything in the room
export const RoomFront: React.FC<{ r: RoomState }> = ({ r }) => <g pointerEvents="none">
  <defs>
    <radialGradient id="lampg"><stop offset="0" stopColor="rgba(255,206,130,0.55)" /><stop offset="1" stopColor="rgba(255,206,130,0)" /></radialGradient>
    <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="rgba(255,228,170,0.45)" /><stop offset="1" stopColor="rgba(255,228,170,0)" /></linearGradient>
  </defs>
  {r.lamp > 0 && <circle cx={1009} cy={760} r={620} fill="url(#lampg)" opacity={r.lamp} />}
  {r.morning > 0 && <path d="M310 430 L610 430 L760 1500 L60 1500Z" fill="url(#beam)" opacity={r.morning} />}
  {r.cool > 0 && <rect x={-400} y={-200} width={1880} height={2400} fill="#1a2266" opacity={0.42 * r.cool} style={{ mixBlendMode: "multiply" }} />}
</g>;
