// Reels "Calendário do Advento": cortes e palavras (narração aprovada).
// Tempos em segundos no take original (public/takes/<take>-sdr.mp4).
// Catálogo e narração: originais/catalogo-calendario-advento.md

import { criarLinhaDoTempo, GrupoLegenda, Palavra } from "../../componentes/linhaDoTempo";

// Trechos usados, em ordem. Cada take entra uma vez só (takes 3 e 4 têm uma pausa removida).
export const SEGMENTOS = [
  { take: "IMG_5564", de: 1.15, ate: 6.3 },
  { take: "IMG_5566", de: 0.85, ate: 5.95 },
  { take: "IMG_5569", de: 0.0, ate: 2.2 },
  { take: "IMG_5569", de: 2.7, ate: 8.35 },
  { take: "IMG_5570", de: 0.0, ate: 5.1 },
  { take: "IMG_5570", de: 5.65, ate: 8.7 },
  { take: "IMG_5571", de: 0.85, ate: 6.0 },
  { take: "IMG_5574", de: 0.3, ate: 5.38 },
] as const;

export type Take = (typeof SEGMENTOS)[number]["take"];

// Palavras com o início de cada uma (transcrição + ajuste pelas pausas reais do áudio).
export const PALAVRAS: Record<Take, Palavra[]> = {
  IMG_5564: [
    { w: "Lembras-te", s: 1.26 }, { w: "da", s: 2.06 }, { w: "emoção", s: 2.28, chave: true },
    { w: "de", s: 2.9 }, { w: "abrir", s: 3.16 }, { w: "a", s: 3.34 },
    { w: "janelinha", s: 3.64, chave: true }, { w: "do", s: 4.18 }, { w: "calendário", s: 4.46 },
    { w: "do", s: 4.94 }, { w: "Advento", s: 5.16, chave: true }, { w: "em", s: 5.66 },
    { w: "criança?", s: 5.84, chave: true },
  ],
  IMG_5566: [
    { w: "Acordar", s: 0.94 }, { w: "a", s: 1.5 }, { w: "contar", s: 1.68 }, { w: "os", s: 1.86 },
    { w: "dias.", s: 2.16, chave: true }, { w: "Correr", s: 2.98 }, { w: "para", s: 3.38 },
    { w: "o", s: 3.56 }, { w: "calendário", s: 3.74, chave: true }, { w: "para", s: 4.34 },
    { w: "descobrir", s: 4.64, chave: true }, { w: "o", s: 5.02 }, { w: "que", s: 5.1 },
    { w: "estava", s: 5.26 }, { w: "lá", s: 5.46 }, { w: "dentro.", s: 5.7, chave: true },
  ],
  IMG_5569: [
    { w: "Hoje,", s: 0.02 }, { w: "dezembro", s: 0.8, chave: true }, { w: "passa", s: 1.3 },
    { w: "a", s: 1.6 }, { w: "correr:", s: 1.7, chave: true }, { w: "compras,", s: 2.86 },
    { w: "jantares,", s: 3.8 }, { w: "listas…", s: 4.9 }, { w: "e", s: 5.55 },
    { w: "quase", s: 5.9 }, { w: "não", s: 6.25 }, { w: "paramos", s: 6.6, chave: true },
    { w: "para", s: 7.2 }, { w: "cuidar", s: 7.45, chave: true }, { w: "de", s: 7.85 },
    { w: "nós.", s: 8.0, chave: true },
  ],
  IMG_5570: [
    { w: "Por", s: 0.02 }, { w: "isso,", s: 0.84 }, { w: "este", s: 1.76 }, { w: "ano", s: 1.9 },
    { w: "quero", s: 2.4 }, { w: "voltar", s: 2.84 }, { w: "a", s: 3.46 }, { w: "abrir", s: 3.58 },
    { w: "uma", s: 3.78 }, { w: "janelinha", s: 4.04, chave: true }, { w: "por", s: 4.5 },
    { w: "dia.", s: 4.72, chave: true }, { w: "Mas,", s: 5.86 }, { w: "ao", s: 6.3 },
    { w: "invés", s: 6.7 }, { w: "de", s: 6.95 }, { w: "chocolate,", s: 7.06, chave: true },
    { w: "um", s: 8.14 }, { w: "hábito.", s: 8.24, chave: true },
  ],
  IMG_5571: [
    { w: "Pequeno,", s: 0.9, chave: true }, { w: "simples", s: 1.75, chave: true }, { w: "e", s: 2.3 },
    { w: "sem", s: 2.84 }, { w: "extremos.", s: 3.02, chave: true }, { w: "Daqueles", s: 4.0 },
    { w: "que", s: 4.56 }, { w: "cabem", s: 4.8 }, { w: "num", s: 5.08 }, { w: "dia", s: 5.22 },
    { w: "cheio.", s: 5.5, chave: true },
  ],
  IMG_5574: [
    { w: "De", s: 0.38 }, { w: "1", s: 1.18, chave: true }, { w: "a", s: 1.6 },
    { w: "24", s: 1.96, chave: true }, { w: "de", s: 2.58 }, { w: "dezembro.", s: 2.9, chave: true },
    { w: "Vamos", s: 3.7 }, { w: "abri-las", s: 4.0 }, { w: "juntos.", s: 4.7, chave: true },
  ],
};

export const DURACAO_FECHO = 2.4;
const linha = criarLinhaDoTempo(SEGMENTOS, PALAVRAS, DURACAO_FECHO);
export const INICIOS = linha.inicios;
export const FIM_FALA = linha.fimFala;
export const DURACAO_TOTAL = linha.duracaoTotal;
export const noReels = (take: Take, s: number) => linha.noReels(take, s);
export const quando = (take: Take, palavra: string, ocorrencia = 1) => linha.quando(take, palavra, ocorrencia);
export const gruposLegenda = linha.gruposLegenda;
export type { GrupoLegenda };
