import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C, DURATION_S } from "./theme";
import { SC } from "./sceneTimes";
import { Scene } from "./components/Scene";
import { S01Hook } from "./scenes/S01Hook";
import { S02Source } from "./scenes/S02Source";
import { S03Compare } from "./scenes/S03Compare";
import { S04Why } from "./scenes/S04Why";
import { S05Scope } from "./scenes/S05Scope";
import { S06Question } from "./scenes/S06Question";
import { S07Seasons } from "./scenes/S07Seasons";
import { S08Focus } from "./scenes/S08Focus";
import { S09Tech } from "./scenes/S09Tech";
import { S10Sustain } from "./scenes/S10Sustain";
import { S11Outro } from "./scenes/S11Outro";
import { Subtitles } from "./components/Subtitles";

const LIST: [keyof typeof SC, string, React.FC][] = [
  ["s1", "01 13 tahun belum pecah rekod", S01Hook],
  ["s2", "02 Sumber KRI + 2012", S02Source],
  ["s3", "03 2012 vs 2025", S03Compare],
  ["s4", "04 Kenapa penting", S04Why],
  ["s5", "05 Skop kajian", S05Scope],
  ["s6", "06 Berkembang vs bertahan", S06Question],
  ["s7", "07 Musim demi musim", S07Seasons],
  ["s8", "08 Fokus pengurusan", S08Focus],
  ["s9", "09 Teknologi & data", S09Tech],
  ["s10", "10 Kesimpulan", S10Sustain],
  ["s11", "11 Signature outro", S11Outro],
];

export const FishSpeak: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: C.navy }}>
    {LIST.map(([k, name, Comp]) => (
      <Scene key={k} from={SC[k][0]} to={SC[k][1]} name={name}>
        <Comp />
      </Scene>
    ))}
    <Scene from={0} to={DURATION_S} name="Subtitles">
      <Subtitles />
    </Scene>
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
