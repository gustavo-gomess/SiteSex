import type { Arte, Cor, ProdutoDoCatalogo, Selo } from "../tipos";
import { precoComMargem } from "../../lib/formato";

/**
 * Produtos revendidos do Sex Shop Atacadão.
 * Você informa o custo e a margem; o preço de venda é calculado sozinho.
 */
export const ATACADAO = {
  nome: "Sex Shop Atacadão",
  site: "https://www.sexshopatacadao.com.br",
  fotos: "https://atacadaosexyshop.vtexassets.com/arquivos/ids/",
  margemPadrao: 100,
};

export type ItemAtacadao = {
  id: string;
  name: string;
  category: string;
  /** Preço de custo no fornecedor. */
  cost: number;
  /** Margem em % (padrão 100%). */
  margin?: number;
  stock: Record<string, number>;
  art: Arte;
  artLabel?: string;
  /** Uma cor só (vira "Padrão")... */
  color?: string;
  /** ...ou várias cores. */
  colors?: Cor[];
  bg: string;
  shortDescription: string;
  description: string;
  details: string[];
  /** Caminho da página no site do fornecedor. Ex.: "/produto-x/p". */
  path: string;
  createdAt: string;
  badges?: Selo[];
  /** Caminhos das fotos no fornecedor (depois de /arquivos/ids/). */
  images: string[];
};

export function produtoAtacadao(item: ItemAtacadao): ProdutoDoCatalogo {
  const margem = item.margin ?? ATACADAO.margemPadrao;
  return {
    id: item.id,
    name: item.name,
    category: item.category,
    price: precoComMargem(item.cost, margem),
    badges: item.badges ?? [],
    colors: item.colors ?? [{ name: "Padrão", hex: item.color ?? "#151112" }],
    stock: item.stock,
    shortDescription: item.shortDescription,
    description: item.description,
    details: [...item.details, "Siga as instruções do fabricante na embalagem"],
    images: item.images.map((foto) => ATACADAO.fotos + foto),
    art: item.art,
    artLabel: item.artLabel,
    artBrand: "",
    bg: item.bg,
    createdAt: item.createdAt,
    cost: item.cost,
    marginPct: margem,
    supplier: ATACADAO.nome,
    supplierUrl: ATACADAO.site + item.path,
  };
}
