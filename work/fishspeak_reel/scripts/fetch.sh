#!/bin/bash
# Download the footage from the shared Drive folder (link-shared) into raw/.
cd "$(dirname "$0")/.."
while IFS=$'\t' read -r id name; do
  [ -e "raw/$name" ] && continue
  for n in 1 2 3; do
    curl -sSL --max-time 900 -o "raw/$name.part" "https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t" && mv "raw/$name.part" "raw/$name" && break
    sleep 5
  done
  echo "$(date +%T) $name $(stat -c%s "raw/$name" 2>/dev/null)"
done < scripts/files.tsv
echo DONE
