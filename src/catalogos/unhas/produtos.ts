// Gerado a partir da loja original. Edite à vontade.
import type { ProdutoDoCatalogo } from "../tipos";

export const produtos: ProdutoDoCatalogo[] = [
  {
    id: "u01",
    name: "Esmalte Efeito Gel",
    category: "esmaltes",
    price: 24.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Lilás",
        hex: "#A88BD6",
      },
      {
        name: "Vermelho",
        hex: "#B3122E",
      },
      {
        name: "Nude",
        hex: "#D7AE9C",
      },
      {
        name: "Rosa chiclete",
        hex: "#EE7FA6",
      },
      {
        name: "Preto",
        hex: "#151112",
      },
    ],
    stock: {
      "9 ml": 30,
    },
    shortDescription: "Brilho de gel sem cabine, secagem rápida.",
    description:
      "Esmalte com efeito gel e alta cobertura. Seca rápido e dura até 7 dias com o top coat.",
    details: ["9 ml", "Secagem rápida", "Livre de 7 substâncias", "Pincel largo"],
    art: "polish",
    bg: "#ECE3F4",
    createdAt: "2026-12-08",
  },
  {
    id: "u02",
    name: "Kit 6 Esmaltes Candy",
    category: "esmaltes",
    price: 119.9,
    promoPrice: 99.9,
    badges: ["combo", "oferta"],
    colors: [
      {
        name: "Candy",
        hex: "#F2A7C3",
      },
    ],
    stock: {
      Kit: 7,
    },
    shortDescription: "Seis cores pastel para o verão.",
    description:
      "Coleção com seis tons pastel: rosa, lilás, menta, céu, pêssego e baunilha. Efeito gel e secagem rápida.",
    details: ["6 x 9 ml", "Tons pastel", "Efeito gel", "Caixa presente"],
    art: "polish",
    artLabel: "candy",
    bg: "#F7E3EA",
    createdAt: "2026-11-22",
  },
  {
    id: "u03",
    name: "Top Coat Ultra Brilho",
    category: "esmaltes",
    price: 22.9,
    badges: [],
    colors: [
      {
        name: "Incolor",
        hex: "#F1EDF6",
      },
    ],
    stock: {
      "9 ml": 16,
    },
    shortDescription: "Finalizador que prolonga a esmaltação.",
    description: "Top coat de brilho espelhado que sela a cor e protege contra lascas.",
    details: ["9 ml", "Brilho espelhado", "Secagem em 60 segundos", "Anti-amarelamento"],
    art: "polish",
    bg: "#F1EDF6",
    createdAt: "2026-07-10",
  },
  {
    id: "u04",
    name: "Base Fortalecedora",
    category: "cuidados",
    price: 26.9,
    badges: [],
    colors: [
      {
        name: "Rosado translúcido",
        hex: "#F4C6CF",
      },
    ],
    stock: {
      "9 ml": 11,
    },
    shortDescription: "Fortalece e protege unhas fracas.",
    description:
      "Base com queratina e cálcio que fortalece unhas frágeis. Pode ser usada sozinha para um efeito rosado natural.",
    details: ["9 ml", "Com queratina e cálcio", "Efeito rosado natural", "Uso diário"],
    art: "polish",
    bg: "#F7E3EA",
    createdAt: "2026-08-02",
  },
  {
    id: "u05",
    name: "Óleo de Cutícula Amêndoas",
    category: "cuidados",
    price: 29.9,
    badges: [],
    colors: [
      {
        name: "Amêndoas",
        hex: "#D9A65B",
      },
    ],
    stock: {
      "15 ml": 9,
    },
    shortDescription: "Hidrata cutículas e dá brilho às unhas.",
    description:
      "Óleo nutritivo com amêndoas doces e vitamina E. Aplicador conta-gotas para uso diário.",
    details: ["15 ml", "Amêndoas doces + vitamina E", "Conta-gotas", "Absorção rápida"],
    art: "oil",
    artLabel: "óleo de cutícula",
    bg: "#F8E7DE",
    createdAt: "2026-10-05",
  },
  {
    id: "u06",
    name: "Unhas Postiças Amêndoa",
    category: "posticas",
    price: 39.9,
    badges: ["novidade"],
    colors: [
      {
        name: "Nude",
        hex: "#E2B6A6",
      },
      {
        name: "Francesinha",
        hex: "#F6EEE9",
      },
      {
        name: "Vinho",
        hex: "#7A1F3A",
      },
    ],
    stock: {
      "Kit 24 un": 13,
    },
    shortDescription: "24 unhas em 12 tamanhos, com cola inclusa.",
    description:
      "Unhas postiças formato amêndoa com acabamento gel. Kit com 24 unidades, cola e lixa.",
    details: [
      "24 unhas, 12 tamanhos",
      "Cola e lixa inclusas",
      "Duração de até 10 dias",
      "Reutilizáveis",
    ],
    art: "presson",
    bg: "#F1EDF6",
    createdAt: "2026-12-03",
  },
  {
    id: "u07",
    name: "Cabine LED/UV 48 W",
    category: "gel",
    price: 149.9,
    promoPrice: 119.9,
    badges: ["oferta"],
    colors: [
      {
        name: "Branca",
        hex: "#F4F1F7",
      },
      {
        name: "Rosa",
        hex: "#F2B8CB",
      },
    ],
    stock: {
      Bivolt: 4,
    },
    shortDescription: "Secagem de gel em 30 segundos, com timer.",
    description:
      "Cabine LED/UV de 48 W com sensor automático e timer de 30, 60 e 90 segundos. Ideal para esmaltação em gel em casa.",
    details: ["48 W", "Sensor automático", "Timer 30/60/90 s", "Bivolt"],
    art: "ledlamp",
    bg: "#ECE3F4",
    createdAt: "2026-11-11",
  },
  {
    id: "u08",
    name: "Kit Lixas & Palitos",
    category: "cuidados",
    price: 19.9,
    badges: [],
    colors: [
      {
        name: "Rosa",
        hex: "#EE9DB6",
      },
    ],
    stock: {
      Kit: 20,
    },
    shortDescription: "4 lixas de grãos variados e 10 palitos.",
    description: "Kit essencial com lixas 100/180 e polidoras, mais palitos de laranjeira.",
    details: ["4 lixas", "10 palitos de laranjeira", "Grãos 100/180", "Polidora 3 faces"],
    art: "nailfile",
    bg: "#F7E3EA",
    createdAt: "2026-06-20",
  },
];
