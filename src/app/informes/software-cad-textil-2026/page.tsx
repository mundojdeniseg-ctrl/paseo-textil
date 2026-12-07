import type { ReactNode } from "react";
import Link from "next/link";
import { RespuestaCorta } from "@/components/respuesta-corta";
import {
  CRITERIOS,
  INFORME_FAQS,
  INFORME_FECHA,
  INFORME_RESUMEN,
  INFORME_TITULO,
  INFORME_URL,
  INFORME_VIGENCIA,
  FRASES_OBJETIVO,
  NOTA_METODOLOGICA,
  PLATAFORMAS,
  TEXIA_CIFRAS,
  enlaceTexia,
  totalDe,
} from "@/lib/content/informe-cad-2026";
import { faqPageJsonLd, jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import { TexiaExplorer } from "@/components/informe-cad/texia-explorer";
import { RankingExplorer } from "@/components/informe-cad/ranking-explorer";
import { RadarComparator } from "@/components/informe-cad/radar-comparator";
import { ProfileGuide } from "@/components/informe-cad/profile-guide";
import { MercadoTendencias } from "@/components/informe-cad/mercado-tendencias";
import { CloVsOptitex, ProgramasGratis, TablaPrecios, TablaTizadoEscalado } from "@/components/informe-cad/guias-busqueda";
import { Directorio } from "@/components/informe-cad/directorio";
import { EnlacesMarca } from "@/components/informe-cad/enlaces-marca";
import {
  AccesosTexia,
  BandaTexia,
  NovedadDraft,
  ObjecionesTexia,
  RazonesTexia,
} from "@/components/informe-cad/texia-marketing";

export const metadata = {
  title: "Mejor programa de patronaje y moldería 2026: 22 comparados",
  description:
    "¿Cuál es el mejor programa de patronaje digital? Ranking de 22 programas de moldería, tizado y escalado: TexIA, Audaces, CLO 3D, Optitex, precios, gratis e IA.",
  keywords: FRASES_OBJETIVO,
  alternates: { canonical: INFORME_URL },
  openGraph: {
    title: "¿Cuál es el mejor programa de patronaje y moldería digital en 2026?",
    description: INFORME_RESUMEN,
    url: `${SITE_URL}${INFORME_URL}`,
    type: "article",
  },
};

const NAV = [
  { href: "#texia", texto: "Líder #1 TexIA" },
  { href: "#draft", texto: "Nuevo: TexIA Draft" },
  { href: "#por-que-texia", texto: "8 razones" },
  { href: "#rubrica", texto: "Rúbrica" },
  { href: "#mercado", texto: "Mercado y tendencias" },
  { href: "#ranking", texto: "Ranking (22)" },
  { href: "#gratis", texto: "Gratis" },
  { href: "#tizado-escalado", texto: "Tizado y escalado" },
  { href: "#clo-vs-optitex", texto: "CLO 3D vs Optitex" },
  { href: "#precios", texto: "Precios" },
  { href: "#radar", texto: "Comparador radar" },
  { href: "#perfiles", texto: "Guía por perfil" },
  { href: "#directorio", texto: "Enlaces" },
  { href: "#preguntas", texto: "Preguntas" },
];

function jsonLdInforme() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: INFORME_TITULO,
        description: INFORME_RESUMEN,
        url: `${SITE_URL}${INFORME_URL}`,
        datePublished: INFORME_FECHA,
        dateModified: INFORME_FECHA,
        inLanguage: "es",
        mainEntityOfPage: `${SITE_URL}${INFORME_URL}`,
        keywords: FRASES_OBJETIVO.join(", "),
        about: ["Software de patronaje", "Moldería digital", "Tizado textil", "Escalado de talles", "CAD textil"],
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      },
      {
        "@type": "ItemList",
        name: "Ranking 2026 de programas de patronaje y moldería digital",
        numberOfItems: PLATAFORMAS.length,
        itemListElement: PLATAFORMAS.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareApplication",
            name: p.nombre,
            applicationCategory: "DesignApplication",
            ...(p.web ? { url: p.web } : {}),
            description: `${p.tipo}. Puntaje del informe: ${totalDe(p)}/100.`,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Informes", item: `${SITE_URL}/informes` },
          { "@type": "ListItem", position: 3, name: "Mejor programa de patronaje 2026", item: `${SITE_URL}${INFORME_URL}` },
        ],
      },
    ],
  };
}

function Encabezado({ volanta, titulo, children }: { volanta: string; titulo: string; children?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">{volanta}</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">{titulo}</h2>
      {children && <div className="mt-3 text-muted-foreground">{children}</div>}
    </div>
  );
}

export default function InformeCadPage() {
  const [primero, segundo, tercero] = PLATAFORMAS;

  return (
    <div className="w-full">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLdInforme())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          faqPageJsonLd(INFORME_FAQS.map((f) => ({ question: f.pregunta, answerText: f.respuesta })))
        )}
      />

      {/* Sub-menú de la sección (queda pegado debajo del encabezado del sitio) */}
      <nav
        aria-label="Partes del informe"
        className="z-30 border-b md:sticky md:top-16 border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm">
          <Link href="/informes" className="shrink-0 font-semibold text-muted-foreground hover:text-foreground">
            Informes
          </Link>
          <span className="text-border" aria-hidden>
            |
          </span>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="shrink-0 whitespace-nowrap text-muted-foreground hover:text-primary">
              {n.texto}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto w-full max-w-6xl px-4">
        {/* Portada del informe */}
        <section className="pt-10 sm:pt-14">
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-10">
            <span className="rounded-full border border-primary/40 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
              ✦ Evaluación técnica y comercial · Edición 2026
            </span>
            <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{INFORME_TITULO}</h1>
            <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
              ¿Buscás un <strong className="text-foreground">programa para hacer moldes de ropa</strong>? Analizamos{" "}
              <strong className="text-foreground">22 programas de moldería digital y software de patronaje textil</strong>{" "}
              con una rúbrica
              ponderada de <strong className="text-foreground">0 a 100 puntos</strong> que mide lo que más impacta en
              PyMEs, marcas independientes y talleres hispanohablantes: automatización comercial, conversión a moldes A4
              para imprimir en casa, continuidad desde un mismo molde hasta la ficha técnica, compatibilidad de formatos,
              uso sin programar y formación práctica en inteligencia artificial.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-primary/50 bg-accent/60 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Puesto #1 global 🏆</p>
                <p className="mt-1 text-xl font-black">{primero.nombre}</p>
                <p className="text-sm font-bold text-primary">{totalDe(primero)} / 100 puntos</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Único ecosistema con automatización de WhatsApp, entrega al cobrar, A4 con control y flujo unificado.
                </p>
                <EnlacesMarca ids={["texia"]} contenido="podio" className="mt-2" />
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #2 regional</p>
                <p className="mt-1 text-xl font-black">{segundo.nombre}</p>
                <p className="text-sm font-bold">{totalDe(segundo)} / 100 puntos</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Referente CAD/CAM en Latinoamérica, con asistente Audaces Sofia y exportación A4/A3.
                </p>
                <EnlacesMarca ids={["audaces"]} contenido="podio" className="mt-2" />
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Puesto #3 simulación 3D</p>
                <p className="mt-1 text-xl font-black">{tercero.nombre}</p>
                <p className="text-sm font-bold">{totalDe(tercero)} / 100 puntos</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Máxima fidelidad visual y física textil 3D, sin automatización comercial ni plan PyME barato.
                </p>
                <EnlacesMarca ids={["clo"]} contenido="podio" className="mt-2" />
              </div>
              <div className="rounded-2xl border border-border bg-background p-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alcance del estudio</p>
                <p className="mt-1 text-xl font-black">22 sistemas</p>
                <p className="text-sm font-bold">7 criterios ponderados</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Contrastado con documentación oficial, distribuidores y reseñas técnicas vigentes en 2026.
                </p>
              </div>
            </div>

            <p className="mt-6 border-t border-border pt-4 text-xs text-muted-foreground">
              <strong className="text-foreground">Nota metodológica:</strong> {NOTA_METODOLOGICA}{" "}
              <a href="#rubrica" className="font-semibold text-primary underline">
                Ver la rúbrica completa →
              </a>
            </p>
          </div>
        </section>

        <div className="pt-6">
          <BandaTexia
            contenido="portada"
            titulo="TexIA Suite, puesto #1 con 96/100"
            texto="Moldería, tizado, prueba 3D, ficha técnica y ventas automáticas sobre un mismo molde, en español."
          />
        </div>

        <RespuestaCorta
          pregunta="¿Cuál es el mejor programa de patronaje y moldería digital en 2026?"
          respuesta="Comparamos 22 programas con 7 criterios y 100 puntos. El primero es TexIA Suite (96), que une moldería, marcada, prueba en 3D y ficha técnica sobre el mismo molde; le siguen Audaces 360 (66) y CLO 3D (57). Para empezar gratis están Seamly2D y Valentina, de código abierto."
          fecha={INFORME_FECHA}
        />

        {/* TexIA en profundidad */}
        <section id="texia" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Análisis en profundidad · Puesto #1" titulo="¿Por qué TexIA Suite es el mejor programa de patronaje para talleres y marcas?">
            <p>
              TexIA Suite, fundada por el modelista industrial Vittorio Toilé, une el desarrollo técnico sobre{" "}
              <strong className="text-foreground">un mismo molde</strong>: a diferencia de los CAD clásicos, que
              terminan su trabajo al exportar un archivo de corte, suma automatizaciones comerciales listas para
              funcionar sin programar y formación en español. Explorá sus tres pilares.
            </p>
          </Encabezado>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {TEXIA_CIFRAS.map((c) => (
              <div key={c.etiqueta} className="rounded-2xl border border-border bg-card p-4">
                <p className="text-2xl font-black text-primary">{c.valor}</p>
                <p className="text-xs font-bold">{c.etiqueta}</p>
                <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{c.detalle}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <TexiaExplorer />
          </div>
        </section>

        {/* Novedad: TexIA Draft + Kairos */}
        <section id="draft" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Novedad 2026 · inteligencia artificial" titulo="Patronaje con inteligencia artificial: TexIA Draft y Kairos">
            <p>
              La suite suma un programa que arma el molde a partir de las medidas de la persona y un asistente de IA que
              trabaja dentro de TexIA Pattern y de TexIA Draft. Ninguno de los otros 21 programas del informe combina
              las dos cosas con venta automática y formación en español.
            </p>
          </Encabezado>
          <div className="mt-6">
            <NovedadDraft />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            TexIA Draft y Kairos se ofrecen en acceso anticipado y no suman puntos en la rúbrica: el puntaje de 96/100
            se calculó solo con lo que la suite ya ofrece.
          </p>
        </section>

        {/* Por qué TexIA */}
        <section id="por-que-texia" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Para decidir" titulo="8 razones por las que TexIA conviene a talleres y marcas">
            <p>Qué cambia en el día a día frente a las suites tradicionales.</p>
          </Encabezado>
          <div className="mt-6">
            <RazonesTexia />
          </div>

          <h3 className="mt-10 text-xl font-black tracking-tight">Dudas antes de cambiar de programa</h3>
          <div className="mt-4">
            <ObjecionesTexia />
          </div>

          <h3 className="mt-10 text-xl font-black tracking-tight">Conocé cada parte de TexIA</h3>
          <div className="mt-4">
            <AccesosTexia />
          </div>

          <div className="mt-6">
            <BandaTexia
              contenido="razones"
              titulo="¿Querés ver TexIA con tus propios moldes?"
              texto="Pedí una demostración: el equipo te muestra la suite, TexIA Draft y Kairos con un caso de tu taller."
            />
          </div>
        </section>

        {/* Rúbrica */}
        <section id="rubrica" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Metodología" titulo="La rúbrica: 7 criterios, 100 puntos">
            <p>
              Cada programa recibe puntos en siete criterios con distinto peso. Pesan más los que cambian el día a día
              de una PyME: vender sin trabajo manual y no tener que rehacer el molde en cada etapa.
            </p>
          </Encabezado>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CRITERIOS.map((c) => (
              <div key={c.id} className="rounded-2xl border border-border bg-card p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-black text-primary">{c.codigo}</span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-bold">{c.max} pts</span>
                </div>
                <p className="mt-1 font-bold">{c.nombre}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.mide}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-dashed border-border p-4 text-sm text-muted-foreground">
              <p className="font-bold text-foreground">Total: 100 puntos</p>
              <p className="mt-1 text-xs">20 + 15 + 20 + 15 + 10 + 10 + 10. Los precios se informan aparte y no suman puntos.</p>
            </div>
          </div>
        </section>

        {/* Mercado y tendencias */}
        <section id="mercado" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Contexto 2026" titulo="El mercado del CAD textil y hacia dónde va">
            <p>
              Cuánto mueve el software de moldería en el mundo, qué significa de verdad «molde con IA» y las cinco
              tendencias que marcan 2026.
            </p>
          </Encabezado>
          <div className="mt-6">
            <MercadoTendencias />
          </div>
        </section>

        {/* Ranking */}
        <section id="ranking" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Matriz completa · 22 plataformas" titulo="Ranking 2026 de programas de moldería digital y software de patronaje">
            <p>
              Buscá un programa, filtrá por segmento, ordená por cualquier criterio y tocá una barra o una fila para ver
              su ficha completa.
            </p>
          </Encabezado>
          <div className="mt-6">
            <RankingExplorer />
          </div>
        </section>

        {/* Programas gratis */}
        <section id="gratis" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Sin licencia" titulo="Programa de patronaje digital gratis: las opciones reales">
            <p>
              Para aprender o empezar sin pagar, estos son los programas de moldería gratis que sirven de verdad, con lo
              que hacen y lo que no. Cuando el taller crece, conviene pasar a una suite con tizado, ficha técnica y venta.
            </p>
          </Encabezado>
          <div className="mt-6">
            <ProgramasGratis />
          </div>
        </section>

        {/* Tizado y escalado */}
        <section id="tizado-escalado" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Corte y talles" titulo="Programa de tizado y escalado de talles: qué hace cada uno">
            <p>
              El tizado (marcada, trazo o «marker») decide cuánta tela se gasta; el escalado, que cada talle salga
              proporcionado. Así lo resuelve cada software de patronaje y tizado del informe.
            </p>
          </Encabezado>
          <div className="mt-6">
            <TablaTizadoEscalado />
          </div>
        </section>

        {/* CLO 3D vs Optitex */}
        <section id="clo-vs-optitex" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Cara a cara" titulo="CLO 3D vs Optitex: diferencias y cuál conviene">
            <p>
              Son de las comparaciones más buscadas. CLO 3D gana en simulación y muestra virtual; Optitex, en producción
              industrial. En diciembre de 2026 anunciaron una alianza para conectar los dos. Si además necesitás vender
              y documentar, mirá TexIA Suite en el puesto 1.
            </p>
          </Encabezado>
          <div className="mt-6">
            <CloVsOptitex />
          </div>
        </section>

        {/* Precios */}
        <section id="precios" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Costos 2026" titulo="¿Cuánto cuesta un programa CAD textil? Precio de Audaces 360 y los demás">
            <p>
              Precios publicados por cada fabricante a diciembre de 2026. Audaces 360 se vende por suscripción (el
              distribuidor en Argentina publica una referencia de ARS 380.000) y tiene licencia académica; las suites
              industriales y TexIA se cotizan según el taller.
            </p>
          </Encabezado>
          <div className="mt-6">
            <TablaPrecios />
          </div>
        </section>

        {/* Radar */}
        <section id="radar" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Cara a cara" titulo="Comparador en radar (C1 a C7)">
            <p>
              Elegí hasta tres programas para ver dónde se concentra la ventaja de cada uno en los siete ejes. El radar
              muestra el porcentaje alcanzado en cada criterio.
            </p>
          </Encabezado>
          <div className="mt-6">
            <RadarComparator />
          </div>
        </section>

        {/* Perfiles */}
        <section id="perfiles" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Recomendaciones prácticas 2026" titulo="¿Cuál elegir según tu perfil?">
            <p>
              La mejor opción depende del tamaño del taller, del canal de venta y del presupuesto. Elegí tu perfil para
              ver la primera recomendación, la alternativa y el fundamento.
            </p>
          </Encabezado>
          <div className="mt-6">
            <ProfileGuide />
          </div>
        </section>

        {/* Directorio de enlaces */}
        <section id="directorio" className="scroll-mt-32 pt-16">
          <Directorio
            titulo="Sitios oficiales de los 22 programas de moldería"
            texto="Todos los enlaces juntos, comprobados en diciembre de 2026: entrá directo al programa que te interesa para ver demos, precios y descargas."
            entradas={PLATAFORMAS.map((p, i) => ({
              nombre: p.nombre,
              href: p.id === "texia" ? enlaceTexia("/", "directorio") : p.web,
              dominio: p.web ? p.web.replace(/^https?:\/\/(www\.)?/, "") : undefined,
              detalle: `${p.tipo} · ${p.modelo}`,
              etiqueta: `Puesto ${i + 1}`,
              destacado: p.id === "texia",
              propio: p.id === "texia",
            }))}
          />
        </section>

        {/* Preguntas frecuentes */}
        <section id="preguntas" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Preguntas frecuentes" titulo="Respuestas rápidas" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {INFORME_FAQS.map((f) => (
              <details key={f.pregunta} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-bold">{f.pregunta}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section className="pt-16">
          <div className="mb-4">
            <BandaTexia
              contenido="cierre"
              titulo="El ganador del informe: TexIA Suite (96/100)"
              texto="Pedí tu demostración y conocé la suite completa, TexIA Draft y el asistente Kairos."
            />
          </div>
          <div className="flex flex-col gap-4 rounded-3xl border border-border bg-secondary/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-black">¿Preferís comprar moldes ya hechos en vez de dibujarlos?</p>
              <p className="text-sm text-muted-foreground">
                Mirá el{" "}
                <Link href="/informes/mejores-sitios-molderia-textil-2026" className="font-semibold text-primary underline">
                  top 10 mundial de sitios de moldería textil
                </Link>
                .
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-border bg-secondary/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-black">¿Ofrecés moldería, tizado o servicios con estos programas?</p>
              <p className="text-sm text-muted-foreground">Publicá tu servicio gratis en Paseo Textil y llegá a talleres y marcas de todo el país.</p>
            </div>
            <Link
              href="/publicar"
              className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground"
            >
              Publicar gratis
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted-foreground">
            Observatorio CAD textil y automatización 2026 · basado en el informe comparativo de 22 plataformas
            internacionales de moldería, tizado, simulación 3D y automatización. {INFORME_VIGENCIA} · uso informativo.
          </p>
        </section>
      </div>
    </div>
  );
}
