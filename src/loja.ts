/**
 * Dados gerais da loja. Os catálogos (vitrines) ficam em src/catalogos/.
 */
import type { Configuracoes, Cupom } from "./catalogos/tipos";

export const configuracoes: Configuracoes = {
  storeName: "Élia",
  /** Número que recebe os pedidos (com DDI e DDD, só números). */
  whatsapp: "5511999990000",
  whatsappDisplay: "(11) 99999-0000",
  instagram: "@elia.intima",
  email: "contato@elia.com.br",
  city: "São Paulo — SP",
  /** Frete grátis a partir deste valor. */
  freeShippingFrom: 299,
  /** Vitrine aberta na página inicial. */
  homeVitrine: "intima",
  /** Margem padrão (%) para produtos de revenda cadastrados no painel. */
  defaultMargin: 100,
  /** Mostra os avisos de "protótipo / demonstração". */
  demoMode: true,
};

/** Cupons que valem para a loja toda (os de parceria ficam em cada catálogo). */
export const cuponsGerais: Cupom[] = [
  { code: "BEMVINDA", partner: "Loja (geral)", discountPct: 5, commissionPct: 0, active: true },
];

/**
 * Acesso ao painel (/#painel). ATENÇÃO: num site só de front-end isto NÃO é segurança
 * de verdade, qualquer pessoa pode ler o código. Serve só para esconder o painel.
 */
export const acessoPainel = {
  email: "admin@admin.com.br",
  senha: "admin1234",
};

/**
 * Versão dos dados salvos no navegador. Aumente este número quando mudar os
 * catálogos e quiser que todos os visitantes vejam a versão nova dos arquivos
 * (as edições feitas pelo painel naquele navegador são descartadas).
 */
export const VERSAO_DADOS = 6;
