// Opção A, "Pílula editorial": legenda numa pílula creme + etiqueta em caixa no gancho.
// Referências: Fabiana (04) + Paola (02).
import { AbsoluteFill, interpolate, Sequence, useCurrentFrame } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../identidade";
import { SAFE_AREA } from "../safeArea";
import { FaixaLegenda, Legendas, Take, usePop } from "./comum";
import { Grupo } from "./take";

const Pilula: React.FC<{ g: Grupo }> = ({ g }) => {
  const p = usePop();
  return (
    <FaixaLegenda>
      <div
        style={{
          transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`,
          opacity: p,
          background: CORES.creme,
          borderRadius: 999,
          padding: "14px 44px 18px",
          display: "flex",
          alignItems: "baseline",
          gap: 16,
          boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
        }}
      >
        {g.partes.map((pt, i) => (
          <span
            key={i}
            style={
              pt.chave
                ? {
                    fontFamily: FONTE_TITULO,
                    fontStyle: "italic",
                    fontWeight: 600,
                    fontSize: 76,
                    color: CORES.dourado,
                    lineHeight: 1,
                  }
                : {
                    fontFamily: FONTE_LEGENDA,
                    fontWeight: 500,
                    fontSize: 46,
                    color: CORES.quasePreto,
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

const Etiqueta: React.FC = () => {
  const p = usePop();
  const frame = useCurrentFrame();
  const sair = interpolate(frame, [62, 72], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        top: SAFE_AREA.top + 60,
        bottom: "auto",
        height: "auto",
        alignItems: "center",
        opacity: p * sair,
        transform: `translateY(${interpolate(p, [0, 1], [-20, 0])}px)`,
      }}
    >
      <div
        style={{
          background: CORES.salviaClara,
          color: CORES.quasePreto,
          fontFamily: FONTE_LEGENDA,
          fontWeight: 600,
          fontSize: 34,
          letterSpacing: 8,
          padding: "14px 28px",
        }}
      >
        CALENDÁRIO DO ADVENTO
      </div>
      <div
        style={{
          marginTop: 10,
          background: CORES.creme,
          color: CORES.dourado,
          fontFamily: FONTE_TITULO,
          fontStyle: "italic",
          fontWeight: 600,
          fontSize: 58,
          padding: "2px 26px 8px",
        }}
      >
        versão nutricionista
      </div>
    </AbsoluteFill>
  );
};

export const EstiloA: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: CORES.quasePreto }}>
    <Take />
    <Sequence durationInFrames={72} layout="none">
      <Etiqueta />
    </Sequence>
    <Legendas render={(g) => <Pilula g={g} />} />
  </AbsoluteFill>
);
