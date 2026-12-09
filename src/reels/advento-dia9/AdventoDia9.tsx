// Stories "Advento Sem Extremos · Dia 9" (água com gás e fruta na mesa).
// Animação só com texto e ilustrações, com o guião reescrito a 9 dez. (ela não gostou do original:
// com os refrigerantes zero, falar de pacotes de açúcar já não fazia sentido). Pop-up do dia: estrelinhas.
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";

const DIA = 9;

// Momentos fixos (sem voz): a janelinha e o início de cada cena.
const V = { janelinha: 0.3, num: 1.0, advento: 1.9 };
const C = {
  janela: [0, 3.4],
  habito: [3.4, 8.0],
  mesa: [8.0, 13.8],
  zero: [13.8, 19.0],
  bonita: [19.0, 25.4],
  dica: [25.4, 30.2],
  proibir: [30.2, 33.6],
  fecho: [33.6, 37.2],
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

// ---------- Ilustrações (SVG, nas cores do Advento) ----------
const VIDRO = "#E3F0F2";
const VIDRO_BORDA = "#B8D3D9";
const LARANJA = "#E8923A";
const LIMAO = "#E9D24A";
const HORTELA = "#6FA35A";
const FRUTO = "#B3203F";

// Bolhinhas a subir dentro de uma área (coordenadas do SVG).
const Bolhas: React.FC<{ t: number; x: number; y: number; w: number; h: number; n?: number }> = ({ t, x, y, w, h, n = 10 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const f = (t * (0.35 + (i % 3) * 0.12) + i * 0.137) % 1;
      return <circle key={i} cx={x + ((i * 37) % w)} cy={y + h - f * h} r={3 + (i % 3) * 1.8} fill="#FFFFFF" opacity={0.85 * Math.sin(Math.PI * f)} />;
    })}
  </>
);

const RodelaCitrino: React.FC<{ cx: number; cy: number; r: number; cor: string }> = ({ cx, cy, r, cor }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={cor} />
    <circle cx={cx} cy={cy} r={r * 0.82} fill="#FFF3D6" />
    {Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4;
      return <path key={i} d={`M${cx} ${cy} L${cx + r * 0.75 * Math.cos(a - 0.3)} ${cy + r * 0.75 * Math.sin(a - 0.3)} A${r * 0.75} ${r * 0.75} 0 0 1 ${cx + r * 0.75 * Math.cos(a + 0.3)} ${cy + r * 0.75 * Math.sin(a + 0.3)}Z`} fill={cor} opacity={0.75} />;
    })}
  </g>
);

const Folha: React.FC<{ x: number; y: number; rot: number; tam?: number }> = ({ x, y, rot, tam = 1 }) => (
  <path d="M0 0 Q14 -16 34 -4 Q18 14 0 0Z M2 0 L30 -4" fill={HORTELA} stroke="#4E7A3E" strokeWidth={2} transform={`translate(${x} ${y}) rotate(${rot}) scale(${tam})`} />
);

const Jarro: React.FC<{ tam: number; t: number }> = ({ tam, t }) => (
  <svg width={tam} height={tam * 1.2} viewBox="0 0 200 240">
    <path d="M150 70 Q196 74 192 120 Q188 160 148 166" fill="none" stroke={VIDRO_BORDA} strokeWidth={12} />
    <path d="M40 30 H150 L158 70 V200 Q158 230 128 230 H62 Q32 230 32 200 V70Z" fill={VIDRO} stroke={VIDRO_BORDA} strokeWidth={5} />
    <path d="M38 80 H152 V200 Q152 224 128 224 H62 Q38 224 38 200Z" fill="#CFE6EA" />
    <Bolhas t={t} x={48} y={86} w={96} h={130} n={14} />
    <RodelaCitrino cx={74} cy={130} r={22} cor={LARANJA} />
    <RodelaCitrino cx={118} cy={170} r={20} cor={LIMAO} />
    <circle cx={96} cy={200} r={8} fill={FRUTO} />
    <circle cx={110} cy={204} r={7} fill={FRUTO} />
    <Folha x={108} y={112} rot={-20} />
    <path d="M40 30 L26 22" stroke={VIDRO_BORDA} strokeWidth={6} strokeLinecap="round" />
  </svg>
);

const GarrafaSumo: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <rect x={84} y={10} width={32} height={22} rx={4} fill={NATAL.bordo} />
    <path d="M84 32 H116 V56 Q146 70 146 100 V178 Q146 192 132 192 H68 Q54 192 54 178 V100 Q54 70 84 56Z" fill="#F2A33A" stroke="#C47A1E" strokeWidth={4} />
    <rect x={54} y={110} width={92} height={50} fill={CORES.creme} />
    <circle cx={100} cy={135} r={16} fill={LARANJA} />
    <Folha x={100} y={120} rot={-40} tam={0.6} />
  </svg>
);

const Lata: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <rect x={60} y={24} width={80} height={164} rx={14} fill={NATAL.bordo} />
    <rect x={60} y={24} width={80} height={16} rx={8} fill="#C9C4BA" />
    <rect x={60} y={172} width={80} height={16} rx={8} fill="#C9C4BA" />
    <path d="M60 90 Q100 70 140 100 V130 Q100 100 60 120Z" fill={CORES.creme} />
    <rect x={92} y={28} width={16} height={6} rx={3} fill="#8E8A80" />
  </svg>
);

const CopoVinho: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <path d="M58 20 H142 Q148 90 100 112 Q52 90 58 20Z" fill={VIDRO} stroke={VIDRO_BORDA} strokeWidth={4} />
    <path d="M62 56 H138 Q136 96 100 108 Q64 96 62 56Z" fill="#7A1730" />
    <rect x={96} y={110} width={8} height={56} fill={VIDRO_BORDA} />
    <ellipse cx={100} cy={172} rx={40} ry={9} fill={VIDRO_BORDA} />
  </svg>
);

// Copo de água: nivel 0 = vazio, 1 = cheio; com ou sem fruta.
const CopoAgua: React.FC<{ tam: number; t: number; nivel: number; fruta?: number }> = ({ tam, t, nivel, fruta = 0 }) => {
  const topo = 190 - 150 * nivel;
  const it = (i: number) => Math.max(0, Math.min(1, fruta * 4 - i));
  return (
    <svg width={tam} height={tam * 1.1} viewBox="0 0 200 220">
      <clipPath id={`copo9-${tam}`}><path d="M44 30 H156 L146 196 Q144 208 132 208 H68 Q56 208 54 196Z" /></clipPath>
      <path d="M44 30 H156 L146 196 Q144 208 132 208 H68 Q56 208 54 196Z" fill={VIDRO} opacity={0.6} />
      <g clipPath={`url(#copo9-${tam})`}>
        <rect x={40} y={topo} width={120} height={220} fill="#CFE6EA" />
        {nivel > 0.2 ? <Bolhas t={t} x={60} y={topo} w={80} h={200 - topo} n={12} /> : null}
        <g opacity={it(0)}><RodelaCitrino cx={84} cy={120} r={26} cor={LARANJA} /></g>
        <g opacity={it(1)}><RodelaCitrino cx={122} cy={150} r={22} cor={LIMAO} /></g>
        <g opacity={it(2)}><Folha x={88} y={84} rot={-25} tam={1.3} /><Folha x={112} y={92} rot={200} tam={1.1} /></g>
        <g opacity={it(3)}><circle cx={90} cy={180} r={10} fill={FRUTO} /><circle cx={108} cy={186} r={9} fill={FRUTO} /><circle cx={124} cy={178} r={8} fill="#5B2A6E" /></g>
      </g>
      <path d="M44 30 H156 L146 196 Q144 208 132 208 H68 Q56 208 54 196Z" fill="none" stroke={VIDRO_BORDA} strokeWidth={5} />
      <path d="M60 44 L66 180" stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
    </svg>
  );
};

const Ilustracao: React.FC<{ em: number; texto: string; children: React.ReactNode; largura?: number }> = ({ em, texto, children, largura = 250 }) => (
  <Pop em={em} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: largura }}>
    <div style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.25))" }}>{children}</div>
    <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: CORES.creme, textAlign: "center", lineHeight: 1.05 }}>{texto}</div>
  </Pop>
);

// Pop-up de Natal do Dia 9: estrelinhas a cintilar à volta do copo.
const ESTRELINHAS: [number, number, number, number][] = [
  [10, 40, 64, 0],
  [600, 10, 80, 0.15],
  [70, 330, 44, 0.3],
  [620, 300, 54, 0.45],
  [0, 190, 34, 0.6],
  [680, 170, 38, 0.75],
];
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

const Etiqueta: React.FC<{ em: number; children: React.ReactNode }> = ({ em, children }) => (
  <Pop em={em} style={{ background: NATAL.bordo, borderRadius: 999, padding: "6px 22px 8px", fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: CORES.creme }}>{children}</Pop>
);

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
  const [de] = C.fecho;
  const p = usePopEm(de + 0.15);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: 30 }}>
      <div style={{ transform: `scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <Estrela tamanho={70} />
        <Pequeno>Dia {DIA} · Advento Sem Extremos</Pequeno>
        <Titulo tamanho={150}>Experimentaste?</Titulo>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia9: React.FC = () => {
  const t = useT();
  const volMusica = interpolate(t, [0, 0.8, DURACAO_TOTAL - 0.8, DURACAO_TOTAL], [0, 0.14, 0.14, 0], clamp);
  const s = (k: keyof typeof C, d = 0) => C[k][0] + d;
  const encher = interpolate(t, [s("bonita", 0.6), s("bonita", 1.6)], [0, 1], clamp);
  const fruta = interpolate(t, [s("bonita", 1.8), s("bonita", 4.2)], [0, 1], clamp);
  const encherDica = interpolate(t, [s("dica", 1.8), s("dica", 2.6)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde }}>
      <Pontinhos />
      <Em de={0} ate={C.fecho[0]}><GrinaldaTopo /></Em>
      <Em de={C.habito[0] - 0.1} ate={C.fecho[0]}><Rotulo /></Em>

      <Em de={C.janela[0]} ate={C.janela[1]}><Janela /></Em>

      <Em de={C.habito[0]} ate={C.habito[1]}>
        <Cena de={C.habito[0]} ate={C.habito[1]}>
          <Pequeno>O hábito de hoje</Pequeno>
          <Pop em={s("habito", 0.4)} style={{ marginTop: 26, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.3))" }}>
            <Jarro tam={260} t={t} />
          </Pop>
          <Pop em={s("habito", 1.1)} style={{ marginTop: 26 }}>
            <PilulaCreme tamanho={84}>água com gás e fruta</PilulaCreme>
          </Pop>
          <Pop em={s("habito", 1.6)} style={{ marginTop: 18 }}>
            <Titulo tamanho={76}>na mesa</Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.mesa[0]} ate={C.mesa[1]}>
        <Cena de={C.mesa[0]} ate={C.mesa[1]}>
          <Titulo tamanho={72}>Em dezembro,</Titulo>
          <Titulo tamanho={72}>a mesa enche-se de…</Titulo>
          <div style={{ display: "flex", marginTop: 30, justifyContent: "center" }}>
            <Ilustracao em={s("mesa", 0.7)} texto="sumos"><GarrafaSumo tam={190} /></Ilustracao>
            <Ilustracao em={s("mesa", 1.3)} texto="refrigerantes"><Lata tam={190} /></Ilustracao>
            <Ilustracao em={s("mesa", 1.9)} texto="vinho"><CopoVinho tam={190} /></Ilustracao>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 40 }}>
            <Pop em={s("mesa", 2.9)} style={{ transform: "rotate(-8deg)", opacity: 0.85 }}>
              <CopoAgua tam={130} t={t} nivel={0} />
            </Pop>
            <Pop em={s("mesa", 3.3)}>
              <PilulaCreme tamanho={68}>e a água fica esquecida</PilulaCreme>
            </Pop>
          </div>
        </Cena>
      </Em>

      <Em de={C.zero[0]} ate={C.zero[1]}>
        <Cena de={C.zero[0]} ate={C.zero[1]}>
          <Pop em={s("zero", 0.2)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <Lata tam={200} />
            <Etiqueta em={s("zero", 0.5)}>ZERO</Etiqueta>
          </Pop>
          <Pop em={s("zero", 0.8)} style={{ marginTop: 30 }}>
            <Cartao titulo="REFRIGERANTES ZERO">
              <Check em={s("zero", 1.2)}>sem açúcar</Check>
              <Check em={s("zero", 2.0)}>podem ter o seu lugar</Check>
            </Cartao>
          </Pop>
          <Pop em={s("zero", 3.0)} style={{ marginTop: 30 }}>
            <Titulo tamanho={70}>mas a água continua a ser</Titulo>
          </Pop>
          <Pop em={s("zero", 3.5)} style={{ marginTop: 14 }}>
            <PilulaCreme tamanho={84}>a melhor base</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.bonita[0]} ate={C.bonita[1]}>
        <Cena de={C.bonita[0]} ate={C.bonita[1]}>
          <Titulo tamanho={74}>O mesmo ar de festa:</Titulo>
          <Pop em={s("bonita", 0.3)} style={{ marginTop: 10 }}>
            <Titulo tamanho={60}>as bolhinhas no copo</Titulo>
          </Pop>
          <div style={{ position: "relative", width: 760, height: 420, marginTop: 20, display: "flex", justifyContent: "center" }}>
            <Pop em={s("bonita", 0.5)} style={{ filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.3))" }}>
              <CopoAgua tam={340} t={t} nivel={encher} fruta={fruta} />
            </Pop>
            {ESTRELINHAS.map(([x, y, tam, d], i) => (
              <EstrelinhaPop key={i} x={x} y={y} tam={tam} em={s("bonita", 4.4) + d} fase={i} />
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 10, flexWrap: "wrap", justifyContent: "center", width: 780 }}>
            <Etiqueta em={s("bonita", 1.8)}>LARANJA</Etiqueta>
            <Etiqueta em={s("bonita", 2.4)}>LIMÃO</Etiqueta>
            <Etiqueta em={s("bonita", 3.0)}>HORTELÃ</Etiqueta>
            <Etiqueta em={s("bonita", 3.6)}>FRUTOS VERMELHOS</Etiqueta>
          </div>
          <Pop em={s("bonita", 4.4)} style={{ marginTop: 20 }}>
            <Titulo tamanho={64}>e fica bonita na mesa de Natal</Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.dica[0]} ate={C.dica[1]}>
        <Cena de={C.dica[0]} ate={C.dica[1]}>
          <Pop em={s("dica", 0.2)} style={{ display: "flex", alignItems: "center", gap: 12, background: CORES.creme, borderRadius: 999, padding: "10px 30px 12px" }}>
            <Estrela tamanho={30} cor={CORES.dourado} />
            <span style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 8, color: NATAL.verde }}>DICA</span>
          </Pop>
          <Pop em={s("dica", 0.5)} style={{ marginTop: 26 }}>
            <Titulo tamanho={70}>entre cada copo de vinho</Titulo>
            <Titulo tamanho={70}>ou de refrigerante</Titulo>
          </Pop>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginTop: 30 }}>
            <Pop em={s("dica", 1.0)} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.25))" }}><CopoVinho tam={220} /></Pop>
            <Pop em={s("dica", 1.4)}><Titulo tamanho={110} cor={NATAL.estrela}>+</Titulo></Pop>
            <Pop em={s("dica", 1.6)} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.25))" }}><CopoAgua tam={200} t={t} nivel={encherDica} /></Pop>
          </div>
          <Pop em={s("dica", 2.6)} style={{ marginTop: 24 }}>
            <PilulaCreme tamanho={80}>1 copo de água</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.proibir[0]} ate={C.proibir[1]}>
        <Cena de={C.proibir[0]} ate={C.proibir[1]}>
          <Titulo tamanho={100}>Não é proibir:</Titulo>
          <Pop em={s("proibir", 0.8)} style={{ marginTop: 30 }}>
            <Titulo tamanho={76}>é ter uma alternativa</Titulo>
          </Pop>
          <Pop em={s("proibir", 1.3)} style={{ marginTop: 18 }}>
            <PilulaCreme tamanho={90}>boa à mão</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.fecho[0]} ate={DURACAO_TOTAL}><Fecho /></Em>

      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={V.janelinha} som="pop" volume={0.45} />
      <Som em={V.num} som="brilho" volume={0.3} />
      <Som em={s("habito", 0.4)} som="pop" volume={0.4} />
      <Som em={s("habito", 1.1)} som="pop" volume={0.35} />
      {[0.7, 1.3, 1.9].map((d) => (
        <Som key={`m${d}`} em={s("mesa", d)} som="pop" volume={0.35} />
      ))}
      <Som em={s("mesa", 2.9)} som="whoosh" volume={0.25} />
      <Som em={s("zero", 0.2)} som="pop" volume={0.4} />
      <Som em={s("zero", 1.2)} som="pop" volume={0.35} />
      <Som em={s("zero", 2.0)} som="pop" volume={0.35} />
      <Som em={s("zero", 3.5)} som="pop" volume={0.35} />
      <Som em={s("bonita", 0.6)} som="whoosh" volume={0.25} />
      {[1.8, 2.4, 3.0, 3.6].map((d) => (
        <Som key={`b${d}`} em={s("bonita", d)} som="pop" volume={0.3} />
      ))}
      <Som em={s("bonita", 4.4)} som="brilho" volume={0.35} />
      <Som em={s("dica", 0.2)} som="pop" volume={0.4} />
      <Som em={s("dica", 2.6)} som="pop" volume={0.35} />
      <Som em={s("proibir", 1.3)} som="pop" volume={0.35} />
      <Som em={C.fecho[0]} som="whoosh" volume={0.3} />
      <Som em={C.fecho[0] + 0.3} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
