import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Igual que hacía Vercel: el dominio sin www manda a www (308), para no
  // perder lo que Google ya tiene indexado ni las direcciones de Supabase.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "paseotextil.com" }],
        destination: "https://www.paseotextil.com/:path*",
        permanent: true,
      },
    ];
  },
  experimental: {
    serverActions: {
      // Por defecto Next.js corta en 1MB. Una foto de celular real pesa
      // varios MB, y publicar/muro permiten hasta 8 archivos en un solo
      // envio -- 1MB rompia la subida en cualquier uso real (no en mis
      // pruebas, que usaban imagenes de 68 bytes).
      bodySizeLimit: "50mb",
    },
  },
};

export default nextConfig;
