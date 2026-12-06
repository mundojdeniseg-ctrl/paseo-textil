import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// "/cuenta" a secas es el panel privado (redirige a /cuenta/ingresar si no
// hay sesion), pero como disallow matchea por prefijo bloquear ese solo path
// tambien tapaba /cuenta/ingresar y /cuenta/registrarse -- paginas publicas
// de conversion que conviene que se indexen. Por eso "/cuenta$".
const PRIVADAS = [
  "/cuenta$",
  "/cuenta/negocios",
  "/mensajes",
  "/mis-anuncios",
  "/guardados",
  "/admin",
  "/auth",
  "/anuncios/*/editar",
];

// Un robot usa SOLO el grupo más específico que lo nombra e ignora "*"
// (receta H1-10 de SEO REAL): por eso las rutas privadas se repiten en el
// grupo de los robots con nombre. Buscadores e IA, todos invitados.
const ROBOTS_CON_NOMBRE = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckAssistBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVADAS },
      { userAgent: ROBOTS_CON_NOMBRE, allow: "/", disallow: PRIVADAS },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
