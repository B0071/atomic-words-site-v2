#!/usr/bin/env bash
# Prepares one video testimonial for the site: vertical, at most 60 s, small enough for GitHub Pages.
#   scripts/video-testimonial.sh <input video> <name>      e.g. scripts/video-testimonial.sh ~/clip.mov dilnoza
# Writes public/videos/<name>.mp4 (H.264 720×1280, no more than ~6 MB a minute) and <name>.jpg (poster,
# from the 1 s mark). Subtitles: put <name>.en.vtt, <name>.ru.vtt, <name>.uz.vtt next to them (WebVTT).
set -euo pipefail
in="$1"; name="$2"
out="$(dirname "$0")/../public/videos"
mkdir -p "$out"
ffmpeg -y -loglevel error -i "$in" -t 60 \
  -vf "scale=720:1280:force_original_aspect_ratio=increase,crop=720:1280,fps=30" \
  -c:v libx264 -preset slow -crf 28 -maxrate 700k -bufsize 1400k -profile:v high -pix_fmt yuv420p \
  -c:a aac -b:a 80k -ac 1 -movflags +faststart "$out/$name.mp4"
ffmpeg -y -loglevel error -ss 1 -i "$out/$name.mp4" -frames:v 1 -vf scale=720:-2 -q:v 4 "$out/$name.jpg"
ls -lh "$out/$name.mp4" "$out/$name.jpg"
