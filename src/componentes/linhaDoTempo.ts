// Linha do tempo de um Reels falado: trechos dos takes em sequência + palavras com tempo.
// Tudo o que entra no vídeo (legenda, stickers, sons) é preso a uma palavra com `quando`.

export type Palavra = { w: string; s: number; chave?: boolean };
export type Segmento = { take: string; de: number; ate: number };
export type GrupoLegenda = { palavras: Palavra[]; de: number; ate: number };

export const criarLinhaDoTempo = (
  segmentos: readonly Segmento[],
  palavras: Record<string, Palavra[]>,
  duracaoFecho = 0,
) => {
  const inicios = segmentos.reduce<number[]>(
    (acc, _seg, i) => [...acc, i === 0 ? 0 : acc[i - 1] + (segmentos[i - 1].ate - segmentos[i - 1].de)],
    [],
  );
  const ultimo = segmentos[segmentos.length - 1];
  const fimFala = inicios[inicios.length - 1] + (ultimo.ate - ultimo.de);
  const duracaoTotal = fimFala + duracaoFecho;

  // Instante s do take X → segundos no Reels.
  const noReels = (take: string, s: number): number => {
    for (let i = 0; i < segmentos.length; i++) {
      const seg = segmentos[i];
      if (seg.take === take && s >= seg.de - 0.05 && s <= seg.ate + 0.05) {
        return inicios[i] + Math.max(0, s - seg.de);
      }
    }
    throw new Error(`Instante ${s}s do take ${take} não está em nenhum trecho usado`);
  };

  // Momento (no Reels) em que a palavra é dita. Ex.: quando("IMG_5570", "chocolate,")
  const quando = (take: string, palavra: string, ocorrencia = 1): number => {
    const p = (palavras[take] ?? []).filter((x) => x.w === palavra)[ocorrencia - 1];
    if (!p) throw new Error(`Palavra "${palavra}" não encontrada no take ${take}`);
    return noReels(take, p.s);
  };

  // Legenda palavra por palavra: 1 a 3 palavras, quebra na pontuação; a palavra curta
  // antes de uma palavra-chave vai junto com ela ("a janelinha").
  const gruposLegenda = (): GrupoLegenda[] => {
    const grupos: { palavras: Palavra[]; de: number }[] = [];
    const takesUsados = [...new Set(segmentos.map((s) => s.take))];
    for (const take of takesUsados) {
      const lista = palavras[take] ?? [];
      let atual: Palavra[] = [];
      const fecha = () => {
        if (atual.length) grupos.push({ palavras: atual, de: noReels(take, atual[0].s) });
        atual = [];
      };
      lista.forEach((p, i) => {
        atual.push(p);
        const prox = lista[i + 1];
        const depois = lista[i + 2];
        const pontuacao = /[.,:?!…]$/.test(p.w);
        const cheia = atual.length >= 3 || (p.chave && atual.length >= 2);
        const guardaParaChave = atual.length >= 2 && !!prox && prox.w.length <= 3 && !!depois?.chave;
        if (pontuacao || cheia || guardaParaChave) fecha();
      });
      fecha();
    }
    grupos.sort((a, b) => a.de - b.de);
    return grupos.map((g, i) => {
      const prox = i + 1 < grupos.length ? grupos[i + 1].de : fimFala;
      return { ...g, ate: Math.min(prox, g.de + 1.4) };
    });
  };

  return { inicios, fimFala, duracaoTotal, noReels, quando, gruposLegenda };
};
