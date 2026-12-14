#!/usr/bin/env bash
# Rhubarb Lip Sync in PHONETIC mode (language independent – works for Bangla audio).
# Writes src/generated/<id>.lipsync.json for long + reel1..4.
set -euo pipefail
cd "$(dirname "$0")/.."
VER=1.13.0

case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*) OS=Windows; EXE=rhubarb.exe ;;
  Darwin)               OS=macOS;   EXE=rhubarb ;;
  *)                    OS=Linux;   EXE=rhubarb ;;
esac

if command -v rhubarb >/dev/null 2>&1; then
  RH="rhubarb"
else
  DIR="tools/Rhubarb-Lip-Sync-${VER}-${OS}"
  RH="$DIR/$EXE"
  if [ ! -f "$RH" ]; then
    mkdir -p tools
    curl -L -o tools/rhubarb.zip "https://github.com/DanielSWolf/rhubarb-lip-sync/releases/download/v${VER}/Rhubarb-Lip-Sync-${VER}-${OS}.zip"
    if command -v unzip >/dev/null 2>&1; then
      unzip -q -o tools/rhubarb.zip -d tools
    elif command -v python3 >/dev/null 2>&1; then
      python3 -m zipfile -e tools/rhubarb.zip tools
    elif command -v python >/dev/null 2>&1; then
      python -m zipfile -e tools/rhubarb.zip tools
    else
      powershell.exe -NoProfile -Command "Expand-Archive -Force 'tools/rhubarb.zip' 'tools'"
    fi
    chmod +x "$RH" 2>/dev/null || true
  fi
fi

mkdir -p src/generated
for id in long reel1 reel2 reel3 reel4; do
  echo "▶ rhubarb $id"
  "$RH" -f json -r phonetic --extendedShapes GHX -o "src/generated/${id}.lipsync.json" "public/audio/${id}.wav"
done
echo "✔ lip-sync done"