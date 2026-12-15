/**
 * MODELO DE CATÁLOGO — copie esta pasta para criar uma vitrine nova.
 *
 * 1. Copie a pasta "_modelo" e dê um nome sem o "_" (ex.: "perfumes").
 *    O nome da pasta vira o id e deve ser igual ao campo id abaixo.
 * 2. Preencha a vitrine (textos, cores, categorias) e os produtos em produtos.ts.
 * 3. Salve. A vitrine aparece sozinha no menu e no link /#vitrine-<slug>.
 *
 * Pastas que começam com "_" (como esta) são ignoradas pela loja.
 */
import { defineCatalogo } from "../tipos";
import { produtos } from "./produtos";

export default defineCatalogo({
  id: "_modelo", // ← troque pelo nome da pasta
  vitrine: {
    slug: "modelo", // endereço: /#vitrine-modelo
    name: "Nome no menu",
    style: "glow", // "glow" = claro · "noite" = escuro e sensual
    accent: "#E0507A", // cor principal
    adult: false, // true pede confirmação de +18
    eyebrow: "Chamada curta",
    title: "Título principal da vitrine.", // a última palavra ganha destaque
    subtitle: "Texto de apoio com uma ou duas frases sobre a vitrine.",
    categories: [
      { id: "destaques", name: "Destaques" },
      { id: "kits", name: "Kits" },
    ],
    // heroImage: "/fotos/modelo/capa.jpg", // opcional; sem capa usa os próprios produtos
    // partnerName: "Nome da parceira",
    // partnerInstagram: "@parceira",
    // whatsapp: "5511988887777", // pedidos desta vitrine vão para este número
    // couponCode: "PARCEIRA10",
    campaignEnd: "2027-01-15", // contagem regressiva (AAAA-MM-DD); apague para não ter prazo
    active: true,
    order: 10, // posição no menu
  },
  // Cupons de parceria desta vitrine (opcional)
  cupons: [
    // { code: "PARCEIRA10", partner: "Nome da parceira", discountPct: 10, commissionPct: 15, active: true },
  ],
  produtos,
});
