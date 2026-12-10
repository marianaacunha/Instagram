import { Composition, Folder, Still } from "remotion";
import { CapaCartao, CapaFoto } from "./capas/CapaCalendario";
import { EstiloA } from "./previas/EstiloA";
import { EstiloB } from "./previas/EstiloB";
import { EstiloC } from "./previas/EstiloC";
import { DURACAO } from "./previas/take";
import { AdventoDia } from "./advento/AdventoDia";
import { AdventoDia1 } from "./reels/advento-dia1/AdventoDia1";
import { DURACAO_TOTAL as DURACAO_DIA1 } from "./reels/advento-dia1/dados";
import { AdventoDia2 } from "./reels/advento-dia2/AdventoDia2";
import { DURACAO_TOTAL as DURACAO_DIA2 } from "./reels/advento-dia2/dados";
import { AdventoDia3 } from "./reels/advento-dia3/AdventoDia3";
import { DURACAO_TOTAL as DURACAO_DIA3 } from "./reels/advento-dia3/dados";
import { AdventoDia4, DURACAO_TOTAL as DURACAO_DIA4 } from "./reels/advento-dia4/AdventoDia4";
import { AdventoDia5 } from "./reels/advento-dia5/AdventoDia5";
import { DURACAO_TOTAL as DURACAO_DIA5 } from "./reels/advento-dia5/dados";
import { AdventoDia6, DURACAO_TOTAL as DURACAO_DIA6 } from "./reels/advento-dia6/AdventoDia6";
import { AdventoDia7, DURACAO_TOTAL as DURACAO_DIA7 } from "./reels/advento-dia7/AdventoDia7";
import { AdventoDia8, DURACAO_TOTAL as DURACAO_DIA8 } from "./reels/advento-dia8/AdventoDia8";
import { AdventoDia9, DURACAO_TOTAL as DURACAO_DIA9 } from "./reels/advento-dia9/AdventoDia9";
import { AdventoDia10, DURACAO_TOTAL as DURACAO_DIA10 } from "./reels/advento-dia10/AdventoDia10";
import { DURACAO_EXEMPLO, EXEMPLO_DIA1 } from "./advento/exemploDia1";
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
      <Folder name="Advento-diario">
        <Composition id="AdventoDia1" component={AdventoDia1} durationInFrames={Math.round(DURACAO_DIA1 * REELS.fps)} {...base} />
        <Composition id="AdventoDia2" component={AdventoDia2} durationInFrames={Math.round(DURACAO_DIA2 * REELS.fps)} {...base} />
        <Composition id="AdventoDia3" component={AdventoDia3} durationInFrames={Math.round(DURACAO_DIA3 * REELS.fps)} {...base} />
        <Composition id="AdventoDia4" component={AdventoDia4} durationInFrames={Math.round(DURACAO_DIA4 * REELS.fps)} {...base} />
        <Composition id="AdventoDia5" component={AdventoDia5} durationInFrames={Math.round(DURACAO_DIA5 * REELS.fps)} {...base} />
        <Composition id="AdventoDia6" component={AdventoDia6} durationInFrames={Math.round(DURACAO_DIA6 * REELS.fps)} {...base} />
        <Composition id="AdventoDia7" component={AdventoDia7} durationInFrames={Math.round(DURACAO_DIA7 * REELS.fps)} {...base} />
        <Composition id="AdventoDia8" component={AdventoDia8} durationInFrames={Math.round(DURACAO_DIA8 * REELS.fps)} {...base} />
        <Composition id="AdventoDia9" component={AdventoDia9} durationInFrames={Math.round(DURACAO_DIA9 * REELS.fps)} {...base} />
        <Composition id="AdventoDia10" component={AdventoDia10} durationInFrames={Math.round(DURACAO_DIA10 * REELS.fps)} {...base} />
        <Composition
          id="AdventoDia1-Exemplo"
          component={AdventoDia}
          durationInFrames={Math.round(DURACAO_EXEMPLO * REELS.fps)}
          defaultProps={EXEMPLO_DIA1}
          {...base}
        />
      </Folder>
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
