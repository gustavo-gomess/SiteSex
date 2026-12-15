// Gerado a partir da loja original. Edite à vontade.
import type { ProdutoDoCatalogo } from "../tipos";

export const produtos: ProdutoDoCatalogo[] = [
  {
    id: "b01",
    name: "Batom Matte Veludo",
    category: "maquiagem",
    price: 39.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Nude rosé",
        hex: "#C47F7A",
      },
      {
        name: "Vermelho",
        hex: "#B3122E",
      },
      {
        name: "Vinho",
        hex: "#6B1630",
      },
      {
        name: "Malva",
        hex: "#9C5C73",
      },
    ],
    stock: {
      Único: 18,
    },
    shortDescription: "Cor intensa, acabamento matte e toque macio.",
    description:
      "Fórmula cremosa que seca matte sem ressecar, com alta pigmentação em uma só camada. Longa duração e conforto o dia inteiro.",
    details: [
      "3,5 g",
      "Acabamento matte aveludado",
      "Vegano e cruelty-free",
      "Com manteiga de karité",
    ],
    art: "lipstick",
    bg: "#F7E1DF",
    createdAt: "2026-12-09",
  },
  {
    id: "b02",
    name: "Gloss Glass Lips",
    category: "maquiagem",
    price: 34.9,
    promoPrice: 27.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Cristal",
        hex: "#F2C6C8",
      },
      {
        name: "Pêssego",
        hex: "#F0A487",
      },
      {
        name: "Cereja",
        hex: "#C2264A",
      },
    ],
    stock: {
      Único: 22,
    },
    shortDescription: "Efeito vidro com brilho espelhado e sem grudar.",
    description:
      "Gloss de alto brilho com efeito volume e textura leve que não gruda. Pode ser usado sozinho ou sobre o batom.",
    details: ["5 ml", "Efeito volume", "Com ácido hialurônico", "Aplicador macio"],
    art: "gloss",
    bg: "#FBE9EC",
    createdAt: "2026-11-20",
  },
  {
    id: "b03",
    name: "Base Pele de Seda",
    category: "maquiagem",
    price: 59.9,
    badges: [],
    colors: [
      {
        name: "Acabamento natural",
        hex: "#D9A882",
      },
    ],
    stock: {
      "Clara 1": 6,
      "Clara 2": 8,
      "Média 3": 9,
      "Média 4": 7,
      "Escura 5": 5,
      "Escura 6": 3,
    },
    shortDescription: "Cobertura média construível com efeito pele real.",
    description:
      "Base líquida de cobertura média e construível, com acabamento natural e textura sérum que não pesa. Seis tons para todos os subtons.",
    details: ["30 ml", "FPS 20", "Acabamento natural", "Seis tons"],
    art: "foundation",
    bg: "#F8E6D9",
    createdAt: "2026-10-30",
  },
  {
    id: "b04",
    name: "Paleta Sunset 12 Cores",
    category: "maquiagem",
    price: 79.9,
    promoPrice: 64.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Sunset",
        hex: "#C8654A",
      },
      {
        name: "Rosé",
        hex: "#B9667A",
      },
    ],
    stock: {
      Único: 9,
    },
    shortDescription: "Mattes e cintilantes em tons quentes, com espelho.",
    description:
      "Doze sombras entre mattes aveludados e cintilantes metálicos, em tons quentes que vão do dia à noite. Estojo com espelho.",
    details: ["12 cores", "Mattes e cintilantes", "Alta pigmentação", "Estojo com espelho"],
    art: "palette",
    bg: "#F6EEE6",
    createdAt: "2026-11-05",
  },
  {
    id: "b05",
    name: "Blush Cremoso",
    category: "maquiagem",
    price: 36.9,
    badges: [],
    colors: [
      {
        name: "Pêssego",
        hex: "#EE9A80",
      },
      {
        name: "Rosa",
        hex: "#E07B93",
      },
      {
        name: "Terracota",
        hex: "#C46A50",
      },
    ],
    stock: {
      Único: 14,
    },
    shortDescription: "Textura creme que se funde à pele com efeito saudável.",
    description:
      "Blush em creme fácil de esfumar com os dedos, com efeito corado natural. Pode ser usado também nos lábios.",
    details: ["5 g", "Multifuncional: bochecha e lábios", "Acabamento acetinado", "Com espelho"],
    art: "blush",
    bg: "#F7E1DF",
    createdAt: "2026-09-28",
  },
  {
    id: "b06",
    name: "Máscara Volume XL",
    category: "maquiagem",
    price: 44.9,
    badges: [],
    colors: [
      {
        name: "Preto intenso",
        hex: "#151112",
      },
    ],
    stock: {
      Único: 4,
    },
    shortDescription: "Volume e curvatura sem empelotar.",
    description:
      "Máscara de cílios com escova em silicone que separa fio a fio e entrega volume dramático. Não borra e não esfarela.",
    details: [
      "9 ml",
      "Escova em silicone",
      "À prova d’água",
      "Removível com demaquilante bifásico",
    ],
    art: "mascara",
    bg: "#F6EEE6",
    createdAt: "2026-08-14",
  },
  {
    id: "b07",
    name: "Body Splash Vanilla Cashmere",
    category: "body-splash",
    price: 89.9,
    promoPrice: 74.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Vanilla Cashmere",
        hex: "#E8C7A0",
      },
    ],
    stock: {
      "250 ml": 12,
    },
    shortDescription: "Importado. Baunilha cremosa com fundo amadeirado.",
    description:
      "Body splash importado com notas de baunilha, flor de laranjeira e cashmere. Fixação suave e perfume que acompanha o dia.",
    details: [
      "250 ml",
      "Importado",
      "Notas: baunilha, flor de laranjeira, cashmere",
      "Use após o banho",
    ],
    art: "splash",
    bg: "#F8E6D9",
    createdAt: "2026-11-25",
  },
  {
    id: "b08",
    name: "Body Splash Coco Blossom",
    category: "body-splash",
    price: 89.9,
    badges: [],
    colors: [
      {
        name: "Coco Blossom",
        hex: "#F2D6D9",
      },
    ],
    stock: {
      "250 ml": 8,
    },
    shortDescription: "Importado. Coco, flores brancas e almíscar.",
    description:
      "Fragrância solar e delicada com coco, flores brancas e almíscar. Leve para usar a qualquer hora.",
    details: ["250 ml", "Importado", "Notas: coco, jasmim, almíscar", "Use após o banho"],
    art: "splash",
    bg: "#FBE9EC",
    createdAt: "2026-10-12",
  },
  {
    id: "b09",
    name: "Body Splash Cherry Night",
    category: "body-splash",
    price: 94.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Cherry Night",
        hex: "#B4234B",
      },
    ],
    stock: {
      "250 ml": 3,
    },
    shortDescription: "Importado. Cereja negra, ameixa e âmbar.",
    description: "O mais intenso da linha: cereja negra, ameixa e âmbar. Perfeito para a noite.",
    details: ["250 ml", "Importado", "Notas: cereja negra, ameixa, âmbar", "Edição limitada"],
    art: "splash",
    bg: "#F7E1DF",
    createdAt: "2026-12-10",
  },
  {
    id: "b10",
    name: "Hidratante Corporal Glow",
    category: "cuidados",
    price: 59.9,
    badges: [],
    colors: [
      {
        name: "Iluminador dourado",
        hex: "#E9C79B",
      },
    ],
    stock: {
      "200 ml": 10,
    },
    shortDescription: "Hidratação 24h com partículas de brilho dourado.",
    description:
      "Loção corporal de absorção rápida com partículas finas de brilho dourado. Pele macia, perfumada e iluminada.",
    details: ["200 ml", "Hidratação 24h", "Com manteiga de karité", "Brilho dourado sutil"],
    art: "lotion",
    bg: "#F6EEE6",
    createdAt: "2026-09-18",
  },
  {
    id: "b11",
    name: "Kit Glow Completo",
    category: "cuidados",
    price: 199.9,
    promoPrice: 159.9,
    badges: ["combo", "oferta"],
    colors: [
      {
        name: "Edição rosé",
        hex: "#D9718C",
      },
    ],
    stock: {
      Kit: 5,
    },
    shortDescription: "Body splash, hidratante, batom e gloss em caixa presente.",
    description:
      "Kit com Body Splash Vanilla Cashmere, Hidratante Glow, Batom Matte Veludo e Gloss Glass Lips. Embalado para presente.",
    details: ["Body splash 250 ml", "Hidratante 200 ml", "Batom + gloss", "Caixa presente"],
    art: "giftbox",
    bg: "#FBE9EC",
    createdAt: "2026-12-01",
  },
];
