/**
 * Rotas pelo "#" do endereço (funciona em qualquer hospedagem estática).
 *
 * Por dentro o app usa caminhos como /v/intima/p/r01?cat=bodies, e o endereço
 * mostra uma versão amigável: #produto-r01, #vitrine-intima--cat-bodies, #painel-produtos.
 */
import { useEffect, useState } from "react";
import { slugify } from "./formato";

export function caminhoParaHash(caminho: string) {
  const [rota, busca = ""] = caminho.split("?");
  const partes = rota.split("/").filter(Boolean);
  let hash: string;
  if (!partes.length) hash = "inicio";
  else if (partes[0] === "v" && partes[2] === "p" && partes[3]) hash = `produto-${partes[3]}`;
  else if (partes[0] === "p" && partes[1]) hash = `produto-${partes[1]}`;
  else if (partes[0] === "v" && partes[1]) hash = `vitrine-${partes[1]}`;
  else if (partes[0] === "admin") hash = partes[1] ? `painel-${partes[1]}` : "painel";
  else hash = partes.join("-");
  new URLSearchParams(busca).forEach((valor, chave) => {
    if (valor) hash += `--${chave}-${chave === "q" ? slugify(valor) : valor}`;
  });
  return hash;
}

export function hashParaCaminho(hashBruto: string) {
  const hash = decodeURIComponent(hashBruto.replace(/^#/, ""));
  if (hash.startsWith("/")) return hash;
  const [nome, ...params] = hash.split("--");
  let rota = "/";
  if (!nome || nome === "inicio") rota = "/";
  else if (nome.startsWith("vitrine-")) rota = `/v/${nome.slice(8)}`;
  else if (nome.startsWith("produto-")) rota = `/p/${nome.slice(8)}`;
  else if (nome.startsWith("info-")) rota = `/info/${nome.slice(5)}`;
  else if (nome === "painel") rota = "/admin";
  else if (nome.startsWith("painel-")) rota = `/admin/${nome.slice(7)}`;
  else rota = `/${nome}`;
  const busca = new URLSearchParams();
  params.forEach((p) => {
    const i = p.indexOf("-");
    if (i <= 0) return;
    const chave = p.slice(0, i);
    const valor = p.slice(i + 1);
    busca.set(chave, chave === "q" ? valor.replace(/-/g, " ") : valor);
  });
  const texto = busca.toString();
  return texto ? `${rota}?${texto}` : rota;
}

export type Rota = { path: string; segments: string[]; query: URLSearchParams };

const lerRota = (): Rota => {
  const [path, busca = ""] = hashParaCaminho(window.location.hash).split("?");
  return { path, segments: path.split("/").filter(Boolean), query: new URLSearchParams(busca) };
};

/** href para usar em <a>. */
export const href = (caminho: string) => "#" + caminhoParaHash(caminho);

export const navegar = (caminho: string) => {
  const destino = href(caminho);
  if (window.location.hash === destino) window.scrollTo({ top: 0 });
  else window.location.hash = destino;
};

/** Endereço completo (para compartilhar). */
export const urlCompleta = (caminho: string) =>
  `${window.location.href.split("#")[0]}#${caminhoParaHash(caminho)}`;

export function useRota() {
  const [rota, setRota] = useState(lerRota);
  useEffect(() => {
    const aoMudar = () =>
      setRota((anterior) => {
        const nova = lerRota();
        if (nova.path !== anterior.path) window.scrollTo({ top: 0 });
        return nova;
      });
    window.addEventListener("hashchange", aoMudar);
    return () => window.removeEventListener("hashchange", aoMudar);
  }, []);
  return rota;
}
