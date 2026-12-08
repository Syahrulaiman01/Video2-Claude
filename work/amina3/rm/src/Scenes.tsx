// "BEKALAN SEPANJANG HIDUP": scenes 1-7. Absolute time t (seconds on the VO timeline). Timing lives in timing.json.
import React from "react";
import { AbsoluteFill, Img, staticFile, Easing } from "remotion";
import { C, FONT_HEAD, Phone, Sparkle, lin, rand, sp } from "./brand";
import { Book, Calendar, CineBG, Character, Clock, Dust, ExamPaper, Figure, Geo, Glyph, GoldStream, GradCap, Line, Pencil, Star, Sweep, Title, mix } from "./cine";
import T from "./timing.json";

const ease = (x: number) => 1 - Math.pow(1 - x, 3);

// ============ S1 HOOK 0 - 5.58: fly-through montage, freeze, silence, TAPI... ILMU AGAMA? ============
type Obj = { kind: "book" | "num" | "abc" | "pencil" | "star"; x: number; y: number; z0: number; ch?: string; c?: string; r: number };
const OBJS: Obj[] = Array.from({ length: 34 }).map((_, i) => {
  const kinds: Obj["kind"][] = ["book", "num", "abc", "pencil", "star", "num", "abc"];
  const kind = kinds[i % kinds.length];
  return {
    kind, x: (rand(i + 1) - 0.5) * 1500, y: (rand(i + 2) - 0.5) * 2400, z0: rand(i + 3) * 3000, r: (rand(i + 4) - 0.5) * 80,
    ch: kind === "num" ? ["2", "7", "+", "9", "=", "3", "×", "5"][i % 8] : ["A", "B", "C", "a", "Z", "K", "M"][i % 7],
    c: [C.white, C.lav, C.gold, "#f2a1d6"][i % 4],
  };
});
const ObjView: React.FC<{ o: Obj }> = ({ o }) => {
  if (o.kind === "book") return <Book c={o.c === C.gold ? "#fff" : o.c} />;
  if (o.kind === "pencil") return <Pencil />;
  if (o.kind === "star") return <Star c={C.gold} />;
  return <Glyph ch={o.ch!} s={150} c={o.c} />;
};
export const S1: React.FC<{ t: number }> = ({ t }) => {
  const tf = Math.min(t, T.freeze); // everything freezes at the narrator's pause
  const travel = tf * 1250 + tf * tf * 120; // camera flies forward, accelerating
  const dim = lin(t, T.freeze, T.freeze + 0.35, 0, 1, ease);
  const push = lin(t, T.freeze, T.s2, 1, 1.16, Easing.inOut(Easing.quad));
  const ilmu = lin(t, T.ilmu, T.ilmu + 0.5, 0, 1, ease);
  const flash = lin(t, T.freeze, T.freeze + 0.05, 0, 0.35) * lin(t, T.freeze + 0.05, T.freeze + 0.3, 1, 0);
  return (
    <AbsoluteFill style={{ transform: `scale(${push})` }}>
      <CineBG t={tf} light={0.35 * (1 - dim)} spot={[50, 45]} />
      {/* 3D fly-through of school objects */}
      <AbsoluteFill style={{ filter: `brightness(${1 - dim * 0.72}) saturate(${1 - dim * 0.6})` }}>
        {OBJS.map((o, i) => {
          const z = ((o.z0 - travel) % 3000 + 3000) % 3000 + 120; // loops, never behind camera
          const s = 700 / z, op = Math.min(1, (3000 - z) / 600) * Math.min(1, (z - 120) / 200);
          const blur = t < T.freeze ? Math.min(10, s * 3.2) : 0; // motion blur on near objects while moving
          return (
            <div key={i} style={{ position: "absolute", left: 540 + o.x * s, top: 900 + o.y * s, transform: `translate(-50%,-50%) scale(${s}) rotate(${o.r + tf * 30 * (i % 2 ? 1 : -1)}deg)`,
              opacity: op, filter: blur > 0.5 ? `blur(${blur}px)` : undefined, zIndex: Math.round(3000 - z) }}>
              <ObjView o={o} />
            </div>
          );
        }).sort((a, b) => (a.props.style.zIndex as number) - (b.props.style.zIndex as number))}
      </AbsoluteFill>
      {/* ANAK MAKIN PANDAI... oversized, cut in word by word */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 640, textAlign: "center", opacity: 1 - lin(t, T.tapi - 0.05, T.tapi + 0.2, 0, 1) }}>
        <div><Title t={t} at={T.anak} size={190} mode="slam">ANAK</Title></div>
        <div><Title t={t} at={T.makin} size={190} mode="slam" color={C.lav}>MAKIN</Title></div>
        <div><Title t={t} at={T.pandai} size={190} mode="slam" color={C.gold}>PANDAI…</Title></div>
      </div>
      {/* spotlight after the freeze */}
      <AbsoluteFill style={{ background: `radial-gradient(45% 28% at 50% 48%, rgba(255,230,170,${0.16 * ilmu}) 0%, rgba(0,0,0,0) 100%)` }} />
      <Line top={560}><Title t={t} at={T.tapi} size={110} mode="blur" color={C.lav} weight={600} exit={T.s2 - 0.3}>TAPI…</Title></Line>
      <Line top={740}>
        <div style={{ opacity: 1 - lin(t, T.s2 - 0.3, T.s2, 0, 1) }}>
          <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 200, lineHeight: 1, color: C.white, letterSpacing: `${(1 - ilmu) * 0.2}em`, opacity: ilmu,
            transform: `scale(${1.25 - 0.25 * ilmu})`, filter: `blur(${(1 - ilmu) * 14}px)`, textShadow: "0 0 50px rgba(255,211,78,0.35)" }}>ILMU</div>
          <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 200, lineHeight: 1.05, color: C.white, opacity: lin(t, T.ilmu + 0.2, T.ilmu + 0.6, 0, 1),
            transform: `translateY(${(1 - lin(t, T.ilmu + 0.2, T.ilmu + 0.7, 0, 1, ease)) * 60}px)`, textShadow: "0 0 50px rgba(255,211,78,0.35)" }}>
            AGAMA<span style={{ color: C.gold }}>?</span>
          </div>
          <div style={{ height: 8, width: 560 * lin(t, T.ilmu + 0.5, T.ilmu + 1.1, 0, 1, ease), margin: "26px auto 0", borderRadius: 4,
            background: `linear-gradient(90deg, rgba(255,211,78,0), ${C.gold}, rgba(255,211,78,0))` }} />
        </div>
      </Line>
      <AbsoluteFill style={{ background: "#fff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ============ S2 BUSY REALITY 5.58 - 16.96 ============
const MEMBACA = "MEMBACA", MENGIRA = "MENGIRA";
export const S2: React.FC<{ t: number }> = ({ t }) => {
  const [w1, w2, w3] = T.words2;
  // time runs fast in the busy part, then slows right down at "kadang-kadang kita terlupa"
  const speed = t < T.busy ? 1 : t < T.slow ? 1 + lin(t, T.busy, T.slow - 0.3, 0, 3.5) : Math.max(0.12, 4.5 - lin(t, T.slow, T.slow + 0.9, 0, 4.38, ease));
  const warp = t < T.busy ? t - T.s2 : t < T.slow ? (T.busy - T.s2) + (t - T.busy) * 2.6 : (T.busy - T.s2) + (T.slow - T.busy) * 2.6 + (t - T.slow) * 0.3;
  const fadeDark = lin(t, T.slow + 0.2, T.parent, 0, 1, Easing.inOut(Easing.quad));
  const warmK = lin(t, T.parent - 0.2, T.parent + 1.2, 0, 1, ease);
  const camY = lin(t, T.s2, T.slow, 0, -80) + lin(t, T.parent, T.s3, 0, -40);
  return (
    <AbsoluteFill>
      <CineBG t={t} light={0.3 + 0.15 * warmK} warm={warmK * 0.8} spot={[50, 55]} />
      <AbsoluteFill style={{ opacity: 1 - fadeDark, transform: `translateY(${camY}px)` }}>
        <AbsoluteFill style={{ opacity: 1 - lin(t, T.busy - 0.1, T.busy + 0.45, 0, 1) }}>
        {/* MEMBACA: book opens, letters lift off the page */}
        {(() => {
          const k = lin(t, w1 - 0.15, w1 + 0.5, 0, 1, ease), ex = lin(t, w2 - 0.2, w2 + 0.2, 0, 1);
          return (
            <div style={{ position: "absolute", left: 140, top: 520, width: 800, height: 520, opacity: k * (1 - ex * 0.75), transform: `scale(${1 - ex * 0.35}) translate(${ex * -300}px, ${ex * -260}px)` }}>
              <div style={{ position: "absolute", left: 250, top: 260, transform: `perspective(800px) rotateX(${50 - 30 * k}deg) scale(${1.6 + 0.2 * k})` }}><Book /></div>
              <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center" }}>
                {MEMBACA.split("").map((ch, i) => {
                  const kk = lin(t, w1 + i * 0.04, w1 + 0.4 + i * 0.04, 0, 1, ease);
                  return <span key={i} style={{ display: "inline-block", fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 140, color: C.white, opacity: kk,
                    transform: `translateY(${(1 - kk) * 220}px) scale(${0.3 + 0.7 * kk})`, textShadow: "0 12px 40px rgba(0,0,0,0.5)" }}>{ch}</span>;
                })}
              </div>
            </div>
          );
        })()}
        {/* MENGIRA: numbers roll like an odometer, then lock into the word */}
        {(() => {
          const k = lin(t, w2 - 0.1, w2 + 0.45, 0, 1, ease), ex = lin(t, w3 - 0.25, w3 + 0.15, 0, 1);
          return (
            <div style={{ position: "absolute", left: 0, right: 0, top: 720, textAlign: "center", opacity: k * (1 - ex * 0.75), transform: `scale(${1 - ex * 0.35}) translate(${ex * 320}px, ${ex * 10}px)` }}>
              {MENGIRA.split("").map((ch, i) => {
                const lock = t > w2 + 0.1 + i * 0.06;
                const digit = String(Math.floor(rand(i + Math.floor(t * 24)) * 10));
                return <span key={i} style={{ display: "inline-block", width: 112, fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 140, color: lock ? C.gold : C.lav,
                  textShadow: "0 12px 40px rgba(0,0,0,0.5)" }}>{lock ? ch : digit}</span>;
              })}
              <div style={{ marginTop: 10, fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 70, color: "rgba(255,255,255,0.5)", letterSpacing: "0.3em" }}>1 + 2 = 3</div>
            </div>
          );
        })()}
        {/* BAHASA INGGERIS: speech-bubble mask wipe with ABC */}
        {(() => {
          const k = lin(t, w3 - 0.4, w3 + 0.25, 0, 1, ease), ex = lin(t, T.busy, T.busy + 0.4, 0, 1);
          return (
            <div style={{ position: "absolute", left: 120, top: 1080, width: 840, height: 300, opacity: 1 - ex * 0.75, transform: `scale(${1 - ex * 0.3}) translateY(${ex * 260}px)` }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 150, background: "rgba(255,255,255,0.96)", clipPath: `circle(${k * 160}% at 10% 90%)`,
                display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 82, color: C.deep, lineHeight: 1, whiteSpace: "nowrap" }}>BAHASA INGGERIS</div>
                <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 56, color: C.royal, marginTop: 6 }}>A · B · C</div>
              </div>
            </div>
          );
        })()}
        </AbsoluteFill>
        {/* busy routine: clock, calendar pages, schedule chips accelerate */}
        {(() => {
          const k = lin(t, T.busy - 0.2, T.busy + 0.6, 0, 1, ease);
          const pages = T.pages.filter((p) => t >= p).length;
          const hands = warp * 0.8;
          return (
            <>
              <div style={{ position: "absolute", left: 540 - 260, top: 300, opacity: k, transform: `scale(${0.6 + 0.4 * k})` }}>
                <Clock t={t} r={220} hands={hands} ring={0} />
              </div>
              <div style={{ position: "absolute", left: 90, top: 1240, opacity: k, transform: `rotate(-6deg)` }}>
                <div style={{ position: "relative" }}>
                  {[0, 1, 2].map((j) => <div key={j} style={{ position: "absolute", left: j * 8, top: j * 8 }}><Calendar day={12 + pages + (2 - j)} s={1.1} /></div>)}
                  {T.pages.map((p, j) => {
                    const f = lin(t, p, p + 0.4, 0, 1, Easing.in(Easing.quad));
                    return f > 0 && f < 1 ? <div key={j} style={{ position: "absolute", left: 0, top: 0, transformOrigin: "50% 0%", transform: `perspective(600px) rotateX(${f * 120}deg) translate(${f * 200}px, ${f * -80}px)`, opacity: 1 - f }}><Calendar day={12 + j} s={1.1} /></div> : null;
                  })}
                </div>
              </div>
              {["07:30 Sekolah", "14:00 Tuisyen", "17:00 Kerja rumah", "20:00 Mengaji?"].map((s, j) => {
                const kk = lin(t, T.busy + 0.5 + j * 0.35, T.busy + 0.85 + j * 0.35, 0, 1, ease);
                const drift = (warp * 120 + j * 90) % 600;
                return <div key={s} style={{ position: "absolute", left: 470, top: 1250 + j * 92 - (t > T.slow ? 0 : drift * 0.05), padding: "14px 26px", borderRadius: 18,
                  background: j === 3 ? "rgba(255,211,78,0.16)" : "rgba(255,255,255,0.08)", border: `2px solid ${j === 3 ? C.gold : "rgba(196,154,245,0.4)"}`,
                  fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 44, color: j === 3 ? C.gold : C.white, opacity: kk, transform: `translateX(${(1 - kk) * 300}px)` }}>{s}</div>;
              })}
            </>
          );
        })()}
      </AbsoluteFill>
      {/* streak lines while time accelerates */}
      <AbsoluteFill style={{ opacity: lin(t, T.busy + 0.6, T.slow - 0.4, 0, 0.6) * (1 - lin(t, T.slow - 0.3, T.slow + 0.3, 0, 1)) }}>
        {Array.from({ length: 24 }).map((_, i) => <div key={i} style={{ position: "absolute", left: rand(i) * 1080, top: ((rand(i + 9) * 1920 + t * 2600 * (0.5 + rand(i + 3))) % 2200) - 200,
          width: 3, height: 160 + rand(i + 4) * 200, background: "linear-gradient(rgba(196,154,245,0), rgba(196,154,245,0.7))" }} />)}
      </AbsoluteFill>
      {/* warm reveal: parent and child learning together (dignified silhouettes in lamp light) */}
      <ParentChild t={t} k={warmK} />
      <Line top={300}>
        <div><Title t={t} at={T.bersama - 0.25} size={96} mode="rise">BELAJAR AGAMA</Title></div>
        <div><Title t={t} at={T.bersama + 0.1} size={118} mode="rise" color={C.gold} glow>BERSAMA</Title></div>
      </Line>
      <div style={{ position: "absolute", inset: 0, opacity: speed > 99 ? 0 : 0 }} />
    </AbsoluteFill>
  );
};
const ParentChild: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const turn = lin(t, T.parent + 0.6, T.bersama, 0, 1, Easing.inOut(Easing.quad));
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, opacity: k, transform: `scale(${1.08 - 0.08 * k}) translateY(${(1 - k) * 40}px)` }}>
      {/* lamp glow */}
      <div style={{ position: "absolute", left: 540 - 520, top: 640, width: 1040, height: 1040, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,205,120,0.42) 0%, rgba(255,190,100,0.12) 40%, rgba(255,190,100,0) 65%)", opacity: 0.85 + 0.15 * Math.sin(t * 2) }} />
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="rim" x1="0" x2="1"><stop offset="0" stopColor="#1a0a33" /><stop offset="1" stopColor="#2c1450" /></linearGradient>
        </defs>
        {/* floor cushion */}
        <ellipse cx={540} cy={1470} rx={430} ry={46} fill="rgba(10,3,24,0.7)" />
        {/* parent (hijab silhouette), seated */}
        <path d="M250 1470 Q240 1240 330 1160 Q300 1120 300 1060 Q300 960 390 950 Q480 960 480 1060 Q480 1120 452 1160 Q560 1230 560 1470Z" fill="url(#rim)" stroke="rgba(255,205,120,0.65)" strokeWidth={4} />
        {/* child (cap), seated close */}
        <g transform={`rotate(${-4 * turn} 700 1300)`}>
          <path d="M600 1470 Q600 1320 660 1270 Q630 1240 632 1196 Q636 1130 700 1126 Q764 1130 768 1196 Q770 1240 740 1270 Q800 1320 800 1470Z" fill="url(#rim)" stroke="rgba(255,205,120,0.65)" strokeWidth={4} />
          <path d="M640 1170 Q700 1100 760 1170Z" fill="#2c1450" stroke="rgba(255,205,120,0.65)" strokeWidth={3} />
        </g>
        {/* the open book shared between them, glowing */}
        <g transform="translate(560 1330)">
          <path d="M-110 0 Q-55 -26 0 -4 Q55 -26 110 0 L110 40 Q55 18 0 40 Q-55 18 -110 40Z" fill="#fff6dc" />
          <path d="M0 -4 V40" stroke="#c9a24a" strokeWidth={3} />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 560 - 160, top: 1250, width: 320, height: 140, borderRadius: "50%", background: "radial-gradient(rgba(255,230,160,0.6), rgba(255,230,160,0))", filter: "blur(8px)" }} />
      <Dust t={t} amount={0.7 * k} n={30} />
    </div>
  );
};

// ============ S3 EMOTIONAL PEAK 16.96 - 21.52: golden path through life ============
export const S3: React.FC<{ t: number }> = ({ t }) => {
  const p = lin(t, T.s3, T.s4, 0, 1, (x) => x); // slow camera travel
  const grow = lin(t, T.s3, T.s3 + 2.2, 0, 1, ease);
  // path in screen space: from bottom centre to vanishing point at (540, 560)
  const path = (u: number): [number, number] => {
    const y = 1900 - u * 1340, x = 540 + Math.sin(u * 3.2 + 0.6) * 240 * (1 - u);
    return [x, y];
  };
  const camScale = 1 + p * 0.22, camY = p * 120;
  const stages: { kind: "child" | "teen" | "adult" | "elder"; u: number }[] = [{ kind: "child", u: 0.16 }, { kind: "teen", u: 0.42 }, { kind: "adult", u: 0.64 }, { kind: "elder", u: 0.82 }];
  const ilmu = lin(t, T.ilmu3, T.ilmu3 + 0.7, 0, 1, ease), bek = lin(t, T.bekalan, T.bekalan + 0.9, 0, 1, ease);
  return (
    <AbsoluteFill>
      <CineBG t={t} light={0.2 + 0.2 * p} warm={0.4 + 0.4 * bek} spot={[50, 30]} />
      <Geo opacity={0.6 * grow} t={t} scale={1.3} />
      <AbsoluteFill style={{ transform: `scale(${camScale}) translateY(${camY}px)`, transformOrigin: "50% 30%" }}>
        {/* horizon glow */}
        <div style={{ position: "absolute", left: 540 - 500, top: 380, width: 1000, height: 400, borderRadius: "50%",
          background: "radial-gradient(rgba(255,211,78,0.5), rgba(255,211,78,0) 65%)", opacity: 0.4 + 0.6 * bek }} />
        {/* the golden road (drawn progressively) */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs><filter id="pg"><feGaussianBlur stdDeviation={10} /></filter>
            <linearGradient id="road" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor={C.gold} stopOpacity={0.9} /><stop offset="1" stopColor={C.gold} stopOpacity={0.15} /></linearGradient></defs>
          {(() => {
            const pts = Array.from({ length: 60 }).map((_, i) => path((i / 59) * grow));
            const d = "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
            return <>
              <path d={d} stroke={C.gold} strokeWidth={46} fill="none" opacity={0.35} filter="url(#pg)" strokeLinecap="round" />
              <path d={d} stroke="url(#road)" strokeWidth={10} fill="none" strokeLinecap="round" />
            </>;
          })()}
        </svg>
        <GoldStream t={t} pts={path} progress={grow} n={110} spread={34} />
        {/* life stages as silhouettes beside the path, each lit as the light reaches it */}
        {stages.map((s, i) => {
          const [x, y] = path(s.u), lit = lin(t, T.s3 + 0.3 + s.u * 2, T.s3 + 0.9 + s.u * 2, 0, 1);
          const h = 360 * (1 - s.u * 0.72), side = i % 2 ? 1 : -1;
          return (
            <div key={s.kind} style={{ position: "absolute", left: x + side * (70 + 90 * (1 - s.u)) - h * 0.4, top: y - h, opacity: lit, transform: `translateY(${(1 - lit) * 20}px)`,
              filter: `drop-shadow(0 0 ${14 * lit}px rgba(255,211,78,0.8))` }}>
              <Figure kind={s.kind} h={h} />
            </div>
          );
        })}
        {/* quiet symbols of learning along the way: book, prayer mat */}
        {[{ u: 0.28, el: <Book c="#fff6dc" s={0.8} />, side: 1 }, { u: 0.53, el: <PrayerMat />, side: -1 }, { u: 0.73, el: <Book c="#fff6dc" s={0.5} />, side: 1 }].map((s, i) => {
          const [x, y] = path(s.u), lit = lin(t, T.s3 + 0.5 + s.u * 2, T.s3 + 1.1 + s.u * 2, 0, 1);
          const sc = 1 - s.u * 0.6;
          return <div key={i} style={{ position: "absolute", left: x + s.side * 150 * sc - 60, top: y - 60 * sc, opacity: lit * 0.9, transform: `scale(${sc})`,
            filter: "drop-shadow(0 0 16px rgba(255,211,78,0.6))" }}>{s.el}</div>;
        })}
      </AbsoluteFill>
      <Line top={190}>
        <div style={{ opacity: ilmu, letterSpacing: `${0.4 - 0.3 * ilmu}em`, fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 64, color: C.lav }}>ILMU AGAMA</div>
      </Line>
      <Line top={290}>
        {["BEKALAN", "SEPANJANG HIDUP"].map((w, i) => {
          const k = lin(t, T.bekalan + i * 0.35, T.bekalan + 0.9 + i * 0.35, 0, 1, ease);
          return <div key={w} style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: i ? 104 : 150, lineHeight: 1.05, color: C.gold, opacity: k,
            filter: `blur(${(1 - k) * 12}px)`, transform: `scale(${1.1 - 0.1 * k})`, textShadow: `0 0 ${40 + 30 * Math.sin(t * 2)}px rgba(255,211,78,0.55)` }}>{w}</div>;
        })}
      </Line>
    </AbsoluteFill>
  );
};
const PrayerMat: React.FC = () => (
  <svg width={150} height={200} viewBox="0 0 150 200">
    <rect x={5} y={5} width={140} height={190} rx={8} fill="#6b2f8f" stroke={C.gold} strokeWidth={4} />
    <path d="M25 180 V80 Q25 40 75 28 Q125 40 125 80 V180Z" fill="none" stroke={C.gold} strokeWidth={4} />
    <path d="M45 180 V95 Q45 70 75 62 Q105 70 105 95 V180" fill="none" stroke="rgba(255,211,78,0.5)" strokeWidth={3} />
  </svg>
);

// ============ S4 START TODAY 21.52 - 25.3: clock -> golden ring, TAK PERLU TUNGGU -> MULA HARI INI ============
export const S4: React.FC<{ t: number }> = ({ t }) => {
  const enter = lin(t, T.s4, T.s4 + 0.6, 0, 1, ease);
  const ring = lin(t, T.ring, T.ring + 0.6, 0, 1, ease);
  const light = lin(t, T.s4, T.hariIni + 0.6, 0.35, 0.85);
  const hands = (t - T.s4) * 0.7 - ring * 0.2;
  const slam1 = t >= T.tunggu && t < T.tunggu2 ? 1 : 0;
  return (
    <AbsoluteFill>
      <CineBG t={t} light={light} warm={0.3 + 0.6 * ring} spot={[50, 40]} />
      <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 45%, rgba(196,154,245,${0.25 * ring}) 0%, rgba(196,154,245,0) 70%)` }} />
      <div style={{ position: "absolute", left: 540 - 380, top: 940 - 380, opacity: enter, transform: `scale(${(0.8 + 0.2 * enter) * (1 + ring * 0.08)}) rotate(${(1 - enter) * -20}deg)` }}>
        <Clock t={t} r={340} hands={hands} ring={ring} />
      </div>
      {/* golden particles rise once the ring forms */}
      {Array.from({ length: 36 }).map((_, i) => {
        const a = rand(i) * Math.PI * 2, d = 340 + lin(t, T.ring, T.ring + 1.8, 0, 260 + rand(i + 4) * 200, ease);
        return <div key={i} style={{ position: "absolute", left: 540 + Math.cos(a) * d, top: 940 + Math.sin(a) * d - lin(t, T.ring, T.s5, 0, 120), width: 9, height: 9, borderRadius: "50%",
          background: C.gold, boxShadow: `0 0 14px ${C.gold}`, opacity: ring * (1 - lin(t, T.ring + 1.2, T.s5, 0, 1)) }} />;
      })}
      <Line top={240}>
        <div style={{ opacity: 1 - lin(t, T.ring - 0.1, T.ring + 0.2, 0, 1) }}>
          <Title t={t} at={T.s4} size={120} mode="slam">TAK PERLU</Title>
          <div><Title t={t} at={T.tunggu} size={150} mode="slam" color={slam1 ? C.white : C.gold}>TUNGGU</Title></div>
        </div>
      </Line>
      {/* second emphasis underline */}
      <div style={{ position: "absolute", left: 540 - 260, top: 450, width: 520 * lin(t, T.tunggu2 + 0.3, T.tunggu2 + 0.7, 0, 1, ease), height: 10, borderRadius: 5,
        background: C.gold, opacity: 1 - lin(t, T.ring - 0.1, T.ring + 0.2, 0, 1) }} />
      {/* MULA HARI INI inside the golden ring */}
      <div style={{ position: "absolute", left: 540 - 300, top: 940 - 130, width: 600, textAlign: "center" }}>
        <Title t={t} at={T.hariIni - 0.25} size={120} mode="track" color={C.white}>MULA</Title>
        <div><Title t={t} at={T.hariIni} size={120} mode="track" color={C.gold} glow>HARI INI</Title></div>
      </div>
    </AbsoluteFill>
  );
};

// ============ S5 SMALL STEPS 25.3 - 30.94: three features, three different transitions ============
// Mengenal Allah card in screen_kuiz.jpg (fractions of screen width): x 0.038-0.486, y 1.017-1.56
export const S5: React.FC<{ t: number }> = ({ t }) => {
  const [f1, f2, f3] = T.features;
  const PW = 400, PH = Math.round(PW * (2447 / 1159)) * 0.9 + PW * 0.06;
  const intro = lin(t, T.s5, T.s5 + 0.5, 0, 1, ease);
  // phone 1: enters with 3D perspective swing
  const p1 = sp(t, f1 - 0.55, { damping: 18, stiffness: 90 });
  const out1 = lin(t, f2 - 0.25, f2 + 0.15, 0, 1, Easing.in(Easing.cubic));
  const outline = lin(t, f1 + 0.4, f1 + 0.9, 0, 1, ease);
  const q = lin(t, T.quizQ, T.quizQ + 0.45, 0, 1, ease);
  // phone 3: iris reveal + horizontal match-cut from surah list to recitation screen
  const in3 = lin(t, f3 - 0.3, f3 + 0.35, 0, 1, ease);
  const cut = lin(t, T.ayat - 0.15, T.ayat + 0.25, 0, 1, Easing.inOut(Easing.cubic));
  const end3 = lin(t, T.s6 - 0.2, T.s6 + 0.15, 0, 1);
  const solat = lin(t, f2 - 0.1, f2 + 0.5, 0, 1, ease), solatOut = lin(t, f3 - 0.3, f3, 0, 1);
  return (
    <AbsoluteFill>
      <CineBG t={t} light={0.75} warm={0.4} pattern={0.5} spot={[50, 45]} />
      <Line top={240}>
        <div style={{ opacity: intro * (1 - lin(t, f1 - 0.4, f1 - 0.1, 0, 1)), fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 84, color: C.lav }}>Mulakan dengan</div>
        <div style={{ opacity: intro * (1 - lin(t, f1 - 0.4, f1 - 0.1, 0, 1)), fontFamily: FONT_HEAD, fontWeight: 700, fontSize: 120, color: C.gold }}>perkara kecil</div>
      </Line>
      {/* 1 MENGENAL ALLAH: quiz dashboard + example quiz question */}
      <div style={{ position: "absolute", inset: 0, perspective: 1600, opacity: 1 - out1 }}>
        <div style={{ position: "absolute", left: 540 - PW / 2 - 10 - out1 * 600, top: 470 + (1 - p1) * 900,
          transform: `rotateY(${(1 - p1) * -55 + 12 * (1 - outline)}deg) rotateX(${(1 - p1) * 25}deg)`, transformStyle: "preserve-3d" }}>
          <Phone screen="screen_kuiz.jpg" width={PW} glow={false} style={{ position: "relative" }} />
          {/* external golden outline around the Mengenal Allah card (UI untouched) */}
          <div style={{ position: "absolute", left: PW * 0.03 + PW * 0.03 - 8, top: PW * 0.03 + PW * 1.017 - 8, width: PW * 0.448 + 16, height: PW * 0.543 + 16, borderRadius: 26,
            border: `5px solid ${C.gold}`, boxShadow: `0 0 ${30 * outline}px ${C.gold}`, opacity: outline, transform: `scale(${1.15 - 0.15 * outline})` }} />
        </div>
        <div style={{ position: "absolute", left: 600, top: 980, width: 440, opacity: q, transform: `translateX(${(1 - q) * 200}px) rotate(${4 - 4 * q}deg)` }}>
          <Img src={staticFile("img/question.jpg")} style={{ width: 440, borderRadius: 28, boxShadow: "0 30px 70px rgba(0,0,0,0.55), 0 0 0 3px rgba(255,211,78,0.7)" }} />
        </div>
      </div>
      {/* 2 MEMAHAMI SOLAT: (Cikgu Amina "Solat 5 waktu" screen not supplied) abstract prayer composition */}
      <div style={{ position: "absolute", inset: 0, opacity: solat * (1 - solatOut), clipPath: `circle(${solat * 80}% at 50% 55%)` }}>
        <div style={{ position: "absolute", left: 540 - 75, top: 1040 - 100, width: 150, height: 200, transform: `scale(${1.7 + 0.06 * Math.sin(t)})` }}>
          <PrayerMat />
        </div>
        {/* five prayer times as a slow orbit of points of light */}
        {["Subuh", "Zohor", "Asar", "Maghrib", "Isyak"].map((n, i) => {
          const a = -Math.PI / 2 + (i - 2) * 0.55, k = lin(t, f2 + 0.15 + i * 0.12, f2 + 0.45 + i * 0.12, 0, 1, ease);
          const x = 540 + Math.cos(a) * 400, y = 1040 + Math.sin(a) * 400;
          return <div key={n} style={{ position: "absolute", left: x - 100, top: y - 20, width: 200, textAlign: "center", opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
            <div style={{ width: 26, height: 26, borderRadius: "50%", margin: "0 auto 10px", background: C.gold, boxShadow: `0 0 26px ${C.gold}` }} />
            <div style={{ fontFamily: FONT_HEAD, fontWeight: 600, fontSize: 40, color: C.white }}>{n}</div>
          </div>;
        })}
        {/* focus ring */}
        <div style={{ position: "absolute", left: 540 - 250, top: 1040 - 250, width: 500, height: 500, borderRadius: "50%", border: `4px solid ${C.gold}`,
          opacity: 0.7 * lin(t, T.focus - 0.2, T.focus + 0.2, 0, 1), transform: `scale(${1 + 0.05 * Math.sin(t * 4)})`, boxShadow: `0 0 40px rgba(255,211,78,0.4)` }} />
      </div>
      {/* 3 MEMBACA AL-QURAN: surah list -> recitation learning, mic + waveform outside the phone */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - end3, clipPath: `inset(${(1 - in3) * 50}% 0 ${(1 - in3) * 50}% 0)` }}>
        <div style={{ position: "absolute", left: 540 - PW / 2 - 10, top: 470, width: PW + PW * 0.06, height: PH, overflow: "hidden", borderRadius: PW * 0.14 }}>
          <div style={{ position: "absolute", left: -cut * (PW + 40), top: 0 }}><Phone screen="screen_quran.jpg" width={PW} glow={false} style={{ position: "relative" }} /></div>
          <div style={{ position: "absolute", left: (1 - cut) * (PW + 40), top: 0 }}><Phone screen="screen_ayat.jpg" width={PW} glow={false} style={{ position: "relative" }} /></div>
        </div>
        <div style={{ position: "absolute", left: 540 - PW / 2 - 14, top: 466, width: PW + PW * 0.06 + 8, height: PH + 8, borderRadius: PW * 0.15, border: "3px solid rgba(255,211,78,0.6)",
          boxShadow: "0 0 70px rgba(196,154,245,0.5)" }} />
        {(() => {
          const k = lin(t, T.ayat + 0.1, T.ayat + 0.5, 0, 1, ease);
          return <>
            <div style={{ position: "absolute", left: 60, top: 1000, width: 130, height: 130, borderRadius: "50%", opacity: k, transform: `scale(${0.5 + 0.5 * k})`,
              background: `linear-gradient(140deg, ${C.lav}, ${C.royal})`, boxShadow: `0 0 0 ${12 + Math.sin(t * 7) * 6}px rgba(196,154,245,0.25)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width={60} height={76} viewBox="0 0 80 100"><rect x={22} y={4} width={36} height={60} rx={18} fill="#fff" /><path d="M10 46 Q10 78 40 78 Q70 78 70 46" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /><path d="M40 78 V96" stroke="#fff" strokeWidth={7} strokeLinecap="round" /></svg>
            </div>
            <div style={{ position: "absolute", left: 790, top: 980, display: "flex", gap: 7, alignItems: "center", height: 170, opacity: k }}>
              {Array.from({ length: 11 }).map((_, i) => <div key={i} style={{ width: 11, borderRadius: 6, background: i % 3 ? C.lav : C.gold,
                height: 20 + 120 * Math.abs(Math.sin(t * 5 + i * 0.8)) * (0.5 + 0.5 * rand(i)) }} />)}
            </div>
          </>;
        })()}
      </div>
      {/* headlines: one each, different entrances */}
      <Line top={240}><Title t={t} at={f1 - 0.1} exit={f2 - 0.3} size={98} mode="rise">MENGENAL ALLAH</Title></Line>
      <Line top={240}><Title t={t} at={f2 - 0.05} exit={f3 - 0.35} size={98} mode="blur" color={C.gold}>MEMAHAMI SOLAT</Title></Line>
      <Line top={240}><Title t={t} at={f3 - 0.05} exit={T.s6 - 0.3} size={90} mode="track">MEMBACA AL-QURAN</Title></Line>
    </AbsoluteFill>
  );
};

// ============ S6 AMINA REVEAL 30.94 - 34.68 ============
export const S6: React.FC<{ t: number }> = ({ t }) => {
  const ph = sp(t, T.s6, { damping: 18, stiffness: 80 });
  const sweep = lin(t, T.s6 + 0.5, T.s6 + 1.4, 0, 1, Easing.inOut(Easing.quad));
  const am = sp(t, T.amina, { damping: 18, stiffness: 90 });
  const no = sp(t, T.noori, { damping: 8, stiffness: 140, mass: 0.9 });
  const jr = lin(t, T.journey, T.journey + 0.5, 0, 1, ease);
  const stageLit = Math.floor(lin(t, T.journey + 0.3, T.mula + 0.2, 0, 6, (x) => x));
  const PW = 400;
  return (
    <AbsoluteFill>
      <CineBG t={t} light={0.95} warm={0.6} spot={[50, 40]} />
      <AbsoluteFill style={{ background: "radial-gradient(80% 50% at 50% 100%, rgba(196,154,245,0.35) 0%, rgba(196,154,245,0) 70%)" }} />
      <div style={{ position: "absolute", inset: 0, perspective: 1800 }}>
        <div style={{ position: "absolute", left: 540 - PW / 2 - 12, top: 470 + (1 - ph) * 140, opacity: Math.min(1, ph * 1.6),
          transform: `rotateY(${(1 - ph) * 30 + Math.sin(t * 0.8) * 4}deg) scale(${0.85 + 0.15 * ph})` }}>
          <div style={{ position: "relative" }}>
            <Phone screen="screen_home.jpg" width={PW} style={{ position: "relative" }} />
            <Sweep k={sweep} w={PW * 1.06} h={PW * 2.0} radius={PW * 0.14} />
          </div>
        </div>
      </div>
      {/* Cikgu Amina enters from the left, Noori bounces in on the right */}
      <Character src="amina_model.png" h={560} fade style={{ left: -60, top: 1000, opacity: Math.min(1, am * 2), transform: `translateX(${(1 - am) * -400}px)` }} />
      <Character src="noori_model.png" h={300} style={{ left: 790, top: 1020, opacity: Math.min(1, no * 2),
        transform: `translateX(${(1 - Math.min(1, no)) * 300}px) translateY(${-Math.abs(Math.sin(no * Math.PI)) * 50 + Math.sin(t * 2.4) * 8}px)` }} />
      {/* real growth journey strip from the app, lifted out and lit stage by stage */}
      <div style={{ position: "absolute", left: 60, top: 1330, width: 960, opacity: jr, transform: `translateY(${(1 - jr) * 60}px)` }}>
        <div style={{ position: "relative", borderRadius: 24, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5), 0 0 0 3px rgba(255,211,78,0.6)" }}>
          <Img src={staticFile("img/journey.jpg")} style={{ width: 960, display: "block" }} />
        </div>
        {[124, 287, 452, 616, 779, 943].map((x, i) => (
          <div key={i} style={{ position: "absolute", left: x * (960 / 1069) - 58, top: 60 * (960 / 1069) - 58, width: 116, height: 116, borderRadius: "50%",
            border: `4px solid ${C.gold}`, opacity: i === stageLit ? 1 : 0, boxShadow: `0 0 30px ${C.gold}` }} />
        ))}
      </div>
      {[[880, 520, 50], [190, 560, 40], [930, 920, 34]].map(([x, y, s], i) => <Sparkle key={i} x={x} y={y} size={s} rot={t * 40 + i * 30} opacity={ph * (0.5 + 0.5 * Math.sin(t * 3 + i))} />)}
      <Line top={190}>
        <div><Title t={t} at={T.mula - 0.2} size={92} mode="rise">MULA BERSAMA</Title></div>
        <div><Title t={t} at={T.mula + 0.1} size={128} mode="rise" color={C.gold} glow>AMINA</Title></div>
      </Line>
    </AbsoluteFill>
  );
};

// ============ S7 CLOSING 34.68 - 41.6: academic objects dissolve into the lifelong path ============
export const S7: React.FC<{ t: number }> = ({ t }) => {
  const enter = lin(t, T.s7, T.s7 + 0.8, 0, 1, ease);
  const dis = lin(t, T.dissolve, T.kehidupan + 0.6, 0, 1, Easing.inOut(Easing.quad));
  const path = lin(t, T.kehidupan - 0.2, T.kehidupan + 1.4, 0, 1, ease);
  const push = lin(t, T.s7, T.outro, 1, 1.12, (x) => x);
  const fall = (i: number) => rand(i + 30);
  const objs: { el: React.ReactNode; x: number; y: number; r: number }[] = [
    { el: <ExamPaper s={1.3} />, x: 400, y: 640, r: -6 },
    { el: <GradCap s={1.4} />, x: 700, y: 540, r: 10 },
    { el: <Star s={1.2} />, x: 220, y: 560, r: 0 },
    { el: <Star s={0.8} />, x: 860, y: 900, r: 0 },
    { el: <Star s={0.9} />, x: 180, y: 1000, r: 0 },
  ];
  const pathPts = (u: number): [number, number] => [540 + Math.sin(u * 5) * 180 * (1 - u * 0.6), 1800 - u * 860];
  return (
    <AbsoluteFill style={{ transform: `scale(${push})` }}>
      <CineBG t={t} light={0.55 + 0.25 * path} warm={0.3 + 0.6 * path} spot={[50, 40]} />
      {objs.map((o, i) => (
        <div key={i} style={{ position: "absolute", left: o.x, top: o.y + Math.sin(t * 1.2 + i) * 14 - (1 - enter) * -80, opacity: enter * (1 - dis),
          transform: `translate(-50%,-50%) rotate(${o.r + Math.sin(t + i) * 4}deg) scale(${1 - dis * 0.3})`, filter: `blur(${dis * 6}px)` }}>{o.el}</div>
      ))}
      {/* dissolve: each object sheds golden particles that drift down into the path */}
      {Array.from({ length: 120 }).map((_, i) => {
        const src = objs[i % objs.length], u = (i % 40) / 40;
        const [tx, ty] = pathPts(u), k = lin(t, T.dissolve + fall(i) * 0.5, T.kehidupan + 0.6 + fall(i) * 0.4, 0, 1, Easing.inOut(Easing.cubic));
        if (k <= 0) return null;
        const x = src.x + (rand(i) - 0.5) * 160 + (tx - src.x) * k, y = src.y + (rand(i + 5) - 0.5) * 160 + (ty - src.y) * k;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 8, height: 8, borderRadius: "50%", background: C.gold, boxShadow: `0 0 16px ${C.gold}`, opacity: Math.min(1, k * 4) * (1 - path * 0.6) }} />;
      })}
      {/* the continuous glowing path of lifelong learning */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: path }}>
        <defs><filter id="pg7"><feGaussianBlur stdDeviation={12} /></filter></defs>
        {(() => {
          const d = "M" + Array.from({ length: 50 }).map((_, i) => pathPts((i / 49) * path).map((v) => v.toFixed(1)).join(" ")).join(" L");
          return <><path d={d} stroke={C.gold} strokeWidth={50} fill="none" opacity={0.35} filter="url(#pg7)" strokeLinecap="round" /><path d={d} stroke={C.gold} strokeWidth={9} fill="none" strokeLinecap="round" /></>;
        })()}
      </svg>
      <GoldStream t={t} pts={pathPts} progress={path} n={70} spread={30} />
      <Line top={1160}>
        <div style={{ opacity: 1 - lin(t, T.dissolve, T.dissolve + 0.4, 0, 1) }}>
          <div><Title t={t} at={T.bukan} size={80} mode="track" color={C.lav} weight={600}>BUKAN SEKADAR</Title></div>
          <div><Title t={t} at={T.lulus} size={88} mode="rise">LULUS PEPERIKSAAN</Title></div>
        </div>
      </Line>
      <Line top={330}>
        {["UNTUK", "MENJALANI", "KEHIDUPAN"].map((w, i) => {
          const at = T.kehidupan + [0, 0.56, 1.36][i], k = lin(t, at, at + 0.6, 0, 1, ease);
          return <div key={w} style={{ fontFamily: FONT_HEAD, fontWeight: 700, fontSize: i === 2 ? 150 : 104, lineHeight: 1.08, color: i === 2 ? C.gold : C.white, opacity: k,
            filter: `blur(${(1 - k) * 10}px)`, transform: `translateY(${(1 - k) * 30}px)`, textShadow: i === 2 ? `0 0 ${50 + 20 * Math.sin(t * 2)}px rgba(255,211,78,0.55)` : "0 10px 40px rgba(0,0,0,0.5)" }}>{w}</div>;
        })}
      </Line>
    </AbsoluteFill>
  );
};
export { mix };
