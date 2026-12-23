import React from "react";
import { Composition } from "remotion";
import { DURATION_S, FPS, H, W } from "./theme";
import { Film } from "./Film";

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={Math.round(DURATION_S * FPS)} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true }} />
);
