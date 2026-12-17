import React from "react";
import { staticFile } from "remotion";
import { T, tween, EASE_IN_OUT, springAt } from "../theme";
import { VO } from "../timing";
import { aeratorOn, oxyAt } from "../story";
import { Fish } from "./Fish";
import { rnd, win, lerp } from "./kf";
import { useTime } from "./Scene";

/* Diorama geometry (world units, box 1000 × 900). */
const TOP = "110,160 890,160 960,330 40,330"; // grass top face
const BANK = "222,180 778,180 846,327 154,327"; // soil rim around the pond
const SURF = "240,188 760,188 830,322 170,322"; // water surface
const CUT = "170,330 830,330 700,690 300,690"; // water cross-section on the front face
const WATER_X = (y: number) => {
  // left/right water edge at depth y on the cut
  const p = (y - 330) / 360;
  return [lerp(170, 300, p), lerp(830, 700, p)];
};

const FISH = [
  { x: 390, y: 430, s: 1.0, ph: 0 },
  { x: 560, y: 505, s: 0.92, ph: 1.7 },
  { x: 470, y: 590, s: 1.08, ph: 3.1 },
  { x: 630, y: 420, s: 0.82, ph: 4.4 },
  { x: 345, y: 530, s: 0.86, ph: 5.2 },
];
const ALGAE = [
  [260, 380], [410, 360], [560, 395], [720, 372], [330, 470], [650, 470], [500, 450], [420, 560], [600, 600], [350, 620],
];

/** Paddlewheel aerator (kincir air) floating on the surface. */
const Kincir: React.FC<{ x: number; y: number; t: number; on: boolean; spin: number }> = ({ x, y, t, on, spin }) => (
  <g transform={`translate(${x} ${y})`}>
    {on &&
      Array.from({ length: 10 }, (_, i) => {
        const ph = ((t * 1.6 + rnd(i) ) % 1);
        const a = (rnd(i + 9) - 0.5) * 2.4;
        return <circle key={i} cx={a * 60 * ph} cy={-40 * Math.sin(Math.PI * ph) + 10} r={5 * (1 - ph) + 2} fill="#FFFFFF" opacity={0.85 * (1 - ph)} />;
      })}
    {on && <ellipse cx={0} cy={14} rx={92} ry={18} fill="#FFFFFF" opacity={0.55 + 0.15 * Math.sin(t * 9)} />}
    <ellipse cx={0} cy={18} rx={70} ry={12} fill="#0B3B5A" opacity={0.2} />
    {/* pontoons */}
    <rect x={-74} y={-2} width={44} height={20} rx={10} fill="#F2F5F8" />
    <rect x={30} y={-2} width={44} height={20} rx={10} fill="#F2F5F8" />
    <rect x={-74} y={9} width={44} height={9} rx={4.5} fill="#C9D3DD" />
    <rect x={30} y={9} width={44} height={9} rx={4.5} fill="#C9D3DD" />
    {/* frame + motor */}
    <rect x={-56} y={-26} width={112} height={10} rx={5} fill="#3D7DD8" />
    <rect x={-22} y={-52} width={44} height={30} rx={8} fill="#2B5FA8" />
    <rect x={-22} y={-52} width={44} height={10} rx={5} fill="#4A90E2" />
    {/* wheel */}
    <g transform={`translate(0 0) rotate(${spin})`}>
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={-4} y={-30} width={8} height={26} rx={3} fill="#FFB547" transform={`rotate(${i * 45})`} />
      ))}
      <circle r={9} fill="#E58E1A" />
    </g>
  </g>
);

const Hut: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={78} ry={14} fill="#2F5D2A" opacity={0.35} />
    {[-50, -14, 22, 50].map((sx) => (
      <rect key={sx} x={sx - 4} y={-30} width={8} height={36} fill="#7A4E2D" />
    ))}
    <rect x={-62} y={-104} width={124} height={78} rx={6} fill="#C98B57" />
    <rect x={-62} y={-44} width={124} height={18} fill="#A86F40" />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={-62} x2={62} y1={-92 + i * 12} y2={-92 + i * 12} stroke="#A86F40" strokeWidth={2} opacity={0.5} />
    ))}
    <rect x={-18} y={-88} width={36} height={30} rx={4} fill="#5B3A22" />
    <path d="M-84 -100 L0 -160 L84 -100 Z" fill="#D9653B" />
    <path d="M0 -160 L84 -100 L60 -100 Z" fill="#B44E2B" />
  </g>
);

const Tree: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${1.5 * Math.sin(t * 0.8)} 0 0)`}>
    <ellipse cx={0} cy={4} rx={54} ry={12} fill="#2F5D2A" opacity={0.35} />
    <path d="M-10 0 Q-6 -70 -4 -110 L8 -110 Q10 -60 12 0 Z" fill="#8A5A36" />
    <circle cx={-34} cy={-120} r={44} fill="#4E9F4B" />
    <circle cx={30} cy={-126} r={46} fill="#4E9F4B" />
    <circle cx={0} cy={-160} r={48} fill="#5DB257" />
    <circle cx={-14} cy={-172} r={22} fill="#7BC96F" />
    <circle cx={34} cy={-140} r={18} fill="#7BC96F" opacity={0.8} />
  </g>
);

/** Farmer: simple rounded toon figure with a wide-brim hat. pose: 0 idle, 1 throwing, 2 shocked, 3 pointing. */
export const Farmer: React.FC<{ x: number; y: number; s?: number; t: number; pose?: number; walk?: number; flip?: boolean }> = ({ x, y, s = 1, t, pose = 0, walk = 0, flip = false }) => {
  const leg = walk * 16 * Math.sin(t * 10);
  const armR = pose === 1 ? -120 + 60 * Math.max(0, Math.sin(t * 6)) : pose === 2 ? -150 : pose === 3 ? -95 : 10 + 4 * Math.sin(t * 2);
  const armL = pose === 2 ? 150 : -10 - 4 * Math.sin(t * 2);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={0} cy={2} rx={34} ry={8} fill="#1E3A1C" opacity={0.3} />
      <rect x={-14} y={-56} width={11} height={56} rx={5} fill="#2C3E50" transform={`rotate(${leg} -8 -56)`} />
      <rect x={3} y={-56} width={11} height={56} rx={5} fill="#34495E" transform={`rotate(${-leg} 8 -56)`} />
      <rect x={-22} y={-112} width={44} height={62} rx={16} fill="#3D7DD8" />
      <rect x={-22} y={-74} width={44} height={14} fill="#2F67B8" />
      <rect x={-30} y={-108} width={10} height={46} rx={5} fill="#F1C27D" transform={`rotate(${armL} -25 -104)`} />
      <rect x={20} y={-108} width={10} height={46} rx={5} fill="#E8B26A" transform={`rotate(${-armR} 25 -104)`} />
      <circle cx={0} cy={-132} r={22} fill="#F1C27D" />
      <circle cx={8} cy={-134} r={2.6} fill="#16324F" />
      <circle cx={-6} cy={-134} r={2.6} fill="#16324F" />
      {pose === 2 ? <ellipse cx={1} cy={-122} rx={4} ry={5} fill="#7A2E26" /> : <path d="M-5 -124 Q1 -119 7 -124" stroke="#7A2E26" strokeWidth={2.4} fill="none" strokeLinecap="round" />}
      <ellipse cx={0} cy={-150} rx={40} ry={9} fill="#E2B656" />
      <path d="M-20 -150 Q0 -176 20 -150 Z" fill="#CFA041" />
    </g>
  );
};

export const World: React.FC = () => {
  const { t, frame } = useTime();
  const oxy = oxyAt(t);
  const on = aeratorOn(t);
  const spin = on ? (t - VO.hidupkan) * 520 : 0;
  // fish behaviour
  const gaspA = win(t, VO.naik - 0.3, VO.hidupkan + 1.6, 1.0, 1.4);
  const gaspB = win(t, VO.malam3 + 0.2, VO.masalahnya + 0.2, 0.8, 0.6) * 0.85;
  const gasp = Math.max(gaspA, gaspB);
  const floatFish = win(t, VO.terapung1 - 0.35, VO.malam3 - 0.1, 0.5, 0.25);
  // feed + ammonia (chapter 2)
  const throwP = tween(t, [VO.lepas1 + 0.15, VO.lepas1 + 0.95], [0, 1]);
  const surfacePellets = win(t, VO.lepas1 + 0.6, VO.tenggelam + 0.3, 0.1, 0.4);
  const bottomVis = win(t, VO.tenggelam - 0.1, VO.bagi + 0.6, 0.2, 0.6);
  const rot = tween(t, [VO.reput - 0.1, VO.reput + 0.6], [0, 1]);
  const ammRise = tween(t, [VO.jadi1, VO.jadi1 + 1.6], [0, 1], EASE_IN_OUT);
  const ammFull = Math.max(win(t, VO.jadi1, VO.air2 + 0.7, 0.2, 0.8), win(t, VO.itulah2 - 0.1, VO.bagi + 0.6, 0.3, 0.6) * 0.9);
  const lensOn = win(t, VO.tapi3 - 0.1, VO.itulah2 + 0.1, 0.35, 0.3);
  const lensX = lerp(330, 640, tween(t, [VO.tapi3, VO.mata + 0.3], [0, 1], EASE_IN_OUT));
  const lensY = 520 + 30 * Math.sin(t * 2.2);
  const cam = win(t, VO.fs1 - 0.25, 999, 0.01, 0.01);
  const camPop = springAt(frame, VO.fs1 - 0.25, { damping: 11, stiffness: 120 });
  const scan = win(t, VO.pantau - 0.2, 999, 0.6, 0.01);
  // farmer
  const fVis = Math.max(win(t, VO.kolam1 + 0.3, VO.korang1 + 0.4, 0.4, 0.3), win(t, VO.lepas1 - 0.4, VO.panas, 0.4, 0.4), win(t, VO.satu1 + 0.2, VO.malam3, 0.4, 0.25), win(t, VO.jadi6 - 0.1, 999, 0.3, 0.01));
  const walkP = tween(t, [VO.seorang - 0.2, VO.round + 0.9], [0, 1], EASE_IN_OUT);
  const inStory = t >= VO.satu1 && t < VO.malam3;
  const actP = tween(t, [VO.jadi6 - 0.1, VO.sempat + 0.2], [0, 1], EASE_IN_OUT);
  const fx = inStory ? lerp(965, 895, walkP) : t >= VO.jadi6 ? lerp(860, 895, actP) : 900;
  const fy = inStory ? lerp(205, 312, walkP) : t >= VO.jadi6 ? lerp(190, 312, actP) : 312;
  const pose = t >= VO.lepas1 && t < VO.tenggelam ? 1 : inStory && t > VO.terapung1 - 0.2 ? 2 : t >= VO.sempat && t < VO.itulah4 ? 3 : t >= VO.bagi && t < VO.habiskan + 0.4 ? 1 : 0;
  const walking = (inStory && walkP > 0 && walkP < 1) || (t >= VO.jadi6 && actP < 1) ? 1 : 0;

  return (
    <svg width={1000} height={900} viewBox="0 0 1000 900" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C38A5E" />
          <stop offset="0.55" stopColor="#A9724A" />
          <stop offset="1" stopColor="#7E4F33" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7EE0EE" />
          <stop offset="0.5" stopColor="#3BA9CC" />
          <stop offset="1" stopColor="#1F6E9C" />
        </linearGradient>
        <linearGradient id="surf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5CC4DE" />
          <stop offset="1" stopColor="#9BE9F2" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8FD67F" />
          <stop offset="1" stopColor="#6CBF5E" />
        </linearGradient>
        <clipPath id="cut">
          <polygon points={CUT} />
        </clipPath>
        <clipPath id="surfClip">
          <polygon points={SURF} />
        </clipPath>
        <clipPath id="lens">
          <circle cx={lensX} cy={lensY} r={112} />
        </clipPath>
      </defs>
      {/* ground shadow */}
      <ellipse cx={500} cy={800} rx={500} ry={40} fill="#0B1E33" opacity={0.25} />
      {/* front face: soil block with cel bands */}
      <path d="M40 330 L960 330 L960 760 Q960 790 930 790 L70 790 Q40 790 40 760 Z" fill="url(#soil)" />
      <path d="M40 700 L960 700 L960 760 Q960 790 930 790 L70 790 Q40 790 40 760 Z" fill="#7A4A30" opacity={0.6} />
      {[[90, 420, 26], [880, 470, 20], [130, 610, 18], [860, 640, 24], [230, 740, 14], [760, 735, 16]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#8C5A3C" opacity={0.55} />
      ))}
      {/* water cross-section */}
      <polygon points={CUT} fill="url(#water)" />
      <g clipPath="url(#cut)">
        {/* light rays */}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${260 + i * 190 + 30 * Math.sin(t * 0.5 + i)} 330 l60 0 l-90 360 l-50 0 Z`} fill="#FFFFFF" opacity={0.07} />
        ))}
        {/* algae */}
        {ALGAE.map(([ax, ay], i) => {
          const bob = 6 * Math.sin(t * 1.1 + i);
          const em = win(t, VO.alga1 - 0.3, VO.itulah1 + 0.3, 0.5, 0.5);
          const sc = 0.8 + 0.5 * em;
          return (
            <g key={i} transform={`translate(${ax} ${ay + bob}) scale(${sc})`} opacity={0.55 + 0.45 * em}>
              <circle cx={-6} cy={0} r={8} fill="#3E9E4E" />
              <circle cx={6} cy={-3} r={7} fill="#57B85F" />
              <circle cx={1} cy={6} r={6} fill="#2F8A43" />
              <circle cx={-2} cy={-5} r={3} fill="#9BE39A" />
            </g>
          );
        })}
        {/* algae make O2 by day / take O2 at night */}
        {ALGAE.map(([ax, ay], i) =>
          [0, 1].map((k) => {
            const day = win(t, VO.alga1, VO.malam2, 0.4, 0.4);
            const night = win(t, VO.guna - 0.3, VO.itulah1 + 0.2, 0.4, 0.4);
            const ph = (t * 0.9 + rnd(i * 3 + k)) % 1;
            const sx = ax + (k ? 18 : -14);
            if (day > 0.01)
              return <circle key={`${i}${k}`} cx={sx + 6 * Math.sin(ph * 6)} cy={ay - 10 - ph * 70} r={4 + 3 * ph} fill="none" stroke="#FFFFFF" strokeWidth={2.2} opacity={day * (1 - ph)} />;
            if (night > 0.01) {
              const dx = (k ? 46 : -46) * (1 - ph), dy = -30 * (1 - ph);
              return <circle key={`${i}${k}`} cx={ax + dx} cy={ay + dy} r={6 * (1 - ph) + 1} fill="#DDF7FF" opacity={night * 0.9 * (1 - ph * 0.6)} />;
            }
            return null;
          }),
        )}
        {/* oxygen bubbles: count follows the concept oxygen level */}
        {Array.from({ length: 30 }, (_, i) => {
          const vis = Math.max(0, Math.min(1, (oxy * 30 - i) / 1.5));
          if (vis <= 0) return null;
          const sp = 40 + rnd(i) * 50;
          const y = 690 - ((t * sp + rnd(i + 40) * 360) % 360);
          const [l, r] = WATER_X(y);
          const x = lerp(l + 20, r - 20, rnd(i + 80)) + 8 * Math.sin(t * 2 + i);
          const rr = 4 + rnd(i + 5) * 7;
          return (
            <g key={i} opacity={vis * 0.85}>
              <circle cx={x} cy={y} r={rr} fill="#E8FBFF" opacity={0.35} stroke="#FFFFFF" strokeWidth={1.6} />
              <circle cx={x - rr * 0.35} cy={y - rr * 0.35} r={rr * 0.28} fill="#FFFFFF" />
            </g>
          );
        })}
        {/* aerator bubble plume */}
        {on &&
          Array.from({ length: 26 }, (_, i) => {
            const y = 660 - ((t * (120 + rnd(i) * 80) + rnd(i + 3) * 320) % 320);
            const x = 300 + rnd(i + 7) * 140 + 10 * Math.sin(t * 3 + i);
            return <circle key={i} cx={x} cy={y} r={3 + rnd(i + 11) * 6} fill="#FFFFFF" opacity={0.75} />;
          })}
        {/* pellets sinking and rotting on the bottom */}
        {bottomVis > 0 &&
          Array.from({ length: 12 }, (_, i) => {
            const st = VO.tenggelam - 0.1 + rnd(i) * 0.6;
            const p = tween(t, [st, st + 1.0], [0, 1], EASE_IN_OUT);
            const x = 400 + rnd(i + 20) * 220 + 8 * Math.sin(p * 9 + i);
            const y = lerp(338, 652 + rnd(i + 30) * 10, p);
            const c = rot > 0 ? `rgb(${Math.round(lerp(165, 92, rot))},${Math.round(lerp(110, 70, rot))},${Math.round(lerp(60, 40, rot))})` : "#A56E3C";
            return (
              <g key={i} opacity={bottomVis}>
                <ellipse cx={x} cy={y} rx={7} ry={5.5} fill={c} />
                <ellipse cx={x - 2} cy={y - 2} rx={2.5} ry={1.6} fill="#FFFFFF" opacity={0.35 * (1 - rot)} />
                {rot > 0.5 && i % 3 === 0 && (
                  <path d={`M${x} ${y - 10} q6 -8 0 -16 q-6 -8 0 -16`} stroke="#7E8B3A" strokeWidth={2.4} fill="none" opacity={(rot - 0.5) * 2 * (1 - ammRise * 0.6)} />
                )}
              </g>
            );
          })}
        {/* feeding: a few pellets at a time, all eaten */}
        {t > VO.bagi - 0.1 &&
          t < VO.panas &&
          [VO.bagi + 0.15, VO.sikitsikit + 0.1, VO.berapa, VO.habiskan - 0.5].map((st, b) =>
            [0, 1, 2].map((k) => {
              const p = tween(t, [st, st + 0.9], [0, 1]);
              const eat = tween(t, [st + 0.8, st + 1.05], [0, 1]);
              if (t < st || eat >= 1) return null;
              const x = 470 + b * 40 + k * 22;
              const y = lerp(336, 420 + k * 12, p);
              return (
                <g key={`${b}${k}`}>
                  <ellipse cx={x} cy={y} rx={7 * (1 - eat)} ry={5.5 * (1 - eat)} fill="#A56E3C" />
                  {eat > 0 && <circle cx={x} cy={y} r={10 + 16 * eat} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={1 - eat} />}
                </g>
              );
            }),
          )}
        {/* fish */}
        {FISH.map((f, i) => {
          const sw = Math.sin(t * 0.55 + f.ph);
          let x = f.x + 70 * sw;
          let y = f.y + 8 * Math.sin(t * 1.3 + f.ph);
          const flip = Math.cos(t * 0.55 + f.ph) < 0;
          // feeding time: fish swim up to the pellets
          const feed = win(t, VO.bagi, VO.panas - 0.2, 0.6, 0.6);
          x = lerp(x, 470 + i * 34, feed * 0.6);
          y = lerp(y, 400 + i * 22, feed * 0.6);
          const gx = 300 + i * 95 + 12 * Math.sin(t * 3 + i);
          const gy = 358 + 6 * Math.sin(t * 5 + i * 2);
          x = lerp(x, gx, gasp);
          y = lerp(y, gy, gasp);
          return <Fish key={i} x={x} y={y} s={f.s} flip={flip && gasp < 0.5} rot={-38 * gasp * (flip && gasp < 0.5 ? -1 : 1)} gasp={gasp} tail={14 * Math.sin(t * (8 + 6 * gasp) + i)} />;
        })}
        {/* gasping mouths: tiny bubbles at the surface */}
        {gasp > 0.3 &&
          FISH.map((_, i) =>
            [0, 1].map((k) => {
              const ph = (t * 1.8 + rnd(i * 2 + k)) % 1;
              return <circle key={`${i}${k}`} cx={318 + i * 95 + 18 + k * 8} cy={335 - ph * 26} r={3 + 2 * ph} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={(gasp - 0.3) * (1 - ph)} />;
            }),
          )}
        {/* floating fish (morning story) */}
        {floatFish > 0 && (
          <g opacity={floatFish}>
            <Fish x={690} y={345 + 3 * Math.sin(t * 1.5)} s={0.82} belly rot={6} />
            <Fish x={770} y={348 + 3 * Math.sin(t * 1.3 + 1)} s={0.7} belly flip rot={-4} />
          </g>
        )}
        {/* ammonia molecules (NH3): visible on screen only as an illustration */}
        {ammRise > 0 && t < VO.panas && (
          <>
            <g opacity={ammFull}>{Array.from({ length: 24 }, (_, i) => <Nh3 key={i} i={i} t={t} p={ammRise} />)}</g>
            <g clipPath="url(#lens)" opacity={lensOn}>
              <circle cx={lensX} cy={lensY} r={112} fill="#E9D8FF" opacity={0.35} />
              {Array.from({ length: 24 }, (_, i) => <Nh3 key={i} i={i} t={t} p={ammRise} />)}
            </g>
          </>
        )}
        {/* glass highlights on the cutaway */}
        <path d="M190 330 L250 330 L330 690 L300 690 Z" fill="#FFFFFF" opacity={0.08} />
        <path d="M680 330 L700 330 L640 690 L630 690 Z" fill="#FFFFFF" opacity={0.1} />
      </g>
      {/* magnifier frame */}
      {lensOn > 0 && t < VO.panas && (
        <g opacity={lensOn}>
          <circle cx={lensX} cy={lensY} r={112} fill="none" stroke="#FFFFFF" strokeWidth={10} />
          <circle cx={lensX} cy={lensY} r={112} fill="none" stroke="#16324F" strokeWidth={3} opacity={0.4} />
          <rect x={lensX + 76} y={lensY + 76} width={22} height={80} rx={10} fill="#FF9F1C" transform={`rotate(-45 ${lensX + 87} ${lensY + 82})`} />
        </g>
      )}
      {/* mud on the bottom */}
      <path d="M300 690 L700 690 L712 662 Q500 648 288 662 Z" fill="#5B4636" />
      <path d="M300 690 L700 690 L706 676 Q500 666 294 676 Z" fill="#4A372A" />
      {/* top face */}
      <polygon points={TOP} fill="url(#grass)" />
      <path d="M110 160 L890 160 L905 196 L95 196 Z" fill="#9FDE8E" opacity={0.6} />
      <polygon points={BANK} fill="#B9825A" />
      <polygon points={SURF} fill="url(#surf)" />
      <g clipPath="url(#surfClip)">
        {[0, 1, 2, 3].map((i) => {
          const ph = (t * 0.25 + i / 4) % 1;
          return <ellipse key={i} cx={500 + 120 * Math.sin(i * 2.1)} cy={250 + 20 * Math.cos(i * 1.7)} rx={40 + ph * 150} ry={8 + ph * 30} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.5 * (1 - ph)} />;
        })}
        {/* pellets on the surface */}
        {surfacePellets > 0 &&
          Array.from({ length: 16 }, (_, i) => {
            const eaten = i < 5 && t > VO.makanan2 + 0.5 + i * 0.12;
            if (eaten) return null;
            return <circle key={i} cx={530 + rnd(i + 60) * 170} cy={232 + rnd(i + 61) * 70} r={6} fill="#A56E3C" opacity={surfacePellets} />;
          })}
        {floatFish > 0 && (
          <g opacity={floatFish}>
            <ellipse cx={700} cy={300} rx={34} ry={9} fill="#E9B7A6" />
            <ellipse cx={765} cy={292} rx={28} ry={8} fill="#E9B7A6" />
          </g>
        )}
      </g>
      {/* thrown pellets arc */}
      {throwP > 0 && throwP < 1 &&
        Array.from({ length: 10 }, (_, i) => {
          const p = Math.min(1, throwP * (1 + rnd(i) * 0.3));
          const x = lerp(880, 540 + rnd(i + 60) * 160, p);
          const y = lerp(210, 240 + rnd(i + 61) * 60, p) - 110 * Math.sin(Math.PI * p);
          return <circle key={i} cx={x} cy={y} r={6} fill="#A56E3C" />;
        })}
      {/* surface edge line on the cut */}
      <path d={`M170 330 ${Array.from({ length: 12 }, (_, i) => `Q${195 + i * 55} ${330 + (i % 2 ? 5 : -5) * Math.sin(t * 2 + i)} ${225 + i * 55} 330`).join(" ")} L830 330`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.85} />
      {/* grass lip on the front edge */}
      <path d="M40 330 L960 330 L960 348 L40 348 Z" fill="#5DB257" />
      {Array.from({ length: 24 }, (_, i) => (
        <circle key={i} cx={40 + i * 40 + 20} cy={348} r={14} fill="#5DB257" />
      ))}
      <path d="M170 330 L830 330 L828 346 L172 346 Z" fill="#3BA9CC" />
      {/* props */}
      <Tree x={150} y={175} t={t} />
      <Hut x={850} y={186} />
      <Kincir x={330} y={262} t={t} on={on} spin={spin} />
      {/* FishSpeak water-quality camera (original product photo, never distorted) */}
      {cam > 0 && (
        <g transform={`translate(60 318) scale(${camPop}) translate(-60 -318)`}>
          <image href={staticFile("cam.png")} x={22} y={78} width={370} height={240} preserveAspectRatio="xMidYMid meet" />
        </g>
      )}
      {scan > 0 && (
        <g opacity={scan}>
          <path d="M350 152 L430 300 L590 300 Z" fill="#00D4EF" opacity={0.18 + 0.06 * Math.sin(t * 4)} />
          {[0, 1, 2].map((i) => {
            const ph = (t * 0.7 + i / 3) % 1;
            return <ellipse key={i} cx={490} cy={300} rx={40 + ph * 160} ry={10 + ph * 38} fill="none" stroke="#00D4EF" strokeWidth={3} opacity={0.8 * (1 - ph)} />;
          })}
        </g>
      )}
      {fVis > 0 && (
        <g opacity={fVis}>
          <Farmer x={fx} y={fy} s={0.92} t={t} pose={pose} walk={walking} flip />
          {t > VO.lepas1 - 0.4 && t < VO.panas && t < VO.korang1 + 99 && (
            <g transform="translate(930 300)">
              <rect x={-18} y={-40} width={36} height={42} rx={8} fill="#E9D3A6" />
              <rect x={-18} y={-40} width={36} height={10} rx={5} fill="#CBB07C" />
            </g>
          )}
        </g>
      )}
      {/* feed bag in the setup */}
      {win(t, VO.kolam1 + 0.3, VO.korang1 + 0.4, 0.4, 0.3) > 0 && (
        <g transform="translate(940 312)" opacity={win(t, VO.kolam1 + 0.3, VO.korang1 + 0.4, 0.4, 0.3)}>
          <rect x={-22} y={-48} width={44} height={50} rx={10} fill="#E9D3A6" />
          <rect x={-22} y={-48} width={44} height={12} rx={6} fill="#CBB07C" />
          <circle cx={0} cy={-18} r={9} fill="#FF9F1C" />
        </g>
      )}
    </svg>
  );
};

/** NH3 molecule (one N, three H). */
const Nh3: React.FC<{ i: number; t: number; p: number }> = ({ i, t, p }) => {
  const sx = 410 + rnd(i + 20) * 220, sy = 650;
  const tx = 280 + rnd(i + 70) * 440, ty = 420 + rnd(i + 71) * 200;
  const x = lerp(sx, tx, p) + 10 * Math.sin(t * 1.4 + i);
  const y = lerp(sy, ty, p) + 8 * Math.cos(t * 1.2 + i);
  const [l, r] = WATER_X(y);
  const cx = Math.max(l + 18, Math.min(r - 18, x));
  return (
    <g transform={`translate(${cx} ${y}) rotate(${t * 30 + i * 40})`}>
      {[0, 120, 240].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <line x1={0} y1={0} x2={0} y2={-17} stroke="#7E57C2" strokeWidth={3} />
          <circle cx={0} cy={-18} r={5.5} fill="#E7DDFB" stroke="#7E57C2" strokeWidth={2} />
        </g>
      ))}
      <circle r={9} fill="#9C6ADE" />
      <circle cx={-3} cy={-3} r={3} fill="#FFFFFF" opacity={0.6} />
    </g>
  );
};
