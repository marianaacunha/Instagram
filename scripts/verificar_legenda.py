"""Verifica, quadro a quadro, se a pílula creme da legenda está presente (deteta legenda a piscar).
Uso: python3 -I scripts/verificar_legenda.py entregas/<reels>.mp4 [inicio_s fim_s]
Mostra os quadros em que a pílula some no meio de um trecho em que estava visível.
"""
import os, subprocess, sys
import numpy as np
FFMPEG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bin", "ffmpeg")  # sistema ou Remotion

f = sys.argv[1]
raw = subprocess.run([FFMPEG, "-v", "error", "-i", f, "-vf", "crop=700:120:190:1400,scale=70:12,format=gray",
                      "-c:v", "rawvideo", "-f", "image2pipe", "-"],  # image2pipe: o ffmpeg do Remotion não tem "rawvideo"
                     capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 12, 70)
vis = (a > 215).mean(axis=(1, 2)) > 0.05
ini = int(float(sys.argv[2]) * 30) if len(sys.argv) > 2 else 0
fim = int(float(sys.argv[3]) * 30) if len(sys.argv) > 3 else len(vis)
# Um "piscar" = quadro sem legenda entre quadros com legenda (buraco de 1-3 quadros).
piscas = [i for i in range(max(ini, 1), min(fim, len(vis)) - 3)
          if not vis[i] and vis[i - 1] and (vis[i + 1] or vis[i + 2] or vis[i + 3])]
print(f"quadros analisados: {min(fim, len(vis)) - ini} | piscadelas: {len(piscas)}", piscas[:30])
sys.exit(1 if piscas else 0)
