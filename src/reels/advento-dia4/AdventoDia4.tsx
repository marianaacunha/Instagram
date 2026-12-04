// Stories "Advento Sem Extremos · Dia 4" (caminhar 10 minutos depois de uma refeição).
// Animação sem vídeo (ela não conseguiu gravar) com o voice over dela; cenas presas à fala,
// em frases curtas sobre o verde do Advento, com a janelinha, a grinalda, o rótulo e o pop-up do dia (pinheiro).
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { Pinheiro } from "../../advento/Pinheiro";

const DIA = 4;

// Voice over gravado por ela (originais/advento-dia4-voz.m4a, aprovado a 4 dez.).
// O áudio começa em CORTE_VOZ (silêncio do início cortado); V = momento de cada palavra no vídeo.
export const CORTE_VOZ = 3.0;
const v = (s: number) => s - CORTE_VOZ;
const V = {
  janelinha: v(3.24),
  num: v(4.14),
  advento: v(4.96),
  habito: v(6.92),
  caminhar: v(7.9),
  depois: v(9.02),
  naoPrecisa: v(10.78),
  dezMinutos: v(13.78),
  mexer: v(15.72),
  digestao: v(17.6),
  gerir: v(19.24),
  dezembro: v(21.62),
  faz: v(24.28),
  podeSer: v(26.06),
  volta: v(26.54),
  corredor: v(27.6),
  passear: v(29.3),
  alguem: v(30.64),
  melhor: v(31.9),
  tempo: v(32.64),
  fizeste: v(34.16),
  fimFala: v(34.6),
};

// Cenas (segundos): cada cena começa um pouco antes da frase dela.
const C = {
  janela: [0, V.habito - 0.1],
  habito: [V.habito - 0.1, V.naoPrecisa - 0.15],
  dez: [V.naoPrecisa - 0.15, V.mexer - 0.15],
  corpo: [V.mexer - 0.15, V.dezembro - 0.15],
  dezembro: [V.dezembro - 0.15, V.podeSer - 0.15],
  onde: [V.podeSer - 0.15, V.alguem - 0.15],
  alguem: [V.alguem - 0.15, V.fizeste - 0.15],
  fecho: [V.fizeste - 0.15, V.fimFala + 3.2],
} as const;
export const DURACAO_TOTAL = C.fecho[1];

// Tudo um pouco maior do que nos quadros de teste, para encher o ecrã.
const ESCALA = 1.2;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Entrada e saída suaves de cada cena.
const Cena: React.FC<{ de: number; ate: number; children: React.ReactNode; top?: number }> = ({ de, ate, children }) => {
  const t = useT();
  const ent = interpolate(t, [de, de + 0.35], [0, 1], clamp);
  const sai = saida(t, ate, 0.3);
  return (
    <AbsoluteFill
      style={{
        top: SAFE_STORY.top + 120,
        bottom: SAFE_STORY.bottom,
        height: "auto",
        alignItems: "center",
        justifyContent: "center",
        padding: `0 ${SAFE_STORY.lados + 40}px`,
        opacity: ent * sai,
        transform: `translateY(${interpolate(ent, [0, 1], [40, 0]) - interpolate(sai, [0, 1], [30, 0])}px)`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${ESCALA})` }}>{children}</div>
    </AbsoluteFill>
  );
};

const Pop: React.FC<{ em: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ em, children, style }) => {
  const t = useT();
  const p = usePopEm(em);
  if (t < em) return null;
  return <div style={{ opacity: Math.min(1, p * 1.5), transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`, ...style }}>{children}</div>;
};

const Pequeno: React.FC<{ children: React.ReactNode; cor?: string }> = ({ children, cor = NATAL.estrela }) => (
  <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 7, color: cor, textAlign: "center", textTransform: "uppercase" }}>{children}</div>
);

const Titulo: React.FC<{ children: React.ReactNode; tamanho?: number; cor?: string }> = ({ children, tamanho = 96, cor = NATAL.creme }) => (
  <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: tamanho, color: cor, textAlign: "center", lineHeight: 1.08 }}>{children}</div>
);

const PilulaCreme: React.FC<{ children: React.ReactNode; tamanho?: number }> = ({ children, tamanho = 80 }) => (
  <div style={{ background: CORES.creme, borderRadius: 999, padding: "8px 52px 16px", boxShadow: "0 10px 30px rgba(0,0,0,0.25)" }}>
    <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: tamanho, color: NATAL.verde }}>{children}</span>
  </div>
);

const Check: React.FC<{ em: number; children: React.ReactNode }> = ({ em, children }) => (
  <Pop em={em} style={{ display: "flex", alignItems: "center", gap: 22 }}>
    <div style={{ width: 54, height: 54, flexShrink: 0, borderRadius: 13, background: NATAL.verde, color: CORES.creme, fontSize: 36, fontWeight: 700, fontFamily: FONTE_LEGENDA, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
    <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 64, color: CORES.quasePreto, lineHeight: 1.05 }}>{children}</span>
  </Pop>
);

const Cartao: React.FC<{ children: React.ReactNode; titulo: string }> = ({ children, titulo }) => (
  <div style={{ background: CORES.creme, borderRadius: 36, padding: "30px 56px 36px", boxShadow: "0 12px 36px rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", gap: 14 }}>
    <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 24, letterSpacing: 6, color: NATAL.bordo, marginBottom: 4 }}>{titulo}</div>
    {children}
  </div>
);

// Pegadas que vão aparecendo, como alguém a caminhar.
const Pegada: React.FC<{ x: number; y: number; rot: number }> = ({ x, y, rot }) => (
  <svg width={46} height={70} viewBox="0 0 46 70" style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)` }}>
    <ellipse cx={23} cy={42} rx={15} ry={24} fill={NATAL.estrela} />
    <circle cx={10} cy={10} r={5} fill={NATAL.estrela} />
    <circle cx={21} cy={6} r={5.5} fill={NATAL.estrela} />
    <circle cx={32} cy={9} r={5} fill={NATAL.estrela} />
  </svg>
);
const Pegadas: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const t = useT();
  const passos = 8;
  return (
    <div style={{ position: "relative", width: 780, height: 200, opacity: saida(t, ate, 0.3) }}>
      {Array.from({ length: passos }, (_, i) => {
        const em = de + i * 0.28;
        const op = interpolate(t, [em, em + 0.15], [0, 1], clamp);
        return (
          <div key={i} style={{ opacity: op * 0.9 }}>
            <Pegada x={10 + i * 96} y={i % 2 ? 110 : 40} rot={78} />
          </div>
        );
      })}
    </div>
  );
};

// Relógio que conta de 0 a 10 minutos.
const Relogio: React.FC<{ de: number; ate: number }> = ({ de, ate }) => {
  const t = useT();
  const p = usePopEm(de);
  const prog = interpolate(t, [de + 0.2, ate], [0, 1], clamp);
  const r = 120;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ position: "relative", width: 300, height: 300, transform: `scale(${p})` }}>
      <svg width={300} height={300} viewBox="0 0 300 300">
        <circle cx={150} cy={150} r={140} fill={CORES.creme} />
        <circle cx={150} cy={150} r={r} fill="none" stroke={CORES.salviaClara} strokeWidth={18} />
        <circle cx={150} cy={150} r={r} fill="none" stroke={NATAL.verde} strokeWidth={18} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - prog)} transform="rotate(-90 150 150)" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 130, color: NATAL.verde, lineHeight: 0.9 }}>{Math.round(prog * 10)}</span>
        <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 24, letterSpacing: 5, color: NATAL.bordo }}>MIN</span>
      </div>
    </div>
  );
};

// Dois balões de conversa.
const Baloes: React.FC<{ em: number }> = ({ em }) => {
  const t = useT();
  const a = usePopEm(em);
  const b = usePopEm(em + 0.35);
  const pontos = (fase: number) =>
    [0, 1, 2].map((i) => <circle key={i} cx={40 + i * 30} cy={50} r={9} fill={NATAL.verde} opacity={0.4 + 0.6 * Math.max(0, Math.sin((t - em) * 6 - i * 0.8 + fase))} />);
  return (
    <div style={{ position: "relative", width: 420, height: 230 }}>
      <svg width={160} height={110} viewBox="0 0 160 110" style={{ position: "absolute", left: 40, top: 10, transform: `scale(${a})` }}>
        <path d="M20 5 H140 Q155 5 155 20 V75 Q155 90 140 90 H50 L25 108 L30 90 H20 Q5 90 5 75 V20 Q5 5 20 5Z" fill={CORES.creme} />
        {pontos(0)}
      </svg>
      <svg width={160} height={110} viewBox="0 0 160 110" style={{ position: "absolute", left: 220, top: 100, transform: `scale(${b}) scaleX(-1)` }}>
        <path d="M20 5 H140 Q155 5 155 20 V75 Q155 90 140 90 H50 L25 108 L30 90 H20 Q5 90 5 75 V20 Q5 5 20 5Z" fill={NATAL.estrela} />
        {pontos(1.5)}
      </svg>
    </div>
  );
};

const Pontinhos: React.FC = () => (
  <>
    {Array.from({ length: 30 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 397) % 1060, top: 200 + ((i * 251) % 1600), width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: 99, background: NATAL.creme, opacity: 0.18 }} />
    ))}
  </>
);

const GrinaldaTopo: React.FC = () => {
  const p = usePopEm(0.1);
  return (
    <AbsoluteFill style={{ opacity: Math.min(1, p), top: 70 }}>
      <Grinalda descida={p} />
    </AbsoluteFill>
  );
};

const Rotulo: React.FC = () => {
  const t = useT();
  const p = usePopEm(C.habito[0] - 0.1);
  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_STORY.top + 30,
        left: SAFE_STORY.lados,
        opacity: Math.min(1, p) * saida(t, C.fecho[0], 0.2),
        transform: `translateX(${interpolate(Math.min(p, 1), [0, 1], [-40, 0])}px)`,
        background: CORES.creme,
        borderRadius: 22,
        padding: "12px 24px 14px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.22)",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 16, letterSpacing: 4, color: NATAL.bordo }}>ADVENTO SEM EXTREMOS</span>
      <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Estrela tamanho={22} cor={CORES.dourado} />
        <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 50, color: NATAL.verde, lineHeight: 1.05 }}>Dia {DIA}</span>
      </span>
    </div>
  );
};

const Janela: React.FC = () => {
  const t = useT();
  const ate = C.janela[1];
  const p = usePopEm(V.janelinha);
  const abre = interpolate(t, [V.num - 0.1, V.num + 0.5], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 50, opacity: saida(t, ate, 0.3) }}>
      <Pop em={V.janelinha} style={{ marginBottom: 110 }}>
        <Pequeno>Janelinha nº {DIA}</Pequeno>
      </Pop>
      <div style={{ transform: `scale(${p}) rotate(2deg)` }}>
        <Porta
          largura={440}
          abertura={abre}
          laco
          dentro={
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 32, letterSpacing: 9, color: CORES.salvia }}>DIA</span>
              <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 290, color: CORES.dourado, lineHeight: 0.95 }}>{DIA}</span>
            </div>
          }
        />
      </div>
      <Pop em={V.advento}>
        <Titulo tamanho={88}>Advento Sem Extremos</Titulo>
      </Pop>
    </AbsoluteFill>
  );
};

// Pop-up de Natal do Dia 4: pinheiro.
const PinheiroPop: React.FC<{ em: number; ate: number }> = ({ em, ate }) => {
  const t = useT();
  const p = usePopEm(em);
  const balanco = Math.sin((t - em) * 2.2) * 3;
  return (
    <div style={{ opacity: saida(t, ate, 0.3), transform: `scale(${p}) rotate(${balanco * p}deg)`, filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.3))" }}>
      <Pinheiro largura={300} />
    </div>
  );
};

const Fecho: React.FC = () => {
  const [de] = C.fecho;
  const p = usePopEm(de + 0.15);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
      <div style={{ transform: `scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <Estrela tamanho={70} />
        <Pequeno>Dia {DIA} · Advento Sem Extremos</Pequeno>
        <Titulo tamanho={170}>Fizeste?</Titulo>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia4: React.FC = () => {
  const t = useT();
  const volMusica = interpolate(t, [0, 1, V.fimFala, V.fimFala + 0.4, DURACAO_TOTAL - 0.6, DURACAO_TOTAL], [0, 0.03, 0.03, 0.12, 0.12, 0], clamp);
    return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde }}>
      <Pontinhos />
      <Em de={0} ate={C.fecho[0]}><GrinaldaTopo /></Em>
      <Em de={C.habito[0] - 0.1} ate={C.fecho[0]}><Rotulo /></Em>

      <Em de={C.janela[0]} ate={C.janela[1]}><Janela /></Em>

      <Em de={C.habito[0]} ate={C.habito[1]}>
        <Cena de={C.habito[0]} ate={C.habito[1]} top={600}>
          <Pequeno>O hábito de hoje</Pequeno>
          <Pop em={V.caminhar} style={{ marginTop: 30 }}>
            <PilulaCreme tamanho={92}>caminhar 10 minutos</PilulaCreme>
          </Pop>
          <Pop em={V.depois} style={{ marginTop: 30 }}>
            <Titulo tamanho={76}>depois de uma refeição</Titulo>
          </Pop>
          <div style={{ marginTop: 60 }}>
            <Pegadas de={V.depois + 0.4} ate={C.habito[1]} />
          </div>
        </Cena>
      </Em>

      <Em de={C.dez[0]} ate={C.dez[1]}>
        <Cena de={C.dez[0]} ate={C.dez[1]} top={560}>
          <Titulo tamanho={74}>Não precisa de ser</Titulo>
          <Titulo tamanho={74}>longa nem rápida.</Titulo>
          <div style={{ marginTop: 50 }}>
            <Relogio de={V.naoPrecisa + 0.6} ate={V.dezMinutos} />
          </div>
          <Pop em={V.dezMinutos} style={{ marginTop: 40 }}>
            <PilulaCreme tamanho={84}>Dez minutos chegam.</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.corpo[0]} ate={C.corpo[1]}>
        <Cena de={C.corpo[0]} ate={C.corpo[1]} top={620}>
          <Titulo tamanho={82}>Mexer o corpo</Titulo>
          <Titulo tamanho={82}>depois de comer</Titulo>
          <Pop em={V.mexer + 1.0} style={{ marginTop: 50 }}>
            <Cartao titulo="AJUDA A">
              <Check em={V.digestao}>digestão</Check>
              <Check em={V.gerir}>gerir o açúcar da refeição</Check>
            </Cartao>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.dezembro[0]} ate={C.dezembro[1]}>
        <Cena de={C.dezembro[0]} ate={C.dezembro[1]} top={520}>
          <PinheiroPop em={V.dezembro} ate={C.dezembro[1]} />
          <Pop em={V.dezembro + 0.3} style={{ marginTop: 40 }}>
            <Titulo tamanho={70}>Em dezembro, com refeições</Titulo>
            <Titulo tamanho={70}>mais compostas,</Titulo>
          </Pop>
          <Pop em={V.faz} style={{ marginTop: 34 }}>
            <PilulaCreme tamanho={76}>faz ainda mais sentido.</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.onde[0]} ate={C.onde[1]}>
        <Cena de={C.onde[0]} ate={C.onde[1]} top={620}>
          <Titulo tamanho={110}>Pode ser:</Titulo>
          <Pop em={V.podeSer + 0.2} style={{ marginTop: 40 }}>
            <Cartao titulo="10 MINUTOS">
              <Check em={V.volta}>à volta do quarteirão</Check>
              <Check em={V.corredor}>no corredor do trabalho</Check>
              <Check em={V.passear}>a passear o cão</Check>
            </Cartao>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.alguem[0]} ate={C.alguem[1]}>
        <Cena de={C.alguem[0]} ate={C.alguem[1]} top={600}>
          <Titulo tamanho={100}>Com alguém?</Titulo>
          <Pop em={V.melhor} style={{ marginTop: 30 }}>
            <PilulaCreme tamanho={88}>Melhor ainda.</PilulaCreme>
          </Pop>
          <Pop em={V.tempo} style={{ marginTop: 30 }}>
            <Titulo tamanho={68}>É tempo para conversar.</Titulo>
          </Pop>
          <div style={{ marginTop: 40 }}>
            <Baloes em={V.tempo + 0.4} />
          </div>
        </Cena>
      </Em>

      <Em de={C.fecho[0]} ate={DURACAO_TOTAL}><Fecho /></Em>

      <Audio src={staticFile("originais/advento-dia4-voz.m4a")} trimBefore={Math.round(CORTE_VOZ * 30)} />
      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={V.janelinha} som="pop" volume={0.45} />
      <Som em={V.num} som="brilho" volume={0.3} />
      <Som em={V.caminhar} som="pop" volume={0.4} />
      <Som em={V.naoPrecisa + 0.6} som="tique" volume={0.3} />
      <Som em={V.dezMinutos} som="pop" volume={0.4} />
      <Som em={V.digestao} som="pop" volume={0.35} />
      <Som em={V.gerir} som="pop" volume={0.35} />
      <Som em={V.dezembro} som="brilho" volume={0.35} />
      <Som em={V.faz} som="pop" volume={0.35} />
      {[V.volta, V.corredor, V.passear].map((em) => (
        <Som key={em} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={V.melhor} som="pop" volume={0.4} />
      <Som em={C.fecho[0]} som="whoosh" volume={0.3} />
      <Som em={C.fecho[0] + 0.3} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
