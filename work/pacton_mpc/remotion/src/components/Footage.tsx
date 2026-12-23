import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { AROLL, CROPS, SHOTS, Shot, ZOOM } from "../timeline";
import { F, FPS, H, W } from "../theme";

/** Colour grade per source: interview/B-roll (overcast phone 4K) and drone (sunny, saturated) pulled toward one look. */
const GRADE: Record<string, string> = {
  oncam: "contrast(1.10) saturate(1.04) brightness(1.03)",
  broll: "contrast(1.10) saturate(1.04) brightness(1.03)",
  drone: "contrast(1.06) saturate(0.86) brightness(0.98) sepia(0.06)",
};

/** Slow push-in over a shot (Ken Burns), for life in held frames. */
const Push: React.FC<{ dur: number; amount: number; children: React.ReactNode; origin?: string }> = ({ dur, amount, children, origin = "50% 45%" }) => {
  const f = useCurrentFrame();
  const s = 1 + amount * Math.min(1, f / Math.max(1, dur * FPS));
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: origin }}>{children}</AbsoluteFill>;
};

// Each B-roll shot is pre-rendered by scripts/shots.py (exact in-point, slow motion baked in) and plays from frame 0.
const BRoll: React.FC<{ s: Shot }> = ({ s }) => {
  const dur = s.t1 - s.t0;
  const isDrone = s.src!.startsWith("drone/");
  return (
    <Push dur={dur} amount={isDrone ? 0.04 : 0.06}>
      <OffthreadVideo src={staticFile(`proxy/${s.clipFile}`)} muted
        style={{ width: W, height: H, objectFit: "cover", filter: GRADE[isDrone ? "drone" : "broll"] }} />
    </Push>
  );
};

/** On-camera shot: lip-synced to the dialogue pieces it spans (each piece has its own source in-point). */
const OnCam: React.FC<{ s: Shot }> = ({ s }) => {
  const crop = s.code && CROPS[s.clip!]?.[s.code];
  const src = crop ? `proxy/crop/${s.clip}_${s.code}.mp4` : `proxy/interview/${s.clip}.mp4`;
  const z = s.code === "AZ" ? ZOOM[s.clip!] : null;
  const parts = AROLL.filter((p) => p.clip === s.clip && p.t1 > s.t0 + 1e-3 && p.t0 < s.t1 - 1e-3);
  return (
    <>
      {parts.map((p, i) => {
        const a = Math.max(p.t0, s.t0), b = Math.min(p.t1, s.t1);
        const from = F(a) - F(s.t0);
        return (
          <Sequence key={i} from={from} durationInFrames={Math.max(1, F(b) - F(a))}>
            <AbsoluteFill style={z ? { transform: `scale(${z[0]})`, transformOrigin: `${z[1] * 100}% ${z[2] * 100}%` } : undefined}>
              <OffthreadVideo src={staticFile(src)} trimBefore={Math.round((p.srcIn + (a - p.t0)) * FPS)} muted
                style={{ width: W, height: H, objectFit: "cover", filter: GRADE.oncam }} />
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};

export const Footage: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {SHOTS.map((s, i) => (
      <Sequence key={i} from={F(s.t0)} durationInFrames={Math.max(1, F(s.t1) - F(s.t0))}>
        {s.kind === "broll" ? <BRoll s={s} /> : <OnCam s={s} />}
      </Sequence>
    ))}
  </AbsoluteFill>
);
