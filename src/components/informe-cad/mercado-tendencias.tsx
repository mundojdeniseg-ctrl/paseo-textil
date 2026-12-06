import { MERCADO, NIVELES_AUTOMATIZACION, TENDENCIAS } from "@/lib/content/informe-cad-2026";

/** Tamaño del mercado, los 5 niveles de automatización y las tendencias 2026. */
export function MercadoTendencias() {
  return (
    <div className="space-y-10">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.6fr]">
        <div className="rounded-3xl border border-border bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Mercado mundial del CAD de indumentaria</p>
          <p className="mt-2 text-4xl font-black text-primary">US$ 1.410 M</p>
          <p className="text-sm font-semibold">estimado en 2025</p>
          <p className="mt-3 text-4xl font-black">US$ 3.260 M</p>
          <p className="text-sm font-semibold">proyectado para 2034 (9,7 % anual)</p>
          <p className="mt-3 text-xs text-muted-foreground">
            Referencia: Growth Market Reports. Son estimaciones privadas, no estadísticas oficiales; cada consultora mide
            el sector de otra forma.
          </p>
        </div>
        <div className="overflow-x-auto rounded-3xl border border-border bg-card">
          <table className="w-full min-w-[520px] text-sm">
            <thead className="bg-muted/60 text-xs text-muted-foreground">
              <tr>
                <th className="px-3 py-2 text-left">Consultora</th>
                <th className="px-3 py-2 text-left">Valor inicial</th>
                <th className="px-3 py-2 text-left">Proyección</th>
                <th className="px-3 py-2 text-left">Crecimiento</th>
              </tr>
            </thead>
            <tbody>
              {MERCADO.map((m) => (
                <tr key={m.consultora} className="border-t border-border">
                  <td className="px-3 py-2">
                    <span className="font-semibold">{m.consultora}</span>
                    <span className="block text-xs text-muted-foreground">{m.alcance}</span>
                  </td>
                  <td className="px-3 py-2 tabular-nums">{m.inicial}</td>
                  <td className="px-3 py-2 tabular-nums">{m.proyeccion}</td>
                  <td className="px-3 py-2 tabular-nums">{m.crecimiento}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
            Todas coinciden en lo importante: el mercado crece entre 7 % y 10 % por año, empujado por la IA, el 3D y la
            producción a medida.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-black tracking-tight">Los 5 niveles de automatización del molde</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          No todo lo que se vende como «IA» hace lo mismo. Así se distinguen, del más simple al más completo:
        </p>
        <ol className="mt-4 grid gap-2 md:grid-cols-5">
          {NIVELES_AUTOMATIZACION.map((n) => (
            <li
              key={n.nivel}
              className={
                n.nivel === 5
                  ? "rounded-2xl border-2 border-primary bg-accent/60 p-4"
                  : "rounded-2xl border border-border bg-card p-4"
              }
            >
              <p className="text-xs font-black text-primary">Nivel {n.nivel}</p>
              <p className="mt-1 font-bold">{n.nombre}</p>
              <p className="mt-1 text-xs text-muted-foreground">{n.texto}</p>
              <p className="mt-2 text-[11px] font-semibold">{n.ejemplos}</p>
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h3 className="text-xl font-black tracking-tight">Tendencias 2026</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TENDENCIAS.map((t) => (
            <div key={t.titulo} className="rounded-2xl border border-border bg-card p-4">
              <p className="font-bold">{t.titulo}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
