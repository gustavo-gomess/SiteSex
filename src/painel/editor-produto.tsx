/** Tela cheia para cadastrar ou editar um produto. */
import { ChevronDown, Minus, Plus, Trash2, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Cor, Produto } from "../catalogos/tipos";
import { TextoWhatsApp } from "../components/ui";
import { useCatalogo } from "../estado/catalogo";
import { brl, cx, hojeMais, novoId, precoComMargem, slugify } from "../lib/formato";
import { mensagemDoProduto } from "../lib/pedido";
import { Campo, Chave, EnvioFotos, Pilula } from "./campos";

export const CORES_PRONTAS: Cor[] = [
  { name: "Preto", hex: "#151112" },
  { name: "Branco", hex: "#F6F2EE" },
  { name: "Nude", hex: "#D9BBA3" },
  { name: "Champagne", hex: "#E2C9A6" },
  { name: "Bordô", hex: "#7A1F3A" },
  { name: "Vermelho", hex: "#B3122E" },
  { name: "Rosa", hex: "#E888A8" },
  { name: "Lilás", hex: "#A88BD6" },
  { name: "Azul", hex: "#5D7FC1" },
  { name: "Verde", hex: "#6FA48A" },
];

const GRUPOS_TAMANHO = [
  { label: "Roupas", sizes: ["PP", "P", "M", "G", "GG", "XG"] },
  { label: "Outros", sizes: ["Único", "P/M", "G/GG", "Kit"] },
];
const TAMANHOS_PRONTOS = GRUPOS_TAMANHO.flatMap((g) => g.sizes);

export const produtoNovo = (vitrineId: string, category = ""): Produto => ({
  id: novoId("n"),
  vitrineId,
  category,
  name: "",
  price: 0,
  badges: ["novidade"],
  colors: [],
  stock: {},
  shortDescription: "",
  description: "",
  details: [],
  images: [],
  createdAt: hojeMais(0),
  active: true,
});

/** Primeira frase da descrição (máx. 110 caracteres). */
const resumo = (texto: string) => {
  const frase = texto.trim().split(/(?<=[.!?])\s/)[0] ?? "";
  return frase.length > 110 ? frase.slice(0, 107) + "…" : frase;
};
/** "1.234,56" → 1234.56 */
export const lerValor = (t: string) => Number(t.replace(/\./g, "").replace(",", ".")) || 0;
/** 1234.5 → "1234,50" */
export const mostrarValor = (n?: number) => (n ? n.toFixed(2).replace(".", ",") : "");

export function EditorProduto({
  initial,
  onClose,
  onSaved,
}: {
  initial: Produto;
  onClose: () => void;
  onSaved: (p: Produto) => void;
}) {
  const { vitrines, saveProduct, saveVitrine, vitrineById, settings } = useCatalogo();
  const [p, setP] = useState(initial);
  const [preco, setPreco] = useState(mostrarValor(initial.price));
  const [promo, setPromo] = useState(mostrarValor(initial.promoPrice));
  const [destaques, setDestaques] = useState(initial.details.join("\n"));
  const [outroTamanho, setOutroTamanho] = useState("");
  const [novaCategoria, setNovaCategoria] = useState("");
  const [novaCor, setNovaCor] = useState<Cor>({ name: "", hex: "#C46A7B" });
  const [previa, setPrevia] = useState(false);
  const [custo, setCusto] = useState(mostrarValor(initial.cost));
  const [margem, setMargem] = useState(String(initial.marginPct ?? settings.defaultMargin ?? 100));
  const [revenda, setRevenda] = useState(!!initial.cost || !!initial.supplier);
  const [erros, setErros] = useState<string[]>([]);

  const mudar = (m: Partial<Produto>) => setP((atual) => ({ ...atual, ...m }));
  const vitrine = vitrineById(p.vitrineId);
  const novo = !initial.name;
  const vPreco = lerValor(preco);
  const vPromo = lerValor(promo);
  const desconto =
    vPromo && vPreco && vPromo < vPreco ? Math.round((1 - vPromo / vPreco) * 100) : 0;
  const vCusto = lerValor(custo);
  const vMargem = Number(margem.replace(/\D/g, "")) || 0;
  const venda = desconto ? vPromo : vPreco;
  const lucroUnidade = vCusto && venda ? venda - vCusto : 0;

  const recalcular = (c: string, m: string) => {
    const valor = lerValor(c);
    const pct = Number(m.replace(/\D/g, "")) || 0;
    if (valor > 0) setPreco(mostrarValor(precoComMargem(valor, pct)));
  };
  const alternarTamanho = (t: string) => {
    const estoque = { ...p.stock };
    if (t in estoque) delete estoque[t];
    else estoque[t] = 5;
    mudar({ stock: estoque });
  };
  const definirEstoque = (t: string, n: number) =>
    mudar({ stock: { ...p.stock, [t]: Math.max(0, n) } });
  const alternarCor = (c: Cor) =>
    mudar({
      colors: p.colors.some((x) => x.name === c.name)
        ? p.colors.filter((x) => x.name !== c.name)
        : [...p.colors, c],
    });
  const alternarSelo = (s: string) =>
    mudar({ badges: p.badges.includes(s) ? p.badges.filter((x) => x !== s) : [...p.badges, s] });

  const montar = (): Produto => ({
    ...p,
    name: p.name.trim(),
    price: vPreco,
    promoPrice: desconto ? vPromo : undefined,
    badges: [...p.badges.filter((s) => s !== "oferta"), ...(desconto ? ["oferta"] : [])],
    colors: p.colors.length ? p.colors : [{ name: "Única", hex: "#C79F84" }],
    shortDescription: p.shortDescription.trim() || resumo(p.description),
    cost: revenda && vCusto ? vCusto : undefined,
    marginPct: revenda && vCusto ? vMargem : undefined,
    supplier: (revenda && p.supplier?.trim()) || undefined,
    supplierUrl: (revenda && p.supplierUrl?.trim()) || undefined,
    details: destaques
      .split("\n")
      .map((d) => d.trim())
      .filter(Boolean),
  });

  const mensagem = useMemo(() => {
    const m = montar();
    return mensagemDoProduto(
      m,
      vitrine,
      Object.keys(m.stock)[0] ?? "—",
      m.colors[0]?.name ?? "Única",
      1,
      "EL0000",
      null,
      settings.storeName,
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p, preco, promo, destaques, vitrine, settings.storeName]);

  const salvar = () => {
    const faltando: string[] = [];
    if (!p.name.trim()) faltando.push("Dê um nome ao produto.");
    if (!vPreco) faltando.push("Informe o preço.");
    if (!Object.keys(p.stock).length) faltando.push("Escolha pelo menos um tamanho ou versão.");
    if (!p.vitrineId) faltando.push("Escolha a vitrine.");
    setErros(faltando);
    if (faltando.length) {
      document.getElementById("form-top")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    const final = montar();
    if (novaCategoria.trim() && vitrine) {
      const id = slugify(novaCategoria);
      saveVitrine({
        ...vitrine,
        categories: [...vitrine.categories, { id, name: novaCategoria.trim() }],
      });
      final.category = id;
    }
    final.category ||= vitrine?.categories[0]?.id ?? "geral";
    saveProduct(final);
    onSaved(final);
  };

  const extras = Object.keys(p.stock).filter((t) => !TAMANHOS_PRONTOS.includes(t));

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-v-bg animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label={novo ? "Novo produto" : "Editar produto"}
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
          {novo ? "Novo produto" : "Editar produto"}
        </p>
        <button onClick={salvar} className="btn-acc h-10 px-5 text-[14px]">
          Salvar
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div id="form-top" className="mx-auto max-w-[720px] space-y-7 px-4 pb-32 pt-5">
          {erros.length > 0 && (
            <div className="rounded-2xl bg-v-acc/10 px-4 py-3 text-[14px] text-v-acc">
              {erros.map((e) => (
                <p key={e}>{e}</p>
              ))}
            </div>
          )}

          <section>
            <p className="mb-2 text-[13.5px] font-semibold">Fotos</p>
            <EnvioFotos images={p.images ?? []} onChange={(images) => mudar({ images })} />
            {!p.images?.length && p.art && (
              <p className="mt-2 text-[12.5px] text-v-muted">
                Sem foto, o produto usa a ilustração de exemplo.
              </p>
            )}
          </section>

          <Campo label="Nome do produto">
            <input
              className="field"
              value={p.name}
              onChange={(e) => mudar({ name: e.target.value })}
              placeholder="Ex.: Body Renda Aurora"
            />
          </Campo>

          <section>
            <p className="mb-2 text-[13.5px] font-semibold">Vitrine</p>
            <div className="flex flex-wrap gap-2">
              {vitrines.map((v) => (
                <Pilula
                  key={v.id}
                  on={p.vitrineId === v.id}
                  onClick={() => mudar({ vitrineId: v.id, category: "" })}
                >
                  {v.name}
                  {v.adult ? " +18" : ""}
                </Pilula>
              ))}
            </div>
            {vitrine && (
              <>
                <p className="mb-2 mt-4 text-[13.5px] font-semibold">Categoria</p>
                <div className="flex flex-wrap gap-2">
                  {vitrine.categories.map((c) => (
                    <Pilula
                      key={c.id}
                      on={p.category === c.id && !novaCategoria}
                      onClick={() => {
                        mudar({ category: c.id });
                        setNovaCategoria("");
                      }}
                    >
                      {c.name}
                    </Pilula>
                  ))}
                  <input
                    value={novaCategoria}
                    onChange={(e) => setNovaCategoria(e.target.value)}
                    placeholder="+ nova categoria"
                    className="h-10 w-[170px] rounded-full border border-dashed border-v-ink/25 bg-transparent px-4 text-[14px] outline-none focus:border-v-acc"
                  />
                </div>
              </>
            )}
          </section>

          <section className="grid grid-cols-2 gap-3">
            <Campo label="Preço (R$)">
              <input
                className="field"
                inputMode="decimal"
                value={preco}
                onChange={(e) => setPreco(e.target.value)}
                placeholder="129,90"
              />
            </Campo>
            <Campo
              label="Preço promocional"
              hint={desconto ? `${desconto}% de desconto · selo de oferta automático` : "Opcional"}
            >
              <input
                className="field"
                inputMode="decimal"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="99,90"
              />
            </Campo>
          </section>

          <section className="rounded-3xl bg-v-card p-5 ring-1 ring-v-ink/5">
            <Chave
              on={revenda}
              onChange={setRevenda}
              label="Produto de revenda (fornecedor)"
              hint="Informe o custo e a margem: o preço de venda é calculado. Só você vê estes dados."
            />
            {revenda && (
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <Campo label="Custo (R$)">
                    <input
                      className="field"
                      inputMode="decimal"
                      value={custo}
                      onChange={(e) => {
                        setCusto(e.target.value);
                        recalcular(e.target.value, margem);
                      }}
                      placeholder="31,41"
                    />
                  </Campo>
                  <Campo label="Sua margem (%)">
                    <input
                      className="field"
                      inputMode="numeric"
                      value={margem}
                      onChange={(e) => {
                        setMargem(e.target.value);
                        recalcular(custo, e.target.value);
                      }}
                    />
                  </Campo>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[50, 80, 100, 150].map((m) => (
                    <Pilula
                      key={m}
                      on={vMargem === m}
                      onClick={() => {
                        setMargem(String(m));
                        recalcular(custo, String(m));
                      }}
                    >
                      {m}%
                    </Pilula>
                  ))}
                </div>
                {vCusto > 0 && venda > 0 && (
                  <div className="grid grid-cols-3 gap-2 rounded-2xl bg-v-soft p-3 text-center">
                    <div>
                      <p className="text-[12px] text-v-muted">Custo</p>
                      <p className="text-[15px] font-bold tabular-nums">{brl(vCusto)}</p>
                    </div>
                    <div>
                      <p className="text-[12px] text-v-muted">Venda</p>
                      <p className="text-[15px] font-bold tabular-nums">{brl(venda)}</p>
                    </div>
                    <div>
                      <p className="text-[12px] text-v-muted">Lucro / un.</p>
                      <p
                        className={cx(
                          "text-[15px] font-bold tabular-nums",
                          lucroUnidade > 0 ? "text-zap-600" : "text-v-acc",
                        )}
                      >
                        {brl(lucroUnidade)}
                      </p>
                    </div>
                  </div>
                )}
                <div className="grid gap-3 sm:grid-cols-2">
                  <Campo label="Fornecedor">
                    <input
                      className="field"
                      value={p.supplier ?? ""}
                      onChange={(e) => mudar({ supplier: e.target.value })}
                      placeholder="Ex.: Sex Shop Atacadão"
                    />
                  </Campo>
                  <Campo label="Link no fornecedor">
                    <input
                      className="field"
                      value={p.supplierUrl ?? ""}
                      onChange={(e) => mudar({ supplierUrl: e.target.value })}
                      placeholder="https://…"
                    />
                  </Campo>
                </div>
              </div>
            )}
          </section>

          <Campo label="Descrição" hint="A primeira frase vira o resumo que aparece no card.">
            <textarea
              className="field h-auto min-h-[110px] py-3"
              value={p.description}
              onChange={(e) => mudar({ description: e.target.value })}
              placeholder="Tecido, caimento, para quem é, como usar…"
            />
          </Campo>

          <section>
            <p className="mb-1 text-[13.5px] font-semibold">Tamanhos / versões e estoque</p>
            <p className="mb-3 text-[12.5px] text-v-muted">
              Toque para ativar e ajuste a quantidade disponível de cada um.
            </p>
            {GRUPOS_TAMANHO.map((g) => (
              <div key={g.label} className="mb-2 flex flex-wrap gap-2">
                {g.sizes.map((t) => (
                  <Pilula
                    key={t}
                    on={t in p.stock}
                    onClick={() => alternarTamanho(t)}
                    className="min-w-[52px] justify-center"
                  >
                    {t}
                  </Pilula>
                ))}
              </div>
            ))}
            <div className="mt-2 flex gap-2">
              <input
                value={outroTamanho}
                onChange={(e) => setOutroTamanho(e.target.value)}
                placeholder="Outro: 250 ml, 38, Kit 3 un…"
                className="field h-11 flex-1"
              />
              <button
                type="button"
                className="btn-line h-11 px-4 text-[14px]"
                disabled={!outroTamanho.trim()}
                onClick={() => {
                  definirEstoque(outroTamanho.trim(), 5);
                  setOutroTamanho("");
                }}
              >
                Adicionar
              </button>
            </div>
            {Object.keys(p.stock).length > 0 && (
              <div className="mt-4 divide-y divide-v-ink/10 rounded-2xl bg-v-card ring-1 ring-v-ink/5">
                {Object.entries(p.stock).map(([t, n]) => (
                  <div key={t} className="flex items-center gap-3 px-4 py-2">
                    <span className="min-w-[60px] text-[15px] font-semibold">{t}</span>
                    <span className="flex-1 text-[12.5px] text-v-muted">
                      {n === 0 ? "Esgotado" : n <= 4 ? "Últimas unidades" : "Em estoque"}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Menos ${t}`}
                        onClick={() => definirEstoque(t, n - 1)}
                        className="grid h-10 w-10 place-items-center rounded-full bg-v-soft"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <input
                        aria-label={`Estoque ${t}`}
                        inputMode="numeric"
                        value={n}
                        onChange={(e) =>
                          definirEstoque(t, Number(e.target.value.replace(/\D/g, "")) || 0)
                        }
                        className="h-10 w-14 rounded-lg border border-v-ink/15 bg-v-card text-center text-[16px] font-semibold"
                      />
                      <button
                        type="button"
                        aria-label={`Mais ${t}`}
                        onClick={() => definirEstoque(t, n + 1)}
                        className="grid h-10 w-10 place-items-center rounded-full bg-v-soft"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    {extras.includes(t) && (
                      <button
                        type="button"
                        aria-label={`Remover ${t}`}
                        onClick={() => alternarTamanho(t)}
                        className="grid h-10 w-10 place-items-center text-v-muted"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          <section>
            <p className="mb-3 text-[13.5px] font-semibold">Cores</p>
            <div className="flex flex-wrap gap-2">
              {[
                ...CORES_PRONTAS,
                ...p.colors.filter((c) => !CORES_PRONTAS.some((x) => x.name === c.name)),
              ].map((c) => (
                <Pilula
                  key={c.name}
                  on={p.colors.some((x) => x.name === c.name)}
                  onClick={() => alternarCor(c)}
                >
                  <span
                    className="h-4 w-4 rounded-full ring-1 ring-black/15"
                    style={{ background: c.hex }}
                  />
                  {c.name}
                </Pilula>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                type="color"
                aria-label="Escolher cor"
                value={novaCor.hex}
                onChange={(e) => setNovaCor({ ...novaCor, hex: e.target.value })}
                className="h-11 w-14 cursor-pointer rounded-xl border border-v-ink/15 bg-v-card p-1"
              />
              <input
                value={novaCor.name}
                onChange={(e) => setNovaCor({ ...novaCor, name: e.target.value })}
                placeholder="Nome da cor (ex.: Vinho fosco)"
                className="field h-11 flex-1"
              />
              <button
                type="button"
                className="btn-line h-11 px-4 text-[14px]"
                disabled={!novaCor.name.trim()}
                onClick={() => {
                  alternarCor({ name: novaCor.name.trim(), hex: novaCor.hex });
                  setNovaCor({ name: "", hex: novaCor.hex });
                }}
              >
                Adicionar
              </button>
            </div>
          </section>

          <section className="space-y-2 rounded-3xl bg-v-card p-5 ring-1 ring-v-ink/5">
            <Chave
              on={p.badges.includes("novidade")}
              onChange={() => alternarSelo("novidade")}
              label="Selo de novidade"
            />
            <Chave
              on={p.badges.includes("combo")}
              onChange={() => alternarSelo("combo")}
              label="É um combo / kit"
            />
            <Chave
              on={p.active}
              onChange={(active) => mudar({ active })}
              label="Visível na vitrine"
              hint="Desligue para esconder sem apagar."
            />
          </section>

          <Campo
            label="Destaques (opcional)"
            hint="Um por linha. Aparecem em “Detalhes” na página do produto."
          >
            <textarea
              className="field h-auto min-h-[90px] py-3"
              value={destaques}
              onChange={(e) => setDestaques(e.target.value)}
              placeholder={"Renda com elastano\nBojo removível"}
            />
          </Campo>

          <section className="overflow-hidden rounded-3xl bg-[#EFE7DE] text-[#151112]">
            <button
              type="button"
              onClick={() => setPrevia(!previa)}
              className="flex h-14 w-full items-center justify-between px-5 text-left text-[14.5px] font-semibold"
            >
              Prévia: como chega no WhatsApp{" "}
              <ChevronDown className={cx("h-5 w-5 transition", previa && "rotate-180")} />
            </button>
            {previa && (
              <div className="px-4 pb-5">
                <div className="ml-auto max-w-[92%] rounded-2xl rounded-tr-sm bg-[#D9FDD3] p-3 text-[14px] leading-[1.45] shadow-sm">
                  <TextoWhatsApp text={mensagem} />
                </div>
                <p className="mt-2 text-center text-[12px] text-black/50">
                  Destino:{" "}
                  {vitrine?.whatsapp
                    ? `WhatsApp da vitrine (+${vitrine.whatsapp})`
                    : `WhatsApp da loja (+${settings.whatsapp})`}
                </p>
              </div>
            )}
          </section>
        </div>
      </div>

      <div className="shrink-0 border-t border-v-ink/10 bg-v-card px-4 pb-[calc(14px+env(safe-area-inset-bottom))] pt-3">
        <div className="mx-auto flex max-w-[720px] items-center gap-3">
          <div className="min-w-0 flex-1 text-[13px] text-v-muted">
            <p className="truncate font-semibold text-v-ink">{p.name || "Sem nome"}</p>
            <p>
              {vPreco ? brl(desconto ? vPromo : vPreco) : "Sem preço"} ·{" "}
              {Object.values(p.stock).reduce((a, b) => a + b, 0)} em estoque
            </p>
          </div>
          <button onClick={salvar} className="btn-acc h-12 px-7">
            Salvar produto
          </button>
        </div>
      </div>
    </div>
  );
}
