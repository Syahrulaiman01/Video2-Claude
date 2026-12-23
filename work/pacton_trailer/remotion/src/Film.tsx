import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Footage } from "./components/Footage";
import { Look } from "./components/Look";
import { Cards, Stamps } from "./components/Graphics";
import { Subtitles } from "./components/Subtitles";

export const Film: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Footage />
    <Stamps />
    <Look />
    <Cards />
    <Subtitles />
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
