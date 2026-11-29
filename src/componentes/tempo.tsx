// Ajudas de tempo e som para os Reels. Tudo usa o relógio global do Reels (segundos),
// para cada elemento ficar preso ao momento da fala.
import { Audio } from "@remotion/media";
import { interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

export const usePopEm = (inicio: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - Math.round(inicio * fps), fps, config: { damping: 14, stiffness: 220 } });
};

// Mostra os filhos só entre `de` e `ate` (segundos). Não reinicia o relógio: os elementos
// usam o tempo global do Reels, preso à fala.
export const Em: React.FC<{ de: number; ate: number; children: React.ReactNode }> = ({ de, ate, children }) => {
  const t = useT();
  return t >= de && t < ate ? <>{children}</> : null;
};

export const saida = (t: number, ate: number, d = 0.2) =>
  interpolate(t, [ate - d, ate], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const Som: React.FC<{ em: number; som: string; volume?: number }> = ({ em, som, volume = 0.5 }) => {
  const { fps } = useVideoConfig();
  return (
    <Sequence from={Math.round(em * fps)} layout="none">
      <Audio src={staticFile(`assets/sons/${som}.wav`)} volume={volume} />
    </Sequence>
  );
};

