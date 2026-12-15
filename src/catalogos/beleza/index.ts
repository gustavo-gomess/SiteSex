import { defineCatalogo } from "../tipos";
import { produtos } from "./produtos";

export default defineCatalogo({
  id: "beleza",
  vitrine: {
    slug: "beleza",
    name: "Beleza & Make",
    style: "glow",
    accent: "#E0507A",
    adult: false,
    eyebrow: "Make, body splash & cuidados",
    title: "Seu glow começa aqui.",
    subtitle:
      "Maquiagem, body splash importado e cuidados com a pele em promoções que mudam a cada 15 dias.",
    categories: [
      {
        id: "maquiagem",
        name: "Maquiagem",
      },
      {
        id: "body-splash",
        name: "Body splash",
      },
      {
        id: "cuidados",
        name: "Cuidados",
      },
    ],
    partnerName: "Ju Makes",
    partnerInstagram: "@jumakes.store",
    couponCode: "JUMAKE10",
    campaignEnd: "2026-12-29",
    active: true,
    order: 2,
  },
  cupons: [
    {
      code: "JUMAKE10",
      partner: "Ju Makes",
      discountPct: 10,
      commissionPct: 15,
      active: true,
    },
  ],
  produtos: produtos,
});
