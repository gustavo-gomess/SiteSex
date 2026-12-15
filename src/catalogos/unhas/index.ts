import { defineCatalogo } from "../tipos";
import { produtos } from "./produtos";

export default defineCatalogo({
  id: "unhas",
  vitrine: {
    slug: "unhas",
    name: "Unhas",
    style: "glow",
    accent: "#8B5CC7",
    adult: false,
    eyebrow: "Nail bar em casa",
    title: "Unhas impecáveis, sem sair de casa.",
    subtitle:
      "Esmaltes efeito gel, unhas postiças, cabine LED e tudo para cuidar das unhas com preço de parceria.",
    categories: [
      {
        id: "esmaltes",
        name: "Esmaltes",
      },
      {
        id: "gel",
        name: "Gel & cabine",
      },
      {
        id: "posticas",
        name: "Unhas postiças",
      },
      {
        id: "cuidados",
        name: "Cuidados",
      },
    ],
    partnerName: "Bia Nails",
    partnerInstagram: "@bianails",
    couponCode: "BIANAILS",
    campaignEnd: "2026-12-22",
    active: true,
    order: 3,
  },
  cupons: [
    {
      code: "BIANAILS",
      partner: "Bia Nails",
      discountPct: 10,
      commissionPct: 15,
      active: true,
    },
  ],
  produtos: produtos,
});
