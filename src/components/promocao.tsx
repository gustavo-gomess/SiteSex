/** Peças que deixam a promoção sempre à vista: preço com cupom, faixa do topo e cupom flutuante. */
import { Check, Clock, Sparkles, Tag, Truck, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Cupom, Produto, Vitrine } from "../catalogos/tipos";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, cx, precoAtual } from "../lib/formato";
import { cupomVale } from "../lib/pedido";

/** O cupom que vale para o produto: o já ativado ou o da campanha da vitrine. */
export function useCupomDoProduto(p: Produto): { cupom: Cupom; ativo: boolean } | null {
  const { coupon } = useLoja();
  const { vitrineById, couponByCode } = useCatalogo();
  if (coupon && cupomVale(coupon, p)) return { cupom: coupon, ativo: true };
  const v = vitrineById(p.vitrineId);
  const cupom = v?.couponCode ? couponByCode(v.couponCode) : undefined;
  return cupom ? { cupom, ativo: false } : null;
}

/** Cupom da campanha da vitrine (se houver) e se já está ativo. */
export function useCupomDaVitrine(v?: Vitrine) {
  const { couponByCode } = useCatalogo();
  const { coupon } = useLoja();
  const cupom = v?.couponCode ? couponByCode(v.couponCode) : undefined;
  return { cupom, ativo: !!cupom && coupon?.code === cupom.code };
}

/** Tempo restante até o fim da campanha (atualiza a cada segundo). */
export function useTempoRestante(data?: string) {
  const [agora, setAgora] = useState(() => Date.now());
  useEffect(() => {
    if (!data) return;
    const t = setInterval(() => setAgora(Date.now()), 1000);
    return () => clearInterval(t);
  }, [data]);
  if (!data) return null;
  const fim = new Date(data + "T23:59:59").getTime();
  const ms = Math.max(0, fim - agora);
  return {
    acabou: ms === 0,
    d: Math.floor(ms / 864e5),
    h: Math.floor(ms / 36e5) % 24,
    m: Math.floor(ms / 6e4) % 60,
    s: Math.floor(ms / 1e3) % 60,
  };
}

const dois = (n: number) => String(n).padStart(2, "0");

/** "R$ 101,91 com CAROL15" — aparece em todo cartão e na página do produto. */
export function PrecoComCupom({
  product,
  grande = false,
  className,
}: {
  product: Produto;
  grande?: boolean;
  className?: string;
}) {
  const info = useCupomDoProduto(product);
  if (!info) return null;
  // Mesma conta da sacola: desconto arredondado em centavos.
  const preco = precoAtual(product);
  const valor = preco - Math.round(preco * info.cupom.discountPct) / 100;
  return (
    <p
      className={cx(
        "inline-flex max-w-full items-center gap-1.5 rounded-full bg-v-acc/12 font-semibold text-v-acc ring-1 ring-v-acc/20",
        grande ? "px-3.5 py-2 text-[14px]" : "px-2.5 py-1 text-[12px]",
        className,
      )}
    >
      {info.ativo ? (
        <Check className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <Tag className="h-3.5 w-3.5 shrink-0" />
      )}
      <span className="truncate">
        <b className="tabular-nums">{brl(valor)}</b>{" "}
        {info.ativo ? (
          "com seu cupom"
        ) : grande ? (
          `com o cupom ${info.cupom.code}`
        ) : (
          <>
            com <span className="sm:hidden">cupom</span>
            <span className="hidden sm:inline">{info.cupom.code}</span>
          </>
        )}
      </span>
    </p>
  );
}

/** Faixa do topo: oferta da campanha + contagem + frete grátis. Sempre a primeira coisa da página. */
export function FaixaPromocao({ vitrine }: { vitrine?: Vitrine }) {
  const { settings } = useCatalogo();
  const { applyCoupon } = useLoja();
  const { cupom, ativo } = useCupomDaVitrine(vitrine);
  const tempo = useTempoRestante(vitrine?.campaignEnd);
  return (
    <div className="faixa-promo relative overflow-hidden text-v-on">
      <div className="pointer-events-none absolute inset-0 shine animate-shimmer opacity-60" />
      <div className="relative mx-auto flex min-h-10 max-w-[1280px] items-center justify-center gap-x-4 gap-y-1 px-4 py-1.5 text-[12.5px] font-medium lg:justify-between lg:px-10">
        {cupom ? (
          <p className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>
              <b className="font-bold">{cupom.discountPct}% OFF</b> com o cupom{" "}
              <b className="rounded bg-white/20 px-1.5 py-0.5 font-mono tracking-wide">
                {cupom.code}
              </b>
            </span>
            {ativo ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-white/25 px-2 py-0.5 text-[11.5px] font-semibold">
                <Check className="h-3 w-3" /> ativo
              </span>
            ) : (
              <button
                onClick={() => applyCoupon(cupom.code)}
                className="rounded-full bg-white px-2.5 py-0.5 text-[11.5px] font-bold text-v-acc transition hover:scale-105"
              >
                Ativar
              </button>
            )}
          </p>
        ) : (
          <p className="flex items-center gap-2">
            <Truck className="h-3.5 w-3.5" /> Frete grátis acima de {brl(settings.freeShippingFrom)}
          </p>
        )}
        {tempo && !tempo.acabou && (
          <p className="hidden items-center gap-1.5 tabular-nums sm:flex">
            <Clock className="h-3.5 w-3.5" /> Termina em{" "}
            <b>
              {tempo.d > 0 && `${tempo.d}d `}
              {dois(tempo.h)}:{dois(tempo.m)}:{dois(tempo.s)}
            </b>
          </p>
        )}
        {cupom && (
          <p className="hidden items-center gap-2 lg:flex">
            <Truck className="h-3.5 w-3.5" /> Frete grátis acima de {brl(settings.freeShippingFrom)}
          </p>
        )}
      </div>
    </div>
  );
}

/** Cupom que acompanha a cliente pela página (canto inferior esquerdo). */
export function CupomFlutuante({ vitrine }: { vitrine?: Vitrine }) {
  const { applyCoupon } = useLoja();
  const { cupom, ativo } = useCupomDaVitrine(vitrine);
  const [fechado, setFechado] = useState(false);
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const fn = () => setVisivel(window.scrollY > 500);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  if (!cupom || fechado) return null;
  return (
    <div
      className={cx(
        "fixed bottom-[84px] left-4 z-40 transition-all duration-500 lg:bottom-6 lg:left-[296px]",
        visivel ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      {ativo ? (
        <div className="flex items-center gap-2 rounded-full bg-v-card py-2 pl-3 pr-4 text-[13px] font-semibold shadow-[0_12px_30px_-12px_rgb(var(--v-acc)/.6)] ring-1 ring-v-acc/25">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-v-acc text-v-on">
            <Check className="h-3.5 w-3.5" />
          </span>
          {cupom.discountPct}% OFF ativo
        </div>
      ) : (
        <div className="relative flex items-center gap-1 rounded-full bg-v-acc p-1 pl-4 text-v-on shadow-[0_14px_34px_-10px_rgb(var(--v-acc)/.8)]">
          <span className="absolute inset-0 animate-ping rounded-full bg-v-acc opacity-20 motion-reduce:hidden" />
          <Tag className="relative h-4 w-4" />
          <button
            onClick={() => applyCoupon(cupom.code)}
            className="relative px-2 py-1.5 text-[13.5px] font-bold"
          >
            Ganhe {cupom.discountPct}% OFF
          </button>
          <button
            aria-label="Fechar"
            onClick={() => setFechado(true)}
            className="relative grid h-8 w-8 place-items-center rounded-full bg-black/15"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
