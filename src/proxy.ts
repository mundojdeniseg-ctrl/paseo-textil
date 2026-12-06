import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export function proxy(request: NextRequest) {
  // http -> https con 301 (SEO REAL, receta H1). En Cloudflare el Worker
  // recibe la dirección tal cual la pidió el visitante; en localhost no se toca.
  const host = request.headers.get("host") ?? "";
  // PRUEBA_LOCAL=1 viene de .dev.vars (solo `npm run cf:servir`).
  const esLocal =
    host.startsWith("localhost") || host.startsWith("127.0.0.1") || process.env.PRUEBA_LOCAL === "1";
  const protocolo = request.headers.get("x-forwarded-proto") ?? request.nextUrl.protocol.replace(":", "");
  if (!esLocal && protocolo === "http") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }
  return updateSession(request);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp)$).*)"],
};
