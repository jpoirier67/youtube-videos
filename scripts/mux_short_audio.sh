#!/bin/bash
# Replace a Short's audio with the matching slice of the full video's final mix.
# (Remotion drops audio when a Short starts deep into the voiceover, so we take it from the master.)
# Usage: scripts/mux_short_audio.sh full.mp4 short.mp4 START_SECONDS
set -euo pipefail
full="$1"; short="$2"; start="$3"
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$short")
fade_out=$(python3 -c "print(max(0, $dur - 0.25))")
tmp="${short%.mp4}.tmp.mp4"
ffmpeg -loglevel error -y -i "$short" -ss "$start" -t "$dur" -i "$full" \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k \
  -af "afade=t=in:d=0.08,afade=t=out:st=$fade_out:d=0.25" -shortest -movflags +faststart "$tmp"
mv "$tmp" "$short"
echo "Muxed audio into $short ($dur s from $start s)"
