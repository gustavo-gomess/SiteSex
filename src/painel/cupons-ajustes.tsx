/** Abas "Cupons" e "Configurações" do painel. */
import { Check, Copy, Download, Pencil, Plus, RotateCcw, Trash2, Upload, X } from "lucide-react";
import { useState } from "react";
import type { Cupom } from "../catalogos/tipos";
import { dadosIniciais, useCatalogo, type DadosDaLoja } from "../estado/catalogo";
import { useLoja } from "../estado/loja";
import { brl, copiarTexto, cx } from "../lib/formato";
import { caminhoParaHash, urlCompleta } from "../lib/rotas";
import { Campo, Cartao, Chave } from "./campos";
import { lerValor } from "./editor-produto";

const numero = (t: string) => Number(t.replace(/\D/g, "")) || 0;

function EditorCupom({ initial, onClose }: { initial: Cupom; onClose: () => void }) {
  const { vitrines, saveCoupon, deleteCoupon, couponByCode } = useCatalogo();
  const { showToast } = useLoja();
  const [c, setC] = useState(initial);
  const [erro, setErro] = useState("");
  const novo = !initial.code;
  const salvar = () => {
    const codigo = c.code.trim().toUpperCase();
    if (!codigo) return setErro("Informe o código.");
    if (novo && couponByCode(codigo)) return setErro("Esse cupom já existe.");
    saveCoupon({ ...c, code: codigo }, novo ? undefined : initial.code);
    showToast("Cupom salvo");
    onClose();
  };
  return (
    <div
      className="fixed inset-0 z-[70] grid place-items-end bg-black/50 sm:place-items-center"
      role="dialog"
      aria-modal="true"
      aria-label="Cupom"
    >
      <div className="w-full animate-slideUp rounded-t-[28px] bg-v-bg p-5 sm:w-[480px] sm:rounded-[28px]">
        <div className="mb-4 flex items-center justify-between">
          <p className="font-v text-[26px]">{novo ? "Novo cupom" : `Cupom ${initial.code}`}</p>
          <button
            aria-label="Fechar"
            onClick={onClose}
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-v-ink/5"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {erro && (
          <p className="mb-3 rounded-xl bg-v-acc/10 px-3 py-2 text-[14px] text-v-acc">{erro}</p>
        )}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Campo label="Código">
              <input
                className="field uppercase"
                value={c.code}
                onChange={(e) =>
                  setC({ ...c, code: e.target.value.toUpperCase().replace(/\s/g, "") })
                }
                placeholder="ANA10"
              />
            </Campo>
            <Campo label="Parceira">
              <input
                className="field"
                value={c.partner}
                onChange={(e) => setC({ ...c, partner: e.target.value })}
                placeholder="Ana Store"
              />
            </Campo>
            <Campo label="Desconto %">
              <input
                className="field"
                inputMode="numeric"
                value={c.discountPct}
                onChange={(e) => setC({ ...c, discountPct: numero(e.target.value) })}
              />
            </Campo>
            <Campo label="Comissão %">
              <input
                className="field"
                inputMode="numeric"
                value={c.commissionPct}
                onChange={(e) => setC({ ...c, commissionPct: numero(e.target.value) })}
              />
            </Campo>
          </div>
          <Campo label="Vale para">
            <select
              className="field"
              value={c.vitrineId ?? ""}
              onChange={(e) => setC({ ...c, vitrineId: e.target.value || undefined })}
            >
              <option value="">Toda a loja</option>
              {vitrines.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </Campo>
          <Chave on={c.active} onChange={(active) => setC({ ...c, active })} label="Cupom ativo" />
        </div>
        <div className="mt-5 flex gap-2">
          {!novo && (
            <button
              className="btn-line h-12 px-4"
              aria-label="Apagar cupom"
              onClick={() => {
                deleteCoupon(initial.code);
                onClose();
              }}
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
          <button className="btn-acc h-12 flex-1" onClick={salvar}>
            Salvar cupom
          </button>
        </div>
      </div>
    </div>
  );
}

export function AbaCupons() {
  const { data, vitrineById, activeVitrines } = useCatalogo();
  const { showToast } = useLoja();
  const [editando, setEditando] = useState<Cupom | null>(null);
  const [vendas, setVendas] = useState<Record<string, string>>({});
  const [copiado, setCopiado] = useState("");
  return (
    <div>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="font-v text-[30px] leading-tight">Cupons de parceria</h2>
          <p className="max-w-[560px] text-[14px] text-v-muted">
            O cupom vai junto na mensagem do WhatsApp, com o nome da parceira. Use o link de
            divulgação: o cupom já entra aplicado.
          </p>
        </div>
        <button
          className="btn-acc h-11 shrink-0 px-4 text-[14px]"
          onClick={() =>
            setEditando({ code: "", partner: "", discountPct: 10, commissionPct: 10, active: true })
          }
        >
          <Plus className="h-4 w-4" /> Novo cupom
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {data.coupons.map((c) => {
          const v = c.vitrineId ? vitrineById(c.vitrineId) : activeVitrines[0];
          const caminho = `/v/${v?.slug ?? ""}?cupom=${c.code}`;
          const valorVendas = lerValor(vendas[c.code] ?? "");
          return (
            <Cartao key={c.code} className={cx("space-y-3", !c.active && "opacity-60")}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[22px] font-bold tracking-wide text-v-acc">
                    {c.code}
                  </p>
                  <p className="text-[14px] font-semibold">{c.partner}</p>
                  <p className="text-[13px] text-v-muted">
                    {c.discountPct}% off para a cliente · {c.commissionPct}% de comissão ·{" "}
                    {c.vitrineId ? v?.name : "toda a loja"}
                    {c.active ? "" : " · inativo"}
                  </p>
                </div>
                <button
                  className="btn-line h-10 w-10 shrink-0 px-0"
                  aria-label={`Editar ${c.code}`}
                  onClick={() => setEditando(c)}
                >
                  <Pencil className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-v-soft px-3 py-2">
                <p className="min-w-0 flex-1 truncate font-mono text-[12.5px] text-v-muted">
                  #{caminhoParaHash(caminho)}
                </p>
                <button
                  onClick={async () => {
                    if (await copiarTexto(urlCompleta(caminho))) {
                      setCopiado(c.code);
                      showToast("Link de divulgação copiado");
                      setTimeout(() => setCopiado(""), 1800);
                    }
                  }}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-v-card px-3 text-[13px] font-semibold"
                >
                  {copiado === c.code ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}{" "}
                  Link
                </button>
              </div>
              <div className="flex items-center gap-3">
                <label className="flex-1">
                  <span className="sr-only">Vendas com o cupom</span>
                  <input
                    className="field h-11"
                    inputMode="decimal"
                    placeholder="Vendas no período (R$)"
                    value={vendas[c.code] ?? ""}
                    onChange={(e) => setVendas({ ...vendas, [c.code]: e.target.value })}
                  />
                </label>
                <p className="w-[130px] text-right text-[13px] text-v-muted">
                  Comissão
                  <br />
                  <b className="text-[16px] text-v-ink">
                    {brl((valorVendas * c.commissionPct) / 100)}
                  </b>
                </p>
              </div>
            </Cartao>
          );
        })}
      </div>
      {editando && <EditorCupom initial={editando} onClose={() => setEditando(null)} />}
    </div>
  );
}

export function AbaAjustes() {
  const { settings, saveSettings, vitrines, data, replaceAll, resetDemo } = useCatalogo();
  const { showToast } = useLoja();
  const [s, setS] = useState(settings);
  const [confirmarRestaurar, setConfirmarRestaurar] = useState(false);
  const [textoBackup, setTextoBackup] = useState("");
  const mudar = (m: Partial<typeof s>) => setS({ ...s, ...m });

  const exportar = () => {
    const json = JSON.stringify(data);
    setTextoBackup(json);
    try {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([json], { type: "application/json" }));
      a.download = `elia-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    } catch {
      /* alguns navegadores bloqueiam: o texto fica disponível para copiar */
    }
  };
  const importar = async (arquivo?: File) => {
    if (!arquivo) return;
    try {
      const novo = JSON.parse(await arquivo.text()) as DadosDaLoja;
      if (!Array.isArray(novo.products) || !Array.isArray(novo.vitrines)) throw Error();
      replaceAll(novo);
      setS(novo.settings);
      showToast("Backup importado");
    } catch {
      showToast("Arquivo de backup inválido");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-v text-[30px] leading-tight">Configurações</h2>
        <p className="text-[14px] text-v-muted">Dados da loja e para onde vão os pedidos.</p>
      </div>
      <Cartao className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <Campo label="Nome da loja">
            <input
              className="field"
              value={s.storeName}
              onChange={(e) => mudar({ storeName: e.target.value })}
            />
          </Campo>
          <Campo label="Instagram">
            <input
              className="field"
              value={s.instagram}
              onChange={(e) => mudar({ instagram: e.target.value })}
            />
          </Campo>
          <Campo label="WhatsApp da loja" hint="Com DDI e DDD, só números. Ex.: 5511999990000">
            <input
              className="field"
              inputMode="tel"
              value={s.whatsapp}
              onChange={(e) => mudar({ whatsapp: e.target.value.replace(/\D/g, "") })}
            />
          </Campo>
          <Campo label="WhatsApp (como aparece no site)">
            <input
              className="field"
              value={s.whatsappDisplay}
              onChange={(e) => mudar({ whatsappDisplay: e.target.value })}
            />
          </Campo>
          <Campo label="E-mail">
            <input
              className="field"
              value={s.email}
              onChange={(e) => mudar({ email: e.target.value })}
            />
          </Campo>
          <Campo label="Cidade">
            <input
              className="field"
              value={s.city}
              onChange={(e) => mudar({ city: e.target.value })}
            />
          </Campo>
          <Campo label="Frete grátis a partir de (R$)">
            <input
              className="field"
              inputMode="numeric"
              value={s.freeShippingFrom}
              onChange={(e) => mudar({ freeShippingFrom: numero(e.target.value) })}
            />
          </Campo>
          <Campo
            label="Margem padrão de revenda (%)"
            hint="Sugerida ao cadastrar produtos de fornecedor."
          >
            <input
              className="field"
              inputMode="numeric"
              value={s.defaultMargin}
              onChange={(e) => mudar({ defaultMargin: numero(e.target.value) })}
            />
          </Campo>
          <Campo label="Vitrine inicial" hint="Abre quando alguém acessa o link principal da loja.">
            <select
              className="field"
              value={s.homeVitrine}
              onChange={(e) => mudar({ homeVitrine: e.target.value })}
            >
              {vitrines.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>
          </Campo>
        </div>
        <Chave
          on={s.demoMode}
          onChange={(demoMode) => mudar({ demoMode })}
          label="Modo demonstração do WhatsApp"
          hint="Ligado: simula a conversa. Desligado: abre o WhatsApp de verdade com a mensagem pronta."
        />
        <button
          className="btn-acc w-full sm:w-auto"
          onClick={() => {
            saveSettings(s);
            showToast("Configurações salvas");
          }}
        >
          Salvar configurações
        </button>
      </Cartao>

      <Cartao className="space-y-3">
        <p className="text-[15px] font-semibold">Dados e backup</p>
        <p className="text-[13.5px] leading-relaxed text-v-muted">
          Tudo o que você cadastra no painel fica salvo{" "}
          <b className="text-v-ink">somente neste navegador</b>. Exporte um backup para levar os
          produtos para outro aparelho. Para que as clientes vejam as alterações automaticamente, a
          próxima etapa é ligar o site a um banco de dados — ou cadastrar o produto direto no
          catálogo (pasta <code>src/catalogos</code>).
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="btn-line h-11 px-4 text-[14px]" onClick={exportar}>
            <Download className="h-4 w-4" /> Exportar backup
          </button>
          <label className="btn-line h-11 cursor-pointer px-4 text-[14px]">
            <Upload className="h-4 w-4" /> Importar backup
            <input
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => {
                importar(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          <button
            className="btn-line h-11 px-4 text-[14px]"
            onClick={() => setConfirmarRestaurar(true)}
          >
            <RotateCcw className="h-4 w-4" /> Restaurar catálogos
          </button>
        </div>
        {textoBackup && (
          <div>
            <textarea
              readOnly
              value={textoBackup}
              className="field h-24 py-2 font-mono text-[11px]"
              aria-label="Backup em texto"
            />
            <button
              className="mt-2 text-[13px] font-semibold text-v-acc"
              onClick={async () =>
                showToast(
                  (await copiarTexto(textoBackup)) ? "Backup copiado" : "Não foi possível copiar",
                )
              }
            >
              Copiar texto do backup
            </button>
          </div>
        )}
        {confirmarRestaurar && (
          <div className="rounded-2xl bg-v-acc/10 p-4">
            <p className="text-[14px]">
              Substituir tudo pelos catálogos do site? Produtos, vitrines e cupons cadastrados neste
              navegador serão apagados.
            </p>
            <div className="mt-3 flex gap-2">
              <button className="btn-line h-11 flex-1" onClick={() => setConfirmarRestaurar(false)}>
                Cancelar
              </button>
              <button
                className="btn h-11 flex-1 bg-v-acc text-v-on"
                onClick={() => {
                  resetDemo();
                  setConfirmarRestaurar(false);
                  setS(dadosIniciais().settings);
                  showToast("Catálogos restaurados");
                }}
              >
                Restaurar
              </button>
            </div>
          </div>
        )}
      </Cartao>
    </div>
  );
}
