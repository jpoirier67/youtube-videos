import { Audio } from "@remotion/media";
import type { Caption } from "@remotion/captions";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import scenesData from "../../videos/06-secret-training/scenes.json";
import cues from "../../videos/06-secret-training/cues.json";
import captionsData from "../../public/secret-training/voiceover.captions.json";
import { Captions } from "../stop-time/Captions";
import { SceneImage, type Motion } from "../stop-time/SceneImage";

type SceneData = { id: number; start: number; end: number; motion: string };
export const scenes = (scenesData as { scenes: SceneData[] }).scenes;
export const captions = captionsData as Caption[];

/** Length of the full video in seconds (also used for the music fade inside Shorts). */
export const FULL_LENGTH: number = cues.length;

const CROSSFADE = 8;
const MUSIC_LEVEL = 0.2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SecretTrainingVisuals: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {scenes.map((scene, i) => {
        const from = Math.max(0, Math.round(scene.start * fps) - (i === 0 ? 0 : CROSSFADE));
        const to = Math.round(scene.end * fps);
        return (
          <Sequence key={scene.id} name={`Scene ${scene.id}`} from={from} durationInFrames={to - from}>
            <SceneImage
              src={staticFile(`secret-training/scene-${String(scene.id).padStart(2, "0")}.png`)}
              motion={scene.motion as Motion}
              fadeInFrames={i === 0 ? 0 : CROSSFADE}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

/** Music bed: fades in, dips under the quiet emotional lines, fades out. */
const Music: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const keys: number[] = [0, 2];
  const vals: number[] = [0, MUSIC_LEVEL];
  for (const [a, b] of cues.musicDips as [number, number][]) {
    keys.push(a - 0.8, a, b, b + 1.5);
    vals.push(MUSIC_LEVEL, MUSIC_LEVEL * 0.35, MUSIC_LEVEL * 0.35, MUSIC_LEVEL);
  }
  keys.push(FULL_LENGTH - 3, FULL_LENGTH);
  vals.push(MUSIC_LEVEL, 0);
  return <Audio name="Music" src={staticFile("music.mp3")} volume={interpolate(t, keys, vals, clamp)} />;
};

export const SecretTrainingAudio: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Audio name="Voiceover" src={staticFile("secret-training/voiceover.mp3")} />
      <Music />
      {(cues.sfx as { name: string; src: string; at: number; volume: number }[]).map((s) => (
        <Sequence key={s.name} name={s.name} from={Math.max(0, Math.round(s.at * fps))} layout="none">
          <Audio name={s.name} src={staticFile(`sfx/${s.src}.mp3`)} volume={s.volume} />
        </Sequence>
      ))}
    </>
  );
};

/** Video 3: "What If Your Crush Could Feel Everything You Feel?" (16:9). */
export const SecretTraining: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    <SecretTrainingVisuals />
    <Captions captions={captions} />
    <SecretTrainingAudio />
  </AbsoluteFill>
);
