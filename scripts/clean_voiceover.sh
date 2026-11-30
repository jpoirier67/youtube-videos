#!/bin/bash
# Clean and join voiceover takes, then normalize loudness for YouTube (-14 LUFS).
# Removes 50 Hz mains hum + harmonics and broadband hiss (present in ElevenLabs v4 output).
# Usage: scripts/clean_voiceover.sh output.mp3 take1.mp3 [take2.mp3 ...]
# Takes are joined in order with a 0.7 s pause between them.
set -euo pipefail
out="$1"; shift
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT

CLEAN="highpass=f=75:poles=2,bandreject=f=50:width_type=q:w=10,bandreject=f=100:width_type=q:w=25,\
bandreject=f=150:width_type=q:w=30,bandreject=f=200:width_type=q:w=30,bandreject=f=250:width_type=q:w=30,\
afftdn=nr=18:nf=-60:tn=1"

inputs=(); n=0; count=0
for take in "$@"; do
  ffmpeg -loglevel error -y -i "$take" -af "aresample=44100,aformat=channel_layouts=mono,$CLEAN" -c:a pcm_s16le "$tmp/$n.wav"
  if [ $n -gt 0 ]; then inputs+=(-f lavfi -t 0.7 -i anullsrc=r=44100:cl=mono); count=$((count+1)); fi
  inputs+=(-i "$tmp/$n.wav"); count=$((count+1)); n=$((n+1))
done
# Concat every input (takes and pauses) in order.
filter=""
for i in $(seq 0 $((count-1))); do filter+="[$i:a]"; done
ffmpeg -loglevel error -y "${inputs[@]}" -filter_complex "${filter}concat=n=$count:v=0:a=1" -c:a pcm_s16le "$tmp/joined.wav"

# afftdn delays audio by ~24.9 ms: shift back so word timings stay exact. Then two-pass loudnorm.
SHIFT="atrim=start=0.0249,asetpts=PTS-STARTPTS,apad=pad_dur=0.0249"
M=$(ffmpeg -hide_banner -i "$tmp/joined.wav" -af "$SHIFT,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json" -f null - 2>&1 | sed -n '/^{/,/^}/p')
get(){ echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -loglevel error -y -i "$tmp/joined.wav" -af "$SHIFT,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(get input_i):\
measured_TP=$(get input_tp):measured_LRA=$(get input_lra):measured_thresh=$(get input_thresh):offset=$(get target_offset):linear=true,aresample=44100" \
  -ar 44100 -c:a libmp3lame -b:a 192k "$out"
echo "Saved $out"
