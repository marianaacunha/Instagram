// Stories "Advento Sem Extremos · Dia 2" (legumes em metade do prato). Versão completa.
// Tempos em segundos no take original (public/takes/<take>-sdr.mp4).
// Palavras = o que ela diz no áudio (aprovado a 2 dez.; "Mantens o fornecedor" → "Manténs os fornecedores").
import { criarLinhaDoTempo, Palavra } from "../../componentes/linhaDoTempo";

export const SEGMENTOS = [
  { take: "IMG_5643", de: 0.45, ate: 2.98 },
  { take: "IMG_5644", de: 0.65, ate: 3.62 },
  { take: "IMG_5644", de: 3.95, ate: 5.42 },
  { take: "IMG_5645", de: 0.55, ate: 5.2 },
  { take: "IMG_5645", de: 5.55, ate: 7.9 },
  { take: "IMG_5646", de: 0.0, ate: 9.85 },
  { take: "IMG_5648", de: 0.3, ate: 5.45 },
  { take: "IMG_5649", de: 0.3, ate: 3.95 },
  { take: "IMG_5650", de: 0.45, ate: 3.45 },
  { take: "IMG_5650", de: 3.83, ate: 4.45 },
  { take: "IMG_5651", de: 0.5, ate: 3.12 },
] as const;

export type Take = (typeof SEGMENTOS)[number]["take"];
const p = (w: string, s: number, chave?: boolean): Palavra => (chave ? { w, s, chave } : { w, s });

export const PALAVRAS: Record<Take, Palavra[]> = {
  IMG_5643: [p("Janelinha", 0.6), p("número", 1.14), p("2", 1.48, true), p("do", 2.16), p("Advento", 2.24), p("Sem", 2.58), p("Extremos.", 2.72)],
  IMG_5644: [p("O", 0.76), p("hábito", 1.04), p("de", 1.36), p("hoje", 1.54), p("é", 1.72), p("colocar", 1.96), p("legumes", 2.3, true), p("em", 2.76), p("metade", 2.96, true), p("do", 3.32), p("prato,", 3.4), p("ao", 4.1), p("almoço", 4.18), p("e", 4.76), p("ao", 5.04), p("jantar.", 5.16)],
  IMG_5645: [p("Os", 0.62), p("legumes", 0.78), p("dão", 1.22), p("volume", 1.62, true), p("ao", 2.06), p("nosso", 2.26), p("prato,", 2.58), p("trazem-nos", 3.1), p("vitaminas,", 3.42, true), p("minerais", 4.18, true), p("e", 4.64), p("fibra.", 4.9, true), p("Ajudam-nos", 5.74), p("a", 6.06), p("ficar", 6.16), p("saciados", 6.4, true), p("durante", 6.92), p("muito", 7.28), p("mais", 7.54), p("tempo.", 7.76)],
  IMG_5646: [p("Mas", 0.05), p("atenção,", 0.58), p("não", 1.18), p("é", 1.36), p("para", 1.42), p("retirar", 1.6, true), p("nada", 2.02), p("do", 2.3), p("teu", 2.52), p("prato.", 2.72), p("Manténs", 3.32), p("os", 3.66), p("fornecedores", 3.94), p("de", 4.34), p("hidratos", 4.4, true), p("de", 4.66), p("carbono,", 4.88), p("os", 5.44), p("fornecedores", 5.54), p("de", 5.96), p("proteína.", 6.14, true), p("Apenas", 6.98), p("juntas", 7.36, true), p("os", 7.62), p("legumes", 7.8), p("e", 8.1), p("com", 8.32), p("isso", 8.48), p("mais", 8.84), p("cor", 9.12, true), p("ao", 9.4), p("teu", 9.6), p("prato.", 9.72)],
  IMG_5648: [p("Podem", 0.4), p("ser", 0.94), p("crus,", 1.16), p("cozinhados,", 1.6), p("salteados", 2.3), p("ou", 2.86), p("assados,", 3.08), p("e", 3.8), p("os", 3.88), p("congelados", 4.08), p("também", 4.66), p("contam.", 5.1, true)],
  IMG_5649: [p("Uma", 0.4), p("dica,", 0.92, true), p("serve", 1.56), p("primeiro", 1.72, true), p("os", 2.1), p("legumes", 2.24), p("e", 2.56), p("só", 2.86), p("depois", 3.04), p("o", 3.4), p("resto.", 3.64)],
  IMG_5650: [p("E", 0.52), p("se", 0.66), p("começares", 0.88), p("a", 1.26), p("tua", 1.38), p("refeição", 1.5), p("com", 1.96), p("um", 2.24), p("prato", 2.38), p("de", 2.64), p("sopa", 2.78, true), p("de", 3.02), p("legumes,", 3.12), p("ainda", 4.06), p("melhor.", 4.18, true)],
  IMG_5651: [p("Conta-me,", 0.6), p("quanto", 1.3), p("do", 1.52), p("teu", 1.8), p("prato", 2.06), p("foi", 2.42), p("verde", 2.68, true), p("hoje?", 2.92)],
};

export const DURACAO_FECHO = 3.2;

export const { inicios: INICIOS, fimFala: FIM_FALA, duracaoTotal: DURACAO_TOTAL, noReels, quando, gruposLegenda } =
  criarLinhaDoTempo(SEGMENTOS, PALAVRAS, DURACAO_FECHO);
