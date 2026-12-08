// Stories "Advento Sem Extremos · Dia 8" (uma refeição sentado, sem ecrãs e devagar).
// Animação só com texto e ilustrações (sem voz nem vídeo dela), aprovada a 8 dez.: cenas curtas
// com tempo para ler, sobre o verde do Advento, com janelinha, grinalda, rótulo e o pop-up do dia (laço).
import { Audio } from "@remotion/media";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../../identidade";
import { Estrela, Grinalda, Laco, NATAL, Porta } from "../../componentes/stickers";
import { Em, saida, Som, usePopEm, useT } from "../../componentes/tempo";
import { SAFE_STORY } from "../../advento/AdventoDia";

const DIA = 8;

// Momentos fixos (sem voz): a janelinha e o início de cada cena.
const V = { janelinha: 0.3, num: 1.0, advento: 1.9 };
const C = {
  janela: [0, 3.4],
  habito: [3.4, 8.6],
  ecra: [8.6, 14.8],
  tempo: [14.8, 19.4],
  experimenta: [19.4, 26.4],
  melhor: [26.4, 30.6],
  fecho: [30.6, 34.2],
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
const BRANCO = "#FFFDF8";
const CINZA = "#2B2A26";

// Mesa posta: toalha, prato, garfo, faca e copo.
const Mesa: React.FC<{ largura: number }> = ({ largura }) => (
  <svg width={largura} height={largura * 0.62} viewBox="0 0 400 250">
    <path d="M10 70 H390 L370 240 H30Z" fill={CORES.creme} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} x={40 + i * 56} y={70} width={26} height={170} fill={NATAL.bordo} opacity={0.12} />
    ))}
    <ellipse cx={200} cy={150} rx={92} ry={62} fill={BRANCO} stroke={CORES.dourado} strokeWidth={5} />
    <ellipse cx={200} cy={150} rx={70} ry={46} fill={NATAL.creme} />
    <circle cx={180} cy={140} r={16} fill="#8FAE6E" />
    <circle cx={206} cy={162} r={14} fill="#E39A4F" />
    <circle cx={224} cy={136} r={15} fill="#C9965A" />
    {/* garfo */}
    <rect x={84} y={100} width={9} height={110} rx={4} fill={CORES.dourado} />
    <path d="M76 100 V72 M84 100 V72 M92 100 V72 M100 100 V72" stroke={CORES.dourado} strokeWidth={5} />
    <rect x={74} y={96} width={30} height={10} rx={4} fill={CORES.dourado} />
    {/* faca */}
    <rect x={306} y={110} width={10} height={100} rx={4} fill={CORES.dourado} />
    <path d="M306 112 V58 Q326 70 316 112Z" fill="#D9D4C7" />
    {/* copo */}
    <path d="M330 20 H370 L364 84 H336Z" fill="#DCEAF0" stroke="#B8CDD6" strokeWidth={3} opacity={0.95} />
    <rect x={338} y={50} width={24} height={30} fill="#A9CBDB" opacity={0.7} />
  </svg>
);

const TV: React.FC<{ tam: number; t: number }> = ({ tam, t }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <rect x={14} y={30} width={172} height={116} rx={12} fill={CINZA} />
    <rect x={26} y={42} width={148} height={92} rx={6} fill={`hsl(${(t * 120) % 360}, 45%, 62%)`} />
    <path d="M70 74 L70 104 L98 89Z" fill={BRANCO} opacity={0.9} />
    <rect x={110} y={70} width={48} height={8} rx={4} fill={BRANCO} opacity={0.7} />
    <rect x={110} y={86} width={34} height={8} rx={4} fill={BRANCO} opacity={0.5} />
    <path d="M80 146 L70 170 H130 L120 146Z" fill={CINZA} />
  </svg>
);

const Telemovel: React.FC<{ tam: number; t: number }> = ({ tam, t }) => (
  <svg width={tam} height={tam} viewBox="0 0 200 200">
    <rect x={56} y={14} width={88} height={172} rx={18} fill={CINZA} />
    <rect x={64} y={26} width={72} height={146} rx={10} fill={NATAL.creme} />
    {[0, 1, 2, 3].map((i) => {
      const y = 36 + ((i * 36 - t * 60) % 144 + 144) % 144;
      return <rect key={i} x={72} y={y} width={56} height={24} rx={6} fill={i % 2 ? NATAL.estrela : "#8FAE6E"} opacity={0.9} />;
    })}
    <rect x={64} y={14} width={72} height={12} fill={CINZA} />
    <rect x={64} y={172} width={72} height={14} fill={CINZA} />
  </svg>
);

// Prato que se esvazia depressa.
const PratoVazio: React.FC<{ tam: number; t: number; de: number }> = ({ tam, t, de }) => {
  const k = interpolate(t, [de, de + 1.6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <svg width={tam} height={tam} viewBox="0 0 200 200">
      <circle cx={100} cy={100} r={88} fill={BRANCO} stroke={CORES.dourado} strokeWidth={5} />
      <circle cx={100} cy={100} r={68} fill={NATAL.creme} />
      {[[78, 84, 20, "#8FAE6E"], [118, 82, 18, "#E39A4F"], [96, 118, 22, "#C9965A"], [126, 116, 15, "#8FAE6E"]].map(([x, y, r, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={(r as number) * Math.max(0, Math.min(1, k * 4 - i))} fill={c as string} />
      ))}
    </svg>
  );
};

const Ampulheta: React.FC<{ tam: number; t: number; de: number }> = ({ tam, t, de }) => {
  const k = interpolate(t, [de, de + 3.6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cima = 62 * (1 - k);
  const baixo = 62 * k;
  return (
    <svg width={tam} height={tam * 1.25} viewBox="0 0 200 250">
      <rect x={30} y={10} width={140} height={18} rx={8} fill={CORES.dourado} />
      <rect x={30} y={222} width={140} height={18} rx={8} fill={CORES.dourado} />
      <path d="M46 28 H154 Q154 96 108 125 Q154 154 154 222 H46 Q46 154 92 125 Q46 96 46 28Z" fill="#E9F1EE" opacity={0.9} stroke={CORES.creme} strokeWidth={4} />
      <clipPath id="topo8"><path d="M46 28 H154 Q154 96 108 125 H92 Q46 96 46 28Z" /></clipPath>
      <clipPath id="base8"><path d="M92 125 H108 Q154 154 154 222 H46 Q46 154 92 125Z" /></clipPath>
      <rect x={40} y={125 - cima} width={120} height={cima} fill={NATAL.estrela} clipPath="url(#topo8)" />
      <rect x={40} y={222 - baixo} width={120} height={baixo} fill={NATAL.estrela} clipPath="url(#base8)" />
      {k < 1 ? <rect x={98} y={122} width={4} height={100 - baixo} fill={NATAL.estrela} /> : null}
    </svg>
  );
};

const Coracao: React.FC<{ tam: number }> = ({ tam }) => (
  <svg width={tam} height={tam} viewBox="0 0 100 100">
    <path d="M50 88 C10 60 4 34 22 20 C36 10 48 18 50 30 C52 18 64 10 78 20 C96 34 90 60 50 88Z" fill={NATAL.bordo} />
    <path d="M30 32 Q34 24 42 26" stroke={NATAL.creme} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
  </svg>
);

// Pílula pequena com visto.
const Visto: React.FC<{ em: number; children: React.ReactNode }> = ({ em, children }) => (
  <Pop em={em} style={{ display: "flex", alignItems: "center", gap: 10, background: CORES.creme, borderRadius: 999, padding: "8px 24px 10px 12px", boxShadow: "0 8px 20px rgba(0,0,0,0.22)" }}>
    <div style={{ width: 40, height: 40, borderRadius: 99, background: NATAL.verde, color: CORES.creme, fontFamily: FONTE_LEGENDA, fontWeight: 700, fontSize: 26, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div>
    <span style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 600, fontSize: 52, color: NATAL.verde }}>{children}</span>
  </Pop>
);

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

export const AdventoDia8: React.FC = () => {
  const t = useT();
  const volMusica = interpolate(t, [0, 0.8, DURACAO_TOTAL - 0.8, DURACAO_TOTAL], [0, 0.14, 0.14, 0], clamp);
  const s = (k: keyof typeof C, d = 0) => C[k][0] + d;
  const laco = usePopEm(s("melhor", 0.2));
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
            <Mesa largura={560} />
          </Pop>
          <Pop em={s("habito", 1.0)} style={{ marginTop: 26 }}>
            <Titulo tamanho={80}>Pelo menos 1 refeição</Titulo>
          </Pop>
          <div style={{ display: "flex", gap: 16, marginTop: 26, flexWrap: "wrap", justifyContent: "center", width: 760 }}>
            <Visto em={s("habito", 1.7)}>sentado</Visto>
            <Visto em={s("habito", 2.3)}>sem ecrãs</Visto>
            <Visto em={s("habito", 2.9)}>devagar</Visto>
          </div>
        </Cena>
      </Em>

      <Em de={C.ecra[0]} ate={C.ecra[1]}>
        <Cena de={C.ecra[0]} ate={C.ecra[1]}>
          <Titulo tamanho={78}>A comer a olhar para o ecrã…</Titulo>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 30 }}>
            <Pop em={s("ecra", 0.5)}><Telemovel tam={200} t={t} /></Pop>
            <Pop em={s("ecra", 0.9)}><TV tam={220} t={t} /></Pop>
            <Pop em={s("ecra", 1.3)}><PratoVazio tam={220} t={t} de={s("ecra", 1.6)} /></Pop>
          </div>
          <Pop em={s("ecra", 2.2)} style={{ marginTop: 30 }}>
            <PilulaCreme tamanho={76}>comemos mais depressa</PilulaCreme>
          </Pop>
          <Pop em={s("ecra", 3.4)} style={{ marginTop: 24 }}>
            <Titulo tamanho={66}>
              e quase não damos
              <br />
              pelo que comemos
            </Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.tempo[0]} ate={C.tempo[1]}>
        <Cena de={C.tempo[0]} ate={C.tempo[1]}>
          <Pop em={s("tempo", 0.2)} style={{ filter: "drop-shadow(0 12px 22px rgba(0,0,0,0.3))" }}>
            <Ampulheta tam={220} t={t} de={s("tempo", 0.4)} />
          </Pop>
          <Pop em={s("tempo", 0.6)} style={{ marginTop: 34 }}>
            <Titulo tamanho={84}>O corpo precisa de tempo</Titulo>
          </Pop>
          <Pop em={s("tempo", 1.5)} style={{ marginTop: 20 }}>
            <Titulo tamanho={70}>para perceber que</Titulo>
          </Pop>
          <Pop em={s("tempo", 2.0)} style={{ marginTop: 16 }}>
            <PilulaCreme tamanho={84}>está satisfeito</PilulaCreme>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.experimenta[0]} ate={C.experimenta[1]}>
        <Cena de={C.experimenta[0]} ate={C.experimenta[1]}>
          <Titulo tamanho={110}>Experimenta:</Titulo>
          <Pop em={s("experimenta", 0.4)} style={{ marginTop: 34 }}>
            <Cartao titulo="À MESA">
              <Check em={s("experimenta", 0.8)}>pousa o telemóvel</Check>
              <Check em={s("experimenta", 1.8)}>senta-te à mesa</Check>
              <Check em={s("experimenta", 2.8)}>
                pousa os talheres
                <br />
                entre garfadas
              </Check>
              <Check em={s("experimenta", 3.8)}>aproveita a conversa</Check>
            </Cartao>
          </Pop>
          <div style={{ marginTop: 20 }}>
            <Baloes em={s("experimenta", 4.0)} />
          </div>
        </Cena>
      </Em>

      <Em de={C.melhor[0]} ate={C.melhor[1]}>
        <Cena de={C.melhor[0]} ate={C.melhor[1]}>
          <div style={{ position: "relative", width: 300, height: 230 }}>
            <div style={{ position: "absolute", left: 30, top: 0, transform: `scale(${laco}) rotate(${Math.sin((t - s("melhor", 0.2)) * 2.4) * 4 * laco}deg)`, filter: "drop-shadow(0 8px 14px rgba(0,0,0,0.3))" }}>
              <Laco largura={240} />
            </div>
            <Pop em={s("melhor", 0.6)} style={{ position: "absolute", left: 200, top: 110 }}>
              <Coracao tam={90} />
            </Pop>
          </div>
          <Pop em={s("melhor", 0.6)} style={{ marginTop: 30 }}>
            <Titulo tamanho={80}>Vais ver que</Titulo>
          </Pop>
          <Pop em={s("melhor", 1.1)} style={{ marginTop: 18 }}>
            <PilulaCreme tamanho={92}>sabe melhor</PilulaCreme>
          </Pop>
          <Pop em={s("melhor", 1.9)} style={{ marginTop: 22 }}>
            <Titulo tamanho={70}>e ficas satisfeito com menos.</Titulo>
          </Pop>
        </Cena>
      </Em>

      <Em de={C.fecho[0]} ate={DURACAO_TOTAL}><Fecho /></Em>

      <Audio src={staticFile("assets/sons/musica-caixinha.wav")} volume={volMusica} />
      <Som em={0.05} som="sino" volume={0.3} />
      <Som em={V.janelinha} som="pop" volume={0.45} />
      <Som em={V.num} som="brilho" volume={0.3} />
      <Som em={s("habito", 0.4)} som="pop" volume={0.4} />
      {[1.7, 2.3, 2.9].map((d) => (
        <Som key={`h${d}`} em={s("habito", d)} som="pop" volume={0.35} />
      ))}
      {[0.5, 0.9, 1.3].map((d) => (
        <Som key={`e${d}`} em={s("ecra", d)} som="pop" volume={0.3} />
      ))}
      <Som em={s("ecra", 2.2)} som="whoosh" volume={0.25} />
      <Som em={s("tempo", 0.2)} som="tique" volume={0.35} />
      <Som em={s("tempo", 2.0)} som="pop" volume={0.35} />
      {[0.8, 1.8, 2.8, 3.8].map((d) => (
        <Som key={`x${d}`} em={s("experimenta", d)} som="pop" volume={0.35} />
      ))}
      <Som em={s("melhor", 0.2)} som="brilho" volume={0.35} />
      <Som em={s("melhor", 1.1)} som="pop" volume={0.35} />
      <Som em={C.fecho[0]} som="whoosh" volume={0.3} />
      <Som em={C.fecho[0] + 0.3} som="sino" volume={0.35} />
    </AbsoluteFill>
  );
};
