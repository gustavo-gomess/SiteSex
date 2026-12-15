/** Página de um produto. */
import {
  Check,
  ChevronDown,
  Package,
  RefreshCw,
  Share2,
  ShoppingBag,
  Tag,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Produto, Vitrine } from "../catalogos/tipos";
import {
  BotaoFavorito,
  caminhoProduto,
  CartaoProduto,
  EscolhaCor,
  EscolhaTamanho,
  Estoque,
  FotoProduto,
  IconeWhatsApp,
  Preco,
  Quantidade,
  Revelar,
  Selos,
  tamanhoPadrao,
  TituloSecao,
  vistasDoProduto,
} from "../components/ui";
import { CompraSegura } from "../components/confianca";
import { PrecoComCupom, useCupomDaVitrine } from "../components/promocao";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, copiarTexto, cx, parcelamento, precoAtual } from "../lib/formato";
import { codigoPedido, cupomVale, destinoDoPedido, mensagemDoProduto } from "../lib/pedido";
import { href, urlCompleta } from "../lib/rotas";

function Galeria({ product, hex }: { product: Produto; hex?: string }) {
  const [atual, setAtual] = useState(0);
  const trilho = useRef<HTMLDivElement>(null);
  const vistas = vistasDoProduto(product);
  const ir = (i: number) => {
    setAtual(i);
    trilho.current?.children[i]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });
  };
  return (
    <div className={cx(vistas.length > 1 && "lg:grid lg:grid-cols-[84px_1fr] lg:gap-4")}>
      {vistas.length > 1 && (
        <div className="hidden flex-col gap-3 lg:flex">
          {vistas.map((i) => (
            <button
              key={i}
              onClick={() => ir(i)}
              aria-label={`Foto ${i + 1}`}
              className={cx(
                "aspect-[4/5] overflow-hidden rounded-xl ring-2 transition",
                atual === i ? "ring-v-acc" : "ring-transparent opacity-70 hover:opacity-100",
              )}
            >
              <FotoProduto product={product} color={hex} view={i} />
            </button>
          ))}
        </div>
      )}
      <div className="relative -mx-4 sm:mx-0">
        <div
          ref={trilho}
          onScroll={() => {
            const el = trilho.current;
            if (el) setAtual(Math.round(el.scrollLeft / el.clientWidth));
          }}
          tabIndex={0}
          aria-label="Galeria de fotos"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") ir(Math.min(vistas.length - 1, atual + 1));
            if (e.key === "ArrowLeft") ir(Math.max(0, atual - 1));
          }}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto sm:rounded-[28px]"
        >
          {vistas.map((i) => (
            <div key={i} className="aspect-[4/5] w-full shrink-0 snap-start overflow-hidden">
              <FotoProduto product={product} color={hex} view={i} />
            </div>
          ))}
        </div>
        <Selos product={product} className="absolute left-4 top-4" />
        <BotaoFavorito id={product.id} className="absolute right-4 top-4 h-11 w-11" />
        {vistas.length > 1 && (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/25 px-2.5 py-1.5 backdrop-blur lg:hidden">
            {vistas.map((i) => (
              <button
                key={i}
                aria-label={`Ir para foto ${i + 1}`}
                onClick={() => ir(i)}
                className={cx(
                  "h-1.5 rounded-full transition-all",
                  atual === i ? "w-5 bg-white" : "w-1.5 bg-white/60",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Sanfona({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  const [aberto, setAberto] = useState(open);
  return (
    <div className="border-b border-v-ink/10">
      <button
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        className="flex h-14 w-full items-center justify-between text-left text-[15px] font-semibold"
      >
        {title}
        <ChevronDown className={cx("h-5 w-5 transition", aberto && "rotate-180")} />
      </button>
      {aberto && (
        <div className="animate-fadeIn pb-5 text-[14.5px] leading-relaxed text-v-muted">
          {children}
        </div>
      )}
    </div>
  );
}

export function PaginaProduto({ product: p, vitrine: v }: { product: Produto; vitrine: Vitrine }) {
  const { addToCart, openWhatsApp, coupon, showToast, applyCoupon } = useLoja();
  const { productsOf, settings, vitrineById } = useCatalogo();
  const [cor, setCor] = useState(p.colors[0]?.name ?? "Única");
  const [tamanho, setTamanho] = useState(tamanhoPadrao(p));
  const [qtd, setQtd] = useState(1);
  const [barraVisivel, setBarraVisivel] = useState(false);
  const botoes = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCor(p.colors[0]?.name ?? "Única");
    setTamanho(tamanhoPadrao(p));
    setQtd(1);
  }, [p]);
  useEffect(() => setQtd(1), [tamanho]);
  // Mostra a barra fixa de compra (celular) quando os botões saem da tela.
  useEffect(() => {
    const el = botoes.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) =>
      setBarraVisivel(!e.isIntersecting && e.boundingClientRect.top < 0),
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [p]);

  const hex = p.colors.find((c) => c.name === cor)?.hex;
  const estoque = p.stock[tamanho] ?? 0;
  const categoria = v.categories.find((c) => c.id === p.category);
  const comCupom = cupomVale(coupon, p);
  const { cupom: cupomDaVitrine } = useCupomDaVitrine(v);
  const relacionados = productsOf(v.id)
    .filter((x) => x.id !== p.id)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 4);
  const adicionar = () => addToCart(p, tamanho, cor, qtd);
  const comprarPeloWhatsApp = () => {
    const code = codigoPedido();
    openWhatsApp({
      context: "produto",
      orderCode: code,
      ...destinoDoPedido([p.vitrineId], vitrineById, settings),
      message: mensagemDoProduto(p, v, tamanho, cor, qtd, code, coupon, settings.storeName),
    });
  };
  const parcelas = parcelamento(precoAtual(p));

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto max-w-[1280px] px-4 pt-4 lg:px-10 lg:pt-8">
        <p className="mb-4 hidden text-[13px] text-v-muted sm:block">
          <a href={href(`/v/${v.slug}`)} className="hover:text-v-ink">
            {v.name}
          </a>
          {categoria && (
            <>
              {" / "}
              <a href={href(`/v/${v.slug}?categoria=${categoria.id}`)} className="hover:text-v-ink">
                {categoria.name}
              </a>
            </>
          )}
          {" / "}
          <span className="text-v-ink">{p.name}</span>
        </p>
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div className="animate-fadeUp">
            <Galeria product={p} hex={hex} />
          </div>
          <div className="animate-fadeUp [animation-delay:.1s] lg:sticky lg:top-[90px] lg:self-start">
            <div className="flex items-start justify-between gap-3">
              <a
                href={href(`/v/${v.slug}${categoria ? `?categoria=${categoria.id}` : ""}`)}
                className="eyebrow"
              >
                {categoria?.name ?? v.name}
              </a>
              <button
                onClick={async () => {
                  const link = urlCompleta(caminhoProduto(v.slug, p.id));
                  const ok = await copiarTexto(`${p.name} — ${brl(precoAtual(p))}\n${link}`);
                  showToast(ok ? "Link do produto copiado" : "Não foi possível copiar o link");
                }}
                className="-mt-1 inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold text-v-muted hover:bg-v-ink/5 hover:text-v-ink"
              >
                <Share2 className="h-4 w-4" /> Compartilhar
              </button>
            </div>
            <h1 className="h-display mt-1.5 text-[36px] sm:text-[46px]">{p.name}</h1>
            <p className="mt-2 text-[15.5px] text-v-muted">{p.shortDescription}</p>
            <div className="mt-5">
              <Preco product={p} size="lg" />
              <p className="mt-1 text-[13.5px] text-v-muted">
                {parcelas}
                {parcelas ? " · " : ""}5% off no Pix:{" "}
                <b className="text-v-ink">{brl(precoAtual(p) * 0.95)}</b>
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <PrecoComCupom product={p} grande />
                {!comCupom && cupomDaVitrine && (
                  <button
                    onClick={() => applyCoupon(cupomDaVitrine.code)}
                    className="btn-acc h-9 px-4 text-[13px]"
                  >
                    Ativar cupom
                  </button>
                )}
              </div>
            </div>
            <div className="mt-7 space-y-6">
              {p.colors.length > 0 && <EscolhaCor product={p} value={cor} onChange={setCor} />}
              <EscolhaTamanho product={p} value={tamanho} onChange={setTamanho} />
            </div>
            <div className="mt-6 rounded-2xl bg-v-soft px-4 py-3.5">
              <Estoque qty={estoque} verbose className="text-[13.5px]" />
              <p className="mt-1 text-[13px] text-v-muted">
                Estoque próprio · separação no mesmo dia para pedidos até 15h.
              </p>
            </div>
            <div ref={botoes} className="mt-6 flex flex-col gap-3">
              <div className="flex gap-3">
                <Quantidade value={qtd} max={Math.max(1, estoque)} onChange={setQtd} />
                <button className="btn-acc flex-1" disabled={!estoque} onClick={adicionar}>
                  <ShoppingBag className="h-[18px] w-[18px]" /> Adicionar à sacola
                </button>
              </div>
              <button
                className="btn-zap h-[52px] w-full"
                disabled={!estoque}
                onClick={comprarPeloWhatsApp}
              >
                <IconeWhatsApp /> Comprar pelo WhatsApp
              </button>
              <p className="text-center text-[12.5px] text-v-muted">
                Atendimento humano em minutos{v.partnerName ? ` · parceria ${v.partnerName}` : ""}
              </p>
            </div>
            <CompraSegura className="mt-6" />
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-[12.5px] text-v-muted">
              {[
                { I: Package, t: "Embalagem discreta" },
                { I: Truck, t: "Envio em 24h" },
                { I: RefreshCw, t: "Troca em 7 dias" },
              ].map(({ I, t }) => (
                <div key={t} className="rounded-xl border border-v-ink/10 px-2 py-3">
                  <I className="mx-auto mb-1.5 h-5 w-5 text-v-acc" strokeWidth={1.6} />
                  {t}
                </div>
              ))}
            </div>
            <div className="mt-6 border-t border-v-ink/10">
              <Sanfona title="Descrição" open>
                <p className="whitespace-pre-line">{p.description}</p>
              </Sanfona>
              {p.details.length > 0 && (
                <Sanfona title="Detalhes">
                  <ul className="space-y-1.5">
                    {p.details.map((d) => (
                      <li key={d} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-v-acc" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </Sanfona>
              )}
              <Sanfona title="Entrega e embalagem">
                <p>
                  Enviamos em caixa neutra, sem logotipo e sem descrição do conteúdo. Entrega por
                  motoboy em até 24h na capital e envio para todo o Brasil. Frete grátis acima de{" "}
                  {brl(settings.freeShippingFrom)}.
                </p>
              </Sanfona>
              <Sanfona title="Trocas">
                <p>
                  Vestuário pode ser trocado em até 7 dias, com etiqueta e sem uso. Por higiene,
                  peças íntimas, cosméticos abertos e itens de bem-estar só são trocados em caso de
                  defeito.
                </p>
              </Sanfona>
            </div>
          </div>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mx-auto max-w-[1280px] px-4 py-16 sm:py-20 lg:px-10">
          <TituloSecao eyebrow="Combina com" title="Você também vai gostar" />
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
            {relacionados.map((x, i) => (
              <Revelar key={x.id} delay={i * 70}>
                <CartaoProduto product={x} />
              </Revelar>
            ))}
          </div>
        </section>
      )}

      <div
        className={cx(
          "fixed inset-x-0 bottom-0 z-40 border-t border-v-ink/10 bg-v-bg/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-300 lg:hidden",
          barraVisivel ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-v-muted">
              {cor} · {tamanho}
            </p>
            <p className="text-[17px] font-bold tabular-nums">{brl(precoAtual(p) * qtd)}</p>
          </div>
          <button
            aria-label="Comprar pelo WhatsApp"
            className="btn-zap h-12 w-12 shrink-0 px-0"
            disabled={!estoque}
            onClick={comprarPeloWhatsApp}
          >
            <IconeWhatsApp />
          </button>
          <button className="btn-acc h-12 shrink-0 px-5" disabled={!estoque} onClick={adicionar}>
            <ShoppingBag className="h-[18px] w-[18px]" /> Adicionar
          </button>
        </div>
      </div>
    </div>
  );
}
