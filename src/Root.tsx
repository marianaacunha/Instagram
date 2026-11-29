import { Composition, Folder, Still } from "remotion";
import { CapaCartao, CapaFoto } from "./capas/CapaCalendario";
import { EstiloA } from "./previas/EstiloA";
import { EstiloB } from "./previas/EstiloB";
import { EstiloC } from "./previas/EstiloC";
import { DURACAO } from "./previas/take";
import { Reels } from "./Reels";
import { CalendarioAdvento } from "./reels/calendario/CalendarioAdvento";
import { DURACAO_TOTAL } from "./reels/calendario/dados";
import { REELS } from "./safeArea";

const base = { fps: REELS.fps, width: REELS.width, height: REELS.height };
const previa = Math.round(DURACAO * REELS.fps);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Reels"
        component={Reels}
        durationInFrames={REELS.fps * 5}
        defaultProps={{ mostrarAreaSegura: true }}
        {...base}
      />
      <Composition
        id="CalendarioAdvento"
        component={CalendarioAdvento}
        durationInFrames={Math.round(DURACAO_TOTAL * REELS.fps)}
        {...base}
      />
      <Folder name="Capas">
        <Still id="CapaCalendario-Foto" component={CapaFoto} width={REELS.width} height={REELS.height} />
        <Still id="CapaCalendario-Cartao" component={CapaCartao} width={REELS.width} height={REELS.height} />
      </Folder>
      <Folder name="Previas-de-estilo">
        <Composition id="EstiloA-Pilula" component={EstiloA} durationInFrames={previa} {...base} />
        <Composition id="EstiloB-PalavraGigante" component={EstiloB} durationInFrames={previa} {...base} />
        <Composition id="EstiloC-RespiroSalvia" component={EstiloC} durationInFrames={previa} {...base} />
      </Folder>
    </>
  );
};
