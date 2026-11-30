import { fontFamily } from "./font";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Quick icy-white flash when time freezes. */
export const FreezeFlash: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#e8f4ff",
        opacity: interpolate(frame, [0, 2, durationInFrames], [0, 0.85, 0], {
          ...clamp,
          easing: Easing.out(Easing.quad),
        }),
      }}
    />
  );
};

/** "41 FREEZES / 11 HOURS 12 MINUTES" counter that ticks up. */
export const CounterOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const count = Math.round(
    interpolate(frame, [0, 1.6 * fps], [0, 41], { ...clamp, easing: Easing.out(Easing.cubic) }),
  );
  return (
    <AbsoluteFill style={{ alignItems: "flex-end", justifyContent: "center", paddingRight: 110 }}>
      <div
        style={{
          fontFamily,
          textAlign: "center",
          color: "white",
          WebkitTextStroke: "10px #10141c",
          paintOrder: "stroke",
          opacity: interpolate(frame, [0, 6, durationInFrames - 8, durationInFrames], [0, 1, 1, 0], clamp),
          scale: interpolate(frame, [0, 10], [0.7, 1], { ...clamp, easing: Easing.out(Easing.back(2)) }),
        }}
      >
        <div style={{ fontSize: 150, color: "#ff5a4e" }}>{count} FREEZES</div>
        <div
          style={{
            fontSize: 70,
            opacity: interpolate(frame, [4.2 * fps, 4.5 * fps], [0, 1], clamp),
          }}
        >
          11 HOURS 12 MINUTES
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Trending tag that pops in when the internet explodes. */
export const TrendingOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 80 }}>
      <div
        style={{
          fontFamily,
          fontSize: 64,
          color: "white",
          backgroundColor: "#e0245e",
          padding: "18px 40px 10px",
          borderRadius: 24,
          border: "6px solid white",
          boxShadow: "0 10px 0 rgba(0,0,0,0.35)",
          opacity: interpolate(frame, [0, 6, durationInFrames - 8, durationInFrames], [0, 1, 1, 0], clamp),
          scale: interpolate(frame, [0, 12], [0.4, 1], { ...clamp, easing: Easing.out(Easing.back(2.5)) }),
          rotate: "-3deg",
        }}
      >
        🔥 TRENDING: #TheStillness
      </div>
    </AbsoluteFill>
  );
};
