import type { Produto } from "../catalogos/tipos";

const moeda = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** R$ 99,90 */
export const brl = (valor: number) => moeda.format(valor);

/** Preço que vale (promocional, se houver). */
export const precoAtual = (p: Produto) => p.promoPrice ?? p.price;

export const estoqueTotal = (p: Produto) => Object.values(p.stock).reduce((a, b) => a + b, 0);

/** % de desconto da promoção. */
export const descontoPct = (p: Produto) =>
  p.promoPrice ? Math.round((1 - p.promoPrice / p.price) * 100) : 0;

export const parcelamento = (valor: number) => {
  const vezes = valor >= 150 ? 3 : valor >= 100 ? 2 : 1;
  return vezes > 1 ? `ou ${vezes}x de ${brl(valor / vezes)} sem juros` : "";
};

export type Disponibilidade = "esgotado" | "ultimas" | "disponivel";
export const disponibilidade = (qtd: number): Disponibilidade =>
  qtd <= 0 ? "esgotado" : qtd <= 4 ? "ultimas" : "disponivel";

/** Junta classes ignorando vazias. */
export const cx = (...classes: (string | false | null | undefined | 0)[]) =>
  classes.filter(Boolean).join(" ");

/** Dias que faltam até a data (AAAA-MM-DD), contando o dia inteiro. */
export const diasAte = (data?: string) => {
  if (!data) return null;
  const [a, m, d] = data.split("-").map(Number);
  const fim = new Date(a, m - 1, d, 23, 59, 59);
  return Math.max(0, Math.ceil((fim.getTime() - Date.now()) / 864e5));
};

/** "29 de dez." */
export const dataCurta = (data?: string) => {
  if (!data) return "";
  const [a, m, d] = data.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
};

/** Hoje + N dias, no formato AAAA-MM-DD. */
export const hojeMais = (dias = 0) => {
  const t = new Date();
  t.setDate(t.getDate() + dias);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
};

export const linkWhatsApp = (numero: string, texto: string) =>
  `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;

export async function copiarTexto(texto: string) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = texto;
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/** Preço de venda a partir do custo e da margem, terminando em ,90. */
export const precoComMargem = (custo: number, margemPct: number) => {
  const alvo = custo * (1 + margemPct / 100);
  let preco = Math.ceil(alvo) - 0.1;
  if (preco < alvo) preco += 1;
  return Math.round(preco * 100) / 100;
};

/** Lucro por unidade (só para produtos com custo). */
export const lucro = (p: Produto) => (p.cost ? precoAtual(p) - p.cost : 0);

/** "Ação & Ótimo" -> "acao-otimo" */
export const slugify = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const novoId = (prefixo: string) =>
  prefixo + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
