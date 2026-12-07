import { Migas } from "@/components/migas";
import Link from "next/link";
import {
  INFORME_RESUMEN,
  INFORME_TITULO,
  INFORME_URL,
  INFORME_VIGENCIA,
  PLATAFORMAS,
} from "@/lib/content/informe-cad-2026";
import {
  MOLDERIA_RESUMEN,
  MOLDERIA_TITULO,
  MOLDERIA_URL,
  RANKING_MOLDERIA,
} from "@/lib/content/informe-molderia-2026";
import { FERIAS, FERIAS_RESUMEN, FERIAS_TITULO, FERIAS_URL } from "@/lib/content/informe-ferias-2026";
import { MARCAS, MAQUINAS_RESUMEN, MAQUINAS_TITULO, MAQUINAS_URL } from "@/lib/content/informe-maquinas-2026";
import {
  AMERICA_RESUMEN,
  AMERICA_TITULO,
  AMERICA_URL,
  FERIAS_AMERICA,
} from "@/lib/content/informe-ferias-america-2026";

export const metadata = {
  title: "Informes del rubro textil: moldería, CAD y ferias de ropa",
  description:
    "Rankings en español: los mejores programas de patronaje, los mejores sitios de moldes industriales, las mejores marcas de máquinas industriales y las ferias de ropa más grandes del mundo y de América.",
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
      <p className="mt-2 text-sm">
        <Link href="/informes/como-hacemos-los-informes" className="font-semibold text-primary underline">
          Cómo hacemos los informes: fuentes, confiabilidad y correcciones →
        </Link>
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

      <Link
        href={MAQUINAS_URL}
        className="group mt-6 block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary"
      >
        <div className="border-b border-border bg-secondary/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Ranking mundial 2026 · Máquinas de coser industriales
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-black tracking-tight group-hover:text-primary">{MAQUINAS_TITULO}</h2>
          <p className="mt-2 text-muted-foreground">{MAQUINAS_RESUMEN}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MARCAS.slice(0, 3).map((m) => (
              <div key={m.nombre} className="rounded-2xl border border-border bg-background p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #{m.puesto}</p>
                <p className="font-bold">{m.nombre}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-background p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alcance</p>
              <p className="font-bold">10 marcas · 61 fuentes</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold text-primary">Ver el top 10 de máquinas →</p>
        </div>
      </Link>

      <Link
        href={MOLDERIA_URL}
        className="group mt-6 block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary"
      >
        <div className="border-b border-border bg-secondary/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Ranking mundial 2026 · Sitios de moldería textil
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-black tracking-tight group-hover:text-primary">{MOLDERIA_TITULO}</h2>
          <p className="mt-2 text-muted-foreground">{MOLDERIA_RESUMEN}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {RANKING_MOLDERIA.slice(0, 3).map((s) => (
              <div key={s.empresa} className="rounded-2xl border border-border bg-background p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #{s.puesto}</p>
                <p className="font-bold">{s.empresa}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-background p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alcance</p>
              <p className="font-bold">10 empresas · 5 países</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold text-primary">Ver el top 10 →</p>
        </div>
      </Link>

      <Link
        href={FERIAS_URL}
        className="group mt-6 block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary"
      >
        <div className="border-b border-border bg-secondary/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Ranking mundial 2026 · Ferias y mercados de ropa
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-black tracking-tight group-hover:text-primary">{FERIAS_TITULO}</h2>
          <p className="mt-2 text-muted-foreground">{FERIAS_RESUMEN}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FERIAS.slice(0, 3).map((f) => (
              <div key={f.nombre} className="rounded-2xl border border-border bg-background p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #{f.puesto}</p>
                <p className="font-bold">{f.nombre}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-background p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alcance</p>
              <p className="font-bold">20 ferias · 48 fuentes</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold text-primary">Ver las ferias más grandes →</p>
        </div>
      </Link>

      <Link
        href={AMERICA_URL}
        className="group mt-6 block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary"
      >
        <div className="border-b border-border bg-secondary/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Ranking de América 2026 · Ferias y mercados de ropa
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-black tracking-tight group-hover:text-primary">{AMERICA_TITULO}</h2>
          <p className="mt-2 text-muted-foreground">{AMERICA_RESUMEN}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {FERIAS_AMERICA.slice(0, 3).map((f) => (
              <div key={f.nombre} className="rounded-2xl border border-border bg-background p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #{f.puesto}</p>
                <p className="font-bold">{f.nombre}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-border bg-background p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alcance</p>
              <p className="font-bold">20 mercados · 38 fuentes</p>
            </div>
          </div>
          <p className="mt-5 text-sm font-semibold text-primary">Ver las ferias de América →</p>
        </div>
      </Link>
    </div>
  );
}
