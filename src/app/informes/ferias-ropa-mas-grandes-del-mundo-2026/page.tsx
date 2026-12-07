import Link from "next/link";
import { Migas } from "@/components/migas";
import { RespuestaCorta } from "@/components/respuesta-corta";
import { faqPageJsonLd, jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  CIFRAS_PORTADA,
  DEMANDA_MOLDES,
  EN_COMUN,
  FERIAS,
  FERIAS_CERCANAS,
  FERIAS_FAQS,
  FERIAS_FECHA,
  FERIAS_RESUMEN,
  FERIAS_TITULO,
  FERIAS_URL,
  FRASES_FERIAS,
  LA_SALADA,
  NOTA_FERIAS,
  SIN_CIFRA,
  enlaceFerias,
  type Confiabilidad,
  type Fuente,
} from "@/lib/content/informe-ferias-2026";
import { INFORME_URL } from "@/lib/content/informe-cad-2026";
import { MOLDERIA_URL } from "@/lib/content/informe-molderia-2026";
import { AMERICA_URL } from "@/lib/content/informe-ferias-america-2026";

export const metadata = {
  title: "Ferias de ropa más grandes del mundo 2026: top 10 por dinero",
  description:
    "¿Cuál es la feria de ropa más grande del mundo? Top 10 por dinero que mueve cada año, en blanco y en negro: China, India, Corea, Turquía, el Brás, Gamarra y La Salada.",
  keywords: FRASES_FERIAS,
  alternates: { canonical: FERIAS_URL },
  openGraph: {
    title: FERIAS_TITULO,
    description: FERIAS_RESUMEN,
    url: `${SITE_URL}${FERIAS_URL}`,
    type: "article",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: FERIAS_TITULO,
        description: FERIAS_RESUMEN,
        url: `${SITE_URL}${FERIAS_URL}`,
        mainEntityOfPage: `${SITE_URL}${FERIAS_URL}`,
        datePublished: FERIAS_FECHA,
        dateModified: FERIAS_FECHA,
        inLanguage: "es",
        keywords: FRASES_FERIAS.join(", "),
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "ItemList",
        name: "Las 10 ferias y mercados de ropa más grandes del mundo 2026",
        numberOfItems: FERIAS.length,
        itemListElement: FERIAS.map((f) => ({
          "@type": "ListItem",
          position: f.puesto,
          item: {
            "@type": "Place",
            name: f.nombre,
            address: { "@type": "PostalAddress", addressLocality: f.ciudad, addressCountry: f.pais },
            description: `${f.cifra} por año (${f.anio}). ${f.ropa}`,
          },
        })),
      },
    ],
  };
}

function Encabezado({ volanta, titulo, texto }: { volanta: string; titulo: string; texto?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{volanta}</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{titulo}</h2>
      {texto && <p className="mt-3 text-muted-foreground">{texto}</p>}
    </div>
  );
}

const COLOR_CONFIABILIDAD: Record<Confiabilidad, string> = {
  Alta: "bg-primary text-primary-foreground",
  "Media-alta": "bg-accent text-accent-foreground",
  Media: "bg-muted text-foreground",
  "Media-baja": "border border-border bg-background text-muted-foreground",
  Baja: "border border-dashed border-border bg-background text-muted-foreground",
};

function Fuentes({ fuentes, className = "" }: { fuentes: Fuente[]; className?: string }) {
  if (!fuentes.length) return null;
  return (
    <p className={`text-xs text-muted-foreground ${className}`}>
      <span className="font-semibold text-foreground">Fuentes: </span>
      {fuentes.map((f, i) => (
        <span key={f.nombre}>
          {i > 0 && " · "}
          {f.url ? (
            <a href={f.url} target="_blank" rel="nofollow noopener" className="underline hover:text-primary">
              {f.nombre}
            </a>
          ) : (
            f.nombre
          )}
        </span>
      ))}
    </p>
  );
}

const BOTON =
  "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90";

const MAXIMO = FERIAS[0].millones;

const SITIOS_MOLDES = [
  { idioma: "En español", dominio: "modeltex.com.ar", url: "https://modeltex.com.ar/", detalle: "Más de 2.000 moldes industriales con curva de talles, en PDF, plóter, DXF y formatos de los programas de moldería." },
  { idioma: "En portugués", dominio: "tizamol.com", url: "https://tizamol.com/", detalle: "Moldes digitales en portugués para los talleres y confecciones que venden en el Brás, el Moda Center y el Agreste." },
  { idioma: "En inglés", dominio: "modeltex.fashion", url: "https://modeltex.fashion/", detalle: "Moldes industriales en inglés, para talleres de India, Turquía y todo donde el comercio se hace en inglés." },
];

export default function InformeFeriasPage() {
  return (
    <div className="w-full">
      <Migas
        items={[
          { nombre: "Informes", ruta: "/informes" },
          { nombre: "Ferias de ropa más grandes del mundo 2026", ruta: FERIAS_URL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          faqPageJsonLd(FERIAS_FAQS.map((f) => ({ question: f.pregunta, answerText: f.respuesta })))
        )}
      />

      <nav
        aria-label="Partes del informe"
        className="z-30 border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:sticky md:top-16"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm">
          <Link href="/informes" className="shrink-0 font-semibold text-muted-foreground hover:text-foreground">
            Informes
          </Link>
          <span className="text-border" aria-hidden>
            |
          </span>
          {[
            ["#ranking", "Top 10"],
            ["#tabla", "Tabla"],
            ["#cercanas", "Del 11 al 20"],
            ["#la-salada", "La Salada"],
            ["#en-comun", "Qué tienen en común"],
            ["#moldes", "Talleres y moldes"],
            ["#preguntas", "Preguntas"],
          ].map(([href, texto]) => (
            <a key={href} href={href} className="shrink-0 whitespace-nowrap text-muted-foreground hover:text-primary">
              {texto}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto w-full max-w-6xl px-4">
        {/* Portada */}
        <section className="pt-10 sm:pt-14">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
            <span className="rounded-full border border-primary/40 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              ✦ Ranking mundial · Edición 2026
            </span>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{FERIAS_TITULO}</h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              ¿Cuál es la <strong className="text-foreground">feria de ropa más grande del mundo</strong>? Ordenamos las
              ferias y <strong className="text-foreground">mercados mayoristas de ropa</strong> por el dinero que mueven
              cada año, en dólares, contando lo que se vende en blanco y en negro: de los gigantes de China a La Salada,
              Gamarra y el Brás.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {FERIAS.slice(0, 3).map((f) => (
                <div
                  key={f.nombre}
                  className={
                    f.puesto === 1
                      ? "rounded-2xl border border-primary/50 bg-accent/60 p-4"
                      : "rounded-2xl border border-border bg-background p-4"
                  }
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Puesto {f.puesto} {f.puesto === 1 && "🏆"}
                  </p>
                  <p className="mt-1 text-xl font-black">{f.nombre}</p>
                  <p className="text-sm font-bold text-primary">
                    {f.bandera} {f.pais} · {f.cifra}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 border-t border-border pt-6 lg:grid-cols-4">
              {CIFRAS_PORTADA.map((c) => (
                <div key={c.etiqueta} className="rounded-2xl bg-accent/50 p-3 text-center">
                  <p className="text-xl font-black text-primary">{c.valor}</p>
                  <p className="text-[11px] font-semibold leading-tight">{c.etiqueta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RespuestaCorta
          pregunta="¿Cuál es la feria de ropa más grande del mundo?"
          respuesta="Por el dinero que mueve, Changshu Clothing City, en China: unos US$ 21.170 millones por año solo en venta presencial (dato oficial de 2024). La siguen Hanzheng Street (Wuhan) y Puyuan (Tongxiang), también en China. Fuera de China, las más grandes son Gandhi Nagar (India), Dongdaemun (Corea del Sur) y Merter (Turquía)."
          fecha={FERIAS_FECHA}
        />

        {/* Ranking */}
        <section id="ranking" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Top 10 mundial"
            titulo="Las ferias de ropa que más dinero mueven"
            texto="Dinero por año en dólares. Cada feria trae de dónde sale la cifra y qué tan firme es: no es lo mismo un dato oficial que lo que dice una asociación de comerciantes."
          />
          <ol className="mt-6 space-y-3">
            {FERIAS.map((f) => (
              <li
                key={f.nombre}
                className={
                  f.puesto === 1
                    ? "rounded-2xl border-2 border-primary bg-accent/40 p-4 sm:p-5"
                    : "rounded-2xl border border-border bg-card p-4 sm:p-5"
                }
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                    {f.puesto}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-black">
                      {f.nombre} {f.local && <span className="text-sm font-semibold text-muted-foreground">{f.local}</span>}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {f.bandera} {f.ciudad}, {f.pais}
                    </p>
                  </div>
                  <div className="w-full sm:w-64">
                    <div className="flex justify-between gap-2 text-xs font-semibold">
                      <span className="tabular-nums">{f.cifra}</span>
                      <span className="text-muted-foreground">{f.anio}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${Math.max(4, (f.millones / MAXIMO) * 100)}%`,
                          background: f.puesto === 1 ? "var(--primary)" : "oklch(0.55 0.08 185)",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-semibold">
                  <span className={`rounded-full px-2 py-0.5 ${COLOR_CONFIABILIDAD[f.confiabilidad]}`}>
                    Confiabilidad: {f.confiabilidad}
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5">{f.tipoDato}</span>
                </div>

                <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {f.datos.map((d) => (
                    <div key={d.etiqueta} className="rounded-xl bg-background p-2">
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{d.etiqueta}</dt>
                      <dd className="text-sm font-bold">{d.valor}</dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-3 text-sm">
                  <strong>Qué se vende:</strong> {f.ropa}
                </p>
                <p className="mt-1 text-sm">
                  <strong>Quién compra:</strong> {f.clientes}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  <strong className="text-foreground">Dato:</strong> {f.dato}
                </p>

                <details className="mt-3 rounded-xl border border-border bg-background p-3">
                  <summary className="cursor-pointer text-sm font-semibold text-primary">¿Cómo se calculó la cifra?</summary>
                  <p className="mt-2 text-sm text-muted-foreground">{f.comoSeCalculo}</p>
                </details>
                <Fuentes fuentes={f.fuentes} className="mt-3" />
              </li>
            ))}
          </ol>
        </section>

        {/* Tabla resumen */}
        <section id="tabla" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Resumen" titulo="El top 10 en una tabla" />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[680px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">#</th>
                  <th className="px-3 py-2 text-left">Feria o mercado</th>
                  <th className="px-3 py-2 text-left">País</th>
                  <th className="px-3 py-2 text-left">Dinero por año</th>
                  <th className="px-3 py-2 text-left">Año</th>
                  <th className="px-3 py-2 text-left">Confiabilidad</th>
                </tr>
              </thead>
              <tbody>
                {FERIAS.map((f) => (
                  <tr key={f.nombre} className={`border-t border-border ${f.puesto === 1 ? "bg-accent/40 font-bold" : ""}`}>
                    <td className="px-3 py-2 tabular-nums">{f.puesto}</td>
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      {f.nombre}
                    </th>
                    <td className="px-3 py-2">
                      {f.bandera} {f.pais}
                    </td>
                    <td className="px-3 py-2 tabular-nums">{f.cifra}</td>
                    <td className="px-3 py-2">{f.anio}</td>
                    <td className="px-3 py-2">{f.confiabilidad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
              Siete de las diez están en China. Eso no prueba que China tenga exactamente siete de las diez más grandes:
              es lo que sale de las cifras publicadas, y China publica más estadísticas que el resto.
            </p>
          </div>
        </section>

        {/* 11 al 20 */}
        <section id="cercanas" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Del 11 al 20"
            titulo="Las que quedaron cerca, con el Brás, Gamarra y La Salada"
            texto="Acá aparecen los mercados de ropa más grandes de América Latina. Las cifras son más viejas o menos firmes, así que el orden es orientativo. América tiene su propio ranking, enlazado al final."
          />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {FERIAS_CERCANAS.map((f) => (
              <article key={f.nombre} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black">
                    {f.puesto}. {f.nombre}
                  </h3>
                  <span className="shrink-0 text-lg" aria-label={f.pais}>
                    {f.bandera}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-primary tabular-nums">{f.cifra} por año</p>
                <p className="mt-2 text-sm text-muted-foreground">{f.nota}</p>
                <Fuentes fuentes={f.fuentes} className="mt-2" />
              </article>
            ))}
          </div>
        </section>

        {/* La Salada */}
        <section id="la-salada" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Análisis aparte"
            titulo="¿Cuánta plata mueve La Salada?"
            texto="La feria más famosa de Argentina es también la más difícil de medir. Estas son las tres cifras que circulan y cuánto vale cada una."
          />
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {LA_SALADA.cifras.map((c) => (
              <article key={c.fuente} className="flex flex-col rounded-2xl border border-border bg-card p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {c.fuente} · {c.anio}
                </p>
                <p className="mt-2 text-xl font-black text-primary">{c.cifra}</p>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{c.nota}</p>
                <a href={c.url} target="_blank" rel="nofollow noopener" className="mt-3 text-xs font-semibold text-primary underline">
                  Ver la fuente ↗
                </a>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
            <dl className="grid grid-cols-2 gap-2 rounded-3xl border border-border bg-card p-5">
              {LA_SALADA.datos.map((d) => (
                <div key={d.etiqueta}>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{d.etiqueta}</dt>
                  <dd className="text-sm font-bold">{d.valor}</dd>
                </div>
              ))}
            </dl>
            <div className="rounded-3xl border border-primary/40 bg-accent/40 p-5">
              <p className="font-black">Qué cambió en junio de 2025</p>
              <p className="mt-2 text-sm leading-relaxed">{LA_SALADA.hoy}</p>
              <Fuentes fuentes={LA_SALADA.fuentesHoy} className="mt-3" />
            </div>
          </div>
        </section>

        {/* Sin cifra */}
        <section className="pt-16">
          <Encabezado
            volanta="Sin cifra comparable"
            titulo="Grandes mercados que no se pudieron medir"
            texto="No entran al ranking porque no tienen un número comparable, no porque sean chicos. Algunos podrían estar en el top 10."
          />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">Mercado</th>
                  <th className="px-3 py-2 text-left">País</th>
                  <th className="px-3 py-2 text-left">Por qué no tiene cifra</th>
                </tr>
              </thead>
              <tbody>
                {SIN_CIFRA.map((s) => (
                  <tr key={s.nombre} className="border-t border-border">
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      {s.nombre}
                    </th>
                    <td className="px-3 py-2">{s.pais}</td>
                    <td className="px-3 py-2 text-muted-foreground">{s.motivo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Qué tienen en común */}
        <section id="en-comun" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="El modelo"
            titulo="¿Qué tienen en común las ferias de ropa más grandes?"
            texto="De Changshu a La Salada, las que más venden funcionan parecido."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EN_COMUN.map((e, i) => (
              <div key={e.titulo} className="rounded-2xl border border-border bg-card p-4">
                <span className="text-sm font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-bold">{e.titulo}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Talleres y moldes */}
        <section id="moldes" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Para talleres y marcas"
            titulo="Detrás de cada feria hay miles de talleres que necesitan moldes"
            texto="Lo que se vende en una feria lo cosió antes un taller. Y un taller que saca modelos nuevos cada semana necesita moldes nuevos cada semana. Esto es lo que más se cose para cada gran feria:"
          />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[620px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">Feria</th>
                  <th className="px-3 py-2 text-left">Idioma</th>
                  <th className="px-3 py-2 text-left">Prendas con más demanda</th>
                </tr>
              </thead>
              <tbody>
                {DEMANDA_MOLDES.map((d) => (
                  <tr key={d.region} className="border-t border-border">
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      {d.region}
                    </th>
                    <td className="px-3 py-2">{d.idioma}</td>
                    <td className="px-3 py-2 text-muted-foreground">{d.prendas}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border-2 border-primary bg-card">
            <div className="bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              Moldes industriales listos para producir, en tu idioma
            </div>
            <div className="p-5 sm:p-7">
              <p className="max-w-3xl text-muted-foreground">
                Si tenés un taller que abastece a una feria, no hace falta dibujar cada molde desde cero: podés comprarlo
                digital, con la curva de talles completa, imprimirlo o mandarlo al plóter y empezar a cortar el mismo día.
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {SITIOS_MOLDES.map((s) => (
                  <a
                    key={s.dominio}
                    href={enlaceFerias(s.url, "moldes")}
                    target="_blank"
                    rel="noopener"
                    className="rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary"
                  >
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">{s.idioma}</p>
                    <p className="mt-1 text-lg font-black">{s.dominio} ↗</p>
                    <p className="mt-1 text-sm text-muted-foreground">{s.detalle}</p>
                  </a>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={enlaceFerias("https://modeltex.com.ar/", "boton")} target="_blank" rel="noopener" className={BOTON}>
                  Ver moldes en modeltex.com.ar
                </a>
                <Link
                  href={MOLDERIA_URL}
                  className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary"
                >
                  Ranking de sitios de moldería →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Preguntas */}
        <section id="preguntas" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Preguntas frecuentes" titulo="Respuestas rápidas sobre las ferias de ropa" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {FERIAS_FAQS.map((f) => (
              <details key={f.pregunta} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-bold">{f.pregunta}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section className="pt-16">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-primary/50 bg-accent/40 p-6">
              <p className="font-bold">¿Y en América?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Las 10 ferias de ropa más grandes de América, con un ranking aparte solo de ropa.
              </p>
              <Link href={AMERICA_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
                Ver el ranking de América →
              </Link>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="font-bold">¿Dónde comprar moldes de ropa industriales?</p>
              <p className="mt-1 text-sm text-muted-foreground">Top 10 mundial de sitios de moldería textil 2026.</p>
              <Link href={MOLDERIA_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
                Ver el ranking de moldería →
              </Link>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="font-bold">¿Querés hacer tus moldes en la computadora?</p>
              <p className="mt-1 text-sm text-muted-foreground">Los 22 mejores programas de patronaje y moldería digital de 2026.</p>
              <Link href={INFORME_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
                Ver el informe de programas →
              </Link>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            <strong>Nota metodológica:</strong> {NOTA_FERIAS}
          </p>
        </section>
      </div>
    </div>
  );
}
