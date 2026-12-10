// Stories "Advento Sem Extremos · Dia 10" (comer duas peças de fruta).
// Animação só com texto e ilustrações (sem voz nem vídeo dela), aprovada a 10 dez.
// Pop-up de Natal do dia: pinheiro.
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../../componentes/stickers";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";
import { Pinheiro } from "../../advento/Pinheiro";

const DIA = 10;

// Momentos fixos (sem voz): a janelinha e o início de cada cena.
const V = { janelinha: 0.3, num: 1.0, advento: 1.9 };
const C = {
  janela: [0, 3.4],
  habito: [3.4, 7.8],
  doce: [7.8, 13.6],
  epoca: [13.6, 20.0],
  inteira: [20.0, 25.0],
  dica: [25.0, 29.8],
  feito: [29.8, 33.8],
  fecho: [33.8, 37.4],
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

// ---------- Ilustrações de fruta (SVG, nas cores do Advento) ----------
const FOLHA = "#6FA35A";
const FOLHA_ESC = "#4E7A3E";
const PE = "#7A5230";

const Maca: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <path d="M50 28 Q30 16 18 34 Q6 56 22 78 Q34 96 50 86 Q66 96 78 78 Q94 56 82 34 Q70 16 50 28Z" fill={NATAL.bordo} />
    <path d="M28 40 Q30 32 38 30" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M50 30 Q50 18 56 10" stroke={PE} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M54 18 Q66 6 78 14 Q66 26 54 18Z" fill={FOLHA} />
  </svg>
);

const Citrino: React.FC<{ tam: number; cor?: string; folha?: boolean }> = ({ tam, cor = "#E8923A", folha = true }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <circle cx={50} cy={56} r={38} fill={cor} />
    {[[36, 44], [60, 40], [48, 66], [66, 62], [32, 66]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={1.8} fill="#000" opacity={0.12} />
    ))}
    <path d="M30 42 Q34 32 44 30" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
    {folha ? <path d="M50 20 Q60 6 76 12 Q64 26 50 20Z" fill={FOLHA} stroke={FOLHA_ESC} strokeWidth={1.5} /> : null}
    <circle cx={50} cy={19} r={3} fill={FOLHA_ESC} />
  </svg>
);

const Pera: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <path d="M50 18 Q38 18 38 36 Q38 46 28 58 Q18 74 30 88 Q40 96 50 94 Q60 96 70 88 Q82 74 72 58 Q62 46 62 36 Q62 18 50 18Z" fill="#B9C64E" />
    <path d="M34 66 Q34 58 40 54" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M50 20 Q50 10 54 4" stroke={PE} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M53 12 Q62 2 72 8 Q62 18 53 12Z" fill={FOLHA} />
  </svg>
);

const Kiwi: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <ellipse cx={50} cy={52} rx={40} ry={36} fill="#8A6A45" />
    <ellipse cx={50} cy={52} rx={34} ry={30} fill="#8FBF4A" />
    <ellipse cx={50} cy={52} rx={12} ry={10} fill="#E8F0C8" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return <ellipse key={i} cx={50 + 18 * Math.cos(a)} cy={52 + 16 * Math.sin(a)} rx={2} ry={3.5} fill="#2B2A26" transform={`rotate(${(i * 30) + 90} ${50 + 18 * Math.cos(a)} ${52 + 16 * Math.sin(a)})`} />;
    })}
  </svg>
);

const Diospiro: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <path d="M50 26 Q86 26 88 58 Q88 90 50 90 Q12 90 12 58 Q14 26 50 26Z" fill="#E86A2A" />
    <path d="M26 46 Q30 36 40 34" stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.45} />
    <path d="M50 30 L36 22 L44 30 L30 34 L48 34 L46 44 L54 34 L70 34 L56 30 L64 22Z" fill="#5E7A3A" />
    <rect x={47} y={16} width={6} height={12} rx={2} fill={PE} />
  </svg>
);

const Taca: React.FC<{ largura: number }> = ({ largura }) => (
  <div style={{ position: "relative", width: largura, height: largura * 0.75 }}>
    <div style={{ position: "absolute", left: largura * 0.14, top: 0 }}><Citrino tam={largura * 0.32} /></div>
    <div style={{ position: "absolute", left: largura * 0.4, top: -largura * 0.06 }}><Maca tam={largura * 0.32} /></div>
    <div style={{ position: "absolute", left: largura * 0.6, top: largura * 0.02 }}><Pera tam={largura * 0.3} /></div>
    <svg width={largura} height={largura * 0.45} viewBox="0 0 200 90" style={{ position: "absolute", left: 0, top: largura * 0.28 }}>
      <path d="M8 10 H192 Q186 70 100 78 Q14 70 8 10Z" fill={CORES.creme} stroke={CORES.dourado} strokeWidth={4} />
      <path d="M20 26 H180" stroke={NATAL.bordo} strokeWidth={5} opacity={0.6} />
      <rect x={80} y={76} width={40} height={10} rx={4} fill={CORES.dourado} />
    </svg>
  </div>
);

const CopoSumo: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <path d="M24 14 H76 L70 92 H30Z" fill="#E3F0F2" stroke="#B8D3D9" strokeWidth={3} />
    <path d="M26 30 H74 L70 90 H30Z" fill="#F2A33A" />
    <rect x={56} y={4} width={5} height={50} rx={2} fill={NATAL.bordo} transform="rotate(14 58 30)" />
  </svg>
);

const Mala: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <path d="M62 70 Q62 30 100 30 Q138 30 138 70" fill="none" stroke={NATAL.bordoEscuro} strokeWidth={10} />
    <g transform="translate(92 34) scale(0.8)"><path d="M50 28 Q30 16 18 34 Q6 56 22 78 Q34 96 50 86 Q66 96 78 78 Q94 56 82 34 Q70 16 50 28Z" fill="#8FAE6E" /><path d="M54 18 Q66 6 78 14 Q66 26 54 18Z" fill={FOLHA} /></g>
    <path d="M30 76 H170 L160 182 Q158 190 150 190 H50 Q42 190 40 182Z" fill={NATAL.bordo} />
    <rect x={30} y={76} width={140} height={26} fill={NATAL.bordoEscuro} />
    <rect x={90} y={96} width={20} height={16} rx={3} fill={CORES.dourado} />
  </svg>
);

const Fruta: React.FC<{ em: number; texto: string; children: React.ReactNode; largura?: number }> = ({ em, texto, children, largura = 240 }) => (
  <Pop em={em} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, width: largura, textAlign: "center" }}>
    <div style={{ filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.25))" }}>{children}</div>
    <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 46, color: CORES.creme }}>{texto}</div>
  </Pop>
);

const Visto: React.FC<{ em: number; children: React.ReactNode }> = ({ em, children }) => (
  <Pop em={em} style={{ display: "flex", alignItems: "center", gap: 10, background: CORES.creme, borderRadius: 999, padding: "8px 24px 10px 12px", boxShadow: "0 8px 20px rgba(0,0,0,0.22)" }}>
    <div style={{ width: 40, height: 40, borderRadius: 99, background: NATAL.verde, color: CORES.creme, fontFamily: FONTE_LEGENDA, fontWeight: 700, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
    <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 50, color: NATAL.verde }}>{children}</span>
  </Pop>
);

const Numero: React.FC<{ em: number; n: string }> = ({ em, n }) => (
  <Pop em={em} style={{ width: 70, height: 70, borderRadius: 99, background: NATAL.estrela, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 54, color: NATAL.verde }}>{n}</Pop>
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
        <Titulo tamanho={170}>Fizeste?</Titulo>
      </div>
    </AbsoluteFill>
  );
};

export const AdventoDia10: React.FC = () => {
  const t = useT();
  const volMusica = interpolate(t, [0, 0.8, DURACAO_TOTAL - 0.8, DURACAO_TOTAL], [0, 0.14, 0.14, 0], clamp);
  const s = (k: keyof typeof C, d = 0) => C[k][0] + d;
  const pinheiro = usePopEm(s("epoca", 0.2));
  return (
    <AbsoluteFill style={{ backgroundColor: NATAL.verde }}>
      <Pontinhos />
      <Em de={0} ate={C.fecho[0]}><GrinaldaTopo /></Em>
      <Em de={C.habito[0] - 0.1} ate={C.fecho[0]}><Rotulo /></Em>

      <Em de={C.janela[0]} ate={C.janela[1]}><Janela /></Em>

      <Em de={C.habito[0]} ate={C.habito[1]}>
        <Cena de={C.habito[0]} ate={C.habito[1]}>
          <Pequeno>O hábito de hoje</Pequeno>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 40, marginTop: 30 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <Pop em={s("habito", 0.4)} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.3))" }}><Maca tam={230} /></Pop>
              <Numero em={s("habito", 0.6)} n="1" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <Pop em={s("habito", 1.0)} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.3))" }}><Citrino tam={230} /></Pop>
              <Numero em={s("habito", 1.2)} n="2" />
            </div>
          </div>
          <Pop em={s("habito", 1.7)} style={{ marginTop: 36 }}>
            <PilulaCreme tamanho={92}>2 peças de fruta</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.doce[0]} ate={C.doce[1]}>
        <Cena de={C.doce[0]} ate={C.doce[1]}>
          <Titulo tamanho={74}>A fruta é o doce</Titulo>
          <Titulo tamanho={74}>mais simples que existe</Titulo>
          <Pop em={s("doce", 0.6)} style={{ marginTop: 40, filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.3))" }}>
            <Taca largura={380} />
          </Pop>
          <div style={{ display: "flex", gap: 14, marginTop: 30, flexWrap: "wrap", justifyContent: "center", width: 760 }}>
            <Visto em={s("doce", 1.4)}>fibra</Visto>
            <Visto em={s("doce", 2.0)}>vitaminas</Visto>
            <Visto em={s("doce", 2.6)}>água</Visto>
            <Visto em={s("doce", 3.2)}>mata a vontade de doce</Visto>
          </div>
        </Cena>
      </Em>

      <Em de={C.epoca[0]} ate={C.epoca[1]}>
        <Cena de={C.epoca[0]} ate={C.epoca[1]}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ transform: `scale(${pinheiro}) rotate(${Math.sin((t - s("epoca", 0.2)) * 2.2) * 3 * pinheiro}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
              <Pinheiro largura={190} />
            </div>
            <div>
              <Titulo tamanho={74}>É a época</Titulo>
              <Titulo tamanho={74}>de…</Titulo>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "240px 240px 240px", rowGap: 20, marginTop: 30 }}>
            <Fruta em={s("epoca", 0.8)} texto="laranjas"><Citrino tam={170} /></Fruta>
            <Fruta em={s("epoca", 1.4)} texto="tangerinas"><Citrino tam={150} cor="#F07A28" /></Fruta>
            <Fruta em={s("epoca", 2.0)} texto="maçãs"><Maca tam={170} /></Fruta>
            <Fruta em={s("epoca", 2.6)} texto="peras"><Pera tam={170} /></Fruta>
            <Fruta em={s("epoca", 3.2)} texto="kiwis"><Kiwi tam={170} /></Fruta>
            <Fruta em={s("epoca", 3.8)} texto="dióspiros"><Diospiro tam={170} /></Fruta>
          </div>
        </Cena>
      </Em>

      <Em de={C.inteira[0]} ate={C.inteira[1]}>
        <Cena de={C.inteira[0]} ate={C.inteira[1]}>
          <Titulo tamanho={90}>Prefere a fruta inteira</Titulo>
          <div style={{ display: "flex", alignItems: "center", gap: 40, marginTop: 34 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <Pop em={s("inteira", 0.5)} style={{ filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.3))" }}><Citrino tam={230} /></Pop>
              <Numero em={s("inteira", 1.6)} n="✓" />
            </div>
            <Pop em={s("inteira", 0.9)}><Titulo tamanho={110} cor={NATAL.estrela}>&gt;</Titulo></Pop>
            <Pop em={s("inteira", 1.1)} style={{ opacity: 0.75, filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.3))" }}><CopoSumo tam={200} /></Pop>
          </div>
          <Pop em={s("inteira", 2.0)} style={{ marginTop: 36 }}>
            <Cartao titulo="FICAS COM">
              <Check em={s("inteira", 2.3)}>a fibra</Check>
              <Check em={s("inteira", 3.0)}>mais saciedade</Check>
            </Cartao>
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
            <PilulaCreme tamanho={84}>deixa a fruta à vista</PilulaCreme>
          </Pop>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 40, marginTop: 40 }}>
            <Fruta em={s("dica", 1.3)} texto="numa taça na mesa" largura={320}><Taca largura={250} /></Fruta>
            <Fruta em={s("dica", 2.3)} texto="na mala, para o trabalho" largura={320}><Mala tam={220} /></Fruta>
          </div>
        </Cena>
      </Em>

      <Em de={C.feito[0]} ate={C.feito[1]}>
        <Cena de={C.feito[0]} ate={C.feito[1]}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
            <Fruta em={s("feito", 0.3)} texto="1 ao lanche"><Maca tam={190} /></Fruta>
            <Pop em={s("feito", 0.8)}><Titulo tamanho={110} cor={NATAL.estrela}>+</Titulo></Pop>
            <Fruta em={s("feito", 1.1)} texto="1 de sobremesa"><Citrino tam={190} cor="#F07A28" /></Fruta>
          </div>
          <Pop em={s("feito", 2.0)} style={{ marginTop: 40 }}>
            <PilulaCreme tamanho={100}>e está feito ✓</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.fecho[0]} ate={DURACAO_TOTAL}><Fecho /></Em>

      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={V.janelinha} som="pop" volume={0.45} />
      <Som em={V.num} som="brilho" volume={0.3} />
      {[0.4, 1.0, 1.7].map((d) => (
        <Som key={`h${d}`} em={s("habito", d)} som="pop" volume={0.35} />
      ))}
      <Som em={s("doce", 0.6)} som="pop" volume={0.4} />
      {[1.4, 2.0, 2.6, 3.2].map((d) => (
        <Som key={`d${d}`} em={s("doce", d)} som="pop" volume={0.3} />
      ))}
      <Som em={s("epoca", 0.2)} som="brilho" volume={0.35} />
      {[0.8, 1.4, 2.0, 2.6, 3.2, 3.8].map((d) => (
        <Som key={`e${d}`} em={s("epoca", d)} som="pop" volume={0.3} />
      ))}
      <Som em={s("inteira", 1.6)} som="pop" volume={0.4} />
      <Som em={s("inteira", 2.3)} som="pop" volume={0.35} />
      <Som em={s("inteira", 3.0)} som="pop" volume={0.35} />
      <Som em={s("dica", 0.2)} som="pop" volume={0.4} />
      <Som em={s("dica", 1.3)} som="pop" volume={0.35} />
      <Som em={s("dica", 2.3)} som="pop" volume={0.35} />
      <Som em={s("feito", 0.3)} som="pop" volume={0.35} />
      <Som em={s("feito", 1.1)} som="pop" volume={0.35} />
      <Som em={s("feito", 2.0)} som="brilho" volume={0.35} />
      <Som em={C.fecho[0]} som="whoosh" volume={0.3} />
      <Som em={C.fecho[0] + 0.3} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
