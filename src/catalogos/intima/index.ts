import { defineCatalogo } from "../tipos";
import { produtos } from "./produtos";
import { produtosAtacadao } from "./atacadao";

export default defineCatalogo({
  id: "intima",
  vitrine: {
    slug: "intima",
    name: "Íntima & Sensual",
    style: "noite",
    accent: "#D2335F",
    adult: true,
    eyebrow: "Coleção noturna · +18",
    title: "Desejo, autoestima e um toque de ousadia.",
    subtitle:
      "Lingerie, bodies e itens sensuais selecionados para quem não tem medo de se sentir bem. Pronta entrega e embalagem 100% discreta.",
    categories: [
      {
        id: "lingerie",
        name: "Lingerie",
      },
      {
        id: "conjuntos",
        name: "Conjuntos",
      },
      {
        id: "bodies",
        name: "Bodies",
      },
      {
        id: "pijamas",
        name: "Camisolas & robes",
      },
      {
        id: "moda-intima",
        name: "Moda íntima",
      },
      {
        id: "acessorios",
        name: "Acessórios",
      },
      {
        id: "sensual",
        name: "Sensual",
      },
      {
        id: "cosmeticos",
        name: "Cosméticos eróticos",
      },
      {
        id: "vibradores",
        name: "Vibradores",
      },
      {
        id: "calcinhas",
        name: "Calcinhas",
      },
      {
        id: "cuidados-intimos",
        name: "Cuidados íntimos",
      },
    ],
    couponCode: "CAROL15",
    partnerName: "",
    campaignEnd: "2026-12-29",
    active: true,
    order: 1,
  },
  cupons: [
    {
      code: "CAROL15",
      partner: "Carol Splash",
      discountPct: 15,
      commissionPct: 10,
      active: true,
    },
  ],
  produtos: [...produtos, ...produtosAtacadao],
});
