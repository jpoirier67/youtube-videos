import { Audio } from "@remotion/media";
import {
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// Base music level under the narration (music file is normalized to about -14 LUFS).
const MUSIC_LEVEL = 0.2;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
// Length of the full video in seconds (the music fades out here, also when played inside a Short).
const FULL_LENGTH = 409.4;

/** Background music bed (three takes crossfaded into one 6:54 track), with its own frame subscription for the volume curve. */
const Music: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <Audio
      name="Music"
      src={staticFile("music.mp3")}
      volume={interpolate(
        t,
        // fade in · drop out for "The silence is the first thing you notice" · back in
        // · softer under the apology · fade out at the end
        [0, 2, 47.4, 47.9, 56.2, 58, 373.5, 375, 383, 385, FULL_LENGTH - 3, FULL_LENGTH],
        [0, MUSIC_LEVEL, MUSIC_LEVEL, 0, 0, MUSIC_LEVEL, MUSIC_LEVEL, MUSIC_LEVEL * 0.45, MUSIC_LEVEL * 0.45, MUSIC_LEVEL, MUSIC_LEVEL, 0],
        clamp,
      )}
    />
  );
};

/** One sound effect starting at `at` seconds. */
const Sfx: React.FC<{ name: string; src: string; at: number; volume: number }> = ({
  name,
  src,
  at,
  volume,
}) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence name={name} from={Math.max(0, Math.round(at * fps))} layout="none">
      <Audio name={name} src={staticFile(`sfx/${src}.mp3`)} volume={volume} />
    </Sequence>
  );
};

/** Music plus sound effects, timed to words in the voiceover. */
export const SoundDesign: React.FC<{ freezeAt: number[] }> = ({ freezeAt }) => {
  return (
    <>
      <Music />
      {/* Finger snaps on "snap" */}
      <Sfx name="Snap (opening)" src="snap" at={0.22} volume={0.5} />
      <Sfx name="Snap (bus)" src="snap" at={59.1} volume={0.5} />
      <Sfx name="Snap (rules)" src="snap" at={81.05} volume={0.4} />
      <Sfx name="Snap (rescue)" src="snap" at={319.7} volume={0.5} />
      <Sfx name="Snap (ending)" src="snap" at={383.62} volume={0.5} />
      {/* Time freezing on each whispered "Wait." (synced with the flash) */}
      {freezeAt.map((t) => (
        <Sfx key={t} name="Freeze" src="freeze" at={t - 0.35} volume={0.35} />
      ))}
      {/* The world rushing back in */}
      <Sfx name="Unfreeze (bus)" src="unfreeze" at={61.2} volume={0.25} />
      <Sfx name="Unfreeze (ending)" src="unfreeze" at={384.2} volume={0.3} />
      {/* "Overnight, the internet explodes." */}
      <Sfx name="Notifications" src="notify" at={231.5} volume={0.22} />
      {/* "The car screeches past an empty crosswalk." */}
      <Sfx name="Tire screech" src="screech" at={320.8} volume={0.3} />
    </>
  );
};
