#!/bin/sh
set -e
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/trailer/fate-promo-60s.mp4"
HIT=/tmp/fate-salazar-end-60.mp3

# Signature Salazar end-card sting: first 2s slowed 10% with pitch, clean tail fade.
ffmpeg -y -v error -i "$ROOT/public/sfx/scn_t_salazar_contract.mp3" \
  -af "atrim=0:2.0,asetpts=PTS-STARTPTS,asetrate=44100*0.90,aresample=44100,afade=t=out:st=1.85:d=0.37,volume=2.8" \
  -t 3 "$HIT"

ffmpeg -y -v warning \
  -framerate 24 -i "$ROOT/trailer/frames-60/f%05d.jpg" \
  -i "$ROOT/public/music-directions/d_machine_memory_v3.mp3" \
  -i "$ROOT/public/sfx/fol_pen.mp3" \
  -i "$ROOT/public/sfx/fol_gavel.mp3" \
  -i "$ROOT/public/sfx/mus_tension.mp3" \
  -i "$ROOT/public/sfx/sting_boom.mp3" \
  -i "$HIT" \
  -i "$ROOT/public/sfx/sting_bell.mp3" \
  -filter_complex "\
[0:v]format=yuv420p[v];\
[1:a]atrim=0:49.0,asetpts=PTS-STARTPTS,afade=t=out:st=48.55:d=0.45,volume=0.88,apad=whole_dur=60[a0];\
[2:a]atrim=0:1.6,asetpts=PTS-STARTPTS,adelay=16800|16800,volume=0.65[a1];\
[3:a]atrim=0:1.8,asetpts=PTS-STARTPTS,adelay=25550|25550,volume=0.72[a2];\
[4:a]atrim=0:8.0,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.6,afade=t=out:st=7.2:d=0.8,adelay=28200|28200,volume=0.26[a3];\
[2:a]atrim=0:1.6,asetpts=PTS-STARTPTS,adelay=34400|34400,volume=0.65[a4];\
[5:a]atrim=0:3.2,asetpts=PTS-STARTPTS,afade=t=out:st=2.2:d=1.0,adelay=41550|41550,volume=0.62[a5];\
[6:a]adelay=54550|54550,volume=1.0[a6];\
[7:a]atrim=0:4.8,asetpts=PTS-STARTPTS,afade=t=out:st=3.2:d=1.6,adelay=54600|54600,volume=0.18[a7];\
[a0][a1][a2][a3][a4][a5][a6][a7]amix=inputs=8:duration=first:dropout_transition=0:normalize=0,\
alimiter=limit=0.95,\
afade=t=out:st=59.1:d=0.9[a]" \
  -map "[v]" -map "[a]" \
  -c:v libx264 -pix_fmt yuv420p -crf 18 -preset medium \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 \
  -movflags +faststart \
  -t 60 \
  "$OUT"

rm -f "$HIT"
if [ -d "$HOME/Movies" ]; then
  mkdir -p "$HOME/Movies/FATE"
  cp "$OUT" "$HOME/Movies/FATE/"
  command -v mdimport >/dev/null 2>&1 && mdimport "$HOME/Movies/FATE/$(basename "$OUT")" >/dev/null 2>&1 || true
fi
echo "wrote $OUT"
ls -lh "$OUT"
