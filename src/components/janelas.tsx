/** Janelas e gavetas: sacola, adicionar rápido, busca, +18, avisos e WhatsApp. */
import {
  ArrowRight,
  Check,
  CheckCheck,
  ChevronLeft,
  Copy,
  ExternalLink,
  Lock,
  Search,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Produto } from "../catalogos/tipos";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, copiarTexto, cx, linkWhatsApp, precoAtual } from "../lib/formato";
import { codigoPedido, destinoDoPedido, mensagemDoPedido } from "../lib/pedido";
import { href, navegar } from "../lib/rotas";
import {
  BarraFrete,
  BotaoFechar,
  caminhoProduto,
  Estoque,
  EscolhaCor,
  EscolhaTamanho,
  FotoProduto,
  Gaveta,
  IconeWhatsApp,
  Preco,
  Quantidade,
  tamanhoPadrao,
  TextoWhatsApp,
  useTeclaEsc,
  useTravaRolagem,
} from "./ui";

export function ItemDaSacola({ itemKey, compact = false }: { itemKey: string; compact?: boolean }) {
  const { cart, setQty, removeItem } = useLoja();
  const { productById, vitrineById } = useCatalogo();
  const item = cart.find((i) => i.key === itemKey);
  const p = item && productById(item.productId);
  if (!item || !p) return null;
  const v = vitrineById(p.vitrineId);
  const hex = p.colors.find((c) => c.name === item.color)?.hex;
  const link = href(caminhoProduto(v?.slug, p.id));
  return (
    <div className="flex gap-3 py-4 sm:gap-4">
      <a
        href={link}
        className={cx(
          "shrink-0 overflow-hidden rounded-xl",
          compact ? "h-[104px] w-[84px]" : "h-[130px] w-[104px]",
        )}
      >
        <FotoProduto product={p} color={hex} />
      </a>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[11.5px] font-semibold text-v-acc">{v?.name}</p>
            <a href={link} className="text-[14.5px] font-semibold leading-snug hover:text-v-acc">
              {p.name}
            </a>
          </div>
          <button
            aria-label={`Remover ${p.name}`}
            onClick={() => removeItem(item.key)}
            className="-mr-2 -mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-v-muted hover:bg-v-ink/5 hover:text-v-acc"
          >
            <Trash className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-0.5 text-[13px] text-v-muted">
          {item.color} · {item.size}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <Quantidade
            small
            value={item.qty}
            max={p.stock[item.size] ?? 1}
            onChange={(n) => setQty(item.key, n)}
          />
          <div className="text-right">
            <p className="text-[15px] font-bold tabular-nums">{brl(precoAtual(p) * item.qty)}</p>
            {item.qty > 1 && (
              <p className="text-[12px] tabular-nums text-v-muted">{brl(precoAtual(p))} cada</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CampoCupom() {
  const { coupon, applyCoupon, removeCoupon, totals } = useLoja();
  const { vitrineById } = useCatalogo();
  const [codigo, setCodigo] = useState("");
  if (coupon) {
    const v = coupon.vitrineId ? vitrineById(coupon.vitrineId) : undefined;
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-dashed border-v-acc/50 bg-v-acc/5 px-4 py-3">
        <Tag className="h-5 w-5 shrink-0 text-v-acc" />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold">
            {coupon.code} · {coupon.discountPct}% off
          </p>
          <p className="truncate text-[12.5px] text-v-muted">
            {v ? `Válido na vitrine ${v.name}` : "Válido em toda a loja"}
            {totals.discount > 0
              ? ` · economia de ${brl(totals.discount)}`
              : " · nenhum item elegível ainda"}
          </p>
        </div>
        <button onClick={removeCoupon} className="text-[13px] font-semibold text-v-muted underline">
          Remover
        </button>
      </div>
    );
  }
  return (
    <form
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (applyCoupon(codigo)) setCodigo("");
      }}
    >
      <div className="relative flex-1">
        <Tag className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-v-muted" />
        <input
          value={codigo}
          onChange={(e) => setCodigo(e.target.value.toUpperCase())}
          placeholder="Cupom de desconto"
          aria-label="Cupom de desconto"
          className="field h-11 pl-10 uppercase placeholder:normal-case"
        />
      </div>
      <button className="btn-line h-11 px-5 text-[14px]" disabled={!codigo.trim()}>
        Aplicar
      </button>
    </form>
  );
}

/** Devolve a função que monta o pedido da sacola e abre a tela do WhatsApp. */
export function useFinalizarPedido() {
  const { cart, checkout, coupon, openWhatsApp } = useLoja();
  const { settings, productById, vitrineById } = useCatalogo();
  return () => {
    const code = codigoPedido();
    const destino = destinoDoPedido(
      cart.map((i) => productById(i.productId)?.vitrineId ?? ""),
      vitrineById,
      settings,
    );
    openWhatsApp({
      context: "sacola",
      orderCode: code,
      ...destino,
      message: mensagemDoPedido({
        cart,
        info: checkout,
        code,
        coupon,
        settings,
        productById,
        vitrineById,
      }),
    });
  };
}

export function GavetaSacola() {
  const { cartOpen, setCartOpen, cart, cartCount, totals, coupon } = useLoja();
  const finalizar = useFinalizarPedido();
  const fechar = () => setCartOpen(false);
  return (
    <Gaveta open={cartOpen} onClose={fechar} label="Sacola de compras">
      <div className="flex items-center justify-between border-b border-v-ink/10 px-5 py-3">
        <p className="font-v text-[26px] font-medium">
          Sacola{" "}
          <span className="font-sans text-[14px] text-v-muted">
            ({cartCount} {cartCount === 1 ? "item" : "itens"})
          </span>
        </p>
        <BotaoFechar onClick={fechar} className="-mr-2" />
      </div>
      {cart.length === 0 ? (
        <SacolaVazia onAction={fechar} />
      ) : (
        <>
          <div className="flex-1 overflow-y-auto px-5">
            <div className="pt-4">
              <BarraFrete />
            </div>
            <div className="divide-y divide-v-ink/10">
              {cart.map((i) => (
                <ItemDaSacola key={i.key} itemKey={i.key} compact />
              ))}
            </div>
            <div className="pb-4">
              <CampoCupom />
            </div>
          </div>
          <div className="border-t border-v-ink/10 bg-v-card px-5 pb-5 pt-4">
            <div className="mb-1 flex justify-between text-[14px] text-v-muted">
              <span>Subtotal</span>
              <span className="tabular-nums">{brl(totals.subtotal)}</span>
            </div>
            {coupon && totals.discount > 0 && (
              <div className="mb-1 flex justify-between text-[14px] text-v-acc">
                <span>Cupom {coupon.code}</span>
                <span className="tabular-nums">-{brl(totals.discount)}</span>
              </div>
            )}
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-[16px] font-semibold">Total</span>
              <span className="text-[22px] font-bold tabular-nums">{brl(totals.total)}</span>
            </div>
            <button className="btn-zap w-full" onClick={finalizar}>
              <IconeWhatsApp /> Finalizar pelo WhatsApp
            </button>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button className="btn-line h-11 text-[14px]" onClick={fechar}>
                Continuar
              </button>
              <a className="btn-dark h-11 text-[14px]" href={href("/sacola")} onClick={fechar}>
                Ver sacola
              </a>
            </div>
          </div>
        </>
      )}
    </Gaveta>
  );
}

export function SacolaVazia({ onAction }: { onAction?: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
      <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-v-soft">
        <ShoppingBag className="h-8 w-8 text-v-acc" strokeWidth={1.5} />
      </div>
      <p className="h-display text-[30px]">Sua sacola está vazia</p>
      <p className="mt-2 max-w-[280px] text-[15px] text-v-muted">
        Explore as vitrines e adicione as peças que combinam com você.
      </p>
      <a href={href("/")} onClick={onAction} className="btn-dark mt-6">
        Explorar vitrines <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

/** "Adicionar" rápido a partir do cartão do produto. */
export function AdicionarRapido() {
  const { quick, setQuick, addToCart } = useLoja();
  const { vitrineById } = useCatalogo();
  const [cor, setCor] = useState("");
  const [tamanho, setTamanho] = useState("");
  useEffect(() => {
    if (quick) {
      setCor(quick.colors[0]?.name ?? "Única");
      setTamanho(tamanhoPadrao(quick));
    }
  }, [quick]);
  const fechar = () => setQuick(null);
  if (!quick) return null;
  const p = quick;
  const hex = p.colors.find((c) => c.name === cor)?.hex;
  const qtd = p.stock[tamanho] ?? 0;
  return (
    <Gaveta open onClose={fechar} side="bottom" label={`Adicionar ${p.name}`}>
      <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-v-ink/15 sm:hidden" />
      <div className="flex gap-4 px-5 pb-2 pt-4">
        <div className="h-[120px] w-[96px] shrink-0 overflow-hidden rounded-xl">
          <FotoProduto product={p} color={hex} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-semibold leading-snug">{p.name}</p>
          <div className="mt-1">
            <Preco product={p} />
          </div>
          <Estoque qty={qtd} className="mt-1.5" verbose />
          <a
            href={href(caminhoProduto(vitrineById(p.vitrineId)?.slug, p.id))}
            onClick={fechar}
            className="mt-2 inline-block text-[13px] font-semibold text-v-acc underline underline-offset-2"
          >
            Ver detalhes
          </a>
        </div>
        <BotaoFechar onClick={fechar} className="-mr-2 -mt-2" />
      </div>
      <div className="space-y-5 overflow-y-auto px-5 py-4">
        {p.colors.length > 0 && <EscolhaCor product={p} value={cor} onChange={setCor} />}
        <EscolhaTamanho product={p} value={tamanho} onChange={setTamanho} />
      </div>
      <div className="border-t border-v-ink/10 px-5 pb-6 pt-4">
        <button
          className="btn-acc w-full"
          disabled={!tamanho || qtd === 0}
          onClick={() => {
            addToCart(p, tamanho, cor, 1);
            fechar();
          }}
        >
          <ShoppingBag className="h-[18px] w-[18px]" /> Adicionar à sacola
        </button>
      </div>
    </Gaveta>
  );
}

const semAcento = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

/** Filtra produtos por um texto (nome, categoria, descrição, cores). */
export function filtrarPorTexto(
  lista: Produto[],
  termo: string,
  extra: (p: Produto) => string = () => "",
) {
  const t = semAcento(termo.trim());
  if (!t) return lista;
  return lista.filter((p) =>
    semAcento(
      `${p.name} ${extra(p)} ${p.shortDescription} ${p.colors.map((c) => c.name).join(" ")}`,
    ).includes(t),
  );
}

export function Busca() {
  const { searchOpen, setSearchOpen, adultOk } = useLoja();
  const { products, activeVitrines, vitrineById } = useCatalogo();
  const [termo, setTermo] = useState("");
  const campo = useRef<HTMLInputElement>(null);
  const fechar = () => setSearchOpen(false);
  useTravaRolagem(searchOpen);
  useTeclaEsc(searchOpen, fechar);
  useEffect(() => {
    if (searchOpen) {
      setTermo("");
      setTimeout(() => campo.current?.focus(), 50);
    }
  }, [searchOpen]);
  const visiveis = useMemo(
    () =>
      products.filter((p) => {
        const v = vitrineById(p.vitrineId);
        return p.active && v?.active && (adultOk || !v.adult);
      }),
    [products, vitrineById, adultOk],
  );
  const resultados = useMemo(
    () =>
      termo.trim()
        ? filtrarPorTexto(
            visiveis,
            termo,
            (p) =>
              vitrineById(p.vitrineId)?.categories.find((c) => c.id === p.category)?.name ?? "",
          ).slice(0, 8)
        : [],
    [termo, visiveis, vitrineById],
  );
  if (!searchOpen) return null;
  return (
    <div
      className="fixed inset-0 z-[60] animate-fadeIn bg-v-bg"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar"
    >
      <div className="mx-auto flex h-[72px] max-w-[900px] items-center gap-2 px-4">
        <form className="relative flex-1" onSubmit={(e) => e.preventDefault()}>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-v-muted" />
          <input
            ref={campo}
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Buscar renda, body, batom, esmalte…"
            className="field h-12 rounded-full pl-12"
            aria-label="Termo de busca"
          />
        </form>
        <button onClick={fechar} className="h-11 px-3 text-[14px] font-semibold">
          Cancelar
        </button>
      </div>
      <div className="mx-auto max-h-[calc(100vh-72px)] max-w-[900px] overflow-y-auto px-4 pb-10">
        {termo.trim() ? (
          resultados.length ? (
            <div className="divide-y divide-v-ink/10">
              {resultados.map((p) => {
                const v = vitrineById(p.vitrineId);
                return (
                  <a
                    key={p.id}
                    href={href(caminhoProduto(v?.slug, p.id))}
                    onClick={fechar}
                    className="flex items-center gap-4 py-3"
                  >
                    <div className="h-[72px] w-[58px] shrink-0 overflow-hidden rounded-lg">
                      <FotoProduto product={p} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[12px] font-semibold text-v-acc">{v?.name}</p>
                      <p className="text-[15px] font-semibold">{p.name}</p>
                      <p className="truncate text-[13px] text-v-muted">{p.shortDescription}</p>
                    </div>
                    <Preco product={p} size="sm" />
                  </a>
                );
              })}
            </div>
          ) : (
            <p className="mt-10 text-center text-[15px] text-v-muted">
              Nenhum produto encontrado para “{termo}”.
            </p>
          )
        ) : (
          <>
            <p className="mb-3 mt-4 text-[13px] font-semibold text-v-muted">Buscas populares</p>
            <div className="flex flex-wrap gap-2">
              {["Body", "Renda", "Body splash", "Batom", "Esmalte", "Kit", "Cetim"].map((s) => (
                <button
                  key={s}
                  onClick={() => setTermo(s)}
                  className="h-10 rounded-full border border-v-ink/15 bg-v-card px-4 text-[14px] hover:border-v-ink"
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="mb-3 mt-8 text-[13px] font-semibold text-v-muted">Vitrines</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {activeVitrines.map((v) => (
                <a
                  key={v.id}
                  href={href(`/v/${v.slug}`)}
                  onClick={fechar}
                  className="rounded-xl bg-v-soft px-4 py-3 text-[14px] font-semibold hover:bg-v-acc hover:text-v-on"
                >
                  {v.name}
                  {v.adult && " · +18"}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function ConfirmacaoIdade({ onLeave }: { onLeave: () => void }) {
  const { acceptAdult } = useLoja();
  useTravaRolagem(true);
  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-[#0E0A0C]/85 p-5 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Confirmação de idade"
    >
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 animate-drift rounded-full bg-v-acc/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 animate-drift rounded-full bg-[#D9B48A]/25 blur-3xl [animation-delay:-6s]" />
      <div className="relative w-full max-w-[420px] animate-fadeUp rounded-[28px] border border-white/10 bg-[#1B1316]/90 p-7 text-center text-[#F7EEEA] shadow-2xl">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-white/15 font-display text-[28px] text-[#D9B48A]">
          18+
        </div>
        <h2 className="mt-5 font-display text-[34px] font-medium leading-[1.05]">
          Conteúdo para maiores de 18 anos
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#B6A3A3]">
          Esta vitrine reúne lingerie e produtos sensuais. Para continuar, confirme que você tem 18
          anos ou mais.
        </p>
        <button
          onClick={acceptAdult}
          className="btn mt-7 h-[54px] w-full bg-v-acc text-[16px] text-white hover:brightness-110"
        >
          <ShieldCheck className="h-5 w-5" /> Tenho 18 anos ou mais
        </button>
        <button
          onClick={onLeave}
          className="mt-2 h-12 w-full rounded-full text-[15px] font-semibold text-[#B6A3A3] hover:text-white"
        >
          Não tenho 18 anos — sair
        </button>
        <p className="mt-4 text-[12px] leading-relaxed text-[#8E7B7B]">
          Ao entrar, você declara ser maior de idade e concorda com os termos de uso. A confirmação
          fica salva neste aparelho.
        </p>
      </div>
    </div>
  );
}

export function Aviso() {
  const { toast, setCartOpen } = useLoja();
  if (!toast) return null;
  const p = toast.product;
  const deSacola = toast.text.includes("sacola");
  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-[95] flex justify-center px-3 sm:bottom-6 sm:top-auto sm:justify-end sm:px-6">
      <div
        key={toast.id}
        className="pointer-events-auto flex w-full max-w-[400px] animate-fadeUp items-center gap-3 rounded-2xl bg-[#151112] p-2.5 pr-3 text-[#FAF6F1] shadow-2xl ring-1 ring-white/10"
        role="status"
      >
        {p && (
          <div className="h-14 w-11 shrink-0 overflow-hidden rounded-lg">
            <FotoProduto product={p} />
          </div>
        )}
        <div className={cx("min-w-0 flex-1", !p && "py-2 pl-2")}>
          <p className="flex items-center gap-1.5 text-[14px] font-semibold">
            <Check className="h-4 w-4 text-[#D9BBA3]" /> {toast.text}
          </p>
          {p && <p className="truncate text-[13px] text-[#D9BBA3]">{p.name}</p>}
        </div>
        {deSacola && (
          <button
            onClick={() => setCartOpen(true)}
            className="h-10 shrink-0 rounded-full bg-[#FAF6F1] px-4 text-[13px] font-semibold text-[#151112]"
          >
            Ver sacola
          </button>
        )}
      </div>
    </div>
  );
}

/** Abre uma conversa de atendimento (da parceira da vitrine, se houver). */
export function useAtendimento() {
  const { openWhatsApp } = useLoja();
  const { settings, vitrineById } = useCatalogo();
  return (vitrineId?: string, mensagem?: string) => {
    const destino = destinoDoPedido(vitrineId ? [vitrineId] : [], vitrineById, settings);
    const v = vitrineId ? vitrineById(vitrineId) : undefined;
    openWhatsApp({
      context: "atendimento",
      orderCode: "",
      ...destino,
      message:
        mensagem ??
        `Olá, ${settings.storeName}! Vim pelo site${v ? ` (vitrine ${v.name})` : ""} e gostaria de um atendimento.`,
    });
  };
}

export function BotaoWhatsApp({
  label = "Falar no WhatsApp",
  className,
  vitrineId,
}: {
  label?: string;
  className?: string;
  vitrineId?: string;
}) {
  const atender = useAtendimento();
  return (
    <button type="button" className={cx("btn-zap", className)} onClick={() => atender(vitrineId)}>
      <IconeWhatsApp /> {label}
    </button>
  );
}

export function WhatsAppFlutuante({ vitrineId }: { vitrineId?: string }) {
  const atender = useAtendimento();
  return (
    <button
      aria-label="Atendimento pelo WhatsApp"
      onClick={() => atender(vitrineId)}
      className="fixed bottom-[84px] right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-zap-500 text-white shadow-[0_10px_30px_-6px_rgba(31,168,85,.6)] transition hover:scale-105 active:scale-95 sm:right-6 lg:bottom-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-zap-500 opacity-20 motion-reduce:hidden" />
      <IconeWhatsApp className="relative h-7 w-7" />
    </button>
  );
}

/** Mostra a mensagem do pedido e abre o WhatsApp (ou simula, no modo demonstração). */
export function JanelaWhatsApp() {
  const { whatsapp: w, closeWhatsApp, clearCart } = useLoja();
  const { settings } = useCatalogo();
  const [etapa, setEtapa] = useState<"preview" | "opening" | "chat">("preview");
  const [respondeu, setRespondeu] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const conversa = useRef<HTMLDivElement>(null);
  useTravaRolagem(!!w);
  useTeclaEsc(!!w, closeWhatsApp);
  useEffect(() => {
    setEtapa("preview");
    setRespondeu(false);
    setCopiado(false);
  }, [w]);
  useEffect(() => {
    if (etapa === "opening") {
      const t = setTimeout(() => setEtapa("chat"), 1400);
      return () => clearTimeout(t);
    }
    if (etapa === "chat") {
      const t = setTimeout(() => setRespondeu(true), 1800);
      return () => clearTimeout(t);
    }
  }, [etapa]);
  useEffect(() => {
    conversa.current?.scrollTo({ top: conversa.current.scrollHeight, behavior: "smooth" });
  }, [etapa, respondeu]);
  if (!w) return null;

  const hora = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const ehPedido = w.context !== "atendimento";
  const link = linkWhatsApp(w.phone, w.message);
  const resposta = ehPedido
    ? `Oi! Que bom ter você por aqui. Recebemos o pedido ${w.orderCode} e as peças já estão separadas no estoque.\n\nVou confirmar o frete e te envio a chave Pix em seguida. Tudo segue em embalagem discreta.`
    : "Oi! Seja bem-vinda. Me conta o que você procura que eu te ajudo com tamanhos, cores e disponibilidade.";
  const copiar = async () => setCopiado(await copiarTexto(w.message));
  const concluir = () => {
    if (w.context === "sacola") {
      clearCart();
      navegar("/");
    }
    closeWhatsApp();
  };
  const pontinhos = (cor: string) =>
    [0, 1, 2].map((i) => (
      <span
        key={i}
        className={cx("h-2 w-2 animate-typing rounded-full", cor)}
        style={{ animationDelay: `${i * 0.2}s` }}
      />
    ));

  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-end sm:place-items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Finalização pelo WhatsApp"
    >
      <button
        aria-label="Fechar"
        className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-sm animate-fadeIn"
        onClick={closeWhatsApp}
      />
      <div className="relative flex max-h-[94vh] w-full animate-slideUp flex-col overflow-hidden rounded-t-[28px] bg-[#EFE7DE] text-[#151112] shadow-2xl sm:w-[440px] sm:animate-fadeUp sm:rounded-[28px]">
        <div className="flex items-center gap-3 bg-[#0F5E4B] px-3 py-3 text-white">
          <button
            onClick={closeWhatsApp}
            aria-label="Voltar"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-white/10"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#151112] font-display text-[20px] text-[#E7D2C0]">
            {w.to.charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-semibold">{w.to}</p>
            <p className="text-[12px] text-white/75">
              {etapa === "chat" && !respondeu ? "digitando…" : `+${w.phone}`}
            </p>
          </div>
          {settings.demoMode && (
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold">
              Simulação
            </span>
          )}
        </div>

        <div
          ref={conversa}
          className="relative flex-1 overflow-y-auto px-3 py-4"
          style={{
            backgroundImage: "radial-gradient(rgba(0,0,0,.035) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        >
          <p className="mx-auto mb-3 w-fit rounded-lg bg-[#FFF3C4] px-3 py-1.5 text-center text-[11.5px] text-[#5B4A16]">
            <Lock className="mr-1 inline h-3 w-3" /> Atendimento e embalagem discretos.
          </p>
          {etapa === "preview" && (
            <div className="animate-fadeUp">
              <p className="mb-2 px-1 text-[13px] font-semibold text-[#151112]/70">
                {ehPedido ? "Seu pedido foi organizado nesta mensagem:" : "Mensagem inicial:"}
              </p>
              <div className="ml-auto max-w-[94%] rounded-2xl rounded-tr-sm border border-dashed border-black/20 bg-white/85 p-3 text-[14px] leading-[1.45] shadow-sm">
                <TextoWhatsApp text={w.message} />
              </div>
            </div>
          )}
          {etapa === "opening" && (
            <div className="grid h-full min-h-[300px] place-items-center text-center">
              <div>
                <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-zap-500 text-white">
                  <IconeWhatsApp className="h-8 w-8" />
                </div>
                <p className="text-[15px] font-semibold">Abrindo o WhatsApp de {w.to}…</p>
                <div className="mt-3 flex justify-center gap-1.5">{pontinhos("bg-zap-500")}</div>
              </div>
            </div>
          )}
          {etapa === "chat" && (
            <div className="space-y-2">
              <div className="ml-auto max-w-[88%] animate-fadeUp rounded-2xl rounded-tr-sm bg-[#D9FDD3] px-3 pb-1.5 pt-2.5 text-[14px] leading-[1.45] shadow-sm">
                <TextoWhatsApp text={w.message} />
                <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-black/50">
                  {hora}{" "}
                  <CheckCheck
                    className={cx("h-4 w-4", respondeu ? "text-[#34B7F1]" : "text-black/40")}
                  />
                </p>
              </div>
              {respondeu ? (
                <div className="max-w-[85%] animate-fadeUp rounded-2xl rounded-tl-sm bg-white px-3 pb-1.5 pt-2.5 text-[14px] leading-[1.45] shadow-sm">
                  <TextoWhatsApp text={resposta} />
                  <p className="mt-1 text-right text-[11px] text-black/50">{hora}</p>
                </div>
              ) : (
                <div className="flex w-fit gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm">
                  {pontinhos("bg-black/50")}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 bg-white px-4 pb-6 pt-4">
          {etapa === "preview" && (
            <>
              {settings.demoMode ? (
                <button className="btn-zap w-full" onClick={() => setEtapa("opening")}>
                  <IconeWhatsApp /> Enviar para {w.to}
                </button>
              ) : (
                <a
                  className="btn-zap w-full"
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setTimeout(concluir, 400)}
                >
                  <IconeWhatsApp /> Abrir no WhatsApp <ExternalLink className="h-4 w-4" />
                </a>
              )}
              <button
                className="btn h-11 w-full border border-black/15 text-[14px] text-[#151112]"
                onClick={copiar}
              >
                {copiado ? (
                  <>
                    <Check className="h-4 w-4" /> Mensagem copiada
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copiar mensagem
                  </>
                )}
              </button>
              <p className="pt-1 text-center text-[12px] text-[#6F6865]">
                {settings.demoMode
                  ? `Modo demonstração. Com ele desligado no painel, o botão abre o WhatsApp +${w.phone} com a mensagem pronta.`
                  : `Se o WhatsApp não abrir, copie a mensagem e envie para +${w.phone}.`}
              </p>
            </>
          )}
          {etapa === "opening" && (
            <p className="py-3 text-center text-[13px] text-[#6F6865]">
              Redirecionando para o atendimento…
            </p>
          )}
          {etapa === "chat" && (
            <>
              <button
                className="btn h-12 w-full bg-[#151112] text-white"
                onClick={concluir}
                disabled={!respondeu}
              >
                {w.context === "sacola" ? "Concluir demonstração" : "Voltar para a loja"}
              </button>
              <p className="text-center text-[12px] text-[#6F6865]">
                Conversa simulada para apresentação do fluxo de venda.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
