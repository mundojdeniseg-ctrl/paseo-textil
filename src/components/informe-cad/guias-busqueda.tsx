import { EnlacesMarca } from "@/components/informe-cad/enlaces-marca";
import { CLO_VS_OPTITEX, GRATIS, PRECIOS_PUBLICADOS, TIZADO_ESCALADO } from "@/lib/content/informe-cad-2026";

const TABLA = "w-full text-sm";
const CABECERA = "bg-muted/60 text-xs text-muted-foreground";

/** Programas de patronaje digital gratis. */
export function ProgramasGratis() {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {GRATIS.map((g) => (
        <article key={g.nombre} className="rounded-2xl border border-border bg-card p-5">
          <h3 className="text-lg font-black">{g.nombre}</h3>
          <p className="mt-1 text-xs font-semibold text-primary">{g.que}</p>
          <p className="mt-2 text-sm">
            <strong>Para qué sirve:</strong> {g.sirve}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            <strong className="text-foreground">Límite:</strong> {g.limite}
          </p>
          <EnlacesMarca ids={[g.id]} contenido="gratis" className="mt-3" />
        </article>
      ))}
    </div>
  );
}

/** Tabla de tizado (marcada) y escalado de talles por programa. */
export function TablaTizadoEscalado() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className={`${TABLA} min-w-[640px]`}>
        <thead className={CABECERA}>
          <tr>
            <th className="px-3 py-2 text-left">Programa</th>
            <th className="px-3 py-2 text-left">Tizado / marcada</th>
            <th className="px-3 py-2 text-left">Escalado de talles</th>
          </tr>
        </thead>
        <tbody>
          {TIZADO_ESCALADO.map((f) => (
            <tr key={f.programa} className={`border-t border-border ${f.programa === "TexIA Suite" ? "bg-accent/40" : ""}`}>
              <th scope="row" className="px-3 py-2 text-left font-bold">
                {f.programa}
                <EnlacesMarca ids={f.ids} contenido="tizado" className="mt-1 font-normal" />
              </th>
              <td className="px-3 py-2">{f.tizado}</td>
              <td className="px-3 py-2">{f.escalado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** CLO 3D vs Optitex, punto por punto. */
export function CloVsOptitex() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className={`${TABLA} min-w-[560px]`}>
        <thead className={CABECERA}>
          <tr>
            <th className="px-3 py-2 text-left">Aspecto</th>
            <th className="px-3 py-2 text-left">
              CLO 3D <EnlacesMarca ids={["clo"]} contenido="clo-vs-optitex" className="mt-1 font-normal" />
            </th>
            <th className="px-3 py-2 text-left">
              Optitex <EnlacesMarca ids={["optitex"]} contenido="clo-vs-optitex" className="mt-1 font-normal" />
            </th>
          </tr>
        </thead>
        <tbody>
          {CLO_VS_OPTITEX.map((f) => (
            <tr key={f.aspecto} className="border-t border-border">
              <th scope="row" className="px-3 py-2 text-left font-semibold">
                {f.aspecto}
              </th>
              <td className="px-3 py-2">{f.clo}</td>
              <td className="px-3 py-2">{f.optitex}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Precios publicados de los programas CAD textiles. */
export function TablaPrecios() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card">
      <table className={`${TABLA} min-w-[600px]`}>
        <thead className={CABECERA}>
          <tr>
            <th className="px-3 py-2 text-left">Programa</th>
            <th className="px-3 py-2 text-left">Precio publicado (2026)</th>
            <th className="px-3 py-2 text-left">Condición</th>
          </tr>
        </thead>
        <tbody>
          {PRECIOS_PUBLICADOS.map((f) => (
            <tr key={f.programa} className={`border-t border-border ${f.programa === "TexIA Suite" ? "bg-accent/40" : ""}`}>
              <th scope="row" className="px-3 py-2 text-left font-bold">
                {f.programa}
                <EnlacesMarca ids={f.ids} contenido="precios" className="mt-1 font-normal" />
              </th>
              <td className="px-3 py-2 tabular-nums">{f.precio}</td>
              <td className="px-3 py-2 text-muted-foreground">{f.condicion}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
        Importes publicados por cada fabricante o distribuidor, sin impuestos locales, complementos ni formación. Pueden
        cambiar: confirmalos en el sitio oficial de cada programa.
      </p>
    </div>
  );
}
