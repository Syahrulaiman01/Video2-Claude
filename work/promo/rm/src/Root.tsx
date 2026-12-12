import React from "react";
import { Composition } from "remotion";
import { Promo, DURATION } from "./Promo";
import { FPS } from "./brand";
export const RemotionRoot: React.FC = () => (
  <Composition id="AminaPromo" component={Promo} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(DURATION * FPS)} />
);
