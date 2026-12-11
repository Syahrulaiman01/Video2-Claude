import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C, DURATION_S } from "./theme";
import { SCENES } from "./timing";
import { Scene } from "./components/Scene";
import { S01Hook } from "./scenes/S01Hook";
import { S02Unseen } from "./scenes/S02Unseen";
import { S03Factors } from "./scenes/S03Factors";
import { S04Clear } from "./scenes/S04Clear";
import { S05Observe } from "./scenes/S05Observe";
import { S06Data } from "./scenes/S06Data";
import { S07Tech } from "./scenes/S07Tech";
import { S08Outro } from "./scenes/S08Outro";
import { Subtitles } from "./components/Subtitles";

const LIST: [keyof typeof SCENES, string, React.FC][] = [
  ["s1", "01 Air nampak bersih?", S01Hook],
  ["s2", "02 Apa yang mata tak nampak", S02Unseen],
  ["s3", "03 Tiga faktor kualiti air", S03Factors],
  ["s4", "04 Air jernih bukan jaminan", S04Clear],
  ["s5", "05 Pemerhatian + data", S05Observe],
  ["s6", "06 Kuasa data", S06Data],
  ["s7", "07 Peranan teknologi", S07Tech],
  ["s8", "08 Signature outro", S08Outro],
];

export const FishSpeak: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: C.navy }}>
    {LIST.map(([k, name, Comp]) => (
      <Scene key={k} from={SCENES[k][0]} to={SCENES[k][1]} name={name}>
        <Comp />
      </Scene>
    ))}
    <Scene from={0} to={DURATION_S} name="Subtitles">
      <Subtitles />
    </Scene>
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
