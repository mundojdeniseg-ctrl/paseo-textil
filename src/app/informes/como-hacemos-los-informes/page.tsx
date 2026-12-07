import Link from "next/link";
import { Migas } from "@/components/migas";
import { jsonLdScript, SITE_NAME, SITE_URL } from "@/lib/seo";

const RUTA = "/informes/como-hacemos-los-informes";
const FECHA = "2026-12-07";

export const metadata = {
  title: "Cómo hacemos los informes de Paseo Textil",
  description:
    "De dónde salen los rankings y las cifras de Paseo Textil: qué busca la gente, investigación con decenas de fuentes, comprobación una por una, nivel de confiabilidad y correcciones.",
  alternates: { canonical: RUTA },
  openGraph: {
    title: "Cómo hacemos los informes de Paseo Textil",
    description: "Método, fuentes, confiabilidad y correcciones de nuestros rankings del rubro textil.",
    url: `${SITE_URL}${RUTA}`,
    type: "article",
  },
};

const PASOS = [
  {
    titulo: "Partimos de lo que la gente pregunta",
    texto:
      "Cada informe nace de una búsqueda real: miramos qué escribe en Google la gente del rubro textil en español (por ejemplo «mercado de ropa más grande de Latinoamérica» o «mejor programa de patronaje») y armamos el informe para responder esa pregunta.",
  },
  {
    titulo: "Investigamos con decenas de fuentes",
    texto:
      "Usamos herramientas de investigación con inteligencia artificial que leen decenas de fuentes públicas: organismos oficiales, cámaras y asociaciones, estudios académicos, medios del sector y las páginas de cada empresa. Cada dato tiene que venir con su fuente.",
  },
  {
    titulo: "Comprobamos una por una",
    texto:
      "Abrimos cada enlace antes de publicarlo: si no abre, se saca. Las cifras más importantes se controlan contra el texto original de la fuente, y si no coinciden se corrigen o se publican como lo que son (una estimación, una meta o un dicho, no un dato).",
  },
  {
    titulo: "Decimos qué tan firme es cada número",
    texto:
      "No es lo mismo un dato oficial que lo que declara una asociación de comerciantes. Por eso cada cifra lleva su año, de dónde sale, cómo se calculó y un nivel de confiabilidad.",
  },
  {
    titulo: "Pasamos todo a la misma moneda",
    texto:
      "Para comparar, las monedas se pasan a dólares con el cambio medio del año del dato, publicado por organismos oficiales (la Reserva Federal o el IRS de Estados Unidos y los bancos centrales).",
  },
  {
    titulo: "Corregimos a la vista",
    texto:
      "Si encontramos un error, o alguien nos avisa, lo corregimos y lo anotamos abajo, con la fecha. Los informes llevan la fecha de su última actualización.",
  },
];

const NIVELES = [
  { nivel: "Alta", texto: "Dato oficial o registro público (gobierno, aduana, censo) del año indicado." },
  { nivel: "Media-alta", texto: "Dato publicado por un organismo o un medio confiable, que no separa del todo lo que se mide." },
  { nivel: "Media", texto: "Estimación del sector (cámara, asociación, estudio privado) con método conocido." },
  { nivel: "Media-baja", texto: "Estimación de comerciantes o empresarios, o dos fuentes que no coinciden." },
  { nivel: "Baja", texto: "Cálculo a partir de supuestos, dato viejo o declaración sin respaldo. Sirve como referencia, no como medida." },
];

const CORRECCIONES = [
  {
    fecha: "2026-12-07",
    informe: "Las ferias de ropa más grandes del mundo",
    texto: "La clausura de La Salada y su reapertura cobrando solo con medios bancarizados fueron en junio de 2025, no en 2026.",
  },
  {
    fecha: "2026-12-07",
    informe: "Las ferias de ropa más grandes del mundo",
    texto: "Los R$ 7.400 millones atribuidos al Moda Center son el movimiento formal de todo el municipio de Santa Cruz do Capibaribe, no del centro solo.",
  },
];

function jsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "Cómo hacemos los informes de Paseo Textil",
    url: `${SITE_URL}${RUTA}`,
    inLanguage: "es",
    dateModified: FECHA,
    about: { "@type": "Thing", name: "Método de los informes y rankings del rubro textil" },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };
}

export default function ComoHacemosLosInformesPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16">
      <Migas
        items={[
          { nombre: "Informes", ruta: "/informes" },
          { nombre: "Cómo hacemos los informes", ruta: RUTA },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd())} />

      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Método</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Cómo hacemos los informes de Paseo Textil</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Los informes de Paseo Textil son rankings y comparativas para la gente que trabaja en el rubro textil: talleres,
        marcas, modelistas, proveedores y estudiantes. Esto es lo que hacemos para que cada número se pueda creer y
        controlar.
      </p>

      <ol className="mt-10 space-y-4">
        {PASOS.map((p, i) => (
          <li key={p.titulo} className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm font-black text-primary">{String(i + 1).padStart(2, "0")}</p>
            <h2 className="mt-1 text-lg font-black">{p.titulo}</h2>
            <p className="mt-1 text-muted-foreground">{p.texto}</p>
          </li>
        ))}
      </ol>

      <h2 className="mt-14 text-2xl font-black tracking-tight">Qué quiere decir cada nivel de confiabilidad</h2>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead className="bg-muted/60 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2 text-left">Nivel</th>
              <th className="px-3 py-2 text-left">Qué significa</th>
            </tr>
          </thead>
          <tbody>
            {NIVELES.map((n) => (
              <tr key={n.nivel} className="border-t border-border">
                <th scope="row" className="px-3 py-2 text-left font-semibold">
                  {n.nivel}
                </th>
                <td className="px-3 py-2 text-muted-foreground">{n.texto}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 className="mt-14 text-2xl font-black tracking-tight">Correcciones</h2>
      <ul className="mt-4 space-y-3">
        {CORRECCIONES.map((c) => (
          <li key={c.texto} className="rounded-2xl border border-border bg-card p-4 text-sm">
            <p className="text-xs font-semibold text-muted-foreground">
              <time dateTime={c.fecha}>{c.fecha.split("-").reverse().join("/")}</time> · {c.informe}
            </p>
            <p className="mt-1">{c.texto}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 rounded-3xl border border-primary/40 bg-accent/40 p-6">
        <p className="font-black">¿Encontraste un error o tenés un dato mejor?</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Escribinos desde el centro de ayuda con el enlace a la fuente y lo revisamos.
        </p>
        <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/ayuda" className="text-primary underline">
            Ir al centro de ayuda →
          </Link>
          <Link href="/informes" className="text-primary underline">
            Ver todos los informes →
          </Link>
        </div>
      </div>
    </div>
  );
}
