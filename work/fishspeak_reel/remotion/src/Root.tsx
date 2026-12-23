import React from "react";
import { Composition } from "remotion";
import { FPS, H, W } from "./theme";
import { BEATS, BEAT_F } from "./timeline";
import { Film } from "./Film";

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={BEATS * BEAT_F + 12} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true }} />
);
