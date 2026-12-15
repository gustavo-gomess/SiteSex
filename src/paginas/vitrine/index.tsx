/** Página de uma vitrine (catálogo): monta as seções conforme o estilo "noite" ou "glow". */
import { useEffect, useRef } from "react";
import type { Vitrine } from "../../catalogos/tipos";
import { SelosConfianca } from "../../components/confianca";
import { useCatalogo } from "../../estado/catalogo";
import { dataCurta, diasAte } from "../../lib/formato";
import { navegar, type Rota } from "../../lib/rotas";
import {
  Categorias,
  Colecao,
  ComoComprar,
  Garantias,
  OfertasEmFoco,
  ProdutoDestaque,
} from "./colecao";
import {
  Campanha,
  DesejadosDaSemana,
  DestaqueGlow,
  DestaqueNoite,
  FaixaLetreiro,
  FaixaMarcas,
  Lancamentos,
} from "./destaques";

export function PaginaVitrine({ v, route }: { v: Vitrine; route: Rota }) {
  const { productsOf } = useCatalogo();
  const lista = productsOf(v.id);
  const temFiltro = ["categoria", "q", "ordem", "preco", "oferta"].some((k) => route.query.get(k));
  const jaRolou = useRef(false);
  useEffect(() => {
    if (temFiltro && !jaRolou.current) {
      jaRolou.current = true;
      setTimeout(
        () => document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" }),
        60,
      );
    }
  }, [temFiltro]);
  const escolherCategoria = (id: string) => navegar(`/v/${v.slug}?categoria=${id}`);
  const noite = v.style === "noite";
  const dias = diasAte(v.campaignEnd);
  return (
    <>
      {noite ? <DestaqueNoite v={v} list={lista} /> : <DestaqueGlow v={v} list={lista} />}
      {noite && (
        <FaixaLetreiro
          items={[
            "Pronta entrega",
            "Embalagem discreta",
            "Atendimento sigiloso",
            "Peças fora do comum",
            dias === null ? "Novidades toda semana" : `Campanha até ${dataCurta(v.campaignEnd)}`,
          ]}
        />
      )}
      <SelosConfianca className="pt-8 sm:pt-10" />
      <div className="pt-8 sm:pt-10">
        <Campanha v={v} />
      </div>
      <OfertasEmFoco v={v} list={lista} />
      {noite && <DesejadosDaSemana v={v} list={lista} />}
      <Categorias v={v} list={lista} onPick={escolherCategoria} />
      {noite && <Lancamentos list={lista} />}
      <ProdutoDestaque v={v} list={lista} />
      {noite && <FaixaMarcas list={lista} />}
      <Colecao v={v} list={lista} route={route} />
      <Garantias v={v} />
      <ComoComprar v={v} />
    </>
  );
}
