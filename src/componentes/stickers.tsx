// Stickers desenhados em SVG, no estilo do story de anúncio (assets/story-anuncio.png).
import { CORES, FONTE_TITULO } from "../identidade";

export const NATAL = {
  verde: "#54664E",
  creme: "#F7F1E6",
  porta: "#ECE3D0",
  estrela: "#E2C88C",
  bordo: "#841E32",
  bordoEscuro: "#5E1424",
} as const;

export const Estrela: React.FC<{ tamanho: number; cor?: string; style?: React.CSSProperties }> = ({
  tamanho,
  cor = NATAL.estrela,
  style,
}) => (
  <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" style={style}>
    <path
      d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7z"
      fill={cor}
    />
  </svg>
);

// Grinalda de estrelas e bolinhas douradas penduradas (topo da tela).
export const Grinalda: React.FC<{ descida: number }> = ({ descida }) => {
  const itens = Array.from({ length: 10 }, (_, i) => i);
  return (
    <svg width={1080} height={260} viewBox="0 0 1080 260" style={{ position: "absolute", top: 0, left: 0 }}>
      <path d="M0 40 Q540 140 1080 40" stroke={CORES.dourado} strokeWidth={3} fill="none" />
      {itens.map((i) => {
        const x = 60 + i * 107;
        const yCorda = 40 + 100 * (1 - Math.pow((x - 540) / 540, 2)) * 0.98;
        const fio = (40 + (i % 2) * 28) * descida;
        const y = yCorda + fio;
        return (
          <g key={i}>
            <line x1={x} y1={yCorda} x2={x} y2={y} stroke={CORES.dourado} strokeWidth={2} />
            {i % 2 === 0 ? (
              <path
                transform={`translate(${x - 18} ${y - 4}) scale(1.5)`}
                d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7z"
                fill={NATAL.estrela}
              />
            ) : (
              <circle cx={x} cy={y + 10} r={11} fill={NATAL.estrela} />
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const Laco: React.FC<{ largura: number; style?: React.CSSProperties }> = ({ largura, style }) => (
  <svg width={largura} height={largura * 0.72} viewBox="0 0 200 144" style={style}>
    <path d="M100 52 C70 10 10 0 8 40 C6 70 60 74 100 60Z" fill={NATAL.bordo} />
    <path d="M100 52 C130 10 190 0 192 40 C194 70 140 74 100 60Z" fill={NATAL.bordo} />
    <path d="M100 56 C80 30 40 24 34 44 C60 46 80 52 100 60Z" fill={NATAL.bordoEscuro} />
    <path d="M100 56 C120 30 160 24 166 44 C140 46 120 52 100 60Z" fill={NATAL.bordoEscuro} />
    <path d="M96 62 L70 140 L86 126 L96 140 L102 64Z" fill={NATAL.bordo} />
    <path d="M104 62 L130 140 L114 126 L104 140 L98 64Z" fill={NATAL.bordoEscuro} />
    <rect x={88} y={44} width={24} height={24} rx={9} fill={NATAL.bordo} />
  </svg>
);

// Janelinha do calendário: moldura dourada, porta que abre (0 = fechada, 1 = aberta)
// e o que está "lá dentro" por trás da porta.
export const Porta: React.FC<{
  largura: number;
  abertura: number;
  dentro: React.ReactNode;
  laco?: boolean;
}> = ({ largura, abertura, dentro, laco }) => {
  const altura = largura * 1.25;
  return (
    <div style={{ position: "relative", width: largura, height: altura }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: largura * 0.08,
          border: `${largura * 0.025}px solid ${CORES.dourado}`,
          background: NATAL.creme,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
        }}
      >
        {dentro}
      </div>
      <div style={{ position: "absolute", inset: largura * 0.06, perspective: largura * 4 }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            transformOrigin: "left center",
            transform: `rotateY(${-abertura * 105}deg)`,
            background: NATAL.porta,
            border: `${largura * 0.012}px solid ${NATAL.estrela}`,
            borderRadius: largura * 0.05,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            boxShadow: abertura > 0 ? `${-12 * abertura}px 6px 18px rgba(0,0,0,0.25)` : "none",
            backfaceVisibility: "hidden",
          }}
        >
          <span
            style={{
              fontFamily: FONTE_TITULO,
              fontStyle: "italic",
              fontSize: largura * 0.5,
              color: NATAL.estrela,
              lineHeight: 1,
            }}
          >
            ?
          </span>
          <div
            style={{
              position: "absolute",
              right: largura * 0.07,
              top: "50%",
              width: largura * 0.06,
              height: largura * 0.06,
              borderRadius: 99,
              background: CORES.dourado,
            }}
          />
        </div>
      </div>
      {laco ? (
        <Laco
          largura={largura * 0.7}
          style={{ position: "absolute", left: largura * 0.15, top: -largura * 0.33 }}
        />
      ) : null}
    </div>
  );
};

// Tablete de chocolate.
export const Chocolate: React.FC<{ largura: number }> = ({ largura }) => (
  <svg width={largura} height={largura * 1.3} viewBox="0 0 100 130">
    <rect x={8} y={10} width={84} height={112} rx={6} fill="#5A3A2A" />
    {[0, 1, 2, 3].map((r) =>
      [0, 1].map((c) => (
        <rect
          key={`${r}-${c}`}
          x={15 + c * 37}
          y={17 + r * 26}
          width={33}
          height={22}
          rx={3}
          fill="#6E4A36"
          stroke="#4A2E20"
          strokeWidth={1.5}
        />
      )),
    )}
    <path d="M6 70 H94 V124 Q94 128 90 128 H10 Q6 128 6 124Z" fill={NATAL.bordo} />
    <rect x={6} y={70} width={88} height={6} fill={CORES.dourado} />
  </svg>
);
