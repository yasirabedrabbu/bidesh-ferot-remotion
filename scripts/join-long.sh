#!/usr/bin/env bash
# Joins video-only chunks (out/chunks/chunk_*.mp4) and muxes the ONE full-length audio track.
# Audio is never cut, so A/V sync cannot drift at chunk boundaries.
set -euo pipefail
cd "$(dirname "$0")/.."
FPS=60
LIST=out/concat.txt
: > "$LIST"
for f in $(ls out/chunks/chunk_*.mp4 | sort); do echo "file '$(realpath "$f")'" >> "$LIST"; done
ffmpeg -y -f concat -safe 0 -i "$LIST" -c copy out/long_video_only.mp4
ffmpeg -y -i out/long_video_only.mp4 -i out/long_audio.wav \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart out/LongVideo.mp4
echo "--- verify ---"
ffprobe -v error -show_entries stream=codec_type,avg_frame_rate,nb_frames,duration -of compact out/LongVideo.mp4
