#!/bin/bash
# usage: scripts/stills.sh <project dir> <outdir> sec1 sec2 ...   (half-scale stills from the Remotion comp)
P=$(cd "$1" && pwd); OUT=$2; shift 2; mkdir -p "$OUT"; cd "$P/rm"
BR=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/*/ | head -1)chrome-headless-shell
B=$(mktemp -d); npx remotion bundle src/index.ts --out-dir "$B" --log=error >/dev/null 2>&1
ID=$(grep -o 'id="[^"]*"' src/Root.tsx | head -1 | cut -d'"' -f2)
for s in "$@"; do npx remotion still "$B" "$ID" "$OUT/at-${s}s.png" --frame=$(python3 -c "print(round($s*30))") --browser-executable=$BR --log=error --scale=0.5; done
