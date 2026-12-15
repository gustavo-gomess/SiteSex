/** Página da sacola com a "finalização rápida" (dados que vão junto na mensagem). */
import { ArrowLeft, Lock, Package } from "lucide-react";
import { BarraFrete, IconeWhatsApp } from "../components/ui";
import { CampoCupom, ItemDaSacola, SacolaVazia, useFinalizarPedido } from "../components/janelas";
import { CompraSegura } from "../components/confianca";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, cx } from "../lib/formato";
import type { DadosCheckout } from "../lib/pedido";
import { href } from "../lib/rotas";

export function PaginaSacola() {
  const { cart, cartCount, totals, coupon, checkout, setCheckout } = useLoja();
  const { settings } = useCatalogo();
  const finalizar = useFinalizarPedido();
  const mudar = (m: Partial<DadosCheckout>) => setCheckout({ ...checkout, ...m });
  const freteGratis = totals.total >= settings.freeShippingFrom;
  if (!cart.length)
    return (
      <div className="flex min-h-[60vh] flex-col">
        <SacolaVazia />
      </div>
    );
  const opcao = (ativa: boolean) =>
    cx(
      "h-12 flex-1 rounded-xl border text-[14px] font-semibold transition",
      ativa ? "border-v-ink bg-v-ink text-v-bg" : "border-v-ink/15 bg-v-card hover:border-v-ink",
    );
  return (
    <div className="pb-36 lg:pb-20">
      <div className="mx-auto max-w-[1280px] px-4 pt-6 lg:px-10 lg:pt-10">
        <a
          href={href("/")}
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-v-muted hover:text-v-ink"
        >
          <ArrowLeft className="h-4 w-4" /> Continuar comprando
        </a>
        <h1 className="h-display mt-3 text-[40px] sm:text-[52px]">Sua sacola</h1>
        <p className="mt-1 text-[15px] text-v-muted">
          {cartCount} {cartCount === 1 ? "item" : "itens"} · reservados por 30 minutos
        </p>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-12">
          <div>
            <BarraFrete />
            <div className="mt-2 divide-y divide-v-ink/10 border-b border-v-ink/10">
              {cart.map((i) => (
                <ItemDaSacola key={i.key} itemKey={i.key} />
              ))}
            </div>
            <section className="mt-10">
              <h2 className="h-display text-[30px]">Finalização rápida</h2>
              <p className="mt-1 text-[14.5px] text-v-muted">
                Opcional — esses dados vão junto na mensagem e agilizam o atendimento.
              </p>
              <div className="mt-5 grid gap-4">
                <label>
                  <span className="mb-1.5 block text-[13.5px] font-semibold">Seu nome</span>
                  <input
                    className="field"
                    value={checkout.name}
                    onChange={(e) => mudar({ name: e.target.value })}
                    placeholder="Como podemos te chamar?"
                    autoComplete="given-name"
                  />
                </label>
                <div>
                  <span className="mb-1.5 block text-[13.5px] font-semibold">
                    Como prefere receber?
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className={opcao(checkout.delivery === "entrega")}
                      onClick={() => mudar({ delivery: "entrega" })}
                    >
                      Entrega
                    </button>
                    <button
                      type="button"
                      className={opcao(checkout.delivery === "retirada")}
                      onClick={() => mudar({ delivery: "retirada" })}
                    >
                      Retirada
                    </button>
                  </div>
                </div>
                {checkout.delivery === "entrega" && (
                  <label>
                    <span className="mb-1.5 block text-[13.5px] font-semibold">
                      Bairro e cidade
                    </span>
                    <input
                      className="field"
                      value={checkout.address}
                      onChange={(e) => mudar({ address: e.target.value })}
                      placeholder="Ex.: Pinheiros, São Paulo"
                    />
                  </label>
                )}
                <div>
                  <span className="mb-1.5 block text-[13.5px] font-semibold">
                    Forma de pagamento
                  </span>
                  <div className="flex gap-2">
                    {["Pix", "Cartão de crédito", "Dinheiro"].map((f) => (
                      <button
                        key={f}
                        type="button"
                        className={opcao(checkout.payment === f)}
                        onClick={() => mudar({ payment: f })}
                      >
                        {f === "Cartão de crédito" ? "Cartão" : f}
                      </button>
                    ))}
                  </div>
                </div>
                <label>
                  <span className="mb-1.5 block text-[13.5px] font-semibold">Observações</span>
                  <textarea
                    className="field h-auto min-h-[88px] py-3"
                    value={checkout.notes}
                    onChange={(e) => mudar({ notes: e.target.value })}
                    placeholder="É presente? Prefere algum horário?"
                  />
                </label>
              </div>
            </section>
          </div>
          <aside className="lg:sticky lg:top-[90px] lg:self-start">
            <div className="rounded-3xl bg-v-card p-6 ring-1 ring-v-ink/5">
              <p className="font-v text-[26px]">Resumo</p>
              <div className="mt-4">
                <CampoCupom />
              </div>
              <dl className="mt-5 space-y-2.5 text-[14.5px]">
                <div className="flex justify-between">
                  <dt className="text-v-muted">Subtotal</dt>
                  <dd className="tabular-nums">{brl(totals.subtotal)}</dd>
                </div>
                {coupon && (
                  <div className="flex justify-between text-v-acc">
                    <dt>Cupom {coupon.code}</dt>
                    <dd className="tabular-nums">-{brl(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-v-muted">Frete</dt>
                  <dd>
                    {checkout.delivery === "retirada" ? (
                      "Retirada grátis"
                    ) : freteGratis ? (
                      <span className="font-semibold text-zap-500">Grátis</span>
                    ) : (
                      "A combinar"
                    )}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex items-baseline justify-between border-t border-v-ink/10 pt-4">
                <span className="text-[16px] font-semibold">Total</span>
                <span className="text-[28px] font-bold tabular-nums">{brl(totals.total)}</span>
              </div>
              <button
                className="btn-zap mt-5 hidden h-[54px] w-full text-[16px] lg:flex"
                onClick={finalizar}
              >
                <IconeWhatsApp /> Finalizar pelo WhatsApp
              </button>
              <CompraSegura className="mt-5" />
              <ul className="mt-4 space-y-2 text-[13px] text-v-muted">
                <li className="flex gap-2">
                  <Package className="h-4 w-4 shrink-0 text-v-acc" /> Embalagem discreta, sem
                  identificação
                </li>
                <li className="flex gap-2">
                  <Lock className="h-4 w-4 shrink-0 text-v-acc" /> Pagamento combinado no
                  atendimento
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-v-ink/10 bg-v-bg/95 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden">
        <div className="mb-2 flex items-baseline justify-between">
          <span className="text-[14px] text-v-muted">
            Total{coupon ? ` com ${coupon.code}` : ""}
          </span>
          <span className="text-[20px] font-bold tabular-nums">{brl(totals.total)}</span>
        </div>
        <button className="btn-zap h-[52px] w-full text-[16px]" onClick={finalizar}>
          <IconeWhatsApp /> Finalizar pelo WhatsApp
        </button>
      </div>
    </div>
  );
}
