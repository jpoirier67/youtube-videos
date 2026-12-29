import { Composition, Still, type CalculateMetadataFunction } from "remotion";
import { Banner } from "./branding/Banner";
import { Short, type ShortProps } from "./stop-time/Short";
import { StopTime } from "./stop-time/StopTime";
import { ReadMinds } from "./read-minds/ReadMinds";
import { CrushFeels } from "./crush-feels/CrushFeels";
import { InfiniteIQ } from "./infinite-iq/InfiniteIQ";
import { BodySwap } from "./body-swap/BodySwap";
import { SecretTraining } from "./secret-training/SecretTraining";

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
        id="CrushFeels"
        component={CrushFeels}
        durationInFrames={Math.round(369.6 * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="InfiniteIQ"
        component={InfiniteIQ}
        durationInFrames={Math.round(349.9 * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="BodySwap"
        component={BodySwap}
        durationInFrames={Math.round(266.9 * 30)}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="SecretTraining"
        component={SecretTraining}
        durationInFrames={Math.round(249.5 * 30)}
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
      {/* Shorts from video 2 */}
      {[
        { id: "Short2-Hook", start: 0, end: 45.4, hook: "Everyone can hear your thoughts… except you" },
        { id: "Short2-Bus", start: 45.5, end: 68.4, hook: "The whole bus heard what you thought 😳" },
        { id: "Short2-Crush", start: 92.0, end: 113.85, hook: "Don't think about your crush. DON'T." },
        { id: "Short2-ATM", start: 167.7, end: 189.8, hook: "Never think about your PIN…" },
        { id: "Short2-Lonely", start: 208.5, end: 238.6, hook: "Your best friend heard your secret thought" },
        { id: "Short2-Peace", start: 346.9, end: 377.4, hook: "One thought stopped a war" },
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
          defaultProps={{ ...props, video: "read-minds" as const }}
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
      {/* Shorts from video 3 */}
      {[
        { id: "Short3-Hook", start: 0, end: 41.27, hook: "Your crush feels EVERYTHING you feel 😳" },
        { id: "Short3-Toe", start: 41.27, end: 71.61, hook: "When your crush feels your pain 💀" },
        { id: "Short3-Robot", start: 116.13, end: 171.17, hook: "Trying to feel NOTHING around your crush" },
        { id: "Short3-Dance", start: 171.17, end: 226.59, hook: "She said no… because of YOUR feelings" },
        { id: "Short3-Compass", start: 226.59, end: 269.31, hook: "She followed your fear across town" },
        { id: "Short3-Twist", start: 311.54, end: 353.18, hook: "Those butterflies were never yours…" },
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
          defaultProps={{ ...props, video: "crush-feels" as const }}
        />
      ))}
      {/* Shorts from video 4 */}
      {[
        { id: "Short4-Hook", start: 0, end: 39.23, hook: "You wake up with INFINITE IQ 🧠" },
        { id: "Short4-School", start: 39.23, end: 74.42, hook: "Solved it before it hit his hand 🤯" },
        { id: "Short4-Famous", start: 74.42, end: 113.77, hook: "Beat a chess grandmaster in 4 moves" },
        { id: "Short4-Lonely", start: 113.77, end: 153.51, hook: "Infinite IQ is actually LONELY…" },
        { id: "Short4-Dam", start: 153.51, end: 210.7, hook: "The dam breaks Friday at 4:12. Nobody believes you." },
        { id: "Short4-Flood", start: 210.7, end: 268.53, hook: "How do you save a town that won't listen?" },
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
          defaultProps={{ ...props, video: "infinite-iq" as const }}
        />
      ))}
      {/* Shorts from video 5 */}
      {[
        { id: "Short5-Wake", start: 0, end: 29.1, hook: "You woke up in your CRUSH'S body 😱" },
        { id: "Short5-Ponytail", start: 29.1, end: 54.2, hook: "Day 1 in your crush's body 💀" },
        { id: "Short5-Glare", start: 54.2, end: 77.0, hook: "Then YOU walk into school… 😤" },
        { id: "Short5-Hug", start: 77.0, end: 102.7, hook: "She hugged your best friend… in YOUR body 😭" },
        { id: "Short5-Perfect", start: 102.7, end: 129.7, hook: "Your crush's life is NOT what you think 🥺" },
        { id: "Short5-Notebook", start: 129.7, end: 154.1, hook: "She found your secret notebook 📓😳" },
        { id: "Short5-Recital", start: 154.1, end: 188.8, hook: "You can't play piano. 300 people are watching. 😰" },
        { id: "Short5-Duet", start: 188.8, end: 220.9, hook: "She climbed on stage to save you 🎹" },
        { id: "Short5-Drawing", start: 220.9, end: 266.9, hook: "What she drew in your notebook… 💚" },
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
          defaultProps={{ ...props, video: "body-swap" as const }}
        />
      ))}
      {/* Shorts from video 6 */}
      {[
        { id: "Short6-Door", start: 0, end: 41.5, hook: "A secret door appeared in your school library 🚪✨" },
        { id: "Short6-YearOne", start: 41.5, end: 60.3, hook: "Year 1 of secret training… 💀" },
        { id: "Short6-Montage", start: 60.3, end: 88.6, hook: "10 years of training in 30 seconds 🥋" },
        { id: "Short6-Tuesday", start: 88.6, end: 106.0, hook: "You trained 10 years… it's still Tuesday 🕰️" },
        { id: "Short6-Bully", start: 106.0, end: 135.7, hook: "The school bully picked the WRONG kid 💪😤" },
        { id: "Short6-Chess", start: 135.7, end: 151.7, hook: "Blindfolded vs the WHOLE chess club ♟️" },
        { id: "Short6-Books", start: 151.7, end: 180.3, hook: "Your crush dropped 12 books… 📚😳" },
        { id: "Short6-Milo", start: 180.3, end: 206.5, hook: "Your best friend said THIS 💔" },
        { id: "Short6-Together", start: 206.5, end: 249.5, hook: "10 years. Together this time 🐢🍵" },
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
          defaultProps={{ ...props, video: "secret-training" as const }}
        />
      ))}
    </>
  );
};
