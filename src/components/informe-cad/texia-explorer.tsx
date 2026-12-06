"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  TEXIA_APPS,
  TEXIA_AUTOMATIZACIONES,
  TEXIA_CURSOS,
  TEXIA_LIMITES,
  TEXIA_FLUJO,
} from "@/lib/content/informe-cad-2026";

const PILARES = [
  { id: "flujo", nombre: "1. Flujo unificado (4 programas)" },
  { id: "auto", nombre: "2. 6 automatizaciones comerciales" },
  { id: "formacion", nombre: "3. Formación en IA y transparencia" },
] as const;

type PilarId = (typeof PILARES)[number]["id"];

export function TexiaExplorer() {
  const [pilar, setPilar] = useState<PilarId>("flujo");
  const [appId, setAppId] = useState(TEXIA_APPS[0].id);
  const app = TEXIA_APPS.find((a) => a.id === appId) ?? TEXIA_APPS[0];

  return (
    <div>
      <div role="tablist" aria-label="Pilares de TexIA Suite" className="flex flex-wrap gap-2">
        {PILARES.map((p) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={pilar === p.id}
            onClick={() => setPilar(p.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
              pilar === p.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:border-primary"
            )}
          >
            {p.nombre}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-3xl border border-border bg-card p-5 sm:p-7">
        {pilar === "flujo" && (
          <div>
            <h3 className="text-lg font-bold">Continuidad total sobre un mismo molde (cero recaptura de medidas)</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Tocá cada programa de la suite para ver qué hace con el archivo, sin transcribir tablas a mano.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {TEXIA_APPS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAppId(a.id)}
                  aria-pressed={appId === a.id}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-colors",
                    appId === a.id ? "border-primary bg-accent/60" : "border-border hover:border-primary"
                  )}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{a.etapa}</p>
                  <p className="mt-1 font-bold">{a.nombre}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{a.lema}</p>
                </button>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-border bg-background p-5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h4 className="font-bold">
                  {app.nombre} — {app.lema}
                </h4>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                  {app.etiqueta}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{app.descripcion}</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {app.funciones.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-primary" aria-hidden>
                      ✓
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h4 className="mt-7 text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Cómo viaja el molde entre los programas
            </h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {TEXIA_FLUJO.map((f) => (
                <div key={f.desde + f.hacia} className="rounded-xl border border-border p-3 text-sm">
                  <p className="font-semibold">
                    {f.desde} <span className="text-primary">→</span> {f.hacia}
                  </p>
                  <p className="mt-0.5 text-muted-foreground">{f.texto}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {pilar === "auto" && (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold">6 automatizaciones comerciales y operativas listas para usar</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  El equipo de TexIA las instala en 3 pasos sobre las herramientas que ya usa la empresa, sin
                  programar: se cuenta qué automatizar, se adapta al caso y queda funcionando sola.
                </p>
              </div>
              <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                C1: 19/20 · C2: 15/15
              </span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TEXIA_AUTOMATIZACIONES.map((a, i) => (
                <div key={a.nombre} className="rounded-2xl border border-border bg-background p-4">
                  <p className="text-2xl" aria-hidden>
                    {a.icono}
                  </p>
                  <p className="mt-2 font-bold">
                    {i + 1}. {a.nombre}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Resuelve:</span> {a.resuelve}
                  </p>
                  <ul className="mt-2 space-y-1 text-xs">
                    {a.incluye.map((x) => (
                      <li key={x} className="flex gap-1.5">
                        <span className="text-primary" aria-hidden>
                          •
                        </span>
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {pilar === "formacion" && (
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h3 className="text-lg font-bold">Formación aplicada en IA y recursos gratuitos en español</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                A diferencia de las suites corporativas con manuales cerrados en inglés o alemán, TexIA acompaña la
                herramienta con capacitación en el oficio textil y en automatización comercial con inteligencia
                artificial. Cada curso tiene 7 módulos y se aprende practicando con los programas.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {TEXIA_CURSOS.map((c) => (
                  <details key={c.nombre} className="group rounded-2xl border border-border bg-background p-4">
                    <summary className="cursor-pointer list-none font-bold">
                      <span className="text-primary">Curso</span> · {c.nombre}
                      <span className="ml-1 text-xs font-normal text-muted-foreground group-open:hidden">
                        (ver 7 módulos)
                      </span>
                    </summary>
                    <ol className="mt-2 list-decimal space-y-0.5 pl-5 text-xs text-muted-foreground">
                      {c.modulos.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ol>
                  </details>
                ))}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-accent/50 p-4">
                  <p className="text-2xl font-black text-primary">134 guías</p>
                  <p className="text-xs font-semibold">TexIA Aprende + glosario de 187 términos</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Repositorio gratuito en 12 temas (moldería, moldes por prenda, talles, escalado, tizado, telas,
                    confección, digital e IA), con capturas reales de los programas.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-accent/50 p-4">
                  <p className="text-2xl font-black text-primary">Libro</p>
                  <p className="text-xs font-semibold">«Moldería industrial argentina · Volumen 1»</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Escrito por Vittorio Toilé, fundador de TexIA, formado en Polimoda (2010-2014).
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-300/70 bg-amber-50 p-5 text-amber-950">
              <p className="font-bold">⚠ Limitaciones transparentes (por qué obtiene 96 y no 100)</p>
              <ul className="mt-3 space-y-3 text-sm">
                {TEXIA_LIMITES.map((l) => (
                  <li key={l.titulo}>
                    <span className="font-semibold">{l.titulo}:</span> {l.texto}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
