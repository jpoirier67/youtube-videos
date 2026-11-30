import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { fontFamily } from "./font";
import { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import captionsData from "../../public/voiceover.captions.json";


// Words closer together than this are grouped into one caption page.
const PAGE_MS = 900;

export const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: captionsData as Caption[],
        combineTokensWithinMilliseconds: PAGE_MS,
      }),
    [],
  );

  const page = pages.find(
    (p) => ms >= p.startMs && ms < p.startMs + p.durationMs,
  );
  if (!page) return null;

  return (
    <AbsoluteFill
      style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 90 }}
    >
      <div
        style={{
          fontFamily,
          fontSize: 76,
          lineHeight: 1.15,
          textAlign: "center",
          maxWidth: 1500,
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
