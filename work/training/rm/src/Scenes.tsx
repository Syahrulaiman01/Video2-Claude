// SANTUY BC Training Session promo (9:16). Every cue comes from timing.json (voice-over word times).
import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile } from "remotion";
import { C, BODY, DISPLAY, W, H, FPS, lin, sp, EO, EI, EIO, rand } from "./brand";
import { Text3D, Reveal, LogoBadge, Panel, Tag, Kicker, Sweep, fitSize } from "./kit";
import TT from "./timing.json";

type P = { t: number };
const CX = W / 2;

// ---------- shared helpers ----------
export const Cam: React.FC<{ t: number; a: number; b: number; zoom?: number; children: React.ReactNode }> = ({ t, a, b, zoom = 0.035, children }) => {
  const s = lin(t, a, b, 1, 1 + zoom, (x) => x);
  return <AbsoluteFill style={{ transform: `scale(${s})` }}>{children}</AbsoluteFill>;
};
export const Abs: React.FC<{ y: number; x?: number; w?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ x = CX, y, w = W, children, style }) => (
  <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, display: "flex", flexDirection: "column", alignItems: "center", ...style }}>{children}</div>
);
export const Line: React.FC<{ t: number; at: number; x: number; y: number; w: number; h?: number; color?: string; from?: "left" | "right" }> = ({ t, at, x, y, w, h = 4, color = C.pink, from = "left" }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: color, transform: `scaleX(${lin(t, at, at + 0.6, 0, 1)})`,
    transformOrigin: from === "left" ? "0 50%" : "100% 50%", boxShadow: `0 0 18px ${color}` }} />
);
const Slab: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; from: "left" | "right" | "top" | "bottom"; bg: string; skew?: number; o?: number }> = ({ t, at, x, y, w, h, from, bg, skew = -10, o = 1 }) => {
  const k = 1 - lin(t, at, at + 0.75, 0, 1);
  const dx = from === "left" ? -k * (x + w + 300) : from === "right" ? k * (W - x + 300) : 0;
  const dy = from === "top" ? -k * (y + h + 300) : from === "bottom" ? k * (H - y + 300) : 0;
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: bg, opacity: o, transform: `translate(${dx}px, ${dy}px) skewY(${skew}deg)` }} />;
};

// ===================== SCENE 1: scroll-stopping opening =====================
export const S1: React.FC<P> = ({ t }) => {
  const punch = 1 + (1 - sp(t, TT.levelUp, { damping: 15, stiffness: 170 })) * 0.25;
  const glowPulse = lin(t, TT.sessionSay, TT.sessionSay + 0.4, 1, 0, EO) * (t > TT.sessionSay ? 1 : 0);
  return (
    <Cam t={t} a={0} b={TT.S2} zoom={0.06}>
      <Slab t={t} at={0.0} x={-120} y={360} w={1320} h={520} from="left" bg={`linear-gradient(120deg, rgba(115,40,188,0.85), rgba(58,18,102,0.7) 60%, rgba(16,16,20,0))`} />
      <Slab t={t} at={0.08} x={-120} y={900} w={1320} h={520} from="right" bg={`linear-gradient(240deg, rgba(244,59,155,0.55), rgba(58,18,102,0.45) 55%, rgba(16,16,20,0))`} />
      <Slab t={t} at={0.12} x={60} y={330} w={420} h={14} from="left" bg={C.pink} />
      <Slab t={t} at={0.18} x={600} y={1470} w={420} h={14} from="right" bg={C.pink} />
      <Slab t={t} at={0.22} x={820} y={180} w={10} h={520} from="top" bg={C.white} o={0.5} />
      <Slab t={t} at={0.26} x={250} y={1300} w={10} h={520} from="bottom" bg={C.violet} />
      <Abs y={410}>
        <div style={{ transform: `scale(${punch})` }}>
          <Reveal t={t} at={TT.levelUp} dur={0.4}><Text3D size={230} spacing={0.02}>Level Up</Text3D></Reveal>
        </div>
        <Reveal t={t} at={TT.yourGame} dur={0.4} dir="left"><Text3D size={150} pinkExtrude spacing={0.03} color={C.white}>Your Game</Text3D></Reveal>
      </Abs>
      <Abs y={930}>
        <Reveal t={t} at={TT.session} dur={0.45} dir="left"><Tag size={58} upper={false}>SANTUY BC</Tag></Reveal>
        <div style={{ height: 22 }} />
        <Reveal t={t} at={TT.session + 0.15} dur={0.5}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", filter: `drop-shadow(0 0 ${30 * glowPulse}px rgba(244,59,155,0.9))` }}>
            <Text3D size={170} spacing={0.02}>Training</Text3D>
            <Text3D size={170} spacing={0.02} style={{ marginTop: -6 }}>Session</Text3D>
          </div>
        </Reveal>
      </Abs>
    </Cam>
  );
};

// ===================== SCENE 2: coach introduction =====================
const CoachPhoto: React.FC<{ t: number; at: number; width: number; x: number; y: number; drift?: number }> = ({ t, at, width, x, y, drift = 40 }) => {
  const k = sp(t, at, { damping: 22, stiffness: 110 });
  const o = lin(t, at, at + 0.3, 0, 1);
  const py = (1 - k) * 160 - lin(t, at, at + 6, 0, drift, (x) => x);
  return (
    <div style={{ position: "absolute", left: x, top: y, width, opacity: o, transform: `translateY(${py}px) scale(${0.94 + 0.06 * k})`, transformOrigin: "50% 100%" }}>
      <Img src={staticFile("img/coaches_cut.png")} style={{ width: "100%", display: "block", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.6)) drop-shadow(0 0 30px rgba(115,40,188,0.35))" }} />
    </div>
  );
};
const NamePlate: React.FC<{ t: number; at: number; x: number; y: number; name: string; from: "left" | "right" }> = ({ t, at, x, y, name, from }) => {
  const k = lin(t, at, at + 0.5, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${(1 - k) * (from === "left" ? -600 : 600)}px)`, opacity: Math.min(1, k * 3) }}>
      <div style={{ position: "relative", padding: "14px 34px 10px" }}>
        <div style={{ position: "absolute", inset: 0, transform: "skewX(-14deg)", background: `linear-gradient(100deg, ${C.pink}, #C42A85)`, boxShadow: "0 16px 40px rgba(0,0,0,0.55)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: -10, height: 8, transform: "skewX(-14deg)", background: C.violet }} />
        <div style={{ position: "relative", fontFamily: BODY, fontWeight: 800, fontSize: 22, letterSpacing: "0.3em", color: "rgba(255,255,255,0.85)" }}>COACH</div>
        <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic", fontSize: 76, lineHeight: 0.95, color: C.white, letterSpacing: "0.03em" }}>{name}</div>
        <Sweep t={t} at={at + 0.4} strength={0.3} />
      </div>
    </div>
  );
};
export const S2: React.FC<P> = ({ t }) => {
  const a = TT.S2;
  const bgShift = lin(t, a, TT.S3, 0, -60, (x) => x);
  return (
    <Cam t={t} a={a} b={TT.S3} zoom={0.04}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${bgShift}px)` }}>
        <Slab t={t} at={a} x={-150} y={520} w={1380} h={620} from="left" bg={`linear-gradient(120deg, rgba(115,40,188,0.9), rgba(58,18,102,0.6) 60%, rgba(16,16,20,0))`} />
        <Slab t={t} at={a + 0.08} x={-150} y={1010} w={1380} h={300} from="right" bg={`linear-gradient(240deg, rgba(244,59,155,0.6), rgba(58,18,102,0.3) 60%, rgba(16,16,20,0))`} />
        {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 120 + i * 330, top: 260, width: 4, height: 1300, opacity: 0.18, background: `linear-gradient(180deg, rgba(255,255,255,0), ${C.white}, rgba(255,255,255,0))`, transform: "skewX(-14deg)" }} />)}
      </div>
      <Abs y={170}>
        <Reveal t={t} at={a + 0.1}><Kicker size={30} color={C.white}>Train With</Kicker></Reveal>
        <div style={{ height: 8 }} />
        <Reveal t={t} at={a + 0.2}><Text3D size={120} spacing={0.02}>Your Coaches</Text3D></Reveal>
      </Abs>
      <CoachPhoto t={t} at={TT.coach} width={1000} x={40} y={430} />
      <NamePlate t={t} at={TT.reez} x={70} y={1430} name="REEZ" from="left" />
      <NamePlate t={t} at={TT.loso} x={600} y={1430} name="LOSO" from="right" />
    </Cam>
  );
};

// ===================== SCENE 3: training details =====================
const ICONS: Record<string, React.ReactNode> = {
  day: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  date: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M8 14h3v3H8z" /></>,
  time: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  duration: <><path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9" /></>,
  venue: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
};
const InfoPanel: React.FC<{ t: number; at: number; y: number; h?: number; label: string; icon: string; children: React.ReactNode; from: "left" | "right" }> = ({ t, at, y, h = 170, label, icon, children, from }) => (
  <Panel x={90} y={y} w={900} h={h} t={t} at={at} from={from} skew={-6} edge={icon === "venue" ? C.violet : C.pink}>
    <div style={{ position: "absolute", left: 50, top: 0, bottom: 0, display: "flex", alignItems: "center", gap: 34 }}>
      <div style={{ width: 92, height: 92, borderRadius: "50%", background: C.pink, display: "flex", alignItems: "center", justifyContent: "center", flex: "none",
        boxShadow: "0 0 24px rgba(244,59,155,0.55)", transform: `scale(${sp(t, at + 0.2)})` }}>
        <svg width="50" height="50" viewBox="0 0 24 24" style={{ stroke: C.white, strokeWidth: 2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" }}>{ICONS[icon]}</svg>
      </div>
      <div>
        <Kicker size={24} color={C.pinkHot}>{label}</Kicker>
        <div style={{ height: 8 }} />
        <Reveal t={t} at={at + 0.15} dir="left" pad={16}>{children}</Reveal>
      </div>
    </div>
  </Panel>
);
export const S3: React.FC<P> = ({ t }) => {
  const a = TT.S3;
  const timeStr = t < TT.timeEnd ? "10:00 PM –" : "10:00 PM – 12:00 AM";
  return (
    <Cam t={t} a={a} b={TT.S4} zoom={0.025}>
      <Abs y={150}>
        <Reveal t={t} at={TT.details}><Kicker size={30} color={C.white}>Training Session</Kicker></Reveal>
        <div style={{ height: 10 }} />
        <Reveal t={t} at={TT.details + 0.15}><Text3D size={116} spacing={0.02}>Session Details</Text3D></Reveal>
      </Abs>
      <Line t={t} at={TT.details + 0.3} x={CX - 70} y={350} w={140} h={5} />
      <InfoPanel t={t} at={TT.day} y={400} label="Day" icon="day" from="left"><Text3D size={86} depth={4}>Tuesday</Text3D></InfoPanel>
      <InfoPanel t={t} at={TT.date} y={595} label="Date" icon="date" from="right"><Text3D size={86} depth={4}>22 December 2026</Text3D></InfoPanel>
      <InfoPanel t={t} at={TT.time} y={790} label="Time" icon="time" from="left"><Text3D size={76} depth={4}>{timeStr}</Text3D></InfoPanel>
      <InfoPanel t={t} at={TT.duration} y={985} label="Duration" icon="duration" from="right"><Text3D size={86} depth={4}>2 Hours</Text3D></InfoPanel>
      <InfoPanel t={t} at={TT.venue} y={1180} h={250} label="Venue" icon="venue" from="left">
        <Text3D size={70} depth={4}>TLKB Metropolitan</Text3D>
        <div style={{ height: 8 }} />
        <div style={{ opacity: lin(t, TT.venue2, TT.venue2 + 0.3, 0, 1) }}>
          <Text3D size={58} depth={3} weight={800} color={C.pinkHot}>Kepong</Text3D>
        </div>
      </InfoPanel>
    </Cam>
  );
};

// ===================== SCENE 4: training montage (landscape windows) =====================
export type Clip = { src: string; at: number; len: number };
export const FootageWindow: React.FC<{ t: number; x: number; y: number; w: number; enter: number; clips: Clip[]; from: "left" | "right" }> = ({ t, x, y, w, enter, clips, from }) => {
  const h = Math.round(w * 9 / 16);
  const k = lin(t, enter, enter + 0.55, 0, 1);
  const dx = (1 - k) * (from === "left" ? -1300 : 1300);
  const idx = clips.reduce((acc, c, i) => (t >= c.at ? i : acc), 0);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `translateX(${dx}px)` }}>
      <div style={{ position: "absolute", inset: -7, background: `linear-gradient(135deg, ${C.pink}, ${C.violet} 60%, ${C.purple})`, borderRadius: 18,
        boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 40px rgba(244,59,155,0.25)" }} />
      <div style={{ position: "absolute", inset: 0, borderRadius: 12, overflow: "hidden", background: C.black }}>
        {clips.map((c, i) => {
          const from_ = Math.round(c.at * FPS);
          const dur = Math.round(c.len * FPS);
          if (Math.abs(i - idx) > 1) return null;
          const lt = t - c.at;
          const zoom = 1.04 + 0.06 * Math.min(1, Math.max(0, lt / c.len));
          const wipe = i === 0 ? 100 : lin(t, c.at, c.at + 0.28, 0, 100, EIO);
          return (
            <Sequence key={i} from={from_} durationInFrames={dur} layout="none">
              <div style={{ position: "absolute", inset: 0, clipPath: `polygon(${100 - wipe * 1.3}% 0, 100% 0, 100% 100%, ${100 - wipe * 1.3 - 12}% 100%)` }}>
                <OffthreadVideo src={staticFile(`clips/${c.src}.mp4`)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
              </div>
            </Sequence>
          );
        })}
        <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 80px rgba(16,16,20,0.55)", pointerEvents: "none" }} />
        {clips.map((c, i) => <Flash key={i} t={t} at={c.at} />)}
      </div>
      {/* corner brackets */}
      {[[0, 0], [1, 0], [0, 1], [1, 1]].map(([cx, cy], i) => (
        <div key={i} style={{ position: "absolute", left: cx ? w - 46 : -22, top: cy ? h - 46 : -22, width: 68, height: 68,
          borderLeft: cx ? undefined : `6px solid ${C.white}`, borderRight: cx ? `6px solid ${C.white}` : undefined,
          borderTop: cy ? undefined : `6px solid ${C.white}`, borderBottom: cy ? `6px solid ${C.white}` : undefined, opacity: 0.9 }} />
      ))}
    </div>
  );
};
const Flash: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const o = t >= at ? lin(t, at, at + 0.22, 0.45, 0, EO) : 0;
  return o > 0 ? <div style={{ position: "absolute", inset: 0, background: C.white, opacity: o, mixBlendMode: "overlay" }} /> : null;
};
const HEADS = [
  { at: TT.tech, small: "Improve Your", big: "Technique" },
  { at: TT.foot, small: "Master Your", big: "Footwork" },
  { at: TT.conf, small: "Build Your", big: "Confidence" },
];
export const S4: React.FC<P> = ({ t }) => {
  const a = TT.S4, b = TT.S5;
  const cur = HEADS.reduce((acc, h, i) => (t >= h.at ? i : acc), 0);
  const st = 0.12; // bottom window cuts a beat after the top one
  const top: Clip[] = [{ src: "tech_a", at: TT.tech - 0.1, len: 2.3 }, { src: "foot_a", at: TT.foot, len: 1.8 }, { src: "conf_a", at: TT.conf, len: 1.7 }, { src: "conf_b", at: TT.confMid, len: 1.8 }];
  const bot: Clip[] = [{ src: "tech_b", at: TT.tech - 0.1 + st, len: 2.3 }, { src: "foot_b", at: TT.foot + st, len: 1.8 }, { src: "conf_c", at: TT.conf + st, len: 1.7 }, { src: "conf_d", at: TT.confMid + st, len: 1.8 }];
  return (
    <Cam t={t} a={a} b={b} zoom={0.02}>
      <Slab t={t} at={a} x={-150} y={430} w={1380} h={1180} from="left" bg={`linear-gradient(160deg, rgba(115,40,188,0.55), rgba(58,18,102,0.35) 50%, rgba(244,59,155,0.25))`} />
      {/* headline swaps on each VO phrase */}
      <div style={{ position: "absolute", left: 0, top: 150, width: W, height: 260 }}>
        {HEADS.map((h, i) => {
          const end = i < HEADS.length - 1 ? HEADS[i + 1].at : b + 1;
          if (t < h.at - 0.05 || t > end + 0.05) return null;
          return (
            <div key={i} style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Reveal t={t} at={h.at} dur={0.35} out={end - 0.2} outDur={0.2} dir="left" pad={10}><Kicker size={40} color={C.white}>{h.small}</Kicker></Reveal>
              <div style={{ height: 6 }} />
              <Reveal t={t} at={h.at + 0.06} dur={0.4} out={end - 0.18} outDur={0.2} pad={20}><Text3D size={fitSize([h.big], 960, 168)} pinkExtrude spacing={0.02}>{h.big}</Text3D></Reveal>
            </div>
          );
        })}
      </div>
      <FootageWindow t={t} x={70} y={470} w={940} enter={a + 0.05} clips={top} from="left" />
      <FootageWindow t={t} x={70} y={1040} w={940} enter={a + 0.15} clips={bot} from="right" />
      {/* progress chips */}
      <div style={{ position: "absolute", left: 0, width: W, top: 1640, display: "flex", justifyContent: "center", gap: 16, opacity: lin(t, a + 0.3, a + 0.6, 0, 1) }}>
        {["Technique", "Footwork", "Confidence"].map((s, i) => (
          <div key={i} style={{ position: "relative", padding: "8px 24px" }}>
            <div style={{ position: "absolute", inset: 0, transform: "skewX(-14deg)", background: i === cur ? C.pink : "rgba(255,255,255,0.08)", border: i === cur ? undefined : "2px solid rgba(255,255,255,0.25)" }} />
            <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontStyle: "italic", fontSize: 32, letterSpacing: "0.08em", color: i === cur ? C.white : "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>{s}</div>
          </div>
        ))}
      </div>
    </Cam>
  );
};

// ===================== SCENE 5: fees + jersey showcase =====================
export const S5: React.FC<P> = ({ t }) => {
  const a = TT.S5;
  const jk = sp(t, TT.jersey, { damping: 18, stiffness: 110 });
  const jo = lin(t, TT.jersey, TT.jersey + 0.3, 0, 1);
  const move = lin(t, TT.jersey - 0.25, TT.jersey + 0.35, 0, 1, EIO); // RM20 card drops to make room for the jersey
  const c20y = 640 + (1150 - 640) * move;
  const c20s = 1.12 - 0.12 * move;
  const pop20 = sp(t, TT.rm20, { damping: 12, stiffness: 170 });
  const pop25 = sp(t, TT.rm25, { damping: 14, stiffness: 170 });
  return (
    <Cam t={t} a={a} b={TT.S6} zoom={0.03}>
      <Abs y={150}>
        <Reveal t={t} at={TT.fee}><Kicker size={30} color={C.white}>Join For Only</Kicker></Reveal>
        <div style={{ height: 8 }} />
        <Reveal t={t} at={TT.fee + 0.12}><Text3D size={120} spacing={0.02}>Training Fee</Text3D></Reveal>
      </Abs>
      {/* jersey product showcase: transparent cut-out, no card */}
      <div style={{ position: "absolute", left: CX - 360, top: 345, width: 720, height: 777, opacity: jo, transform: `perspective(1400px) rotateY(${(1 - jk) * -35}deg) translateY(${(1 - jk) * 80}px) scale(${0.85 + 0.15 * jk})` }}>
        <div style={{ position: "absolute", inset: -40, borderRadius: "50%", background: "radial-gradient(closest-side, rgba(244,59,155,0.5), rgba(115,40,188,0.28) 60%, rgba(0,0,0,0))" }} />
        <Img src={staticFile("img/jersey_cut.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 30px 40px rgba(0,0,0,0.7)) drop-shadow(0 0 18px rgba(244,59,155,0.35))" }} />
        <div style={{ position: "absolute", right: -20, top: 10, transform: `rotate(8deg) scale(${sp(t, TT.jersey + 0.45)})` }}><Tag size={34} bg={C.white} color={C.pink}>Official Jersey</Tag></div>
      </div>
      {/* RM20 card */}
      <div style={{ position: "absolute", left: 120, top: c20y, width: 860, height: 230, opacity: Math.min(1, pop20 * 2), transform: `scale(${c20s * (0.6 + 0.4 * pop20)})` }}>
        <div style={{ position: "absolute", inset: 0, transform: "skewX(-8deg)", borderRadius: 10, background: `linear-gradient(110deg, ${C.pink}, #C42A85 55%, ${C.violet})`, boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(244,59,155,0.4)", overflow: "hidden" }}>
          <Sweep t={t} at={TT.rm20 + 0.3} strength={0.35} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 30, paddingLeft: 60 }}>
          <Text3D size={190} spacing={0} pinkExtrude>RM20</Text3D>
          <div style={{ opacity: lin(t, TT.jersey, TT.jersey + 0.3, 0, 1) }}>
            <Kicker size={24} color="rgba(255,255,255,0.85)">With</Kicker>
            <Text3D size={56} depth={3} weight={900}>Santuy</Text3D>
            <Text3D size={56} depth={3} weight={900}>Jersey</Text3D>
          </div>
        </div>
      </div>
      {/* RM25 card */}
      <div style={{ position: "absolute", left: 140, top: 1420, width: 800, height: 170, opacity: Math.min(1, pop25 * 2), transform: `scale(${0.6 + 0.4 * pop25})` }}>
        <div style={{ position: "absolute", inset: 0, transform: "skewX(-8deg)", borderRadius: 10, background: "rgba(28,10,51,0.92)", border: `4px solid ${C.violet}`, boxShadow: "0 24px 60px rgba(0,0,0,0.55)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 28, paddingLeft: 56 }}>
          <Text3D size={124} spacing={0}>RM25</Text3D>
          <div style={{ opacity: lin(t, TT.without, TT.without + 0.3, 0, 1) }}>
            <Kicker size={22} color={C.pinkHot}>Without</Kicker>
            <Text3D size={46} depth={3} weight={800}>Santuy Jersey</Text3D>
          </div>
        </div>
      </div>
    </Cam>
  );
};

// ===================== SCENE 6: coin reward =====================
export const Coin: React.FC<{ t: number; at: number; land: number; size: number }> = ({ t, at, land, size }) => {
  // spins in fast, settles face-on at `land`, then keeps a slow idle wobble
  const spinT = lin(t, at, land, 0, 1, EO);
  const ry = (1 - spinT) * 1080 + Math.sin((t - land) * 2.2) * (t > land ? 14 : 0);
  const k = sp(t, at, { damping: 16, stiffness: 120 });
  const edge = Math.abs(Math.cos((ry * Math.PI) / 180));
  return (
    <div style={{ width: size, height: size, transform: `perspective(1600px) rotateY(${ry}deg) scale(${0.5 + 0.5 * k})`, opacity: Math.min(1, k * 2) }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 35% 30%, #FFF1B8 0%, #F6CF5A 28%, #D9A21F 55%, #9C6A0E 100%)",
        boxShadow: `inset 0 0 0 ${size * 0.035}px #B9850F, inset 0 0 0 ${size * 0.06}px #F6D46B, 0 30px 60px rgba(0,0,0,0.6), 0 0 ${80 * edge}px rgba(242,193,78,0.5)` }} />
      <div style={{ position: "absolute", inset: size * 0.12, borderRadius: "50%", border: `${size * 0.012}px solid rgba(124,82,8,0.6)`,
        background: "radial-gradient(circle at 40% 35%, #FBE08A, #E3AE2E 60%, #B8830F)" }} />
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic",
        fontSize: size * 0.42, color: "#8A5A06", textShadow: "0 3px 0 #FFE9A3, 0 -2px 0 #7A4E05" }}>+1</div>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden" }}><Sweep t={t} at={land + 0.1} dur={0.9} strength={0.6} /></div>
    </div>
  );
};
export const S6: React.FC<P> = ({ t }) => {
  const a = TT.S6;
  const rays = lin(t, TT.plus1, TT.plus1 + 0.6, 0, 1, EO);
  const plusK = sp(t, TT.plus1, { damping: 11, stiffness: 180 });
  return (
    <Cam t={t} a={a} b={TT.SD} zoom={0.04}>
      <Abs y={240}>
        <Reveal t={t} at={TT.every}><Kicker size={34} color={C.white}>Every Session</Kicker></Reveal>
        <div style={{ height: 8 }} />
        <Reveal t={t} at={TT.every + 0.15}><Text3D size={110} spacing={0.02}>Earn A Reward</Text3D></Reveal>
      </Abs>
      {/* light rays behind the coin */}
      <div style={{ position: "absolute", left: CX - 520, top: 820 - 520, width: 1040, height: 1040, opacity: 0.55 * rays, transform: `rotate(${t * 12}deg) scale(${0.6 + 0.4 * rays})`,
        background: "repeating-conic-gradient(from 0deg, rgba(242,193,78,0.35) 0deg 6deg, rgba(0,0,0,0) 6deg 22deg)", WebkitMaskImage: "radial-gradient(closest-side, #000 30%, transparent 100%)", borderRadius: "50%" }} />
      {Array.from({ length: 18 }).map((_, i) => {
        const ang = rand(i) * Math.PI * 2, dist = 260 + rand(i + 9) * 260;
        const p = lin(t, TT.plus1, TT.plus1 + 1.1, 0, 1, EO);
        return t > TT.plus1 ? <div key={i} style={{ position: "absolute", left: CX + Math.cos(ang) * dist * p - 5, top: 820 + Math.sin(ang) * dist * p - 5, width: 10, height: 10,
          borderRadius: "50%", background: i % 3 ? C.gold : C.pinkHot, opacity: (1 - p) * 0.9, boxShadow: `0 0 14px ${i % 3 ? C.gold : C.pink}` }} /> : null;
      })}
      <div style={{ position: "absolute", left: CX - 230, top: 820 - 230 }}><Coin t={t} at={a + 0.15} land={TT.plus1} size={460} /></div>
      <Abs y={1110}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 26, transform: `scale(${0.4 + 0.6 * plusK})`, opacity: Math.min(1, plusK * 2) }}>
          <Text3D size={120} spacing={0.02}>Get</Text3D>
          <Text3D size={210} spacing={0} color={C.gold} style={{ textShadow: "0.5px 1px 0 #9C6A0E, 1px 2px 0 #9C6A0E, 1.5px 3px 0 #8A5A06, 2px 4px 0 #7A4E05, 2.5px 5px 0 #6A4404, 3px 6px 0 #5A3803, 0 18px 36px rgba(0,0,0,0.6)" }}>+1</Text3D>
        </div>
      </Abs>
      <Abs y={1390}>
        <Reveal t={t} at={TT.coin} dir="left"><Tag size={84}>Coin Reward</Tag></Reveal>
      </Abs>
    </Cam>
  );
};

// ===================== SCENE 6b: 6-session discount =====================
const PriceCut: React.FC<{ t: number; at: number; cut: number; y: number; label: string; sub: string; from: number; to: number; hero?: boolean }> = ({ t, at, cut, y, label, sub, from, to, hero }) => {
  const k = sp(t, at, { damping: 15, stiffness: 150 });
  const strike = lin(t, cut, cut + 0.28, 0, 1, EO);
  const newK = sp(t, cut + 0.3, { damping: 10, stiffness: 190 });
  const oldO = 1 - 0.55 * lin(t, cut + 0.3, cut + 0.6, 0, 1);
  const h = 250;
  return (
    <div style={{ position: "absolute", left: 70, top: y, width: 940, height: h, opacity: Math.min(1, k * 2), transform: `translateX(${(1 - k) * (hero ? -500 : 500)}px)` }}>
      <div style={{ position: "absolute", inset: 0, transform: "skewX(-8deg)", borderRadius: 12, overflow: "hidden",
        background: hero ? `linear-gradient(110deg, ${C.pink}, #C42A85 55%, ${C.violet})` : "rgba(28,10,51,0.94)", border: hero ? "none" : `4px solid ${C.violet}`,
        boxShadow: hero ? "0 30px 70px rgba(0,0,0,0.6), 0 0 50px rgba(244,59,155,0.4)" : "0 24px 60px rgba(0,0,0,0.55)" }}>
        <Sweep t={t} at={cut + 0.45} strength={0.4} />
      </div>
      {hero && <Img src={staticFile("img/jersey_cut.png")} style={{ position: "absolute", left: 18, top: -30, height: 300, filter: "drop-shadow(0 16px 22px rgba(0,0,0,0.6))" }} />}
      <div style={{ position: "absolute", left: hero ? 300 : 60, top: hero ? 22 : 34 }}>
        <Kicker size={24} color={hero ? "rgba(255,255,255,0.9)" : C.pinkHot}>{sub}</Kicker>
        <div style={{ height: 4 }} />
        {hero ? label.split(" ").map((w) => <Text3D key={w} size={44} depth={3} weight={900}>{w}</Text3D>) : <Text3D size={48} depth={3} weight={900}>{label}</Text3D>}
      </div>
      {/* old price with strike */}
      <div style={{ position: "absolute", left: hero ? 300 : 60, top: hero ? 168 : 140, opacity: oldO }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <Text3D size={hero ? 62 : 78} depth={3} spacing={0}>{`RM${from}`}</Text3D>
          <div style={{ position: "absolute", left: -10, top: "50%", height: 9, width: `${strike * 112}%`, background: C.gold, borderRadius: 5, transform: "rotate(-12deg)", transformOrigin: "left center", boxShadow: "0 0 18px rgba(242,193,78,0.8)" }} />
        </div>
      </div>
      {/* new price */}
      <div style={{ position: "absolute", right: 50, top: 22, transform: `scale(${0.3 + 0.7 * newK})`, transformOrigin: "right center", opacity: Math.min(1, newK * 2) }}>
        <Text3D size={190} spacing={0} color={C.gold} style={{ textShadow: "1px 2px 0 #9C6A0E, 2px 4px 0 #8A5A06, 3px 6px 0 #7A4E05, 4px 8px 0 #5A3803, 0 20px 40px rgba(0,0,0,0.6)" }}>{`RM${to}`}</Text3D>
      </div>
    </div>
  );
};
export const SD: React.FC<P> = ({ t }) => {
  const a = TT.SD;
  const bestK = sp(t, TT.best, { damping: 11, stiffness: 190 });
  const rm4K = sp(t, TT.rm4, { damping: 10, stiffness: 200 });
  const rays = lin(t, TT.rm4, TT.rm4 + 0.6, 0, 1, EO);
  const step = (TT.sixEnd - TT.six - 0.2) / 6;
  return (
    <Cam t={t} a={a} b={TT.S7} zoom={0.035}>
      <Abs y={130}>
        <Reveal t={t} at={TT.bonus}><Kicker size={32} color={C.white}>Bonus Deal</Kicker></Reveal>
        <div style={{ height: 8 }} />
        <div style={{ transform: `scale(${0.4 + 0.6 * bestK})`, opacity: Math.min(1, bestK * 2) }}>
          <Text3D size={124} spacing={0.02} pinkExtrude>The Best Part</Text3D>
        </div>
      </Abs>
      {/* 6 session checkpoints */}
      <div style={{ position: "absolute", left: 0, top: 410, width: W, display: "flex", justifyContent: "center", gap: 26 }}>
        {Array.from({ length: 6 }).map((_, i) => {
          const at = TT.six + 0.15 + i * step;
          const k = sp(t, at, { damping: 12, stiffness: 200 });
          const on = t >= at;
          return (
            <div key={i} style={{ width: 124, height: 124, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.7 + 0.3 * k})`,
              opacity: lin(t, TT.six - 0.1, TT.six + 0.2, 0, 1), background: on ? `radial-gradient(circle at 35% 30%, #FFF1B8, ${C.gold} 45%, #B9850F)` : "rgba(28,10,51,0.9)",
              border: on ? "none" : `4px solid ${C.violet}`, boxShadow: on ? "0 0 34px rgba(242,193,78,0.7)" : "none", fontFamily: DISPLAY, fontWeight: 900, fontStyle: "italic",
              fontSize: 64, color: on ? "#6A4404" : "rgba(255,255,255,0.55)" }}>{on ? "✓" : i + 1}</div>
          );
        })}
      </div>
      <Abs y={575}>
        <Reveal t={t} at={TT.six + 0.1}><Text3D size={88} spacing={0.02}>Complete 6 Sessions</Text3D></Reveal>
      </Abs>
      {/* RM4 OFF burst */}
      <div style={{ position: "absolute", left: CX - 460, top: 880 - 460, width: 920, height: 920, opacity: 0.5 * rays, transform: `rotate(${t * 14}deg) scale(${0.6 + 0.4 * rays})`,
        background: "repeating-conic-gradient(from 0deg, rgba(242,193,78,0.35) 0deg 6deg, rgba(0,0,0,0) 6deg 22deg)", WebkitMaskImage: "radial-gradient(closest-side, #000 30%, transparent 100%)", borderRadius: "50%" }} />
      <Abs y={735}>
        <Reveal t={t} at={TT.disc} dir="left"><Tag size={50} bg={C.gold} color="#2A1500">Special Discount</Tag></Reveal>
      </Abs>
      <Abs y={810}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 24, transform: `scale(${0.3 + 0.7 * rm4K})`, opacity: Math.min(1, rm4K * 2) }}>
          <Text3D size={230} spacing={0} color={C.gold} style={{ textShadow: "1px 2px 0 #9C6A0E, 2px 4px 0 #8A5A06, 3px 6px 0 #7A4E05, 4px 8px 0 #6A4404, 5px 10px 0 #5A3803, 0 24px 44px rgba(0,0,0,0.6)" }}>RM4</Text3D>
          <Text3D size={150} spacing={0.02}>Off</Text3D>
        </div>
      </Abs>
      <PriceCut t={t} at={TT.disc + 0.1} cut={TT.rm4 + 0.15} y={1140} hero label="Santuy Jersey" sub="With" from={20} to={16} />
      <PriceCut t={t} at={TT.disc + 0.3} cut={TT.rm4 + 0.45} y={1430} label="Santuy Jersey" sub="Without" from={25} to={21} />
      <Abs y={1730}>
        <Reveal t={t} at={TT.fromCoach}><Kicker size={34} color={C.white}>Direct From The Coach</Kicker></Reveal>
      </Abs>
    </Cam>
  );
};

// ===================== SCENE 7: booking CTA =====================
export const S7: React.FC<P> = ({ t }) => {
  const a = TT.S7;
  const urlK = sp(t, TT.url, { damping: 13, stiffness: 160 });
  const pulse = t > TT.url + 0.6 ? 1 + 0.025 * Math.sin((t - TT.url) * 6) : 1;
  return (
    <Cam t={t} a={a} b={TT.S8} zoom={0.04}>
      <Slab t={t} at={a} x={-150} y={560} w={1380} h={760} from="right" bg={`linear-gradient(240deg, rgba(115,40,188,0.85), rgba(58,18,102,0.55) 60%, rgba(16,16,20,0))`} />
      <Slab t={t} at={a + 0.1} x={-150} y={1150} w={1380} h={200} from="left" bg={`linear-gradient(120deg, rgba(244,59,155,0.6), rgba(58,18,102,0.2) 70%, rgba(16,16,20,0))`} />
      <Abs y={140}>
        <Reveal t={t} at={TT.join} dur={0.4}><Text3D size={120} spacing={0.02}>Join Our</Text3D></Reveal>
        <Reveal t={t} at={TT.join + 0.15} dur={0.45}><Text3D size={fitSize(["Training Session"], 960, 128)} pinkExtrude spacing={0.02}>Training Session</Text3D></Reveal>
      </Abs>
      <CoachPhoto t={t} at={TT.join + 0.3} width={820} x={130} y={470} drift={30} />
      <Abs y={1290}>
        <Reveal t={t} at={TT.book} dir="left"><Tag size={70}>Book Your Slot Now</Tag></Reveal>
      </Abs>
      <div style={{ position: "absolute", left: 70, top: 1430, width: 940, height: 190, transform: `scale(${(0.5 + 0.5 * urlK) * pulse})`, opacity: Math.min(1, urlK * 2) }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: 26, background: C.white, boxShadow: "0 30px 70px rgba(0,0,0,0.6), 0 0 60px rgba(244,59,155,0.55)", overflow: "hidden" }}>
          <Sweep t={t} at={TT.url + 0.4} strength={0.5} />
        </div>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: BODY, fontWeight: 800, fontSize: 104, letterSpacing: "-0.01em", color: C.black }}>
          santuybc<span style={{ color: C.pink }}>.com</span>
        </div>
      </div>
    </Cam>
  );
};

// ===================== SCENE 8: signature outro =====================
export const S8: React.FC<P> = ({ t }) => {
  const a = TT.S8;
  return (
    <Cam t={t} a={a} b={TT.END} zoom={0.03}>
      <AbsoluteFill style={{ background: C.black }} />
      <AbsoluteFill style={{ background: "radial-gradient(70% 45% at 50% 38%, rgba(115,40,188,0.5), rgba(28,10,51,0.25) 50%, rgba(0,0,0,0) 75%)", opacity: lin(t, a, a + 0.8, 0, 1) }} />
      <AbsoluteFill style={{ background: "linear-gradient(170deg, rgba(0,0,0,0) 60%, rgba(244,59,155,0.25) 100%)", opacity: lin(t, a, a + 1, 0, 1) }} />
      {[0, 0.25, 0.5].map((d, i) => {
        const k = lin(t, TT.outroLogo + d, TT.outroLogo + d + 1.6, 0, 1, EO);
        return <div key={i} style={{ position: "absolute", left: CX - 220, top: 760 - 220, width: 440, height: 440, borderRadius: "50%",
          border: `2px solid ${i % 2 ? C.violet : C.pink}`, transform: `scale(${1 + k * 1.4})`, opacity: (1 - k) * 0.7 * (t > TT.outroLogo + d ? 1 : 0) }} />;
      })}
      <div style={{ position: "absolute", left: CX - 210, top: 760 - 210 }}><LogoBadge which="santuy" size={420} t={t} at={TT.outroLogo} sweepAt={[TT.END - 1.2]} /></div>
      <Abs y={1050}>
        <Reveal t={t} at={TT.outroText}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Text3D size={128} spacing={0.04}>Santuy</Text3D>
            <Text3D size={86} spacing={0.04} style={{ marginTop: 4 }}>Badminton Club</Text3D>
          </div>
        </Reveal>
      </Abs>
      <Line t={t} at={TT.outroText + 0.35} x={CX - 340} y={1318} w={150} h={3} from="right" />
      <Line t={t} at={TT.outroText + 0.35} x={CX + 190} y={1318} w={150} h={3} />
      <Abs y={1292}>
        <Reveal t={t} at={TT.outroText + 0.4}>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 44, letterSpacing: "0.1em", color: C.pinkHot }}>santuybc.com</div>
        </Reveal>
      </Abs>
    </Cam>
  );
};

export { EI };
