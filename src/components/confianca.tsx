/** Selos de confiança: deixam claro como a compra funciona e que ela é segura. */
import {
  HeartHandshake,
  Lock,
  Package,
  RefreshCw,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { cx } from "../lib/formato";
import { Revelar } from "./ui";

const SELOS: { icon: LucideIcon; t: string; d: string }[] = [
  { icon: Lock, t: "Você não paga no site", d: "Pagamento só depois de confirmar com a gente" },
  {
    icon: HeartHandshake,
    t: "Atendimento humano",
    d: "Uma pessoa real tira suas dúvidas no WhatsApp",
  },
  { icon: Package, t: "Embalagem discreta", d: "Caixa neutra, sem nome do produto" },
  { icon: RefreshCw, t: "Troca em 7 dias", d: "Peças sem uso e com etiqueta" },
];

/** Faixa com 4 garantias (logo abaixo do destaque da vitrine). */
export function SelosConfianca({ className }: { className?: string }) {
  return (
    <section
      className={cx("mx-auto max-w-[1280px] px-4 lg:px-10", className)}
      aria-label="Por que comprar com a gente"
    >
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
        {SELOS.map(({ icon: Icone, t, d }, i) => (
          <Revelar
            key={t}
            delay={i * 90}
            className="flex w-[78vw] max-w-[300px] shrink-0 snap-start items-center gap-3 rounded-2xl bg-v-card/80 p-3.5 ring-1 ring-v-ink/[.07] backdrop-blur lg:w-auto lg:max-w-none"
          >
            <span className="selo-icone grid h-11 w-11 shrink-0 place-items-center rounded-full text-v-acc">
              <Icone className="h-5 w-5" strokeWidth={1.7} />
            </span>
            <span className="min-w-0">
              <span className="block text-[14px] font-semibold leading-tight">{t}</span>
              <span className="mt-0.5 block text-[12.5px] leading-snug text-v-muted">{d}</span>
            </span>
          </Revelar>
        ))}
      </div>
    </section>
  );
}

/** Quadro "compra segura" (página do produto e sacola). */
export function CompraSegura({ className }: { className?: string }) {
  return (
    <div className={cx("rounded-2xl border border-v-acc/20 bg-v-acc/[.06] p-4", className)}>
      <p className="flex items-center gap-2 text-[14px] font-semibold">
        <ShieldCheck className="h-[18px] w-[18px] text-v-acc" /> Compra segura e sem compromisso
      </p>
      <ul className="mt-2 space-y-1.5 text-[13px] leading-snug text-v-muted">
        <li>• Você não digita cartão nem paga nada no site.</li>
        <li>• O pedido vai pronto para o WhatsApp e uma atendente confirma tudo com você.</li>
        <li>• Pix, cartão ou dinheiro: você escolhe no atendimento.</li>
      </ul>
    </div>
  );
}
