/** Painel administrativo (#painel): login, produtos, vitrines, cupons e ajustes. */
import {
  BadgePercent,
  Copy,
  Eye,
  EyeOff,
  LayoutGrid,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  Settings,
  Store,
  Trash2,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Produto } from "../catalogos/tipos";
import { Aviso } from "../components/janelas";
import { caminhoProduto, FotoProduto, Logo } from "../components/ui";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { acessoPainel } from "../loja";
import {
  brl,
  copiarTexto,
  cx,
  estoqueTotal,
  lucro,
  precoAtual,
  precoComMargem,
} from "../lib/formato";
import { href, navegar, urlCompleta } from "../lib/rotas";
import { aplicarTema } from "../lib/tema";
import { Campo, Cartao } from "./campos";
import { AbaAjustes, AbaCupons } from "./cupons-ajustes";
import { EditorProduto, produtoNovo } from "./editor-produto";
import { AbaVitrines } from "./vitrines";

const CHAVE_SESSAO = "elia.admin";

const ABAS = [
  { id: "produtos", label: "Produtos", I: Package },
  { id: "vitrines", label: "Vitrines", I: Store },
  { id: "cupons", label: "Cupons", I: BadgePercent },
  { id: "config", label: "Ajustes", I: Settings },
];

function Login({ onOk }: { onOk: () => void }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [ver, setVer] = useState(false);
  const [erro, setErro] = useState("");
  return (
    <div className="relative grid min-h-screen place-items-center overflow-hidden bg-v-bg px-4">
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 animate-drift rounded-full bg-v-acc/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 animate-drift rounded-full bg-v-acc2/30 blur-3xl [animation-delay:-8s]" />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (email.trim().toLowerCase() === acessoPainel.email && senha === acessoPainel.senha) {
            try {
              sessionStorage.setItem(CHAVE_SESSAO, "1");
            } catch {
              /* navegação privada */
            }
            onOk();
          } else setErro("E-mail ou senha incorretos.");
        }}
        className="relative w-full max-w-[400px] animate-fadeUp rounded-[28px] bg-v-card p-7 shadow-2xl ring-1 ring-v-ink/5"
      >
        <Logo />
        <h1 className="mt-6 font-v text-[32px] leading-tight">Área da loja</h1>
        <p className="mt-1 text-[14.5px] text-v-muted">
          Entre para cadastrar produtos, vitrines e cupons.
        </p>
        <div className="mt-6 space-y-4">
          <Campo label="E-mail">
            <input
              className="field"
              type="email"
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seu@email.com.br"
            />
          </Campo>
          <Campo label="Senha">
            <div className="relative">
              <input
                className="field pr-12"
                type={ver ? "text" : "password"}
                autoComplete="current-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
              <button
                type="button"
                aria-label={ver ? "Ocultar senha" : "Mostrar senha"}
                onClick={() => setVer(!ver)}
                className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center text-v-muted"
              >
                {ver ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </Campo>
        </div>
        {erro && <p className="mt-3 text-[14px] font-semibold text-v-acc">{erro}</p>}
        <button className="btn-acc mt-6 w-full">Entrar</button>
        <a
          href={href("/")}
          className="mt-3 block text-center text-[13.5px] font-semibold text-v-muted hover:text-v-ink"
        >
          Voltar para a loja
        </a>
      </form>
    </div>
  );
}

/** Recalcula o preço de todos os produtos de um fornecedor com uma nova margem. */
function MargemRevenda() {
  const { products, saveProduct, settings } = useCatalogo();
  const { showToast } = useLoja();
  const fornecedores = [
    ...new Set(products.filter((p) => p.cost && p.supplier).map((p) => p.supplier!)),
  ];
  const [fornecedor, setFornecedor] = useState(fornecedores[0] ?? "");
  const [margem, setMargem] = useState(String(settings.defaultMargin ?? 100));
  if (!fornecedores.length) return null;
  const itens = products.filter((p) => p.cost && p.supplier === fornecedor);
  const pct = Number(margem.replace(/\D/g, "")) || 0;
  const custoMedio = itens.reduce((s, p) => s + (p.cost ?? 0), 0) / (itens.length || 1);
  return (
    <Cartao className="mb-5">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-v-soft text-v-acc">
          <TrendingUp className="h-5 w-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] font-semibold">Margem de revenda</p>
          <p className="text-[13px] text-v-muted">
            Recalcula o preço de venda (custo + margem, terminando em ,90) de todos os produtos do
            fornecedor.
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <select
          aria-label="Fornecedor"
          className="field h-11 sm:max-w-[240px]"
          value={fornecedor}
          onChange={(e) => setFornecedor(e.target.value)}
        >
          {fornecedores.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <div className="flex flex-wrap gap-2">
          {[50, 80, 100, 150].map((m) => (
            <button
              key={m}
              onClick={() => setMargem(String(m))}
              className={cx(
                "h-11 rounded-full px-3.5 text-[14px] font-semibold",
                pct === m ? "bg-v-ink text-v-bg" : "bg-v-soft",
              )}
            >
              {m}%
            </button>
          ))}
          <input
            aria-label="Margem personalizada"
            inputMode="numeric"
            value={margem}
            onChange={(e) => setMargem(e.target.value)}
            className="field h-11 w-[76px] text-center"
          />
        </div>
        <button
          className="btn-acc h-11 px-5 text-[14px] sm:ml-auto"
          onClick={() => {
            itens.forEach((p) =>
              saveProduct({
                ...p,
                marginPct: pct,
                price: precoComMargem(p.cost!, pct),
                promoPrice: undefined,
                badges: p.badges.filter((b) => b !== "oferta"),
              }),
            );
            showToast(`Margem de ${pct}% aplicada a ${itens.length} produtos`);
          }}
        >
          Aplicar a {itens.length} produtos
        </button>
      </div>
      <p className="mt-2 text-[12.5px] text-v-muted">
        Exemplo: um item de custo médio {brl(custoMedio)} passa a custar{" "}
        {brl(precoComMargem(custoMedio, pct))} para a cliente.
      </p>
    </Cartao>
  );
}

function ListaProdutos({ onEdit }: { onEdit: (p: Produto) => void }) {
  const { products, vitrines, vitrineById, saveProduct, deleteProduct } = useCatalogo();
  const { showToast } = useLoja();
  const [filtro, setFiltro] = useState("");
  const [busca, setBusca] = useState("");
  const [apagando, setApagando] = useState("");
  const lista = useMemo(
    () =>
      products
        .filter((p) => !filtro || (filtro === "revenda" ? !!p.cost : p.vitrineId === filtro))
        .filter((p) => !busca.trim() || p.name.toLowerCase().includes(busca.trim().toLowerCase()))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [products, filtro, busca],
  );
  const estoqueBaixo = products.filter((p) => p.active && estoqueTotal(p) <= 3);
  const resumo = [
    { l: "Produtos visíveis", n: products.filter((p) => p.active).length, I: Package },
    { l: "Vitrines ativas", n: vitrines.filter((v) => v.active).length, I: Store },
    { l: "Estoque baixo", n: estoqueBaixo.length, I: TriangleAlert },
    {
      l: "Lucro potencial do estoque de revenda",
      n: brl(
        products
          .filter((p) => p.cost && p.active)
          .reduce((s, p) => s + lucro(p) * estoqueTotal(p), 0),
      ),
      I: LayoutGrid,
    },
  ];
  return (
    <div>
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {resumo.map(({ l, n, I }) => (
          <Cartao key={l} className="p-4">
            <I className="h-5 w-5 text-v-acc" />
            <p
              className={cx(
                "mt-2 font-bold leading-none tabular-nums",
                typeof n === "string" ? "text-[21px]" : "text-[26px]",
              )}
            >
              {n}
            </p>
            <p className="mt-1 text-[12.5px] text-v-muted">{l}</p>
          </Cartao>
        ))}
      </div>
      <MargemRevenda />
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-v-muted" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar produto"
            aria-label="Buscar produto"
            className="field h-11 rounded-full pl-10"
          />
        </div>
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {[{ id: "", name: "Todas" }, ...vitrines, { id: "revenda", name: "Revenda" }].map((v) => (
            <button
              key={v.id}
              onClick={() => setFiltro(v.id)}
              className={cx(
                "h-10 shrink-0 rounded-full px-4 text-[13.5px] font-semibold",
                filtro === v.id ? "bg-v-ink text-v-bg" : "bg-v-card ring-1 ring-v-ink/10",
              )}
            >
              {v.name}
            </button>
          ))}
        </div>
      </div>
      <Cartao className="divide-y divide-v-ink/10 p-0">
        {lista.map((p) => {
          const v = vitrineById(p.vitrineId);
          const estoque = estoqueTotal(p);
          return (
            <div
              key={p.id}
              className={cx("flex items-center gap-3 px-3 py-3 sm:px-4", !p.active && "opacity-55")}
            >
              <button
                onClick={() => onEdit(p)}
                className="h-[68px] w-[54px] shrink-0 overflow-hidden rounded-xl bg-v-soft"
              >
                <FotoProduto product={p} />
              </button>
              <button onClick={() => onEdit(p)} className="min-w-0 flex-1 text-left">
                <p className="truncate text-[15px] font-semibold">{p.name}</p>
                <p className="truncate text-[12.5px] text-v-muted">
                  {v?.name} · {v?.categories.find((c) => c.id === p.category)?.name ?? p.category}
                </p>
                <p className="text-[13px]">
                  <b className={p.promoPrice ? "text-v-acc" : ""}>{brl(precoAtual(p))}</b>
                  <span
                    className={cx(
                      "ml-2",
                      estoque <= 3 ? "font-semibold text-[#C77712]" : "text-v-muted",
                    )}
                  >
                    {estoque} un.
                  </span>
                  {!p.active && <span className="ml-2 text-v-muted">· oculto</span>}
                  {p.cost ? <span className="ml-2 text-zap-600">+{brl(lucro(p))}/un.</span> : null}
                </p>
              </button>
              <div className="flex shrink-0 items-center">
                <button
                  aria-label={p.active ? "Ocultar" : "Mostrar"}
                  title={p.active ? "Ocultar" : "Mostrar"}
                  onClick={() => saveProduct({ ...p, active: !p.active })}
                  className="hidden h-10 w-10 place-items-center rounded-full text-v-muted hover:bg-v-ink/5 sm:grid"
                >
                  {p.active ? (
                    <Eye className="h-[18px] w-[18px]" />
                  ) : (
                    <EyeOff className="h-[18px] w-[18px]" />
                  )}
                </button>
                <button
                  aria-label="Copiar link do produto"
                  title="Copiar link"
                  onClick={async () =>
                    showToast(
                      (await copiarTexto(urlCompleta(caminhoProduto(v?.slug, p.id))))
                        ? "Link do produto copiado"
                        : "Não foi possível copiar",
                    )
                  }
                  className="hidden h-10 w-10 place-items-center rounded-full text-v-muted hover:bg-v-ink/5 sm:grid"
                >
                  <Copy className="h-[18px] w-[18px]" />
                </button>
                <button
                  aria-label="Editar"
                  onClick={() => onEdit(p)}
                  className="grid h-10 w-10 place-items-center rounded-full text-v-muted hover:bg-v-ink/5"
                >
                  <Pencil className="h-[18px] w-[18px]" />
                </button>
                {apagando === p.id ? (
                  <button
                    onClick={() => {
                      deleteProduct(p.id);
                      setApagando("");
                      showToast("Produto apagado");
                    }}
                    className="h-9 rounded-full bg-v-acc px-3 text-[12.5px] font-semibold text-v-on"
                  >
                    Apagar?
                  </button>
                ) : (
                  <button
                    aria-label="Apagar"
                    onClick={() => setApagando(p.id)}
                    className="grid h-10 w-10 place-items-center rounded-full text-v-muted hover:bg-v-ink/5"
                  >
                    <Trash2 className="h-[18px] w-[18px]" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
        {!lista.length && (
          <p className="px-4 py-10 text-center text-[14px] text-v-muted">
            Nenhum produto encontrado.
          </p>
        )}
      </Cartao>
    </div>
  );
}

export function Painel({ tab }: { tab?: string }) {
  const { vitrines, ready } = useCatalogo();
  const { showToast } = useLoja();
  const [logada, setLogada] = useState(() => {
    try {
      return sessionStorage.getItem(CHAVE_SESSAO) === "1";
    } catch {
      return false;
    }
  });
  const [editando, setEditando] = useState<Produto | null>(null);
  const aba = ABAS.find((a) => a.id === tab)?.id ?? "produtos";
  useEffect(() => aplicarTema({ style: "glow", accent: "#9E2A4E" }), []);

  if (!logada)
    return (
      <>
        <Login onOk={() => setLogada(true)} />
        <Aviso />
      </>
    );
  if (!ready)
    return <div className="grid min-h-screen place-items-center text-v-muted">Carregando…</div>;
  const novoProduto = () =>
    setEditando(produtoNovo(vitrines[0]?.id ?? "", vitrines[0]?.categories[0]?.id));

  return (
    <div className="min-h-screen bg-v-bg pb-28 lg:pb-10">
      <header className="sticky top-0 z-40 border-b border-v-ink/10 bg-v-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-[60px] max-w-[1180px] items-center gap-3 px-4">
          <Logo sub={false} />
          <span className="rounded-full bg-v-soft px-2.5 py-1 text-[12px] font-semibold text-v-acc">
            Painel
          </span>
          <nav className="ml-6 hidden gap-1 md:flex">
            {ABAS.map(({ id, label, I }) => (
              <a
                key={id}
                href={href(`/admin/${id}`)}
                className={cx(
                  "inline-flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-semibold",
                  aba === id ? "bg-v-ink text-v-bg" : "text-v-muted hover:bg-v-ink/5",
                )}
              >
                <I className="h-4 w-4" />
                {label}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <a
              href={href("/")}
              className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[14px] font-semibold text-v-muted hover:bg-v-ink/5"
            >
              <Store className="h-4 w-4" />
              <span className="hidden sm:inline">Ver loja</span>
            </a>
            <button
              onClick={() => {
                try {
                  sessionStorage.removeItem(CHAVE_SESSAO);
                } catch {
                  /* ignora */
                }
                setLogada(false);
                navegar("/");
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-[14px] font-semibold text-v-muted hover:bg-v-ink/5"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1180px] px-4 pt-6">
        {aba === "produtos" && (
          <>
            <div className="mb-5 flex items-end justify-between gap-3">
              <div>
                <h2 className="font-v text-[30px] leading-tight">Produtos</h2>
                <p className="text-[14px] text-v-muted">
                  Foto, preço, tamanho e cor — em menos de um minuto.
                </p>
              </div>
              <button
                className="btn-acc hidden h-11 px-5 text-[14px] md:flex"
                onClick={novoProduto}
              >
                <Plus className="h-4 w-4" /> Novo produto
              </button>
            </div>
            <ListaProdutos onEdit={setEditando} />
          </>
        )}
        {aba === "vitrines" && <AbaVitrines />}
        {aba === "cupons" && <AbaCupons />}
        {aba === "config" && <AbaAjustes />}
      </main>

      {aba === "produtos" && (
        <button
          onClick={novoProduto}
          className="btn-acc fixed bottom-[84px] right-4 z-40 h-14 px-6 text-[15px] shadow-[0_14px_30px_-10px_rgb(var(--v-acc)/.7)] md:hidden"
        >
          <Plus className="h-5 w-5" /> Novo produto
        </button>
      )}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-v-ink/10 bg-v-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
        aria-label="Seções do painel"
      >
        <div className="flex h-[64px]">
          {ABAS.map(({ id, label, I }) => (
            <a
              key={id}
              href={href(`/admin/${id}`)}
              className={cx(
                "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium",
                aba === id ? "text-v-acc" : "text-v-muted",
              )}
            >
              <I className="h-[22px] w-[22px]" strokeWidth={1.7} />
              {label}
            </a>
          ))}
        </div>
      </nav>
      {editando && (
        <EditorProduto
          initial={editando}
          onClose={() => setEditando(null)}
          onSaved={(p) => {
            setEditando(null);
            showToast(`“${p.name}” salvo na vitrine`);
          }}
        />
      )}
      <Aviso />
    </div>
  );
}
