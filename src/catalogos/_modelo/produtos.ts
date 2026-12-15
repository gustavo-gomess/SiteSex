import type { ProdutoDoCatalogo } from "../tipos";

/**
 * Produtos da vitrine. Cada id precisa ser único na loja toda
 * (use um prefixo da vitrine, ex.: "pf01", "pf02"...).
 *
 * Fotos: endereço completo (https://...) ou um arquivo em public/fotos
 * (ex.: public/fotos/modelo/item1.jpg → "/fotos/modelo/item1.jpg").
 * Sem foto, a loja usa o desenho indicado em "art".
 */
export const produtos: ProdutoDoCatalogo[] = [
  {
    id: "mo01",
    name: "Nome do produto",
    category: "destaques", // id de uma das categorias da vitrine
    price: 79.9,
    // promoPrice: 59.9, // preço promocional (ganha selo de oferta)
    badges: ["novidade"],
    colors: [{ name: "Rosa", hex: "#E888A8" }],
    stock: { Único: 10 }, // ou { P: 2, M: 5, G: 3 }
    shortDescription: "Uma frase curta que aparece no cartão.",
    description: "Descrição completa: material, para quem é, como usar.",
    details: ["Detalhe 1", "Detalhe 2"],
    images: [],
    art: "giftbox",
    createdAt: "2026-12-15",
    // Revenda (só aparece no painel):
    // cost: 39.9, marginPct: 100, supplier: "Fornecedor", supplierUrl: "https://...",
  },
];
