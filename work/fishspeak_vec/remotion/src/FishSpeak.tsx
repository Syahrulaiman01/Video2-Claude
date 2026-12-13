import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C, DURATION_S } from "./theme";
import { SCENES } from "./timing";
import { Scene } from "./components/Scene";
import { S01Hook } from "./scenes/S01Hook";
import { S02NotBetter } from "./scenes/S02NotBetter";
import { S03Leftover } from "./scenes/S03Leftover";
import { S04Effects } from "./scenes/S04Effects";
import { S05When } from "./scenes/S05When";
import { S06Habit } from "./scenes/S06Habit";
import { S07Smart } from "./scenes/S07Smart";
import { S08Outro } from "./scenes/S08Outro";
import { Subtitles } from "./components/Subtitles";

const LIST: [keyof typeof SCENES, string, React.FC][] = [
  ["s1", "01 Silap tu!", S01Hook],
  ["s2", "02 Lebih banyak bukan lebih baik", S02NotBetter],
  ["s3", "03 Kenyang, makanan terkumpul", S03Leftover],
  ["s4", "04 Kesan", S04Effects],
  ["s5", "05 Apa, bila, berapa banyak", S05When],
  ["s6", "06 Tabiat pemakanan", S06Habit],
  ["s7", "07 Pengurusan lebih bijak", S07Smart],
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
