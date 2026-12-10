import React from "react";
import { AbsoluteFill } from "remotion";
import { C, DISPLAY, BODY, W, H, lin, sp, env, EO, EI, EIO } from "./brand";
import { Text3D, Reveal, LogoBadge, Panel, Tag, Kicker, Sweep, count, fitSize } from "./kit";
import TT from "./timing.json";

type P = { t: number };

// slow broadcast camera drift for a scene
export const Cam: React.FC<{ t: number; a: number; b: number; zoom?: number; pan?: number; children: React.ReactNode }> = ({ t, a, b, zoom = 0.035, pan = 0, children }) => {
  const s = lin(t, a, b, 1, 1 + zoom, (x) => x);
  const x = lin(t, a, b, pan / 2, -pan / 2, (x) => x);
  return <AbsoluteFill style={{ transform: `translateX(${x}px) scale(${s})` }}>{children}</AbsoluteFill>;
};

export const Abs: React.FC<{ x: number; y: number; w?: number; center?: boolean; children: React.ReactNode; style?: React.CSSProperties }> = ({ x, y, w, center, children, style }) => (
  <div style={{ position: "absolute", left: center ? x - (w ?? 1600) / 2 : x, top: y, width: w ?? (center ? 1600 : undefined),
    display: "flex", flexDirection: "column", alignItems: center ? "center" : undefined, ...style }}>{children}</div>
);

// thin animated accent line
export const Line: React.FC<{ t: number; at: number; x: number; y: number; w: number; h?: number; color?: string; from?: "left" | "right"; dur?: number }> = ({ t, at, x, y, w, h = 4, color = C.pink, from = "left", dur = 0.7 }) => {
  const k = lin(t, at, at + dur, 0, 1);
  return <div style={{ position: "absolute", left: x, top: y, width: w, height: h, background: color, transform: `scaleX(${k})`,
    transformOrigin: from === "left" ? "0 50%" : "100% 50%", boxShadow: `0 0 18px ${color}` }} />;
};

// ---------- event details bar: date | time | venue (text exactly as supplied) ----------
export const EVENT = [
  { icon: "date", text: "Selasa, 15 Disember 2026" },
  { icon: "time", text: "10.00 – 12.00 malam" },
  { icon: "venue", text: "TLKB Metropolitan Kepong" },
] as const;
const Icon: React.FC<{ kind: string; size: number }> = ({ kind, size }) => {
  const st = { stroke: C.white, strokeWidth: 2.2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      {kind === "date" && <><rect x="3" y="5" width="18" height="16" rx="2" {...st} /><path d="M3 10h18M8 3v4M16 3v4" {...st} /></>}
      {kind === "time" && <><circle cx="12" cy="12" r="9" {...st} /><path d="M12 7v5l3 2" {...st} /></>}
      {kind === "venue" && <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" {...st} /><circle cx="12" cy="9.5" r="2.5" {...st} /></>}
    </svg>
  );
};
export const InfoBar: React.FC<{ t: number; at: number; y: number; vertical?: boolean; width?: number }> = ({ t, at, y, vertical, width = W }) => (
  <div style={{ position: "absolute", left: 0, width, top: y, display: "flex", justifyContent: "center", gap: vertical ? 16 : 22, flexDirection: vertical ? "column" : "row", alignItems: "center" }}>
    {EVENT.map((e, i) => {
      const k = lin(t, at + i * 0.12, at + i * 0.12 + 0.55, 0, 1);
      return (
        <div key={i} style={{ position: "relative", display: "flex", alignItems: "center", gap: 14, padding: "12px 30px 12px 22px",
          opacity: k, transform: `translateY(${(1 - k) * 30}px)` }}>
          <div style={{ position: "absolute", inset: 0, transform: "skewX(-14deg)", background: "linear-gradient(100deg, rgba(61,15,115,0.92), rgba(13,8,22,0.92))",
            borderLeft: `5px solid ${i === 0 ? C.pink : i === 1 ? C.pinkHot : C.violet}`, boxShadow: "0 12px 30px rgba(0,0,0,0.5)" }} />
          <div style={{ position: "relative", width: 44, height: 44, borderRadius: "50%", background: C.pink, display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 16px rgba(255,46,143,0.5)" }}><Icon kind={e.icon} size={26} /></div>
          <div style={{ position: "relative", fontFamily: DISPLAY, fontWeight: 800, fontStyle: "italic", fontSize: 36, letterSpacing: "0.05em",
            color: C.white, textTransform: "uppercase", whiteSpace: "nowrap" }}>{e.text}</div>
        </div>
      );
    })}
  </div>
);

// ===================== SCENE 1: broadcast opening (0–5) =====================
export const S1: React.FC<P> = ({ t }) => {
  const slabK = lin(t, 0.15, 1.0, 0, 1);
  const frameK = sp(t, 0.45, { damping: 22, stiffness: 90 });
  const titleScale = 1 + (1 - sp(t, TT.title1, { damping: 16, stiffness: 150 })) * 0.18;
  return (
    <Cam t={t} a={0} b={5} zoom={0.05}>
      {/* geometric composition entering from four directions */}
      <div style={{ position: "absolute", left: 300 + (1 - slabK) * 1800, top: 300, width: 1320, height: 470, transform: "skewX(-16deg)",
        background: `linear-gradient(110deg, rgba(61,15,115,0.95), rgba(30,8,56,0.9) 65%, rgba(13,8,22,0.4))`, boxShadow: "0 40px 90px rgba(0,0,0,0.6)", overflow: "hidden" }}>
        <Sweep t={t} at={1.1} dur={1.0} strength={0.25} />
        <Sweep t={t} at={3.4} dur={1.0} strength={0.18} />
      </div>
      <div style={{ position: "absolute", left: 240 + (1 - lin(t, 0.3, 1.0, 0, 1)) * -1600, top: 270, width: 520, height: 14, background: C.pink, transform: "skewX(-16deg)", boxShadow: `0 0 26px ${C.pink}` }} />
      <div style={{ position: "absolute", left: 1330 + (1 - lin(t, 0.4, 1.1, 0, 1)) * 1400, top: 786, width: 400, height: 14, background: C.pink, transform: "skewX(-16deg)", boxShadow: `0 0 26px ${C.pink}` }} />
      <div style={{ position: "absolute", left: 120, top: 230 + (1 - lin(t, 0.35, 1.05, 0, 1)) * -700, width: 260, height: 620, transform: "skewX(-16deg)",
        border: `3px solid ${C.violet}`, opacity: 0.7 }} />
      <div style={{ position: "absolute", left: 1540, top: 230 + (1 - lin(t, 0.5, 1.2, 0, 1)) * 900, width: 260, height: 620, transform: "skewX(-16deg)",
        border: `3px solid rgba(255,46,143,0.7)` }} />
      <div style={{ position: "absolute", left: W / 2 - 330, top: H / 2 - 330, width: 660, height: 660, opacity: 0.35 * frameK,
        border: `2px solid ${C.violet}`, transform: `rotate(${45 + (1 - frameK) * 90}deg) scale(${0.4 + 0.6 * frameK})` }} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Line key={i} t={t} at={0.55 + i * 0.07} x={360 + i * 40} y={905 + i * 12} w={1200 - i * 80} h={2} color={i % 2 ? C.violet : "rgba(255,255,255,0.6)"} from={i % 2 ? "right" : "left"} />
      ))}
      {/* headline */}
      <Abs x={W / 2} y={355} center>
        <Reveal t={t} at={TT.title1} dur={0.55}>
          <div style={{ transform: `scale(${titleScale})` }}>
            <Text3D size={250} spacing={0.02}>SANTUY BC</Text3D>
          </div>
        </Reveal>
      </Abs>
      <Abs x={W / 2} y={640} center>
        <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
          <Reveal t={t} at={TT.title2} dur={0.55} dir="left"><Tag size={84}>Friendly Match</Tag></Reveal>
          <Reveal t={t} at={TT.ed} dur={0.45} dir="right"><Tag size={84} bg={C.white} color={C.pink}>#24</Tag></Reveal>
        </div>
      </Abs>
    </Cam>
  );
};

// ===================== SCENE 2: club matchup reveal (5–12) =====================
const TeamCol: React.FC<{ t: number; at: number; which: "santuy" | "mcminton"; cx: number; name: string; role: string }> = ({ t, at, which, cx, name, role }) => (
  <>
    <div style={{ position: "absolute", left: cx - 190, top: 110 }}>
      <LogoBadge which={which} size={380} t={t} at={at} from={which === "santuy" ? "left" : "right"} sweepAt={[TT.level]} />
    </div>
    <Abs x={cx} y={545} w={820} center>
      <Reveal t={t} at={at + 0.45}><Text3D size={104} upper={false}>{name}</Text3D></Reveal>
    </Abs>
    <Abs x={cx} y={682} w={820} center>
      <Reveal t={t} at={at + 0.7} dir={which === "santuy" ? "left" : "right"}>
        <Tag size={40} outline={which !== "santuy"}>{role}</Tag>
      </Reveal>
    </Abs>
  </>
);

export const S2: React.FC<P> = ({ t }) => {
  const a = TT.S2;
  const halfL = lin(t, a + 0.05, a + 0.75, 0, 1);
  const halfR = lin(t, a + 0.15, a + 0.85, 0, 1);
  const div = lin(t, a + 0.3, a + 0.9, 0, 1);
  const vsK = sp(t, TT.vs, { damping: 13, stiffness: 160 });
  const ring = lin(t, TT.vs, TT.vs + 1.1, 0, 1);
  return (
    <Cam t={t} a={a} b={TT.S3} zoom={0.04}>
      {/* split screen */}
      <div style={{ position: "absolute", left: -400 - (1 - halfL) * 1600, top: -100, width: 1420, height: H + 200, transform: "skewX(-12deg)",
        background: `linear-gradient(100deg, rgba(61,15,115,0.0) 0%, rgba(61,15,115,0.55) 45%, rgba(122,43,226,0.35) 100%)` }} />
      <div style={{ position: "absolute", left: 960 + (1 - halfR) * 1600, top: -100, width: 1420, height: H + 200, transform: "skewX(-12deg)",
        background: `linear-gradient(100deg, rgba(255,46,143,0.22) 0%, rgba(30,8,56,0.5) 45%, rgba(6,4,9,0) 100%)` }} />
      <div style={{ position: "absolute", left: 957, top: -100, width: 6, height: (H + 200) * div, transform: "skewX(-12deg)", background: C.pink, boxShadow: `0 0 30px ${C.pink}, 0 0 80px ${C.pink}` }} />
      <TeamCol t={t} at={TT.logoL} which="santuy" cx={480} name="SANTUY BC" role="Home" />
      <TeamCol t={t} at={TT.logoR} which="mcminton" cx={1440} name="McMINTON BC" role="Away" />
      {/* central VS */}
      <div style={{ position: "absolute", left: 960 - 130, top: 300 - 130, width: 260, height: 260 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", transform: `scale(${vsK})`,
          background: `radial-gradient(circle, ${C.ink} 55%, rgba(13,8,22,0.6))`, border: `4px solid ${C.pink}`, boxShadow: `0 0 50px rgba(255,46,143,0.6), 0 20px 50px rgba(0,0,0,0.7)` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px solid ${C.pinkHot}`, transform: `scale(${1 + ring * 1.2})`, opacity: (1 - ring) * 0.8 * (t > TT.vs ? 1 : 0) }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.3 + 0.7 * vsK})`, opacity: Math.min(1, vsK * 2) }}>
          <Text3D size={150} spacing={0}>VS</Text3D>
        </div>
      </div>
      <Abs x={W / 2} y={782} center>
        <Reveal t={t} at={TT.level} dur={0.5}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Kicker size={28} color={C.white}>Level</Kicker>
            <Tag size={46} bg={C.white} color={C.pink}>High Beginner</Tag>
          </div>
        </Reveal>
      </Abs>
      <InfoBar t={t} at={TT.info1} y={890} />
    </Cam>
  );
};

// ===================== SCENE 3: match format (12–18) =====================
const StatPanel: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; value: number; label: React.ReactNode; num: number; lab: number; from: "left" | "right" | "bottom" }> = ({ t, at, x, y, w, h, value, label, num, lab, from }) => (
  <Panel x={x} y={y} w={w} h={h} t={t} at={at} from={from} skew={-10}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 30, paddingLeft: 70 }}>
      <Text3D size={num} pinkExtrude style={{ minWidth: num * 0.95, textAlign: "center" }}>{count(t, at + 0.25, 1.0, value)}</Text3D>
      <Reveal t={t} at={at + 0.35} dir="left">
        <Text3D size={lab} depth={4} weight={800} style={{ lineHeight: 0.98 }}>{label}</Text3D>
      </Reveal>
    </div>
  </Panel>
);

export const S3: React.FC<P> = ({ t }) => {
  const rules = ["1 Set", "42 Points", "No Deuce"];
  return (
    <Cam t={t} a={TT.S3} b={TT.B1} zoom={0.03}>
      <Abs x={W / 2} y={88} center>
        <Reveal t={t} at={TT.S3 + 0.15}><Kicker size={30} color={C.white}>Match Format</Kicker></Reveal>
      </Abs>
      <Line t={t} at={TT.S3 + 0.25} x={W / 2 - 60} y={140} w={120} h={5} />
      <StatPanel t={t} at={TT.fmtStat1} x={210} y={185} w={720} h={250} value={8} label="Matches" num={210} lab={110} from="left" />
      <StatPanel t={t} at={TT.fmtStat2} x={990} y={185} w={720} h={250} value={32} label="Players" num={210} lab={110} from="right" />
      {[["Men's", 4], ["Mixed", 2], ["Women's", 2]].map(([k, v], i) => (
        <StatPanel key={i} t={t} at={TT.cats[i]} x={210 + i * 513} y={480} w={474} h={195} value={v as number}
          label={<>{k}<br />Doubles</>} num={150} lab={62} from="bottom" />
      ))}
      <Panel x={210} y={725} w={1500} h={150} t={t} at={TT.fmtRule} from="left" skew={-10} bg={`linear-gradient(100deg, rgba(255,46,143,0.95), rgba(176,24,120,0.95) 55%, rgba(61,15,115,0.95))`} edge={C.white}>
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 46 }}>
          {rules.map((r, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div style={{ width: 16, height: 16, borderRadius: "50%", background: C.white, opacity: lin(t, TT.rule[i], TT.rule[i] + 0.2, 0, 1) }} />}
              <Reveal t={t} at={TT.rule[i]}>
                <Text3D size={92} depth={5}>{i === 1 ? `${count(t, TT.rule[1], 0.6, 42)} Points` : r}</Text3D>
              </Reveal>
            </React.Fragment>
          ))}
        </div>
      </Panel>
    </Cam>
  );
};

// ===================== SCENES 4–6: lineup (reusable) =====================
export type Match = { code: string; home: [string, string]; away: [string, string] };

const NameStack: React.FC<{ t: number; a: number; b: number; names: [string, string]; align: "left" | "right"; size: number }> = ({ t, a, b, names, align, size }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: align === "left" ? "flex-start" : "flex-end", gap: 18 }}>
    {names.map((n, i) => (
      <Reveal key={i} t={t} at={a + 0.08 + i * 0.12} out={b - 0.32 + i * 0.04} dir={align === "left" ? "left" : "right"} pad={30}>
        <Text3D size={size} depth={Math.round(size / 16)} weight={900}>{n}</Text3D>
      </Reveal>
    ))}
  </div>
);

export const Lineup: React.FC<{ t: number; start: number; end: number; title: string; prefix: string; times: number[]; matches: Match[] }> = ({
  t, start, end, title, prefix, times, matches,
}) => {
  const first = times[0];
  // headline: centre stage, then docks to the top bar
  const dock = lin(t, first - 0.6, first - 0.05, 0, 1, EIO);
  const hy = 470 + (78 - 470) * dock;
  const hs = 1 - 0.6 * dock;
  const subO = lin(t, start + 0.6, start + 0.9, 0, 1) * (1 - dock);
  const panelsAt = first - 0.35;
  const PW = 728, PH = 520, PY = 250;
  const cur = Math.max(0, times.findIndex((s, i) => t >= s && (i === times.length - 1 || t < times[i + 1])));
  const ends = times.map((s, i) => (i === times.length - 1 ? end + 1 : times[i + 1]));
  return (
    <Cam t={t} a={start} b={end} zoom={0.02}>
      {/* top bar after docking */}
      <Line t={t} at={first - 0.15} x={250} y={128} w={480} h={3} color={C.pink} from="right" />
      <Line t={t} at={first - 0.15} x={1190} y={128} w={480} h={3} color={C.pink} />
      <div style={{ position: "absolute", left: 0, width: W, top: hy, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${hs})`, transformOrigin: "50% 0%" }}>
        <Reveal t={t} at={start + 0.2} dur={0.6}><Text3D size={176} spacing={0.02}>{title}</Text3D></Reveal>
        <div style={{ marginTop: 26, opacity: subO }}><Tag size={46}>{`${matches.length} Matches`}</Tag></div>
      </div>
      {/* team panels (persist through the category) */}
      <Panel x={150} y={PY} w={PW} h={PH} t={t} at={panelsAt} from="left" skew={-10} sweepAt={times.slice(1).map((s) => s + 0.1)}>
        <div style={{ position: "absolute", left: 64, top: 40, display: "flex", alignItems: "center", gap: 30 }}>
          <LogoBadge which="santuy" size={160} t={t} at={panelsAt + 0.25} from="left" glow={0.6} />
          <div>
            <Tag size={34}>Santuy BC</Tag>
            <Kicker size={20} style={{ marginTop: 12, marginLeft: 8 }}>Home</Kicker>
          </div>
        </div>
        <div style={{ position: "absolute", left: 64, top: 250 }}>
          {matches.map((m, i) => (t >= times[i] - 0.05 && t < ends[i]) && (
            <NameStack key={i} t={t} a={times[i]} b={ends[i]} names={m.home} align="left" size={fitSize([...m.home], PW - 110, 108)} />
          ))}
        </div>
      </Panel>
      <Panel x={W - 150 - PW} y={PY} w={PW} h={PH} t={t} at={panelsAt + 0.08} from="right" skew={-10} edge={C.violet} sweepAt={times.slice(1).map((s) => s + 0.15)}
        bg={`linear-gradient(240deg, rgba(61,15,115,0.92), rgba(30,8,56,0.92) 60%, rgba(13,8,22,0.95))`}>
        <div style={{ position: "absolute", right: 64, top: 40, display: "flex", alignItems: "center", gap: 30, flexDirection: "row-reverse" }}>
          <LogoBadge which="mcminton" size={160} t={t} at={panelsAt + 0.33} from="right" glow={0.6} />
          <div style={{ textAlign: "right" }}>
            <Tag size={34} bg={C.violet} upper={false} style={{ boxShadow: "none" }}>McMINTON BC</Tag>
            <Kicker size={20} style={{ marginTop: 12, marginRight: 8 }}>Away</Kicker>
          </div>
        </div>
        <div style={{ position: "absolute", right: 64, top: 250 }}>
          {matches.map((m, i) => (t >= times[i] - 0.05 && t < ends[i]) && (
            <NameStack key={i} t={t} a={times[i]} b={ends[i]} names={m.away} align="right" size={fitSize([...m.away], PW - 110, 108)} />
          ))}
        </div>
      </Panel>
      {/* centre column: match code + VS */}
      <div style={{ position: "absolute", left: W / 2 - 110, top: PY + 10, width: 220, display: "flex", flexDirection: "column", alignItems: "center",
        opacity: lin(t, panelsAt + 0.3, panelsAt + 0.6, 0, 1) }}>
        <Text3D size={62} depth={4} color={C.pinkHot} weight={900}>{prefix}</Text3D>
        <div style={{ height: 190, position: "relative", width: 220 }}>
          {matches.map((m, i) => (t >= times[i] - 0.05 && t < ends[i]) && (
            <div key={i} style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center" }}>
              <Reveal t={t} at={times[i]} out={ends[i] - 0.28} dur={0.45} pad={20}>
                <Text3D size={200} spacing={0}>{m.code.replace(prefix, "").trim()}</Text3D>
              </Reveal>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 40, width: 120, height: 120, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
          background: C.ink, border: `3px solid ${C.pink}`, boxShadow: `0 0 34px rgba(255,46,143,0.5)` }}>
          <Text3D size={64} depth={3} spacing={0}>VS</Text3D>
        </div>
      </div>
      {/* progress */}
      <div style={{ position: "absolute", left: 0, width: W, top: 840, display: "flex", justifyContent: "center", alignItems: "center", gap: 14,
        opacity: lin(t, first, first + 0.4, 0, 1) }}>
        {matches.map((m, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <div style={{ width: 150, height: 8, borderRadius: 2, transform: "skewX(-20deg)", background: i === cur ? C.pink : i < cur ? "rgba(255,255,255,0.55)" : "rgba(255,255,255,0.16)",
              boxShadow: i === cur ? `0 0 16px ${C.pink}` : undefined }} />
            <div style={{ fontFamily: DISPLAY, fontWeight: 800, fontStyle: "italic", fontSize: 30, letterSpacing: "0.1em", color: i === cur ? C.white : "rgba(255,255,255,0.45)" }}>
              {m.code}
            </div>
          </div>
        ))}
      </div>
    </Cam>
  );
};

export const MD: Match[] = [
  { code: "MD 1", home: ["Alep Chef", "Bader"], away: ["Aboy", "Syf"] },
  { code: "MD 2", home: ["Ammar", "Afizul"], away: ["Sandro", "Hanafy"] },
  { code: "MD 3", home: ["Fino", "Jemi"], away: ["Puja", "Paen"] },
  { code: "MD 4", home: ["Thani", "Fizan"], away: ["Sukri", "Afif"] },
];
export const XD: Match[] = [
  { code: "XD 1", home: ["Ipin", "Fatin"], away: ["Ben", "Ms Fai"] },
  { code: "XD 2", home: ["Rol", "Dalina"], away: ["Shibi", "Neesa"] },
];
export const WD: Match[] = [
  { code: "WD 1", home: ["Ann", "Wani"], away: ["Mira", "Sha"] },
  { code: "WD 2", home: ["Mimie", "Laili"], away: ["Nunad", "Shii"] },
];

// ===================== lineup board: 4 matchups at once, rows revealed in sequence =====================
export const Board: React.FC<{ t: number; start: number; end: number; title: string; rows: Match[] }> = ({ t, start, end, title, rows }) => {
  const RY = 300, RH = 128, GAP = 22;
  return (
    <Cam t={t} a={start} b={end} zoom={0.025}>
      <Abs x={W / 2} y={70} center>
        <Reveal t={t} at={start + 0.1} dur={0.5}><Text3D size={96} spacing={0.02}>{title}</Text3D></Reveal>
      </Abs>
      <Line t={t} at={start + 0.25} x={W / 2 - 80} y={175} w={160} h={5} />
      {/* column heads */}
      <div style={{ position: "absolute", left: 260, top: 186, display: "flex", alignItems: "center", gap: 18 }}>
        <LogoBadge which="santuy" size={96} t={t} at={start + 0.2} from="left" glow={0.5} />
        <Reveal t={t} at={start + 0.3} dir="left"><Tag size={30} upper={false}>SANTUY BC</Tag></Reveal>
      </div>
      <div style={{ position: "absolute", right: 260, top: 186, display: "flex", alignItems: "center", gap: 18, flexDirection: "row-reverse" }}>
        <LogoBadge which="mcminton" size={96} t={t} at={start + 0.28} from="right" glow={0.5} />
        <Reveal t={t} at={start + 0.38} dir="right"><Tag size={30} bg={C.violet} upper={false} style={{ boxShadow: "none" }}>McMINTON BC</Tag></Reveal>
      </div>
      {rows.map((m, i) => {
        const at = start + 0.35 + i * 0.28;
        const size = fitSize([m.home.join(" / "), m.away.join(" / ")], 510, 62);
        return (
          <Panel key={i} x={200} y={RY + i * (RH + GAP)} w={1520} h={RH} t={t} at={at} from={i % 2 ? "right" : "left"} skew={-10}
            edge={m.code.startsWith("XD") ? C.violet : m.code.startsWith("WD") ? C.pinkHot : C.pink}>
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
              <div style={{ width: 170, display: "flex", justifyContent: "center" }}>
                <Text3D size={52} depth={3} color={m.code.startsWith("MD") ? C.pinkHot : m.code.startsWith("XD") ? "#B79CFF" : C.pinkHot}>{m.code}</Text3D>
              </div>
              <div style={{ width: 530, display: "flex", justifyContent: "flex-end", paddingRight: 10 }}>
                <Text3D size={size} depth={4}>{m.home.join(" / ")}</Text3D>
              </div>
              <div style={{ width: 120, display: "flex", justifyContent: "center" }}>
                <div style={{ width: 70, height: 70, borderRadius: "50%", background: C.ink, border: `3px solid ${C.pink}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Text3D size={38} depth={2} spacing={0}>VS</Text3D>
                </div>
              </div>
              <div style={{ width: 530, display: "flex", justifyContent: "flex-start", paddingLeft: 10 }}>
                <Text3D size={size} depth={4}>{m.away.join(" / ")}</Text3D>
              </div>
            </div>
          </Panel>
        );
      })}
    </Cam>
  );
};

// ===================== SCENE 7: final matchup (50–56) =====================
export const S7: React.FC<P> = ({ t }) => {
  const a = TT.S7;
  const vsK = sp(t, TT.vs2, { damping: 14, stiffness: 150 });
  const lp = sp(t, TT.letsplay, { damping: 15, stiffness: 170 });
  const flash = lin(t, TT.letsplay, TT.letsplay + 0.5, 0.5, 0, EO) * (t >= TT.letsplay ? 1 : 0);
  return (
    <Cam t={t} a={a} b={TT.S8} zoom={0.06}>
      <div style={{ position: "absolute", left: 957, top: -100, width: 6, height: H + 200, transform: "skewX(-12deg)", background: C.pink,
        boxShadow: `0 0 30px ${C.pink}`, opacity: 0.6 * lin(t, a, a + 0.6, 0, 1) }} />
      <div style={{ position: "absolute", left: 520 - 160, top: 110 }}><LogoBadge which="santuy" size={320} t={t} at={TT.final1} from="left" sweepAt={[TT.letsplay]} /></div>
      <div style={{ position: "absolute", left: 1400 - 160, top: 110 }}><LogoBadge which="mcminton" size={320} t={t} at={TT.final1R} from="right" sweepAt={[TT.letsplay + 0.1]} /></div>
      <Abs x={520} y={470} w={760} center><Reveal t={t} at={TT.final1 + 0.4}><Text3D size={84} upper={false}>SANTUY BC</Text3D></Reveal></Abs>
      <Abs x={1400} y={470} w={760} center><Reveal t={t} at={TT.final1R + 0.3}><Text3D size={84} upper={false}>McMINTON BC</Text3D></Reveal></Abs>
      <div style={{ position: "absolute", left: 960 - 100, top: 270 - 100, width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${vsK})`, borderRadius: "50%", background: C.ink, border: `4px solid ${C.pink}`, boxShadow: `0 0 50px rgba(255,46,143,0.55)` }}>
        <Text3D size={110} spacing={0}>VS</Text3D>
      </div>
      <Abs x={W / 2} y={620} center>
        <Reveal t={t} at={TT.final2}><Text3D size={70} depth={4} weight={800}>8 Matches. 32 Players.</Text3D></Reveal>
      </Abs>
      <Line t={t} at={TT.final2 + 0.2} x={W / 2 - 300} y={712} w={600} h={3} color={C.violet} />
      <Abs x={W / 2} y={745} center>
        <div style={{ transform: `scale(${0.5 + 0.5 * lp})`, opacity: Math.min(1, lp * 2) }}>
          <Text3D size={200} pinkExtrude spacing={0.03}>Let's Play.</Text3D>
        </div>
      </Abs>
      <AbsoluteFill style={{ background: C.white, opacity: flash, mixBlendMode: "overlay" }} />
    </Cam>
  );
};

// ===================== SCENE 8: signature outro (56–60) =====================
export const S8: React.FC<P> = ({ t }) => {
  const a = TT.S8;
  const rings = [0, 0.25, 0.5];
  return (
    <Cam t={t} a={a} b={TT.END} zoom={0.03}>
      <AbsoluteFill style={{ background: `radial-gradient(60% 70% at 50% 40%, rgba(122,43,226,0.45), rgba(30,8,56,0.3) 45%, rgba(0,0,0,0) 75%)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(160deg, rgba(0,0,0,0) 55%, rgba(255,46,143,0.22) 100%)`, opacity: lin(t, a, a + 1, 0, 1) }} />
      {rings.map((d, i) => {
        const k = lin(t, TT.outroLogo + d, TT.outroLogo + d + 1.6, 0, 1, EO);
        return <div key={i} style={{ position: "absolute", left: W / 2 - 200, top: 360 - 200, width: 400, height: 400, borderRadius: "50%",
          border: `2px solid ${i % 2 ? C.violet : C.pink}`, transform: `scale(${1 + k * 1.4})`, opacity: (1 - k) * 0.7 * (t > TT.outroLogo + d ? 1 : 0) }} />;
      })}
      <div style={{ position: "absolute", left: W / 2 - 170, top: 360 - 170 }}>
        <LogoBadge which="santuy" size={340} t={t} at={TT.outroLogo} sweepAt={[TT.END - 0.9]} />
      </div>
      <Abs x={W / 2} y={600} center>
        <Reveal t={t} at={TT.outroText}><Text3D size={96} spacing={0.04}>Santuy Badminton Club</Text3D></Reveal>
      </Abs>
      <Line t={t} at={TT.outroText + 0.35} x={W / 2 - 360} y={742} w={180} h={3} from="right" />
      <Line t={t} at={TT.outroText + 0.35} x={W / 2 + 180} y={742} w={180} h={3} />
      <Abs x={W / 2} y={720} center>
        <Reveal t={t} at={TT.outroText + 0.4}>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: "0.12em", color: C.pinkHot }}>santuybc.com</div>
        </Reveal>
      </Abs>
      <InfoBar t={t} at={TT.info2} y={850} />
    </Cam>
  );
};

export { env, EI };
