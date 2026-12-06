import { PLATAFORMAS, enlaceTexia } from "@/lib/content/informe-cad-2026";

const dominio = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Enlaces a los sitios oficiales de uno o más programas del informe (por su id). */
export function EnlacesMarca({ ids, contenido, className = "" }: { ids: string[]; contenido: string; className?: string }) {
  const vistos = new Set<string>();
  const enlaces = ids
    .map((id) => PLATAFORMAS.find((p) => p.id === id))
    .filter((p): p is (typeof PLATAFORMAS)[number] => Boolean(p?.web))
    .filter((p) => {
      const d = dominio(p.web!);
      if (vistos.has(d)) return false;
      vistos.add(d);
      return true;
    });
  if (!enlaces.length) return null;
  return (
    <span className={`flex flex-wrap gap-1.5 ${className}`}>
      {enlaces.map((p) => {
        const esTexia = p.id === "texia";
        return (
          <a
            key={p.id}
            href={esTexia ? enlaceTexia("/", contenido) : p.web}
            target="_blank"
            rel={esTexia ? "noopener" : "nofollow noopener"}
            className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold text-primary transition-colors hover:border-primary"
          >
            {dominio(p.web!)} ↗
          </a>
        );
      })}
    </span>
  );
}
