#!/bin/bash
# Adapter so the storyboard-frames script can snapshot the Remotion composition:
# called as  rm_snapshot.sh snapshot <project> --at t1,t2 --no-end --keep -o <dir>
set -e
RM="$(cd "$(dirname "$0")/../rm" && pwd)"
while [ $# -gt 0 ]; do case "$1" in --at) AT=$2; shift 2;; -o) OUT=$2; shift 2;; *) shift;; esac; done
BR=$(ls -d /opt/pw-browsers/chromium_headless_shell-*/*/ | head -1)chrome-headless-shell
B=$(mktemp -d)
(cd "$RM" && npx remotion bundle src/index.ts --out-dir "$B" --log=error >/dev/null)
mkdir -p "$OUT"
for t in ${AT//,/ }; do
  f=$(python3 -c "print(min(3599, round($t*60)))")
  (cd "$RM" && npx remotion still "$B" ${COMP:-SantuyOpener} "$OUT/at-${t}s.png" --frame=$f --props='{"audio":false}' --browser-executable=$BR --log=error >/dev/null)
done
rm -rf "$B"
