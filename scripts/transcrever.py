"""Transcreve takes palavra por palavra (português de Portugal) e mostra as pausas reais.
Instalação (uma vez): pip install --user faster-whisper
Uso: python3 -P scripts/transcrever.py public/takes/IMG_0001-sdr.mp4 [...] > transcricao.txt
Também grava <take>-palavras.json ao lado de cada vídeo.
"""
import os, json, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
FFMPEG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bin", "ffmpeg")  # sistema ou Remotion

PROMPT = "Nutricionista em Portugal, português europeu."
m = WhisperModel("medium", device="cpu", compute_type="int8")
for f in sys.argv[1:]:
    # WAV em vez de s16le: o ffmpeg do Remotion não tem o formato s16le. Salta o cabeçalho até "data".
    wav = subprocess.run([FFMPEG, "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-c:a", "pcm_s16le", "-f", "wav", "-"],
                         capture_output=True, check=True).stdout
    pcm = wav[wav.index(b"data") + 8:]
    a = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768.0
    segs, _ = m.transcribe(a, language="pt", word_timestamps=True, initial_prompt=PROMPT)
    words, linhas = [], []
    for s in segs:
        linhas.append(f"  [{s.start:.2f}-{s.end:.2f}] {s.text.strip()}")
        words += [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for w in s.words]
    sil = subprocess.run([FFMPEG, "-hide_banner", "-i", f, "-vn", "-af", "silencedetect=noise=-35dB:d=0.35", "-c:a", "pcm_s16le", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    pausas = re.findall(r"silence_(start|end): ([0-9.]+)", sil)
    print("==", f)
    print("\n".join(linhas))
    print("  palavras:", " ".join(f"{x['w']}({x['s']})" for x in words))
    print("  pausas:", " ".join(f"{k[0]}{float(v):.2f}" for k, v in pausas), "(s=início, e=fim)")
    json.dump(words, open(re.sub(r"\.[^.]+$", "-palavras.json", f), "w"), ensure_ascii=False, indent=0)
