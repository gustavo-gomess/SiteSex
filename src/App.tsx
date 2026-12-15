/** Estrutura da loja: escolhe a página pelo endereço (#vitrine-x, #produto-y, #sacola...). */
import { useEffect, useRef } from "react";
import {
  AdicionarRapido,
  Aviso,
  Busca,
  ConfirmacaoIdade,
  GavetaSacola,
  JanelaWhatsApp,
  WhatsAppFlutuante,
} from "./components/janelas";
import { BarraInferior, Cabecalho, MenuVitrines, Rodape } from "./components/layout";
import { CupomFlutuante, FaixaPromocao } from "./components/promocao";
import { CatalogoProvider, useCatalogo } from "./estado/catalogo";
import { LojaProvider, useLoja } from "./estado/loja";
import { navegar, useRota } from "./lib/rotas";
import { aplicarTema } from "./lib/tema";
import { PaginaFavoritos, PaginaInfo, PaginaNaoEncontrada } from "./paginas/outras";
import { PaginaProduto } from "./paginas/produto";
import { PaginaSacola } from "./paginas/sacola";
import { PaginaVitrine } from "./paginas/vitrine";
import { Painel } from "./painel";

function Loja() {
  const rota = useRota();
  const { ready, vitrineBySlug, vitrineById, productById, settings, activeVitrines } =
    useCatalogo();
  const { adultOk, applyCoupon, lastVitrine, setLastVitrine } = useLoja();
  const [s0, s1, s2, s3] = rota.segments;
  const secao = s0 || "home";

  // Descobre a vitrine e o produto da página atual.
  const produtoSolto = secao === "p" && s1 ? productById(s1) : undefined;
  const slug =
    secao === "home"
      ? (vitrineById(settings.homeVitrine)?.slug ?? activeVitrines[0]?.slug)
      : secao === "v"
        ? s1
        : produtoSolto
          ? vitrineById(produtoSolto.vitrineId)?.slug
          : undefined;
  const vitrine = slug ? vitrineBySlug(slug) : undefined;
  const produto = produtoSolto ?? (secao === "v" && s2 === "p" && s3 ? productById(s3) : undefined);
  const vitrineDoTema = vitrine ?? vitrineById(lastVitrine) ?? vitrineById(settings.homeVitrine);

  useEffect(() => {
    if (secao !== "admin") aplicarTema(vitrineDoTema);
  }, [vitrineDoTema, secao]);
  useEffect(() => {
    if (vitrine) setLastVitrine(vitrine.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vitrine?.id]);

  // Link com ?cupom=XXX aplica o cupom sozinho.
  const ultimoCupom = useRef("");
  const cupom = rota.query.get("cupom");
  useEffect(() => {
    if (ready && cupom && cupom !== ultimoCupom.current) {
      ultimoCupom.current = cupom;
      applyCoupon(cupom);
    }
  }, [ready, cupom, applyCoupon]);

  if (secao === "admin") return <Painel tab={s1} />;
  if (!ready)
    return <div className="grid min-h-screen place-items-center text-v-muted">Carregando…</div>;

  let pagina;
  let titulo = "";
  if (secao === "home" || (secao === "v" && !s2)) {
    pagina =
      vitrine && vitrine.active ? (
        <PaginaVitrine key={vitrine.id} v={vitrine} route={rota} />
      ) : (
        <PaginaNaoEncontrada />
      );
    titulo = vitrine
      ? `${vitrine.name}${vitrine.partnerName ? ` · parceria ${vitrine.partnerName}` : ""}`
      : "";
  } else if (secao === "p" || (secao === "v" && s2 === "p")) {
    pagina =
      produto && vitrine && produto.active ? (
        <PaginaProduto product={produto} vitrine={vitrine} />
      ) : (
        <PaginaNaoEncontrada />
      );
    titulo = vitrine?.name ?? "";
  } else if (secao === "sacola") {
    pagina = <PaginaSacola />;
    titulo = "Sacola";
  } else if (secao === "favoritos") {
    pagina = <PaginaFavoritos />;
    titulo = "Favoritos";
  } else if (secao === "info") {
    pagina = <PaginaInfo section={s1} />;
    titulo = "Institucional";
  } else pagina = <PaginaNaoEncontrada />;

  const pedirIdade =
    !!vitrine?.adult && !adultOk && (secao === "home" || secao === "v" || secao === "p");
  const sairDaVitrineAdulta = () => {
    const outra = activeVitrines.find((v) => !v.adult);
    navegar(outra ? `/v/${outra.slug}` : "/info/sobre");
  };
  const temBarraPropria = !!produto || secao === "sacola";

  return (
    <div className="min-h-screen lg:pl-[272px]">
      <MenuVitrines current={vitrine?.id} />
      <div
        className={
          "flex min-h-screen flex-col" +
          (pedirIdade ? " pointer-events-none select-none blur-md" : "")
        }
        aria-hidden={pedirIdade || undefined}
      >
        <FaixaPromocao vitrine={vitrine} />
        <Cabecalho title={titulo} />
        <main key={rota.path} className="flex-1">
          {pagina}
        </main>
        <Rodape vitrine={vitrine} />
      </div>
      {!temBarraPropria && <BarraInferior route={secao === "home" ? "v" : secao} />}
      {!temBarraPropria && !pedirIdade && <WhatsAppFlutuante vitrineId={vitrine?.id} />}
      {!pedirIdade && !temBarraPropria && <CupomFlutuante vitrine={vitrine} />}
      {pedirIdade && <ConfirmacaoIdade onLeave={sairDaVitrineAdulta} />}
      <GavetaSacola />
      <AdicionarRapido />
      <Busca />
      <JanelaWhatsApp />
      <Aviso />
    </div>
  );
}

export default function App() {
  return (
    <CatalogoProvider>
      <LojaProvider>
        <Loja />
      </LojaProvider>
    </CatalogoProvider>
  );
}
