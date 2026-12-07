import Link from "next/link";
import { Migas } from "@/components/migas";
import { RespuestaCorta } from "@/components/respuesta-corta";
import { faqPageJsonLd, jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";
import {
  COLOR_DEL_ANIO,
  DENIM,
  DEPORTIVA,
  ESTAMPADOS,
  FERIAS_2027,
  FRASES_T2027,
  FUENTES_T2027,
  MOLDES_2027,
  NO_COPIAR,
  NOTA_T2027,
  ONZAS,
  PALETA_OI27,
  PALETA_PV27,
  T2027_FAQS,
  T2027_FECHA,
  T2027_RESUMEN,
  T2027_TITULO,
  T2027_URL,
  TELAS,
  TELAS_DEPORTIVAS,
  TEMPORADAS,
  TENDENCIAS,
  TENDENCIAS_URL,
  enlaceT2027,
  type Color,
} from "@/lib/content/tendencias-2027";
import { MAQUINAS_URL } from "@/lib/content/informe-maquinas-2026";

export const metadata = {
  title: "Tendencias de moda 2027: telas, colores y moldes · top 10",
  description:
    "¿Qué se va a usar en 2027? Las 10 tendencias de moda, las 10 telas, el color del año (Aqua Splash de Pantone), jeans, ropa deportiva y ferias, pensado para talleres y marcas.",
  keywords: FRASES_T2027,
  alternates: { canonical: T2027_URL },
  openGraph: {
    title: T2027_TITULO,
    description: T2027_RESUMEN,
    url: `${SITE_URL}${T2027_URL}`,
    type: "article",
  },
};

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: T2027_TITULO,
        description: T2027_RESUMEN,
        url: `${SITE_URL}${T2027_URL}`,
        mainEntityOfPage: `${SITE_URL}${T2027_URL}`,
        datePublished: T2027_FECHA,
        dateModified: T2027_FECHA,
        inLanguage: "es",
        keywords: FRASES_T2027.join(", "),
        articleSection: "Tendencias",
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organizacion` },
      },
      {
        "@type": "ItemList",
        name: "Las 10 tendencias de moda de 2027",
        numberOfItems: TENDENCIAS.length,
        itemListElement: TENDENCIAS.map((t) => ({
          "@type": "ListItem",
          position: t.puesto,
          name: t.nombre,
          description: t.que,
        })),
      },
    ],
  };
}

function Encabezado({ volanta, titulo, texto, id }: { volanta: string; titulo: string; texto?: string; id?: string }) {
  return (
    <div className="max-w-3xl" id={id}>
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
            <tr key={String(f[0]) + String(f[1])} className="border-t border-border">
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

function Muestras({ colores }: { colores: Color[] }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
      {colores.map((c) => (
        <div key={c.nombre + c.hex} className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="h-16" style={{ background: c.hex }} aria-hidden />
          <div className="p-3">
            <p className="text-sm font-black">{c.nombre}</p>
            <p className="text-xs text-muted-foreground">{c.quien}</p>
            {c.codigo && <p className="mt-1 text-[11px] font-semibold tabular-nums">Coloro {c.codigo}</p>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Tendencias2027Page() {
  return (
    <div className="w-full">
      <Migas
        items={[
          { nombre: "Tendencias", ruta: TENDENCIAS_URL },
          { nombre: "Tendencias de moda y telas 2027", ruta: T2027_URL },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(faqPageJsonLd(T2027_FAQS.map((f) => ({ question: f.pregunta, answerText: f.respuesta }))))}
      />

      <nav
        aria-label="Partes del informe"
        className="z-30 border-b border-border/70 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:sticky md:top-16"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-sm">
          <Link href={TENDENCIAS_URL} className="shrink-0 font-semibold text-muted-foreground hover:text-foreground">
            Tendencias
          </Link>
          <span className="text-border" aria-hidden>
            |
          </span>
          {[
            ["#moda", "Moda"],
            ["#telas", "Telas"],
            ["#colores", "Colores"],
            ["#estampados", "Estampados"],
            ["#jean", "Jean"],
            ["#deportiva", "Deportiva"],
            ["#ferias", "Ferias 2027"],
            ["#moldes", "Moldes"],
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
          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="h-3" style={{ background: "linear-gradient(90deg,#55c3c0,#2f5fd8,#ef7a32,#d99ac8,#7ea85a,#b47a5c)" }} aria-hidden />
            <div className="p-6 sm:p-10">
              <span className="rounded-full border border-primary/40 bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                ✦ Tendencias · Temporada 2027
              </span>
              <h1 className="mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{T2027_TITULO}</h1>
              <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
                ¿Qué se va a usar en 2027? Juntamos lo que dicen las pasarelas, las agencias de color y las ferias de telas, y
                lo ordenamos en <strong className="text-foreground">rankings pensados para el que fabrica</strong>: qué
                prendas cortar, con qué telas, en qué colores y qué moldes tener listos antes que la temporada.
              </p>
              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                {TEMPORADAS.map((t) => (
                  <div key={t.norte} className="rounded-2xl bg-accent/50 p-3 text-sm">
                    <strong>{t.norte}</strong> en el hemisferio norte (España, México) ={" "}
                    <strong>{t.sur}</strong> en el sur (Argentina, Chile, Uruguay).
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <RespuestaCorta
          pregunta="¿Cuáles son las tendencias de moda 2027?"
          respuesta="Para fabricar, las más fuertes son la sastrería relajada, la vuelta de la falda, la ropa liviana de lino, el deportivo retro (chombas y rugby), la ropa utilitaria (cargo y rompevientos) y el jean recto o de pierna ancha. El color del año de Pantone es Aqua Splash, un azul verdoso, y el de WGSN y Coloro, Luminous Blue. Las telas que vienen: lino, jersey de algodón, denim de algodón, lyocell y, para el invierno, bouclé y teddy."
          fecha={T2027_FECHA}
        />

        <section className="scroll-mt-32 pt-16">
          <Encabezado
            id="moda"
            volanta="Top 10 · Moda"
            titulo="Las 10 tendencias de moda de 2027"
            texto="Ordenadas por lo que le conviene a un taller o una marca: cuántas fuentes coinciden, si hay telas para hacerlas y si se pueden producir en serie sin que se dispare el costo."
          />
          <ol className="mt-6 grid gap-3 md:grid-cols-2">
            {TENDENCIAS.map((t) => (
              <li key={t.nombre} className={t.puesto === 1 ? "rounded-2xl border-2 border-primary bg-accent/40 p-5" : "rounded-2xl border border-border bg-card p-5"}>
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                    {t.puesto}
                  </span>
                  <div>
                    <h3 className="text-lg font-black">{t.nombre}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{t.que}</p>
                    <p className="mt-2 text-xs">
                      <strong>Temporada:</strong> {t.temporada} · <strong>Potencial:</strong> {t.potencial}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <h3 className="mt-10 text-xl font-black">Qué moldes conviene tener para cada tendencia</h3>
          <Tabla cabeza={["Tendencia", "Mujer", "Hombre", "Niños"]} filas={TENDENCIAS.map((t) => [t.nombre, t.mujer, t.hombre, t.ninos])} min={720} />
          <p className="mt-4 rounded-2xl border border-border bg-card p-4 text-sm">
            <strong>En ropa de niños</strong>, la agencia Future Snoops marca dos líneas para primavera-verano 2027: <em>Lull</em>{" "}
            (básicos suaves, aire de playa, comodidad) y <em>Happenstance</em> (colores alegres, detalles para jugar, nostalgia).
            En niños pesan más la comodidad, la resistencia y que se lave fácil que copiar la moda de adultos.
          </p>
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado
            id="telas"
            volanta="Top 10 · Telas"
            titulo="Las 10 telas y materiales tendencia en 2027"
            texto="Gramajes y composiciones orientativos para pedir muestras: siempre confirmá con la ficha técnica del proveedor. La última columna dice qué tan fácil es conseguirla en América Latina."
          />
          <Tabla
            cabeza={["#", "Tela", "Composición", "Gramaje (g/m²)", "Para", "En América Latina"]}
            filas={TELAS.map((t) => [t.puesto, t.tela, t.composicion, t.gramaje, t.para, t.latam])}
            min={820}
          />
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado id="colores" volanta="Colores 2027" titulo="El color del año 2027 y las paletas de la temporada" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {COLOR_DEL_ANIO.map((c) => (
              <div key={c.nombre} className="overflow-hidden rounded-3xl border border-border bg-card">
                <div className="h-28" style={{ background: c.hex }} aria-hidden />
                <div className="p-5">
                  <p className="text-2xl font-black">{c.nombre}</p>
                  <p className="font-semibold tabular-nums text-primary">{c.codigo}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{c.quien}</p>
                </div>
              </div>
            ))}
          </div>
          <h3 className="mt-10 text-xl font-black">Paleta primavera-verano 2027 (WGSN y Coloro)</h3>
          <Muestras colores={PALETA_PV27} />
          <h3 className="mt-10 text-xl font-black">Paleta otoño-invierno 2027/2028 (WGSN y Coloro)</h3>
          <Muestras colores={PALETA_OI27} />
          <p className="mt-4 rounded-2xl border border-primary/40 bg-accent/40 p-4 text-sm">
            <strong>Cómo repartir los colores si sos una marca chica:</strong> 60 % básicos (negro, blanco, crudo, gris, azul
            marino), 30 % colores de tendencia (aqua, azul luminoso, verdes y tierras) y 10 % de prueba (naranja, rosa intenso,
            metalizados). Los colores en pantalla son aproximados: para teñir, pedí la muestra física con el código.
          </p>
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado id="estampados" volanta="Top 10 · Estampados" titulo="Estampados y texturas que vienen en 2027" />
          <Tabla cabeza={["#", "Estampado", "En qué prendas"]} filas={ESTAMPADOS.map((e) => [e.puesto, e.nombre, e.para])} min={480} />
          <p className="mt-3 text-sm text-muted-foreground">
            Para un taller chico, comprar telas lisas y estampar a pedido (DTF, sublimación o serigrafía según la tela y la
            cantidad) evita quedarse con rollos estampados sin vender.
          </p>
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado
            id="jean"
            volanta="Top 10 · Jean"
            titulo="Los jeans que se van a usar en 2027"
            texto="Vuelve el denim de algodón de construcción clásica, con poco o nada de elastano. Consejo para modelistas: una base para denim rígido y otra para elastizado; no uses la misma holgura en los dos."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Tabla cabeza={["#", "Tendencia", "Potencial"]} filas={DENIM.map((d) => [d.puesto, d.nombre, d.potencial])} min={380} />
            <Tabla cabeza={["Onzas", "Gramos por m²", "Uso"]} filas={ONZAS.map((o) => [o.oz, o.gm2, o.uso])} min={320} />
          </div>
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado
            id="deportiva"
            volanta="Top 10 · Deportiva y urbana"
            titulo="Ropa deportiva, athleisure y streetwear 2027"
            texto="Lo deportivo, lo casual y lo urbano se mezclan cada vez más: es la gran oportunidad de los talleres de tejido de punto."
          />
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            <Tabla cabeza={["#", "Tendencia", "Moldes"]} filas={DEPORTIVA.map((d) => [d.puesto, d.nombre, d.moldes])} min={420} />
            <Tabla cabeza={["Tela", "Gramaje", "Para"]} filas={TELAS_DEPORTIVAS.map((t) => [t.tela, t.gramaje, t.para])} min={420} />
          </div>
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado
            id="ferias"
            volanta="Agenda 2027"
            titulo="Ferias textiles y de moda de 2027"
            texto="Las marcadas con ✓ las confirmamos en la web oficial el 7 de diciembre de 2026; las otras, antes de viajar, confirmalas con el organizador."
          />
          <div className="mt-6 overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 text-left">Fecha 2027</th>
                  <th className="px-3 py-2 text-left">Feria</th>
                  <th className="px-3 py-2 text-left">País</th>
                  <th className="px-3 py-2 text-left">Qué hay</th>
                  <th className="px-3 py-2 text-left">Fecha</th>
                </tr>
              </thead>
              <tbody>
                {FERIAS_2027.map((f) => (
                  <tr key={f.evento} className="border-t border-border">
                    <td className="px-3 py-2 tabular-nums">{f.fecha}</td>
                    <th scope="row" className="px-3 py-2 text-left font-semibold">
                      {f.url ? (
                        <a href={f.url} target="_blank" rel="nofollow noopener" className="underline hover:text-primary">
                          {f.evento}
                        </a>
                      ) : (
                        f.evento
                      )}
                    </th>
                    <td className="px-3 py-2">{f.pais}</td>
                    <td className="px-3 py-2 text-muted-foreground">{f.que}</td>
                    <td className="px-3 py-2">{f.confirmada ? "✓ confirmada" : "a confirmar"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="pt-16">
          <Encabezado
            volanta="Ojo"
            titulo="Lo que se ve en la pasarela y no conviene copiar tal cual"
            texto="Mucha repercusión no siempre es mucha venta. Lo más inteligente para un taller chico es llevar el color, la silueta o un detalle de la tendencia a un molde que ya funciona."
          />
          <Tabla cabeza={["Tendencia", "El problema en el taller", "Mejor hacé esto"]} filas={NO_COPIAR.map((n) => [n.tendencia, n.problema, n.mejor])} min={560} />
        </section>

        <section className="scroll-mt-32 pt-16">
          <Encabezado
            id="moldes"
            volanta="Para tener listos"
            titulo="Los 30 moldes con más futuro en 2027"
            texto="Si vas a preparar la temporada, estas son las bases que más se repiten en las tendencias. En el hemisferio sur, lo ideal es tenerlas probadas en el primer semestre de 2027."
          />
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {([
              ["Mujer", MOLDES_2027.mujer],
              ["Hombre", MOLDES_2027.hombre],
              ["Niños", MOLDES_2027.ninos],
            ] as const).map(([titulo, lista]) => (
              <div key={titulo} className="rounded-2xl border border-border bg-card p-5">
                <p className="font-black">{titulo}</p>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
                  {lista.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={enlaceT2027("https://modeltex.com.ar/", "moldes-2027")}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ver moldes industriales en modeltex.com.ar
            </a>
            <Link
              href={MAQUINAS_URL}
              className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary"
            >
              Las mejores máquinas industriales →
            </Link>
          </div>
        </section>

        <section id="preguntas" className="scroll-mt-32 pt-16">
          <Encabezado volanta="Preguntas frecuentes" titulo="Respuestas rápidas sobre las tendencias 2027" />
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {T2027_FAQS.map((f) => (
              <details key={f.pregunta} className="rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-bold">{f.pregunta}</summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.respuesta}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="pt-16">
          <p className="text-xs text-muted-foreground">
            <strong>Fuentes: </strong>
            {FUENTES_T2027.map((f, i) => (
              <span key={f.nombre}>
                {i > 0 && " · "}
                <a href={f.url} target="_blank" rel="nofollow noopener" className="underline hover:text-primary">
                  {f.nombre}
                </a>
              </span>
            ))}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            <strong>Nota metodológica:</strong> {NOTA_T2027}{" "}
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
