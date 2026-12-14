import React from "react";
import { C, EASE_IN_OUT, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { DataChip, Figure, FONT_BODY, FONT_DISPLAY, INK, MONO, PaperCard, ReportBg, SectionTag, SourceNote, useCount } from "../components/Report";

/** Scene 2 — the source (KRI study) as a report card, then the 2012 record figure. */
export const S02Source: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s2;
  const card = springAt(frame, VO.menurut + 0.1, { damping: 16, stiffness: 110 });
  const shrink = tween(t, [VO.y2012b - 0.35, VO.y2012b + 0.35], [0, 1], EASE_IN_OUT);
  const n = useCount(0, 634, VO.n634 - 0.5, VO.n634 + 0.6);
  const yr = springAt(frame, VO.y2012b - 0.05, { damping: 14, stiffness: 150 });
  const rec = springAt(frame, VO.tan1 + 0.3, { damping: 12, stiffness: 170 });
  const org = tween(t, [VO.khazanah - 0.1, VO.khazanah + 0.4], [0, 1]);
  const kri = tween(t, [VO.kri1 - 0.1, VO.kri1 + 0.3], [0, 1]);
  return (
    <Fade a={a} b={b}>
      <ReportBg light />
      <SectionTag n="01" label="SUMBER KAJIAN" at={VO.menurut} light />
      {/* report card */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${-shrink * 40}px) scale(${1 - shrink * 0.3})`, transformOrigin: "540px 330px" }}>
        <PaperCard x={130} y={330} w={820} h={560} p={card}>
          <div style={{ position: "absolute", left: 50, top: 46, right: 50 }}>
            <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: C.blue, opacity: org }}>KHAZANAH RESEARCH INSTITUTE<span style={{ opacity: kri }}> (KRI)</span></div>
            <div style={{ height: 3, width: 90, background: C.blue, margin: "22px 0 26px" }} />
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 56, lineHeight: 1.08, letterSpacing: -1.5, color: INK }}>Malaysia’s Aquaculture Sector: Growth, Policy and Resilience</div>
            <div style={{ marginTop: 28, fontFamily: MONO, fontSize: 24, color: "rgba(7,28,53,0.65)" }}>Diterbitkan 11 Disember 2026</div>
            <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 14 }}>
              {[1, 0.92, 0.7].map((w, i) => <div key={i} style={{ height: 12, width: `${w * 100}%`, borderRadius: 6, background: "rgba(7,28,53,0.09)" }} />)}
            </div>
          </div>
        </PaperCard>
      </div>
      {/* 2012 figure */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 830, textAlign: "center", opacity: shrink }}>
        <DataChip text="TAHUN 2012" p={yr} color={C.blue} light />
        <div style={{ marginTop: 26, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: "rgba(7,28,53,0.6)", opacity: tween(t, [VO.n634 - 0.6, VO.n634 - 0.3], [0, 1]) }}>LEBIH</div>
        <div style={{ opacity: tween(t, [VO.n634 - 0.6, VO.n634 - 0.3], [0, 1]) }}>
          <Figure value={`${Math.round(n)}`} unit="RIBU" color={INK} unitColor={C.blue} size={220} />
        </div>
        <div style={{ marginTop: 6, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 52, letterSpacing: 2, color: INK, opacity: tween(t, [VO.tan1 - 0.1, VO.tan1 + 0.3], [0, 1]) }}>TAN METRIK</div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 32, color: "rgba(7,28,53,0.7)", opacity: tween(t, [VO.tan1 + 0.6, VO.tan1 + 1.0], [0, 1]) }}>hasil aquaculture Malaysia</div>
        <div style={{ marginTop: 26, display: "inline-block", transform: `scale(${rec})`, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: C.white, background: INK, padding: "8px 18px", borderRadius: 6 }}>★ REKOD TERTINGGI</div>
      </div>
      <SourceNote from={VO.menurut + 0.3} to={b + 0.5} light />
    </Fade>
  );
};
