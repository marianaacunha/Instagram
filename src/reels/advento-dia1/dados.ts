// Stories "Advento Sem Extremos · Dia 1" (copo de água ao acordar). Versão completa.
// Tempos em segundos no take original (public/takes/<take>-sdr.mp4).
// Catálogo: originais/catalogo-advento-dia1.md. Palavras = o que ela diz no áudio
// (transcrição revista: "com cedo" → "com sede", "na sua homagem" → "na sondagem").
import { criarLinhaDoTempo, Palavra } from "../../componentes/linhaDoTempo";

// Trechos usados, em ordem; cada take entra uma vez (pausas > 0,4 s cortadas).
export const SEGMENTOS = [
  { take: "IMG_5609", de: 0.6, ate: 4.0 },
  { take: "IMG_5610", de: 0.6, ate: 4.0 },
  { take: "IMG_5613", de: 0.0, ate: 1.95 },
  { take: "IMG_5613", de: 2.3, ate: 5.9 },
  { take: "IMG_5614", de: 0.62, ate: 3.25 },
  { take: "IMG_5614", de: 3.7, ate: 6.25 },
  { take: "IMG_5614", de: 6.74, ate: 9.45 },
  { take: "IMG_5616", de: 0.3, ate: 8.6 },
  { take: "IMG_5617", de: 0.5, ate: 3.92 },
  { take: "IMG_5617", de: 4.3, ate: 9.1 },
  { take: "IMG_5618", de: 0.7, ate: 1.52 },
  { take: "IMG_5618", de: 1.84, ate: 5.62 },
  { take: "IMG_5619", de: 0.4, ate: 2.75 },
] as const;

export type Take = (typeof SEGMENTOS)[number]["take"];

const p = (w: string, s: number, chave?: boolean): Palavra => (chave ? { w, s, chave } : { w, s });

export const PALAVRAS: Record<Take, Palavra[]> = {
  IMG_5609: [p("Janelinha", 0.75), p("número", 1.72), p("1", 2.12, true), p("do", 2.64), p("Advento", 2.88), p("Sem", 3.6), p("Extremos.", 3.78)],
  IMG_5610: [p("O", 0.75), p("primeiro", 0.94), p("hábito", 1.2), p("é", 1.74), p("começar", 1.98), p("o", 2.38), p("dia", 2.6), p("com", 2.96), p("um", 3.36), p("copo", 3.5), p("de", 3.72), p("água.", 3.94, true)],
  IMG_5613: [p("Durante", 0.0), p("a", 0.28), p("noite", 0.42, true), p("passamos", 0.74), p("horas", 1.32), p("sem", 1.6), p("beber", 1.82, true), p("e", 2.35), p("depois", 2.54), p("só", 2.78), p("nos", 2.94), p("lembramos", 3.08), p("da", 3.44), p("água", 3.66), p("a", 3.9), p("meio", 4.16), p("da", 4.3), p("manhã", 4.44, true), p("ou", 4.72), p("até", 5.1), p("ao", 5.28), p("almoço.", 5.48, true)],
  IMG_5614: [p("E", 0.75), p("a", 0.9), p("falta", 1.02), p("de", 1.28), p("água", 1.66, true), p("nem", 1.86), p("sempre", 2.2), p("aparece", 2.48), p("com", 2.86), p("sede,", 3.08, true), p("pode", 3.78), p("aparecer", 3.88), p("com", 4.28), p("dor", 4.52), p("de", 4.64), p("cabeça,", 4.86), p("cansaço", 5.6), p("e", 6.77), p("até,", 6.98), p("às", 7.4), p("vezes,", 7.82), p("confundimo-la", 8.34), p("com", 9.04), p("fome.", 9.24, true)],
  IMG_5616: [p("Não", 0.35), p("precisa", 1.0), p("de", 1.44), p("ser", 1.68), p("água", 2.04), p("com", 2.24), p("limão,", 2.42, true), p("não", 2.95), p("precisa", 3.12), p("de", 3.34), p("ser", 3.56), p("nada", 3.68), p("especial,", 3.88, true), p("basta", 4.9), p("um", 5.1), p("copo", 5.4), p("de", 5.72), p("água", 5.86), p("simples", 6.08, true), p("ao", 6.56), p("acordar.", 6.94, true), p("Já", 7.62), p("é", 7.7), p("um", 7.76), p("ótimo", 7.92, true), p("começo!", 8.24, true)],
  IMG_5617: [p("Uma", 0.6), p("dica,", 1.1, true), p("deixa", 1.86), p("o", 2.08), p("copo", 2.3), p("de", 2.66), p("água", 2.74), p("ou", 2.94), p("até", 3.2), p("a", 3.4), p("garrafa", 3.52), p("na", 4.32), p("tua", 4.56), p("mesa", 4.7), p("de", 4.92), p("cabeceira", 5.08, true), p("ou", 5.58), p("até", 5.9), p("ao", 6.44), p("lado", 6.62), p("da", 6.72), p("tua", 6.9), p("máquina", 7.02), p("de", 7.28), p("café,", 7.54, true), p("assim", 8.1), p("não", 8.36), p("se", 8.7), p("esquece.", 8.86)],
  IMG_5618: [p("E", 0.8), p("ao", 0.96), p("longo", 1.04), p("do", 1.16), p("dia,", 1.34), p("vai", 1.98), p("bebendo", 2.14), p("aos", 2.42), p("poucos.", 2.62, true), p("Não", 3.24), p("precisas", 3.54), p("de", 3.98), p("beber", 4.14), p("litros", 4.3, true), p("de", 4.72), p("uma", 4.9), p("única", 5.1), p("vez.", 5.36)],
  IMG_5619: [p("Fizeste", 0.58), p("hoje?", 1.24, true), p("Diz-me", 1.9), p("na", 2.2), p("sondagem.", 2.32, true)],
};

export const DURACAO_FECHO = 3.2; // cartão final com espaço para a sondagem

export const { inicios: INICIOS, fimFala: FIM_FALA, duracaoTotal: DURACAO_TOTAL, noReels, quando, gruposLegenda } =
  criarLinhaDoTempo(SEGMENTOS, PALAVRAS, DURACAO_FECHO);
