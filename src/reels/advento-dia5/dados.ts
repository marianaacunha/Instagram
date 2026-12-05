// Stories "Advento Sem Extremos · Dia 5" (panela de sopa de legumes para os próximos dias). Versão completa.
// Tempos em segundos no take original (public/takes/<take>-sdr.mp4).
// Palavras = o que ela diz no áudio (aprovado a 5 dez.). O "Dá…" do fim do IMG_5710 fica de fora
// (repetido no IMG_5711: fica a última versão).
import { criarLinhaDoTempo, Palavra } from "../../componentes/linhaDoTempo";

export const SEGMENTOS = [
  { take: "IMG_5708", de: 0.5, ate: 4.05 },
  { take: "IMG_5709", de: 0.65, ate: 4.98 },
  { take: "IMG_5710", de: 0.6, ate: 3.65 },
  { take: "IMG_5711", de: 0.4, ate: 5.05 },
  { take: "IMG_5712", de: 0.4, ate: 5.2 },
  { take: "IMG_5713", de: 0.0, ate: 6.22 },
  { take: "IMG_5714", de: 0.55, ate: 2.25 },
  { take: "IMG_5714", de: 2.8, ate: 5.8 },
  { take: "IMG_5714", de: 6.47, ate: 8.25 },
] as const;

export type Take = (typeof SEGMENTOS)[number]["take"];
const p = (w: string, s: number, chave?: boolean): Palavra => (chave ? { w, s, chave } : { w, s });

export const PALAVRAS: Record<Take, Palavra[]> = {
  IMG_5708: [p("Janelinha", 0.65), p("número", 1.7), p("5", 2.1, true), p("do", 2.74), p("Advento", 2.98), p("Sem", 3.58), p("Extremos.", 3.68)],
  IMG_5709: [p("O", 0.75), p("hábito", 0.96), p("de", 1.4), p("hoje", 1.62), p("é", 1.84), p("fazer", 2.14), p("uma", 2.42), p("panela", 2.66, true), p("de", 3.02), p("sopa", 3.18, true), p("de", 3.4), p("legumes", 3.58), p("para", 4.0), p("os", 4.22), p("próximos", 4.38), p("dias.", 4.78)],
  IMG_5710: [p("A", 0.7), p("sopa", 0.84), p("de", 1.12), p("legumes", 1.28), p("é", 1.6), p("das", 1.8), p("formas", 1.92), p("mais", 2.22), p("simples", 2.56, true), p("de", 2.86), p("comer", 3.06), p("legumes.", 3.24, true)],
  IMG_5711: [p("Dá", 0.5), p("fibra,", 0.68, true), p("volume,", 1.44, true), p("saciedade", 1.98, true), p("e", 2.64), p("ainda", 3.16), p("aquece", 3.36, true), p("naqueles", 3.7), p("dias", 4.04), p("mais", 4.36), p("frios.", 4.72)],
  IMG_5712: [p("Começar", 0.52), p("a", 0.96), p("refeição", 1.12), p("com", 1.58), p("um", 1.78), p("prato", 1.96), p("de", 2.18), p("sopa", 2.32, true), p("ajuda-nos", 2.74), p("a", 3.34), p("chegar", 3.46), p("ao", 3.64), p("prato", 3.78), p("principal", 4.02), p("com", 4.54), p("menos", 4.78, true), p("fome.", 4.98, true)],
  IMG_5713: [p("Faz", 0.0), p("uma", 0.8), p("panela", 0.98), p("grande,", 1.32, true), p("guarda", 1.92), p("no", 2.16), p("frigorífico", 2.3, true), p("até", 2.92), p("três", 3.08), p("dias", 3.36), p("ou", 3.62), p("então", 4.04), p("congela", 4.38, true), p("para", 4.82), p("aquelas", 5.08), p("semanas", 5.26), p("mais", 5.54), p("corridas.", 5.78)],
  IMG_5714: [p("Usa", 0.65), p("os", 0.96), p("legumes", 1.08), p("que", 1.38), p("tiveres", 1.56), p("em", 1.92), p("casa:", 2.06, true), p("abóbora,", 2.98), p("alho-francês,", 3.54), p("brócolos,", 4.56), p("o", 5.2), p("que", 5.3), p("houver.", 5.42), p("Conta-me,", 6.54), p("que", 7.1), p("sopa", 7.22, true), p("escolheste", 7.46), p("fazer", 7.76), p("hoje?", 8.0)],
};

export const DURACAO_FECHO = 3.2;

export const { inicios: INICIOS, fimFala: FIM_FALA, duracaoTotal: DURACAO_TOTAL, noReels, quando, gruposLegenda } =
  criarLinhaDoTempo(SEGMENTOS, PALAVRAS, DURACAO_FECHO);
