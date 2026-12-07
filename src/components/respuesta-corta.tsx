import Link from "next/link";

const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** «2026-12-07» → «7 de diciembre de 2026» (sin depender de la zona horaria del servidor). */
export function fechaLarga(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} de ${MESES[m - 1]} de ${a}`;
}

/**
 * Respuesta corta al principio de cada informe (AEO): la pregunta que la gente hace y la respuesta
 * directa en dos o tres frases, con la fecha de actualización a la vista y el enlace al método.
 * Es el párrafo que mejor toman Google (fragmento destacado), las respuestas de IA y los asistentes.
 */
export function RespuestaCorta({ pregunta, respuesta, fecha }: { pregunta: string; respuesta: string; fecha: string }) {
  return (
    <aside aria-label="Respuesta corta" className="mt-6 rounded-3xl border-l-4 border-primary bg-accent/40 p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-primary">Respuesta corta</p>
      <h2 className="mt-1 text-lg font-black sm:text-xl">{pregunta}</h2>
      <p className="mt-2 leading-relaxed">{respuesta}</p>
      <p className="mt-3 text-xs text-muted-foreground">
        Actualizado el <time dateTime={fecha}>{fechaLarga(fecha)}</time> ·{" "}
        <Link href="/informes/como-hacemos-los-informes" className="font-semibold text-primary underline">
          Cómo hacemos los informes
        </Link>
      </p>
    </aside>
  );
}
