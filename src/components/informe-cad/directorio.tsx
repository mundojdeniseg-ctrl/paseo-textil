export type EntradaDirectorio = {
  nombre: string;
  /** Dirección a la que lleva el botón (puede llevar UTM). */
  href?: string;
  /** Dominio que se muestra. */
  dominio?: string;
  detalle: string;
  etiqueta?: string;
  destacado?: boolean;
  /** true para los sitios propios: sin nofollow. */
  propio?: boolean;
};

/** Directorio de sitios oficiales: todos los enlaces juntos, para ir directo a cada uno. */
export function Directorio({ titulo, texto, entradas }: { titulo: string; texto: string; entradas: EntradaDirectorio[] }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Directorio</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{titulo}</h2>
      <p className="mt-3 max-w-3xl text-muted-foreground">{texto}</p>
      <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {entradas.map((e) => (
          <li
            key={e.nombre}
            className={
              e.destacado
                ? "flex flex-col rounded-2xl border-2 border-primary bg-accent/40 p-4"
                : "flex flex-col rounded-2xl border border-border bg-card p-4"
            }
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-bold">{e.nombre}</p>
              {e.etiqueta && (
                <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold">{e.etiqueta}</span>
              )}
            </div>
            <p className="mt-1 flex-1 text-xs text-muted-foreground">{e.detalle}</p>
            {e.href ? (
              <a
                href={e.href}
                target="_blank"
                rel={e.propio ? "noopener" : "nofollow noopener"}
                className="mt-3 inline-flex w-fit items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-primary transition-colors hover:border-primary"
              >
                Visitar {e.dominio} ↗
              </a>
            ) : (
              <p className="mt-3 text-xs font-semibold text-muted-foreground">{e.dominio ?? "Sin sitio propio"}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
