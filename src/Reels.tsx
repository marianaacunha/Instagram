import { AbsoluteFill } from "remotion";
import { SAFE_AREA } from "./safeArea";

// Reels em branco. A montagem real entra aqui depois que a identidade visual
// e o primeiro vídeo forem aprovados.
export const Reels: React.FC<{ mostrarAreaSegura: boolean }> = ({
  mostrarAreaSegura,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#111" }}>
      {mostrarAreaSegura ? (
        <div
          style={{
            position: "absolute",
            top: SAFE_AREA.top,
            bottom: SAFE_AREA.bottom,
            left: SAFE_AREA.left,
            right: SAFE_AREA.right,
            border: "4px dashed rgba(255,255,255,0.5)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
