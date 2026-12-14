import React from "react";
import { C, springAt, tween } from "../theme";
import { VO } from "../timing";
import { SC } from "../sceneTimes";
import { useTime } from "../components/Scene";
import { Fade } from "../components/Fade";
import { DataChip, Figure, FONT_BODY, FONT_DISPLAY, INK, MONO, PaperCard, ReportBg, SectionTag, SourceNote, useCount } from "../components/Report";

/** Scene 2 — the source (KRI publication) as a report card, left; the 2012 record figure, right. */
export const S02Source: React.FC = () => {
  const { frame, t } = useTime();
  const [a, b] = SC.s2;
  const card = springAt(frame, VO.according + 0.1, { damping: 16, stiffness: 110 });
  const n = useCount(0, 634, VO.n634 - 0.5, VO.n634 + 0.7);
  const yr = springAt(frame, VO.produced - 0.1, { damping: 14, stiffness: 150 });
  const show = tween(t, [VO.produced - 0.2, VO.produced + 0.2], [0, 1]);
  const rec = springAt(frame, VO.y2012b + 0.2, { damping: 12, stiffness: 170 });
  const org = tween(t, [VO.khazanah - 0.1, VO.khazanah + 0.4], [0, 1]);
  const kri = tween(t, [VO.kri1 - 0.1, VO.kri1 + 0.3], [0, 1]);
  return (
    <Fade a={a} b={b}>
      <ReportBg light />
      <SectionTag n="01" label="SOURCE" at={VO.according} light />
      <PaperCard x={110} y={170} w={780} h={620} p={card}>
        <div style={{ position: "absolute", left: 50, top: 50, right: 50 }}>
          <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: C.blue, opacity: org }}>KHAZANAH RESEARCH INSTITUTE<span style={{ opacity: kri }}> (KRI)</span></div>
          <div style={{ height: 3, width: 90, background: C.blue, margin: "22px 0 28px" }} />
          <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 58, lineHeight: 1.08, letterSpacing: -1.5, color: INK }}>Malaysia’s Aquaculture Sector: Growth, Policy and Resilience</div>
          <div style={{ marginTop: 30, fontFamily: MONO, fontSize: 24, color: "rgba(7,28,53,0.65)" }}>Published 11 December 2026</div>
          <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 14 }}>
            {[1, 0.92, 0.7].map((w, i) => <div key={i} style={{ height: 12, width: `${w * 100}%`, borderRadius: 6, background: "rgba(7,28,53,0.09)" }} />)}
          </div>
        </div>
      </PaperCard>
      <div style={{ position: "absolute", left: 960, width: 860, top: 220, textAlign: "center", opacity: show }}>
        <DataChip text="IN 2012" p={yr} color={C.blue} light />
        <div style={{ marginTop: 26, fontFamily: FONT_BODY, fontWeight: 800, fontSize: 34, letterSpacing: 6, color: "rgba(7,28,53,0.6)" }}>OVER</div>
        <Figure value={`${Math.round(n)},000`} color={INK} size={170} />
        <div style={{ marginTop: 8, fontFamily: FONT_DISPLAY, fontWeight: 900, fontSize: 50, letterSpacing: 2, color: INK, opacity: tween(t, [VO.tonnes1 - 0.2, VO.tonnes1 + 0.2], [0, 1]) }}>METRIC TONNES</div>
        <div style={{ marginTop: 6, fontFamily: FONT_BODY, fontWeight: 600, fontSize: 32, color: "rgba(7,28,53,0.7)", opacity: tween(t, [VO.tonnes1 + 0.4, VO.tonnes1 + 0.8], [0, 1]) }}>of aquaculture products</div>
        <div style={{ marginTop: 26, display: "inline-block", transform: `scale(${rec})`, fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: C.white, background: INK, padding: "8px 18px", borderRadius: 6 }}>★ RECORD HIGH</div>
      </div>
      <SourceNote from={VO.according + 0.3} to={b + 0.5} light />
    </Fade>
  );
};
