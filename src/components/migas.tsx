import { jsonLdScript, SITE_URL } from "@/lib/seo";

type Miga = { nombre: string; ruta: string };

/**
 * Migas de pan para buscadores (BreadcrumbList, receta H1 de SEO REAL).
 * Siempre empieza en «Inicio»; cada item lleva su dirección absoluta en www.
 */
export function Migas({ items }: { items: Miga[] }) {
  const lista = [{ nombre: "Inicio", ruta: "/" }, ...items];
  const datos = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: lista.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.nombre,
      item: m.ruta === "/" ? SITE_URL : `${SITE_URL}${m.ruta}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(datos)} />;
}
