/** Páginas simples: favoritos, institucionais e "não encontrada". */
import { ArrowRight, Heart } from "lucide-react";
import { BotaoWhatsApp } from "../components/janelas";
import { CartaoProduto } from "../components/ui";
import { useCatalogo } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, cx } from "../lib/formato";
import { href } from "../lib/rotas";

export function PaginaFavoritos() {
  const { favorites } = useLoja();
  const { products } = useCatalogo();
  const lista = products.filter((p) => favorites.includes(p.id) && p.active);
  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-20 pt-8 lg:px-10 lg:pt-12">
      <h1 className="h-display text-[40px] sm:text-[52px]">Favoritos</h1>
      <p className="mt-1 text-[15px] text-v-muted">
        {lista.length
          ? `${lista.length} ${lista.length === 1 ? "peça salva" : "peças salvas"} neste aparelho`
          : "Toque no coração para salvar peças aqui."}
      </p>
      {lista.length ? (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
          {lista.map((p) => (
            <CartaoProduto key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl bg-v-soft px-6 py-16 text-center">
          <Heart className="mx-auto h-10 w-10 text-v-acc" strokeWidth={1.4} />
          <p className="h-display mt-4 text-[30px]">Nenhum favorito ainda</p>
          <a href={href("/")} className="btn-dark mt-6">
            Explorar vitrines <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </div>
  );
}

/** Textos institucionais (/info/sobre, /info/entrega...). Edite aqui. */
export function PaginaInfo({ section }: { section?: string }) {
  const { settings } = useCatalogo();
  const paginas = [
    {
      id: "sobre",
      title: "Sobre a loja",
      body: [
        `A ${settings.storeName} reúne moda íntima, lingerie, beleza e unhas em vitrines com curadoria própria. Trabalhamos com estoque para pronta entrega e atendimento humano pelo WhatsApp.`,
        "Cada vitrine tem seu estilo e suas promoções, renovadas a cada 15 dias.",
      ],
    },
    {
      id: "entrega",
      title: "Informações de entrega",
      body: [
        "Capital: entrega por motoboy em até 24h úteis. Demais regiões: envio com código de rastreio.",
        `Frete grátis em compras acima de ${brl(settings.freeShippingFrom)}. Retirada gratuita com horário agendado.`,
        "Embalagem discreta: caixa neutra, sem logotipo e sem descrição do conteúdo na etiqueta.",
      ],
    },
    {
      id: "trocas",
      title: "Política de trocas",
      body: [
        "Vestuário pode ser trocado em até 7 dias após o recebimento, com etiqueta e sem sinais de uso.",
        "Por higiene, peças íntimas, cosméticos abertos e itens de bem-estar só são trocados em caso de defeito.",
      ],
    },
    {
      id: "privacidade",
      title: "Privacidade",
      body: [
        "Usamos seus dados apenas para concluir o pedido e a entrega. Não compartilhamos informações com terceiros para marketing.",
        "Sacola, favoritos e a confirmação de maioridade ficam salvos somente no seu navegador.",
      ],
    },
    {
      id: "parcerias",
      title: "Seja parceira",
      body: [
        "Vende em grupos ou tem uma loja? Criamos uma vitrine exclusiva com o seu estilo, seus produtos e um cupom com o seu nome.",
        "Você divulga para o seu público, nós cuidamos do catálogo, do atendimento e da entrega, e você recebe comissão sobre cada venda com o seu cupom. As promoções são renovadas a cada 15 dias.",
      ],
    },
  ];
  const atual = paginas.find((p) => p.id === section) ?? paginas[0];
  return (
    <div className="mx-auto max-w-[1280px] px-4 pb-20 pt-8 lg:px-10 lg:pt-12">
      <p className="eyebrow">Institucional</p>
      <h1 className="h-display mt-2 text-[40px] sm:text-[52px]">{atual.title}</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[240px_1fr]">
        <nav className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0">
          {paginas.map((p) => (
            <a
              key={p.id}
              href={href(`/info/${p.id}`)}
              className={cx(
                "h-10 shrink-0 content-center rounded-full px-4 text-[14px] font-semibold lg:rounded-lg",
                p.id === atual.id ? "bg-v-ink text-v-bg" : "bg-v-soft hover:bg-v-ink/10",
              )}
            >
              {p.title}
            </a>
          ))}
        </nav>
        <div className="max-w-[680px] space-y-4 text-[16px] leading-relaxed text-v-muted">
          {atual.body.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <div className="pt-4">
            <BotaoWhatsApp
              label={atual.id === "parcerias" ? "Quero ser parceira" : "Tirar dúvidas no WhatsApp"}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PaginaNaoEncontrada() {
  return (
    <div className="px-4 py-24 text-center">
      <p className="h-display text-[44px]">Página não encontrada</p>
      <p className="mt-2 text-v-muted">O link pode ter expirado ou a vitrine foi renovada.</p>
      <a href={href("/")} className="btn-dark mt-6">
        Voltar ao início
      </a>
    </div>
  );
}
