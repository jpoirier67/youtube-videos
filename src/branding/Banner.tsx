import { AbsoluteFill, Img, staticFile } from "remotion";
import { fontFamily } from "../stop-time/font";

export type BannerProps = { channelName: string; tagline: string; schedule: string };

// YouTube banner: 2560×1440. Only the centre 1546×423 is visible on every device.
const SAFE = { left: 507, top: 508, width: 1546, height: 423 };
const SPROUT_GAP = { from: 1020, to: 1500 }; // keep text clear of Sprout in the middle
const INSET = 50; // breathing room inside the safe area edges

const textStyle: React.CSSProperties = {
  fontFamily,
  color: "white",
  WebkitTextStroke: "16px #10141c",
  paintOrder: "stroke",
  textShadow: "0 10px 0 rgba(0,0,0,0.35)",
  lineHeight: 0.95,
};

export const Banner: React.FC<BannerProps> = ({ channelName, tagline, schedule }) => {
  // "WHAT IF|SPROUT" → two lines split at "|"; otherwise split after the first word.
  const [first, second] = channelName.includes("|")
    ? channelName.split("|")
    : [channelName.split(" ")[0], channelName.split(" ").slice(1).join(" ")];
  return (
    <AbsoluteFill>
      {/* Art scaled 4% from the top edge so Sprout sits a little lower in the safe area */}
      <Img
        src={staticFile("branding/banner-art.png")}
        style={{ position: "absolute", width: 2662, height: 1498, left: -51, top: 0 }}
      />

      {/* Channel name, left of Sprout */}
      <div
        style={{
          position: "absolute",
          left: SAFE.left + INSET,
          top: SAFE.top,
          width: SPROUT_GAP.from - SAFE.left - INSET,
          height: SAFE.height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <div style={{ ...textStyle, fontSize: 116, color: "#FFD43B", whiteSpace: "nowrap" }}>{first}</div>
        <div style={{ ...textStyle, fontSize: 132, whiteSpace: "nowrap" }}>{second}</div>
      </div>

      {/* Tagline and schedule, right of Sprout */}
      <div
        style={{
          position: "absolute",
          left: SPROUT_GAP.to,
          top: SAFE.top,
          width: SAFE.left + SAFE.width - SPROUT_GAP.to - INSET,
          height: SAFE.height,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 26,
        }}
      >
        <div style={{ ...textStyle, fontSize: 74, lineHeight: 1.05 }}>{tagline}</div>
        <div
          style={{
            fontFamily,
            fontSize: 42,
            whiteSpace: "nowrap",
            color: "white",
            backgroundColor: "#e0245e",
            padding: "14px 32px 6px",
            borderRadius: 20,
            border: "6px solid white",
            boxShadow: "0 8px 0 rgba(0,0,0,0.35)",
          }}
        >
          {schedule}
        </div>
      </div>
    </AbsoluteFill>
  );
};
