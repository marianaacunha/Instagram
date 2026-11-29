// Opção C, "Respiro sálvia": etiqueta fina como nos carrosséis do feed, legenda
// discreta em creme e fecho com o vídeo a encolher para um cartão sobre sálvia.
// Referências: o feed (carrosséis) + Mariana R. (07) + Luíza (03).
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../identidade";
import { SAFE_AREA } from "../safeArea";
import { FaixaLegenda, Legendas, Take, usePop } from "./comum";
import { frameDe, Grupo } from "./take";

const sombra = "0 2px 14px rgba(0,0,0,0.4)";

const Discreta: React.FC<{ g: Grupo }> = ({ g }) => {
  const p = usePop();
  return (
    <FaixaLegenda>
      <div style={{ display: "flex", alignItems: "baseline", gap: 16, opacity: p }}>
        {g.partes.map((pt, i) => (
          <span
            key={i}
            style={
              pt.chave
                ? {
                    fontFamily: FONTE_TITULO,
                    fontStyle: "italic",
                    fontWeight: 500,
                    fontSize: 84,
                    color: CORES.creme,
                    textShadow: sombra,
                    borderBottom: `4px solid ${CORES.dourado}`,
                    lineHeight: 1.05,
                  }
                : {
                    fontFamily: FONTE_LEGENDA,
                    fontWeight: 600,
                    fontSize: 44,
                    color: CORES.creme,
                    textShadow: sombra,
                  }
            }
          >
            {pt.t}
          </span>
        ))}
      </div>
    </FaixaLegenda>
  );
};

const EtiquetaFina: React.FC<{ op: number }> = ({ op }) => (
  <AbsoluteFill
    style={{
      top: SAFE_AREA.top + 50,
      left: SAFE_AREA.left + 50,
      right: SAFE_AREA.right + 50,
      bottom: "auto",
      width: "auto",
      height: "auto",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-end",
      opacity: op,
      fontFamily: FONTE_LEGENDA,
      fontWeight: 600,
      fontSize: 26,
      letterSpacing: 7,
      color: CORES.creme,
      textShadow: sombra,
    }}
  >
    <span>
      <div style={{ width: 70, height: 2, background: CORES.creme, marginBottom: 14 }} />
      CALENDÁRIO DO ADVENTO
    </span>
    <span>EP. 01</span>
  </AbsoluteFill>
);

export const EstiloC: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fecho = frameDe(5.68, fps); // "em criança?"
  const s = spring({ frame: frame - fecho, fps, config: { damping: 200 } });
  const escala = interpolate(s, [0, 1], [1, 0.6]);
  const subir = interpolate(s, [0, 1], [0, -170]);
  const raio = interpolate(s, [0, 1], [0, 48]);
  const entra = usePop();

  return (
    <AbsoluteFill style={{ backgroundColor: CORES.salvia }}>
      <AbsoluteFill
        style={{
          transform: `translateY(${subir}px) scale(${escala})`,
          borderRadius: raio / escala,
          overflow: "hidden",
          boxShadow: `0 20px 60px rgba(0,0,0,${0.3 * s})`,
        }}
      >
        <Take />
        <EtiquetaFina op={entra * (1 - s)} />
        <AbsoluteFill style={{ opacity: 1 - s }}>
          <Legendas render={(g) => <Discreta g={g} />} esconder={[6]} />
        </AbsoluteFill>
      </AbsoluteFill>
      {/* Frase final no respiro sálvia */}
      <AbsoluteFill
        style={{
          top: 1500,
          height: "auto",
          alignItems: "center",
          opacity: s,
          transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: FONTE_TITULO,
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: 110,
            color: CORES.creme,
            lineHeight: 1,
          }}
        >
          em criança?
        </div>
        <div style={{ width: 90, height: 2, background: CORES.dourado, marginTop: 26 }} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
