/**
 * Tipos de um catálogo (vitrine).
 *
 * Os nomes dos campos ficam em inglês porque são os mesmos que o painel
 * administrativo grava no navegador: assim os dados antigos continuam válidos.
 */

export type Cor = { name: string; hex: string };

/** Desenho usado quando o produto não tem foto (veja src/components/arte). */
export type Arte =
  | "bra"
  | "bralette"
  | "set"
  | "body"
  | "slip"
  | "robe"
  | "pajama"
  | "panty"
  | "panty3"
  | "stockings"
  | "garter"
  | "mask"
  | "oil"
  | "candle"
  | "pebble"
  | "giftbox"
  | "lipstick"
  | "gloss"
  | "foundation"
  | "palette"
  | "blush"
  | "mascara"
  | "splash"
  | "lotion"
  | "polish"
  | "presson"
  | "ledlamp"
  | "nailfile"
  | "bullet";

export type Selo = "novidade" | "oferta" | "mais-vendido" | (string & {});

export type Produto = {
  id: string;
  /** Preenchido sozinho com o id do catálogo onde o produto está. */
  vitrineId: string;
  /** false esconde o produto da loja (continua no painel). Padrão: true. */
  active: boolean;
  name: string;
  /** id de uma das categorias da vitrine. */
  category: string;
  price: number;
  promoPrice?: number;
  badges: Selo[];
  colors: Cor[];
  /** Estoque por tamanho/versão. Ex.: { P: 3, M: 5 } ou { "Único": 10 }. */
  stock: Record<string, number>;
  shortDescription: string;
  description: string;
  details: string[];
  /** Fotos: endereço completo (https://...) ou arquivo em /public (ex.: "/fotos/batom.jpg"). */
  images?: string[];
  art?: Arte;
  artLabel?: string;
  artBrand?: string;
  /** Cor de fundo do cartão do produto. */
  bg?: string;
  /** Data de cadastro no formato AAAA-MM-DD (define as "novidades"). */
  createdAt: string;
  /** Controle de revenda (só aparece no painel). */
  cost?: number;
  marginPct?: number;
  supplier?: string;
  supplierUrl?: string;
};

export type Categoria = { id: string; name: string };

export type Vitrine = {
  id: string;
  /** Parte do endereço: /#vitrine-<slug>. */
  slug: string;
  name: string;
  /** "noite" = escuro e sensual (pede confirmação de +18 se adult). "glow" = claro. */
  style: "noite" | "glow";
  /** Cor principal da vitrine. */
  accent: string;
  adult: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  categories: Categoria[];
  heroImage?: string;
  couponCode?: string;
  partnerName?: string;
  partnerInstagram?: string;
  /** WhatsApp da parceira: pedidos só desta vitrine vão para este número. */
  whatsapp?: string;
  /** Fim da campanha (AAAA-MM-DD), mostrado como contagem regressiva. */
  campaignEnd?: string;
  active: boolean;
  /** Posição no menu (menor aparece primeiro). */
  order: number;
};

export type Cupom = {
  code: string;
  partner: string;
  discountPct: number;
  commissionPct: number;
  /** Vazio = vale para a loja toda. */
  vitrineId?: string;
  active: boolean;
};

export type Configuracoes = {
  storeName: string;
  whatsapp: string;
  whatsappDisplay: string;
  instagram: string;
  email: string;
  city: string;
  freeShippingFrom: number;
  homeVitrine: string;
  defaultMargin: number;
  demoMode: boolean;
};

/** Produto como se escreve no arquivo do catálogo: vitrineId e active são opcionais. */
export type ProdutoDoCatalogo = Omit<Produto, "vitrineId" | "active"> & { active?: boolean };

export type Catalogo = {
  /** Igual ao nome da pasta. */
  id: string;
  vitrine: Omit<Vitrine, "id">;
  /** Cupons de parceria desta vitrine (sem vitrineId: é preenchido sozinho). */
  cupons?: Omit<Cupom, "vitrineId">[];
  produtos: ProdutoDoCatalogo[];
};

/** Só serve para o editor ajudar com os campos (autocompletar e avisos). */
export function defineCatalogo(catalogo: Catalogo): Catalogo {
  return catalogo;
}
