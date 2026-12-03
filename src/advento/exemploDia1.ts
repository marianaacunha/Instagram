// Exemplo do Dia 1 sobre uma imagem parada do reel (prévia do modelo, sem áudio).
// Quando chegar o vídeo do dia, as palavras vêm da transcrição (scripts/transcrever.py).
import { GrupoLegenda } from "../componentes/linhaDoTempo";
import { AdventoDiaProps } from "./AdventoDia";

const grupos: GrupoLegenda[] = [
  { palavras: [{ w: "Começa", s: 0.6 }, { w: "o", s: 1.0 }, { w: "dia", s: 1.1 }], de: 0.6, ate: 1.6 },
  { palavras: [{ w: "com", s: 1.6 }, { w: "um", s: 1.8 }, { w: "copo", s: 1.9 }], de: 1.6, ate: 2.4 },
  { palavras: [{ w: "de", s: 2.4 }, { w: "água.", s: 2.6, chave: true }], de: 2.4, ate: 4 },
];

export const EXEMPLO_DIA1: AdventoDiaProps = {
  dia: 1,
  imagem: "assets/capa-calendario-foto.png",
  grupos,
  popUpEm: 2.6,
};
export const DURACAO_EXEMPLO = 4.5;
