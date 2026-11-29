import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SAFE_AREA } from "../safeArea";
import { DURACAO, frameDe, GRUPOS, Grupo, INICIO, TAKE } from "./take";

export const Take: React.FC<{ style?: React.CSSProperties }> = ({ style }) => {
  const { fps } = useVideoConfig();
  return (
    <Video
      src={staticFile(TAKE)}
      trimBefore={Math.round(INICIO * fps)}
      durationInFrames={Math.round(DURACAO * fps)}
      style={{ width: "100%", height: "100%", objectFit: "cover", ...style }}
    />
  );
};

// Entrada curta com mola ("pop").
export const usePop = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame, fps, config: { damping: 14, stiffness: 220 } });
};

// Mostra cada grupo da legenda do momento da fala até o próximo grupo.
export const Legendas: React.FC<{
  render: (g: Grupo, i: number) => React.ReactNode;
  esconder?: number[];
}> = ({ render, esconder = [] }) => {
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <>
      {GRUPOS.map((g, i) => {
        if (esconder.includes(i)) return null;
        const de = frameDe(g.s, fps);
        const ate =
          i + 1 < GRUPOS.length ? frameDe(GRUPOS[i + 1].s, fps) : durationInFrames;
        return (
          <Sequence key={i} from={de} durationInFrames={ate - de} layout="none">
            {render(g, i)}
          </Sequence>
        );
      })}
    </>
  );
};

// Faixa da legenda: terço de baixo, sempre dentro da área segura.
export const FaixaLegenda: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <AbsoluteFill
    style={{
      top: 1280,
      bottom: SAFE_AREA.bottom + 140,
      left: SAFE_AREA.left + 40,
      right: SAFE_AREA.right + 40,
      width: "auto",
      height: "auto",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {children}
  </AbsoluteFill>
);
