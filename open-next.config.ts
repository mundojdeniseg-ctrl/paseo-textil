// Configuración de OpenNext para publicar Paseo Textil en Cloudflare Workers
// (06/12/2026, migración desde Vercel). Todas las páginas son dinámicas, así
// que no se usa caché incremental en R2.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({});
