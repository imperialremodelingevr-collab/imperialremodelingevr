#!/usr/bin/env bash
# Corta los tramos del recorrido sin volver a comprimir (misma calidad). Requiere ffmpeg.
set -euo pipefail
cd "$(dirname "$0")/../public/videos"
cut() { # nombre inicio duracion
  ffmpeg -v error -y -ss "$2" -i hero-evr.mp4 -t "$3" -an -c copy -movflags +faststart "$1.mp4"
  ffmpeg -v error -y -i "$1.mp4" -frames:v 1 -q:v 5 "$1.jpg"
}
cut tour-home     8.0  9.8
cut tour-services 24.7 6.3
cut tour-about    35.0 4.7
cut tour-gallery  18.4 6.0
cut tour-projects 31.0 4.0
cut tour-contact  0.0  2.9
