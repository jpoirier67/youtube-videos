import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Captions } from "./Captions";
import { fontFamily } from "./font";
import { StopTimeAudio, StopTimeVisuals } from "./StopTime";
import { captions as readMindsCaptions, ReadMindsAudio, ReadMindsVisuals } from "../read-minds/ReadMinds";
import { captions as crushFeelsCaptions, CrushFeelsAudio, CrushFeelsVisuals } from "../crush-feels/CrushFeels";
import { captions as infiniteIQCaptions, InfiniteIQAudio, InfiniteIQVisuals } from "../infinite-iq/InfiniteIQ";
import { captions as bodySwapCaptions, BodySwapAudio, BodySwapVisuals } from "../body-swap/BodySwap";
import { captions as secretTrainingCaptions, SecretTrainingAudio, SecretTrainingVisuals } from "../secret-training/SecretTraining";

// Which full video a Short is cut from.
const SOURCES = {
  "stop-time": { Visuals: StopTimeVisuals, Audio: StopTimeAudio, captions: undefined },
  "read-minds": { Visuals: ReadMindsVisuals, Audio: ReadMindsAudio, captions: readMindsCaptions },
  "crush-feels": { Visuals: CrushFeelsVisuals, Audio: CrushFeelsAudio, captions: crushFeelsCaptions },
  "infinite-iq": { Visuals: InfiniteIQVisuals, Audio: InfiniteIQAudio, captions: infiniteIQCaptions },
  "body-swap": { Visuals: BodySwapVisuals, Audio: BodySwapAudio, captions: bodySwapCaptions },
  "secret-training": { Visuals: SecretTrainingVisuals, Audio: SecretTrainingAudio, captions: secretTrainingCaptions },
};

export type ShortProps = {
  /** Clip start and end in the full video, in seconds. */
  start: number;
  end: number;
  /** Hook text shown at the top for the whole Short. */
  hook: string;
  /** Source video (defaults to video 1). */
  video?: keyof typeof SOURCES;
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// The 16:9 picture is shown slightly zoomed (sides cropped) in a band across the middle.
const PICTURE_SCALE = 0.78; // 1920×1080 → 1498×842 (sides cropped)
const BAND_HEIGHT = 842;
const BAND_TOP = 420;

const Hook: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 150 }}>
      <div
        style={{
          fontFamily,
          fontSize: 82,
          lineHeight: 1.08,
          textAlign: "center",
          maxWidth: 960,
          color: "#FFD43B",
          WebkitTextStroke: "12px #10141c",
          paintOrder: "stroke",
          textShadow: "0 8px 0 rgba(0,0,0,0.35)",
          scale: interpolate(frame, [0, 10], [0.6, 1], { ...clamp, easing: Easing.out(Easing.back(2)) }),
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 130 }}>
      <div
        style={{
          fontFamily,
          fontSize: 58,
          color: "white",
          backgroundColor: "#e0245e",
          padding: "20px 40px 12px",
          borderRadius: 24,
          border: "6px solid white",
          boxShadow: "0 10px 0 rgba(0,0,0,0.35)",
          scale: interpolate(frame, [0, 10], [0.5, 1], { ...clamp, easing: Easing.out(Easing.back(2.5)) }),
          opacity: interpolate(frame, [0, 5], [0, 1], clamp),
        }}
      >
        Full story on the channel ▶
      </div>
    </AbsoluteFill>
  );
};

/** A 9:16 Short cut from the full video. */
export const Short: React.FC<ShortProps> = ({ start, hook, video = "stop-time" }) => {
  const { Visuals, Audio, captions } = SOURCES[video];
  const { fps, durationInFrames } = useVideoConfig();
  const shift = -Math.round(start * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0f17" }}>
      {/* Blurred, darkened copy of the picture fills the whole frame */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            width: 1920,
            height: 1080,
            left: (1080 - 1920) / 2,
            top: (1920 - 1080) / 2,
            scale: "1.9",
            filter: "blur(36px) brightness(0.55) saturate(1.2)",
          }}
        >
          <Sequence from={shift} layout="none">
            <Visuals />
          </Sequence>
        </div>
      </AbsoluteFill>

      {/* Sharp picture band */}
      <div
        style={{
          position: "absolute",
          top: BAND_TOP,
          left: 0,
          width: 1080,
          height: BAND_HEIGHT,
          overflow: "hidden",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 1920,
            height: 1080,
            left: (1080 - 1920) / 2,
            top: (BAND_HEIGHT - 1080) / 2,
            scale: String(PICTURE_SCALE),
          }}
        >
          <Sequence from={shift} layout="none">
            <Visuals />
          </Sequence>
        </div>
      </div>

      <Hook text={hook} />

      <Sequence from={shift} layout="none">
        <Captions captions={captions} pageMs={450} fontSize={92} maxWidth={980} bottom={380} />
        <Audio />
      </Sequence>

      <Sequence name="End card" from={durationInFrames - Math.round(2.6 * fps)}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};
