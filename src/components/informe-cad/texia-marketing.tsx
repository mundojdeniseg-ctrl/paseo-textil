import { KAIROS, OBJECIONES, RAZONES_TEXIA, TEXIA_DRAFT, enlaceTexia } from "@/lib/content/informe-cad-2026";

const BOTON_PRINCIPAL =
  "inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90";
const BOTON_SECUNDARIO =
  "inline-flex items-center justify-center rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary";

/** Banda con los botones a TexIA (se repite en varias partes del informe). */
export function BandaTexia({ contenido, titulo, texto }: { contenido: string; titulo: string; texto: string }) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-primary/40 bg-accent/50 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div>
        <p className="font-black">{titulo}</p>
        <p className="text-sm text-muted-foreground">{texto}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-2">
        <a href={enlaceTexia("/contacto?motivo=ventas", contenido)} target="_blank" rel="noopener" className={BOTON_PRINCIPAL}>
          Pedí tu demostración
        </a>
        <a href={enlaceTexia("/", contenido)} target="_blank" rel="noopener" className={BOTON_SECUNDARIO}>
          Ir a tex-ia.com
        </a>
      </div>
    </div>
  );
}

/** TexIA Draft + Kairos: la novedad de la suite. */
export function NovedadDraft() {
  return (
    <div className="overflow-hidden rounded-3xl border-2 border-primary bg-card">
      <div className="flex flex-wrap items-center gap-2 bg-primary px-5 py-2.5 text-primary-foreground">
        <span className="rounded-full bg-primary-foreground/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
          {TEXIA_DRAFT.estado}
        </span>
        <span className="text-sm font-semibold">Lo nuevo de TexIA: moldes desde las medidas, con inteligencia artificial</span>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="text-3xl font-black tracking-tight">{TEXIA_DRAFT.nombre}</p>
          <p className="mt-1 text-lg font-semibold text-primary">{TEXIA_DRAFT.lema}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{TEXIA_DRAFT.presentacion}</p>

          <ol className="mt-5 grid gap-2 sm:grid-cols-2">
            {TEXIA_DRAFT.pasos.map((p, i) => (
              <li key={p.titulo} className="flex gap-3 rounded-2xl border border-border bg-background p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-black text-primary-foreground">
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-bold">{p.titulo}</span>
                  <span className="block text-xs text-muted-foreground">{p.texto}</span>
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {TEXIA_DRAFT.beneficios.map((b) => (
              <div key={b.titulo} className="rounded-2xl bg-accent/50 p-3">
                <p className="text-sm font-bold">✓ {b.titulo}</p>
                <p className="mt-0.5 text-xs text-muted-foreground">{b.texto}</p>
              </div>
            ))}
          </div>

          <a
            href={enlaceTexia("/contacto?motivo=ventas", "draft")}
            target="_blank"
            rel="noopener"
            className={`${BOTON_PRINCIPAL} mt-5`}
          >
            Quiero acceso a TexIA Draft
          </a>
        </div>

        <div className="rounded-2xl border border-border bg-background p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-lg font-black text-background">
              K
            </span>
            <div>
              <p className="text-lg font-black">{KAIROS.nombre}</p>
              <p className="text-xs text-muted-foreground">{KAIROS.rol}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{KAIROS.presentacion}</p>
          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Lo que le podés pedir
          </p>
          <ul className="mt-2 space-y-2">
            {KAIROS.pedidos.map((p) => (
              <li key={p.tema} className="rounded-xl bg-muted/60 p-3 text-sm">
                <span className="block text-xs font-bold text-primary">{p.tema}</span>
                {p.pedido}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/** 8 razones para elegir TexIA, con un ejemplo del día a día. */
export function RazonesTexia() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {RAZONES_TEXIA.map((r, i) => (
        <div key={r.titulo} className="flex flex-col rounded-2xl border border-border bg-card p-4">
          <span className="text-sm font-black text-primary">{String(i + 1).padStart(2, "0")}</span>
          <p className="mt-1 font-bold">{r.titulo}</p>
          <p className="mt-1 text-sm text-muted-foreground">{r.texto}</p>
          <p className="mt-3 border-t border-border pt-3 text-xs italic text-muted-foreground">En el día a día: {r.ejemplo}</p>
        </div>
      ))}
    </div>
  );
}

/** Dudas típicas antes de cambiar de programa, con respuestas honestas. */
export function ObjecionesTexia() {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {OBJECIONES.map((o) => (
        <div key={o.duda} className="rounded-2xl border border-border bg-card p-5">
          <p className="font-bold">“{o.duda}”</p>
          <p className="mt-2 text-sm text-muted-foreground">{o.respuesta}</p>
        </div>
      ))}
    </div>
  );
}

/** Accesos directos a los programas de TexIA. */
export function AccesosTexia() {
  const enlaces = [
    { ruta: "/texia-pattern", nombre: "TexIA Pattern", texto: "Moldería 2D y graduación" },
    { ruta: "/texia-marker", nombre: "TexIA Marker", texto: "Tizado y exportación" },
    { ruta: "/texia-fit-3d", nombre: "TexIA Fit 3D", texto: "Prueba virtual en 3D" },
    { ruta: "/texia-tech-pack", nombre: "TexIA Tech Pack", texto: "Ficha técnica" },
    { ruta: "/automatizaciones", nombre: "Automatizaciones", texto: "WhatsApp, cobro, A4 y más" },
    { ruta: "/cursos", nombre: "Cursos", texto: "Moldería, telas, confección e IA" },
    { ruta: "/aprende", nombre: "TexIA Aprende", texto: "134 guías gratuitas" },
    { ruta: "/contacto?motivo=ventas", nombre: "Demostración", texto: "Hablá con el equipo" },
  ];
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {enlaces.map((e) => (
        <a
          key={e.ruta}
          href={enlaceTexia(e.ruta, "accesos")}
          target="_blank"
          rel="noopener"
          className="rounded-2xl border border-border bg-card p-3 transition-colors hover:border-primary"
        >
          <span className="block text-sm font-bold">{e.nombre} ↗</span>
          <span className="block text-xs text-muted-foreground">{e.texto}</span>
        </a>
      ))}
    </div>
  );
}
