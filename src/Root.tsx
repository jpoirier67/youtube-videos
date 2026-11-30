import { Composition } from "remotion";
import { StopTime } from "./stop-time/StopTime";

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
    </>
  );
};
