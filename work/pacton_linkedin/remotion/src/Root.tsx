import React from "react";
import { Composition } from "remotion";
import { FPS, H, W } from "./theme";
import { END } from "./timeline";
import { Film } from "./Film";

export const RemotionRoot: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={Math.round(END * FPS)} fps={FPS} width={W} height={H} defaultProps={{ withAudio: true }} />
);
