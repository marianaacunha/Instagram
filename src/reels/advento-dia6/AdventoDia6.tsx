// Stories "Advento Sem Extremos · Dia 6" (desligar o telemóvel 30 minutos antes de dormir).
// Animação com o voice over dela (como o Dia 4): cenas em frases curtas sobre o verde do Advento,
// presas à fala, com a janelinha, a grinalda, o rótulo e o pop-up do dia (estrelinhas).
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";

const DIA = 6;

// Voice over gravado por ela (originais/advento-dia6-voz.m4a, aprovado a 5 dez.).
// O áudio começa em CORTE_VOZ (silêncio do início cortado); V = momento de cada palavra no vídeo.
export const CORTE_VOZ = 1.2;
const v = (s: number) => s - CORTE_VOZ;
const V = {
  janelinha: v(1.44),
  num: v(2.34),
  advento: v(3.1),
  habito: v(4.86),
  desligar: v(5.76),
  trinta: v(6.8),
  ecra: v(8.76),
  notificacoes: v(9.4),
  cerebro: v(10.7),
  atrasam: v(11.64),
  quando: v(12.88),
  fome: v(15.1),
  doces: v(16.14),
  energia: v(17.26),
  porIsso: v(19.18),
  sono: v(19.98),
  experimenta: v(21.9),
  telemovel: v(22.72),
  ler: v(25.12),
  preparar: v(26.88),
  conta: v(28.42),
  quanto: v(29.66),
  fimFala: v(30.3),
};

// Cenas (segundos): cada cena começa um pouco antes da frase dela.
const C = {
  janela: [0, V.habito - 0.1],
  habito: [V.habito - 0.1, V.ecra - 0.15],
  ecra: [V.ecra - 0.15, V.quando - 0.15],
  dormir: [V.quando - 0.15, V.porIsso - 0.15],
  sono: [V.porIsso - 0.15, V.experimenta - 0.15],
  experimenta: [V.experimenta - 0.15, V.conta - 0.15],
  fecho: [V.conta - 0.15, V.fimFala + 3.2],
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

// Telemóvel com o ecrã aceso que se apaga, e uma lua a aparecer.
const Telemovel: React.FC<{ em: number; apaga: number; ate: number }> = ({ em, apaga, ate }) => {
  const t = useT();
  const p = usePopEm(em);
  const off = interpolate(t, [apaga, apaga + 0.5], [0, 1], clamp);
  const lua = usePopEm(apaga + 0.4);
  return (
    <div style={{ position: "relative", width: 300, height: 330, opacity: saida(t, ate, 0.3), transform: `scale(${p})` }}>
      <div style={{ position: "absolute", left: 70, top: 10, width: 160, height: 300, borderRadius: 30, background: "#2B2A26", padding: 10, boxShadow: "0 14px 30px rgba(0,0,0,0.3)" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 22, background: `rgba(247,241,230,${1 - off})`, display: "flex", flexDirection: "column", gap: 12, padding: 16, boxSizing: "border-box" }}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{ height: 26, borderRadius: 8, background: NATAL.estrela, opacity: (1 - off) * 0.9 }} />
          ))}
        </div>
      </div>
      {t >= apaga + 0.4 ? (
        <svg width={110} height={110} viewBox="0 0 100 100" style={{ position: "absolute", right: 0, top: -20, transform: `scale(${lua}) rotate(-15deg)` }}>
          <path d="M62 8 A44 44 0 1 0 92 72 A36 36 0 1 1 62 8Z" fill={NATAL.estrela} />
        </svg>
      ) : null}
    </div>
  );
};

// Notificações a saltar à volta.
const NOTIF: [number, number, number][] = [
  [20, 10, 0],
  [470, 40, 0.25],
  [120, 150, 0.5],
  [540, 180, 0.75],
  [300, 90, 1.0],
];
const Notificacoes: React.FC<{ em: number; ate: number }> = ({ em, ate }) => {
  const t = useT();
  return (
    <div style={{ position: "relative", width: 760, height: 270, opacity: saida(t, ate, 0.3) }}>
      {NOTIF.map(([x, y, d], i) => (
        <Notif key={i} x={x} y={y} em={em + d} />
      ))}
    </div>
  );
};
const Notif: React.FC<{ x: number; y: number; em: number }> = ({ x, y, em }) => {
  const t = useT();
  const p = usePopEm(em);
  if (t < em) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p})`, display: "flex", alignItems: "center", gap: 12, background: CORES.creme, borderRadius: 18, padding: "12px 18px", boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}>
      <div style={{ width: 34, height: 34, borderRadius: 9, background: NATAL.verde }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
        <div style={{ width: 110, height: 9, borderRadius: 9, background: CORES.quasePreto, opacity: 0.5 }} />
        <div style={{ width: 70, height: 9, borderRadius: 9, background: CORES.quasePreto, opacity: 0.3 }} />
      </div>
      <div style={{ position: "absolute", right: -8, top: -8, width: 24, height: 24, borderRadius: 99, background: NATAL.bordo }} />
    </div>
  );
};

// Item "+ fome" / "− energia".
const Sinal: React.FC<{ em: number; sinal: string; children: React.ReactNode }> = ({ em, sinal, children }) => (
  <Pop em={em} style={{ display: "flex", alignItems: "center", gap: 22 }}>
    <div style={{ width: 54, height: 54, flexShrink: 0, borderRadius: 13, background: NATAL.bordo, color: CORES.creme, fontSize: 40, fontWeight: 700, fontFamily: FONTE_LEGENDA, display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>{sinal}</div>
    <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 64, color: CORES.quasePreto, lineHeight: 1.05 }}>{children}</span>
  </Pop>
);

// Pop-up de Natal do Dia 6: estrelinhas a cintilar à volta da lua, no "o sono também é nutrição".
const ESTRELINHAS: [number, number, number, number][] = [
  // x, y, tamanho, atraso
  [40, 60, 70, 0],
  [560, 20, 90, 0.15],
  [150, 210, 46, 0.3],
  [470, 200, 56, 0.45],
  [640, 150, 40, 0.6],
  [0, 180, 34, 0.75],
];
const CeuEstrelado: React.FC<{ em: number; ate: number }> = ({ em, ate }) => {
  const t = useT();
  const lua = usePopEm(em);
  return (
    <div style={{ position: "relative", width: 720, height: 300, opacity: saida(t, ate, 0.3) }}>
      <svg width={220} height={220} viewBox="0 0 100 100" style={{ position: "absolute", left: 250, top: 30, transform: `scale(${lua}) rotate(-15deg)`, filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.25))" }}>
        <path d="M62 8 A44 44 0 1 0 92 72 A36 36 0 1 1 62 8Z" fill={NATAL.estrela} />
      </svg>
      {ESTRELINHAS.map(([x, y, tam, d], i) => (
        <EstrelinhaPop key={i} x={x} y={y} tam={tam} em={em + 0.2 + d} fase={i} />
      ))}
    </div>
  );
};
const EstrelinhaPop: React.FC<{ x: number; y: number; tam: number; em: number; fase: number }> = ({ x, y, tam, em, fase }) => {
  const t = useT();
  const p = usePopEm(em);
  const brilho = 0.85 + 0.15 * Math.sin((t - em) * 5 + fase * 1.7);
  if (t < em) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p * brilho}) rotate(${(t - em) * 20 * (fase % 2 ? 1 : -1)}deg)` }}>
      <Estrela tamanho={tam} cor={fase % 3 === 1 ? NATAL.creme : NATAL.estrela} />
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

const Fecho: React.FC = () => {
  const p = usePopEm(V.quanto - 0.1);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
      <div style={{ transform: `scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <Estrela tamanho={70} />
        <Pequeno>Dia {DIA} · Advento Sem Extremos</Pequeno>
        <Titulo tamanho={150}>Quanto te</Titulo>
        <Titulo tamanho={150}>custou?</Titulo>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia6: React.FC = () => {
  const t = useT();
  const volMusica = interpolate(t, [0, 1, V.fimFala, V.fimFala + 0.4, DURACAO_TOTAL - 0.6, DURACAO_TOTAL], [0, 0.03, 0.03, 0.12, 0.12, 0], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde }}>
      <Pontinhos />
      <Em de={0} ate={C.fecho[0]}><GrinaldaTopo /></Em>
      <Em de={C.habito[0] - 0.1} ate={C.fecho[0]}><Rotulo /></Em>

      <Em de={C.janela[0]} ate={C.janela[1]}><Janela /></Em>

      <Em de={C.habito[0]} ate={C.habito[1]}>
        <Cena de={C.habito[0]} ate={C.habito[1]}>
          <Pequeno>O hábito de hoje</Pequeno>
          <div style={{ marginTop: 30 }}>
            <Telemovel em={V.habito + 0.2} apaga={V.desligar} ate={C.habito[1]} />
          </div>
          <Pop em={V.desligar} style={{ marginTop: 20 }}>
            <PilulaCreme tamanho={88}>desligar o telemóvel</PilulaCreme>
          </Pop>
          <Pop em={V.trinta} style={{ marginTop: 26 }}>
            <Titulo tamanho={74}>30 minutos antes de dormir</Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.ecra[0]} ate={C.ecra[1]}>
        <Cena de={C.ecra[0]} ate={C.ecra[1]}>
          <Titulo tamanho={78}>O ecrã e as notificações</Titulo>
          <div style={{ marginTop: 30 }}>
            <Notificacoes em={V.notificacoes} ate={C.ecra[1]} />
          </div>
          <Pop em={V.cerebro} style={{ marginTop: 20 }}>
            <PilulaCreme tamanho={78}>mantêm o cérebro ligado</PilulaCreme>
          </Pop>
          <Pop em={V.atrasam} style={{ marginTop: 26 }}>
            <Titulo tamanho={74}>e atrasam o sono.</Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.dormir[0]} ate={C.dormir[1]}>
        <Cena de={C.dormir[0]} ate={C.dormir[1]}>
          <Titulo tamanho={80}>Quando dormimos mal,</Titulo>
          <Pop em={V.quando + 0.9} style={{ marginTop: 40 }}>
            <Cartao titulo="NO DIA SEGUINTE">
              <Sinal em={V.fome} sinal="+">fome</Sinal>
              <Sinal em={V.doces} sinal="+">vontade de doces</Sinal>
              <Sinal em={V.energia} sinal="−">energia</Sinal>
            </Cartao>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.sono[0]} ate={C.sono[1]}>
        <Cena de={C.sono[0]} ate={C.sono[1]}>
          <CeuEstrelado em={V.porIsso + 0.2} ate={C.sono[1]} />
          <Pop em={V.sono} style={{ marginTop: 30 }}>
            <Titulo tamanho={96}>O sono também</Titulo>
          </Pop>
          <Pop em={V.sono + 0.5} style={{ marginTop: 20 }}>
            <PilulaCreme tamanho={100}>é nutrição.</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.experimenta[0]} ate={C.experimenta[1]}>
        <Cena de={C.experimenta[0]} ate={C.experimenta[1]}>
          <Titulo tamanho={110}>Experimenta:</Titulo>
          <Pop em={V.experimenta + 0.4} style={{ marginTop: 40 }}>
            <Cartao titulo="ANTES DE DORMIR">
              <Check em={V.telemovel}>
                telemóvel a carregar
                <br />
                fora do quarto
              </Check>
              <Check em={V.ler}>ler umas páginas</Check>
              <Check em={V.preparar}>preparar o dia seguinte</Check>
            </Cartao>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.fecho[0]} ate={DURACAO_TOTAL}><Fecho /></Em>

      <Audio src={staticFile("originais/advento-dia6-voz.m4a")} trimBefore={Math.round(CORTE_VOZ * 30)} />
      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={V.janelinha} som="pop" volume={0.45} />
      <Som em={V.num} som="brilho" volume={0.3} />
      <Som em={V.desligar} som="pop" volume={0.4} />
      {NOTIF.map(([, , d]) => (
        <Som key={d} em={V.notificacoes + d} som="tique" volume={0.25} />
      ))}
      <Som em={V.cerebro} som="pop" volume={0.35} />
      {[V.fome, V.doces, V.energia].map((em) => (
        <Som key={em} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={V.porIsso + 0.2} som="brilho" volume={0.35} />
      <Som em={V.sono + 0.5} som="pop" volume={0.35} />
      {[V.telemovel, V.ler, V.preparar].map((em) => (
        <Som key={em} em={em} som="pop" volume={0.35} />
      ))}
      <Som em={C.fecho[0]} som="whoosh" volume={0.3} />
      <Som em={C.fecho[0] + 0.3} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
