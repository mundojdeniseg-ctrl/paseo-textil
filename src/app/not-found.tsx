import Link from "next/link";

// 404 propio con salidas útiles. El estado 404 y el noindex los pone Next.js
// solo (receta H1-4 de SEO REAL); not-found no admite metadata propia.
export default function NoEncontrada() {
  return (
    <div className="mx-auto w-full max-w-xl px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Error 404</p>
      <h1 className="mt-2 text-3xl font-black tracking-tight">Esta página no existe</h1>
      <p className="mt-3 text-muted-foreground">
        Puede que el anuncio se haya dado de baja o que la dirección esté mal escrita.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm font-semibold">
        <Link href="/anuncios" className="rounded-full bg-primary px-4 py-2 text-primary-foreground">
          Ver anuncios
        </Link>
        <Link href="/informes" className="rounded-full border border-border px-4 py-2">
          Informes
        </Link>
        <Link href="/" className="rounded-full border border-border px-4 py-2">
          Inicio
        </Link>
      </div>
    </div>
  );
}
