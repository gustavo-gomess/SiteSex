/** Estrutura das páginas: faixa de avisos, menu de vitrines, cabeçalho, barra inferior e rodapé. */
import {
  Camera,
  Heart,
  Lock,
  Mail,
  MapPin,
  Menu,
  Package,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Tag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { Vitrine } from "../catalogos/tipos";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { cx, dataCurta, diasAte } from "../lib/formato";
import { href } from "../lib/rotas";
import { useAtendimento } from "./janelas";
import { BotaoFechar, FotoProduto, Gaveta, IconeWhatsApp, Logo } from "./ui";

/** Faixa colorida no topo com avisos que se revezam. */
export function FaixaAvisos({ vitrine }: { vitrine?: Vitrine }) {
  const { settings, couponByCode } = useCatalogo();
  const cupom = vitrine?.couponCode ? couponByCode(vitrine.couponCode) : undefined;
  const dias = diasAte(vitrine?.campaignEnd);
  const avisos: { icon: LucideIcon; text: string }[] = [
    { icon: Package, text: "Embalagem 100% discreta, sem identificação do conteúdo" },
    cupom
      ? {
          icon: Tag,
          text: `Cupom ${cupom.code}: ${cupom.discountPct}% off${vitrine?.campaignEnd ? ` até ${dataCurta(vitrine.campaignEnd)}` : ""}`,
        }
      : { icon: ShieldCheck, text: "Estoque próprio · pronta entrega" },
    { icon: Truck, text: `Frete grátis acima de R$ ${settings.freeShippingFrom}` },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % avisos.length), 4200);
    return () => clearInterval(t);
  }, [avisos.length]);
  const atual = avisos[i % avisos.length];
  return (
    <div className="bg-v-acc text-[12.5px] font-medium text-v-on">
      <div className="mx-auto flex h-9 max-w-[1280px] items-center justify-center px-4 lg:justify-between lg:px-10">
        <p key={i} className="flex animate-fadeIn items-center gap-2 truncate lg:hidden">
          <atual.icon className="h-3.5 w-3.5 shrink-0" />
          {atual.text}
        </p>
        {avisos.map((a) => (
          <p key={a.text} className="hidden items-center gap-2 lg:flex">
            <a.icon className="h-3.5 w-3.5" />
            {a.text}
          </p>
        ))}
        {dias !== null && dias <= 15 && (
          <span className="hidden rounded-full bg-black/15 px-2.5 py-0.5 xl:inline">
            Catálogo renovado em {dias} {dias === 1 ? "dia" : "dias"}
          </span>
        )}
      </div>
    </div>
  );
}

function ConteudoMenu({ current, onNavigate }: { current?: string; onNavigate?: () => void }) {
  const { activeVitrines, productsOf } = useCatalogo();
  const { favorites, cartCount, setCartOpen, setSearchOpen } = useLoja();
  const atender = useAtendimento();
  return (
    <div className="flex h-full flex-col">
      <div className="px-6 pb-4 pt-6">
        <a href={href("/")} onClick={onNavigate}>
          <Logo />
        </a>
      </div>
      <nav className="flex-1 overflow-y-auto px-3" aria-label="Vitrines">
        <p className="px-3 pb-2 pt-2 text-[12px] font-semibold text-v-muted">Vitrines</p>
        <ul className="space-y-1">
          {activeVitrines.map((v) => {
            const capa = productsOf(v.id)[0];
            const ativa = current === v.id;
            return (
              <li key={v.id}>
                <a
                  href={href(`/v/${v.slug}`)}
                  onClick={onNavigate}
                  className={cx(
                    "group flex items-center gap-3 rounded-2xl p-2 pr-3 transition",
                    ativa
                      ? "bg-v-acc text-v-on shadow-lg shadow-[rgb(var(--v-acc)/.25)]"
                      : "hover:bg-v-ink/5",
                  )}
                >
                  <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-v-soft">
                    {v.heroImage ? (
                      <img src={v.heroImage} alt="" className="h-full w-full object-cover" />
                    ) : (
                      capa && <FotoProduto product={capa} />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-1.5 text-[15px] font-semibold leading-tight">
                      <span className="truncate">{v.name}</span>
                      {v.adult && (
                        <span
                          className={cx(
                            "rounded px-1 text-[10px] font-bold",
                            ativa ? "bg-black/20" : "bg-v-acc/15 text-v-acc",
                          )}
                        >
                          +18
                        </span>
                      )}
                    </span>
                    <span
                      className={cx(
                        "block truncate text-[12.5px]",
                        ativa ? "opacity-80" : "text-v-muted",
                      )}
                    >
                      {v.partnerName ? `com ${v.partnerName}` : v.eyebrow}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="my-4 h-px bg-v-ink/10" />
        <ul className="space-y-0.5 text-[14.5px]">
          <li>
            <button
              onClick={() => {
                onNavigate?.();
                setSearchOpen(true);
              }}
              className="flex h-11 w-full items-center gap-3 rounded-xl px-3 hover:bg-v-ink/5"
            >
              <Search className="h-[18px] w-[18px]" /> Buscar
            </button>
          </li>
          <li>
            <a
              href={href("/favoritos")}
              onClick={onNavigate}
              className="flex h-11 items-center gap-3 rounded-xl px-3 hover:bg-v-ink/5"
            >
              <Heart className="h-[18px] w-[18px]" /> Favoritos{" "}
              <span className="ml-auto text-[13px] text-v-muted">{favorites.length || ""}</span>
            </a>
          </li>
          <li>
            <button
              onClick={() => {
                onNavigate?.();
                setCartOpen(true);
              }}
              className="flex h-11 w-full items-center gap-3 rounded-xl px-3 hover:bg-v-ink/5"
            >
              <ShoppingBag className="h-[18px] w-[18px]" /> Sacola{" "}
              <span className="ml-auto text-[13px] text-v-muted">{cartCount || ""}</span>
            </button>
          </li>
          <li>
            <a
              href={href("/info/entrega")}
              onClick={onNavigate}
              className="flex h-11 items-center gap-3 rounded-xl px-3 hover:bg-v-ink/5"
            >
              <Truck className="h-[18px] w-[18px]" /> Entrega e trocas
            </a>
          </li>
        </ul>
      </nav>
      <div className="space-y-2 border-t border-v-ink/10 p-4">
        <button
          onClick={() => {
            onNavigate?.();
            atender(current);
          }}
          className="btn-zap h-11 w-full text-[14px]"
        >
          <IconeWhatsApp className="h-[18px] w-[18px]" /> Atendimento
        </button>
        <a
          href={href("/admin")}
          onClick={onNavigate}
          className="flex h-10 items-center justify-center gap-2 rounded-full text-[13px] font-semibold text-v-muted hover:text-v-ink"
        >
          <Lock className="h-3.5 w-3.5" /> Área da loja
        </a>
      </div>
    </div>
  );
}

/** Menu lateral fixo no computador e gaveta no celular. */
export function MenuVitrines({ current }: { current?: string }) {
  const { menuOpen, setMenuOpen } = useLoja();
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[272px] border-r border-v-ink/10 bg-v-card/60 backdrop-blur-xl lg:block">
        <ConteudoMenu current={current} />
      </aside>
      <Gaveta open={menuOpen} onClose={() => setMenuOpen(false)} side="left" label="Menu">
        <BotaoFechar onClick={() => setMenuOpen(false)} className="absolute right-3 top-4 z-10" />
        <ConteudoMenu current={current} onNavigate={() => setMenuOpen(false)} />
      </Gaveta>
    </>
  );
}

export function Cabecalho({ title }: { title?: string }) {
  const { cartCount, setCartOpen, setMenuOpen, setSearchOpen, favorites, bump } = useLoja();
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    const fn = () => setRolou(window.scrollY > 40);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header
      className={cx(
        "sticky top-0 z-50 border-b transition-colors",
        rolou ? "border-v-ink/10 bg-v-bg/90 backdrop-blur-md" : "border-transparent bg-v-bg",
      )}
    >
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center gap-2 px-4 lg:h-[68px] lg:px-10">
        <button
          aria-label="Abrir menu de vitrines"
          onClick={() => setMenuOpen(true)}
          className="-ml-2 grid h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5 lg:hidden"
        >
          <Menu className="h-[22px] w-[22px]" strokeWidth={1.7} />
        </button>
        <a
          href={href("/")}
          className="absolute left-1/2 -translate-x-1/2 lg:hidden"
          aria-label="Página inicial"
        >
          <Logo sub={false} />
        </a>
        <p className="hidden truncate text-[14px] text-v-muted lg:block">{title}</p>
        <div className="ml-auto flex items-center">
          <button
            onClick={() => setSearchOpen(true)}
            className="mr-2 hidden h-11 w-[240px] items-center gap-2 rounded-full border border-v-ink/10 bg-v-card px-4 text-[14px] text-v-muted transition hover:border-v-ink/30 lg:flex"
          >
            <Search className="h-4 w-4" /> Buscar produtos
          </button>
          <button
            aria-label="Buscar"
            onClick={() => setSearchOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5 lg:hidden"
          >
            <Search className="h-[21px] w-[21px]" strokeWidth={1.7} />
          </button>
          <a
            href={href("/favoritos")}
            aria-label={`Favoritos (${favorites.length})`}
            className="relative hidden h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5 sm:grid"
          >
            <Heart className="h-[21px] w-[21px]" strokeWidth={1.7} />
            {favorites.length > 0 && (
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-v-acc" />
            )}
          </a>
          <button
            aria-label={`Sacola (${cartCount} itens)`}
            onClick={() => setCartOpen(true)}
            className="relative -mr-2 grid h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5"
          >
            <ShoppingBag className="h-[21px] w-[21px]" strokeWidth={1.7} />
            {cartCount > 0 && (
              <span
                key={bump}
                className="absolute right-0.5 top-0.5 grid h-[19px] min-w-[19px] animate-pop place-items-center rounded-full bg-v-acc px-1 text-[11px] font-bold tabular-nums text-v-on"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

/** Barra de navegação fixa embaixo (só no celular). */
export function BarraInferior({ route }: { route: string }) {
  const { cartCount, setCartOpen, setMenuOpen, setSearchOpen, favorites, bump } = useLoja();
  const base = "flex flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium";
  const cor = (r: string) => (route === r ? "text-v-acc" : "text-v-muted");
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-v-ink/10 bg-v-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      aria-label="Navegação principal"
    >
      <div className="flex h-[64px]">
        <button onClick={() => setMenuOpen(true)} className={cx(base, cor("v"))}>
          <Store className="h-[22px] w-[22px]" strokeWidth={1.7} />
          Vitrines
        </button>
        <button onClick={() => setSearchOpen(true)} className={cx(base, "text-v-muted")}>
          <Search className="h-[22px] w-[22px]" strokeWidth={1.7} />
          Buscar
        </button>
        <a href={href("/favoritos")} className={cx(base, cor("favoritos"), "relative")}>
          <Heart className="h-[22px] w-[22px]" strokeWidth={1.7} />
          Favoritos
          {favorites.length > 0 && (
            <span className="absolute right-[calc(50%-18px)] top-2.5 h-2 w-2 rounded-full bg-v-acc" />
          )}
        </a>
        <button onClick={() => setCartOpen(true)} className={cx(base, cor("sacola"), "relative")}>
          <ShoppingBag className="h-[22px] w-[22px]" strokeWidth={1.7} />
          Sacola
          {cartCount > 0 && (
            <span
              key={bump}
              className="absolute right-[calc(50%-22px)] top-1.5 grid h-[18px] min-w-[18px] animate-pop place-items-center rounded-full bg-v-acc px-1 text-[10.5px] font-bold text-v-on"
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}

export function Rodape({ vitrine }: { vitrine?: Vitrine }) {
  const { settings, activeVitrines } = useCatalogo();
  const atender = useAtendimento();
  const lista = "space-y-2.5 text-[14px] text-v-muted";
  const institucional: [string, string][] = [
    ["/info/sobre", "Sobre a loja"],
    ["/info/entrega", "Informações de entrega"],
    ["/info/trocas", "Política de trocas"],
    ["/info/privacidade", "Privacidade"],
    ["/info/parcerias", "Seja parceira"],
  ];
  return (
    <footer className="mt-auto border-t border-v-ink/10 bg-v-card/50 pb-28 pt-14 lg:pb-10">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-10">
        <div className="grid gap-10 border-b border-v-ink/10 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-[320px] text-[14.5px] leading-relaxed text-v-muted">
              Moda íntima, lingerie, beleza e unhas com curadoria, estoque para pronta entrega e
              atendimento humano pelo WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex h-11 items-center gap-2 rounded-full border border-v-ink/15 px-4 text-[14px]">
                <Camera className="h-4 w-4" /> {vitrine?.partnerInstagram || settings.instagram}
              </span>
              <button
                onClick={() => atender(vitrine?.id)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-zap-500 px-4 text-[14px] font-semibold text-white"
              >
                <IconeWhatsApp className="h-4 w-4" /> WhatsApp
              </button>
            </div>
          </div>
          <div>
            <p className="mb-4 text-[13px] font-semibold text-v-acc">Vitrines</p>
            <ul className={lista}>
              {activeVitrines.map((v) => (
                <li key={v.id}>
                  <a className="hover:text-v-ink" href={href(`/v/${v.slug}`)}>
                    {v.name}
                    {v.adult ? " (+18)" : ""}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[13px] font-semibold text-v-acc">Institucional</p>
            <ul className={lista}>
              {institucional.map(([caminho, nome]) => (
                <li key={caminho}>
                  <a className="hover:text-v-ink" href={href(caminho)}>
                    {nome}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[13px] font-semibold text-v-acc">Contato</p>
            <ul className={lista}>
              <li className="flex gap-2">
                <IconeWhatsApp className="mt-0.5 h-4 w-4 shrink-0" />
                {settings.whatsappDisplay}
              </li>
              <li className="flex gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                {settings.email}
              </li>
              <li className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {settings.city}
              </li>
              <li className="pt-2 text-[13px] opacity-75">Seg. a sáb., das 9h às 20h</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-6 text-[12.5px] text-v-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {settings.storeName}.{settings.demoMode ? " Protótipo com dados fictícios." : ""}
          </p>
          <p className="flex flex-wrap gap-2">
            {["Pix", "Cartão de crédito", "Dinheiro na retirada"].map((f) => (
              <span key={f} className="rounded-md border border-v-ink/15 px-2 py-1">
                {f}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
