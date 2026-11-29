// Legenda palavra por palavra no estilo A ("Pílula editorial") — aprovada pela Mariana.
// A pílula fica na tela durante a fala; entre grupos só o texto troca (fade cruzado).
import { useMemo } from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../identidade";
import { SAFE_AREA } from "../safeArea";
import { GrupoLegenda } from "./linhaDoTempo";
import { useT } from "./tempo";

const limpa = (w: string) => w.replace(/[.,:]$/, "");

// A pílula fica na tela durante toda a fala. Entre grupos não volta a "entrar":
// a pílula nova aparece por cima da anterior (fade curto) e o texto troca com fade
// cruzado. Só no início e no fim de cada trecho de fala é que a pílula aparece/desaparece.
const ENTRADA = 0.18; // s, fade de entrada no início de um trecho
const SAIDA = 0.15; // s, fade de saída no fim de um trecho
const TROCA = 0.13; // s, fade da pílula nova por cima da anterior

type Visivel = GrupoLegenda & { continua: boolean; segue: boolean };

export const legendasVisiveis = (grupos: GrupoLegenda[], semLegenda: [number, number][]): Visivel[] => {
  const SEM_LEGENDA = semLegenda;
  const lista = grupos
    .filter((g) => !SEM_LEGENDA.some(([a, b]) => g.de >= a - 0.01 && g.de < b))
    .map((g) => {
      const corte = SEM_LEGENDA.find(([a]) => a > g.de && a < g.ate);
      return { ...g, ate: corte ? corte[0] : g.ate };
    });
  return lista.map((g, i) => ({
    ...g,
    continua: i > 0 && lista[i - 1].ate >= g.de - 0.05,
    segue: i + 1 < lista.length && g.ate >= lista[i + 1].de - 0.05,
  }));
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const CaixaPilula: React.FC<{
  g: GrupoLegenda;
  fundo: number;
  texto: number;
  subir?: number;
  escala?: number;
  corChave?: string;
}> = ({ g, fundo, texto, subir = 0, escala = 1, corChave = CORES.dourado }) => (
  <div style={{ position: "absolute", display: "flex", justifyContent: "center", left: 0, right: 0, top: "50%", transform: "translateY(-50%)" }}>
    <div style={{ position: "relative", transform: `scale(${escala})` }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: CORES.creme,
          borderRadius: 999,
          boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
          opacity: fundo,
        }}
      />
      <div
        style={{
          position: "relative",
          padding: "14px 44px 18px",
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          whiteSpace: "nowrap",
          opacity: texto,
          transform: `translateY(${subir}px)`,
        }}
      >
        {g.palavras.map((pt, i) => (
          <span
            key={i}
            style={
              pt.chave
                ? { fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 76, color: corChave, lineHeight: 1 }
                : { fontFamily: FONTE_LEGENDA, fontWeight: 500, fontSize: 46, color: CORES.quasePreto }
            }
          >
            {limpa(pt.w)}
          </span>
        ))}
      </div>
    </div>
  </div>
);

// Legenda do estilo A (pílula editorial, sem piscar).
// `semLegenda`: trechos [de, ate] em que um elemento ocupa o lugar da legenda.
// `corChave`: cor da palavra em destaque (dourado nos Reels, verde na série do Advento).
export const LegendaPilula: React.FC<{ grupos: GrupoLegenda[]; semLegenda?: [number, number][]; corChave?: string }> = ({
  grupos,
  semLegenda = [],
  corChave,
}) => {
  const VISIVEIS = useMemo(() => legendasVisiveis(grupos, semLegenda), [grupos, semLegenda]);
  const t = useT();
  const i = VISIVEIS.findIndex((g) => t >= g.de && t < g.ate);
  if (i < 0) return null;
  const g = VISIVEIS[i];
  const dt = t - g.de;
  // Saída suave no fim de um trecho de fala (quando não há grupo logo a seguir).
  const saidaFim = g.segue ? 1 : interpolate(t, [g.ate - SAIDA, g.ate], [1, 0], clamp);

  let atual: React.ReactNode;
  let anterior: React.ReactNode = null;
  if (g.continua) {
    const prev = VISIVEIS[i - 1];
    const fundoNovo = interpolate(dt, [0, TROCA], [0, 1], clamp);
    const textoNovo = interpolate(dt, [0.03, 0.03 + TROCA], [0, 1], clamp);
    anterior =
      dt < TROCA * 2 ? (
        <CaixaPilula
          corChave={corChave}
          g={prev}
          fundo={interpolate(dt, [TROCA, TROCA * 2], [1, 0], clamp)}
          texto={interpolate(dt, [0, 0.08], [1, 0], clamp)}
        />
      ) : null;
    atual = (
      <CaixaPilula corChave={corChave} g={g} fundo={fundoNovo * saidaFim} texto={textoNovo * saidaFim} subir={interpolate(textoNovo, [0, 1], [6, 0])} />
    );
  } else {
    const entra = interpolate(dt, [0, ENTRADA], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
    atual = (
      <CaixaPilula corChave={corChave} g={g} fundo={entra * saidaFim} texto={entra * saidaFim} escala={interpolate(entra, [0, 1], [0.96, 1])} />
    );
  }
  return (
    <AbsoluteFill style={{ top: 1290, bottom: SAFE_AREA.bottom + 150, height: "auto", justifyContent: "center" }}>
      <div style={{ position: "relative", height: 110, display: "flex", alignItems: "center" }}>
        {anterior}
        {atual}
      </div>
    </AbsoluteFill>
  );
};

