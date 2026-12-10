import React from "react";
import { Composition } from "remotion";
import { DURATION_S, FPS, H, W } from "./theme";
import { FishSpeak } from "./FishSpeak";

export const RemotionRoot: React.FC = () => (
  <Composition id="FishSpeak" component={FishSpeak} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true }} />
);
