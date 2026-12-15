/** Peças pequenas reaproveitadas em toda a loja. */
import { Check, Heart, Minus, Plus, Truck, X } from "lucide-react";
import { Fragment, useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import type { Produto } from "../catalogos/tipos";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, cx, descontoPct, disponibilidade, estoqueTotal } from "../lib/formato";
import { href } from "../lib/rotas";
import { ehEscura } from "../lib/tema";
import { DesenhoProduto } from "./arte/desenhos";
import { PrecoComCupom } from "./promocao";

export function Logo({ className, sub = true }: { className?: string; sub?: boolean }) {
  return (
    <span className={cx("inline-flex items-baseline gap-1.5 leading-none", className)}>
      <span className="font-display text-[30px] font-semibold tracking-tight text-v-ink">Élia</span>
      {sub && <span className="text-[11px] font-medium text-v-muted">moda íntima & beleza</span>}
    </span>
  );
}

export function IconeWhatsApp({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.5c0 .3-.1.6-.5.8-.6.3-1.4.4-2.3.1-2.2-.8-4-2.6-4.8-4.8-.3-.9-.2-1.8.1-2.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Pede a foto do fornecedor (VTEX) já no tamanho certo. */
const fotoRedimensionada = (url: string, tam = 600) =>
  url.replace(/\/arquivos\/ids\/(\d+)\//, `/arquivos/ids/$1-${tam}-${tam}/`);
const ehUrl = (s: string) => /^https?:/.test(s);

/** Foto do produto; sem foto, mostra o desenho (campo "art"); sem desenho, a inicial. */
export function FotoProduto({
  product,
  color,
  view = 0,
  className,
  size = 600,
}: {
  product: Produto;
  color?: string;
  view?: number;
  className?: string;
  size?: number;
}) {
  const fotos = product.images ?? [];
  const foto = fotos.length ? fotos[Math.min(view, fotos.length - 1)] : undefined;
  // 0 = tenta a versão redimensionada, 1 = tenta a original, 2 = desiste
  const [tentativa, setTentativa] = useState(0);
  useEffect(() => setTentativa(0), [foto]);

  if (foto && tentativa < 2) {
    const externa = ehUrl(foto);
    const src = externa && tentativa === 0 ? fotoRedimensionada(foto, size) : foto;
    return (
      <div className={cx("h-full w-full", externa && "bg-white", className)}>
        <img
          src={src}
          alt={product.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setTentativa((t) => (externa && t === 0 ? 1 : 2))}
          className={cx(
            "block h-full w-full",
            externa ? "object-contain p-[6%]" : "object-cover",
            view === 1 && fotos.length === 1 && "scale-[1.6]",
          )}
        />
      </div>
    );
  }
  if (product.art) {
    return (
      <DesenhoProduto
        kind={product.art}
        label={product.artLabel}
        brand={product.artBrand}
        color={color ?? product.colors[0]?.hex ?? "#C79F84"}
        bg={product.bg ?? "#EFE6DD"}
        view={view}
        title={product.name}
        className={cx("block h-full w-full", className)}
      />
    );
  }
  return (
    <div className={cx("grid h-full w-full place-items-center bg-v-soft", className)}>
      <span className="font-v text-[56px] text-v-acc/60">{product.name.charAt(0)}</span>
    </div>
  );
}

/** Quais "vistas" a galeria mostra (fotos ou ângulos do desenho). */
export const vistasDoProduto = (p: Produto) => {
  const n = p.images?.length ?? 0;
  if (n === 0) return p.art ? [0, 1, 2] : [0];
  return [0, 1, 2].slice(0, Math.min(3, n));
};

export function Preco({ product, size = "md" }: { product: Produto; size?: "sm" | "md" | "lg" }) {
  const promo = product.promoPrice;
  const grande = size === "lg";
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span
        className={cx(
          "font-bold tabular-nums",
          grande ? "text-[28px]" : size === "sm" ? "text-[14px]" : "text-[15px] sm:text-[16px]",
          promo ? "text-v-acc" : "text-v-ink",
        )}
      >
        {brl(promo ?? product.price)}
      </span>
      {promo && (
        <span
          className={cx(
            "tabular-nums text-v-muted line-through",
            grande ? "text-[16px]" : "text-[12.5px]",
          )}
        >
          {brl(product.price)}
        </span>
      )}
    </div>
  );
}

export function Selos({ product, className }: { product: Produto; className?: string }) {
  const estoque = estoqueTotal(product);
  const selos: { label: string; cls: string }[] = [];
  if (product.badges.includes("novidade"))
    selos.push({ label: "Novidade", cls: "bg-white text-[#151112]" });
  if (product.promoPrice)
    selos.push({ label: `-${descontoPct(product)}% OFF`, cls: "selo-oferta text-v-on" });
  if (product.badges.includes("combo"))
    selos.push({ label: "Combo", cls: "bg-[#151112] text-white" });
  if (estoque > 0 && estoque <= 4)
    selos.push({ label: "Últimas unidades", cls: "bg-[#F6E2C8] text-[#7A4A12]" });
  if (!selos.length) return null;
  return (
    <div className={cx("flex flex-wrap gap-1.5", className)}>
      {selos.map((s) => (
        <span
          key={s.label}
          className={cx("rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm", s.cls)}
        >
          {s.label}
        </span>
      ))}
    </div>
  );
}

export function Estoque({
  qty,
  className,
  verbose = false,
}: {
  qty: number;
  className?: string;
  verbose?: boolean;
}) {
  const info = {
    disponivel: {
      dot: "bg-zap-500",
      text: verbose ? `Em estoque — ${qty} unidades para pronta entrega` : "Pronta entrega",
    },
    ultimas: {
      dot: "bg-[#E0952F]",
      text: verbose ? `Últimas unidades — restam ${qty}` : "Últimas unidades",
    },
    esgotado: { dot: "bg-v-muted/50", text: "Esgotado" },
  }[disponibilidade(qty)];
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 text-[12px] font-medium text-v-muted",
        className,
      )}
    >
      <span className={cx("h-2 w-2 shrink-0 rounded-full", info.dot)} />
      {info.text}
    </span>
  );
}

export function BotaoFavorito({ id, className }: { id: string; className?: string }) {
  const { isFavorite, toggleFavorite } = useLoja();
  const ativo = isFavorite(id);
  return (
    <button
      type="button"
      aria-label={ativo ? "Remover dos favoritos" : "Salvar nos favoritos"}
      aria-pressed={ativo}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
      }}
      className={cx(
        "grid h-10 w-10 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-105",
        className,
      )}
    >
      <Heart
        key={String(ativo)}
        className={cx(
          "h-[18px] w-[18px] transition",
          ativo ? "animate-pop fill-[rgb(var(--v-acc))] text-v-acc" : "text-[#151112]",
        )}
        strokeWidth={1.8}
      />
    </button>
  );
}

export function Quantidade({
  value,
  max,
  onChange,
  small = false,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  small?: boolean;
}) {
  const tam = small ? "h-9 w-9" : "h-12 w-12";
  return (
    <div
      className={cx(
        "inline-flex items-center rounded-full border border-v-ink/15 bg-v-card",
        small ? "h-9" : "h-12",
      )}
    >
      <button
        type="button"
        aria-label="Diminuir quantidade"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={cx("grid place-items-center rounded-full text-v-ink disabled:opacity-30", tam)}
      >
        <Minus className="h-4 w-4" />
      </button>
      <span
        className={cx(
          "min-w-[28px] text-center font-semibold tabular-nums",
          small ? "text-[14px]" : "text-[16px]",
        )}
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={cx("grid place-items-center rounded-full text-v-ink disabled:opacity-30", tam)}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function TituloSecao({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("mb-6 flex items-end justify-between gap-4 sm:mb-8", className)}>
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="h-display text-[32px] sm:text-[44px]">{title}</h2>
      </div>
      {action}
    </div>
  );
}

/** Mostra um texto no estilo do WhatsApp (*negrito* e _itálico_). */
export function TextoWhatsApp({ text }: { text: string }) {
  return (
    <>
      {text.split("\n").map((linha, i) => (
        <span key={i} className="block min-h-[1em]">
          {linha
            .split(/(\*[^*]+\*|_[^_]+_)/g)
            .map((parte, j) =>
              parte.length > 2 && parte.startsWith("*") && parte.endsWith("*") ? (
                <strong key={j}>{parte.slice(1, -1)}</strong>
              ) : parte.length > 2 && parte.startsWith("_") && parte.endsWith("_") ? (
                <em key={j}>{parte.slice(1, -1)}</em>
              ) : (
                <Fragment key={j}>{parte}</Fragment>
              ),
            )}
        </span>
      ))}
    </>
  );
}

/** Aparece suavemente quando entra na tela. */
export function Revelar({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisivel(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisivel(true);
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <Tag
      ref={ref}
      className={cx("reveal", visivel && "in", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

export const caminhoProduto = (slugVitrine: string | undefined, id: string) =>
  `/v/${slugVitrine ?? "loja"}/p/${id}`;

export function CartaoProduto({ product, className }: { product: Produto; className?: string }) {
  const { setQuick } = useLoja();
  const { vitrineById } = useCatalogo();
  const vitrine = vitrineById(product.vitrineId);
  const estoque = estoqueTotal(product);
  const glow = vitrine?.style === "glow";
  const link = href(caminhoProduto(vitrine?.slug, product.id));
  const temSegundaVista =
    (product.images?.length ?? 0) > 1 || (!product.images?.length && !!product.art);
  return (
    <article
      className={cx(
        "group relative flex flex-col",
        !glow &&
          "rounded-[22px] p-1.5 pb-2 transition duration-500 hover:-translate-y-1 hover:bg-v-card/60",
        glow &&
          "rounded-[26px] bg-v-card p-2 pb-3 shadow-[0_10px_30px_-18px_rgb(var(--v-acc)/.45)] transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgb(var(--v-acc)/.55)]",
        className,
      )}
    >
      <a
        href={link}
        className={cx(
          "relative block overflow-hidden bg-v-soft",
          glow ? "rounded-[20px]" : "rounded-2xl ring-1 ring-white/5",
        )}
        aria-label={product.name}
      >
        <div className="aspect-[4/5]">
          <FotoProduto
            product={product}
            className="transition duration-700 group-hover:scale-[1.05]"
          />
          {temSegundaVista && (
            <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-500 lg:group-hover:opacity-100">
              <FotoProduto product={product} view={product.images?.length ? 1 : 2} />
            </div>
          )}
          {!glow && (
            <div className="pointer-events-none absolute inset-0 opacity-0 shadow-[inset_0_0_0_1px_rgb(var(--v-acc)/.6),inset_0_-60px_80px_-40px_rgb(var(--v-acc)/.5)] transition duration-500 group-hover:opacity-100" />
          )}
        </div>
        <Selos product={product} className="absolute left-2.5 top-2.5 max-w-[75%]" />
      </a>
      <BotaoFavorito
        id={product.id}
        className={cx("absolute top-2.5", glow ? "right-4 top-4" : "right-2.5")}
      />
      <div className={cx("flex flex-1 flex-col pt-3", glow && "px-1.5")}>
        <a
          href={link}
          className="text-[14px] font-medium leading-snug text-v-ink hover:text-v-acc sm:text-[15px]"
        >
          {product.name}
        </a>
        <p className="mt-0.5 hidden truncate text-[13px] text-v-muted sm:block">
          {product.shortDescription}
        </p>
        <div className="mt-1.5">
          <Preco product={product} />
        </div>
        <PrecoComCupom product={product} className="mt-1.5 self-start" />
        <Estoque qty={estoque} className="mt-1" />
        <button
          type="button"
          onClick={() => setQuick(product)}
          disabled={estoque === 0}
          className={cx(
            "mt-3 inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-full text-[14px] font-semibold transition active:scale-[.98] disabled:opacity-40",
            glow
              ? "bg-v-soft text-v-ink hover:bg-v-acc hover:text-v-on"
              : "border border-v-ink/15 text-v-ink hover:border-v-acc hover:bg-v-acc hover:text-v-on",
          )}
        >
          <Plus className="h-4 w-4" /> Adicionar
        </button>
      </div>
    </article>
  );
}

export function EscolhaCor({
  product,
  value,
  onChange,
}: {
  product: Produto;
  value: string;
  onChange: (c: string) => void;
}) {
  return (
    <div>
      <p className="mb-2.5 text-[14px] text-v-muted">
        Cor: <span className="font-semibold text-v-ink">{value}</span>
      </p>
      <div className="flex flex-wrap gap-2.5">
        {product.colors.map((c) => {
          const ativa = c.name === value;
          return (
            <button
              key={c.name}
              type="button"
              onClick={() => onChange(c.name)}
              aria-label={c.name}
              aria-pressed={ativa}
              className={cx(
                "grid h-11 w-11 place-items-center rounded-full border-2 transition",
                ativa ? "border-v-ink" : "border-transparent hover:border-v-ink/30",
              )}
            >
              <span
                className="grid h-8 w-8 place-items-center rounded-full ring-1 ring-black/10"
                style={{ background: c.hex }}
              >
                {ativa && (
                  <Check
                    className={cx("h-4 w-4", ehEscura(c.hex) ? "text-white" : "text-[#151112]")}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function EscolhaTamanho({
  product,
  value,
  onChange,
}: {
  product: Produto;
  value: string;
  onChange: (t: string) => void;
}) {
  const opcoes = Object.entries(product.stock);
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <p className="text-[14px] text-v-muted">
          {opcoes.length === 1 ? "Versão" : "Tamanho"}:{" "}
          <span className="font-semibold text-v-ink">{value || "selecione"}</span>
        </p>
        {opcoes.length > 1 && /^(PP|P|M|G|GG|XG)/.test(opcoes[0][0]) && (
          <span className="text-[13px] text-v-muted underline underline-offset-2">
            Guia de medidas
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {opcoes.map(([tam, qtd]) => {
          const ativo = tam === value;
          const esgotado = qtd <= 0;
          return (
            <button
              key={tam}
              type="button"
              disabled={esgotado}
              onClick={() => onChange(tam)}
              aria-pressed={ativo}
              className={cx(
                "relative h-12 min-w-[52px] rounded-xl border px-4 text-[14px] font-semibold transition",
                ativo
                  ? "border-v-ink bg-v-ink text-v-bg"
                  : "border-v-ink/15 bg-v-card text-v-ink hover:border-v-ink",
                esgotado &&
                  "cursor-not-allowed border-dashed bg-transparent opacity-40 line-through",
              )}
            >
              {tam}
              {!esgotado && qtd <= 2 && !ativo && (
                <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[rgb(var(--v-bg))] bg-[#E0952F]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Tamanho com mais estoque (pré-selecionado). */
export const tamanhoPadrao = (p: Produto) =>
  Object.entries(p.stock)
    .filter(([, q]) => q > 0)
    .sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";

export function useTravaRolagem(ativo: boolean) {
  useEffect(() => {
    if (!ativo) return;
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, [ativo]);
}

export function useTeclaEsc(ativo: boolean, fechar: () => void) {
  useEffect(() => {
    if (!ativo) return;
    const fn = (e: KeyboardEvent) => e.key === "Escape" && fechar();
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [ativo, fechar]);
}

/** Painel deslizante (direita, esquerda ou de baixo). */
export function Gaveta({
  open,
  onClose,
  side = "right",
  children,
  label,
  className,
}: {
  open: boolean;
  onClose: () => void;
  side?: "right" | "left" | "bottom";
  children: ReactNode;
  label: string;
  className?: string;
}) {
  useTravaRolagem(open);
  useTeclaEsc(open, onClose);
  if (!open) return null;
  const posicao = {
    right: "right-0 top-0 h-full w-full max-w-[440px] animate-slideIn",
    left: "left-0 top-0 h-full w-[86%] max-w-[340px] animate-slideLeft",
    bottom:
      "bottom-0 left-0 right-0 max-h-[92vh] rounded-t-[28px] animate-slideUp sm:bottom-auto sm:left-1/2 sm:right-auto sm:top-1/2 sm:w-[520px] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[28px] sm:animate-fadeIn",
  }[side];
  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label={label}>
      <button
        aria-label="Fechar"
        className="absolute inset-0 h-full w-full cursor-default bg-black/55 backdrop-blur-[2px] animate-fadeIn"
        onClick={onClose}
      />
      <div
        className={cx(
          "absolute flex flex-col overflow-hidden bg-v-bg text-v-ink shadow-2xl",
          posicao,
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function BotaoFechar({ onClick, className }: { onClick: () => void; className?: string }) {
  return (
    <button
      aria-label="Fechar"
      onClick={onClick}
      className={cx("grid h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5", className)}
    >
      <X className="h-5 w-5" />
    </button>
  );
}

export function BarraFrete() {
  const { totals } = useLoja();
  const { settings } = useCatalogo();
  const falta = settings.freeShippingFrom - totals.total;
  const pct = Math.min(100, (totals.total / settings.freeShippingFrom) * 100);
  return (
    <div className="rounded-2xl bg-v-soft px-4 py-3">
      <p className="flex items-center gap-2 text-[13px] text-v-muted">
        <Truck className="h-4 w-4 text-v-acc" />
        {falta > 0 ? (
          <>
            Faltam <b className="text-v-ink">{brl(falta)}</b> para frete grátis
          </>
        ) : (
          <b className="text-v-ink">Você ganhou frete grátis!</b>
        )}
      </p>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-v-ink/10">
        <div
          className="h-full rounded-full bg-v-acc transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
