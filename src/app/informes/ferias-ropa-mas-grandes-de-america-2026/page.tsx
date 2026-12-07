import Link from "next/link";
import { Migas } from "@/components/migas";
import { RespuestaCorta } from "@/components/respuesta-corta";
import { faqPageJsonLd, jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  AMERICA_FAQS,
  AMERICA_FECHA,
  AMERICA_RESUMEN,
  AMERICA_TITULO,
  AMERICA_URL,
  CERCANAS_AMERICA,
  CIFRAS_PORTADA_AMERICA,
  COMPARACION,
  DEMANDA_AMERICA,
  FERIAS_AMERICA,
  FRASES_AMERICA,
  NOTA_AMERICA,
  PALABRAS_POR_ZONA,
  PALABRAS_PORTUGUES,
  SALADA_AMERICA,
  SIN_CIFRA_AMERICA,
  SOLO_ROPA,
  enlaceAmerica,
  type Rubro,
} from "@/lib/content/informe-ferias-america-2026";
import { FERIAS_URL, type Confiabilidad, type Fuente } from "@/lib/content/informe-ferias-2026";
import { MOLDERIA_URL } from "@/lib/content/informe-molderia-2026";

export const metadata = {
  title: "Ferias de ropa más grandes de América 2026: top 10 por dinero",
  description:
    "¿Cuál es el mercado de ropa más grande de Latinoamérica? Top 10 de América por dinero que mueve cada año, en blanco y en negro: Colón, Los Ángeles, La Salada, el Brás, la 44 y Gamarra.",
  keywords: FRASES_AMERICA,
  alternates: { canonical: AMERICA_URL },
  openGraph: {
    title: AMERICA_TITULO,
    description: AMERICA_RESUMEN,
    url: `${SITE_URL}${AMERICA_URL}`,
    type: "article",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: AMERICA_TITULO,
        description: AMERICA_RESUMEN,
        url: `${SITE_URL}${AMERICA_URL}`,
        mainEntityOfPage: `${SITE_URL}${AMERICA_URL}`,
        datePublished: AMERICA_FECHA,
        dateModified: AMERICA_FECHA,
        inLanguage: "es",
        keywords: FRASES_AMERICA.join(", "),
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "ItemList",
        name: "Las 10 ferias y mercados de ropa más grandes de América 2026",
        numberOfItems: FERIAS_AMERICA.length,
        itemListElement: FERIAS_AMERICA.map((f) => ({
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

const COLOR_RUBRO: Record<Rubro, string> = {
  "Sobre todo ropa": "bg-accent text-accent-foreground",
  "Todo rubro": "border border-amber-500/60 bg-amber-500/10 text-foreground",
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

const MAXIMO = FERIAS_AMERICA[0].millones;
const MAXIMO_ROPA = SOLO_ROPA[0].millones;

const SITIOS_MOLDES = [
  { idioma: "En español", dominio: "modeltex.com.ar", url: "https://modeltex.com.ar/", detalle: "Más de 2.000 moldes industriales con curva de talles, para los talleres de Flores, La Salada, Gamarra, San Victorino y todo el mundo hispano." },
  { idioma: "En portugués", dominio: "tizamol.com", url: "https://tizamol.com/", detalle: "Moldes digitales en portugués para las confecciones del Brás, la Região da 44, el Moda Center y Toritama." },
  { idioma: "En inglés", dominio: "modeltex.fashion", url: "https://modeltex.fashion/", detalle: "Moldes industriales en inglés, para talleres y marcas de Los Ángeles, Dallas y todo donde se trabaja en inglés." },
];

export default function InformeFeriasAmericaPage() {
  return (
    <div className="w-full">
      <Migas
        items={[
          { nombre: "Informes", ruta: "/informes" },
          { nombre: "Ferias de ropa más grandes de América 2026", ruta: AMERICA_URL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          faqPageJsonLd(AMERICA_FAQS.map((f) => ({ question: f.pregunta, answerText: f.respuesta })))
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
            ["#solo-ropa", "Solo ropa"],
            ["#cercanas", "Del 11 al 20"],
            ["#la-salada", "La Salada"],
            ["#comparacion", "Cara a cara"],
            ["#palabras", "Palabras por zona"],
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
              ✦ Ranking de América · Edición 2026
            </span>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{AMERICA_TITULO}</h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              ¿Cuál es el <strong className="text-foreground">mercado de ropa más grande de Latinoamérica</strong>? Ordenamos
              las ferias y mercados mayoristas de América del Norte, Central, del Sur y el Caribe por el dinero que mueven
              cada año, en dólares, contando lo que se vende en blanco y en negro. Y como varios de los más grandes venden de
              todo, armamos también un <strong className="text-foreground">ranking aparte solo de ropa</strong>.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {FERIAS_AMERICA.slice(0, 3).map((f) => (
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
                  <p className="mt-1 text-[11px] text-muted-foreground">{f.rubro}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 border-t border-border pt-6 lg:grid-cols-4">
              {CIFRAS_PORTADA_AMERICA.map((c) => (
                <div key={c.etiqueta} className="rounded-2xl bg-accent/50 p-3 text-center">
                  <p className="text-xl font-black text-primary">{c.valor}</p>
                  <p className="text-[11px] font-semibold leading-tight">{c.etiqueta}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RespuestaCorta
          pregunta="¿Cuál es el mercado de ropa más grande de América y de Latinoamérica?"
          respuesta="Por dinero total, la Zona Libre de Colón (Panamá): US$ 10.941 millones reexportados en 2025, aunque vende de todo, no solo ropa. Contando solo ropa cosida en la zona, encabezan el polo de confección de Pernambuco (US$ 2.893 millones en 2024) y la Região da 44 de Goiânia (US$ 2.503 a 2.682 millones), los dos en Brasil. En los países de habla hispana, el más grande con dato oficial es Gamarra, en Lima: US$ 1.457 millones en 2025."
          fecha={AMERICA_FECHA}
        />

        {/* Ranking */}
        <section id="ranking" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Top 10 de América"
            titulo="Los mercados de ropa que más dinero mueven en América"
            texto="Dinero por año en dólares. Cada uno trae de dónde sale la cifra, qué tan firme es y si vende solo ropa o de todo: no es lo mismo una zona franca que un barrio de talleres."
          />
          <ol className="mt-6 space-y-3">
            {FERIAS_AMERICA.map((f) => (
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
                    <h3 className="text-lg font-black">{f.nombre}</h3>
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
                  <span className={`rounded-full px-2 py-0.5 ${COLOR_RUBRO[f.rubro]}`}>{f.rubro}</span>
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
          <Encabezado volanta="Resumen" titulo="El top 10 de América en una tabla" />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">#</th>
                  <th className="px-3 py-2 text-left">Feria o mercado</th>
                  <th className="px-3 py-2 text-left">País</th>
                  <th className="px-3 py-2 text-left">Dinero por año</th>
                  <th className="px-3 py-2 text-left">Año</th>
                  <th className="px-3 py-2 text-left">Qué vende</th>
                  <th className="px-3 py-2 text-left">Confiabilidad</th>
                </tr>
              </thead>
              <tbody>
                {FERIAS_AMERICA.map((f) => (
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
                    <td className="px-3 py-2">{f.rubro}</td>
                    <td className="px-3 py-2">{f.confiabilidad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
              Cinco de los diez (Colón, Dallas, Mesa Redonda, Ciudad del Este y la Rua 25 de Março) venden de todo, no
              solo ropa. Y la cifra de Los Ángeles es de 2009. Por eso abajo va el ranking contando solo ropa.
            </p>
          </div>
        </section>

        {/* Solo ropa */}
        <section id="solo-ropa" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Ranking solo de ropa"
            titulo="Si se cuenta solo ropa cosida en la zona, el orden cambia"
            texto="Sacando las zonas francas y los mercados de todo rubro, y quedándonos con los lugares donde la ropa se cose cerca de donde se vende, Brasil manda y Gamarra es la primera de habla hispana."
          />
          <ol className="mt-6 space-y-3">
            {SOLO_ROPA.map((s) => (
              <li key={s.nombre} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-black text-accent-foreground">
                    {s.puesto}
                  </span>
                  <p className="min-w-0 flex-1 font-black">
                    {s.bandera} {s.nombre}
                  </p>
                  <div className="w-full sm:w-64">
                    <p className="text-xs font-semibold tabular-nums">{s.cifra}</p>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${Math.max(4, (s.millones / MAXIMO_ROPA) * 100)}%`, background: "var(--primary)" }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{s.nota}</p>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-muted-foreground">
            <strong className="text-foreground">¿Y La Salada?</strong> Queda afuera de este ranking porque no tiene una
            medición: su cifra va de US$ 1.506 a 3.011 millones según cuántos puestos estén vendiendo. Lo explicamos{" "}
            <a href="#la-salada" className="font-semibold text-primary underline">
              más abajo
            </a>
            .
          </p>
        </section>

        {/* 11 al 20 */}
        <section id="cercanas" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Del 11 al 20"
            titulo="Los que quedaron cerca: Guatemala, Pernambuco, Bogotá, El Alto y Flores"
            texto="Las cifras son más viejas, o de todo el municipio y no solo de la feria, así que el orden es orientativo. Alguno podría estar más arriba."
          />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {CERCANAS_AMERICA.map((f) => (
              <article key={f.nombre} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-black">
                    {f.puesto}. {f.nombre}
                  </h3>
                  <span className="shrink-0 text-lg" aria-label={f.pais}>
                    {f.bandera}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-primary tabular-nums">
                  {f.cifra}
                  {f.cifra.startsWith("sin") ? "" : " por año"}
                </p>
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
            titulo="La Salada: ¿cuánto vende de verdad?"
            texto="Es la feria más famosa de América Latina y la más difícil de medir. Con los datos de 2025, esto es lo que se puede decir."
          />
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {SALADA_AMERICA.escenarios.map((e) => (
              <article key={e.titulo} className="rounded-2xl border border-border bg-card p-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{e.titulo}</p>
                <p className="mt-2 text-2xl font-black text-primary">{e.cifra}</p>
                <p className="mt-2 text-sm text-muted-foreground">{e.nota}</p>
              </article>
            ))}
          </div>
          <div className="mt-4 rounded-3xl border border-primary/40 bg-accent/40 p-5">
            <p className="font-black">Lo que hay que saber antes de creer cualquier cifra</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
              {SALADA_AMERICA.advertencias.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
            <Fuentes fuentes={SALADA_AMERICA.fuentes} className="mt-3" />
          </div>
        </section>

        {/* Comparación */}
        <section id="comparacion" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Cara a cara"
            titulo="La Salada, el Brás, Gamarra y el Moda Center, lado a lado"
            texto="Las cuatro grandes ferias populares de ropa de América del Sur. ¿Cuál es más grande? Depende de qué se mida."
          />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left"> </th>
                  {COMPARACION.columnas.map((c) => (
                    <th key={c} className="px-3 py-2 text-left">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARACION.filas.map((f) => (
                  <tr key={f.etiqueta} className="border-t border-border">
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      {f.etiqueta}
                    </th>
                    {f.valores.map((v, i) => (
                      <td key={i} className="px-3 py-2">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5">
            {COMPARACION.conclusion.map((c) => (
              <div key={c.indicador} className="rounded-2xl border border-border bg-card p-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{c.indicador}</p>
                <p className="mt-1 font-black text-primary">{c.ganador}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sin cifra */}
        <section className="pt-16">
          <Encabezado
            volanta="Sin cifra comparable"
            titulo="Grandes mercados de América que no se pudieron medir"
            texto="No entran al ranking porque no tienen un número comparable, no porque sean chicos."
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
                {SIN_CIFRA_AMERICA.map((s) => (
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

        {/* Palabras por zona */}
        <section id="palabras" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Para vender en cada feria"
            titulo="La misma prenda tiene otro nombre en cada mercado"
            texto="Si tu taller o tu marca le vende a otra zona, hablá como hablan ahí: una remera en Lima es un polo, y en Goiânia una camiseta."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[480px] text-sm">
                <thead className="bg-muted/60 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 text-left">Prenda</th>
                    {PALABRAS_POR_ZONA.columnas.map((c) => (
                      <th key={c} className="px-3 py-2 text-left">
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PALABRAS_POR_ZONA.filas.map((f) => (
                    <tr key={f.concepto} className="border-t border-border">
                      <th scope="row" className="px-3 py-2 text-left font-semibold">
                        {f.concepto}
                      </th>
                      {f.valores.map((v, i) => (
                        <td key={i} className="px-3 py-2">
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="w-full min-w-[360px] text-sm">
                <thead className="bg-muted/60 text-xs text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 text-left">En español</th>
                    <th className="px-3 py-2 text-left">En portugués de Brasil</th>
                  </tr>
                </thead>
                <tbody>
                  {PALABRAS_PORTUGUES.map((p) => (
                    <tr key={p.es} className="border-t border-border">
                      <td className="px-3 py-1.5">{p.es}</td>
                      <td className="px-3 py-1.5 font-semibold">{p.pt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 rounded-2xl border border-primary/40 bg-accent/40 p-4 text-sm">
            <strong>Ojo con los talles en Brasil:</strong> P, M, G, GG y XG no equivalen exactamente a S, M, L, XL y XXL.
            Antes de vender o comprar ropa o moldes entre países, compará las medidas reales en centímetros, no la letra.
          </p>
        </section>

        {/* Talleres y moldes */}
        <section id="moldes" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Para talleres y marcas"
            titulo="Dónde hay más talleres que necesitan moldes"
            texto="El dinero que mueve un mercado no dice cuántos moldes necesita: una zona franca que revende ropa importada casi no compra moldes; un barrio de talleres que saca modelos cada semana, sí. Puntaje de 1 a 10 según cuántos talleres hay y qué cosen (evaluación de la investigación, no una estadística oficial)."
          />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">Zona</th>
                  <th className="px-3 py-2 text-left">Idioma</th>
                  <th className="px-3 py-2 text-left">Puntaje</th>
                  <th className="px-3 py-2 text-left">Moldes con más salida</th>
                </tr>
              </thead>
              <tbody>
                {DEMANDA_AMERICA.map((d) => (
                  <tr key={d.region} className="border-t border-border">
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      {d.region}
                    </th>
                    <td className="px-3 py-2">{d.idioma}</td>
                    <td className="px-3 py-2 font-black tabular-nums text-primary">{d.puntaje}/10</td>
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
                    href={enlaceAmerica(s.url, "moldes")}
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
                <a href={enlaceAmerica("https://modeltex.com.ar/", "boton")} target="_blank" rel="noopener" className={BOTON}>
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
          <Encabezado volanta="Preguntas frecuentes" titulo="Respuestas rápidas sobre las ferias de ropa de América" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {AMERICA_FAQS.map((f) => (
              <details key={f.pregunta} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-bold">{f.pregunta}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section className="pt-16">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="font-bold">¿Y en el resto del mundo?</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Las 10 ferias de ropa más grandes del mundo: China, India, Corea y Turquía.
              </p>
              <Link href={FERIAS_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
                Ver el ranking mundial →
              </Link>
            </div>
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="font-bold">¿Dónde comprar moldes de ropa industriales?</p>
              <p className="mt-1 text-sm text-muted-foreground">Top 10 mundial de sitios de moldería textil 2026.</p>
              <Link href={MOLDERIA_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
                Ver el ranking de moldería →
              </Link>
            </div>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            <strong>Nota metodológica:</strong> {NOTA_AMERICA}
          </p>
        </section>
      </div>
    </div>
  );
}
