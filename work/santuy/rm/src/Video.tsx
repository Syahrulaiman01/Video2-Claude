import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS, useFonts, lin, EI } from "./brand";
import { Background, Wipe, Fade } from "./kit";
import { S1 as S1L, S2 as S2L, S3 as S3L, S7 as S7L, S8 as S8L, Board as BoardL, MD, XD, WD } from "./Scenes";
import { S1V, S2V, S3V, S7V, S8V, BoardV } from "./ScenesV";
import TT from "./timing.json";

export const DURATION = TT.END;

export const Video: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const { width, height } = useVideoConfig();
  const v = height > width;
  const [S1, S2, S3, S7, S8, Board] = v ? [S1V, S2V, S3V, S7V, S8V, BoardV] : [S1L, S2L, S3L, S7L, S8L, BoardL];
  const inn = (a: number, b: number) => t >= a && t < b;
  const s7out = lin(t, TT.S8 - 0.45, TT.S8 + 0.05, 1, 0, EI);
  const s8in = lin(t, TT.S8 - 0.1, TT.S8 + 0.45, 0, 1);
  const end = lin(t, TT.END - 0.6, TT.END - 0.05, 1, 0, EI);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: end }}>
        <Background t={t} pinkAmt={t > TT.S8 - 0.5 ? 1 : 0.4} court={t < TT.S8 ? 1 : 0} />
        {inn(0, TT.S2) && <S1 t={t} />}
        {inn(TT.S2, TT.S3) && <S2 t={t} />}
        {inn(TT.S3, TT.B1) && <S3 t={t} />}
        {inn(TT.B1, TT.B2) && <Board t={t} start={TT.B1} end={TT.B2} title="Men's Doubles" rows={MD} />}
        {inn(TT.B2, TT.S7) && <Board t={t} start={TT.B2} end={TT.S7} title="Mixed & Women's Doubles" rows={[...XD, ...WD]} />}
        {inn(TT.S7, TT.S8 + 0.1) && <Fade o={s7out}><S7 t={t} /></Fade>}
        {inn(TT.S8 - 0.1, TT.END) && <Fade o={s8in}><S8 t={t} /></Fade>}
        {TT.CUTS.map((w) => <Wipe key={w} t={t} at={w} />)}
      </AbsoluteFill>
      {audio && <Audio src={staticFile("mix.wav")} />}
    </AbsoluteFill>
  );
};
