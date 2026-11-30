import { Composition, Still, type CalculateMetadataFunction } from "remotion";
import { Banner } from "./branding/Banner";
import { Short, type ShortProps } from "./stop-time/Short";
import { StopTime } from "./stop-time/StopTime";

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
      <Still
        id="Banner"
        component={Banner}
        width={2560}
        height={1440}
        defaultProps={{
          channelName: "SECOND PERSON",
          tagline: "What if… it happened to YOU?",
          schedule: "New story every week",
        }}
      />
    </>
  );
};
