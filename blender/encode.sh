#!/bin/zsh
# Composite the transparent frames onto the site's light and dark backgrounds, encode MP4 + poster.
cd "${0:A:h}"; mkdir -p ../docs/media
for k c in light fbfaf7 dark 0f1218; do
  ffmpeg -y -loglevel error -f lavfi -i "color=c=0x${c}:s=1280x720:r=30" -framerate 30 -i out/anim/f_%04d.png \
    -filter_complex "[0][1]overlay=shortest=1,format=yuv420p" -c:v libx264 -crf 23 -preset slow -movflags +faststart ../docs/media/woofer-${k}.mp4
  ffmpeg -y -loglevel error -f lavfi -i "color=c=0x${c}:s=1280x720" -i out/anim/f_0001.png \
    -filter_complex "[0][1]overlay" -frames:v 1 -q:v 3 ../docs/media/woofer-${k}.jpg
done
ls -la ../docs/media
