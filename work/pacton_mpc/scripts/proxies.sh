#!/bin/bash
# 1080p H.264 proxies of the clips the edit uses (source fps kept, so 60p B-roll can be slowed down).
cd "$(dirname "$0")/.."
mkdir -p proxy/interview proxy/broll proxy/drone
DRONE="095344 095408 095514 095534 095540 095606 095640 095722 095734 095830 095932 100220 100250 100544 100630 101000 101736 102414 102946 103052 103244 103334 103400"
mk() { [ -s "$2" ] || nice -n 15 ffmpeg -v error -y -i "$1" -map 0:v:0 -map 0:a:0? -vf "scale=1920:1080:flags=lanczos,format=yuv420p" -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k -movflags +faststart "$2"; echo "$2"; }
for f in raw/interview/*.mp4; do mk "$f" "proxy/interview/$(basename $f | sed 's/video_20261223_//')"; done
for f in raw/broll/*.mp4; do mk "$f" "proxy/broll/$(basename $f | sed 's/video_20261223_//')"; done
for d in $DRONE; do f=$(ls raw/drone/dji_fly_20250707_${d}_*.mp4 | head -1); mk "$f" "proxy/drone/$d.mp4"; done
echo DONE
