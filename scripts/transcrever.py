"""Transcreve takes palavra por palavra (português de Portugal) e mostra as pausas reais.
Instalação (uma vez): pip install --user faster-whisper
Uso: python3 -P scripts/transcrever.py public/takes/IMG_0001-sdr.mp4 [...] > transcricao.txt
Também grava <take>-palavras.json ao lado de cada vídeo.
"""
import json, re, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

PROMPT = "Nutricionista em Portugal, português europeu."
m = WhisperModel("medium", device="cpu", compute_type="int8")
for f in sys.argv[1:]:
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "s16le", "-"],
                         capture_output=True, check=True).stdout
    a = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768.0
    segs, _ = m.transcribe(a, language="pt", word_timestamps=True, initial_prompt=PROMPT)
    words, linhas = [], []
    for s in segs:
        linhas.append(f"  [{s.start:.2f}-{s.end:.2f}] {s.text.strip()}")
        words += [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for w in s.words]
    sil = subprocess.run(["ffmpeg", "-hide_banner", "-i", f, "-af", "silencedetect=noise=-35dB:d=0.35", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    pausas = re.findall(r"silence_(start|end): ([0-9.]+)", sil)
    print("==", f)
    print("\n".join(linhas))
    print("  palavras:", " ".join(f"{x['w']}({x['s']})" for x in words))
    print("  pausas:", " ".join(f"{k[0]}{float(v):.2f}" for k, v in pausas), "(s=início, e=fim)")
    json.dump(words, open(re.sub(r"\.[^.]+$", "-palavras.json", f), "w"), ensure_ascii=False, indent=0)
