// Série diária "Advento Sem Extremos" (referencias/planeamento-dezembro.md).
// Edição leve: imagem original, rótulo do dia no topo, legenda em pílula com o hábito
// a verde e um pop-up de Natal (pinheiro → laço → estrelinhas, a alternar pelos dias).
import { Video } from "@remotion/media";
import { AbsoluteFill, Img, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../identidade";
import { Estrela, Laco, NATAL } from "../componentes/stickers";
import { LegendaPilula } from "../componentes/LegendaPilula";
import { GrupoLegenda } from "../componentes/linhaDoTempo";
import { usePopEm, useT } from "../componentes/tempo";
import { Pinheiro } from "./Pinheiro";

// Área segura dos stories: barra de progresso + perfil no topo, "Enviar mensagem" em baixo.
export const SAFE_STORY = { top: 220, bottom: 250, lados: 40 } as const;

export type PopUp = "pinheiro" | "laco" | "estrelas";
export const popUpDoDia = (dia: number): PopUp => (["pinheiro", "laco", "estrelas"] as const)[(dia - 1) % 3];

export type AdventoDiaProps = {
  dia: number;
  // Vídeo do dia (staticFile) ou, para prévias, uma imagem parada.
  video?: string;
  imagem?: string;
  grupos: GrupoLegenda[];
  popUpEm: number; // segundos, preso à palavra do hábito
};

// Rótulo do dia no topo, à esquerda (fica sobre a cortina, longe do rosto).
const Rotulo: React.FC<{ dia: number }> = ({ dia }) => {
  const t = useT();
  const entra = interpolate(t, [0.1, 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_STORY.top,
        left: SAFE_STORY.lados,
        opacity: entra,
        transform: `translateY(${(1 - entra) * -12}px)`,
        background: NATAL.verde,
        borderRadius: 26,
        padding: "14px 26px 16px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <span
        style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 18, letterSpacing: 4, color: NATAL.estrela }}
      >
        ADVENTO SEM EXTREMOS
      </span>
      <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Estrela tamanho={26} />
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 58, color: CORES.creme, lineHeight: 1.05 }}>
          Dia {dia}
        </span>
      </span>
    </div>
  );
};

// Pop-up de Natal: entra com mola no momento do hábito, sobre a almofada clara, ao lado do rosto (sem o tapar).
const PopUpNatal: React.FC<{ tipo: PopUp; em: number }> = ({ tipo, em }) => {
  const p = usePopEm(em);
  const t = useT();
  const balanco = Math.sin((t - em) * 2.4) * 4;
  const estilo: React.CSSProperties = {
    position: "absolute",
    right: 40,
    top: 560,
    transform: `scale(${p}) rotate(${balanco * p}deg)`,
    transformOrigin: "center bottom",
    filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))",
  };
  if (tipo === "pinheiro") return <Pinheiro largura={170} style={estilo} />;
  if (tipo === "laco") return <Laco largura={210} style={estilo} />;
  return (
    <div style={{ ...estilo, width: 200, height: 200 }}>
      <Estrela tamanho={110} style={{ position: "absolute", left: 40, top: 40 }} />
      <Estrela tamanho={54} style={{ position: "absolute", left: 0, top: 0 }} />
      <Estrela tamanho={44} style={{ position: "absolute", right: 0, top: 150 }} />
    </div>
  );
};

export const AdventoDia: React.FC<AdventoDiaProps> = ({ dia, video, imagem, grupos, popUpEm }) => (
  <AbsoluteFill style={{ background: "black" }}>
    {video ? (
      <Video src={staticFile(video)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    ) : imagem ? (
      <Img src={staticFile(imagem)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    ) : null}
    <Rotulo dia={dia} />
    <PopUpNatal tipo={popUpDoDia(dia)} em={popUpEm} />
    <LegendaPilula grupos={grupos} corChave={NATAL.verde} />
  </AbsoluteFill>
);
