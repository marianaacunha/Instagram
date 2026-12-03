// Stories "Advento Sem Extremos · Dia 3" (lista de compras antes do supermercado). Versão completa.
// Tempos em segundos no take original (public/takes/<take>-sdr.mp4).
// Palavras = o que ela diz no áudio (aprovado a 3 dez.; correções da transcrição: "a lista", "ires",
// "comprares", "organiza", "vás", "doce de que", "não por impulso").
import { criarLinhaDoTempo, Palavra } from "../../componentes/linhaDoTempo";

export const SEGMENTOS = [
  { take: "IMG_5670", de: 0.0, ate: 3.7 },
  { take: "IMG_5671", de: 0.7, ate: 3.62 },
  { take: "IMG_5671", de: 3.88, ate: 5.95 },
  { take: "IMG_5672", de: 0.65, ate: 3.1 },
  { take: "IMG_5672", de: 3.5, ate: 8.72 },
  { take: "IMG_5673", de: 0.0, ate: 3.92 },
  { take: "IMG_5673", de: 4.28, ate: 6.45 },
  { take: "IMG_5674", de: 0.6, ate: 3.1 },
  { take: "IMG_5674", de: 3.4, ate: 7.35 },
  { take: "IMG_5675", de: 0.3, ate: 3.0 },
  { take: "IMG_5675", de: 3.38, ate: 6.62 },
  { take: "IMG_5675", de: 6.95, ate: 8.85 },
  { take: "IMG_5676", de: 0.0, ate: 6.95 },
  { take: "IMG_5677", de: 0.0, ate: 3.45 },
  { take: "IMG_5679", de: 0.6, ate: 3.28 },
] as const;

export type Take = (typeof SEGMENTOS)[number]["take"];
const p = (w: string, s: number, chave?: boolean): Palavra => (chave ? { w, s, chave } : { w, s });

export const PALAVRAS: Record<Take, Palavra[]> = {
  IMG_5670: [p("Janelinha", 0.0), p("número", 1.3), p("3", 1.66, true), p("do", 2.24), p("Advento", 2.52), p("Sem", 3.12), p("Extremos.", 3.28)],
  IMG_5671: [p("O", 0.8), p("hábito", 0.92), p("de", 1.34), p("hoje", 1.52), p("é", 1.68), p("escrever", 2.1), p("a", 2.58), p("lista", 2.76, true), p("de", 3.08), p("compras", 3.4, true), p("antes", 3.94), p("de", 4.58), p("ires", 4.92), p("ao", 5.14), p("supermercado.", 5.38)],
  IMG_5672: [p("Parece", 0.8), p("simples,", 1.14), p("mas", 1.92), p("faz", 2.0), p("muita", 2.24), p("diferença.", 2.56, true), p("Quem", 3.64), p("vai", 3.76), p("às", 4.12), p("compras", 4.56), p("com", 4.96), p("a", 5.22), p("lista", 5.38), p("compra", 5.76), p("com", 6.42), p("critério,", 6.86, true), p("e", 7.4), p("não", 7.82), p("por", 8.08), p("impulso.", 8.4, true)],
  IMG_5673: [p("E", 0.0), p("nesta", 0.62), p("altura,", 0.88), p("com", 1.72), p("tantas", 1.82), p("promoções", 2.18, true), p("e", 2.82), p("doces", 3.06), p("de", 3.4), p("Natal,", 3.56, true), p("isso", 4.4), p("conta", 4.98), p("ainda", 5.4), p("mais.", 6.08, true)],
  IMG_5674: [p("Começa", 0.8), p("por", 1.32), p("pensar", 1.54), p("nas", 1.9), p("refeições", 2.08, true), p("da", 2.5), p("semana.", 2.72), p("Espreita", 3.44), p("o", 4.02), p("frigorífico", 4.3, true), p("e", 5.0), p("a", 5.14), p("despensa,", 5.3, true), p("para", 5.76), p("não", 6.06), p("comprares", 6.34), p("a", 7.0), p("dobrar.", 7.12, true)],
  IMG_5675: [p("Depois,", 0.4), p("organiza", 1.28), p("a", 1.48), p("tua", 1.66), p("lista", 1.8), p("por", 2.14), p("secções:", 2.48, true), p("fruta,", 3.48), p("legumes,", 4.12), p("laticínios,", 4.76), p("carne,", 6.02), p("peixe.", 6.3), p("Assim", 7.12), p("andas", 7.5), p("menos", 8.02, true), p("às", 8.28), p("voltas.", 8.46)],
  IMG_5676: [p("E", 0.0), p("sim,", 0.58), p("podes", 1.36), p("colocar", 1.58), p("aquele", 2.06), p("doce", 2.46, true), p("de", 2.9), p("que", 2.98), p("tanto", 3.04), p("gostas.", 3.34), p("Escolhido", 4.12), p("com", 4.74), p("intenção,", 5.08, true), p("e", 5.78), p("não", 6.16), p("por", 6.34), p("impulso.", 6.56)],
  IMG_5677: [p("Uma", 0.0), p("dica", 0.74, true), p("extra:", 1.02), p("não", 1.78), p("vás", 1.96), p("às", 2.36), p("compras", 2.7), p("com", 3.06), p("fome.", 3.3, true)],
  IMG_5679: [p("Fizeste", 0.88), p("a", 1.38), p("tua", 1.5), p("lista?", 1.6, true), p("Diz-me", 2.28), p("na", 2.64), p("sondagem.", 2.8)],
};

export const DURACAO_FECHO = 3.2;

export const { inicios: INICIOS, fimFala: FIM_FALA, duracaoTotal: DURACAO_TOTAL, noReels, quando, gruposLegenda } =
  criarLinhaDoTempo(SEGMENTOS, PALAVRAS, DURACAO_FECHO);
