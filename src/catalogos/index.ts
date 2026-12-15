/**
 * Junta todos os catálogos.
 *
 * Cada pasta aqui dentro com um index.ts vira uma vitrine da loja, sozinha:
 * não precisa registrar em lugar nenhum. Pastas que começam com "_" são ignoradas
 * (por exemplo _modelo, que serve de base para copiar).
 */
import type { Catalogo, Cupom, Produto, Vitrine } from "./tipos";

const arquivos = import.meta.glob<{ default: Catalogo }>("./*/index.ts", { eager: true });

export const catalogos: Catalogo[] = Object.entries(arquivos)
  .filter(([caminho]) => !caminho.split("/")[1].startsWith("_"))
  .map(([caminho, modulo]) => {
    const pasta = caminho.split("/")[1];
    if (modulo.default.id !== pasta) {
      console.warn(
        `Catálogo "${pasta}": o id deveria ser "${pasta}" (está "${modulo.default.id}").`,
      );
    }
    return modulo.default;
  })
  .sort((a, b) => a.vitrine.order - b.vitrine.order);

export const vitrinesIniciais: Vitrine[] = catalogos.map((c) => ({ id: c.id, ...c.vitrine }));

export const produtosIniciais: Produto[] = catalogos.flatMap((c) =>
  c.produtos.map((p) => ({ ...p, vitrineId: c.id, active: p.active ?? true })),
);

export const cuponsDasVitrines: Cupom[] = catalogos.flatMap((c) =>
  (c.cupons ?? []).map((cupom) => ({ ...cupom, vitrineId: c.id })),
);

export type { Catalogo, Categoria, Configuracoes, Cor, Cupom, Produto, Vitrine } from "./tipos";
