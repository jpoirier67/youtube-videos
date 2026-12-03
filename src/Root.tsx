import { Composition, Still, type CalculateMetadataFunction } from "remotion";
import { Banner } from "./branding/Banner";
import { Short, type ShortProps } from "./stop-time/Short";
import { StopTime } from "./stop-time/StopTime";
import { ReadMinds } from "./read-minds/ReadMinds";

// A Short lasts exactly as long as its clip.
const shortMetadata: CalculateMetadataFunction<ShortProps> = ({ props }) => ({
  durationInFrames: Math.round((props.end - props.start) * 30),
});

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="StopTime"
        component={StopTime}
        durationInFrames={12282}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="ReadMinds"
        component={ReadMinds}
        durationInFrames={Math.round(412.6 * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="Short-Hook"
        component={Short}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={1}
        calculateMetadata={shortMetadata}
        defaultProps={{ start: 0, end: 37.3, hook: "What if you could stop time…" }}
      />
      <Composition
        id="Short-Twist"
        component={Short}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={1}
        calculateMetadata={shortMetadata}
        defaultProps={{ start: 131.95, end: 171.9, hook: "Your best friend saw EVERYTHING" }}
      />
      <Composition
        id="Short-Rescue"
        component={Short}
        fps={30}
        width={1080}
        height={1920}
        durationInFrames={1}
        calculateMetadata={shortMetadata}
        defaultProps={{ start: 303.45, end: 336.4, hook: "You froze time to save her…" }}
      />
      {/* Second batch of Shorts from video 1 */}
      {[
        { id: "Short-Fries", start: 91.77, end: 121.39, hook: "You froze time… for free fries" },
        { id: "Short-FirstFreeze", start: 37.2, end: 75.45, hook: "The first time you stopped time…" },
        { id: "Short-Math", start: 171.93, end: 215.12, hook: "You froze 8 BILLION people" },
        { id: "Short-Manhunt", start: 215.26, end: 269.74, hook: "Now the whole world is hunting YOU" },
        { id: "Short-LiveTV", start: 354.9, end: 389.75, hook: "You froze the world… on live TV" },
      ].map(({ id, ...props }) => (
        <Composition
          key={id}
          id={id}
          component={Short}
          fps={30}
          width={1080}
          height={1920}
          durationInFrames={1}
          calculateMetadata={shortMetadata}
          defaultProps={props}
        />
      ))}
      <Still
        id="Banner"
        component={Banner}
        width={2560}
        height={1440}
        defaultProps={{
          channelName: "WHAT IF|SPROUT",
          tagline: "Every story happens to YOU",
          schedule: "New story every week",
        }}
      />
    </>
  );
};
