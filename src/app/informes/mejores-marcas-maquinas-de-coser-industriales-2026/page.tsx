import Link from "next/link";
import { Migas } from "@/components/migas";
import { RespuestaCorta } from "@/components/respuesta-corta";
import { faqPageJsonLd, jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  CONFIGURACIONES,
  CRITERIOS_MAQUINAS,
  FRASES_MAQUINAS,
  FUENTES_MAQUINAS,
  MAQUINAS_FAQS,
  MAQUINAS_FECHA,
  MAQUINAS_RESUMEN,
  MAQUINAS_TITULO,
  MAQUINAS_URL,
  MARCAS,
  MOTORES,
  NOTA_MAQUINAS,
  OTRAS_MARCAS,
  POR_MAQUINA,
  POR_PAIS,
  POR_TALLER,
  REVISAR_USADA,
  USADA_O_NUEVA,
  enlaceMaquinas,
} from "@/lib/content/informe-maquinas-2026";
import { MOLDERIA_URL } from "@/lib/content/informe-molderia-2026";
import { INFORME_URL } from "@/lib/content/informe-cad-2026";

export const metadata = {
  title: "Mejores máquinas de coser industriales 2026: top 10 marcas",
  description:
    "¿Cuál es la mejor marca de máquinas de coser industriales? Top 10 de 2026 con puntaje: Juki, Jack, Brother, Siruba, Pegasus y Yamato. Modelos, precios y la mejor para cada máquina.",
  keywords: FRASES_MAQUINAS,
  alternates: { canonical: MAQUINAS_URL },
  openGraph: {
    title: MAQUINAS_TITULO,
    description: MAQUINAS_RESUMEN,
    url: `${SITE_URL}${MAQUINAS_URL}`,
    type: "article",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: MAQUINAS_TITULO,
        description: MAQUINAS_RESUMEN,
        url: `${SITE_URL}${MAQUINAS_URL}`,
        mainEntityOfPage: `${SITE_URL}${MAQUINAS_URL}`,
        datePublished: MAQUINAS_FECHA,
        dateModified: MAQUINAS_FECHA,
        inLanguage: "es",
        keywords: FRASES_MAQUINAS.join(", "),
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organizacion` },
      },
      {
        "@type": "ItemList",
        name: MAQUINAS_TITULO,
        numberOfItems: MARCAS.length,
        itemListElement: MARCAS.map((m) => ({
          "@type": "ListItem",
          position: m.puesto,
          item: {
            "@type": "Brand",
            name: m.nombre,
            description: `${m.etiqueta}. ${m.puntos}/100. Origen: ${m.pais}. Ideal para: ${m.idealPara}`,
            ...(m.sitio ? { url: m.sitio.url } : {}),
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

function Tabla({ cabeza, filas, min = 560 }: { cabeza: string[]; filas: (string | number)[][]; min?: number }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
      <table className="w-full text-sm" style={{ minWidth: min }}>
        <thead className="bg-muted/60 text-xs text-muted-foreground">
          <tr>
            {cabeza.map((c) => (
              <th key={c} className="px-3 py-2 text-left">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={String(f[0])} className="border-t border-border">
              {f.map((v, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="px-3 py-2 text-left font-semibold">
                    {v}
                  </th>
                ) : (
                  <td key={i} className="px-3 py-2 text-muted-foreground">
                    {v}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function InformeMaquinasPage() {
  return (
    <div className="w-full">
      <Migas
        items={[
          { nombre: "Informes", ruta: "/informes" },
          { nombre: "Mejores marcas de máquinas industriales 2026", ruta: MAQUINAS_URL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          faqPageJsonLd(MAQUINAS_FAQS.map((f) => ({ question: f.pregunta, answerText: f.respuesta })))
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
            ["#por-maquina", "Por máquina"],
            ["#por-taller", "Según tu taller"],
            ["#paises", "Por país"],
            ["#motor", "Motor y usadas"],
            ["#preguntas", "Preguntas"],
          ].map(([href, texto]) => (
            <a key={href} href={href} className="shrink-0 whitespace-nowrap text-muted-foreground hover:text-primary">
              {texto}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto w-full max-w-6xl px-4">
        <section className="pt-10 sm:pt-14">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
            <span className="rounded-full border border-primary/40 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              ✦ Ranking mundial · Edición 2026
            </span>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{MAQUINAS_TITULO}</h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              ¿Cuáles son las <strong className="text-foreground">mejores marcas de máquinas de coser industriales</strong>?
              Comparamos las 10 que más se ven en talleres y fábricas de ropa con 6 criterios y 100 puntos, con sus modelos
              de recta, overlock y collareta, precios de referencia y qué tan fácil es conseguir repuestos y técnicos en
              español.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {MARCAS.slice(0, 3).map((m) => (
                <div
                  key={m.nombre}
                  className={
                    m.puesto === 1
                      ? "rounded-2xl border border-primary/50 bg-accent/60 p-4"
                      : "rounded-2xl border border-border bg-background p-4"
                  }
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Puesto {m.puesto} {m.puesto === 1 && "🏆"}
                  </p>
                  <p className="mt-1 text-xl font-black">{m.nombre}</p>
                  <p className="text-sm font-bold text-primary">
                    {m.bandera} {m.pais} · {m.puntos}/100
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{m.etiqueta}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-2 gap-2 border-t border-border pt-6 lg:grid-cols-4">
              {[
                ["22,5 %", "de los ingresos mundiales son de Jack (2025)"],
                ["12,3 %", "son de Juki"],
                ["50,3 %", "suman las 5 marcas más grandes"],
                ["61", "fuentes revisadas"],
              ].map(([v, e]) => (
                <div key={e} className="rounded-2xl bg-accent/50 p-3 text-center">
                  <p className="text-xl font-black text-primary">{v}</p>
                  <p className="text-[11px] font-semibold leading-tight">{e}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <RespuestaCorta
          pregunta="¿Cuál es la mejor marca de máquinas de coser industriales?"
          respuesta="Juki (Japón), con 94 de 100: la más completa en calidad, variedad de máquinas, repuestos y técnicos. Muy cerca está Jack (China, 93), la que más factura en el mundo y la mejor en tecnología por precio. Para overlock la referencia es Pegasus; para collareta, Yamato; y la más equilibrada para tejido de punto es Siruba (Taiwán)."
          fecha={MAQUINAS_FECHA}
        />

        <section id="ranking" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Top 10 mundial"
            titulo="Las 10 mejores marcas de máquinas industriales"
            texto={`Puntaje sobre 100: ${CRITERIOS_MAQUINAS.map((c) => `${c.nombre.toLowerCase()} (${c.max})`).join(", ")}. El ranking mira la confección de ropa: para cuero o tapicería, el orden sería otro.`}
          />
          <ol className="mt-6 space-y-3">
            {MARCAS.map((m) => (
              <li
                key={m.nombre}
                className={
                  m.puesto === 1
                    ? "rounded-2xl border-2 border-primary bg-accent/40 p-4 sm:p-5"
                    : "rounded-2xl border border-border bg-card p-4 sm:p-5"
                }
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                    {m.puesto}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-black">{m.nombre}</h3>
                    <p className="text-xs text-muted-foreground">
                      {m.bandera} {m.pais} · desde {m.fundacion} · fabrica en {m.fabrica}
                    </p>
                  </div>
                  <div className="w-full sm:w-56">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{m.etiqueta}</span>
                      <span className="tabular-nums">{m.puntos}/100</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${m.puntos}%` }} />
                    </div>
                  </div>
                </div>

                <dl className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {CRITERIOS_MAQUINAS.map((c, i) => (
                    <div key={c.id} className="rounded-xl bg-background p-2 text-center">
                      <dt className="text-[10px] font-semibold uppercase leading-tight tracking-wider text-muted-foreground">
                        {c.nombre.split(" ")[0]}
                      </dt>
                      <dd className="text-sm font-bold tabular-nums">
                        {m.desglose[i]}/{c.max}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[480px] text-sm">
                    <tbody>
                      {m.modelos.map((x) => (
                        <tr key={x.maquina} className="border-t border-border first:border-t-0">
                          <th scope="row" className="w-40 py-1.5 pr-3 text-left font-semibold">
                            {x.maquina}
                          </th>
                          <td className="py-1.5 text-muted-foreground">{x.modelos}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-3 text-sm">
                  <strong>Precios de referencia:</strong> {m.precios.join(" · ")}.
                </p>
                <p className="mt-1 text-sm">
                  <strong>A favor:</strong> {m.ventajas}
                </p>
                <p className="mt-1 text-sm">
                  <strong>En contra:</strong> {m.desventajas}
                </p>
                <p className="mt-1 text-sm">
                  <strong>Ideal para:</strong> {m.idealPara}
                </p>
                {m.dato && <p className="mt-1 text-sm text-muted-foreground">{m.dato}</p>}
                {m.sitio && (
                  <p className="mt-2 text-xs">
                    Sitio oficial:{" "}
                    <a href={m.sitio.url} target="_blank" rel="nofollow noopener" className="font-semibold text-primary underline">
                      {m.sitio.nombre} ↗
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-muted-foreground">
            Los precios son de distribuidores de Estados Unidos en diciembre de 2026, sin envío, impuestos ni importación:
            sirven para comparar marcas, no como precio en tu país.
          </p>
        </section>

        <section id="por-maquina" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Por tipo de máquina"
            titulo="La mejor marca para cada máquina"
            texto="La mejor marca no es la misma para una recta que para una overlock. Al lado, la opción con mejor precio."
          />
          <Tabla
            cabeza={["Máquina", "La mejor", "Modelo de referencia", "La más conveniente", "Para qué"]}
            filas={POR_MAQUINA.map((p) => [p.maquina, p.mejor, p.modelo, p.economica, p.para])}
            min={720}
          />
        </section>

        <section id="por-taller" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Según lo que cosés" titulo="Qué máquinas comprar según tu taller" />
          <Tabla
            cabeza={["Taller", "Máquinas que necesita", "Marcas recomendadas"]}
            filas={POR_TALLER.map((p) => [p.taller, p.maquinas, p.marcas])}
            min={600}
          />
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {CONFIGURACIONES.map((c) => (
              <div key={c.nombre} className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Taller {c.nombre.toLowerCase()}</p>
                <p className="mt-1 text-sm text-muted-foreground">{c.para}</p>
                <dl className="mt-3 space-y-1 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Recta</dt>
                    <dd className="font-bold">{c.recta}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Overlock</dt>
                    <dd className="font-bold">{c.overlock}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted-foreground">Collareta</dt>
                    <dd className="font-bold">{c.collareta}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>

        <section id="paises" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="En América Latina y España"
            titulo="Qué marcas se ven en los talleres de cada país"
            texto="Según importadores, distribuidores y servicios técnicos. No hay un censo oficial de cuántas máquinas hay de cada marca: es presencia comercial, no cuota de mercado."
          />
          <Tabla cabeza={["País", "Marcas con más presencia"]} filas={POR_PAIS.map((p) => [p.pais, p.marcas])} min={420} />
          <p className="mt-3 text-sm text-muted-foreground">
            En Argentina, Juki tiene como distribuidores a Realtex, Casa Ruere y Botana y Cía.; Casa Kira importa Jack,
            Typical, Brother, Pegasus, Juki y Siruba; y Habbaby Hnos. tiene repuestos de Siruba, Juki, Brother, Pegasus,
            Yamato, Kansai, Singer, SunStar y Union Special.
          </p>
        </section>

        <section id="motor" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Antes de comprar"
            titulo="Motor directo o de embrague, y usada o nueva"
            texto="Para una máquina nueva conviene motor directo. Si ya tenés una mecánica en buen estado, ponerle un servomotor externo es una mejora barata."
          />
          <Tabla
            cabeza={["", "Motor directo", "Servomotor externo", "Embrague"]}
            filas={MOTORES.map((m) => [m.caracteristica, m.directo, m.servo, m.embrague])}
            min={560}
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Tabla cabeza={["Tu situación", "Qué conviene"]} filas={USADA_O_NUEVA.map((u) => [u.situacion, u.conviene])} min={380} />
            <div className="mt-6 rounded-2xl border border-border bg-card p-5">
              <p className="font-black">Qué revisar en una máquina industrial usada</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
                {REVISAR_USADA.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pt-16">
          <Encabezado
            volanta="Fuera del top 10"
            titulo="Otras marcas que vale la pena mirar"
            texto="Quedaron afuera por tener menos datos comparables o menos servicio en la región, no necesariamente por ser peores."
          />
          <Tabla cabeza={["Marca", "Origen", "En qué es fuerte"]} filas={OTRAS_MARCAS.map((o) => [o.marca, o.origen, o.fuerte])} min={480} />
        </section>

        <section id="preguntas" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Preguntas frecuentes" titulo="Respuestas rápidas sobre máquinas industriales" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {MAQUINAS_FAQS.map((f) => (
              <details key={f.pregunta} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-bold">{f.pregunta}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pt-16">
          <div className="overflow-hidden rounded-3xl border-2 border-primary bg-card">
            <div className="bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              Ya tenés las máquinas: ahora, los moldes
            </div>
            <div className="p-5 sm:p-7">
              <p className="max-w-3xl text-muted-foreground">
                Moldes industriales con curva de talles completa, listos para imprimir o mandar al plóter: remeras, buzos,
                joggings, camperas, ropa de niños y más.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={enlaceMaquinas("https://modeltex.com.ar/", "boton")}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Ver moldes en modeltex.com.ar
                </a>
                <Link
                  href={MOLDERIA_URL}
                  className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary"
                >
                  Ranking de sitios de moldería →
                </Link>
                <Link
                  href={INFORME_URL}
                  className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary"
                >
                  Programas de moldería →
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            <strong>Fuentes: </strong>
            {FUENTES_MAQUINAS.map((f, i) => (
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
          <p className="mt-3 text-xs text-muted-foreground">
            <strong>Nota metodológica:</strong> {NOTA_MAQUINAS}{" "}
            <Link href="/informes/como-hacemos-los-informes" className="underline">
              Cómo hacemos los informes
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
