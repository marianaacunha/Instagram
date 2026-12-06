// Stories "Advento Sem Extremos · Dia 7" (proteína ao pequeno-almoço).
// Animação só com texto e ilustrações (sem voz nem vídeo dela), aprovada a 6 dez.: cenas curtas
// com tempo para ler, sobre o verde do Advento, com janelinha, grinalda, rótulo e o pop-up do dia (pinheiro).
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { Pinheiro } from "../../advento/Pinheiro";

const DIA = 7;

// Momentos fixos (sem voz): a janelinha e o início de cada cena.
const V = { janelinha: 0.3, num: 1.0, advento: 1.9 };
const C = {
  janela: [0, 3.4],
  habito: [3.4, 7.6],
  corrida: [7.6, 14.0],
  proteina: [14.0, 18.8],
  opcoes: [18.8, 25.8],
  simples: [25.8, 30.0],
  fecho: [30.0, 33.6],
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
const CASTANHO = "#C9965A";
const CASTANHO_ESC = "#9A6B3A";
const AMARELO = "#F2C14E";
const BRANCO = "#FFFDF8";

const Prato: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <circle cx={100} cy={100} r={96} fill={BRANCO} stroke={CORES.dourado} strokeWidth={5} />
    <circle cx={100} cy={100} r={78} fill={NATAL.creme} />
    {/* tosta */}
    <path d="M40 120 Q36 84 62 82 Q90 80 92 112 V150 H44Z" fill={CASTANHO} stroke={CASTANHO_ESC} strokeWidth={4} />
    {/* ovo estrelado */}
    <path d="M112 70 Q140 52 160 74 Q178 96 160 118 Q140 136 118 122 Q96 104 112 70Z" fill={BRANCO} stroke="#E8E0D0" strokeWidth={3} />
    <circle cx={138} cy={96} r={16} fill={AMARELO} />
    {/* morangos */}
    <circle cx={120} cy={148} r={10} fill={NATAL.bordo} />
    <circle cx={140} cy={146} r={9} fill={NATAL.bordo} />
    <path d="M116 138 l4 -6 l4 6 M136 137 l4 -6 l4 6" stroke={NATAL.verde} strokeWidth={3} fill="none" />
  </svg>
);

const PaoDoce: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <path d="M40 170 V90 Q20 80 30 56 Q44 26 100 26 Q156 26 170 56 Q180 80 160 90 V170Z" fill={CASTANHO} stroke={CASTANHO_ESC} strokeWidth={6} />
    <path d="M56 158 V96 Q42 88 50 70 Q62 46 100 46 Q138 46 150 70 Q158 88 144 96 V158Z" fill="#F3D9A8" />
    <path d="M68 100 Q80 76 110 82 Q140 86 132 112 Q128 134 104 132 Q76 136 68 116Z" fill={NATAL.bordo} />
    <circle cx={92} cy={96} r={6} fill="#B33A52" />
  </svg>
);

const Bolachas: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <circle cx={80} cy={110} r={56} fill={CASTANHO} stroke={CASTANHO_ESC} strokeWidth={5} />
    <circle cx={128} cy={88} r={52} fill="#D9A866" stroke={CASTANHO_ESC} strokeWidth={5} />
    {[[110, 70], [142, 78], [126, 104], [150, 108], [116, 92]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={6} fill="#5A3A2A" />
    ))}
    {[[60, 108], [86, 136], [56, 136]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={6} fill="#5A3A2A" />
    ))}
  </svg>
);

const Cafe: React.FC<{ tam: number; t: number }> = ({ tam, t }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    {[0, 1].map((i) => {
      const f = (t * 0.8 + i * 0.5) % 1;
      return <path key={i} d={`M${84 + i * 30} 64 q-10 -14 0 -26 q10 -12 0 -26`} fill="none" stroke={NATAL.creme} strokeWidth={7} strokeLinecap="round" opacity={Math.sin(Math.PI * f)} transform={`translate(0 ${-f * 14})`} />;
    })}
    <ellipse cx={100} cy={168} rx={78} ry={14} fill={BRANCO} stroke="#E8E0D0" strokeWidth={3} />
    <path d="M44 76 H156 V130 Q156 164 120 164 H80 Q44 164 44 130Z" fill={BRANCO} stroke="#E8E0D0" strokeWidth={3} />
    <path d="M156 92 Q186 92 184 116 Q182 138 154 136" fill="none" stroke={BRANCO} strokeWidth={12} />
    <ellipse cx={100} cy={80} rx={52} ry={9} fill="#6B4430" />
    <rect x={44} y={104} width={112} height={12} fill={NATAL.bordo} />
  </svg>
);

const RelogioFome: React.FC<{ tam: number; t: number; de: number }> = ({ tam, t, de }) => {
  const h = interpolate(t, [de, de + 1.0], [-60, 15], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg width={tam} height={tam} viewBox="0 0 200 200">
      <circle cx={100} cy={100} r={90} fill={NATAL.creme} stroke={CORES.dourado} strokeWidth={8} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180;
        return <circle key={i} cx={100 + 72 * Math.sin(a)} cy={100 - 72 * Math.cos(a)} r={i % 3 === 0 ? 6 : 3.5} fill={NATAL.verde} />;
      })}
      <line x1={100} y1={100} x2={100} y2={46} stroke={CORES.quasePreto} strokeWidth={8} strokeLinecap="round" transform={`rotate(${h * 2.5} 100 100)`} />
      <line x1={100} y1={100} x2={100} y2={62} stroke={NATAL.bordo} strokeWidth={10} strokeLinecap="round" transform={`rotate(${h} 100 100)`} />
      <circle cx={100} cy={100} r={9} fill={CORES.quasePreto} />
    </svg>
  );
};

// Barriga a roncar: círculo com ondas a sair.
const Ronco: React.FC<{ tam: number; t: number }> = ({ tam, t }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <ellipse cx={100} cy={110} rx={62} ry={70} fill={NATAL.creme} />
    <path d="M70 120 Q100 140 130 120" stroke={NATAL.bordo} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={100} cy={96} r={6} fill={CASTANHO_ESC} />
    {[0, 1, 2].map((i) => {
      const s = 1 + 0.15 * Math.sin(t * 9 + i);
      return <path key={i} d={`M${160 + i * 12} ${80 + i * 22} q12 8 0 16`} stroke={NATAL.estrela} strokeWidth={6} fill="none" strokeLinecap="round" transform={`scale(${s})`} style={{ transformOrigin: "160px 100px" }} />;
    })}
    {[0, 1, 2].map((i) => {
      const s = 1 + 0.15 * Math.sin(t * 9 + i + 1);
      return <path key={`e${i}`} d={`M${40 - i * 12} ${80 + i * 22} q-12 8 0 16`} stroke={NATAL.estrela} strokeWidth={6} fill="none" strokeLinecap="round" transform={`scale(${s})`} style={{ transformOrigin: "40px 100px" }} />;
    })}
  </svg>
);

const Bateria: React.FC<{ largura: number; nivel: number }> = ({ largura, nivel }) => (
  <svg width={largura} height={largura * 0.5} viewBox="0 0 200 100">
    <rect x={6} y={10} width={170} height={80} rx={16} fill="none" stroke={NATAL.creme} strokeWidth={8} />
    <rect x={180} y={34} width={14} height={32} rx={5} fill={NATAL.creme} />
    <rect x={18} y={22} width={146 * nivel} height={56} rx={9} fill={nivel > 0.6 ? "#8FAE6E" : NATAL.estrela} />
    <path d="M100 26 L84 54 H100 L92 76 L118 44 H102 L110 26Z" fill={CORES.creme} opacity={nivel > 0.95 ? 1 : 0} />
  </svg>
);

const Ovos: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <rect x={150} y={96} width={52} height={14} rx={7} fill="#2B2A26" transform="rotate(-12 150 100)" />
    <ellipse cx={92} cy={112} rx={84} ry={62} fill="#2B2A26" />
    <ellipse cx={92} cy={106} rx={70} ry={48} fill="#3A3935" />
    {[[62, 94, 20], [96, 86, 22], [124, 104, 19], [80, 120, 21], [112, 128, 16], [56, 116, 14]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#F7D878" : AMARELO} />
    ))}
    <circle cx={100} cy={106} r={3} fill={NATAL.verde} />
    <circle cx={72} cy={104} r={3} fill={NATAL.verde} />
  </svg>
);

const Iogurte: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <rect x={118} y={14} width={14} height={90} rx={7} fill={CORES.dourado} transform="rotate(18 125 60)" />
    <path d="M44 66 H156 L144 176 Q142 186 132 186 H68 Q58 186 56 176Z" fill={BRANCO} stroke="#E8E0D0" strokeWidth={4} />
    <ellipse cx={100} cy={66} rx={56} ry={12} fill="#F4F1E8" stroke="#E8E0D0" strokeWidth={4} />
    <rect x={56} y={104} width={88} height={44} rx={8} fill={NATAL.verde} />
    <text x={100} y={134} textAnchor="middle" fontFamily={FONTE_LEGENDA} fontWeight={700} fontSize={15} letterSpacing={1} fill={CORES.creme}>NATURAL</text>
  </svg>
);

const QueijoPao: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <path d="M20 150 Q10 100 50 76 Q100 50 150 76 Q190 100 180 150 Q176 172 150 172 H50 Q24 172 20 150Z" fill={CASTANHO} stroke={CASTANHO_ESC} strokeWidth={5} />
    <path d="M34 146 Q28 108 60 90 Q100 70 140 90 Q172 108 166 146Z" fill="#F3D9A8" />
    <rect x={56} y={92} width={88} height={56} rx={10} fill={BRANCO} stroke="#E8E0D0" strokeWidth={3} />
    <circle cx={128} cy={108} r={4} fill="#E8E0D0" />
    <circle cx={76} cy={130} r={3} fill="#E8E0D0" />
    <circle cx={84} cy={108} r={3.5} fill={NATAL.verde} /><circle cx={104} cy={118} r={3} fill={NATAL.verde} /><circle cx={118} cy={132} r={3.5} fill={NATAL.verde} />
  </svg>
);

const Papas: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <path d="M16 96 H184 Q182 170 100 176 Q18 170 16 96Z" fill={NATAL.bordo} />
    <ellipse cx={100} cy={96} rx={84} ry={20} fill="#EAD8B6" />
    {[[70, 92], [96, 88], [122, 94], [84, 100], [110, 102], [136, 98]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={7} ry={4} fill="#D2B98C" />
    ))}
    <circle cx={88} cy={90} r={8} fill="#3F5BA0" />
    <circle cx={104} cy={94} r={8} fill="#3F5BA0" />
    <path d="M120 90 Q130 80 140 90" stroke={CASTANHO} strokeWidth={6} fill="none" />
    <rect x={30} y={120} width={140} height={8} fill={CORES.dourado} opacity={0.8} />
  </svg>
);

// Cartão de ilustração com legenda por baixo.
const Ilustracao: React.FC<{ em: number; texto: string; children: React.ReactNode; largura?: number }> = ({ em, texto, children, largura = 260 }) => (
  <Pop em={em} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, width: largura }}>
    <div style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.25))" }}>{children}</div>
    <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: CORES.creme, textAlign: "center", lineHeight: 1.05 }}>{texto}</div>
  </Pop>
);

const CartaoIlus: React.FC<{ em: number; texto: string; children: React.ReactNode }> = ({ em, texto, children }) => (
  <Pop em={em} style={{ width: 360, background: CORES.creme, borderRadius: 32, padding: "22px 16px 20px", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
    {children}
    <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 44, color: NATAL.verde, textAlign: "center", lineHeight: 1.05 }}>{texto}</div>
  </Pop>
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
      <div style={{ transform: `scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <Estrela tamanho={70} />
        <Pequeno>Dia {DIA} · Advento Sem Extremos</Pequeno>
        <Titulo tamanho={130}>Qual é o teu</Titulo>
        <Titulo tamanho={130}>pequeno-almoço?</Titulo>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia7: React.FC = () => {
  const t = useT();
  const volMusica = interpolate(t, [0, 0.8, DURACAO_TOTAL - 0.8, DURACAO_TOTAL], [0, 0.14, 0.14, 0], clamp);
  const s = (k: keyof typeof C, d = 0) => C[k][0] + d;
  const nivel = interpolate(t, [s("proteina", 2.0), s("proteina", 3.2)], [0.15, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde }}>
      <Pontinhos />
      <Em de={0} ate={C.fecho[0]}><GrinaldaTopo /></Em>
      <Em de={C.habito[0] - 0.1} ate={C.fecho[0]}><Rotulo /></Em>

      <Em de={C.janela[0]} ate={C.janela[1]}><Janela /></Em>

      <Em de={C.habito[0]} ate={C.habito[1]}>
        <Cena de={C.habito[0]} ate={C.habito[1]}>
          <Pequeno>O hábito de hoje</Pequeno>
          <Pop em={s("habito", 0.4)} style={{ marginTop: 30, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.3))" }}>
            <Prato tam={330} />
          </Pop>
          <Pop em={s("habito", 1.1)} style={{ marginTop: 30 }}>
            <PilulaCreme tamanho={96}>proteína</PilulaCreme>
          </Pop>
          <Pop em={s("habito", 1.5)} style={{ marginTop: 18 }}>
            <Titulo tamanho={80}>ao pequeno-almoço</Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.corrida[0]} ate={C.corrida[1]}>
        <Cena de={C.corrida[0]} ate={C.corrida[1]}>
          <Titulo tamanho={66}>Muitas vezes, o pequeno-almoço é…</Titulo>
          <div style={{ display: "flex", gap: 0, marginTop: 30, justifyContent: "center" }}>
            <Ilustracao em={s("corrida", 0.6)} texto="pão com doce" largura={270}><PaoDoce tam={190} /></Ilustracao>
            <Ilustracao em={s("corrida", 1.2)} texto="bolachas" largura={270}><Bolachas tam={190} /></Ilustracao>
            <Ilustracao em={s("corrida", 1.8)} texto="café a correr" largura={270}><Cafe tam={190} t={t} /></Ilustracao>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 50 }}>
            <Pop em={s("corrida", 3.0)}><RelogioFome tam={170} t={t} de={s("corrida", 3.0)} /></Pop>
            <Pop em={s("corrida", 3.6)}><Ronco tam={170} t={t} /></Pop>
          </div>
          <Pop em={s("corrida", 3.6)} style={{ marginTop: 20 }}>
            <PilulaCreme tamanho={66}>a meio da manhã… já com fome</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.proteina[0]} ate={C.proteina[1]}>
        <Cena de={C.proteina[0]} ate={C.proteina[1]}>
          <Titulo tamanho={100}>A proteína dá</Titulo>
          <Pop em={s("proteina", 0.5)} style={{ marginTop: 40 }}>
            <Cartao titulo="AO PEQUENO-ALMOÇO">
              <Check em={s("proteina", 0.9)}>mais saciedade</Check>
              <Check em={s("proteina", 1.8)}>mais energia até ao almoço</Check>
            </Cartao>
          </Pop>
          <Pop em={s("proteina", 1.9)} style={{ marginTop: 50 }}>
            <Bateria largura={300} nivel={nivel} />
          </Pop>
        </Cena>
      </Em>

      <Em de={C.opcoes[0]} ate={C.opcoes[1]}>
        <Cena de={C.opcoes[0]} ate={C.opcoes[1]}>
          <Titulo tamanho={100}>Pode ser:</Titulo>
          <div style={{ display: "grid", gridTemplateColumns: "360px 360px", gap: 26, marginTop: 30 }}>
            <CartaoIlus em={s("opcoes", 0.6)} texto="ovos mexidos"><Ovos tam={190} /></CartaoIlus>
            <CartaoIlus em={s("opcoes", 1.6)} texto="iogurte natural ou grego"><Iogurte tam={190} /></CartaoIlus>
            <CartaoIlus em={s("opcoes", 2.6)} texto="queijo fresco no pão"><QueijoPao tam={190} /></CartaoIlus>
            <CartaoIlus em={s("opcoes", 3.6)} texto="papas de aveia com leite"><Papas tam={190} /></CartaoIlus>
          </div>
        </Cena>
      </Em>

      <Em de={C.simples[0]} ate={C.simples[1]}>
        <Cena de={C.simples[0]} ate={C.simples[1]}>
          <Pop em={s("simples", 0.2)} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.3))" }}>
            <Pinheiro largura={240} />
          </Pop>
          <Pop em={s("simples", 0.5)} style={{ marginTop: 30 }}>
            <Titulo tamanho={84}>Não tem de ser complicado:</Titulo>
          </Pop>
          <Pop em={s("simples", 1.3)} style={{ marginTop: 30 }}>
            <Titulo tamanho={76}>o que já comes</Titulo>
          </Pop>
          <Pop em={s("simples", 1.8)} style={{ marginTop: 16 }}>
            <PilulaCreme tamanho={84}>+ 1 fonte de proteína</PilulaCreme>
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
      {[0.6, 1.2, 1.8].map((d) => (
        <Som key={`c${d}`} em={s("corrida", d)} som="pop" volume={0.35} />
      ))}
      <Som em={s("corrida", 3.0)} som="tique" volume={0.35} />
      <Som em={s("corrida", 3.6)} som="whoosh" volume={0.25} />
      <Som em={s("proteina", 0.9)} som="pop" volume={0.35} />
      <Som em={s("proteina", 1.8)} som="pop" volume={0.35} />
      <Som em={s("proteina", 3.2)} som="brilho" volume={0.3} />
      {[0.6, 1.6, 2.6, 3.6].map((d) => (
        <Som key={`o${d}`} em={s("opcoes", d)} som="pop" volume={0.35} />
      ))}
      <Som em={s("simples", 0.2)} som="brilho" volume={0.35} />
      <Som em={s("simples", 1.8)} som="pop" volume={0.35} />
      <Som em={C.fecho[0]} som="whoosh" volume={0.3} />
      <Som em={C.fecho[0] + 0.3} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
