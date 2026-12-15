/** Peças de formulário do painel administrativo. */
import { ImagePlus, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cx } from "../lib/formato";

/** Reduz a foto (máx. 1100px) e devolve em JPEG, para caber no navegador. */
export function reduzirFoto(arquivo: File, maximo = 1100, qualidade = 0.82) {
  return new Promise<string>((ok, erro) => {
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      const escala = Math.min(1, maximo / Math.max(img.width, img.height));
      const w = Math.round(img.width * escala);
      const h = Math.round(img.height * escala);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) return erro(Error("canvas"));
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      ok(canvas.toDataURL("image/jpeg", qualidade));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      erro(Error("Não foi possível ler a imagem"));
    };
    img.src = url;
  });
}

export function Campo({
  label,
  hint,
  children,
  className,
}: {
  label: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cx("block", className)}>
      <span className="mb-1.5 block text-[13.5px] font-semibold text-v-ink">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[12.5px] text-v-muted">{hint}</span>}
    </label>
  );
}

export function Chave({
  on,
  onChange,
  label,
  hint,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-1">
      <div>
        <p className="text-[14.5px] font-semibold">{label}</p>
        {hint && <p className="text-[12.5px] text-v-muted">{hint}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => onChange(!on)}
        className={cx(
          "relative h-7 w-12 shrink-0 rounded-full transition",
          on ? "bg-v-acc" : "bg-v-ink/15",
        )}
      >
        <span
          className={cx(
            "absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all",
            on ? "left-6" : "left-1",
          )}
        />
      </button>
    </div>
  );
}

export function Cartao({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "rounded-3xl bg-v-card p-5 shadow-[0_1px_0_rgba(0,0,0,.04),0_10px_30px_-24px_rgba(0,0,0,.35)] ring-1 ring-v-ink/5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Pilula({
  on,
  onClick,
  children,
  className,
}: {
  on: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={cx(
        "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition",
        on ? "border-v-acc bg-v-acc text-v-on" : "border-v-ink/15 bg-v-card hover:border-v-ink/40",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Envio de fotos (a primeira é a capa). */
export function EnvioFotos({
  images,
  onChange,
  max = 3,
  label = "Adicionar fotos",
}: {
  images: string[];
  onChange: (fotos: string[]) => void;
  max?: number;
  label?: string;
}) {
  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState("");
  const enviar = async (arquivos: FileList | null) => {
    if (!arquivos?.length) return;
    setProcessando(true);
    setErro("");
    try {
      const novas = await Promise.all(
        [...arquivos].slice(0, max - images.length).map((a) => reduzirFoto(a)),
      );
      onChange([...images, ...novas]);
    } catch {
      setErro("Não foi possível ler uma das fotos. Tente outra imagem (JPG ou PNG).");
    }
    setProcessando(false);
  };
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {images.map((foto, i) => (
          <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-v-soft">
            <img src={foto} alt={`Foto ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0 && (
              <span className="absolute left-2 top-2 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-semibold text-white">
                Capa
              </span>
            )}
            <button
              type="button"
              aria-label="Remover foto"
              onClick={() => onChange(images.filter((_, j) => j !== i))}
              className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white"
            >
              <X className="h-4 w-4" />
            </button>
            {i > 0 && (
              <button
                type="button"
                onClick={() => onChange([foto, ...images.filter((_, j) => j !== i)])}
                className="absolute inset-x-1.5 bottom-1.5 h-8 rounded-full bg-white/90 text-[12px] font-semibold text-[#151112]"
              >
                Usar como capa
              </button>
            )}
          </div>
        ))}
        {images.length < max && (
          <label
            className={cx(
              "grid aspect-[4/5] cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-v-acc/40 bg-v-acc/5 text-center transition hover:bg-v-acc/10",
              images.length === 0 && "col-span-3 aspect-[16/7]",
            )}
          >
            <input
              type="file"
              accept="image/*"
              multiple
              className="sr-only"
              onChange={(e) => {
                enviar(e.target.files);
                e.target.value = "";
              }}
            />
            <span className="px-2">
              <ImagePlus className="mx-auto h-7 w-7 text-v-acc" />
              <span className="mt-1.5 block text-[14px] font-semibold text-v-ink">
                {processando ? "Processando…" : label}
              </span>
              {images.length === 0 && (
                <span className="block text-[12.5px] text-v-muted">
                  Galeria ou câmera · até {max} fotos
                </span>
              )}
            </span>
          </label>
        )}
      </div>
      {erro && <p className="mt-2 text-[13px] text-v-acc">{erro}</p>}
    </div>
  );
}
