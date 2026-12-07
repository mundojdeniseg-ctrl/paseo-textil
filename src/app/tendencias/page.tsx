import Link from "next/link";
import { Migas } from "@/components/migas";
import { jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  COLOR_DEL_ANIO,
  T2027_FECHA,
  T2027_RESUMEN,
  T2027_TITULO,
  T2027_URL,
  TENDENCIAS,
  TENDENCIAS_URL,
} from "@/lib/content/tendencias-2027";
import { fechaLarga } from "@/components/respuesta-corta";

export const metadata = {
  title: "Tendencias de moda y telas para talleres y marcas",
  description:
    "Tendencias de moda, telas y colores pensadas para el que fabrica ropa: qué prendas cortar, con qué telas, en qué colores y qué moldes tener listos para cada temporada.",
  alternates: { canonical: TENDENCIAS_URL },
  openGraph: {
    title: "Tendencias de moda y telas para el que fabrica ropa",
    description: "Rankings de tendencias de moda, telas, colores y moldes para talleres y marcas de habla hispana.",
    url: `${SITE_URL}${TENDENCIAS_URL}`,
    type: "website",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Tendencias de moda y telas",
    url: `${SITE_URL}${TENDENCIAS_URL}`,
    inLanguage: "es",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    hasPart: [{ "@type": "Article", headline: T2027_TITULO, url: `${SITE_URL}${T2027_URL}`, datePublished: T2027_FECHA }],
  };
}

export default function TendenciasPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-16">
      <Migas items={[{ nombre: "Tendencias", ruta: TENDENCIAS_URL }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Tendencias</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Tendencias de moda y telas para el que fabrica ropa</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Las revistas cuentan qué se va a usar; acá lo bajamos al taller: qué prendas conviene cortar, con qué telas, en qué
        colores y qué moldes tener listos antes de que empiece la temporada. Con fuentes, separando hemisferio norte y sur.
      </p>

      <Link
        href={T2027_URL}
        className="group mt-10 block overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-primary"
      >
        <div className="h-3" style={{ background: "linear-gradient(90deg,#55c3c0,#2f5fd8,#ef7a32,#d99ac8,#7ea85a,#b47a5c)" }} aria-hidden />
        <div className="border-b border-border bg-secondary/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-primary">
          Temporada 2027 · Moda, telas, colores y moldes
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-black tracking-tight group-hover:text-primary">{T2027_TITULO}</h2>
          <p className="mt-2 text-muted-foreground">{T2027_RESUMEN}</p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TENDENCIAS.slice(0, 2).map((t) => (
              <div key={t.nombre} className="rounded-2xl border border-border bg-background p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tendencia #{t.puesto}</p>
                <p className="font-bold">{t.nombre}</p>
              </div>
            ))}
            {COLOR_DEL_ANIO.map((c) => (
              <div key={c.nombre} className="flex items-center gap-2 rounded-2xl border border-border bg-background p-3">
                <span className="h-8 w-8 shrink-0 rounded-full" style={{ background: c.hex }} aria-hidden />
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Color 2027</span>
                  <span className="font-bold">{c.nombre}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm font-semibold text-primary">Ver las tendencias 2027 →</p>
          <p className="mt-1 text-xs text-muted-foreground">Actualizado el {fechaLarga(T2027_FECHA)}</p>
        </div>
      </Link>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href="/informes" className="rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary">
          <p className="font-bold">Informes y rankings del rubro</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Máquinas industriales, programas de moldería, sitios de moldes y las ferias de ropa más grandes.
          </p>
        </Link>
        <Link href="/informes/como-hacemos-los-informes" className="rounded-3xl border border-border bg-card p-6 transition-colors hover:border-primary">
          <p className="font-bold">Cómo hacemos los informes</p>
          <p className="mt-1 text-sm text-muted-foreground">De dónde salen los datos y cómo los comprobamos.</p>
        </Link>
      </div>
    </div>
  );
}
