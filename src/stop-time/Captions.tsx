import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { fontFamily } from "./font";
import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import captionsData from "../../public/voiceover.captions.json";

type CaptionsProps = {
  /** Word-timed captions (defaults to video 1's voiceover). */
  captions?: Caption[];
  /** Words closer together than this are grouped into one caption page. */
  pageMs?: number;
  fontSize?: number;
  maxWidth?: number;
  /** Distance of the caption block from the bottom of the frame. */
  bottom?: number;
};

export const Captions: React.FC<CaptionsProps> = ({
  captions = captionsData as Caption[],
  pageMs = 900,
  fontSize = 76,
  maxWidth = 1500,
  bottom = 90,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions,
        combineTokensWithinMilliseconds: pageMs,
      }),
    [captions, pageMs],
  );

  const page = pages.find(
    (p) => ms >= p.startMs && ms < p.startMs + p.durationMs,
  );
  if (!page) return null;

  return (
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: bottom }}
    >
      <div
        style={{
          fontFamily,
          fontSize,
          lineHeight: 1.15,
          textAlign: "center",
          maxWidth,
          color: "white",
          WebkitTextStroke: "10px #10141c",
          paintOrder: "stroke",
          textShadow: "0 6px 0 rgba(0,0,0,0.35)",
          letterSpacing: 1,
        }}
      >
        {/* Each word is its own block with a fixed gap, so the enlarged active word never swallows a space. */}
        {page.tokens.map((t) => {
          const active = ms >= t.fromMs && ms < t.toMs;
          return (
            <span
              key={t.fromMs}
              style={{
                color: active ? "#8BE04E" : "white",
                display: "inline-block",
                margin: "0 0.17em",
                scale: active ? "1.08" : "1",
              }}
            >
              {t.text.trim()}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
