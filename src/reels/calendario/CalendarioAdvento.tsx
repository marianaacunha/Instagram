// Reels "Calendário do Advento". Estilo A (pílula editorial) + elementos do story de anúncio.
// Cada elemento está preso à palavra em que entra (função `quando`).
import { Audio, Video } from "@remotion/media";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useVideoConfig,
} from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { SAFE_AREA } from "../../safeArea";
import { Chocolate, Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { LegendaPilula } from "../../componentes/LegendaPilula";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import {
  DURACAO_TOTAL,
  FIM_FALA,
  gruposLegenda,
  INICIOS,
  noReels,
  quando,
  SEGMENTOS,
} from "./dados";

// ---------- Momentos (segundos na linha do tempo, presos à fala) ----------
const M = {
  janelinha1: quando("IMG_5564", "a"),
  fimGancho: INICIOS[1],
  contar: quando("IMG_5566", "contar"),
  correr: quando("IMG_5566", "Correr"),
  compras: quando("IMG_5569", "compras,"),
  jantares: quando("IMG_5569", "jantares,"),
  listas: quando("IMG_5569", "listas…"),
  eQuase: quando("IMG_5569", "e"),
  quase: quando("IMG_5569", "quase"),
  fimPB: INICIOS[4],
  umaJanelinha: quando("IMG_5570", "uma"),
  porDia: quando("IMG_5570", "por"),
  fimSeg4: INICIOS[5],
  aoInves: quando("IMG_5570", "ao"),
  deChocolate: quando("IMG_5570", "de", 1),
  habito: quando("IMG_5570", "hábito."),
  pequeno: quando("IMG_5571", "Pequeno,"),
  simples: quando("IMG_5571", "simples"),
  sem: quando("IMG_5571", "sem"),
  daqueles: quando("IMG_5571", "Daqueles"),
  de1: quando("IMG_5574", "De"),
  um: quando("IMG_5574", "1"),
  vinteQuatro: quando("IMG_5574", "24"),
  dezembro: quando("IMG_5574", "de"),
  vamos: quando("IMG_5574", "Vamos"),
};

// Trechos em que um elemento ocupa o lugar da legenda.
const SEM_LEGENDA: [number, number][] = [
  [M.compras, M.eQuase],
  [M.pequeno, M.daqueles],
  [M.de1, M.vamos],
  [M.vamos, DURACAO_TOTAL],
];

const GRUPOS = gruposLegenda();

// Zoom por trecho de fala: disfarça os cortes dentro do mesmo take e dá ritmo ao gancho.
const ZOOM: [number, number][] = [
  [0, 1],
  [quando("IMG_5564", "emoção"), 1.08],
  [M.janelinha1, 1],
  [quando("IMG_5564", "do", 2), 1.1],
  [quando("IMG_5564", "em"), 1],
  [INICIOS[3], 1.07],
  [INICIOS[4], 1],
  [INICIOS[5], 1.07],
  [INICIOS[6], 1],
  [INICIOS[7], 1.05],
];
const zoomEm = (t: number) => ZOOM.filter(([de]) => de <= t).pop()![1];

// ---------- Vídeo (trechos aprovados, alinhados pela fala) ----------
const Takes: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = useT();
  const pb = t >= M.quase && t < M.fimPB;
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${zoomEm(t)})`,
        transformOrigin: "50% 28%",
        filter: pb ? "grayscale(1) contrast(1.08)" : undefined,
      }}
    >
      {SEGMENTOS.map((seg, i) => {
        const de = Math.round(INICIOS[i] * fps);
        const dur = Math.round((INICIOS[i] + seg.ate - seg.de) * fps) - de;
        return (
          <Sequence key={i} from={de} durationInFrames={dur} name={`${seg.take} ${seg.de}-${seg.ate}`}>
            <Video
              src={staticFile(`takes/${seg.take}-sdr.mp4`)}
              trimBefore={Math.round(seg.de * fps)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------- Elementos ----------
const EtiquetaGancho: React.FC = () => {
  const t = useT();
  const p = usePopEm(0);
  const op = p * saida(t, 2.4);
  return (
    <AbsoluteFill style={{ top: SAFE_AREA.top + 150, bottom: "auto", height: "auto", alignItems: "center", opacity: op }}>
      <div style={{ background: CORES.salviaClara, color: CORES.quasePreto, fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 34, letterSpacing: 8, padding: "14px 28px" }}>
        CALENDÁRIO DO ADVENTO
      </div>
      <div style={{ marginTop: 10, background: CORES.creme, color: CORES.dourado, fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 58, padding: "2px 26px 8px" }}>
        versão nutricionista
      </div>
    </AbsoluteFill>
  );
};

const GrinaldaTopo: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const t = useT();
  const p = usePopEm(de);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p) * saida(t, ate, 0.3) }}>
      <Grinalda descida={p} />
    </AbsoluteFill>
  );
};

// Janelinha pequena no canto, a abrir-se com uma estrela lá dentro.
const JanelinhaCanto: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.janelinha1);
  const abre = interpolate(t, [M.janelinha1 + 0.35, M.janelinha1 + 0.85], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 790, top: 560, transform: `scale(${p}) rotate(4deg)`, opacity: saida(t, M.fimGancho) }}>
      <Porta largura={190} abertura={abre} dentro={<Estrela tamanho={110} cor={CORES.dourado} />} />
    </div>
  );
};

// "contar os dias": quadradinho do calendário com os números a passar.
const ContarDias: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.contar);
  const n = Math.min(5, 1 + Math.floor(Math.max(0, t - M.contar) / 0.28));
  return (
    <div style={{ position: "absolute", left: 800, top: 560, transform: `scale(${p}) rotate(-3deg)`, opacity: saida(t, M.correr) }}>
      <div style={{ width: 190, height: 210, background: NATAL.creme, borderRadius: 18, border: `5px solid ${CORES.dourado}`, boxShadow: "0 10px 30px rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", alignItems: "center", overflow: "hidden" }}>
        <div style={{ width: "100%", background: NATAL.bordo, color: NATAL.creme, fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 22, letterSpacing: 4, textAlign: "center", padding: "8px 0" }}>
          DEZEMBRO
        </div>
        <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 130, color: CORES.quasePreto, lineHeight: 1.1 }}>{n}</div>
      </div>
    </div>
  );
};

const ItemLista: React.FC<{ em: number; texto: string }> = ({ em, texto }) => {
  const p = usePopEm(em);
  const t = useT();
  if (t < em) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 22, opacity: Math.min(1, p * 1.4), transform: `translateX(${interpolate(p, [0, 1], [-30, 0])}px)` }}>
      <div style={{ width: 52, height: 52, borderRadius: 12, background: CORES.dourado, color: CORES.creme, fontSize: 38, fontWeight: 700, fontFamily: FONTE_LEGENDA, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
      <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: CORES.quasePreto }}>{texto}</span>
    </div>
  );
};

const ListaDezembro: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.compras);
  return (
    <AbsoluteFill style={{ top: 1180, bottom: SAFE_AREA.bottom + 110, height: "auto", alignItems: "center", justifyContent: "center", opacity: saida(t, M.eQuase, 0.15) }}>
      <div style={{ background: CORES.creme, borderRadius: 32, padding: "26px 54px 30px", boxShadow: "0 10px 34px rgba(0,0,0,0.22)", transform: `scale(${interpolate(p, [0, 1], [0.9, 1])})`, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 24, letterSpacing: 6, color: CORES.salvia, marginBottom: 6 }}>DEZEMBRO</div>
        <ItemLista em={M.compras} texto="compras" />
        <ItemLista em={M.jantares} texto="jantares" />
        <ItemLista em={M.listas} texto="listas…" />
      </div>
    </AbsoluteFill>
  );
};

const JanelinhaComLaco: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.umaJanelinha);
  const abre = interpolate(t, [M.porDia, M.porDia + 0.5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 770, top: 560, transform: `scale(${p}) rotate(3deg)`, opacity: saida(t, M.fimSeg4) }}>
      <Porta
        largura={220}
        abertura={abre}
        laco
        dentro={<span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 150, color: CORES.dourado }}>1</span>}
      />
    </div>
  );
};

// "ao invés de chocolate, um hábito": chocolate riscado e estrelinha.
const ChocolateHabito: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.deChocolate);
  const risco = interpolate(t, [M.habito - 0.05, M.habito + 0.25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const brilho = usePopEm(M.habito);
  const fim = INICIOS[6] + 0.7;
  return (
    <div style={{ position: "absolute", left: 80, top: 520, opacity: saida(t, fim), transform: `rotate(-8deg) scale(${p})` }}>
      <div style={{ position: "relative" }}>
        <Chocolate largura={170} />
        <div style={{ position: "absolute", left: -10, top: 104, width: 190 * risco, height: 10, borderRadius: 9, background: CORES.dourado, transform: "rotate(-35deg)", transformOrigin: "left center", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }} />
        {t >= M.habito ? (
          <>
            <Estrela tamanho={70 * brilho} cor={CORES.dourado} style={{ position: "absolute", left: 150, top: -30 }} />
            <Estrela tamanho={40 * brilho} cor={NATAL.estrela} style={{ position: "absolute", left: 190, top: 50 }} />
          </>
        ) : null}
      </div>
    </div>
  );
};

const PilulaLista: React.FC<{ em: number; texto: string; chave?: boolean }> = ({ em, texto }) => {
  const p = usePopEm(em);
  const t = useT();
  if (t < em) return null;
  return (
    <div style={{ opacity: Math.min(1, p * 1.4), transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`, background: CORES.creme, borderRadius: 999, padding: "8px 40px 14px", boxShadow: "0 8px 26px rgba(0,0,0,0.2)" }}>
      <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: CORES.dourado }}>{texto}</span>
    </div>
  );
};

const PequenoSimples: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{ top: 1150, bottom: SAFE_AREA.bottom + 110, height: "auto", alignItems: "center", justifyContent: "center", gap: 14, opacity: saida(t, M.daqueles, 0.15) }}>
      <PilulaLista em={M.pequeno} texto="pequeno" />
      <PilulaLista em={M.simples} texto="simples" />
      <PilulaLista em={M.sem} texto="sem extremos" />
    </AbsoluteFill>
  );
};

const NumeroGigante: React.FC = () => {
  const t = useT();
  const p1 = usePopEm(M.um);
  const p24 = usePopEm(M.vinteQuatro);
  const pd = usePopEm(M.dezembro);
  const sombra = "0 4px 30px rgba(0,0,0,0.35)";
  return (
    <AbsoluteFill style={{ top: 1080, bottom: SAFE_AREA.bottom + 90, height: "auto", alignItems: "center", justifyContent: "center", opacity: saida(t, M.vamos, 0.2) }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 54, fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, color: CORES.creme, textShadow: sombra, lineHeight: 1 }}>
        <span style={{ fontSize: 250, opacity: t >= M.um ? 1 : 0, transform: `scale(${p1})`, display: "inline-block" }}>1</span>
        <span style={{ fontSize: 120, color: CORES.dourado, opacity: t >= M.vinteQuatro ? 1 : 0 }}>a</span>
        <span style={{ fontSize: 250, paddingRight: 20, opacity: t >= M.vinteQuatro ? 1 : 0, transform: `scale(${p24})`, display: "inline-block" }}>24</span>
      </div>
      <div style={{ marginTop: 6, opacity: t >= M.dezembro ? pd : 0, background: CORES.salviaClara, color: CORES.quasePreto, fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 34, letterSpacing: 10, padding: "12px 26px" }}>
        DE DEZEMBRO
      </div>
    </AbsoluteFill>
  );
};

// ---------- Fecho: o vídeo encolhe para um cartão e a janelinha abre-se ----------
const Pontinhos: React.FC = () => (
  <>
    {Array.from({ length: 26 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 397) % 1060, top: 1450 + ((i * 131) % 430), width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: 99, background: NATAL.creme, opacity: 0.25 }} />
    ))}
  </>
);

const FundoFecho: React.FC = () => {
  const t = useT();
  const op = interpolate(t, [M.vamos, M.vamos + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde, opacity: op }}>
      <Pontinhos />
    </AbsoluteFill>
  );
};

const TextoFecho: React.FC = () => {
  const p = usePopEm(M.vamos + 0.15);
  return (
    <AbsoluteFill style={{ top: 1330, bottom: "auto", height: "auto", alignItems: "center", opacity: p, transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)` }}>
      <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 100, color: NATAL.creme, lineHeight: 1.05, textAlign: "center" }}>
        Vamos abri-las
        <br />
        juntos.
      </div>
    </AbsoluteFill>
  );
};

const JanelaFinal: React.FC = () => {
  const t = useT();
  const p = usePopEm(FIM_FALA);
  const abre = interpolate(t, [FIM_FALA + 0.55, FIM_FALA + 1.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const txt = usePopEm(FIM_FALA + 1.1);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", backgroundColor: NATAL.verde }}>
      <Pontinhos />
      <div style={{ transform: `scale(${p})`, marginTop: -80 }}>
        <Porta
          largura={420}
          abertura={abre}
          laco
          dentro={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 8, color: CORES.salvia }}>DIA</span>
              <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 260, color: CORES.dourado, lineHeight: 0.95 }}>1</span>
            </div>
          }
        />
      </div>
      <Estrela tamanho={60 * txt} style={{ position: "absolute", left: 210, top: 690 }} />
      <Estrela tamanho={40 * txt} style={{ position: "absolute", left: 820, top: 860 }} />
      <Estrela tamanho={34 * txt} style={{ position: "absolute", left: 250, top: 1170 }} />
      <div style={{ position: "absolute", top: 1400, opacity: txt, textAlign: "center", width: "100%" }}>
        <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 84, color: NATAL.creme }}>a primeira janelinha</div>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 10, color: NATAL.estrela, marginTop: 10 }}>1 DE DEZEMBRO</div>
      </div>
      <Grinalda descida={p} />
    </AbsoluteFill>
  );
};

// ---------- Composição ----------
export const CalendarioAdvento: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  // Encolhe o vídeo para um cartão a partir de "Vamos".
  const s = spring({ frame: Math.round((t - M.vamos) * fps), fps, config: { damping: 200 } });
  const fechando = t >= M.vamos;
  const escala = fechando ? interpolate(s, [0, 1], [1, 0.56]) : 1;
  const subir = fechando ? interpolate(s, [0, 1], [0, -260]) : 0;
  const raio = fechando ? interpolate(s, [0, 1], [0, 46]) : 0;
  const volMusica = interpolate(t, [0, 1, FIM_FALA, FIM_FALA + 0.4, DURACAO_TOTAL - 0.6, DURACAO_TOTAL], [0, 0.1, 0.1, 0.28, 0.28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ backgroundColor: CORES.quasePreto }}>
      <FundoFecho />
      <Em de={M.vamos} ate={FIM_FALA}>
        <TextoFecho />
      </Em>

      <AbsoluteFill style={{ transform: `translateY(${subir}px) scale(${escala})`, borderRadius: raio / escala, overflow: "hidden", boxShadow: fechando ? "0 24px 70px rgba(0,0,0,0.35)" : undefined }}>
        <Takes />
        <Em de={0} ate={2.4}><EtiquetaGancho /></Em>
        <Em de={0} ate={M.fimGancho}><GrinaldaTopo de={0} ate={M.fimGancho} /></Em>
        <Em de={M.janelinha1} ate={M.fimGancho}><JanelinhaCanto /></Em>
        <Em de={M.contar} ate={M.correr}><ContarDias /></Em>
        <Em de={M.compras} ate={M.eQuase}><ListaDezembro /></Em>
        <Em de={M.umaJanelinha} ate={M.fimSeg4}><JanelinhaComLaco /></Em>
        <Em de={M.deChocolate} ate={INICIOS[6] + 0.7}><ChocolateHabito /></Em>
        <Em de={M.pequeno} ate={M.daqueles}><PequenoSimples /></Em>
        <Em de={M.de1} ate={M.vamos}><NumeroGigante /></Em>
        <LegendaPilula grupos={GRUPOS} semLegenda={SEM_LEGENDA} />
      </AbsoluteFill>

      <Em de={FIM_FALA - 0.04} ate={DURACAO_TOTAL}><JanelaFinal /></Em>

      {/* Som: música de caixinha baixinha + efeitos discretos presos à fala */}
      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.35} />
      <Som em={M.janelinha1} som="pop" volume={0.45} />
      <Som em={M.janelinha1 + 0.4} som="brilho" volume={0.25} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Som key={i} em={M.contar + i * 0.28} som="tique" volume={0.3} />
      ))}
      <Som em={M.compras} som="pop" volume={0.45} />
      <Som em={M.jantares} som="pop" volume={0.45} />
      <Som em={M.listas} som="pop" volume={0.45} />
      <Som em={M.quase} som="whoosh" volume={0.3} />
      <Som em={M.umaJanelinha} som="whoosh" volume={0.35} />
      <Som em={M.deChocolate} som="pop" volume={0.45} />
      <Som em={M.habito} som="brilho" volume={0.35} />
      <Som em={M.pequeno} som="pop" volume={0.45} />
      <Som em={M.simples} som="pop" volume={0.45} />
      <Som em={M.sem} som="pop" volume={0.45} />
      <Som em={M.vamos} som="whoosh" volume={0.35} />
      <Som em={FIM_FALA + 0.55} som="sino" volume={0.4} />
      <Som em={FIM_FALA + 1.1} som="brilho" volume={0.35} />
    </AbsoluteFill>
  );
};

// Usado em verificações: o momento da palavra no Reels.
export const MOMENTOS = M;
export { noReels };
