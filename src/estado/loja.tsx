/** Sacola, favoritos, cupom, checkout e as janelas abertas (sacola, menu, busca...). */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Produto } from "../catalogos/tipos";
import { local } from "../lib/armazenamento";
import { totais, type DadosCheckout, type ItemSacola } from "../lib/pedido";
import { useCatalogo } from "./catalogo";

export type Aviso = { id: number; text: string; product?: Produto };
/** Pedido pronto para abrir no WhatsApp (janela de confirmação). */
export type PedidoWhatsApp = {
  context: "sacola" | "produto" | "atendimento";
  orderCode?: string;
  phone: string;
  to: string;
  message: string;
};

function useLojaInterna() {
  const { productById, couponByCode, ready } = useCatalogo();
  const [sacola, setSacola] = useState<ItemSacola[]>(() => local.get("elia.cart", []));
  const [favoritos, setFavoritos] = useState<string[]>(() => local.get("elia.favs", []));
  const [codigoCupom, setCodigoCupom] = useState<string>(() => local.get("elia.coupon", ""));
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toast, setToast] = useState<Aviso | null>(null);
  const [whatsapp, setWhatsapp] = useState<PedidoWhatsApp | null>(null);
  const [bump, setBump] = useState(0);
  const [quick, setQuick] = useState<Produto | null>(null);
  const [adultOk, setAdultOk] = useState<boolean>(() => local.get("elia.18", false));
  const [lastVitrine, setLast] = useState<string>(() => local.get("elia.last", ""));
  const [checkout, setCheckout] = useState<DadosCheckout>(() =>
    local.get("elia.checkout", {
      name: "",
      delivery: "entrega",
      address: "",
      payment: "Pix",
      notes: "",
    }),
  );
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => local.set("elia.cart", sacola), [sacola]);
  useEffect(() => local.set("elia.favs", favoritos), [favoritos]);
  useEffect(() => local.set("elia.checkout", checkout), [checkout]);
  useEffect(() => local.set("elia.coupon", codigoCupom), [codigoCupom]);
  // Tira da sacola produtos que não existem mais.
  useEffect(() => {
    if (ready) setSacola((s) => s.filter((i) => productById(i.productId)));
  }, [ready, productById]);

  const showToast = useCallback((text: string, product?: Produto) => {
    window.clearTimeout(timer.current);
    setToast({ id: Date.now(), text, product });
    timer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const coupon = codigoCupom ? (couponByCode(codigoCupom) ?? null) : null;

  return useMemo(
    () => ({
      cart: sacola,
      cartCount: sacola.reduce((n, i) => n + i.qty, 0),
      totals: totais(sacola, productById, coupon),
      addToCart: (p: Produto, tamanho: string, cor: string, qtd = 1) => {
        const key = `${p.id}|${tamanho}|${cor}`;
        const max = p.stock[tamanho] ?? 0;
        setSacola((s) =>
          s.find((i) => i.key === key)
            ? s.map((i) => (i.key === key ? { ...i, qty: Math.min(max, i.qty + qtd) } : i))
            : [...s, { key, productId: p.id, size: tamanho, color: cor, qty: Math.min(max, qtd) }],
        );
        setBump((b) => b + 1);
        showToast("Adicionado à sacola", p);
      },
      setQty: (key: string, qtd: number) =>
        setSacola((s) =>
          s.map((i) => {
            if (i.key !== key) return i;
            const max = productById(i.productId)?.stock[i.size] ?? 1;
            return { ...i, qty: Math.max(1, Math.min(max, qtd)) };
          }),
        ),
      removeItem: (key: string) => setSacola((s) => s.filter((i) => i.key !== key)),
      clearCart: () => setSacola([]),
      favorites: favoritos,
      toggleFavorite: (id: string) => {
        const ja = favoritos.includes(id);
        setFavoritos(ja ? favoritos.filter((f) => f !== id) : [...favoritos, id]);
        showToast(ja ? "Removido dos favoritos" : "Salvo nos favoritos", productById(id));
      },
      isFavorite: (id: string) => favoritos.includes(id),
      coupon,
      /** silencioso = não mostra aviso de cupom inválido. */
      applyCoupon: (codigo: string, silencioso?: boolean) => {
        const c = couponByCode(codigo);
        if (c) {
          setCodigoCupom(c.code);
          showToast(`Cupom ${c.code} aplicado: ${c.discountPct}% off`);
          return true;
        }
        if (!silencioso) showToast("Cupom inválido ou expirado");
        return false;
      },
      removeCoupon: () => setCodigoCupom(""),
      cartOpen,
      setCartOpen,
      menuOpen,
      setMenuOpen,
      searchOpen,
      setSearchOpen,
      toast,
      showToast,
      whatsapp,
      openWhatsApp: (pedido: PedidoWhatsApp) => {
        setCartOpen(false);
        setQuick(null);
        setWhatsapp(pedido);
      },
      closeWhatsApp: () => setWhatsapp(null),
      checkout,
      setCheckout,
      bump,
      quick,
      setQuick,
      adultOk,
      acceptAdult: () => {
        setAdultOk(true);
        local.set("elia.18", true);
      },
      lastVitrine,
      setLastVitrine: (id: string) => {
        setLast(id);
        local.set("elia.last", id);
      },
    }),
    [
      sacola,
      favoritos,
      coupon,
      cartOpen,
      menuOpen,
      searchOpen,
      toast,
      whatsapp,
      checkout,
      bump,
      quick,
      adultOk,
      lastVitrine,
      productById,
      couponByCode,
      showToast,
    ],
  );
}

type ValorLoja = ReturnType<typeof useLojaInterna>;
const Contexto = createContext<ValorLoja | null>(null);

export function LojaProvider({ children }: { children: ReactNode }) {
  return <Contexto.Provider value={useLojaInterna()}>{children}</Contexto.Provider>;
}

export function useLoja() {
  const valor = useContext(Contexto);
  if (!valor) throw Error("useLoja fora do LojaProvider");
  return valor;
}
