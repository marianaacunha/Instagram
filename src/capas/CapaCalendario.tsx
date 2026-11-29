// Capa do Reels "Calendário do Advento" para a grelha do Instagram.
// Tamanho do Reels (1080×1920). O essencial fica dentro do corte 3:4 da grelha
// (1080×1440 ao centro: y 240 → 1680) e, de preferência, do quadrado 1:1 (y 420 → 1500).
import { AbsoluteFill, Img, staticFile } from "remotion";
import { CORES, FONTE_LEGENDA, FONTE_TITULO } from "../identidade";
import { Estrela, Grinalda, NATAL, Porta } from "../componentes/stickers";

const Interrogacao = <span style={{ display: "none" }} />;

export const CapaFoto: React.FC = () => (
  <AbsoluteFill>
    <Img src={staticFile("assets/capa-calendario-foto.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(30,30,26,0) 45%, rgba(30,30,26,0.55) 72%, rgba(30,30,26,0.75) 100%)" }} />
    <Grinalda descida={1} />
    <AbsoluteFill style={{ top: 1090, height: "auto", bottom: "auto", alignItems: "center" }}>
      <div style={{ fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 30, letterSpacing: 12, color: NATAL.estrela, marginBottom: 6 }}>
        VERSÃO NUTRICIONISTA
      </div>
      <div style={{ fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 168, lineHeight: 0.92, color: CORES.creme, textAlign: "center", textShadow: "0 4px 30px rgba(0,0,0,0.35)" }}>
        Calendário
        <br />
        do Advento
      </div>
      <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 70, height: 2, background: CORES.dourado }} />
        <Estrela tamanho={34} cor={NATAL.estrela} />
        <div style={{ width: 70, height: 2, background: CORES.dourado }} />
      </div>
    </AbsoluteFill>
    <div style={{ position: "absolute", left: 800, top: 760, transform: "rotate(5deg)" }}>
      <Porta largura={170} abertura={0} laco dentro={Interrogacao} />
    </div>
  </AbsoluteFill>
);

export const CapaCartao: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: NATAL.verde, alignItems: "center", justifyContent: "center" }}>
    {Array.from({ length: 30 }, (_, i) => (
      <div key={i} style={{ position: "absolute", left: (i * 397) % 1060, top: (i * 613) % 1900, width: 6 + (i % 3) * 3, height: 6 + (i % 3) * 3, borderRadius: 99, background: NATAL.creme, opacity: 0.18 }} />
    ))}
    <Grinalda descida={1} />
    <div style={{ width: 860, height: 1180, marginTop: 40, background: NATAL.creme, borderRadius: 56, position: "relative", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: 60, boxShadow: "0 20px 60px rgba(0,0,0,0.25)" }}>
      <div style={{ position: "absolute", inset: 20, borderRadius: 42, border: `3px solid ${CORES.dourado}` }} />
      <div>
        <Porta largura={300} abertura={0} laco dentro={Interrogacao} />
      </div>
      <Estrela tamanho={40} style={{ position: "absolute", left: 170, top: 420 }} />
      <Estrela tamanho={28} style={{ position: "absolute", left: 650, top: 330 }} />
      <Estrela tamanho={32} style={{ position: "absolute", left: 640, top: 640 }} />
      <div style={{ marginTop: 50, fontFamily: FONTE_TITULO, fontStyle: "italic", fontWeight: 500, fontSize: 132, lineHeight: 0.95, color: CORES.quasePreto, textAlign: "center" }}>
        Calendário
        <br />
        do Advento
      </div>
      <div style={{ marginTop: 24, fontFamily: FONTE_LEGENDA, fontWeight: 600, fontSize: 28, letterSpacing: 10, color: CORES.dourado }}>
        VERSÃO NUTRICIONISTA
      </div>
      <div style={{ marginTop: 14, fontFamily: FONTE_LEGENDA, fontWeight: 500, fontSize: 32, color: "#6B6A64" }}>
        Uma janelinha por dia, até ao Natal.
      </div>
    </div>
  </AbsoluteFill>
);
