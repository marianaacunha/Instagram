// Stories "Advento Sem Extremos · Dia 3" (lista de compras antes do supermercado), tema de Natal.
// Mesmo modelo dos Dias 1 e 2: janelinha, grinalda, rótulo, legenda com destaque verde,
// pop-up de Natal do dia (estrelinhas) e cartão final. Tudo preso à fala (`quando`).
import { Audio, Video } from "@remotion/media";
import { AbsoluteFill, Freeze, interpolate, Sequence, spring, staticFile, useVideoConfig } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Chocolate, Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { LegendaPilula } from "../../componentes/LegendaPilula";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { DURACAO_TOTAL, FIM_FALA, gruposLegenda, INICIOS, quando, SEGMENTOS } from "./dados";

const DIA = 3;

const M = {
  janelinha: quando("IMG_5670", "Janelinha"),
  num: quando("IMG_5670", "3"),
  fim1: INICIOS[1],
  lista: quando("IMG_5671", "lista"),
  fim2: INICIOS[3],
  criterio: quando("IMG_5672", "critério,"),
  impulso: quando("IMG_5672", "impulso."),
  fim3: INICIOS[5],
  promocoes: quando("IMG_5673", "promoções"),
  doces: quando("IMG_5673", "doces"),
  fim4: INICIOS[7],
  refeicoes: quando("IMG_5674", "refeições"),
  frigorifico: quando("IMG_5674", "frigorífico"),
  despensa: quando("IMG_5674", "despensa,"),
  para: quando("IMG_5674", "para"),
  fruta: quando("IMG_5675", "fruta,"),
  legumes: quando("IMG_5675", "legumes,"),
  laticinios: quando("IMG_5675", "laticínios,"),
  carne: quando("IMG_5675", "carne,"),
  peixe: quando("IMG_5675", "peixe."),
  assim: quando("IMG_5675", "Assim"),
  doce: quando("IMG_5676", "doce"),
  escolhido: quando("IMG_5676", "Escolhido"),
  intencao: quando("IMG_5676", "intenção,"),
  dica: quando("IMG_5677", "dica"),
  fizeste: quando("IMG_5679", "Fizeste"),
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Trechos em que um elemento ocupa o lugar da legenda.
const SEM_LEGENDA: [number, number][] = [
  [0, M.fim1],
  [M.criterio, M.fim3],
  [M.refeicoes, M.para],
  [M.fruta - 0.15, M.assim],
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

// Frase 2: papelinho "lista de compras" com riscos a escrever-se, no "lista".
const Papel: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.lista - 0.1);
  const linhas = [0, 1, 2, 3];
  return (
    <div style={{ position: "absolute", right: 60, top: 960, opacity: saida(t, M.fim2, 0.25), transform: `scale(${p}) rotate(5deg)`, filter: "drop-shadow(0 10px 16px rgba(0,0,0,0.3))" }}>
      <div style={{ width: 210, background: NATAL.creme, borderRadius: 14, padding: "18px 22px 22px", borderTop: `10px solid ${NATAL.bordo}` }}>
        <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 34, color: NATAL.verde, lineHeight: 1 }}>a minha lista</div>
        {linhas.map((i) => {
          const escreve = interpolate(t, [M.lista + 0.2 + i * 0.3, M.lista + 0.5 + i * 0.3], [0, 1], clamp);
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, border: `3px solid ${NATAL.verde}` }} />
              <div style={{ height: 5, borderRadius: 5, background: CORES.quasePreto, opacity: 0.55, width: `${escreve * (60 + ((i * 23) % 40))}%` }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Frase 3: "✓ com critério" a verde; "por impulso" riscado a bordô.
const Criterio: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.criterio);
  const q = usePopEm(M.impulso);
  const risco = interpolate(t, [M.impulso + 0.35, M.impulso + 0.7], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ top: 1130, height: "auto", bottom: "auto", alignItems: "center", gap: 18, opacity: saida(t, M.fim3, 0.2) }}>
      <div style={{ transform: `scale(${p})`, background: NATAL.verde, borderRadius: 999, padding: "6px 44px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.25)" }}>
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 70, color: CORES.creme }}>✓ com critério</span>
      </div>
      {t >= M.impulso ? (
        <div style={{ position: "relative", transform: `scale(${q})`, background: CORES.creme, borderRadius: 999, padding: "6px 44px 12px", boxShadow: "0 8px 26px rgba(0,0,0,0.2)" }}>
          <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 64, color: CORES.quasePreto }}>por impulso</span>
          <div style={{ position: "absolute", left: 30, top: "52%", height: 8, borderRadius: 8, width: `${risco * 85}%`, background: NATAL.bordo }} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// Frase 4: etiqueta de promoção no "promoções" e chocolate no "doces de Natal".
const Tentacoes: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.promocoes);
  const c = usePopEm(M.doces);
  return (
    <>
      <div style={{ position: "absolute", left: 50, top: 1000, opacity: saida(t, M.fim4, 0.25), transform: `scale(${p}) rotate(-10deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
        <div style={{ background: NATAL.bordo, borderRadius: "16px 50px 50px 16px", padding: "14px 40px 16px 28px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 18, height: 18, borderRadius: 99, background: NATAL.creme }} />
          <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 700, fontSize: 40, letterSpacing: 2, color: NATAL.creme }}>PROMO −50%</span>
        </div>
      </div>
      {t >= M.doces ? (
        <div style={{ position: "absolute", right: 70, top: 960, opacity: saida(t, M.fim4, 0.25), transform: `scale(${c}) rotate(12deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
          <Chocolate largura={130} />
        </div>
      ) : null}
    </>
  );
};

// Frase 6: lista de compras organizada por secções, com check.
const ListaSeccoes: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.fruta - 0.15);
  return (
    <AbsoluteFill style={{ top: 1040, bottom: SAFE_STORY.bottom + 10, height: "auto", alignItems: "center", justifyContent: "center", opacity: saida(t, M.assim, 0.15) }}>
      <div style={{ background: CORES.creme, borderRadius: 32, padding: "22px 50px 26px", boxShadow: "0 10px 34px rgba(0,0,0,0.22)", transform: `scale(${interpolate(Math.min(p, 1), [0, 1], [0.9, 1])})`, display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 22, letterSpacing: 6, color: NATAL.bordo, marginBottom: 6 }}>LISTA POR SECÇÕES</div>
        <ItemLista em={M.fruta} texto="fruta" />
        <ItemLista em={M.legumes} texto="legumes" />
        <ItemLista em={M.laticinios} texto="laticínios" />
        <ItemLista em={M.carne} texto="carne" />
        <ItemLista em={M.peixe} texto="peixe" />
      </div>
    </AbsoluteFill>
  );
};

// Frase 7: o doce também entra na lista.
const Doce: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.doce);
  return (
    <div style={{ position: "absolute", left: 60, top: 980, opacity: saida(t, M.dica, 0.25), transform: `scale(${p}) rotate(-8deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))", display: "flex", flexDirection: "column", alignItems: "center" }}>
      <Chocolate largura={140} />
      <div style={{ marginTop: 8, background: NATAL.verde, borderRadius: 999, padding: "4px 18px 6px", fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 22, letterSpacing: 3, color: CORES.creme }}>✓ NA LISTA</div>
    </div>
  );
};

// Pop-up de Natal do Dia 3: estrelinhas a cintilar no "intenção".
const ESTRELINHAS: [number, number, number, number][] = [
  // x, y, tamanho, atraso
  [120, 40, 92, 0],
  [30, 150, 54, 0.15],
  [200, 170, 62, 0.3],
  [10, 10, 34, 0.45],
  [230, 20, 40, 0.55],
];
const Estrelinhas: React.FC = () => {
  const t = useT();
  return (
    <div style={{ position: "absolute", right: 30, top: 420, width: 300, height: 260, opacity: saida(t, M.fizeste, 0.2), filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.3))" }}>
      {ESTRELINHAS.map(([x, y, tam, atraso], i) => (
        <EstrelinhaPop key={i} x={x} y={y} tam={tam} em={M.intencao + atraso} fase={i} />
      ))}
    </div>
  );
};
const EstrelinhaPop: React.FC<{ x: number; y: number; tam: number; em: number; fase: number }> = ({ x, y, tam, em, fase }) => {
  const t = useT();
  const p = usePopEm(em);
  const brilho = 0.85 + 0.15 * Math.sin((t - em) * 5 + fase * 1.7);
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p * brilho}) rotate(${(t - em) * 20 * (fase % 2 ? 1 : -1)}deg)` }}>
      <Estrela tamanho={tam} cor={fase % 3 === 1 ? NATAL.creme : NATAL.estrela} />
    </div>
  );
};

const Dica: React.FC = () => {
  const t = useT();
  const p = usePopEm(M.dica);
  return (
    <AbsoluteFill style={{ top: 1150, height: "auto", bottom: "auto", alignItems: "center", opacity: Math.min(1, p) * saida(t, M.fizeste, 0.2) }}>
      <div style={{ transform: `scale(${p})`, display: "flex", alignItems: "center", gap: 12, background: NATAL.verde, borderRadius: 999, padding: "10px 30px 12px", boxShadow: "0 8px 24px rgba(0,0,0,0.22)" }}>
        <Estrela tamanho={30} />
        <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 8, color: NATAL.creme }}>DICA EXTRA</span>
      </div>
    </AbsoluteFill>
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
  const op = interpolate(t, [M.fizeste, M.fizeste + 0.3], [0, 1], clamp);
  const txt = usePopEm(M.fizeste + 0.2);
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde, opacity: op }}>
      <Pontinhos />
      <div style={{ position: "absolute", top: 1180, width: "100%", textAlign: "center", opacity: txt, transform: `translateY(${interpolate(txt, [0, 1], [30, 0])}px)` }}>
        <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 28, letterSpacing: 8, color: NATAL.estrela }}>DIA {DIA} · ADVENTO SEM EXTREMOS</div>
        <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 84, color: NATAL.creme, marginTop: 6, lineHeight: 1.1 }}>
          Fizeste
          <br />
          a tua lista?
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia3: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const s = spring({ frame: Math.round((t - M.fizeste) * fps), fps, config: { damping: 200 } });
  const fechando = t >= M.fizeste;
  const escala = fechando ? interpolate(s, [0, 1], [1, 0.5]) : 1;
  const subir = fechando ? interpolate(s, [0, 1], [0, -330]) : 0;
  const raio = fechando ? interpolate(s, [0, 1], [0, 46]) : 0;
  const volMusica = interpolate(t, [0, 1, FIM_FALA, FIM_FALA + 0.4, DURACAO_TOTAL - 0.6, DURACAO_TOTAL], [0, 0.03, 0.03, 0.12, 0.12, 0], clamp);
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
        <Em de={M.lista - 0.1} ate={M.fim2}><Papel /></Em>
        <Em de={M.criterio} ate={M.fim3}><Criterio /></Em>
        <Em de={M.promocoes} ate={M.fim4}><Tentacoes /></Em>
        <Em de={M.refeicoes} ate={M.para}>
          <Pilulas de={M.refeicoes} ate={M.para} itens={[[M.refeicoes, "refeições da semana"], [M.frigorifico, "frigorífico"], [M.despensa, "despensa"]]} />
        </Em>
        <Em de={M.fruta - 0.15} ate={M.assim}><ListaSeccoes /></Em>
        <Em de={M.doce} ate={M.dica}><Doce /></Em>
        <Em de={M.dica} ate={M.fizeste}><Dica /></Em>
        <Em de={M.intencao} ate={M.fizeste}><Estrelinhas /></Em>
        <LegendaPilula grupos={GRUPOS} semLegenda={SEM_LEGENDA} corChave={NATAL.verde} />
      </AbsoluteFill>
      <Em de={M.fizeste} ate={DURACAO_TOTAL}>
        <Estrela tamanho={46} style={{ position: "absolute", left: 120, top: 1120 }} />
        <Estrela tamanho={34} style={{ position: "absolute", right: 140, top: 1260 }} />
      </Em>

      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={M.janelinha} som="pop" volume={0.45} />
      <Som em={M.num} som="brilho" volume={0.3} />
      <Som em={M.lista - 0.1} som="pop" volume={0.4} />
      <Som em={M.criterio} som="pop" volume={0.4} />
      <Som em={M.impulso} som="pop" volume={0.35} />
      <Som em={M.impulso + 0.35} som="whoosh" volume={0.25} />
      <Som em={M.promocoes} som="pop" volume={0.4} />
      <Som em={M.doces} som="pop" volume={0.35} />
      {[M.refeicoes, M.frigorifico, M.despensa].map((em, i) => (
        <Som key={`p${i}`} em={em} som="pop" volume={0.35} />
      ))}
      {[M.fruta, M.legumes, M.laticinios, M.carne, M.peixe].map((em, i) => (
        <Som key={`l${i}`} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={M.doce} som="pop" volume={0.4} />
      <Som em={M.intencao} som="brilho" volume={0.35} />
      <Som em={M.dica} som="pop" volume={0.4} />
      <Som em={M.fizeste} som="whoosh" volume={0.3} />
      <Som em={FIM_FALA + 0.2} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
