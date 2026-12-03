// Pinheirinho no estilo do cartão do dia (verde em camadas, estrela dourada, bolas bordô e douradas).
import { NATAL } from "../componentes/stickers";

export const Pinheiro: React.FC<{ largura: number; style?: React.CSSProperties }> = ({ largura, style }) => (
  <svg width={largura} height={largura * 1.35} viewBox="0 0 100 135" style={style}>
    <rect x={44} y={112} width={12} height={18} rx={2} fill="#8A6A45" />
    <path d="M50 52 L92 116 H8Z" fill={NATAL.verde} />
    <path d="M50 34 L82 88 H18Z" fill="#6E8466" />
    <path d="M50 16 L72 58 H28Z" fill={NATAL.verde} />
    <path transform="translate(38 0) scale(1)" d="M12 1.8l2.9 6.6 7.2.7-5.4 4.8 1.6 7.1L12 17.3 5.7 21l1.6-7.1L1.9 9.1l7.2-.7z" fill="#C9A35E" />
    <circle cx={36} cy={74} r={4.5} fill={NATAL.bordo} />
    <circle cx={63} cy={80} r={4.5} fill={NATAL.estrela} />
    <circle cx={30} cy={104} r={4.5} fill={NATAL.estrela} />
    <circle cx={70} cy={106} r={4.5} fill={NATAL.bordo} />
    <circle cx={50} cy={96} r={3.5} fill={NATAL.estrela} />
  </svg>
);
