// Opção B, "Palavra gigante": legenda solta sem caixa, palavra-chave grande em
// dourado e uma palavra gigante a ocupar a tela. Imagem ligeiramente mais quente.
// Referências: Mariana R. (06-07) + Paola (02).
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../identidade";
import { FaixaLegenda, Legendas, Take, usePop } from "./comum";
import { frameDe, Grupo } from "./take";

// Sombra dupla: mantém o dourado legível mesmo sobre roupa escura.
const sombra = "0 2px 6px rgba(0,0,0,0.55), 0 0 28px rgba(0,0,0,0.55)";

const Solta: React.FC<{ g: Grupo }> = ({ g }) => {
  const p = usePop();
  return (
    <FaixaLegenda>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 18,
          opacity: p,
          transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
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
                    fontSize: 104,
                    color: CORES.dourado,
                    textShadow: sombra,
                    WebkitTextStroke: `1.5px ${CORES.creme}`,
                    lineHeight: 1,
                  }
                : {
                    fontFamily: FONTE_LEGENDA,
                    fontWeight: 700,
                    fontSize: 48,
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

// "emoção" gigante sobre o peito enquanto é dita (grupo 1).
const PalavraGigante: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const de = frameDe(2.06, fps);
  const ate = frameDe(2.9, fps) + 6;
  const op = interpolate(frame, [de, de + 5, ate - 6, ate], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const escala = interpolate(frame, [de, ate], [1.08, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{ top: 1060, height: 520, alignItems: "center", justifyContent: "center" }}
    >
      <div
        style={{
          opacity: op,
          transform: `scale(${escala})`,
          fontFamily: FONTE_TITULO,
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: 300,
          color: CORES.creme,
          textShadow: "0 4px 40px rgba(0,0,0,0.35)",
          lineHeight: 1,
        }}
      >
        emoção
      </div>
    </AbsoluteFill>
  );
};

export const EstiloB: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: CORES.quasePreto }}>
    <Take style={{ filter: "sepia(0.12) saturate(1.05) contrast(1.04)" }} />
    <PalavraGigante />
    <Legendas render={(g) => <Solta g={g} />} esconder={[1]} />
  </AbsoluteFill>
);
