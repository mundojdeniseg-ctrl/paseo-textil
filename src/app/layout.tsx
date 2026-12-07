import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Toaster } from "@/components/ui/sonner";
import { CompareTray } from "@/components/compare-tray";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { organizationJsonLd, websiteJsonLd, jsonLdScript, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_TITLE = "Paseo Textil — anuncios y feria virtual textil argentina";
const SITE_DESCRIPTION =
  "Publicá, cotizá y conectá con talleres, proveedores y fabricantes textiles de todo el país. Gratis y sin vueltas.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Paseo Textil",
    locale: "es_AR",
    type: "website",
  },
  // Sin título ni descripción acá: si estuvieran, TODAS las páginas mostrarían en X/Twitter
  // los de la portada. X toma og:title y og:description de cada página. La imagen la ponen
  // los archivos opengraph-image.png / twitter-image.png de cada ruta
  // (scripts/imagenes-compartir.py).
  twitter: {
    card: "summary_large_image",
  },
  // Vista previa grande de imágenes y fragmentos sin recortar (Google Discover y respuestas de IA).
  // Sin index/follow a propósito: así no choca con el noindex de la 404 ni con el de las páginas privadas.
  robots: {
    googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  // Bing Webmaster: el código es de la cuenta de Denis, el mismo en todos sus
  // sitios (PROCESO-COMPLETO.md, A3). No borrarlo.
  // Yandex Webmaster (06/12/2026): también hay un TXT en el DNS. No borrar.
  verification: {
    yandex: "c751b1bdf9f9a17f",
    other: { "msvalidate.01": "4694A35ADC0D1D2B1460E91D32E002AB" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-16 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(organizationJsonLd())} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(websiteJsonLd())} />
        <SiteHeader />
        <main className="flex-1 flex flex-col">{children}</main>
        <SiteFooter />
        <CompareTray />
        <MobileBottomNav />
        <Toaster />
      </body>
    </html>
  );
}
