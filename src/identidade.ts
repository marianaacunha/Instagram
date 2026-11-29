import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";

// Identidade visual aprovada (referencias/identidade.md).
export const CORES = {
  salvia: "#7D8B72",
  creme: "#F2F1EA",
  quasePreto: "#1E1E1A",
  salviaClara: "#DCDED0",
  dourado: "#B8925A",
} as const;

export const FONTE_TITULO = loadCormorant("italic", {
  weights: ["400", "500", "600"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONTE_LEGENDA = loadMontserrat("normal", {
  weights: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;
