/** Seções do meio/fim da vitrine: categorias, produto em destaque, grade com filtros e confiança. */
import {
  Clock,
  Heart,
  MessageCircle,
  Package,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState, type ComponentType } from "react";
import type { Produto, Vitrine } from "../../catalogos/tipos";
import { BotaoWhatsApp, filtrarPorTexto } from "../../components/janelas";
import {
  caminhoProduto,
  CartaoProduto,
  FotoProduto,
  Gaveta,
  IconeWhatsApp,
  Revelar,
  TituloSecao,
} from "../../components/ui";
import { useLoja } from "../../estado/loja";
import { useCupomDaVitrine, useTempoRestante } from "../../components/promocao";
import { brl, cx, descontoPct, estoqueTotal, precoAtual } from "../../lib/formato";
import { href, navegar, type Rota } from "../../lib/rotas";

/** Atalhos por categoria (cartões altos na "noite", círculos no "glow"). */
export function Categorias({
  v,
  list,
  onPick,
}: {
  v: Vitrine;
  list: Produto[];
  onPick: (id: string) => void;
}) {
  const noite = v.style === "noite";
  const grupos = v.categories
    .map((c) => ({ ...c, items: list.filter((p) => p.category === c.id) }))
    .filter((c) => c.items.length);
  if (!grupos.length) return null;
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-10">
        <TituloSecao
          eyebrow="Categorias"
          title={noite ? "Escolha o seu desejo" : "Navegue por categoria"}
        />
      </div>
      <div className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 lg:mx-auto lg:max-w-[1280px] lg:px-10">
        {grupos.map((c, i) => (
          <button
            key={c.id}
            onClick={() => onPick(c.id)}
            className={cx(
              "group shrink-0 snap-start text-left",
              noite ? "w-[46vw] max-w-[230px]" : "w-[34vw] max-w-[170px]",
            )}
          >
            <Revelar delay={i * 60}>
              <div
                className={cx(
                  "relative overflow-hidden bg-v-soft",
                  noite
                    ? "aspect-[3/4] rounded-[22px]"
                    : "aspect-square rounded-full p-1.5 ring-2 ring-v-acc/20 transition group-hover:ring-v-acc",
                )}
              >
                <div className={cx("h-full w-full overflow-hidden", !noite && "rounded-full")}>
                  <FotoProduto
                    product={c.items[0]}
                    className="transition duration-700 group-hover:scale-110"
                  />
                </div>
                {noite && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                )}
                {noite && (
                  <p className="absolute bottom-3 left-4 right-4 font-v text-[24px] leading-tight text-white">
                    {c.name}
                  </p>
                )}
              </div>
              {!noite && <p className="mt-3 text-center text-[14.5px] font-semibold">{c.name}</p>}
              <p className={cx("text-[12.5px] text-v-muted", noite ? "mt-2" : "text-center")}>
                {c.items.length} {c.items.length === 1 ? "produto" : "produtos"}
              </p>
            </Revelar>
          </button>
        ))}
      </div>
    </section>
  );
}

/** Um produto em destaque: o de maior desconto (ou o mais caro com foto). */
export function ProdutoDestaque({ v, list }: { v: Vitrine; list: Produto[] }) {
  const { setQuick } = useLoja();
  const promo = [...list]
    .filter((p) => p.promoPrice)
    .sort((a, b) => descontoPct(b) - descontoPct(a))[0];
  const p =
    promo ??
    [...list].filter((x) => x.images?.length).sort((a, b) => precoAtual(b) - precoAtual(a))[0];
  if (!p) return null;
  const noite = v.style === "noite";
  const estoque = estoqueTotal(p);
  return (
    <section className="mx-auto max-w-[1280px] px-4 py-12 sm:py-16 lg:px-10">
      <Revelar
        className={cx(
          "grid overflow-hidden rounded-[32px] md:grid-cols-2",
          noite
            ? "bg-gradient-to-br from-v-acc/25 via-v-card to-v-card ring-1 ring-v-ink/10"
            : "bg-v-acc text-v-on",
        )}
      >
        <a
          href={href(caminhoProduto(v.slug, p.id))}
          className="relative block aspect-[5/4] overflow-hidden md:aspect-auto md:min-h-[460px]"
        >
          <div
            className={cx("absolute inset-0 animate-kenburns", !!p.images?.length && "bg-white")}
          >
            <FotoProduto product={p} view={p.images?.length ? 0 : 2} size={900} />
          </div>
        </a>
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <p
            className={cx(
              "mb-3 inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-semibold",
              noite ? "bg-v-acc text-v-on" : "bg-white/20",
            )}
          >
            <Tag className="h-3.5 w-3.5" />{" "}
            {promo ? "Maior desconto da vitrine" : "Destaque da vitrine"}
          </p>
          <h2 className="font-v text-[38px] font-medium leading-[1.04] sm:text-[48px]">{p.name}</h2>
          <p
            className={cx(
              "mt-3 max-w-[420px] text-[16px] leading-relaxed",
              noite ? "text-v-muted" : "opacity-85",
            )}
          >
            {p.description}
          </p>
          {!promo && (
            <p className="mt-2 text-[13.5px] opacity-75">
              {p.details
                .filter((d) => !d.startsWith("Siga"))
                .slice(0, 3)
                .join(" · ")}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="font-v text-[46px] leading-none">{brl(precoAtual(p))}</span>
            {p.promoPrice && (
              <span className="pb-1 text-[15px] line-through opacity-60">{brl(p.price)}</span>
            )}
            {p.promoPrice && (
              <span
                className={cx(
                  "mb-1 rounded-full px-2.5 py-1 text-[12px] font-bold",
                  noite ? "bg-v-ink text-v-bg" : "bg-white text-v-acc",
                )}
              >
                -{descontoPct(p)}%
              </span>
            )}
          </div>
          <p className="mt-3 text-[13.5px] opacity-80">
            {estoque <= 4 ? `Apenas ${estoque} em estoque` : "Pronta entrega"}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => setQuick(p)}
              className={cx(
                "btn h-[52px] px-8",
                noite ? "bg-v-acc text-v-on" : "bg-white text-v-acc",
              )}
            >
              <ShoppingBag className="h-4 w-4" /> Quero o meu
            </button>
            <a
              href={href(caminhoProduto(v.slug, p.id))}
              className={cx(
                "btn h-[52px] ring-1",
                noite ? "ring-v-ink/25 hover:bg-v-ink/10" : "ring-white/40 hover:bg-white/10",
              )}
            >
              Ver detalhes
            </a>
          </div>
        </div>
      </Revelar>
    </section>
  );
}

const ORDENS = [
  { id: "relevancia", label: "Relevância" },
  { id: "novidades", label: "Novidades" },
  { id: "menor", label: "Menor preço" },
  { id: "maior", label: "Maior preço" },
  { id: "ofertas", label: "Maiores descontos" },
];

const FAIXAS_PRECO = [
  { id: "ate50", label: "Até R$ 50", test: (n: number) => n <= 50 },
  { id: "50a150", label: "R$ 50 a R$ 150", test: (n: number) => n > 50 && n <= 150 },
  { id: "acima150", label: "Acima de R$ 150", test: (n: number) => n > 150 },
];

/** Grade de produtos com busca, categorias, filtros e ordenação (tudo guardado no endereço). */
export function Colecao({ v, list, route }: { v: Vitrine; list: Produto[]; route: Rota }) {
  const q = route.query;
  const categoria = q.get("categoria") ?? "";
  const busca = q.get("q") ?? "";
  const ordem = q.get("ordem") ?? "relevancia";
  const preco = q.get("preco") ?? "";
  const soOfertas = q.get("oferta") === "1";
  const [texto, setTexto] = useState(busca);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);

  const atualizar = (mudancas: Record<string, string>) => {
    const p = new URLSearchParams(q);
    p.delete("cupom");
    Object.entries(mudancas).forEach(([k, val]) => (val ? p.set(k, val) : p.delete(k)));
    const s = p.toString();
    navegar(`/v/${v.slug}${s ? "?" + s : ""}`);
  };

  const produtos = useMemo(() => {
    let r = filtrarPorTexto(
      list,
      busca,
      (p) => v.categories.find((c) => c.id === p.category)?.name ?? "",
    );
    if (categoria) r = r.filter((p) => p.category === categoria);
    if (preco) {
      const faixa = FAIXAS_PRECO.find((f) => f.id === preco);
      if (faixa) r = r.filter((p) => faixa.test(precoAtual(p)));
    }
    if (soOfertas || ordem === "ofertas") r = r.filter((p) => p.promoPrice);
    const ordenado = [...r];
    if (ordem === "menor") ordenado.sort((a, b) => precoAtual(a) - precoAtual(b));
    if (ordem === "maior") ordenado.sort((a, b) => precoAtual(b) - precoAtual(a));
    if (ordem === "novidades") ordenado.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    if (ordem === "ofertas") ordenado.sort((a, b) => descontoPct(b) - descontoPct(a));
    return ordenado;
  }, [list, busca, categoria, preco, soOfertas, ordem, v.categories]);

  const qtdFiltros = [preco, soOfertas].filter(Boolean).length;

  return (
    <section id="colecao" className="scroll-mt-[60px] pb-16 pt-4 lg:scroll-mt-[68px]">
      <div className="sticky top-[60px] z-30 border-y border-v-ink/10 bg-v-bg/95 backdrop-blur-md lg:top-[68px]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-3 lg:px-10">
          <div className="flex items-center gap-2">
            <form
              className="relative flex-1"
              onSubmit={(e) => {
                e.preventDefault();
                atualizar({ q: texto.trim() });
              }}
            >
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-v-muted" />
              <input
                value={texto}
                onChange={(e) => {
                  setTexto(e.target.value);
                  if (!e.target.value) atualizar({ q: "" });
                }}
                placeholder="Buscar"
                aria-label="Buscar nesta vitrine"
                className="field h-11 rounded-full pl-10 pr-10"
              />
              {texto && (
                <button
                  type="button"
                  aria-label="Limpar busca"
                  onClick={() => {
                    setTexto("");
                    atualizar({ q: "" });
                  }}
                  className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-v-muted"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </form>
            <button
              onClick={() => setFiltrosAbertos(true)}
              className="relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-v-ink/15 bg-v-card px-4 text-[14px] font-semibold"
            >
              <SlidersHorizontal className="h-4 w-4" />{" "}
              <span className="hidden sm:inline">Filtros</span>
              {qtdFiltros > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-v-acc px-1 text-[11px] text-v-on">
                  {qtdFiltros}
                </span>
              )}
            </button>
            <select
              value={ordem}
              onChange={(e) =>
                atualizar({ ordem: e.target.value === "relevancia" ? "" : e.target.value })
              }
              aria-label="Ordenar"
              className="h-11 max-w-[150px] rounded-full border border-v-ink/15 bg-v-card pl-3 pr-8 text-[14px] font-semibold text-v-ink outline-none sm:max-w-none"
            >
              {ORDENS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
            {[
              { id: "", name: "Tudo" },
              ...v.categories.filter((c) => list.some((p) => p.category === c.id)),
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => atualizar({ categoria: c.id })}
                className={cx(
                  "h-9 shrink-0 rounded-full px-4 text-[13.5px] font-semibold transition",
                  categoria === c.id
                    ? "bg-v-acc text-v-on"
                    : "bg-v-soft text-v-ink hover:bg-v-ink/10",
                )}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-4 pt-8 lg:px-10">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="h-display text-[30px] sm:text-[40px]">
            {busca
              ? `“${busca}”`
              : categoria
                ? v.categories.find((c) => c.id === categoria)?.name
                : "Toda a vitrine"}
          </h2>
          <p className="text-[13.5px] text-v-muted">
            {produtos.length} {produtos.length === 1 ? "produto" : "produtos"}
          </p>
        </div>
        {produtos.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
            {produtos.map((p, i) => (
              <Revelar key={p.id} delay={(i % 4) * 70}>
                <CartaoProduto product={p} />
              </Revelar>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-v-soft px-6 py-16 text-center">
            <p className="h-display text-[30px]">Nada por aqui… ainda</p>
            <p className="mx-auto mt-2 max-w-[340px] text-[15px] text-v-muted">
              Nenhum produto combina com esses filtros. Fale com a gente: podemos ter a peça no
              estoque.
            </p>
            <button
              onClick={() => {
                setTexto("");
                navegar(`/v/${v.slug}`);
              }}
              className="btn-dark mt-6"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      <Gaveta
        open={filtrosAbertos}
        onClose={() => setFiltrosAbertos(false)}
        side="bottom"
        label="Filtros"
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-v-ink/15 sm:hidden" />
        <div className="flex items-center justify-between px-5 pb-2 pt-3">
          <p className="font-v text-[26px]">Filtros</p>
          <button
            onClick={() => atualizar({ preco: "", oferta: "" })}
            className="text-[14px] font-semibold text-v-acc"
          >
            Limpar
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-3">
          <div className="space-y-7">
            <div>
              <p className="mb-3 text-[13px] font-semibold text-v-muted">Preço</p>
              <div className="flex flex-wrap gap-2">
                {FAIXAS_PRECO.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => atualizar({ preco: preco === f.id ? "" : f.id })}
                    className={cx(
                      "h-10 rounded-full border px-4 text-[14px]",
                      preco === f.id
                        ? "border-v-ink bg-v-ink text-v-bg"
                        : "border-v-ink/15 bg-v-card",
                    )}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
            <label className="flex cursor-pointer items-center justify-between gap-3 text-[14.5px]">
              Somente ofertas
              <button
                role="switch"
                aria-checked={soOfertas}
                onClick={() => atualizar({ oferta: soOfertas ? "" : "1" })}
                className={cx(
                  "relative h-7 w-12 shrink-0 rounded-full transition",
                  soOfertas ? "bg-v-acc" : "bg-v-ink/15",
                )}
              >
                <span
                  className={cx(
                    "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all",
                    soOfertas ? "left-6" : "left-1",
                  )}
                />
              </button>
            </label>
          </div>
        </div>
        <div className="border-t border-v-ink/10 px-5 pb-6 pt-4">
          <button className="btn-acc w-full" onClick={() => setFiltrosAbertos(false)}>
            Ver {produtos.length} produtos
          </button>
        </div>
      </Gaveta>
    </section>
  );
}

/** Quatro selos de confiança (textos mudam para vitrines +18). */
export function Garantias({ v }: { v: Vitrine }) {
  const itens: { icon: LucideIcon; t: string; d: string }[] = v.adult
    ? [
        {
          icon: Package,
          t: "Embalagem discreta",
          d: "Caixa neutra, sem logotipo ou descrição do conteúdo.",
        },
        {
          icon: MessageCircle,
          t: "Atendimento sigiloso",
          d: "Tire dúvidas de tamanho e uso com uma pessoa real.",
        },
        {
          icon: Heart,
          t: "Curadoria exclusiva",
          d: "Peças que fogem do comum, com rendas e acabamentos premium.",
        },
        { icon: Truck, t: "Pronta entrega", d: "Estoque próprio e envio em até 24h." },
      ]
    : [
        { icon: Sparkles, t: "Produtos selecionados", d: "Marcas e importados escolhidos a dedo." },
        {
          icon: Tag,
          t: "Promoções quinzenais",
          d: "Novas ofertas a cada 15 dias, com cupom de parceira.",
        },
        { icon: Truck, t: "Pronta entrega", d: "Separação no mesmo dia, envio rápido." },
        {
          icon: MessageCircle,
          t: "Atendimento humano",
          d: "Feche o pedido em uma conversa no WhatsApp.",
        },
      ];
  return (
    <section className="border-y border-v-ink/10 bg-v-soft/60 py-12">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-4 gap-y-8 px-4 lg:grid-cols-4 lg:px-10">
        {itens.map(({ icon: Icone, t, d }, i) => (
          <Revelar key={t} delay={i * 80} className="flex flex-col gap-3 sm:flex-row sm:gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-v-card text-v-acc shadow-sm">
              <Icone className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <div>
              <p className="text-[15px] font-semibold">{t}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-v-muted">{d}</p>
            </div>
          </Revelar>
        ))}
      </div>
    </section>
  );
}

/** "Como comprar" em 3 passos. */
export function ComoComprar({ v }: { v: Vitrine }) {
  const passos: { icon: ComponentType<{ className?: string }>; t: string; d: string }[] = [
    { icon: Heart, t: "Escolha", d: "Veja tamanhos, cores e o que está em estoque." },
    { icon: ShoppingBag, t: "Monte a sacola", d: "Ajuste quantidades e aplique o cupom." },
    {
      icon: IconeWhatsApp,
      t: "Finalize no WhatsApp",
      d: "O pedido chega organizado e a loja confirma frete e pagamento.",
    },
  ];
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-4 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:px-10">
        <Revelar>
          <p className="eyebrow mb-2">Como comprar</p>
          <h2 className="h-display text-[34px] sm:text-[44px]">Da vitrine para uma conversa</h2>
          <p className="mt-4 max-w-[420px] text-[16px] leading-relaxed text-v-muted">
            Sem cadastro e sem formulários longos. Você escolhe aqui e conclui com atendimento
            humano, no app que já usa todos os dias.
          </p>
          <BotaoWhatsApp label="Falar com a loja agora" vitrineId={v.id} className="mt-7" />
        </Revelar>
        <ol className="grid gap-3 sm:grid-cols-3">
          {passos.map(({ icon: Icone, t, d }, i) => (
            <Revelar
              key={t}
              as="li"
              delay={i * 100}
              className="relative rounded-3xl bg-v-card p-5 ring-1 ring-v-ink/5"
            >
              <span className="absolute right-5 top-3 font-v text-[46px] leading-none text-v-acc/25">
                {i + 1}
              </span>
              <span
                className={cx(
                  "grid h-11 w-11 place-items-center rounded-full",
                  i === 2 ? "bg-zap-500 text-white" : "bg-v-soft text-v-acc",
                )}
              >
                <Icone className="h-5 w-5" />
              </span>
              <p className="mt-5 text-[16px] font-semibold">{t}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-v-muted">{d}</p>
            </Revelar>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Ofertas em foco: produtos com desconto (ou com o preço do cupom) logo no começo da vitrine. */
export function OfertasEmFoco({ v, list }: { v: Vitrine; list: Produto[] }) {
  const { cupom } = useCupomDaVitrine(v);
  const tempo = useTempoRestante(v.campaignEnd);
  const comPromo = list.filter((p) => p.promoPrice).sort((a, b) => descontoPct(b) - descontoPct(a));
  const resto = list
    .filter((p) => !p.promoPrice && estoqueTotal(p) > 0)
    .sort(
      (a, b) =>
        Number(!!b.images?.length) - Number(!!a.images?.length) || precoAtual(b) - precoAtual(a),
    );
  const itens = [...comPromo, ...(cupom ? resto : [])].slice(0, 10);
  if (itens.length < 3) return null;
  const maior = Math.max(cupom?.discountPct ?? 0, ...comPromo.map(descontoPct));
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-end justify-between gap-3 px-4 lg:px-10">
        <Revelar>
          <p className="eyebrow flex items-center gap-2">
            <Tag className="h-4 w-4" /> Ofertas em foco
          </p>
          <h2 className="h-display mt-1 text-[34px] sm:text-[44px]">
            Até <span className="texto-brilho">{maior}% OFF</span> nesta vitrine
          </h2>
          {cupom && (
            <p className="mt-1 text-[14.5px] text-v-muted">
              Os preços com o cupom <b className="text-v-ink">{cupom.code}</b> já aparecem em cada
              produto.
            </p>
          )}
        </Revelar>
        {tempo && !tempo.acabou && (
          <p className="inline-flex items-center gap-2 rounded-full bg-v-acc px-4 py-2 text-[13px] font-semibold tabular-nums text-v-on shadow-[0_10px_24px_-12px_rgb(var(--v-acc))]">
            <Clock className="h-4 w-4" /> Termina em {tempo.d}d {String(tempo.h).padStart(2, "0")}h{" "}
            {String(tempo.m).padStart(2, "0")}m
          </p>
        )}
      </div>
      <div className="no-scrollbar mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 sm:gap-4 lg:mx-auto lg:max-w-[1280px] lg:px-10">
        {itens.map((p, i) => (
          <Revelar
            key={p.id}
            delay={(i % 5) * 70}
            className="w-[46vw] max-w-[250px] shrink-0 snap-start"
          >
            <CartaoProduto product={p} />
          </Revelar>
        ))}
      </div>
    </section>
  );
}
