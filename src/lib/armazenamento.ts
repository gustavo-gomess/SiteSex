/** Guarda dados no navegador do visitante. */

const BANCO = "elia-loja";
const TABELA = "kv";

function abrir() {
  return new Promise<IDBDatabase>((ok, erro) => {
    const req = indexedDB.open(BANCO, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(TABELA);
    req.onsuccess = () => ok(req.result);
    req.onerror = () => erro(req.error);
  });
}

/** Cópia em memória para quando o IndexedDB não está disponível (ex.: aba anônima antiga). */
const memoria = new Map<string, unknown>();

/** IndexedDB: para dados grandes (catálogo com fotos enviadas pelo painel). */
export async function lerGrande<T>(chave: string): Promise<T | undefined> {
  try {
    const db = await abrir();
    return await new Promise<T | undefined>((ok, erro) => {
      const req = db.transaction(TABELA, "readonly").objectStore(TABELA).get(chave);
      req.onsuccess = () => ok(req.result as T | undefined);
      req.onerror = () => erro(req.error);
    });
  } catch {
    return memoria.get(chave) as T | undefined;
  }
}

export async function salvarGrande(chave: string, valor: unknown) {
  memoria.set(chave, valor);
  try {
    const db = await abrir();
    await new Promise<void>((ok, erro) => {
      const tx = db.transaction(TABELA, "readwrite");
      tx.objectStore(TABELA).put(valor, chave);
      tx.oncomplete = () => ok();
      tx.onerror = () => erro(tx.error);
    });
  } catch {
    /* sem armazenamento: fica só na memória */
  }
}

/** localStorage: para coisas pequenas (sacola, favoritos...). */
export const local = {
  get<T>(chave: string, padrao: T): T {
    try {
      const v = localStorage.getItem(chave);
      return v ? (JSON.parse(v) as T) : padrao;
    } catch {
      return padrao;
    }
  },
  set(chave: string, valor: unknown) {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      /* cheio ou bloqueado */
    }
  },
};
