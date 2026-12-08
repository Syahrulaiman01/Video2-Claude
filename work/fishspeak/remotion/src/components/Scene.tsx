import React, { createContext, useContext } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { F, FPS } from "../theme";

const OffsetCtx = createContext(0);
const FreezeCtx = createContext<number>(Infinity);

/** Everything inside stops moving at absolute second `at` (freeze-frame effect). */
export const Freeze: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => (
  <FreezeCtx.Provider value={F(at)}>{children}</FreezeCtx.Provider>
);

/** A scene placed at absolute seconds [from, to]. Children read absolute time with useTime(). */
export const Scene: React.FC<{ from: number; to: number; name: string; children: React.ReactNode }> = ({
  from,
  to,
  name,
  children,
}) => (
  <Sequence from={F(from)} durationInFrames={F(to) - F(from)} name={name} layout="none">
    <OffsetCtx.Provider value={F(from)}>
      <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
    </OffsetCtx.Provider>
  </Sequence>
);

/** Absolute frame and seconds on the master (voice-over) timeline. */
export const useTime = () => {
  const frame = Math.min(useCurrentFrame() + useContext(OffsetCtx), useContext(FreezeCtx));
  return { frame, t: frame / FPS };
};
