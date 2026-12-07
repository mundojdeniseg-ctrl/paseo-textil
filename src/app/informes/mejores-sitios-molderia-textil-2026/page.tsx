import Link from "next/link";
import { Migas } from "@/components/migas";
import { RespuestaCorta } from "@/components/respuesta-corta";
import { faqPageJsonLd, jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  CIFRAS_MODELTEX,
  EXCLUSIVO_MODELTEX,
  FORTALEZAS_MODELTEX,
  MATRIZ_MODELOS,
  MODELOS_DE_TRABAJO,
  PASOS_COMPRA,
  FRASES_MOLDERIA,
  MOLDERIA_FAQS,
  MOLDERIA_FECHA,
  MOLDERIA_RESUMEN,
  MOLDERIA_TITULO,
  MOLDERIA_URL,
  NOTA_MOLDERIA,
  RANKING_MOLDERIA,
  SITIOS_MODELTEX,
  enlaceModeltex,
} from "@/lib/content/informe-molderia-2026";
import { INFORME_URL } from "@/lib/content/informe-cad-2026";
import { FERIAS_URL } from "@/lib/content/informe-ferias-2026";
import { Directorio } from "@/components/informe-cad/directorio";

const dominio = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export const metadata = {
  title: "Mejores sitios de moldería textil 2026: top 10 mundial",
  description:
    "¿Dónde comprar moldes de ropa industriales? Top 10 mundial de sitios de moldería textil: Modeltex, Pattern Room, Tukatech y más, con formatos, talles y rapidez.",
  keywords: FRASES_MOLDERIA,
  alternates: { canonical: MOLDERIA_URL },
  openGraph: {
    title: MOLDERIA_TITULO,
    description: MOLDERIA_RESUMEN,
    url: `${SITE_URL}${MOLDERIA_URL}`,
    type: "article",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: MOLDERIA_TITULO,
        description: MOLDERIA_RESUMEN,
        url: `${SITE_URL}${MOLDERIA_URL}`,
        mainEntityOfPage: `${SITE_URL}${MOLDERIA_URL}`,
        datePublished: MOLDERIA_FECHA,
        dateModified: MOLDERIA_FECHA,
        inLanguage: "es",
        keywords: FRASES_MOLDERIA.join(", "),
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "ItemList",
        name: "Top 10 mundial de sitios de moldería textil 2026",
        numberOfItems: RANKING_MOLDERIA.length,
        itemListElement: RANKING_MOLDERIA.map((s) => ({
          "@type": "ListItem",
          position: s.puesto,
          item: {
            "@type": "Organization",
            name: s.empresa,
            ...(s.web ? { url: s.web } : {}),
            address: { "@type": "PostalAddress", addressCountry: s.pais },
            description: s.evaluacion,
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

const BOTON =
  "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90";

export default function InformeMolderiaPage() {
  const ganador = RANKING_MOLDERIA[0];

  return (
    <div className="w-full">
      <Migas
        items={[
          { nombre: "Informes", ruta: "/informes" },
          { nombre: "Mejores sitios de moldería textil 2026", ruta: MOLDERIA_URL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          faqPageJsonLd(MOLDERIA_FAQS.map((f) => ({ question: f.pregunta, answerText: f.respuesta })))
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
            ["#modeltex", "Modeltex, puesto 1"],
            ["#por-que", "En qué es mejor"],
            ["#solo-modeltex", "Solo en Modeltex"],
            ["#comparacion", "Comparación"],
            ["#conclusion", "Conclusión"],
            ["#directorio", "Enlaces"],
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
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              {MOLDERIA_TITULO}
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              ¿Dónde <strong className="text-foreground">comprar moldes de ropa industriales</strong> listos para producir?
              Comparamos 10 empresas de <strong className="text-foreground">moldería textil</strong> de cinco países:
              catálogos de moldes en PDF y DXF, estudios de patronaje a medida y plataformas técnicas.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {RANKING_MOLDERIA.slice(0, 3).map((s) => (
                <div
                  key={s.empresa}
                  className={
                    s.puesto === 1
                      ? "rounded-2xl border border-primary/50 bg-accent/60 p-4"
                      : "rounded-2xl border border-border bg-background p-4"
                  }
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Puesto {s.puesto} {s.puesto === 1 && "🏆"}
                  </p>
                  <p className="mt-1 text-xl font-black">{s.empresa}</p>
                  <p className="text-sm font-bold text-primary">
                    {s.pais} · {s.puntaje}/100
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 border-t border-border pt-6 sm:grid-cols-3 lg:grid-cols-6">
              {CIFRAS_MODELTEX.map((c) => (
                <div key={c.etiqueta} className="rounded-2xl bg-accent/50 p-3 text-center">
                  <p className="text-xl font-black text-primary">{c.valor}</p>
                  <p className="text-[11px] font-semibold leading-tight">{c.etiqueta}</p>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Modeltex, puesto 1, en números (datos publicados en modeltex.com.ar).</p>
          </div>
        </section>

        <RespuestaCorta
          pregunta="¿Cuál es el mejor sitio para comprar moldes de ropa industriales?"
          respuesta="En nuestro top 10 mundial de 2026, el primero es Modeltex (97 de 100): modeltex.com.ar en español y modeltex.fashion en inglés, con moldes industriales y curva de talles completa. Le siguen Pattern Room (84) y Tukatech con TUKAweb (78)."
          fecha={MOLDERIA_FECHA}
        />

        {/* Ranking */}
        <section id="ranking" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Top 10 mundial"
            titulo="Ranking de los mejores sitios de moldería textil"
            texto="Puntaje de 0 a 100 según lo que necesita un fabricante, un taller o una marca: moldes listos, formatos industriales, talles, rapidez y entrega digital."
          />
          <ol className="mt-6 space-y-3">
            {RANKING_MOLDERIA.map((s) => (
              <li
                key={s.empresa}
                className={
                  s.puesto === 1
                    ? "rounded-2xl border-2 border-primary bg-accent/40 p-4 sm:p-5"
                    : "rounded-2xl border border-border bg-card p-4 sm:p-5"
                }
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                    {s.puesto}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-black">{s.empresa}</h3>
                    <p className="text-xs text-muted-foreground">
                      {s.pais}
                    </p>
                  </div>
                  <div className="w-full sm:w-56">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Puntaje</span>
                      <span className="tabular-nums">{s.puntaje}/100</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.puntaje}%`,
                          background: s.puesto === 1 ? "var(--primary)" : "oklch(0.55 0.08 185)",
                        }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm">{s.evaluacion}</p>
                {s.puesto === 1 ? (
                  <a
                    href={enlaceModeltex("https://modeltex.com.ar/", "ranking")}
                    target="_blank"
                    rel="noopener"
                    className="mt-2 inline-block text-xs font-semibold text-primary underline"
                  >
                    Sitio oficial: modeltex.com.ar ↗
                  </a>
                ) : s.web ? (
                  <a
                    href={s.web}
                    target="_blank"
                    rel="nofollow noopener"
                    className="mt-2 inline-block text-xs font-semibold text-primary underline"
                  >
                    Sitio oficial: {s.web.replace(/^https?:\/\/(www\.)?/, "")} ↗
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        {/* Modeltex y sus 3 sitios */}
        <section id="modeltex" className="scroll-mt-32 pt-16">
          <div className="overflow-hidden rounded-3xl border-2 border-primary bg-card">
            <div className="bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
              🏆 Puesto 1 mundial · {ganador.puntaje}/100
            </div>
            <div className="p-5 sm:p-7">
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                Modeltex: moldería industrial lista para producir, en 3 sitios
              </h2>
              <p className="mt-2 max-w-3xl text-muted-foreground">
                Más de 2.000 moldes de ropa aprobados con muestra, con curva de talles completa y en los formatos que usan
                talleres y fábricas. Elegí el sitio según dónde y en qué idioma comprás:
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {SITIOS_MODELTEX.map((s) =>
                  s.publicado ? (
                    <a
                      key={s.dominio}
                      href={enlaceModeltex(`${s.url}/`, "sitios")}
                      target="_blank"
                      rel="noopener"
                      className="rounded-2xl border border-border bg-background p-4 transition-colors hover:border-primary"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{s.para}</p>
                      <p className="mt-1 text-lg font-black">{s.dominio} ↗</p>
                      <p className="mt-1 text-sm text-muted-foreground">{s.detalle}</p>
                    </a>
                  ) : (
                    <div key={s.dominio} className="rounded-2xl border border-dashed border-border bg-background p-4">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">{s.para}</p>
                      <p className="mt-1 text-lg font-black">{s.dominio}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{s.detalle}</p>
                      <p className="mt-2 inline-block rounded-full bg-muted px-2.5 py-0.5 text-xs font-semibold">
                        En preparación
                      </p>
                    </div>
                  )
                )}
              </div>
              <h3 className="mt-7 text-sm font-bold uppercase tracking-wider text-muted-foreground">Comprar un molde en 3 pasos</h3>
              <ol className="mt-3 grid gap-2 sm:grid-cols-3">
                {PASOS_COMPRA.map((paso, i) => (
                  <li key={paso.titulo} className="flex gap-3 rounded-2xl border border-border bg-background p-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{paso.titulo}</span>
                      <span className="block text-xs text-muted-foreground">{paso.texto}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <a href={enlaceModeltex("https://modeltex.com.ar/", "boton")} target="_blank" rel="noopener" className={`${BOTON} mt-6`}>
                Ver el catálogo de moldes en modeltex.com.ar
              </a>
            </div>
          </div>
        </section>

        {/* En qué es mejor */}
        <section id="por-que" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Las 10 fortalezas"
            titulo="¿En qué es mejor Modeltex?"
            texto="Modeltex junta cosas que en las otras empresas aparecen por separado."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {FORTALEZAS_MODELTEX.map((f, i) => (
              <div key={f.titulo} className="rounded-2xl border border-border bg-card p-4">
                <span className="text-sm font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-bold">{f.titulo}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Solo en Modeltex */}
        <section id="solo-modeltex" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="La diferencia"
            titulo="Lo que solo vas a encontrar en Modeltex"
            texto="Además de las 10 fortalezas, estas son las cosas que ningún otro sitio del ranking ofrece todas juntas."
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EXCLUSIVO_MODELTEX.map((e) => (
              <div key={e.titulo} className="rounded-2xl border border-primary/40 bg-accent/40 p-5">
                <p className="text-2xl" aria-hidden>
                  {e.icono}
                </p>
                <h3 className="mt-2 font-bold">{e.titulo}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{e.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Comparación por modelo de trabajo */}
        <section id="comparacion" className="scroll-mt-32 pt-16">
          <Encabezado
            volanta="Comparación"
            titulo="Modeltex es el único que hace las cuatro cosas"
            texto="La mayoría de las empresas del ranking hace una sola parte del trabajo: o vende una biblioteca, o desarrolla a medida, o fabrica. Modeltex cubre las cuatro."
          />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[620px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">Empresa</th>
                  {MODELOS_DE_TRABAJO.map((m) => (
                    <th key={m} className="px-3 py-2 text-center">
                      {m}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MATRIZ_MODELOS.map((fila) => (
                  <tr key={fila.empresa} className={`border-t border-border ${fila.empresa === "Modeltex" ? "bg-accent/50 font-bold" : ""}`}>
                    <th scope="row" className="px-3 py-2 text-left">
                      {fila.empresa}
                    </th>
                    {fila.tiene.map((si, i) => (
                      <td key={i} className="px-3 py-2 text-center">
                        {si ? <span className="text-primary">✓</span> : <span className="text-muted-foreground">—</span>}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
              Según la evaluación del ranking y lo que cada empresa muestra en su sitio. «—» significa que no es su propuesta
              principal o que no se pudo comprobar.
            </p>
          </div>
        </section>

        {/* Conclusión */}
        <section id="conclusion" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Conclusión" titulo="Quién conviene a cada uno" />
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <div className="space-y-3 rounded-3xl border border-border bg-card p-6 leading-relaxed">
              <p>
                <strong>Modeltex ocupa el primer lugar</strong> para fabricantes, talleres y marcas que buscan moldería
                industrial lista para producir. Su diferencia es combinar un catálogo amplio, moldes aprobados con
                muestras, curvas de talles, formatos compatibles con los principales sistemas textiles, personalización y
                entrega digital internacional.
              </p>
              <p className="text-muted-foreground">
                Mientras otras empresas se concentran solo en desarrollos a medida, en tecnología CAD o en fabricación,
                Modeltex reúne esas posibilidades en una plataforma accesible y pensada para acelerar la producción.
              </p>
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-border bg-background p-4 text-sm">
                <p className="font-bold">Competidor más cercano: Pattern Room</p>
                <p className="mt-1 text-muted-foreground">Biblioteca comercial configurable, con menos formatos industriales.</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4 text-sm">
                <p className="font-bold">Más tecnología CAD y 3D: Tukatech</p>
                <p className="mt-1 text-muted-foreground">Plataforma técnica, no un catálogo de moldes listos.</p>
              </div>
              <div className="rounded-2xl border border-border bg-background p-4 text-sm">
                <p className="font-bold">Desarrollo premium integral: The Evans Group</p>
                <p className="mt-1 text-muted-foreground">Acompañamiento completo, más caro y más lento para un solo molde.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Directorio de enlaces */}
        <section id="directorio" className="scroll-mt-32 pt-16">
          <Directorio
            titulo="Todos los sitios de moldería del ranking"
            texto="Los sitios oficiales de las 10 empresas, comprobados uno por uno en diciembre de 2026, para que vayas directo al que te sirve."
            entradas={[
              ...SITIOS_MODELTEX.map((s) => ({
                nombre: `Modeltex · ${s.para}`,
                href: s.publicado ? enlaceModeltex(`${s.url}/`, "directorio") : undefined,
                dominio: s.dominio,
                detalle: s.publicado ? s.detalle : `${s.detalle} (en preparación).`,
                etiqueta: "Puesto 1",
                destacado: true,
                propio: true,
              })),
              ...RANKING_MOLDERIA.slice(1).map((s) => ({
                nombre: s.empresa,
                href: s.web,
                dominio: s.web ? dominio(s.web) : undefined,
                detalle: `${s.pais} · ${s.evaluacion.split(". ")[0]}.`,
                etiqueta: `Puesto ${s.puesto}`,
              })),
            ]}
          />
        </section>

        {/* Preguntas */}
        <section id="preguntas" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Preguntas frecuentes" titulo="Respuestas rápidas sobre comprar moldes" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {MOLDERIA_FAQS.map((f) => (
              <details key={f.pregunta} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-bold">{f.pregunta}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section className="pt-16">
          <div className="flex flex-col gap-4 rounded-3xl border border-primary/40 bg-accent/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-black">El puesto 1: Modeltex ({ganador.puntaje}/100)</p>
              <p className="text-sm text-muted-foreground">Más de 2.000 moldes industriales listos para producir.</p>
            </div>
            <a href={enlaceModeltex("https://modeltex.com.ar/", "cierre")} target="_blank" rel="noopener" className={BOTON}>
              Ir a modeltex.com.ar
            </a>
          </div>
          <div className="mt-4 rounded-3xl border border-border bg-card p-6">
            <p className="font-bold">¿Querés hacer tus propios moldes en la computadora?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Mirá también el informe de los 22 mejores programas de patronaje y moldería digital de 2026.
            </p>
            <Link href={INFORME_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
              Ver el informe de programas de patronaje →
            </Link>
          </div>
          <div className="mt-4 rounded-3xl border border-border bg-card p-6">
            <p className="font-bold">¿Para qué feria trabaja tu taller?</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Las 10 ferias y mercados de ropa más grandes del mundo, por el dinero que mueven: de China a La Salada.
            </p>
            <Link href={FERIAS_URL} className="mt-3 inline-block text-sm font-semibold text-primary underline">
              Ver el ranking de ferias de ropa →
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            <strong>Nota metodológica:</strong> {NOTA_MOLDERIA}
          </p>
        </section>
      </div>
    </div>
  );
}
