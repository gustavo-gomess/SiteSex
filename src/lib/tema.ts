/** Cores de cada vitrine: viram variáveis CSS usadas pelas classes "v-*" do Tailwind. */
import type { Vitrine } from "../catalogos/tipos";

const rgb = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const misturar = (a: string, b: string, t: number) => {
  const x = rgb(a);
  const y = rgb(b);
  return x.map((v, i) => Math.round(v + (y[i] - v) * t));
};
const css = (c: number[]) => c.join(" ");
export const brilho = (hex: string) => {
  const [r, g, b] = rgb(hex);
  return r * 0.299 + g * 0.587 + b * 0.114;
};

export function variaveisDoTema(
  v?: Pick<Vitrine, "style" | "accent"> | null,
): Record<string, string> {
  const acc = v?.accent || "#7A1F3A";
  if (!v || v.style === "noite") {
    return {
      "--v-bg": css(misturar("#140B11", acc, 0.06)),
      "--v-card": css(misturar("#221420", acc, 0.08)),
      "--v-soft": css(misturar("#24151F", acc, 0.16)),
      "--v-ink": "251 241 245",
      "--v-muted": "200 172 184",
      "--v-acc": css(rgb(acc)),
      "--v-acc2": "236 186 172",
      "--v-on": brilho(acc) > 150 ? "20 14 16" : "255 255 255",
      "--v-display": "'Cormorant Garamond'",
    };
  }
  return {
    "--v-bg": css(misturar("#FFFFFF", acc, 0.035)),
    "--v-card": "255 255 255",
    "--v-soft": css(misturar("#FFFFFF", acc, 0.1)),
    "--v-ink": "43 26 33",
    "--v-muted": "134 112 120",
    "--v-acc": css(rgb(acc)),
    "--v-acc2": css(misturar(acc, "#F4B183", 0.55)),
    "--v-on": brilho(acc) > 170 ? "43 26 33" : "255 255 255",
    "--v-display": "'Fraunces'",
  };
}

export function aplicarTema(v?: Pick<Vitrine, "style" | "accent"> | null) {
  const raiz = document.documentElement;
  Object.entries(variaveisDoTema(v)).forEach(([k, valor]) => raiz.style.setProperty(k, valor));
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", !v || v.style === "noite" ? "#0E0A0C" : "#FFFFFF");
}

/** A cor é escura? (para escolher texto claro ou escuro por cima) */
export const ehEscura = (hex: string) => brilho(hex) < 110;
