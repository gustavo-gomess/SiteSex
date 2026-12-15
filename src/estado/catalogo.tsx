/**
 * Catálogo em uso: começa com os arquivos de src/catalogos e guarda no navegador
 * tudo o que for alterado pelo painel administrativo.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  cuponsDasVitrines,
  produtosIniciais,
  vitrinesIniciais,
  type Configuracoes,
  type Cupom,
  type Produto,
  type Vitrine,
} from "../catalogos";
import { configuracoes, cuponsGerais, VERSAO_DADOS } from "../loja";
import { lerGrande, salvarGrande } from "../lib/armazenamento";

export type DadosDaLoja = {
  version: number;
  vitrines: Vitrine[];
  products: Produto[];
  coupons: Cupom[];
  settings: Configuracoes;
  /** Catálogos (pastas) que já existiam quando estes dados foram salvos. */
  known?: string[];
};

export const dadosIniciais = (): DadosDaLoja => ({
  version: VERSAO_DADOS,
  vitrines: vitrinesIniciais.map((v) => ({ ...v, categories: [...v.categories] })),
  products: produtosIniciais.map((p) => ({ ...p })),
  coupons: [...cuponsDasVitrines, ...cuponsGerais].map((c) => ({ ...c })),
  settings: { ...configuracoes },
  known: vitrinesIniciais.map((v) => v.id),
});

/**
 * Dados salvos pelo painel + catálogos (pastas) criados depois disso.
 * Assim, uma pasta nova em src/catalogos aparece mesmo num navegador que já usou o painel.
 */
function comCatalogosNovos(salvo: DadosDaLoja): DadosDaLoja {
  const conhecidos = new Set(salvo.known ?? salvo.vitrines.map((v) => v.id));
  const novos = vitrinesIniciais.filter(
    (v) => !conhecidos.has(v.id) && !salvo.vitrines.some((x) => x.id === v.id),
  );
  if (!novos.length && salvo.known) return salvo;
  const ids = new Set(novos.map((v) => v.id));
  return {
    ...salvo,
    vitrines: [...salvo.vitrines, ...novos.map((v) => ({ ...v, categories: [...v.categories] }))],
    products: [
      ...salvo.products,
      ...produtosIniciais.filter((p) => ids.has(p.vitrineId)).map((p) => ({ ...p })),
    ],
    coupons: [
      ...salvo.coupons,
      ...cuponsDasVitrines.filter(
        (c) => ids.has(c.vitrineId ?? "") && !salvo.coupons.some((x) => x.code === c.code),
      ),
    ],
    known: [...new Set([...conhecidos, ...vitrinesIniciais.map((v) => v.id)])],
  };
}

const CHAVE = "catalog";

function useCatalogoInterno() {
  const [dados, setDados] = useState(dadosIniciais);
  const [pronto, setPronto] = useState(false);

  useEffect(() => {
    lerGrande<DadosDaLoja>(CHAVE).then((salvo) => {
      if (salvo && salvo.version === VERSAO_DADOS && Array.isArray(salvo.products))
        setDados(comCatalogosNovos(salvo));
      setPronto(true);
    });
  }, []);

  const alterar = useCallback((fn: (d: DadosDaLoja) => DadosDaLoja) => {
    setDados((atual) => {
      const novo = fn(atual);
      salvarGrande(CHAVE, novo);
      return novo;
    });
  }, []);

  return useMemo(() => {
    const vitrines = [...dados.vitrines].sort((a, b) => a.order - b.order);
    return {
      data: dados,
      ready: pronto,
      vitrines,
      activeVitrines: vitrines.filter((v) => v.active),
      products: dados.products,
      settings: dados.settings,
      vitrineBySlug: (slug: string) => dados.vitrines.find((v) => v.slug === slug),
      vitrineById: (id?: string) => dados.vitrines.find((v) => v.id === id),
      productById: (id: string) => dados.products.find((p) => p.id === id),
      productsOf: (vitrineId: string) =>
        dados.products.filter((p) => p.vitrineId === vitrineId && p.active),
      couponByCode: (codigo: string) =>
        dados.coupons.find((c) => c.code.toUpperCase() === codigo.trim().toUpperCase() && c.active),
      saveProduct: (p: Produto) =>
        alterar((d) => ({
          ...d,
          products: d.products.some((x) => x.id === p.id)
            ? d.products.map((x) => (x.id === p.id ? p : x))
            : [p, ...d.products],
        })),
      deleteProduct: (id: string) =>
        alterar((d) => ({ ...d, products: d.products.filter((p) => p.id !== id) })),
      saveVitrine: (v: Vitrine, idAnterior?: string) =>
        alterar((d) => {
          const id = idAnterior ?? v.id;
          const existe = d.vitrines.some((x) => x.id === id);
          return {
            ...d,
            vitrines: existe ? d.vitrines.map((x) => (x.id === id ? v : x)) : [...d.vitrines, v],
          };
        }),
      deleteVitrine: (id: string) =>
        alterar((d) => ({
          ...d,
          vitrines: d.vitrines.filter((v) => v.id !== id),
          products: d.products.filter((p) => p.vitrineId !== id),
        })),
      saveCoupon: (c: Cupom, codigoAnterior?: string) =>
        alterar((d) => {
          const codigo = (codigoAnterior ?? c.code).toUpperCase();
          const existe = d.coupons.some((x) => x.code.toUpperCase() === codigo);
          return {
            ...d,
            coupons: existe
              ? d.coupons.map((x) => (x.code.toUpperCase() === codigo ? c : x))
              : [...d.coupons, c],
          };
        }),
      deleteCoupon: (codigo: string) =>
        alterar((d) => ({ ...d, coupons: d.coupons.filter((c) => c.code !== codigo) })),
      saveSettings: (s: Configuracoes) => alterar((d) => ({ ...d, settings: s })),
      replaceAll: (novo: DadosDaLoja) => alterar(() => ({ ...novo, version: VERSAO_DADOS })),
      resetDemo: () => alterar(() => dadosIniciais()),
    };
  }, [dados, pronto, alterar]);
}

type ValorCatalogo = ReturnType<typeof useCatalogoInterno>;
const Contexto = createContext<ValorCatalogo | null>(null);

export function CatalogoProvider({ children }: { children: ReactNode }) {
  return <Contexto.Provider value={useCatalogoInterno()}>{children}</Contexto.Provider>;
}

export function useCatalogo() {
  const valor = useContext(Contexto);
  if (!valor) throw Error("useCatalogo fora do CatalogoProvider");
  return valor;
}
