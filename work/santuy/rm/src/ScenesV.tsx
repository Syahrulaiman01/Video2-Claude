// Portrait (1080 x 1920) layouts of the same scenes, same timing and components.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, BODY, lin, sp, EO } from "./brand";
import { Text3D, Reveal, LogoBadge, Panel, Tag, Kicker, Sweep, count, fitSize } from "./kit";
import { Cam, Abs, Line, InfoBar, Match } from "./Scenes";
import TT from "./timing.json";

const W = 1080, H = 1920, CX = W / 2;
type P = { t: number };

// ===================== S1 opening =====================
export const S1V: React.FC<P> = ({ t }) => {
  const slabK = lin(t, 0.15, 1.0, 0, 1);
  const frameK = sp(t, 0.45, { damping: 22, stiffness: 90 });
  const titleScale = 1 + (1 - sp(t, TT.title1, { damping: 16, stiffness: 150 })) * 0.18;
  return (
    <Cam t={t} a={0} b={TT.S2} zoom={0.05}>
      <div style={{ position: "absolute", left: 60 + (1 - slabK) * 1400, top: 640, width: 960, height: 560, transform: "skewY(-8deg)",
        background: `linear-gradient(160deg, rgba(61,15,115,0.95), rgba(30,8,56,0.9) 65%, rgba(13,8,22,0.4))`, boxShadow: "0 40px 90px rgba(0,0,0,0.6)", overflow: "hidden" }}>
        <Sweep t={t} at={1.1} dur={1.0} strength={0.25} />
        <Sweep t={t} at={3.2} dur={1.0} strength={0.18} />
      </div>
      <div style={{ position: "absolute", left: 90 + (1 - lin(t, 0.3, 1.0, 0, 1)) * -1200, top: 600, width: 460, height: 14, background: C.pink, transform: "skewY(-8deg)", boxShadow: `0 0 26px ${C.pink}` }} />
      <div style={{ position: "absolute", left: 560 + (1 - lin(t, 0.4, 1.1, 0, 1)) * 1200, top: 1250, width: 430, height: 14, background: C.pink, transform: "skewY(-8deg)", boxShadow: `0 0 26px ${C.pink}` }} />
      <div style={{ position: "absolute", left: 70, top: 300 + (1 - lin(t, 0.35, 1.05, 0, 1)) * -900, width: 940, height: 260, transform: "skewY(-8deg)", border: `3px solid ${C.violet}`, opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 70, top: 1330 + (1 - lin(t, 0.5, 1.2, 0, 1)) * 900, width: 940, height: 260, transform: "skewY(-8deg)", border: `3px solid rgba(255,46,143,0.7)` }} />
      <div style={{ position: "absolute", left: CX - 380, top: 920 - 380, width: 760, height: 760, opacity: 0.3 * frameK,
        border: `2px solid ${C.violet}`, transform: `rotate(${45 + (1 - frameK) * 90}deg) scale(${0.4 + 0.6 * frameK})` }} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Line key={i} t={t} at={0.55 + i * 0.07} x={140 + i * 40} y={1650 + i * 14} w={800 - i * 80} h={2} color={i % 2 ? C.violet : "rgba(255,255,255,0.6)"} from={i % 2 ? "right" : "left"} />
      ))}
      <Abs x={CX} y={730} w={W} center>
        <Reveal t={t} at={TT.title1} dur={0.55}>
          <div style={{ transform: `scale(${titleScale})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Text3D size={250} spacing={0.02}>SANTUY</Text3D>
            <Text3D size={250} spacing={0.02} style={{ marginTop: -14 }}>BC</Text3D>
          </div>
        </Reveal>
      </Abs>
      <Abs x={CX} y={1250} w={W} center>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Reveal t={t} at={TT.title2} dur={0.55} dir="left"><Tag size={66}>Friendly Match</Tag></Reveal>
          <Reveal t={t} at={TT.ed} dur={0.45} dir="right"><Tag size={66} bg={C.white} color={C.pink}>#24</Tag></Reveal>
        </div>
      </Abs>
    </Cam>
  );
};

// ===================== S2 matchup (stacked) =====================
const TeamRow: React.FC<{ t: number; at: number; which: "santuy" | "mcminton"; top: number; name: string; role: string }> = ({ t, at, which, top, name, role }) => (
  <>
    <div style={{ position: "absolute", left: CX - 165, top }}>
      <LogoBadge which={which} size={330} t={t} at={at} from={which === "santuy" ? "left" : "right"} sweepAt={[TT.level]} />
    </div>
    <Abs x={CX} y={top + 352} w={W} center>
      <Reveal t={t} at={at + 0.35}><Text3D size={92} upper={false}>{name}</Text3D></Reveal>
    </Abs>
    <Abs x={CX} y={top + 462} w={W} center>
      <Reveal t={t} at={at + 0.55} dir={which === "santuy" ? "left" : "right"}><Tag size={36} outline={which !== "santuy"}>{role}</Tag></Reveal>
    </Abs>
  </>
);

export const S2V: React.FC<P> = ({ t }) => {
  const a = TT.S2;
  const topK = lin(t, a + 0.05, a + 0.75, 0, 1);
  const botK = lin(t, a + 0.15, a + 0.85, 0, 1);
  const div = lin(t, a + 0.3, a + 0.9, 0, 1);
  const vsK = sp(t, TT.vs, { damping: 13, stiffness: 160 });
  const ring = lin(t, TT.vs, TT.vs + 1.1, 0, 1);
  const VSY = 795;
  return (
    <Cam t={t} a={a} b={TT.S3} zoom={0.035}>
      <div style={{ position: "absolute", left: -200, top: -300 - (1 - topK) * 1400, width: W + 400, height: 1100, transform: "skewY(-8deg)",
        background: `linear-gradient(180deg, rgba(61,15,115,0.0) 0%, rgba(61,15,115,0.55) 50%, rgba(122,43,226,0.35) 100%)` }} />
      <div style={{ position: "absolute", left: -200, top: VSY + (1 - botK) * 1400, width: W + 400, height: 1300, transform: "skewY(-8deg)",
        background: `linear-gradient(180deg, rgba(255,46,143,0.22) 0%, rgba(30,8,56,0.5) 45%, rgba(6,4,9,0) 100%)` }} />
      <div style={{ position: "absolute", left: -100, top: VSY - 3, width: (W + 200) * div, height: 6, transform: "skewY(-8deg)", background: C.pink, boxShadow: `0 0 30px ${C.pink}, 0 0 80px ${C.pink}` }} />
      <TeamRow t={t} at={TT.logoL} which="santuy" top={160} name="SANTUY BC" role="Home" />
      <TeamRow t={t} at={TT.logoR} which="mcminton" top={930} name="McMINTON BC" role="Away" />
      <div style={{ position: "absolute", left: CX - 105, top: VSY - 105 + 0, width: 210, height: 210 }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", transform: `scale(${vsK})`,
          background: `radial-gradient(circle, ${C.ink} 55%, rgba(13,8,22,0.6))`, border: `4px solid ${C.pink}`, boxShadow: `0 0 50px rgba(255,46,143,0.6), 0 20px 50px rgba(0,0,0,0.7)` }} />
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `3px solid ${C.pinkHot}`, transform: `scale(${1 + ring * 1.2})`, opacity: (1 - ring) * 0.8 * (t > TT.vs ? 1 : 0) }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${0.3 + 0.7 * vsK})`, opacity: Math.min(1, vsK * 2) }}>
          <Text3D size={120} spacing={0}>VS</Text3D>
        </div>
      </div>
      <Abs x={CX} y={1475} w={W} center>
        <Reveal t={t} at={TT.level} dur={0.5}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Kicker size={28} color={C.white}>Level</Kicker>
            <Tag size={46} bg={C.white} color={C.pink}>High Beginner</Tag>
          </div>
        </Reveal>
      </Abs>
      <InfoBar t={t} at={TT.info1} y={1575} vertical width={W} />
    </Cam>
  );
};

// ===================== S3 format (stacked) =====================
const StatV: React.FC<{ t: number; at: number; y: number; h: number; value: number; label: string; num: number; lab: number; from: "left" | "right" }> = ({ t, at, y, h, value, label, num, lab, from }) => (
  <Panel x={110} y={y} w={860} h={h} t={t} at={at} from={from} skew={-8}>
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: 34, paddingLeft: 70 }}>
      <Text3D size={num} pinkExtrude style={{ minWidth: num * 0.95, textAlign: "center" }}>{count(t, at + 0.25, 1.0, value)}</Text3D>
      <Reveal t={t} at={at + 0.3} dir="left"><Text3D size={lab} depth={4} weight={800}>{label}</Text3D></Reveal>
    </div>
  </Panel>
);

export const S3V: React.FC<P> = ({ t }) => {
  const rules = ["1 Set", "42 Points", "No Deuce"];
  return (
    <Cam t={t} a={TT.S3} b={TT.B1} zoom={0.03}>
      <Abs x={CX} y={250} w={W} center><Reveal t={t} at={TT.S3 + 0.15}><Kicker size={32} color={C.white}>Match Format</Kicker></Reveal></Abs>
      <Line t={t} at={TT.S3 + 0.25} x={CX - 60} y={304} w={120} h={5} />
      <StatV t={t} at={TT.fmtStat1} y={350} h={230} value={8} label="Matches" num={190} lab={104} from="left" />
      <StatV t={t} at={TT.fmtStat2} y={610} h={230} value={32} label="Players" num={190} lab={104} from="right" />
      {[["Men's Doubles", 4], ["Mixed Doubles", 2], ["Women's Doubles", 2]].map(([k, v], i) => (
        <StatV key={i} t={t} at={TT.cats[i]} y={880 + i * 165} h={145} value={v as number} label={k as string} num={120} lab={66} from={i % 2 ? "right" : "left"} />
      ))}
      <Panel x={110} y={1390} w={860} h={300} t={t} at={TT.fmtRule} from="left" skew={-8} bg={`linear-gradient(160deg, rgba(255,46,143,0.95), rgba(176,24,120,0.95) 55%, rgba(61,15,115,0.95))`} edge={C.white}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6 }}>
          {rules.map((r, i) => (
            <Reveal key={i} t={t} at={TT.rule[i]} pad={20}>
              <Text3D size={80} depth={5}>{i === 1 ? `${count(t, TT.rule[1], 0.6, 42)} Points` : r}</Text3D>
            </Reveal>
          ))}
        </div>
      </Panel>
    </Cam>
  );
};

// ===================== lineup board (stacked cards) =====================
export const BoardV: React.FC<{ t: number; start: number; end: number; title: string; rows: Match[] }> = ({ t, start, end, title, rows }) => {
  const CY = 360, CH = 290, GAP = 24;
  return (
    <Cam t={t} a={start} b={end} zoom={0.025}>
      <Abs x={CX} y={150} w={W} center>
        <Reveal t={t} at={start + 0.1} dur={0.5}><Text3D size={fitSize([title], 900, 100)} spacing={0.02}>{title}</Text3D></Reveal>
      </Abs>
      <Line t={t} at={start + 0.25} x={CX - 80} y={270} w={160} h={5} />
      {rows.map((m, i) => {
        const at = start + 0.3 + i * 0.28;
        const size = fitSize([m.home.join(" / "), m.away.join(" / ")], 640, 70);
        const col = m.code.startsWith("XD") ? "#B79CFF" : C.pinkHot;
        return (
          <Panel key={i} x={70} y={CY + i * (CH + GAP)} w={940} h={CH} t={t} at={at} from={i % 2 ? "right" : "left"} skew={-6}
            edge={m.code.startsWith("XD") ? C.violet : C.pink}>
            <div style={{ position: "absolute", right: 60, top: 26 }}><Text3D size={44} depth={3} color={col}>{m.code}</Text3D></div>
            <div style={{ position: "absolute", left: 54, top: 50, display: "flex", alignItems: "center", gap: 22 }}>
              <LogoBadge which="santuy" size={72} t={t} at={at + 0.1} glow={0.3} />
              <Text3D size={size} depth={4}>{m.home.join(" / ")}</Text3D>
            </div>
            <div style={{ position: "absolute", left: 140, right: 54, top: 168, height: 2, background: "rgba(255,255,255,0.14)" }} />
            <div style={{ position: "absolute", left: 58, top: 136, width: 64, height: 64, borderRadius: "50%", background: C.ink, border: `3px solid ${C.pink}`,
              display: "flex", alignItems: "center", justifyContent: "center" }}><Text3D size={32} depth={2} spacing={0}>VS</Text3D></div>
            <div style={{ position: "absolute", right: 54, top: 214, display: "flex", alignItems: "center", gap: 22, flexDirection: "row-reverse" }}>
              <LogoBadge which="mcminton" size={72} t={t} at={at + 0.15} glow={0.3} />
              <Text3D size={size} depth={4}>{m.away.join(" / ")}</Text3D>
            </div>
          </Panel>
        );
      })}
    </Cam>
  );
};

// ===================== S7 final =====================
export const S7V: React.FC<P> = ({ t }) => {
  const a = TT.S7;
  const vsK = sp(t, TT.vs2, { damping: 14, stiffness: 150 });
  const lp = sp(t, TT.letsplay, { damping: 15, stiffness: 170 });
  const flash = lin(t, TT.letsplay, TT.letsplay + 0.5, 0.5, 0, EO) * (t >= TT.letsplay ? 1 : 0);
  return (
    <Cam t={t} a={a} b={TT.S8} zoom={0.06}>
      <div style={{ position: "absolute", left: CX - 150, top: 150 }}><LogoBadge which="santuy" size={300} t={t} at={TT.final1} from="left" sweepAt={[TT.letsplay]} /></div>
      <Abs x={CX} y={470} w={W} center><Reveal t={t} at={TT.final1 + 0.3}><Text3D size={84} upper={false}>SANTUY BC</Text3D></Reveal></Abs>
      <div style={{ position: "absolute", left: CX - 90, top: 590, width: 180, height: 180, display: "flex", alignItems: "center", justifyContent: "center",
        transform: `scale(${vsK})`, borderRadius: "50%", background: C.ink, border: `4px solid ${C.pink}`, boxShadow: `0 0 50px rgba(255,46,143,0.55)` }}>
        <Text3D size={100} spacing={0}>VS</Text3D>
      </div>
      <div style={{ position: "absolute", left: CX - 150, top: 800 }}><LogoBadge which="mcminton" size={300} t={t} at={TT.final1R} from="right" sweepAt={[TT.letsplay + 0.1]} /></div>
      <Abs x={CX} y={1120} w={W} center><Reveal t={t} at={TT.final1R + 0.3}><Text3D size={84} upper={false}>McMINTON BC</Text3D></Reveal></Abs>
      <Abs x={CX} y={1290} w={W} center>
        <Reveal t={t} at={TT.final2}><Text3D size={62} depth={4} weight={800}>8 Matches. 32 Players.</Text3D></Reveal>
      </Abs>
      <Line t={t} at={TT.final2 + 0.2} x={CX - 260} y={1375} w={520} h={3} color={C.violet} />
      <Abs x={CX} y={1420} w={W} center>
        <div style={{ transform: `scale(${0.5 + 0.5 * lp})`, opacity: Math.min(1, lp * 2) }}>
          <Text3D size={160} pinkExtrude spacing={0.03}>Let's Play.</Text3D>
        </div>
      </Abs>
      <AbsoluteFill style={{ background: C.white, opacity: flash, mixBlendMode: "overlay" }} />
    </Cam>
  );
};

// ===================== S8 outro =====================
export const S8V: React.FC<P> = ({ t }) => {
  const a = TT.S8;
  return (
    <Cam t={t} a={a} b={TT.END} zoom={0.03}>
      <AbsoluteFill style={{ background: `radial-gradient(70% 50% at 50% 35%, rgba(122,43,226,0.45), rgba(30,8,56,0.3) 45%, rgba(0,0,0,0) 75%)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(170deg, rgba(0,0,0,0) 55%, rgba(255,46,143,0.22) 100%)`, opacity: lin(t, a, a + 1, 0, 1) }} />
      {[0, 0.25, 0.5].map((d, i) => {
        const k = lin(t, TT.outroLogo + d, TT.outroLogo + d + 1.6, 0, 1, EO);
        return <div key={i} style={{ position: "absolute", left: CX - 210, top: 560 - 210, width: 420, height: 420, borderRadius: "50%",
          border: `2px solid ${i % 2 ? C.violet : C.pink}`, transform: `scale(${1 + k * 1.4})`, opacity: (1 - k) * 0.7 * (t > TT.outroLogo + d ? 1 : 0) }} />;
      })}
      <div style={{ position: "absolute", left: CX - 190, top: 560 - 190 }}><LogoBadge which="santuy" size={380} t={t} at={TT.outroLogo} sweepAt={[TT.END - 0.9]} /></div>
      <Abs x={CX} y={830} w={W} center>
        <Reveal t={t} at={TT.outroText}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <Text3D size={120} spacing={0.04}>Santuy</Text3D>
            <Text3D size={84} spacing={0.04} style={{ marginTop: 4 }}>Badminton Club</Text3D>
          </div>
        </Reveal>
      </Abs>
      <Line t={t} at={TT.outroText + 0.35} x={CX - 330} y={1092} w={150} h={3} from="right" />
      <Line t={t} at={TT.outroText + 0.35} x={CX + 180} y={1092} w={150} h={3} />
      <Abs x={CX} y={1068} w={W} center>
        <Reveal t={t} at={TT.outroText + 0.4}>
          <div style={{ fontFamily: BODY, fontWeight: 700, fontSize: 40, letterSpacing: "0.12em", color: C.pinkHot }}>santuybc.com</div>
        </Reveal>
      </Abs>
      <InfoBar t={t} at={TT.info2} y={1230} vertical width={W} />
    </Cam>
  );
};
