// Gerado a partir da loja original. Edite à vontade.
import type { ProdutoDoCatalogo } from "../tipos";

/** Produtos próprios (desativados na demonstração: active: false). */
export const produtos: ProdutoDoCatalogo[] = [
  {
    active: false,
    id: "p01",
    name: "Sutiã Renda Chantilly",
    category: "lingerie",
    price: 129.9,
    promoPrice: 99.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      P: 4,
      M: 7,
      G: 5,
      GG: 0,
    },
    shortDescription: "Renda francesa com bojo leve e alças reguláveis.",
    description:
      "Inspirado na renda chantilly, tem bojo leve que modela sem marcar e acabamento em festonê nas bordas. Um clássico para usar todos os dias ou em ocasiões especiais.",
    details: [
      "Renda 88% poliamida, 12% elastano",
      "Bojo leve removível",
      "Alças reguláveis",
      "Fecho com 3 ajustes",
    ],
    art: "bra",
    bg: "#ECDCCD",
    createdAt: "2026-10-02",
  },
  {
    active: false,
    id: "p02",
    name: "Sutiã Balconet Seda",
    category: "lingerie",
    price: 149.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
      {
        name: "Off-white",
        hex: "#F3ECE3",
      },
    ],
    stock: {
      P: 3,
      M: 6,
      G: 4,
      GG: 2,
    },
    shortDescription: "Decote balconet em toque de seda acetinado.",
    description:
      "Corte balconet que valoriza o colo, com tecido de toque acetinado e fino acabamento em vivo. Discreto sob a roupa, elegante quando aparece.",
    details: [
      "Toque de seda (poliamida acetinada)",
      "Aro flexível",
      "Alças removíveis",
      "Lavar à mão",
    ],
    art: "bralette",
    bg: "#F3ECE3",
    createdAt: "2026-12-01",
  },
  {
    active: false,
    id: "p03",
    name: "Conjunto Aurora",
    category: "conjuntos",
    price: 219.9,
    promoPrice: 179.9,
    badges: ["novidade", "oferta"],
    colors: [
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      P: 2,
      M: 5,
      G: 3,
      GG: 1,
    },
    shortDescription: "Sutiã com bojo e calcinha em renda bordô.",
    description:
      "Nosso conjunto mais pedido. Renda bordô com transparência na medida, sutiã com bojo e calcinha de cós alto que alonga a silhueta.",
    details: [
      "Sutiã com bojo + calcinha cós alto",
      "Renda com elastano",
      "Forro em algodão",
      "Vendido como conjunto",
    ],
    art: "set",
    bg: "#F0DCD6",
    createdAt: "2026-11-28",
  },
  {
    active: false,
    id: "p04",
    name: "Conjunto Noir Tule",
    category: "conjuntos",
    price: 239.9,
    badges: [],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      P: 1,
      M: 2,
      G: 0,
      GG: 0,
    },
    shortDescription: "Tule com bordado delicado e detalhes em fita.",
    description:
      "Tule fino com bordado floral e fitas de cetim. Peça de presença, para quem gosta de sofisticação com um toque ousado.",
    details: ["Tule bordado", "Sutiã sem bojo", "Calcinha fio duplo", "Fitas de cetim"],
    art: "set",
    bg: "#E4DDD6",
    createdAt: "2026-09-14",
  },
  {
    active: false,
    id: "p05",
    name: "Conjunto Pétala",
    category: "conjuntos",
    price: 199.9,
    badges: [],
    colors: [
      {
        name: "Rosé",
        hex: "#D7A49A",
      },
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
    ],
    stock: {
      P: 5,
      M: 8,
      G: 6,
      GG: 3,
    },
    shortDescription: "Microfibra macia com renda nas bordas.",
    description:
      "Conforto de microfibra com acabamento em renda delicada. Feito para durar o dia inteiro sem perder a delicadeza.",
    details: ["Microfibra + renda", "Sutiã sem aro", "Calcinha biquíni", "Toque ultramacio"],
    art: "set",
    bg: "#F3ECE3",
    createdAt: "2026-08-20",
  },
  {
    active: false,
    id: "p06",
    name: "Body Cetim Lumière",
    category: "bodies",
    price: 189.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Champagne",
        hex: "#E2C9A6",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      P: 3,
      M: 4,
      G: 4,
      GG: 2,
    },
    shortDescription: "Cetim com brilho suave e decote em V.",
    description:
      "Body em cetim com brilho acetinado, decote em V e costas abertas. Funciona como lingerie e também como peça de look com blazer ou saia.",
    details: [
      "Cetim com elastano",
      "Decote V profundo",
      "Fechamento com colchetes",
      "Alças finas reguláveis",
    ],
    art: "body",
    bg: "#1C1517",
    createdAt: "2026-12-05",
  },
  {
    active: false,
    id: "p07",
    name: "Body Renda Marselha",
    category: "bodies",
    price: 209.9,
    promoPrice: 169.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      P: 2,
      M: 3,
      G: 1,
      GG: 0,
    },
    shortDescription: "Renda integral com recortes que modelam.",
    description:
      "Renda integral com recortes estratégicos que desenham a cintura. Toque macio e caimento perfeito.",
    details: ["Renda integral", "Recortes modeladores", "Fechamento com colchetes", "Lavar à mão"],
    art: "body",
    bg: "#ECDCCD",
    createdAt: "2026-07-30",
  },
  {
    active: false,
    id: "p08",
    name: "Pijama Cetim Clássico",
    category: "pijamas",
    price: 259.9,
    badges: [],
    colors: [
      {
        name: "Off-white",
        hex: "#F6EFE7",
      },
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      P: 4,
      M: 6,
      G: 5,
      GG: 3,
    },
    shortDescription: "Camisa e calça em cetim com vivos contrastantes.",
    description:
      "O pijama de alfaiataria: camisa de botões com gola e calça de cós com elástico, em cetim fluido com vivos contrastantes.",
    details: [
      "Cetim fluido",
      "Camisa manga longa + calça",
      "Vivos contrastantes",
      "Bolso no peito",
    ],
    art: "pajama",
    bg: "#E4DDD6",
    createdAt: "2026-10-18",
  },
  {
    active: false,
    id: "p09",
    name: "Camisola Seda Lua",
    category: "pijamas",
    price: 179.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
      {
        name: "Champagne",
        hex: "#E2C9A6",
      },
    ],
    stock: {
      P: 3,
      M: 5,
      G: 4,
      GG: 2,
    },
    shortDescription: "Camisola midi com renda no decote.",
    description:
      "Camisola midi de toque sedoso, com renda no decote e alças finas. Leve, fluida e confortável.",
    details: ["Toque de seda", "Comprimento midi", "Renda no decote", "Alças reguláveis"],
    art: "slip",
    bg: "#F0DCD6",
    createdAt: "2026-12-08",
  },
  {
    active: false,
    id: "p10",
    name: "Robe Kimono Cetim",
    category: "pijamas",
    price: 229.9,
    promoPrice: 189.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      "P/M": 6,
      "G/GG": 4,
    },
    shortDescription: "Robe com mangas amplas e faixa na cintura.",
    description:
      "Robe estilo kimono com mangas amplas, faixa para amarrar e bordas com acabamento em renda. Ideal para completar qualquer conjunto.",
    details: ["Cetim fluido", "Mangas amplas", "Faixa removível", "Bordas em renda"],
    art: "robe",
    bg: "#E9E0D2",
    createdAt: "2026-09-02",
  },
  {
    active: false,
    id: "p11",
    name: "Calcinha Renda Essencial",
    category: "moda-intima",
    price: 49.9,
    badges: [],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
      {
        name: "Off-white",
        hex: "#F6EFE7",
      },
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      P: 12,
      M: 15,
      G: 10,
      GG: 6,
    },
    shortDescription: "Renda com elastano e forro em algodão.",
    description:
      "A calcinha que combina com tudo. Renda macia com elastano, forro em algodão e cós que não marca.",
    details: ["Renda com elastano", "Forro 100% algodão", "Modelo biquíni", "Cós invisível"],
    art: "panty",
    bg: "#F3ECE3",
    createdAt: "2026-06-11",
  },
  {
    active: false,
    id: "p12",
    name: "Kit 3 Calcinhas Soft",
    category: "moda-intima",
    price: 89.9,
    promoPrice: 69.9,
    badges: ["oferta", "combo"],
    colors: [
      {
        name: "Neutros",
        hex: "#C79F84",
      },
      {
        name: "Escuros",
        hex: "#3A2A2E",
      },
    ],
    stock: {
      P: 8,
      M: 10,
      G: 9,
      GG: 5,
    },
    shortDescription: "Três peças em algodão com toque macio.",
    description:
      "Kit com três calcinhas em algodão com elastano, toque soft e acabamento sem costura. Para o dia a dia, sem abrir mão do bonito.",
    details: ["3 unidades", "Algodão com elastano", "Sem costuras laterais", "Cores sortidas"],
    art: "panty3",
    bg: "#ECDCCD",
    createdAt: "2026-11-03",
  },
  {
    active: false,
    id: "p13",
    name: "Meia 7/8 Renda",
    category: "acessorios",
    price: 69.9,
    badges: [],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
    ],
    stock: {
      Único: 14,
    },
    shortDescription: "Meia fio 15 com barra de renda e silicone.",
    description:
      "Meia 7/8 fio 15 com barra larga de renda e faixa de silicone antiderrapante. Pode ser usada com ou sem cinta-liga.",
    details: ["Fio 15", "Barra em renda", "Silicone antiderrapante", "Tamanho único (P ao G)"],
    art: "stockings",
    bg: "#E9E0D2",
    createdAt: "2026-08-08",
  },
  {
    active: false,
    id: "p14",
    name: "Cinta-Liga Veludo",
    category: "acessorios",
    price: 79.9,
    badges: [],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      "P/M": 2,
      "G/GG": 1,
    },
    shortDescription: "Veludo com quatro presilhas metálicas.",
    description:
      "Cinta-liga em veludo com quatro presilhas reguláveis e acabamento dourado. O detalhe que transforma o conjunto.",
    details: [
      "Veludo com elastano",
      "4 presilhas reguláveis",
      "Ferragens douradas",
      "Fecho traseiro",
    ],
    art: "garter",
    bg: "#F0DCD6",
    createdAt: "2026-07-12",
  },
  {
    active: false,
    id: "p15",
    name: "Máscara de Cetim",
    category: "acessorios",
    price: 59.9,
    badges: [],
    colors: [
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Champagne",
        hex: "#E2C9A6",
      },
    ],
    stock: {
      Único: 9,
    },
    shortDescription: "Máscara acolchoada com elástico revestido.",
    description:
      "Máscara em cetim acolchoado com elástico revestido. Para dormir melhor ou para um momento a dois.",
    details: ["Cetim acolchoado", "Elástico revestido", "Bloqueia a luz", "Acompanha saquinho"],
    art: "mask",
    bg: "#E4DDD6",
    createdAt: "2026-10-25",
  },
  {
    active: false,
    id: "p16",
    name: "Óleo de Massagem Âmbar",
    category: "sensual",
    price: 79.9,
    badges: [],
    colors: [
      {
        name: "Âmbar & baunilha",
        hex: "#B9772F",
      },
      {
        name: "Rosas",
        hex: "#C46A7B",
      },
    ],
    stock: {
      "120 ml": 11,
    },
    shortDescription: "Óleo seco perfumado com toque aveludado.",
    description:
      "Óleo de massagem de absorção rápida, com notas de âmbar e baunilha. Deixa a pele macia e perfumada, sem sensação oleosa.",
    details: ["120 ml", "Óleos vegetais", "Não deixa a pele oleosa", "Dermatologicamente testado"],
    art: "oil",
    bg: "#ECDCCD",
    createdAt: "2026-09-21",
  },
  {
    active: false,
    id: "p17",
    name: "Vela de Massagem",
    category: "sensual",
    price: 89.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Baunilha & cacau",
        hex: "#E9D8BE",
      },
      {
        name: "Frutas vermelhas",
        hex: "#C98A92",
      },
    ],
    stock: {
      "150 g": 3,
    },
    shortDescription: "Cera vegetal que vira óleo morno para massagem.",
    description:
      "Vela de cera vegetal que, derretida, vira um óleo morno para massagem. Aroma suave de baunilha e cacau.",
    details: ["150 g", "Cera vegetal", "Queima por cerca de 25 h", "Bico dosador na lata"],
    art: "candle",
    bg: "#2A1218",
    createdAt: "2026-12-10",
  },
  {
    active: false,
    id: "p18",
    name: "Massageador Pebble",
    category: "sensual",
    price: 349.9,
    promoPrice: 299.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Nude",
        hex: "#D9BBA3",
      },
      {
        name: "Bordô",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      Único: 5,
    },
    shortDescription: "Massageador pessoal em silicone, recarregável.",
    description:
      "Formato orgânico que se encaixa na mão, em silicone de toque aveludado. 10 intensidades, silencioso, à prova d’água e recarregável por USB. Envio em embalagem 100% discreta.",
    details: [
      "Silicone hipoalergênico",
      "10 intensidades",
      "À prova d’água",
      "Bateria recarregável via USB",
    ],
    art: "pebble",
    bg: "#F0DCD6",
    createdAt: "2026-11-15",
  },
  {
    active: false,
    id: "p19",
    name: "Kit Noite Especial",
    category: "sensual",
    price: 299.9,
    promoPrice: 249.9,
    badges: ["combo", "oferta"],
    colors: [
      {
        name: "Edição bordô",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      Kit: 4,
    },
    shortDescription: "Máscara, vela de massagem, óleo e cartão em caixa presente.",
    description:
      "Caixa presente com máscara de cetim, vela de massagem, óleo âmbar e cartão para mensagem. Pronto para presentear, em embalagem discreta.",
    details: [
      "Máscara de cetim",
      "Vela de massagem 150 g",
      "Óleo de massagem 120 ml",
      "Caixa presente com laço",
    ],
    art: "giftbox",
    bg: "#2A1218",
    createdAt: "2026-11-30",
  },
  {
    active: false,
    id: "p20",
    name: "Body Arnês Noir",
    category: "bodies",
    price: 249.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Preto",
        hex: "#151112",
      },
      {
        name: "Vinho",
        hex: "#5E1229",
      },
    ],
    stock: {
      P: 2,
      M: 4,
      G: 3,
    },
    shortDescription: "Tiras elásticas, tule e renda: o body que foge do óbvio.",
    description:
      "Body com tiras estilo arnês sobre tule transparente e renda nos bojos. Ajuste firme, presilhas reguláveis e acabamento em metal escovado. Para quem quer ousar com elegância.",
    details: [
      "Tule + renda + elástico de alta resistência",
      "Tiras reguláveis",
      "Fechamento com colchetes",
      "Ferragens em metal",
    ],
    art: "body",
    bg: "#2A1218",
    createdAt: "2026-12-12",
  },
  {
    active: false,
    id: "p21",
    name: "Conjunto Tiras Vermelho",
    category: "conjuntos",
    price: 229.9,
    promoPrice: 189.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Vermelho",
        hex: "#A3122F",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      P: 3,
      M: 3,
      G: 2,
      GG: 1,
    },
    shortDescription: "Recortes e tiras cruzadas para noites especiais.",
    description:
      "Conjunto com tiras cruzadas no colo e na cintura, sutiã sem bojo e calcinha fio. Vermelho intenso com toque acetinado.",
    details: [
      "Sutiã sem bojo com tiras",
      "Calcinha fio com tiras laterais",
      "Microfibra acetinada",
      "Vendido como conjunto",
    ],
    art: "set",
    bg: "#2A0E16",
    createdAt: "2026-12-11",
  },
];
