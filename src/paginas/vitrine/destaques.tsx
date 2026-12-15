/** Seções do topo da vitrine: destaque (hero), faixas animadas, carrosséis e campanha. */
import { ArrowRight, Check, Copy, Gift, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { Produto, Vitrine } from "../../catalogos/tipos";
import { BotaoWhatsApp } from "../../components/janelas";
import { CartaoProduto, caminhoProduto, FotoProduto, Revelar } from "../../components/ui";
import { useCatalogo } from "../../estado/catalogo";
import { useLoja } from "../../estado/loja";
import { brl, copiarTexto, cx, dataCurta, precoAtual } from "../../lib/formato";
import { href } from "../../lib/rotas";

/** Produtos com foto ou desenho (se houver pelo menos 3). */
export const comImagem = (lista: Produto[]) => {
  const com = lista.filter((p) => p.images?.length || p.art);
  return com.length >= 3 ? com : lista;
};

/** Rola suavemente até a grade de produtos. */
export const irParaColecao = (e: MouseEvent) => {
  e.preventDefault();
  document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" });
};

/** Contagem regressiva até o fim do dia informado. */
export function useContagem(data?: string) {
  const fim = useMemo(() => {
    if (!data) return 0;
    const [a, m, d] = data.split("-").map(Number);
    return new Date(a, m - 1, d, 23, 59, 59).getTime();
  }, [data]);
  const [agora, setAgora] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setAgora(Date.now()), 1e3);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((fim - agora) / 1e3));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
    over: s === 0,
  };
}

/** Título que sobe palavra por palavra; a última fica em itálico e colorida. */
function TituloAnimado({ text, className }: { text: string; className?: string }) {
  const palavras = text.split(" ");
  return (
    <h1 className={className} aria-label={text}>
      {palavras.map((p, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
          aria-hidden="true"
        >
          <span
            className={cx(
              "inline-block animate-rise",
              i === palavras.length - 1 && "italic text-v-acc",
            )}
            style={{ animationDelay: `${120 + i * 90}ms` }}
          >
            {p}
            {"\u00A0"}
          </span>
        </span>
      ))}
    </h1>
  );
}

/** Cartas de produtos que giram sozinhas (hero da vitrine "noite"). */
function CarrosselCartas({ v, items }: { v: Vitrine; items: Produto[] }) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const n = items.length;
  useEffect(() => {
    if (pausado || n < 2) return;
    const t = setInterval(() => setAtual((i) => (i + 1) % n), 3200);
    return () => clearInterval(t);
  }, [pausado, n]);
  const posicao = (i: number) => {
    const d = (i - atual + n) % n;
    if (d === 0) return "z-30 translate-x-0 rotate-0 scale-100 opacity-100";
    if (d === 1) return "z-20 translate-x-[34%] rotate-[7deg] scale-[.8] opacity-80";
    if (d === n - 1) return "z-20 -translate-x-[34%] -rotate-[7deg] scale-[.8] opacity-80";
    return "z-10 translate-x-0 scale-[.6] opacity-0";
  };
  const p = items[atual];
  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
    >
      <div className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-v-acc/30 blur-[80px]" />
      {items.map((item, i) => (
        <a
          key={item.id}
          href={href(caminhoProduto(v.slug, item.id))}
          aria-hidden={i !== atual}
          tabIndex={i === atual ? 0 : -1}
          className={cx(
            "absolute left-1/2 top-[4%] -ml-[29%] w-[58%] max-w-[340px] transition-all duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)] sm:-ml-[min(29%,170px)]",
            posicao(i),
          )}
        >
          <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-20px_rgba(0,0,0,.8)] ring-1 ring-white/10">
            <div className="aspect-[4/5]">
              <FotoProduto product={item} size={700} />
            </div>
          </div>
        </a>
      ))}
      {p && (
        <div
          key={p.id}
          className="absolute inset-x-0 bottom-[3%] z-40 mx-auto flex w-fit max-w-[90%] animate-fadeUp items-center gap-3 rounded-full border border-white/10 bg-black/55 py-2 pl-4 pr-2 text-white backdrop-blur-md"
        >
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold">{p.name}</p>
            <p className="text-[12px] text-white/70">{brl(precoAtual(p))}</p>
          </div>
          <a
            href={href(caminhoProduto(v.slug, p.id))}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-v-acc text-v-on"
          >
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
      <div className="absolute right-2 top-2 z-40 flex gap-1.5">
        {items.map((item, i) => (
          <button
            key={item.id}
            aria-label={`Ver ${item.name}`}
            onClick={() => setAtual(i)}
            className={cx(
              "h-1.5 rounded-full transition-all",
              i === atual ? "w-6 bg-v-acc" : "w-1.5 bg-white/40",
            )}
          />
        ))}
      </div>
    </div>
  );
}

/** Hero das vitrines de estilo "noite" (escuro, brilhos e cartas). */
export function DestaqueNoite({ v, list }: { v: Vitrine; list: Produto[] }) {
  const secao = useRef<HTMLElement>(null);
  const base = comImagem(list);
  const mosaico = [
    base.find((p) => p.art === "slip" || p.art === "body") ?? base[0],
    base.find((p) => p.art === "set") ?? base[1],
    base.find((p) => p.category === "sensual") ?? base[2],
  ].filter(Boolean);
  const comFoto = list.filter((p) => p.images?.length);
  // Com fotos suficientes, mostra as cartas giratórias (2 por categoria, até 8).
  const cartas =
    comFoto.length >= 4
      ? ["bodies", "vibradores", "conjuntos", "cosmeticos", "pijamas", "calcinhas", "sensual"]
          .flatMap((cat) => comFoto.filter((p) => p.category === cat).slice(0, 2))
          .slice(0, 8)
      : [];
  const brilhos = useMemo(
    () =>
      Array.from({ length: 16 }).map((_, i) => ({
        l: (i * 37) % 100,
        t: (i * 53) % 100,
        d: (i % 5) * 0.7,
        s: 4 + (i % 3) * 3,
      })),
    [],
  );
  return (
    <section
      ref={secao}
      onMouseMove={(e) => {
        const r = secao.current?.getBoundingClientRect();
        if (r && secao.current) {
          secao.current.style.setProperty("--mx", `${e.clientX - r.left}px`);
          secao.current.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
      }}
      className="relative isolate overflow-hidden"
      style={{ "--mx": "70%", "--my": "30%" } as CSSProperties}
    >
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[520px] w-[520px] animate-drift rounded-full bg-v-acc/35 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[460px] w-[460px] animate-drift rounded-full bg-v-acc2/20 blur-[110px] [animation-delay:-7s]" />
      <div
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx) var(--my), rgb(var(--v-acc) / .16), transparent 60%)",
        }}
      />
      {brilhos.map((b, i) => (
        <span
          key={i}
          className="pointer-events-none absolute -z-10 animate-twinkle text-v-acc2"
          style={{ left: `${b.l}%`, top: `${b.t}%`, animationDelay: `${b.d}s`, fontSize: b.s * 2 }}
        >
          ✦
        </span>
      ))}
      <div className="mx-auto grid max-w-[1280px] gap-8 px-4 pb-12 pt-6 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:px-10 lg:pb-20 lg:pt-12">
        <div className="relative order-2 flex flex-col justify-center lg:order-1">
          <p className="mb-5 inline-flex w-fit animate-fadeUp items-center gap-2 rounded-full border border-v-ink/15 bg-v-ink/5 px-3 py-1.5 text-[12.5px] text-v-acc2 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> {v.eyebrow}
          </p>
          <TituloAnimado
            text={v.title}
            className="font-v text-[46px] font-medium leading-[1] text-v-ink sm:text-[60px] xl:text-[76px]"
          />
          <p className="mt-6 max-w-[480px] animate-fadeUp text-[16px] leading-relaxed text-v-muted [animation-delay:.6s] sm:text-[17px]">
            {v.subtitle}
          </p>
          <div className="mt-8 flex animate-fadeUp flex-col gap-3 [animation-delay:.75s] sm:flex-row">
            <a
              href="#colecao"
              onClick={irParaColecao}
              className="btn-acc shine relative h-[54px] animate-shimmer overflow-hidden px-8 text-[16px]"
            >
              Explorar coleção <ArrowRight className="h-4 w-4" />
            </a>
            <BotaoWhatsApp
              label="Comprar com atendimento"
              vitrineId={v.id}
              className="h-[54px] bg-transparent text-v-ink ring-1 ring-v-ink/25 hover:bg-v-ink/10"
            />
          </div>
          <dl className="mt-10 grid max-w-[460px] animate-fadeUp grid-cols-3 gap-4 border-t border-v-ink/10 pt-6 [animation-delay:.9s]">
            {[
              [String(list.length), "peças à pronta entrega"],
              ["24h", "para despacho"],
              ["100%", "embalagem discreta"],
            ].map(([n, t]) => (
              <div key={t}>
                <dt className="font-v text-[32px] leading-none text-v-acc2">{n}</dt>
                <dd className="mt-1 text-[12.5px] text-v-muted">{t}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative order-1 -mx-4 h-[420px] sm:mx-0 sm:h-[560px] lg:order-2 lg:h-auto lg:min-h-[620px]">
          {v.heroImage ? (
            <div className="absolute inset-0 overflow-hidden sm:rounded-[32px]">
              <img
                src={v.heroImage}
                alt=""
                className="h-full w-full animate-kenburns object-cover"
              />
            </div>
          ) : cartas.length ? (
            <CarrosselCartas v={v} items={cartas} />
          ) : (
            <div className="absolute inset-0 grid grid-cols-[1.3fr_1fr] grid-rows-2 gap-2 sm:gap-3">
              {mosaico.map((p, i) => (
                <a
                  key={p.id}
                  href={href(caminhoProduto(v.slug, p.id))}
                  className={cx(
                    "group relative overflow-hidden sm:rounded-[26px]",
                    i === 0 && "row-span-2",
                  )}
                  style={{ animation: `fadeUp .9s ${0.2 + i * 0.15}s both` }}
                >
                  <div
                    className="h-full w-full animate-kenburns"
                    style={{ animationDelay: `${-i * 4}s` }}
                  >
                    <FotoProduto product={p} view={+(i === 1)} />
                  </div>
                  <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-2xl bg-black/45 px-3 py-2 text-white opacity-0 backdrop-blur-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="text-[13px] font-semibold">{p.name}</p>
                    <p className="text-[12px] opacity-80">{brl(precoAtual(p))}</p>
                  </div>
                </a>
              ))}
            </div>
          )}
          {!cartas.length && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[rgb(var(--v-bg))] to-transparent lg:hidden" />
          )}
        </div>
      </div>
    </section>
  );
}

/** Faixa colorida com palavras passando. */
export function FaixaLetreiro({ items }: { items: string[] }) {
  const rep = [...items, ...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-v-ink/10 bg-v-acc py-3 text-v-on">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-v text-[22px] italic">
        {[...rep, ...rep].map((t, i) => (
          <span key={i} className="flex items-center gap-8">
            {t}
            <span className="text-[14px] not-italic opacity-70">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** "Desejados da semana": produtos passando em loop. */
export function DesejadosDaSemana({ v, list }: { v: Vitrine; list: Produto[] }) {
  const itens = list.filter((p) => p.images?.length || p.art).slice(0, 14);
  if (itens.length < 5) return null;
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto mb-6 flex max-w-[1280px] items-end justify-between px-4 lg:px-10">
        <div>
          <p className="eyebrow mb-2">Em alta</p>
          <h2 className="h-display text-[32px] sm:text-[44px]">Desejados da semana</h2>
        </div>
        <a
          href="#colecao"
          onClick={irParaColecao}
          className="hidden items-center gap-1.5 text-[14px] font-semibold text-v-acc sm:inline-flex"
        >
          Ver todos <ArrowRight className="h-4 w-4" />
        </a>
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 [animation-duration:55s] group-hover:[animation-play-state:paused]">
          {[...itens, ...itens].map((p, i) => (
            <a
              key={i}
              href={href(caminhoProduto(v.slug, p.id))}
              className="w-[170px] shrink-0 sm:w-[210px]"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[22px] bg-white ring-1 ring-white/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgb(var(--v-acc)/.8)]">
                <FotoProduto product={p} size={500} />
              </div>
              <p className="mt-2.5 truncate text-[13.5px] font-medium">{p.name}</p>
              <p className="text-[13.5px] font-bold text-v-acc">{brl(precoAtual(p))}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Marcas tiradas dos detalhes ("Marca: X") dos produtos. */
export function FaixaMarcas({ list }: { list: Produto[] }) {
  const marcas = [
    ...new Set(
      list.flatMap((p) => p.details.filter((d) => d.startsWith("Marca: ")).map((d) => d.slice(7))),
    ),
  ];
  if (marcas.length < 4) return null;
  const rep = [...marcas, ...marcas, ...marcas];
  return (
    <section className="border-y border-v-ink/10 py-6">
      <p className="mb-3 text-center text-[12.5px] font-semibold text-v-muted">
        Marcas que você encontra aqui
      </p>
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-v text-[26px] italic text-v-ink/70 [animation-direction:reverse] [animation-duration:40s]">
          {[...rep, ...rep].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/** "Acabou de chegar": os 10 mais recentes num carrossel com setas. */
export function Lancamentos({ list }: { list: Produto[] }) {
  const trilho = useRef<HTMLDivElement>(null);
  const novos = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 10);
  if (novos.length < 4) return null;
  const rolar = (dir: number) =>
    trilho.current?.scrollBy({
      left: dir * (trilho.current.clientWidth * 0.8),
      behavior: "smooth",
    });
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto mb-6 flex max-w-[1280px] items-end justify-between gap-4 px-4 lg:px-10">
        <div>
          <p className="eyebrow mb-2">Lançamentos</p>
          <h2 className="h-display text-[32px] sm:text-[44px]">Acabou de chegar</h2>
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Anteriores"
            onClick={() => rolar(-1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-v-ink/15 hover:bg-v-ink/10"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <button
            aria-label="Próximos"
            onClick={() => rolar(1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-v-ink/15 hover:bg-v-ink/10"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      <div
        ref={trilho}
        className="no-scrollbar flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:gap-5 lg:mx-auto lg:max-w-[1280px] lg:scroll-px-10 lg:px-10"
      >
        {novos.map((p, i) => (
          <div key={p.id} className="w-[46vw] max-w-[260px] shrink-0 snap-start sm:w-[240px]">
            <Revelar delay={i * 60}>
              <CartaoProduto product={p} />
            </Revelar>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Hero das vitrines de estilo "glow" (claro, bolhas e cartões flutuando). */
export function DestaqueGlow({ v, list }: { v: Vitrine; list: Produto[] }) {
  const cartoes = comImagem(list).slice(0, 4);
  const bolhas = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        l: (i * 29) % 100,
        s: 14 + (i % 4) * 14,
        d: (i * 1.3) % 14,
        dur: 12 + (i % 5) * 3,
      })),
    [],
  );
  const palavras = v.title.split(" ");
  const ultima = palavras.pop();
  const posicoes = [
    "left-[4%] top-[4%] w-[52%] rotate-[-5deg]",
    "right-[2%] top-[12%] w-[44%] rotate-[6deg]",
    "left-[22%] bottom-[2%] w-[46%] rotate-[3deg]",
    "right-[6%] bottom-[10%] w-[30%] rotate-[-8deg] hidden sm:block",
  ];
  return (
    <section className="relative isolate overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(60% 70% at 85% 20%, rgb(var(--v-acc) / .22), transparent 70%), radial-gradient(50% 60% at 10% 90%, rgb(var(--v-acc2) / .35), transparent 70%)",
        }}
      />
      {bolhas.map((b, i) => (
        <span
          key={i}
          className="pointer-events-none absolute -bottom-16 -z-10 animate-bubble rounded-full border border-white/70 bg-white/30 backdrop-blur-sm"
          style={{
            left: `${b.l}%`,
            width: b.s,
            height: b.s,
            animationDelay: `${-b.d}s`,
            animationDuration: `${b.dur}s`,
          }}
        />
      ))}
      <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-4 pb-14 pt-8 lg:grid-cols-2 lg:px-10 lg:pb-20 lg:pt-14">
        <div>
          <p className="mb-5 inline-flex w-fit animate-fadeUp items-center gap-2 rounded-full bg-v-card px-3.5 py-1.5 text-[12.5px] font-semibold text-v-acc shadow-sm">
            <Sparkles className="h-3.5 w-3.5" /> {v.eyebrow}
          </p>
          <h1 className="font-v text-[44px] font-medium leading-[1.02] text-v-ink sm:text-[58px] xl:text-[70px]">
            <span className="animate-fadeUp">{palavras.join(" ")} </span>
            <span
              className="animate-shimmer bg-[length:200%_100%] bg-clip-text italic text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(100deg, rgb(var(--v-acc)) 20%, rgb(var(--v-acc2)) 45%, rgb(var(--v-acc)) 70%)",
              }}
            >
              {ultima}
            </span>
          </h1>
          <p className="mt-5 max-w-[470px] animate-fadeUp text-[16px] leading-relaxed text-v-muted [animation-delay:.3s] sm:text-[17px]">
            {v.subtitle}
          </p>
          <div className="mt-8 flex animate-fadeUp flex-col gap-3 [animation-delay:.45s] sm:flex-row">
            <a
              href="#colecao"
              onClick={irParaColecao}
              className="btn-acc h-[54px] px-8 text-[16px] shadow-[0_14px_30px_-12px_rgb(var(--v-acc)/.7)]"
            >
              Ver produtos <ArrowRight className="h-4 w-4" />
            </a>
            <BotaoWhatsApp
              label="Tirar dúvidas"
              vitrineId={v.id}
              className="h-[54px] bg-v-card text-v-ink shadow-sm hover:bg-v-soft"
            />
          </div>
          {v.partnerName && (
            <p className="mt-7 flex animate-fadeUp items-center gap-3 text-[14px] text-v-muted [animation-delay:.6s]">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-v-acc font-v text-[18px] text-v-on">
                {v.partnerName.charAt(0)}
              </span>
              <span>
                Curadoria e promoções em parceria com <b className="text-v-ink">{v.partnerName}</b>
                {v.partnerInstagram ? ` · ${v.partnerInstagram}` : ""}
              </span>
            </p>
          )}
        </div>
        <div className="relative h-[420px] sm:h-[520px]">
          {v.heroImage ? (
            <div className="absolute inset-0 overflow-hidden rounded-[40px] shadow-2xl">
              <img src={v.heroImage} alt="" className="h-full w-full object-cover" />
            </div>
          ) : (
            cartoes.map((p, i) => (
              <a
                key={p.id}
                href={href(caminhoProduto(v.slug, p.id))}
                className={cx("absolute block", posicoes[i])}
                style={{ animation: `fadeUp .8s ${0.15 + i * 0.12}s both` }}
              >
                <div
                  className="animate-float overflow-hidden rounded-[28px] bg-v-card p-2 shadow-[0_24px_50px_-24px_rgb(var(--v-acc)/.6)]"
                  style={{ animationDelay: `${-i * 1.5}s` }}
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-[22px]">
                    <FotoProduto product={p} />
                  </div>
                  <p className="truncate px-1.5 pt-2 text-[12.5px] font-semibold text-v-ink">
                    {p.name}
                  </p>
                  <p className="px-1.5 pb-1 text-[12.5px] font-bold text-v-acc">
                    {brl(precoAtual(p))}
                  </p>
                </div>
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

/** Cupom da parceira + contagem regressiva da campanha. */
export function Campanha({ v }: { v: Vitrine }) {
  const { couponByCode } = useCatalogo();
  const { coupon, applyCoupon } = useLoja();
  const cupom = v.couponCode ? couponByCode(v.couponCode) : undefined;
  const tempo = useContagem(v.campaignEnd);
  const [copiado, setCopiado] = useState(false);
  if (!cupom && !v.campaignEnd) return null;
  const ativo = coupon?.code === cupom?.code;
  const noite = v.style === "noite";
  return (
    <section className="mx-auto max-w-[1280px] px-4 lg:px-10">
      <Revelar
        className={cx(
          "grid gap-5 overflow-hidden rounded-[28px] p-5 sm:p-7 md:grid-cols-[1.2fr_1fr] md:items-center",
          noite
            ? "border border-v-ink/10 bg-v-card"
            : "bg-v-card shadow-[0_20px_50px_-30px_rgb(var(--v-acc)/.6)]",
        )}
      >
        <div>
          <p className="eyebrow flex items-center gap-2">
            <Gift className="h-4 w-4" />{" "}
            {v.partnerName ? `Campanha com ${v.partnerName}` : "Campanha da quinzena"}
          </p>
          <p className="mt-2 font-v text-[28px] leading-tight sm:text-[34px]">
            {cupom ? (
              <>
                Use o cupom e ganhe <span className="text-v-acc">{cupom.discountPct}% off</span>
              </>
            ) : (
              "Ofertas por tempo limitado"
            )}
          </p>
          {v.campaignEnd && (
            <p className="mt-2 text-[14px] text-v-muted">
              Válido até {dataCurta(v.campaignEnd)} · o catálogo desta vitrine é renovado a cada 15
              dias.
            </p>
          )}
          {v.campaignEnd && !tempo.over && (
            <div className="mt-4 flex gap-2 tabular-nums" aria-label="Tempo restante">
              {(
                [
                  [tempo.d, "dias"],
                  [tempo.h, "horas"],
                  [tempo.m, "min"],
                  [tempo.s, "seg"],
                ] as const
              ).map(([n, t]) => (
                <div key={t} className="grid w-[60px] place-items-center rounded-xl bg-v-soft py-2">
                  <span className="text-[20px] font-bold leading-none">
                    {String(n).padStart(2, "0")}
                  </span>
                  <span className="mt-1 text-[11px] text-v-muted">{t}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        {cupom && (
          <div className="rounded-2xl border-2 border-dashed border-v-acc/50 p-4 text-center">
            <p className="text-[12.5px] text-v-muted">Seu cupom</p>
            <p className="mt-1 font-mono text-[28px] font-bold tracking-wider text-v-acc">
              {cupom.code}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                className="btn-line h-11 text-[14px]"
                onClick={async () => setCopiado(await copiarTexto(cupom.code))}
              >
                {copiado ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{" "}
                {copiado ? "Copiado" : "Copiar"}
              </button>
              <button
                className="btn-acc h-11 text-[14px]"
                disabled={ativo}
                onClick={() => applyCoupon(cupom.code)}
              >
                {ativo ? (
                  <>
                    <Check className="h-4 w-4" /> Ativo
                  </>
                ) : (
                  "Ativar"
                )}
              </button>
            </div>
          </div>
        )}
      </Revelar>
    </section>
  );
}
