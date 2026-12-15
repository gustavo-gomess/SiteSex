/** Cálculo da sacola e textos enviados pelo WhatsApp. */
import type { Configuracoes, Cupom, Produto, Vitrine } from "../catalogos/tipos";
import { brl, precoAtual } from "./formato";

export type ItemSacola = {
  key: string;
  productId: string;
  size: string;
  color: string;
  qty: number;
};

export type DadosCheckout = {
  name: string;
  delivery: "entrega" | "retirada";
  address: string;
  payment: string;
  notes: string;
};

export const codigoPedido = () => "EL" + Math.floor(1e3 + Math.random() * 9e3);

/** O cupom vale para este produto? (cupom sem vitrine vale para tudo) */
export const cupomVale = (cupom: Cupom | null | undefined, p: Produto) =>
  !!cupom && (!cupom.vitrineId || cupom.vitrineId === p.vitrineId);

export function totais(
  sacola: ItemSacola[],
  produtoPorId: (id: string) => Produto | undefined,
  cupom: Cupom | null,
) {
  let subtotal = 0;
  let elegivel = 0;
  for (const item of sacola) {
    const p = produtoPorId(item.productId);
    if (!p) continue;
    const valor = precoAtual(p) * item.qty;
    subtotal += valor;
    if (cupomVale(cupom, p)) elegivel += valor;
  }
  const desconto = cupom ? Math.round(elegivel * cupom.discountPct) / 100 : 0;
  return { subtotal, discount: desconto, total: subtotal - desconto, eligible: elegivel };
}

/** Para quem vai o pedido: a parceira (se a sacola for só da vitrine dela) ou a loja. */
export function destinoDoPedido(
  vitrineIds: string[],
  vitrinePorId: (id?: string) => Vitrine | undefined,
  cfg: Configuracoes,
) {
  const unicas = [...new Set(vitrineIds)];
  const v = unicas.length === 1 ? vitrinePorId(unicas[0]) : undefined;
  return v?.whatsapp
    ? { phone: v.whatsapp, to: v.partnerName || v.name }
    : { phone: cfg.whatsapp, to: cfg.storeName };
}

const rotuloTamanho = (p: Produto) => (Object.keys(p.stock).length > 1 ? "Tamanho" : "Versão");

export function mensagemDoPedido(a: {
  cart: ItemSacola[];
  info: DadosCheckout;
  code: string;
  coupon: Cupom | null;
  settings: Configuracoes;
  productById: (id: string) => Produto | undefined;
  vitrineById: (id?: string) => Vitrine | undefined;
}) {
  const linhas = [
    `Olá, ${a.settings.storeName}! Gostaria de finalizar meu pedido pelo site.`,
    "",
    `*Pedido ${a.code}*`,
  ];
  const porVitrine = new Map<string, ItemSacola[]>();
  a.cart.forEach((item) => {
    const p = a.productById(item.productId);
    if (p) porVitrine.set(p.vitrineId, [...(porVitrine.get(p.vitrineId) ?? []), item]);
  });
  let n = 0;
  porVitrine.forEach((itens, vitrineId) => {
    const v = a.vitrineById(vitrineId);
    linhas.push(
      "",
      `_${v?.name ?? "Loja"}${v?.partnerName ? ` · parceria ${v.partnerName}` : ""}_`,
    );
    itens.forEach((item) => {
      const p = a.productById(item.productId)!;
      const preco = precoAtual(p);
      n += 1;
      linhas.push(`*${n}. ${p.name}*`);
      linhas.push(`   Cor: ${item.color} · ${rotuloTamanho(p)}: ${item.size}`);
      linhas.push(`   ${item.qty} x ${brl(preco)} = ${brl(preco * item.qty)}`);
    });
  });
  const t = totais(a.cart, a.productById, a.coupon);
  linhas.push("", `Subtotal: ${brl(t.subtotal)}`);
  if (a.coupon)
    linhas.push(`Cupom: *${a.coupon.code}* (-${a.coupon.discountPct}%) = -${brl(t.discount)}`);
  linhas.push(
    `Frete: ${
      a.info.delivery === "retirada"
        ? "retirada (grátis)"
        : t.total >= a.settings.freeShippingFrom
          ? "grátis"
          : "a combinar no atendimento"
    }`,
  );
  linhas.push(`*Total: ${brl(t.total)}*`, "");
  if (a.info.name.trim()) linhas.push(`Nome: ${a.info.name.trim()}`);
  linhas.push(
    `Recebimento: ${a.info.delivery === "entrega" ? "Entrega" : "Retirada"}${
      a.info.delivery === "entrega" && a.info.address.trim() ? ` — ${a.info.address.trim()}` : ""
    }`,
  );
  linhas.push(`Pagamento: ${a.info.payment}`);
  if (a.coupon) linhas.push(`Indicação: ${a.coupon.partner}`);
  if (a.info.notes.trim()) linhas.push(`Observações: ${a.info.notes.trim()}`);
  linhas.push("", "Embalagem discreta, por favor.");
  return linhas.join("\n");
}

/** Mensagem do botão "comprar pelo WhatsApp" na página do produto. */
export function mensagemDoProduto(
  p: Produto,
  v: Vitrine | undefined,
  tamanho: string,
  cor: string,
  qtd: number,
  referencia: string,
  cupom: Cupom | null,
  loja: string,
) {
  const preco = precoAtual(p);
  const comCupom = cupomVale(cupom, p);
  const total = preco * qtd * (comCupom ? 1 - cupom!.discountPct / 100 : 1);
  return [
    `Olá, ${loja}! Vi este produto no site e quero comprar:`,
    "",
    `*${p.name}*`,
    v ? `Vitrine: ${v.name}${v.partnerName ? ` (parceria ${v.partnerName})` : ""}` : "",
    `Cor: ${cor} · ${rotuloTamanho(p)}: ${tamanho}`,
    `Quantidade: ${qtd}`,
    `Valor: ${qtd} x ${brl(preco)}${comCupom ? ` com cupom *${cupom!.code}* (-${cupom!.discountPct}%)` : ""} = *${brl(total)}*`,
    "",
    `Referência: ${referencia}`,
    "Ainda está disponível para pronta entrega?",
  ]
    .filter((linha, i) => linha !== "" || i === 1 || i === 7)
    .join("\n");
}
