// Stories "Advento Sem Extremos · Dia 1" com tema de Natal (versão completa).
// Modelo da série (referencias/planeamento-dezembro.md) + janelinha a abrir, grinalda,
// pinheirinho e cartão final com espaço para a sondagem. Tudo preso à fala (`quando`).
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Freeze, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { LegendaPilula } from "../../componentes/LegendaPilula";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { Pinheiro } from "../../advento/Pinheiro";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { DURACAO_TOTAL, FIM_FALA, gruposLegenda, INICIOS, quando, SEGMENTOS } from "./dados";

const M = {
  janelinha: quando("IMG_5609", "Janelinha"),
  um: quando("IMG_5609", "1"),
  fim1: INICIOS[1],
  copo: quando("IMG_5610", "copo"),
  agua: quando("IMG_5610", "água."),
  fim2: INICIOS[2],
  dor: quando("IMG_5614", "dor"),
  cansaco: quando("IMG_5614", "cansaço"),
  fome: quando("IMG_5614", "fome."),
  fim4: INICIOS[7],
  otimo: quando("IMG_5616", "ótimo"),
  dica: quando("IMG_5617", "dica,"),
  fim6: INICIOS[10],
  fizeste: quando("IMG_5619", "Fizeste"),
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Trechos em que um elemento ocupa o lugar da legenda.
const SEM_LEGENDA: [number, number][] = [
  [0, M.fim1],
  [M.dor, M.fim4],
];
const GRUPOS = gruposLegenda();

// Zoom leve nos cortes dentro do mesmo take (disfarça o salto) e no gancho.
const ZOOM: [number, number][] = [
  [0, 1],
  [INICIOS[1], 1.06],
  [INICIOS[2], 1],
  [INICIOS[3], 1.07],
  [INICIOS[4], 1],
  [INICIOS[5], 1.06],
  [INICIOS[6], 1],
  [INICIOS[7], 1.05],
  [INICIOS[8], 1],
  [INICIOS[9], 1.06],
  [INICIOS[10], 1],
  [INICIOS[11], 1.06],
  [INICIOS[12], 1],
];
const zoomEm = (t: number) => ZOOM.filter(([de]) => de <= t).pop()![1];

const Takes: React.FC = () => {
  const { fps } = useVideoConfig();
  const t = useT();
  return (
    <AbsoluteFill style={{ transform: `scale(${zoomEm(t)})`, transformOrigin: "50% 30%" }}>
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

// Grinalda dourada no topo (zona da barra dos stories), o vídeo todo.
const GrinaldaTopo: React.FC = () => {
  const p = usePopEm(0.1);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p), top: 70 }}>
      <Grinalda descida={p} />
    </AbsoluteFill>
  );
};

// Frase 1: janelinha grande com laço a abrir no "1" e "DIA 1" lá dentro.
const JanelinhaAbre: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.janelinha);
  const abre = interpolate(t, [M.um - 0.1, M.um + 0.45], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ top: 1150, height: "auto", bottom: "auto", alignItems: "center", opacity: saida(t, M.fim1, 0.25) }}>
      <div style={{ transform: `scale(${p}) rotate(-2deg)` }}>
        <Porta
          largura={290}
          abertura={abre}
          laco
          dentro={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 26, letterSpacing: 8, color: CORES.salvia }}>DIA</span>
              <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 190, color: CORES.dourado, lineHeight: 0.95 }}>1</span>
            </div>
          }
        />
      </div>
    </AbsoluteFill>
  );
};

// Rótulo da série, do fim da frase 1 até ao cartão final.
const Rotulo: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.fim1 - 0.1);
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_STORY.top + 30,
        left: SAFE_STORY.lados,
        opacity: Math.min(1, p) * saida(t, M.fizeste, 0.2),
        transform: `translateX(${interpolate(Math.min(p, 1), [0, 1], [-40, 0])}px)`,
        background: NATAL.verde,
        borderRadius: 22,
        padding: "12px 24px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 16, letterSpacing: 4, color: NATAL.estrela }}>ADVENTO SEM EXTREMOS</span>
      <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Estrela tamanho={22} />
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 50, color: CORES.creme, lineHeight: 1.05 }}>Dia 1</span>
      </span>
    </div>
  );
};

// Copo de água com uma estrelinha (frase 2).
const Copo: React.FC<{ largura: number }> = ({ largura }) => (
  <svg width={largura} height={largura * 1.3} viewBox="0 0 100 130">
    <path d="M14 10 H86 L76 122 Q75 126 71 126 H29 Q25 126 24 122Z" fill="#F7F1E6" stroke={CORES.dourado} strokeWidth={4} />
    <path d="M19 52 H81 L76 120 Q75 122 71 122 H29 Q25 122 24 120Z" fill="#A9CBD6" />
    <path d="M19 52 Q35 46 50 52 T81 52" fill="none" stroke="#86B3C2" strokeWidth={3} />
    <ellipse cx={36} cy={80} rx={5} ry={14} fill="#FFFFFF" opacity={0.6} />
  </svg>
);

const CopoAgua: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.copo);
  const brilho = usePopEm(M.agua);
  const balanco = Math.sin((t - M.copo) * 2.2) * 3;
  return (
    <div style={{ position: "absolute", right: 60, top: 1000, opacity: saida(t, M.agua + 1.6, 0.25), transform: `scale(${p}) rotate(${6 + balanco}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
      <Copo largura={150} />
      {t >= M.agua ? <Estrela tamanho={60 * brilho} cor={NATAL.estrela} style={{ position: "absolute", right: -30, top: -26 }} /> : null}
    </div>
  );
};

// Frase 4: sinais de falta de água, em pílulas empilhadas.
const Pilula: React.FC<{ em: number; texto: string }> = ({ em, texto }) => {
  const p = usePopEm(em);
  const t = useT();
  if (t < em) return null;
  return (
    <div style={{ opacity: Math.min(1, p * 1.4), transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`, background: CORES.creme, borderRadius: 999, padding: "6px 40px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.2)" }}>
      <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 66, color: NATAL.verde }}>{texto}</span>
    </div>
  );
};

const Sinais: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.dor - 0.1);
  return (
    <AbsoluteFill style={{ top: 1090, bottom: SAFE_STORY.bottom + 40, height: "auto", alignItems: "center", justifyContent: "center", gap: 14, opacity: saida(t, M.fim4, 0.2) }}>
      <div style={{ opacity: Math.min(1, p), background: NATAL.bordo, color: NATAL.creme, fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 26, letterSpacing: 6, padding: "10px 24px", borderRadius: 10, marginBottom: 4 }}>
        NEM SEMPRE É SEDE
      </div>
      <Pilula em={M.dor} texto="dor de cabeça" />
      <Pilula em={M.cansaco} texto="cansaço" />
      <Pilula em={M.fome} texto="…ou “fome”" />
    </AbsoluteFill>
  );
};

// Pop-up do dia: pinheirinho no "ótimo começo".
const PinheiroPop: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.otimo);
  const balanco = Math.sin((t - M.otimo) * 2.4) * 4;
  return (
    <div style={{ position: "absolute", right: 50, top: 960, opacity: saida(t, M.dica, 0.25), transform: `scale(${p}) rotate(${balanco * p}deg)`, transformOrigin: "center bottom", filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
      <Pinheiro largura={180} />
    </div>
  );
};

// Frase 6: etiqueta "DICA" acima da legenda.
const Dica: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.dica);
  return (
    <AbsoluteFill style={{ top: 1150, height: "auto", bottom: "auto", alignItems: "center", opacity: Math.min(1, p) * saida(t, M.fim6, 0.2) }}>
      <div style={{ transform: `scale(${p})`, display: "flex", alignItems: "center", gap: 12, background: NATAL.verde, borderRadius: 999, padding: "10px 30px 12px", boxShadow: "0 8px 24px rgba(0,0,0,0.22)" }}>
        <Estrela tamanho={30} />
        <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 8, color: NATAL.creme }}>DICA</span>
      </div>
    </AbsoluteFill>
  );
};

// ---------- Fecho: o vídeo encolhe para um cartão; fica espaço para a sondagem ----------
const Pontinhos: React.FC = () => (
  <>
    {Array.from({ length: 30 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 397) % 1060, top: 200 + ((i * 251) % 1600), width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: 99, background: NATAL.creme, opacity: 0.22 }} />
    ))}
  </>
);

const Fecho: React.FC = () => {
  const t = useT();
  const op = interpolate(t, [M.fizeste, M.fizeste + 0.3], [0, 1], clamp);
  const txt = usePopEm(M.fizeste + 0.2);
  const caixa = usePopEm(FIM_FALA);
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde, opacity: op }}>
      <Pontinhos />
      <div style={{ position: "absolute", top: 1180, width: "100%", textAlign: "center", opacity: txt, transform: `translateY(${interpolate(txt, [0, 1], [30, 0])}px)` }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 28, letterSpacing: 8, color: NATAL.estrela }}>DIA 1 · ADVENTO SEM EXTREMOS</div>
        <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 96, color: NATAL.creme, marginTop: 6 }}>Fizeste hoje?</div>
      </div>
      {/* Espaço para o sticker de sondagem (posto no Instagram) */}
      <div style={{ position: "absolute", left: 190, right: 190, top: 1400, height: 200, borderRadius: 34, border: `3px dashed rgba(247,241,230,0.35)`, opacity: caixa }} />
    </AbsoluteFill>
  );
};

export const AdventoDia1: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.round((t - M.fizeste) * fps), fps, config: { damping: 200 } });
  const fechando = t >= M.fizeste;
  const escala = fechando ? interpolate(s, [0, 1], [1, 0.5]) : 1;
  const subir = fechando ? interpolate(s, [0, 1], [0, -330]) : 0;
  const raio = fechando ? interpolate(s, [0, 1], [0, 46]) : 0;
  const volMusica = interpolate(t, [0, 1, FIM_FALA, FIM_FALA + 0.4, DURACAO_TOTAL - 0.6, DURACAO_TOTAL], [0, 0.09, 0.09, 0.25, 0.25, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: CORES.quasePreto }}>
      <Em de={M.fizeste} ate={DURACAO_TOTAL}>
        <Fecho />
      </Em>
      <AbsoluteFill style={{ transform: `translateY(${subir}px) scale(${escala})`, borderRadius: raio / escala, overflow: "hidden", boxShadow: fechando ? "0 24px 70px rgba(0,0,0,0.35)" : undefined }}>
        {t < FIM_FALA ? <Takes /> : <Freeze frame={Math.round(FIM_FALA * fps) - 2}><Takes /></Freeze>}
        <Em de={0} ate={M.fizeste}><GrinaldaTopo /></Em>
        <Em de={M.janelinha} ate={M.fim1}><JanelinhaAbre /></Em>
        <Em de={M.fim1 - 0.1} ate={M.fizeste}><Rotulo /></Em>
        <Em de={M.copo} ate={M.agua + 1.6}><CopoAgua /></Em>
        <Em de={M.dor - 0.1} ate={M.fim4}><Sinais /></Em>
        <Em de={M.otimo} ate={M.dica}><PinheiroPop /></Em>
        <Em de={M.dica} ate={M.fim6}><Dica /></Em>
        <LegendaPilula grupos={GRUPOS} semLegenda={SEM_LEGENDA} corChave={NATAL.verde} />
      </AbsoluteFill>
      <Em de={M.fizeste} ate={DURACAO_TOTAL}>
        <Estrela tamanho={46} style={{ position: "absolute", left: 150, top: 1120 }} />
        <Estrela tamanho={34} style={{ position: "absolute", right: 170, top: 1250 }} />
      </Em>

      {/* Som: caixinha baixinha + efeitos discretos presos à fala */}
      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={M.janelinha} som="pop" volume={0.45} />
      <Som em={M.um} som="brilho" volume={0.3} />
      <Som em={M.copo} som="pop" volume={0.4} />
      <Som em={M.dor} som="pop" volume={0.4} />
      <Som em={M.cansaco} som="pop" volume={0.4} />
      <Som em={M.fome} som="pop" volume={0.4} />
      <Som em={M.otimo} som="brilho" volume={0.3} />
      <Som em={M.dica} som="pop" volume={0.4} />
      <Som em={M.fizeste} som="whoosh" volume={0.3} />
      <Som em={FIM_FALA + 0.2} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};

export const MOMENTOS_DIA1 = M;
