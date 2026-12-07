import type { MetadataRoute } from "next";
import { getCategories, getListings } from "@/lib/data/listings";
import { BLOG_POSTS } from "@/lib/content/blog-posts";
import { INFORME_FECHA, INFORME_URL } from "@/lib/content/informe-cad-2026";
import { MOLDERIA_FECHA, MOLDERIA_URL } from "@/lib/content/informe-molderia-2026";
import { FERIAS_FECHA, FERIAS_URL } from "@/lib/content/informe-ferias-2026";
import { AMERICA_FECHA, AMERICA_URL } from "@/lib/content/informe-ferias-america-2026";
import { MAQUINAS_FECHA, MAQUINAS_URL } from "@/lib/content/informe-maquinas-2026";
import { T2027_FECHA, T2027_URL, TENDENCIAS_URL } from "@/lib/content/tendencias-2027";
import { SITE_URL } from "@/lib/seo";

// Sitemap honesto (receta H1-5 de SEO REAL): solo páginas indexables, en el
// dominio canónico (www), con lastmod solo cuando la fecha es real y sin
// priority ni changefreq (Google los ignora).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fijas: MetadataRoute.Sitemap = [
    { url: SITE_URL },
    { url: `${SITE_URL}/anuncios` },
    { url: `${SITE_URL}/muro` },
    { url: `${SITE_URL}/publicar` },
    { url: `${SITE_URL}/informes`, lastModified: new Date(AMERICA_FECHA) },
    { url: `${SITE_URL}${INFORME_URL}`, lastModified: new Date(INFORME_FECHA) },
    { url: `${SITE_URL}${MOLDERIA_URL}`, lastModified: new Date(MOLDERIA_FECHA) },
    { url: `${SITE_URL}${FERIAS_URL}`, lastModified: new Date(FERIAS_FECHA) },
    { url: `${SITE_URL}${AMERICA_URL}`, lastModified: new Date(AMERICA_FECHA) },
    { url: `${SITE_URL}${MAQUINAS_URL}`, lastModified: new Date(MAQUINAS_FECHA) },
    { url: `${SITE_URL}/informes/como-hacemos-los-informes`, lastModified: new Date("2026-12-07") },
    { url: `${SITE_URL}${TENDENCIAS_URL}`, lastModified: new Date(T2027_FECHA) },
    { url: `${SITE_URL}${T2027_URL}`, lastModified: new Date(T2027_FECHA) },
    { url: `${SITE_URL}/blog` },
    ...BLOG_POSTS.map((p) => ({ url: `${SITE_URL}/blog/${p.slug}` })),
    { url: `${SITE_URL}/ayuda` },
    { url: `${SITE_URL}/cuenta/registrarse` },
    { url: `${SITE_URL}/legales/terminos` },
    { url: `${SITE_URL}/legales/privacidad` },
  ];

  // Si Supabase no responde (red caida, timeout), que se pierdan los
  // anuncios del sitemap y no el sitemap entero -- las rutas fijas no
  // dependen de la base. OJO: Next.js usa una excepcion interna con
  // digest "DYNAMIC_SERVER_USAGE" para marcar esta ruta como dinamica
  // (porque getListings usa cookies()) -- esa hay que dejarla pasar, no es
  // un error real.
  try {
    const [listings, categories] = await Promise.all([getListings(), getCategories()]);
    // Solo categorías con anuncios: una categoría vacía es una página pobre.
    const conAnuncios = new Set(listings.map((l) => l.category?.slug).filter(Boolean));
    const categorias: MetadataRoute.Sitemap = categories.filter((c) => conAnuncios.has(c.slug)).map((c) => ({
      url: `${SITE_URL}/anuncios?categoria=${c.slug}`,
    }));
    const anuncios: MetadataRoute.Sitemap = listings.map((listing) => ({
      url: `${SITE_URL}/anuncios/${listing.id}`,
      lastModified: new Date(listing.createdAt),
    }));
    // Fichas públicas de los negocios que tienen anuncios activos.
    const vendedores = [...new Set(listings.map((l) => l.userId).filter((id): id is string => Boolean(id)))];
    const negocios: MetadataRoute.Sitemap = vendedores.map((id) => ({ url: `${SITE_URL}/usuarios/${id}` }));
    return [...fijas, ...categorias, ...anuncios, ...negocios];
  } catch (error) {
    if (error instanceof Error && "digest" in error && error.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    console.error("sitemap: no se pudieron cargar los anuncios:", error);
    return fijas;
  }
}
