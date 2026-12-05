// Stories "Advento Sem Extremos · Dia 5" (panela de sopa de legumes para os próximos dias), tema de Natal.
// Mesmo modelo dos Dias 1 a 3: janelinha, grinalda, rótulo, legenda com destaque verde,
// pop-up de Natal do dia (laço) e cartão final. Tudo preso à fala (`quando`).
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Freeze, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, Laco, NATAL, Porta } from "../../componentes/stickers";
import { LegendaPilula } from "../../componentes/LegendaPilula";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { DURACAO_TOTAL, FIM_FALA, gruposLegenda, INICIOS, quando, SEGMENTOS } from "./dados";

const DIA = 5;

const M = {
  janelinha: quando("IMG_5708", "Janelinha"),
  num: quando("IMG_5708", "5"),
  fim1: INICIOS[1],
  panela: quando("IMG_5709", "panela"),
  fim2: INICIOS[2],
  fibra: quando("IMG_5711", "fibra,"),
  volume: quando("IMG_5711", "volume,"),
  saciedade: quando("IMG_5711", "saciedade"),
  ainda: quando("IMG_5711", "ainda"),
  fim4: INICIOS[4],
  sopa: quando("IMG_5712", "sopa"),
  menos: quando("IMG_5712", "menos"),
  fim5: INICIOS[5],
  faz: quando("IMG_5713", "Faz"),
  frigorifico: quando("IMG_5713", "frigorífico"),
  congela: quando("IMG_5713", "congela"),
  fim6: INICIOS[6],
  abobora: quando("IMG_5714", "abóbora,"),
  alho: quando("IMG_5714", "alho-francês,"),
  brocolos: quando("IMG_5714", "brócolos,"),
  houver: quando("IMG_5714", "o"),
  fim7: INICIOS[8],
  conta: quando("IMG_5714", "Conta-me,"),
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Trechos em que um elemento ocupa o lugar da legenda.
const SEM_LEGENDA: [number, number][] = [
  [0, M.fim1],
  [M.fibra, M.ainda],
  [M.sopa, M.fim5],
  [M.frigorifico, M.fim6],
  [M.abobora - 0.1, M.fim7],
];
const GRUPOS = gruposLegenda();

// Zoom leve: alterna em cada corte para disfarçar o salto e dar ritmo.
const ZOOM: [number, number][] = INICIOS.map((t, i) => [t, i % 2 === 1 ? 1.06 : 1]);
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

const GrinaldaTopo: React.FC = () => {
  const p = usePopEm(0.1);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p), top: 70 }}>
      <Grinalda descida={p} />
    </AbsoluteFill>
  );
};

const JanelinhaAbre: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.janelinha);
  const abre = interpolate(t, [M.num - 0.1, M.num + 0.45], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ top: 1150, height: "auto", bottom: "auto", alignItems: "center", opacity: saida(t, M.fim1, 0.25) }}>
      <div style={{ transform: `scale(${p}) rotate(2deg)` }}>
        <Porta
          largura={290}
          abertura={abre}
          laco
          dentro={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 26, letterSpacing: 8, color: CORES.salvia }}>DIA</span>
              <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 190, color: CORES.dourado, lineHeight: 0.95 }}>{DIA}</span>
            </div>
          }
        />
      </div>
    </AbsoluteFill>
  );
};

const Rotulo: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.fim1 - 0.1);
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_STORY.top + 30,
        left: SAFE_STORY.lados,
        opacity: Math.min(1, p) * saida(t, M.conta, 0.2),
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
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 50, color: CORES.creme, lineHeight: 1.05 }}>Dia {DIA}</span>
      </span>
    </div>
  );
};

// Pílulas empilhadas no terço de baixo.
const Pilula: React.FC<{ em: number; texto: string; cor?: string }> = ({ em, texto, cor = NATAL.verde }) => {
  const p = usePopEm(em);
  const t = useT();
  if (t < em) return null;
  return (
    <div style={{ opacity: Math.min(1, p * 1.4), transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`, background: CORES.creme, borderRadius: 999, padding: "6px 40px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.2)" }}>
      <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 66, color: cor }}>{texto}</span>
    </div>
  );
};

const Pilulas: React.FC<{ de: number; ate: number; itens: [number, string][] }> = ({ de, ate, itens }) => {
  const t = useT();
  return (
    <AbsoluteFill style={{ top: 1090, bottom: SAFE_STORY.bottom + 40, height: "auto", alignItems: "center", justifyContent: "center", gap: 14, opacity: saida(t, ate, 0.2) }}>
      {itens.map(([em, texto]) => (
        <Pilula key={texto} em={Math.max(em, de)} texto={texto} />
      ))}
    </AbsoluteFill>
  );
};

// Item com check.
const ItemLista: React.FC<{ em: number; texto: string }> = ({ em, texto }) => {
  const p = usePopEm(em);
  const t = useT();
  if (t < em) return null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 20, opacity: Math.min(1, p * 1.4), transform: `translateX(${interpolate(p, [0, 1], [-30, 0])}px)` }}>
      <div style={{ width: 46, height: 46, borderRadius: 11, background: NATAL.verde, color: CORES.creme, fontSize: 32, fontWeight: 700, fontFamily: FONTE_LEGENDA, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
      <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 60, color: CORES.quasePreto, lineHeight: 1.05 }}>{texto}</span>
    </div>
  );
};

// Frase 2: panela de sopa a fumegar, no "panela".
const Panela: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.panela - 0.1);
  const fumo = (i: number) => {
    const fase = ((t - M.panela) * 0.9 + i / 3) % 1;
    return { opacity: fase < 0 ? 0 : Math.sin(Math.PI * fase) * 0.9, transform: `translateY(${-fase * 60}px)` };
  };
  return (
    <div style={{ position: "absolute", right: 40, top: 880, opacity: saida(t, M.fim2, 0.25), transform: `scale(${p}) rotate(-4deg)`, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.3))" }}>
      <svg width={330} height={344} viewBox="0 0 240 250">
        {[0, 1, 2].map((i) => (
          <g key={i} style={fumo(i)}>
            <path d={`M${80 + i * 40} 95 q-14 -18 0 -34 q14 -16 0 -34`} fill="none" stroke={NATAL.creme} strokeWidth={8} strokeLinecap="round" />
          </g>
        ))}
        <rect x={10} y={138} width={30} height={14} rx={7} fill="#3F4D3A" stroke={NATAL.creme} strokeWidth={3} />
        <rect x={200} y={138} width={30} height={14} rx={7} fill="#3F4D3A" stroke={NATAL.creme} strokeWidth={3} />
        <path d="M34 120 H206 V200 Q206 236 170 236 H70 Q34 236 34 200Z" fill={NATAL.verde} stroke={NATAL.creme} strokeWidth={4} />
        <rect x={34} y={150} width={172} height={10} fill={CORES.dourado} />
        <path d="M26 112 Q120 84 214 112 V124 H26Z" fill="#3F4D3A" stroke={NATAL.creme} strokeWidth={4} />
        <rect x={106} y={88} width={28} height={14} rx={7} fill={CORES.dourado} />
      </svg>
      <div style={{ textAlign: "center", marginTop: -6, fontFamily: FONTE_LEGENDA, fontWeight: 600, letterSpacing: 5, color: NATAL.creme, fontSize: 26, textShadow: "0 2px 8px rgba(0,0,0,0.6)" }}>PARA VÁRIOS DIAS</div>
    </div>
  );
};

// Frase 5: primeiro a sopa, depois o prato principal com menos fome.
const SopaPrimeiro: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.sopa);
  const q = usePopEm(M.menos);
  return (
    <AbsoluteFill style={{ top: 1140, height: "auto", bottom: "auto", alignItems: "center", gap: 16, opacity: saida(t, M.fim5, 0.2) }}>
      <div style={{ transform: `scale(${p})`, background: NATAL.verde, borderRadius: 999, padding: "6px 44px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.25)" }}>
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 68, color: CORES.creme }}>1º a sopa</span>
      </div>
      {t >= M.menos ? (
        <div style={{ transform: `scale(${q})`, background: CORES.creme, borderRadius: 999, padding: "6px 44px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.2)" }}>
          <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 64, color: NATAL.verde }}>= menos fome</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Cartao: React.FC<{ de: number; ate: number; titulo: string; children: React.ReactNode }> = ({ de, ate, titulo, children }) => {
  const t = useT();
  const p = usePopEm(de);
  return (
    <AbsoluteFill style={{ top: 1060, bottom: SAFE_STORY.bottom + 10, height: "auto", alignItems: "center", justifyContent: "center", opacity: saida(t, ate, 0.15) }}>
      <div style={{ background: CORES.creme, borderRadius: 32, padding: "22px 50px 26px", boxShadow: "0 10px 34px rgba(0,0,0,0.22)", transform: `scale(${interpolate(Math.min(p, 1), [0, 1], [0.9, 1])})`, opacity: Math.min(1, p * 1.5), display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: NATAL.bordo, marginBottom: 6 }}>{titulo}</div>
        {children}
      </div>
    </AbsoluteFill>
  );
};

// Pop-up de Natal do Dia 5: laço no "Faz uma panela grande".
const LacoPop: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.faz);
  const balanco = Math.sin((t - M.faz) * 2.4) * 4;
  return (
    <div style={{ position: "absolute", right: 30, top: 430, opacity: saida(t, M.conta, 0.2), transform: `scale(${p}) rotate(${balanco * p}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
      <Laco largura={220} />
    </div>
  );
};

const Pontinhos: React.FC = () => (
  <>
    {Array.from({ length: 30 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 397) % 1060, top: 200 + ((i * 251) % 1600), width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: 99, background: NATAL.creme, opacity: 0.22 }} />
    ))}
  </>
);

const Fecho: React.FC = () => {
  const t = useT();
  const op = interpolate(t, [M.conta, M.conta + 0.3], [0, 1], clamp);
  const txt = usePopEm(M.conta + 0.2);
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde, opacity: op }}>
      <Pontinhos />
      <div style={{ position: "absolute", top: 1180, width: "100%", textAlign: "center", opacity: txt, transform: `translateY(${interpolate(txt, [0, 1], [30, 0])}px)` }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 28, letterSpacing: 8, color: NATAL.estrela }}>DIA {DIA} · ADVENTO SEM EXTREMOS</div>
        <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 84, color: NATAL.creme, marginTop: 6, lineHeight: 1.1 }}>
          Que sopa escolheste
          <br />
          fazer hoje?
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia5: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.round((t - M.conta) * fps), fps, config: { damping: 200 } });
  const fechando = t >= M.conta;
  const escala = fechando ? interpolate(s, [0, 1], [1, 0.5]) : 1;
  const subir = fechando ? interpolate(s, [0, 1], [0, -330]) : 0;
  const raio = fechando ? interpolate(s, [0, 1], [0, 46]) : 0;
  const volMusica = interpolate(t, [0, 1, FIM_FALA, FIM_FALA + 0.4, DURACAO_TOTAL - 0.6, DURACAO_TOTAL], [0, 0.03, 0.03, 0.12, 0.12, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: CORES.quasePreto }}>
      <Em de={M.conta} ate={DURACAO_TOTAL}>
        <Fecho />
      </Em>
      <AbsoluteFill style={{ transform: `translateY(${subir}px) scale(${escala})`, borderRadius: raio / escala, overflow: "hidden", boxShadow: fechando ? "0 24px 70px rgba(0,0,0,0.35)" : undefined }}>
        {t < FIM_FALA ? <Takes /> : <Freeze frame={Math.round(FIM_FALA * fps) - 2}><Takes /></Freeze>}
        <Em de={0} ate={M.conta}><GrinaldaTopo /></Em>
        <Em de={M.janelinha} ate={M.fim1}><JanelinhaAbre /></Em>
        <Em de={M.fim1 - 0.1} ate={M.conta}><Rotulo /></Em>
        <Em de={M.panela - 0.1} ate={M.fim2}><Panela /></Em>
        <Em de={M.fibra} ate={M.ainda}>
          <Pilulas de={M.fibra} ate={M.ainda} itens={[[M.fibra, "fibra"], [M.volume, "volume"], [M.saciedade, "saciedade"]]} />
        </Em>
        <Em de={M.sopa} ate={M.fim5}><SopaPrimeiro /></Em>
        <Em de={M.frigorifico} ate={M.fim6}>
          <Cartao de={M.frigorifico} ate={M.fim6} titulo="GUARDAR">
            <ItemLista em={M.frigorifico} texto="frigorífico · até 3 dias" />
            <ItemLista em={M.congela} texto="congelador · em porções" />
          </Cartao>
        </Em>
        <Em de={M.abobora - 0.1} ate={M.fim7}>
          <Cartao de={M.abobora - 0.1} ate={M.fim7} titulo="O QUE TIVERES EM CASA">
            <ItemLista em={M.abobora} texto="abóbora" />
            <ItemLista em={M.alho} texto="alho-francês" />
            <ItemLista em={M.brocolos} texto="brócolos" />
            <ItemLista em={M.houver} texto="o que houver" />
          </Cartao>
        </Em>
        <Em de={M.faz} ate={M.conta}><LacoPop /></Em>
        <LegendaPilula grupos={GRUPOS} semLegenda={SEM_LEGENDA} corChave={NATAL.verde} />
      </AbsoluteFill>
      <Em de={M.conta} ate={DURACAO_TOTAL}>
        <Estrela tamanho={46} style={{ position: "absolute", left: 120, top: 1120 }} />
        <Estrela tamanho={34} style={{ position: "absolute", right: 140, top: 1260 }} />
      </Em>

      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={M.janelinha} som="pop" volume={0.45} />
      <Som em={M.num} som="brilho" volume={0.3} />
      <Som em={M.panela - 0.1} som="pop" volume={0.4} />
      {[M.fibra, M.volume, M.saciedade].map((em, i) => (
        <Som key={`p${i}`} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={M.sopa} som="pop" volume={0.4} />
      <Som em={M.menos} som="pop" volume={0.35} />
      <Som em={M.faz} som="brilho" volume={0.3} />
      <Som em={M.frigorifico} som="pop" volume={0.35} />
      <Som em={M.congela} som="pop" volume={0.35} />
      {[M.abobora, M.alho, M.brocolos, M.houver].map((em, i) => (
        <Som key={`l${i}`} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={M.conta} som="whoosh" volume={0.3} />
      <Som em={FIM_FALA + 0.2} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
