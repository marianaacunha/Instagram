// Stories "Advento Sem Extremos · Dia 2" (legumes em metade do prato), tema de Natal.
// Mesmo modelo do Dia 1 (src/reels/advento-dia1): janelinha, grinalda, rótulo, legenda com
// destaque verde, pop-up de Natal do dia (laço) e cartão final. Tudo preso à fala (`quando`).
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Freeze, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, Laco, NATAL, Porta } from "../../componentes/stickers";
import { LegendaPilula } from "../../componentes/LegendaPilula";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { DURACAO_TOTAL, FIM_FALA, gruposLegenda, INICIOS, quando, SEGMENTOS } from "./dados";

const DIA = 2;

const M = {
  janelinha: quando("IMG_5643", "Janelinha"),
  num: quando("IMG_5643", "2"),
  fim1: INICIOS[1],
  metade: quando("IMG_5644", "metade"),
  fim2: INICIOS[3],
  volume: quando("IMG_5645", "volume"),
  vitaminas: quando("IMG_5645", "vitaminas,"),
  minerais: quando("IMG_5645", "minerais"),
  fibra: quando("IMG_5645", "fibra."),
  ajudam: quando("IMG_5645", "Ajudam-nos"),
  retirar: quando("IMG_5646", "retirar"),
  mantens: quando("IMG_5646", "Manténs"),
  juntas: quando("IMG_5646", "juntas"),
  fim4: INICIOS[6],
  crus: quando("IMG_5648", "crus,"),
  cozinhados: quando("IMG_5648", "cozinhados,"),
  salteados: quando("IMG_5648", "salteados"),
  assados: quando("IMG_5648", "assados,"),
  congelados: quando("IMG_5648", "congelados"),
  fim5: INICIOS[7],
  dica: quando("IMG_5649", "dica,"),
  fim6: INICIOS[8],
  melhor: quando("IMG_5650", "sopa"), // laço entra no "sopa" (o "ainda melhor" é logo antes do fecho)
  conta: quando("IMG_5651", "Conta-me,"),
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Trechos em que um elemento ocupa o lugar da legenda.
const SEM_LEGENDA: [number, number][] = [
  [0, M.fim1],
  [M.volume, M.ajudam],
  [M.retirar, M.mantens],
  [M.juntas, M.fim4],
  [M.crus - 0.1, M.fim5],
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

// Frase 2: prato que se enche de verde até meio no "metade".
const Prato: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.metade - 0.25);
  const enche = interpolate(t, [M.metade, M.metade + 0.6], [0, 1], clamp);
  const ang = 180 * enche; // graus de verde, a partir do topo, no sentido dos ponteiros
  const r = 78;
  const a = ((ang - 90) * Math.PI) / 180;
  const x = 100 + r * Math.cos(a);
  const y = 100 + r * Math.sin(a);
  const fatia = ang <= 0 ? "" : `M100 100 L100 ${100 - r} A${r} ${r} 0 ${ang > 180 ? 1 : 0} 1 ${x} ${y} Z`;
  return (
    <div style={{ position: "absolute", right: 50, top: 980, opacity: saida(t, M.fim2, 0.25), transform: `scale(${p}) rotate(-6deg)`, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.3))" }}>
      <svg width={220} height={220} viewBox="0 0 200 200">
        <circle cx={100} cy={100} r={96} fill="#FFFFFF" stroke={CORES.dourado} strokeWidth={4} />
        <circle cx={100} cy={100} r={82} fill={NATAL.creme} />
        {fatia ? <path d={fatia} fill="#6E8A57" /> : null}
        {enche > 0.95
          ? [
              [130, 70],
              [150, 105],
              [128, 140],
              [120, 100],
            ].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} fill={i % 2 ? "#8FAE6E" : "#4F6B3F"} />)
          : null}
      </svg>
      <div style={{ textAlign: "center", marginTop: 4, fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 22, letterSpacing: 5, color: NATAL.creme, textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}>½ LEGUMES</div>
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

// Frase 4: "retirar" riscado a bordô; depois "+ juntar legumes" a verde.
const Retirar: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.retirar);
  const risco = interpolate(t, [M.retirar + 0.35, M.retirar + 0.7], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ top: 1200, height: "auto", bottom: "auto", alignItems: "center", opacity: saida(t, M.mantens, 0.2) }}>
      <div style={{ position: "relative", transform: `scale(${p})`, background: CORES.creme, borderRadius: 999, padding: "6px 44px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.2)" }}>
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: CORES.quasePreto }}>− retirar</span>
        <div style={{ position: "absolute", left: 30, top: "52%", height: 8, borderRadius: 8, width: `${risco * 82}%`, background: NATAL.bordo }} />
      </div>
    </AbsoluteFill>
  );
};

const Juntar: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.juntas);
  const cor = usePopEm(quando("IMG_5646", "cor"));
  return (
    <AbsoluteFill style={{ top: 1170, height: "auto", bottom: "auto", alignItems: "center", gap: 14, opacity: saida(t, M.fim4, 0.2) }}>
      <div style={{ transform: `scale(${p})`, background: NATAL.verde, borderRadius: 999, padding: "6px 44px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.25)" }}>
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: CORES.creme }}>+ juntar legumes</span>
      </div>
      {t >= quando("IMG_5646", "cor") ? (
        <div style={{ display: "flex", alignItems: "center", gap: 12, opacity: Math.min(1, cor), transform: `scale(${cor})` }}>
          <Estrela tamanho={34} cor={NATAL.estrela} />
          <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 60, color: CORES.creme, textShadow: "0 3px 12px rgba(0,0,0,0.5)" }}>mais cor</span>
          <Estrela tamanho={34} cor={NATAL.estrela} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Frase 5: lista com check.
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

const ListaFormas: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.crus - 0.1);
  return (
    <AbsoluteFill style={{ top: 1060, bottom: SAFE_STORY.bottom + 20, height: "auto", alignItems: "center", justifyContent: "center", opacity: saida(t, M.fim5, 0.15) }}>
      <div style={{ background: CORES.creme, borderRadius: 32, padding: "22px 50px 26px", boxShadow: "0 10px 34px rgba(0,0,0,0.22)", transform: `scale(${interpolate(Math.min(p, 1), [0, 1], [0.9, 1])})`, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: NATAL.bordo, marginBottom: 6 }}>TUDO CONTA</div>
        <ItemLista em={M.crus} texto="crus" />
        <ItemLista em={M.cozinhados} texto="cozinhados" />
        <ItemLista em={M.salteados} texto="salteados" />
        <ItemLista em={M.assados} texto="assados" />
        <ItemLista em={M.congelados} texto="congelados" />
      </div>
    </AbsoluteFill>
  );
};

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

// Pop-up de Natal do Dia 2: laço no "ainda melhor".
const LacoPop: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.melhor);
  const balanco = Math.sin((t - M.melhor) * 2.4) * 4;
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
          Quanto do teu prato
          <br />
          foi verde hoje?
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia2: React.FC = () => {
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
        <Em de={M.metade - 0.25} ate={M.fim2}><Prato /></Em>
        <Em de={M.volume} ate={M.ajudam}>
          <Pilulas de={M.volume} ate={M.ajudam} itens={[[M.volume, "volume"], [M.vitaminas, "vitaminas"], [M.minerais, "minerais"], [M.fibra, "fibra"]]} />
        </Em>
        <Em de={M.retirar} ate={M.mantens}><Retirar /></Em>
        <Em de={M.juntas} ate={M.fim4}><Juntar /></Em>
        <Em de={M.crus - 0.1} ate={M.fim5}><ListaFormas /></Em>
        <Em de={M.dica} ate={M.fim6}><Dica /></Em>
        <Em de={M.melhor} ate={M.conta}><LacoPop /></Em>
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
      <Som em={M.metade} som="pop" volume={0.4} />
      {[M.volume, M.vitaminas, M.minerais, M.fibra].map((em, i) => (
        <Som key={`p${i}`} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={M.retirar} som="pop" volume={0.4} />
      <Som em={M.retirar + 0.35} som="whoosh" volume={0.25} />
      <Som em={M.juntas} som="pop" volume={0.4} />
      {[M.crus, M.cozinhados, M.salteados, M.assados, M.congelados].map((em, i) => (
        <Som key={`l${i}`} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={M.dica} som="pop" volume={0.4} />
      <Som em={M.melhor} som="brilho" volume={0.3} />
      <Som em={M.conta} som="whoosh" volume={0.3} />
      <Som em={FIM_FALA + 0.2} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
