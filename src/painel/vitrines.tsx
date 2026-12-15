/** Aba "Vitrines" do painel: lista e editor de landing pages (parcerias). */
import { CalendarPlus, Check, Copy, ExternalLink, Pencil, Plus, Trash2, X } from "lucide-react";
import { useState, type CSSProperties } from "react";
import type { Vitrine } from "../catalogos/tipos";
import { FotoProduto } from "../components/ui";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { copiarTexto, cx, dataCurta, diasAte, hojeMais, novoId, slugify } from "../lib/formato";
import { caminhoParaHash, href, urlCompleta } from "../lib/rotas";
import { variaveisDoTema } from "../lib/tema";
import { Campo, Cartao, Chave, EnvioFotos } from "./campos";

const ESTILOS = [
  {
    id: "noite",
    name: "Noite · sensual +18",
    desc: "Fundo escuro, animações intensas, confirmação de maioridade.",
    accent: "#D2335F",
  },
  {
    id: "glow",
    name: "Glow · beleza",
    desc: "Claro, suave e luminoso. Para make, unhas, perfumaria e moda.",
    accent: "#E0507A",
  },
] as const;

const CORES_DESTAQUE = [
  "#D2335F",
  "#A3122F",
  "#7A1F3A",
  "#E0507A",
  "#F07C9B",
  "#8B5CC7",
  "#5D7FC1",
  "#2F9C8A",
  "#D9822B",
  "#151112",
];

/** Fim da campanha + 15 dias (a partir de hoje se já acabou). */
export const mais15Dias = (fim?: string) => {
  const base = fim && (diasAte(fim) ?? 0) > 0 ? new Date(fim + "T12:00:00") : new Date();
  base.setDate(base.getDate() + 15);
  return `${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, "0")}-${String(base.getDate()).padStart(2, "0")}`;
};

const vitrineNova = (ordem: number): Vitrine => ({
  id: novoId("v"),
  slug: "",
  name: "",
  style: "glow",
  accent: "#E0507A",
  adult: false,
  eyebrow: "Promoções da quinzena",
  title: "Ofertas especiais que mudam a cada 15 dias.",
  subtitle: "Produtos selecionados com preço de parceria e entrega rápida.",
  categories: [{ id: "destaques", name: "Destaques" }],
  campaignEnd: hojeMais(15),
  active: true,
  order: ordem,
});

function Miniatura({ v }: { v: Vitrine }) {
  return (
    <div
      style={variaveisDoTema(v) as CSSProperties}
      className="overflow-hidden rounded-2xl bg-v-bg p-4 text-v-ink ring-1 ring-black/10"
    >
      <div className="mb-3 h-1.5 w-16 rounded-full bg-v-acc" />
      <p className="font-v text-[22px] leading-tight">{v.title || "Título da vitrine"}</p>
      <div className="mt-3 flex gap-2">
        <span className="rounded-full bg-v-acc px-3 py-1 text-[11px] font-semibold text-v-on">
          Ver produtos
        </span>
        <span className="rounded-full bg-v-soft px-3 py-1 text-[11px]">{v.name || "Vitrine"}</span>
      </div>
    </div>
  );
}

function EditorVitrine({ initial, onClose }: { initial: Vitrine; onClose: () => void }) {
  const { vitrines, saveVitrine, deleteVitrine, data, saveCoupon, couponByCode } = useCatalogo();
  const { showToast } = useLoja();
  const [v, setV] = useState(initial);
  const [novaCategoria, setNovaCategoria] = useState("");
  const [confirmarApagar, setConfirmarApagar] = useState(false);
  const cupomAtual = initial.couponCode
    ? data.coupons.find((c) => c.code === initial.couponCode)
    : undefined;
  const [cupom, setCupom] = useState({
    code: initial.couponCode ?? "",
    pct: cupomAtual?.discountPct ?? 10,
    commission: cupomAtual?.commissionPct ?? 15,
  });
  const [erro, setErro] = useState("");
  const nova = !vitrines.some((x) => x.id === initial.id);
  const mudar = (m: Partial<Vitrine>) => setV((atual) => ({ ...atual, ...m }));
  const numero = (t: string) => Number(t.replace(/\D/g, "")) || 0;

  const salvar = () => {
    const slug = slugify(v.slug || v.name);
    if (!v.name.trim()) return setErro("Dê um nome para a vitrine.");
    if (vitrines.some((x) => x.slug === slug && x.id !== v.id))
      return setErro("Já existe uma vitrine com esse link.");
    const codigo = cupom.code.trim().toUpperCase();
    if (codigo) {
      const existente = couponByCode(codigo);
      saveCoupon(
        {
          code: codigo,
          partner: v.partnerName || v.name,
          discountPct: cupom.pct,
          commissionPct: cupom.commission,
          vitrineId: v.id,
          active: true,
        },
        existente?.code,
      );
    }
    saveVitrine({
      ...v,
      slug,
      name: v.name.trim(),
      couponCode: codigo || undefined,
      whatsapp: v.whatsapp?.replace(/\D/g, "") || undefined,
    });
    showToast(nova ? "Vitrine criada" : "Vitrine salva");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-v-bg animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Vitrine"
    >
      <div className="flex h-[60px] shrink-0 items-center gap-2 border-b border-v-ink/10 bg-v-card px-3">
        <button
          onClick={onClose}
          aria-label="Fechar"
          className="grid h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5"
        >
          <X className="h-5 w-5" />
        </button>
        <p className="flex-1 truncate text-[16px] font-semibold">
          {nova ? "Nova vitrine" : `Editar ${initial.name}`}
        </p>
        <button onClick={salvar} className="btn-acc h-10 px-5 text-[14px]">
          Salvar
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[720px] space-y-7 px-4 pb-20 pt-5">
          {erro && (
            <p className="rounded-2xl bg-v-acc/10 px-4 py-3 text-[14px] text-v-acc">{erro}</p>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo label="Nome no menu">
              <input
                className="field"
                value={v.name}
                onChange={(e) =>
                  mudar({ name: e.target.value, slug: nova ? slugify(e.target.value) : v.slug })
                }
                placeholder="Ex.: Moda da Ana"
              />
            </Campo>
            <Campo label="Link" hint={`Link: …#vitrine-${slugify(v.slug || v.name) || "link"}`}>
              <input
                className="field"
                value={v.slug}
                onChange={(e) => mudar({ slug: slugify(e.target.value) })}
                placeholder="moda-da-ana"
              />
            </Campo>
          </div>

          <section>
            <p className="mb-3 text-[13.5px] font-semibold">Estilo visual</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {ESTILOS.map((e) => {
                const cor = v.style === e.id ? v.accent : e.accent;
                return (
                  <button
                    key={e.id}
                    type="button"
                    onClick={() =>
                      mudar({ style: e.id, adult: e.id === "noite" || v.adult, accent: cor })
                    }
                    className={cx(
                      "rounded-3xl p-2 text-left ring-2 transition",
                      v.style === e.id ? "ring-v-acc" : "ring-transparent hover:ring-v-ink/20",
                    )}
                  >
                    <Miniatura v={{ ...v, style: e.id, accent: cor }} />
                    <p className="mt-2 px-2 text-[14.5px] font-semibold">{e.name}</p>
                    <p className="px-2 pb-1 text-[12.5px] text-v-muted">{e.desc}</p>
                  </button>
                );
              })}
            </div>
            <p className="mb-2 mt-5 text-[13.5px] font-semibold">Cor de destaque</p>
            <div className="flex flex-wrap items-center gap-2">
              {CORES_DESTAQUE.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Cor ${c}`}
                  onClick={() => mudar({ accent: c })}
                  className={cx(
                    "h-10 w-10 rounded-full ring-2 ring-offset-2 ring-offset-[rgb(var(--v-bg))]",
                    v.accent === c ? "ring-v-ink" : "ring-transparent",
                  )}
                  style={{ background: c }}
                />
              ))}
              <input
                type="color"
                aria-label="Outra cor"
                value={v.accent}
                onChange={(e) => mudar({ accent: e.target.value })}
                className="h-10 w-14 cursor-pointer rounded-xl border border-v-ink/15 bg-v-card p-1"
              />
            </div>
          </section>

          <Cartao className="space-y-1">
            <Chave
              on={v.adult}
              onChange={(adult) => mudar({ adult })}
              label="Conteúdo +18"
              hint="Mostra a confirmação de maioridade antes de abrir a vitrine."
            />
            <Chave
              on={v.active}
              onChange={(active) => mudar({ active })}
              label="Vitrine ativa"
              hint="Desligada, some do menu e o link deixa de funcionar."
            />
          </Cartao>

          <section className="space-y-4">
            <Campo label="Chamada curta">
              <input
                className="field"
                value={v.eyebrow}
                onChange={(e) => mudar({ eyebrow: e.target.value })}
              />
            </Campo>
            <Campo label="Título principal" hint="A última palavra ganha destaque animado.">
              <input
                className="field"
                value={v.title}
                onChange={(e) => mudar({ title: e.target.value })}
              />
            </Campo>
            <Campo label="Texto de apoio">
              <textarea
                className="field h-auto min-h-[84px] py-3"
                value={v.subtitle}
                onChange={(e) => mudar({ subtitle: e.target.value })}
              />
            </Campo>
            <div>
              <p className="mb-2 text-[13.5px] font-semibold">Foto de capa (opcional)</p>
              <EnvioFotos
                images={v.heroImage ? [v.heroImage] : []}
                onChange={(f) => mudar({ heroImage: f[0] })}
                max={1}
                label="Enviar capa"
              />
              <p className="mt-1 text-[12.5px] text-v-muted">
                Sem capa, a vitrine monta uma colagem animada com os próprios produtos.
              </p>
            </div>
          </section>

          <section>
            <p className="mb-2 text-[13.5px] font-semibold">Categorias</p>
            <div className="flex flex-wrap gap-2">
              {v.categories.map((c) => (
                <span
                  key={c.id}
                  className="inline-flex h-10 items-center gap-1 rounded-full bg-v-soft pl-4 pr-1 text-[14px]"
                >
                  {c.name}
                  <button
                    type="button"
                    aria-label={`Remover ${c.name}`}
                    onClick={() => mudar({ categories: v.categories.filter((x) => x.id !== c.id) })}
                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-v-ink/10"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
              <form
                className="flex gap-1"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!novaCategoria.trim()) return;
                  mudar({
                    categories: [
                      ...v.categories,
                      { id: slugify(novaCategoria), name: novaCategoria.trim() },
                    ],
                  });
                  setNovaCategoria("");
                }}
              >
                <input
                  value={novaCategoria}
                  onChange={(e) => setNovaCategoria(e.target.value)}
                  placeholder="+ categoria"
                  className="h-10 w-[150px] rounded-full border border-dashed border-v-ink/25 bg-transparent px-4 text-[14px] outline-none focus:border-v-acc"
                />
              </form>
            </div>
          </section>

          <Cartao className="space-y-4">
            <p className="text-[15px] font-semibold">Parceria e campanha</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Campo label="Nome da parceira">
                <input
                  className="field"
                  value={v.partnerName ?? ""}
                  onChange={(e) => mudar({ partnerName: e.target.value })}
                  placeholder="Ex.: Ana Store"
                />
              </Campo>
              <Campo label="Instagram">
                <input
                  className="field"
                  value={v.partnerInstagram ?? ""}
                  onChange={(e) => mudar({ partnerInstagram: e.target.value })}
                  placeholder="@anastore"
                />
              </Campo>
            </div>
            <Campo
              label="WhatsApp de destino (opcional)"
              hint="Vazio: os pedidos desta vitrine vão para o WhatsApp da loja."
            >
              <input
                className="field"
                inputMode="tel"
                value={v.whatsapp ?? ""}
                onChange={(e) => mudar({ whatsapp: e.target.value })}
                placeholder="5511988887777"
              />
            </Campo>
            <div className="grid grid-cols-3 gap-3">
              <Campo label="Cupom" className="col-span-3 sm:col-span-1">
                <input
                  className="field uppercase"
                  value={cupom.code}
                  onChange={(e) =>
                    setCupom({ ...cupom, code: e.target.value.toUpperCase().replace(/\s/g, "") })
                  }
                  placeholder="ANA10"
                />
              </Campo>
              <Campo label="Desconto %">
                <input
                  className="field"
                  inputMode="numeric"
                  value={cupom.pct}
                  onChange={(e) => setCupom({ ...cupom, pct: numero(e.target.value) })}
                />
              </Campo>
              <Campo label="Comissão %">
                <input
                  className="field"
                  inputMode="numeric"
                  value={cupom.commission}
                  onChange={(e) => setCupom({ ...cupom, commission: numero(e.target.value) })}
                />
              </Campo>
            </div>
            <Campo
              label="Fim da campanha"
              hint={
                v.campaignEnd
                  ? `Faltam ${diasAte(v.campaignEnd)} dias · o contador aparece na vitrine.`
                  : "Sem prazo."
              }
            >
              <div className="flex gap-2">
                <input
                  type="date"
                  className="field flex-1"
                  value={v.campaignEnd ?? ""}
                  onChange={(e) => mudar({ campaignEnd: e.target.value || undefined })}
                />
                <button
                  type="button"
                  className="btn-line h-12 px-4 text-[14px]"
                  onClick={() => mudar({ campaignEnd: mais15Dias(v.campaignEnd) })}
                >
                  <CalendarPlus className="h-4 w-4" /> +15 dias
                </button>
              </div>
            </Campo>
          </Cartao>

          {!nova && (
            <div className="pt-2">
              {confirmarApagar ? (
                <div className="rounded-2xl bg-v-acc/10 p-4">
                  <p className="text-[14px]">
                    Apagar a vitrine <b>{initial.name}</b> e todos os produtos dela? Isso não pode
                    ser desfeito.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      className="btn-line h-11 flex-1"
                      onClick={() => setConfirmarApagar(false)}
                    >
                      Cancelar
                    </button>
                    <button
                      className="btn h-11 flex-1 bg-v-acc text-v-on"
                      onClick={() => {
                        deleteVitrine(initial.id);
                        onClose();
                      }}
                    >
                      Apagar
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  className="inline-flex h-11 items-center gap-2 text-[14px] font-semibold text-v-acc"
                  onClick={() => setConfirmarApagar(true)}
                >
                  <Trash2 className="h-4 w-4" /> Apagar vitrine
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function AbaVitrines() {
  const { vitrines, productsOf, products, saveVitrine, couponByCode } = useCatalogo();
  const { showToast } = useLoja();
  const [editando, setEditando] = useState<Vitrine | null>(null);
  const [copiado, setCopiado] = useState("");
  const copiar = async (id: string, caminho: string) => {
    if (await copiarTexto(urlCompleta(caminho))) {
      setCopiado(id);
      showToast("Link copiado");
      setTimeout(() => setCopiado(""), 1800);
    }
  };
  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-v text-[30px] leading-tight">Vitrines</h2>
          <p className="text-[14px] text-v-muted">
            Cada vitrine é uma landing page com link próprio para divulgar em grupos.
          </p>
        </div>
        <button
          className="btn-acc h-11 shrink-0 px-4 text-[14px]"
          onClick={() => setEditando(vitrineNova(vitrines.length + 1))}
        >
          <Plus className="h-4 w-4" /> Nova vitrine
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {vitrines.map((v) => {
          const visiveis = productsOf(v.id);
          const todos = products.filter((p) => p.vitrineId === v.id);
          const dias = diasAte(v.campaignEnd);
          const cupom = v.couponCode ? couponByCode(v.couponCode) : undefined;
          const caminho = `/v/${v.slug}${cupom ? `?cupom=${cupom.code}` : ""}`;
          return (
            <Cartao key={v.id} className={cx("flex flex-col gap-4", !v.active && "opacity-60")}>
              <div className="flex gap-4">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-2xl bg-v-soft">
                  {v.heroImage ? (
                    <img src={v.heroImage} alt="" className="h-full w-full object-cover" />
                  ) : (
                    visiveis[0] && <FotoProduto product={visiveis[0]} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="text-[17px] font-semibold">{v.name}</p>
                    {v.adult && (
                      <span className="rounded bg-v-acc/15 px-1.5 text-[11px] font-bold text-v-acc">
                        +18
                      </span>
                    )}
                    <span
                      className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-white"
                      style={{ background: v.accent }}
                    >
                      {v.style === "noite" ? "Noite" : "Glow"}
                    </span>
                  </div>
                  <p className="truncate text-[13px] text-v-muted">
                    {v.partnerName ? `Parceira: ${v.partnerName}` : "Vitrine própria"} ·{" "}
                    {visiveis.length}/{todos.length} produtos visíveis
                  </p>
                  <p
                    className={cx(
                      "mt-1 text-[13px]",
                      dias !== null && dias <= 3 ? "font-semibold text-v-acc" : "text-v-muted",
                    )}
                  >
                    {v.campaignEnd
                      ? dias
                        ? `Campanha até ${dataCurta(v.campaignEnd)} · faltam ${dias} dias`
                        : "Campanha encerrada — renove"
                      : "Sem prazo de campanha"}
                  </p>
                  {cupom && (
                    <p className="text-[13px] text-v-muted">
                      Cupom <b className="text-v-ink">{cupom.code}</b> · {cupom.discountPct}% off ·
                      comissão {cupom.commissionPct}%
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-v-soft px-3 py-2">
                <p className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-v-muted">
                  #{caminhoParaHash(caminho)}
                </p>
                <button
                  onClick={() => copiar(v.id, caminho)}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-v-card px-3 text-[13px] font-semibold"
                >
                  {copiado === v.id ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{" "}
                  Copiar link
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                <button className="btn-line h-10 px-4 text-[13.5px]" onClick={() => setEditando(v)}>
                  <Pencil className="h-4 w-4" /> Editar
                </button>
                <button
                  className="btn-line h-10 px-4 text-[13.5px]"
                  onClick={() => {
                    saveVitrine({ ...v, campaignEnd: mais15Dias(v.campaignEnd) });
                    showToast("Campanha renovada por +15 dias");
                  }}
                >
                  <CalendarPlus className="h-4 w-4" /> +15 dias
                </button>
                <a className="btn-line h-10 px-4 text-[13.5px]" href={href(`/v/${v.slug}`)}>
                  <ExternalLink className="h-4 w-4" /> Abrir
                </a>
              </div>
            </Cartao>
          );
        })}
      </div>
      {editando && <EditorVitrine initial={editando} onClose={() => setEditando(null)} />}
    </div>
  );
}
