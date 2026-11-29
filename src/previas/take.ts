// Take de teste: originais/IMG_5564.mov convertido para SDR em public/takes/.
// Tempos em segundos no vídeo original (transcrição palavra por palavra).
export const TAKE = "takes/IMG_5564-sdr.mp4";
export const INICIO = 1.1; // corta o silêncio do início
export const DURACAO = 5.4; // 1,1 s → 6,5 s

export type Parte = { t: string; chave?: boolean };
export type Grupo = { partes: Parte[]; s: number };

// 1 a 3 palavras por vez, cada grupo entra quando a primeira palavra é dita.
export const GRUPOS: Grupo[] = [
  { s: 1.26, partes: [{ t: "Lembras-te" }] },
  { s: 2.06, partes: [{ t: "da" }, { t: "emoção", chave: true }] },
  { s: 2.9, partes: [{ t: "de abrir" }] },
  { s: 3.34, partes: [{ t: "a" }, { t: "janelinha", chave: true }] },
  { s: 4.18, partes: [{ t: "do" }, { t: "calendário", chave: true }] },
  { s: 4.94, partes: [{ t: "do Advento" }] },
  { s: 5.68, partes: [{ t: "em" }, { t: "criança?", chave: true }] },
];

// Frame da composição em que um instante do take original acontece.
export const frameDe = (segundos: number, fps: number) =>
  Math.round((segundos - INICIO) * fps);
