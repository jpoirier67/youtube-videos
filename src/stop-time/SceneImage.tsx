import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type Motion =
  | "zoom-in"
  | "zoom-in-slow"
  | "zoom-out"
  | "pan-left"
  | "pan-right";

// Start/end scale and horizontal offset (% of width) for each camera move.
const MOVES: Record<Motion, { scale: [number, number]; x: [number, number] }> = {
  "zoom-in": { scale: [1.04, 1.16], x: [0, 0] },
  "zoom-in-slow": { scale: [1.04, 1.09], x: [0, 0] },
  "zoom-out": { scale: [1.16, 1.04], x: [0, 0] },
  "pan-left": { scale: [1.12, 1.12], x: [2.5, -2.5] },
  "pan-right": { scale: [1.12, 1.12], x: [-2.5, 2.5] },
};

export const SceneImage: React.FC<{
  src: string;
  motion: Motion;
  fadeInFrames: number;
}> = ({ src, motion, fadeInFrames }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const move = MOVES[motion] ?? MOVES["zoom-in-slow"];
  const ease = Easing.inOut(Easing.quad);

  return (
    <AbsoluteFill
      style={{
        opacity:
          fadeInFrames > 0
            ? interpolate(frame, [0, fadeInFrames], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              })
            : 1,
        overflow: "hidden",
      }}
    >
      <Img
        src={src}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: interpolate(frame, [0, durationInFrames], move.scale, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ease,
          }),
          translate: `${interpolate(frame, [0, durationInFrames], move.x, {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ease,
          })}% 0px`,
        }}
      />
    </AbsoluteFill>
  );
};
