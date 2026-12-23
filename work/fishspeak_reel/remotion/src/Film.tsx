import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Footage } from "./components/Footage";
import { Captions, EndCard, LogoStamp, Stat, Shutter, Look } from "./components/Graphics";

export const Film: React.FC<{ withAudio?: boolean }> = ({ withAudio = true }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Footage />
    <Look />
    <Shutter />
    <Captions />
    <Stat />
    <LogoStamp />
    <EndCard />
    {withAudio && <Audio src={staticFile("mix.wav")} />}
  </AbsoluteFill>
);
