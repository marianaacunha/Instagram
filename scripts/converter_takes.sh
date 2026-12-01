#!/usr/bin/env bash
# Converte takes do iPhone (HDR/HLG, 4K, rodados) para SDR 1080x1920 30 fps em public/takes/.
# Uso: bash scripts/converter_takes.sh originais/IMG_0001.mov [originais/IMG_0002.mov ...]
set -euo pipefail
PATH="$PATH:$(cd "$(dirname "$0")" && pwd)/bin"  # ffmpeg do Remotion se não houver outro
mkdir -p public/takes
for f in "$@"; do
  n=$(basename "${f%.*}")
  out="public/takes/${n}-sdr.mp4"
  trc=$(ffprobe -v error -select_streams v:0 -show_entries stream=color_transfer -of csv=p=0 "$f")
  if [[ "$trc" == "arib-std-b67" || "$trc" == "smpte2084" ]]; then
    vf="zscale=t=linear:npl=203,format=gbrpf32le,zscale=p=bt709,tonemap=tonemap=hable:desat=0,zscale=t=bt709:m=bt709:r=tv,format=yuv420p,"
  else
    vf=""
  fi
  ffmpeg -hide_banner -loglevel error -y -i "$f" \
    -vf "${vf}scale=1080:1920:force_original_aspect_ratio=increase:flags=lanczos,crop=1080:1920,fps=30" \
    -c:v libx264 -crf 17 -preset medium -c:a aac -b:a 192k -movflags +faststart "$out" &
done
wait
for f in "$@"; do
  n=$(basename "${f%.*}")
  echo "$n: $(ffprobe -v error -show_entries format=duration -of csv=p=0 public/takes/${n}-sdr.mp4) s"
done
