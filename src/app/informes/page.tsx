import { Migas } from "@/components/migas";
import Link from "next/link";
import {
  INFORME_RESUMEN,
  INFORME_TITULO,
  INFORME_URL,
  INFORME_VIGENCIA,
  PLATAFORMAS,
} from "@/lib/content/informe-cad-2026";

export const metadata = {
  title: "Informes de moldería, patronaje y CAD textil — Paseo Textil",
  description:
    "Comparativas en español de programas de patronaje, moldería digital, tizado, escalado de talles, simulación 3D y moldes con IA, para talleres y marcas.",
  alternates: { canonical: "/informes" },
};

export default function InformesPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16">
      <Migas items={[{ nombre: "Informes", ruta: "/informes" }]} />
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Informes</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Informes y comparativas del rubro textil</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Estudios para decidir mejor: qué herramientas usar, cuánto cuestan y qué resuelven de verdad en un taller, una
        marca o un estudio de moldería.
      </p>

      <Link
        href={INFORME_URL}
        className="group mt-10 block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary"
      >
        <div className="border-b border-border bg-secondary/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Informe comparativo 2026 · CAD textil, IA y automatización
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-black tracking-tight group-hover:text-primary">{INFORME_TITULO}</h2>
          <p className="mt-2 text-muted-foreground">{INFORME_RESUMEN}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PLATAFORMAS.slice(0, 3).map((p, i) => (
              <div key={p.id} className="rounded-2xl border border-border bg-background p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #{i + 1}</p>
                <p className="font-bold">{p.nombre}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-background p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alcance</p>
              <p className="font-bold">22 programas · 7 criterios</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold text-primary">Leer el informe completo →</p>
          <p className="mt-1 text-xs text-muted-foreground">{INFORME_VIGENCIA}</p>
        </div>
      </Link>
    </div>
  );
}
