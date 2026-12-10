import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { C, DURATION_S } from "./theme";
import { SCENES } from "./timing";
import { Scene } from "./components/Scene";
import { S01Hook } from "./scenes/S01Hook";
import { S02Duty } from "./scenes/S02Duty";
import { S03Mind } from "./scenes/S03Mind";
import { S04Emotion } from "./scenes/S04Emotion";
import { S05Digital } from "./scenes/S05Digital";
import { S06Reveal } from "./scenes/S06Reveal";
import { S07Support } from "./scenes/S07Support";
import { S08Future } from "./scenes/S08Future";
import { S09Outro } from "./scenes/S09Outro";
import { Subtitles } from "./components/Subtitles";

const LIST: [keyof typeof SCENES, string, React.FC][] = [
  ["s1", "01 Farm tak pernah cuti", S01Hook],
  ["s2", "02 Tetap kena jaga", S02Duty],
  ["s3", "03 Fikiran di farm", S03Mind],
  ["s4", "04 Tanggungjawab", S04Emotion],
  ["s5", "05 Dunia digital", S05Digital],
  ["s6", "06 Kenali FishSpeak", S06Reveal],
  ["s7", "07 Pengalaman + teknologi", S07Support],
  ["s8", "08 Urus lebih bijak", S08Future],
  ["s9", "09 Signature outro", S09Outro],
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
