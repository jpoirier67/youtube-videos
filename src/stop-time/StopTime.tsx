import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  staticFile,
  useVideoConfig,
} from "remotion";
import scenesData from "../../videos/01-stop-time/scenes.json";
import { Captions } from "./Captions";
import { CounterOverlay, FreezeFlash, TrendingOverlay } from "./Overlays";
import { SceneImage, type Motion } from "./SceneImage";
import { SoundDesign } from "./SoundDesign";

type SceneData = { id: number; start: number; end: number; motion: string };

export const scenes = (scenesData as { scenes: SceneData[] }).scenes;

// Each scene starts this many frames early and fades in over the previous one.
const CROSSFADE = 8;

// Scenes where a whispered "Wait." freezes the world: flash on the cut into them.
const FREEZE_SCENES = [9, 53, 62];
const freezeTimes = FREEZE_SCENES.map((id) => scenes.find((s) => s.id === id)!.start);

/** All pictures: scenes, freeze flashes and graphic overlays (1920×1080 layout). */
export const StopTimeVisuals: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {scenes.map((scene, i) => {
        const from = Math.max(0, Math.round(scene.start * fps) - (i === 0 ? 0 : CROSSFADE));
        const to = Math.round(scene.end * fps);
        return (
          <Sequence
            key={scene.id}
            name={`Scene ${scene.id}`}
            from={from}
            durationInFrames={to - from}
          >
            <SceneImage
              src={staticFile(`stop-time/scene-${String(scene.id).padStart(2, "0")}.png`)}
              motion={scene.motion as Motion}
              fadeInFrames={i === 0 ? 0 : CROSSFADE}
            />
          </Sequence>
        );
      })}

      {freezeTimes.map((t) => (
        <Sequence
          key={t}
          name="Freeze flash"
          from={Math.round(t * fps) - 3}
          durationInFrames={Math.round(0.6 * fps)}
        >
          <FreezeFlash />
        </Sequence>
      ))}

      <Sequence name="Freeze counter" from={Math.round(200.4 * fps)} durationInFrames={Math.round(5.4 * fps)}>
        <CounterOverlay />
      </Sequence>

      <Sequence name="#TheStillness" from={Math.round(235.3 * fps)} durationInFrames={Math.round(8 * fps)}>
        <TrendingOverlay />
      </Sequence>
    </AbsoluteFill>
  );
};

/** Narration, music and sound effects. */
export const StopTimeAudio: React.FC = () => (
  <>
    <Audio name="Voiceover" src={staticFile("voiceover.mp3")} />
    <SoundDesign freezeAt={freezeTimes} />
  </>
);

/** The full 16:9 YouTube video. */
export const StopTime: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <StopTimeVisuals />
    <Captions />
    <StopTimeAudio />
  </AbsoluteFill>
);
