"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { PERFILES } from "@/lib/content/informe-cad-2026";
import { EnlacesMarca } from "@/components/informe-cad/enlaces-marca";

export function ProfileGuide() {
  const [id, setId] = useState(PERFILES[0].id);
  const perfil = PERFILES.find((p) => p.id === id) ?? PERFILES[0];

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {PERFILES.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setId(p.id)}
            aria-pressed={id === p.id}
            className={cn(
              "rounded-2xl border p-3 text-left text-sm font-semibold transition-colors",
              id === p.id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary"
            )}
          >
            <span className="block text-xl" aria-hidden>
              {p.icono}
            </span>
            {p.nombre}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 rounded-3xl border border-border bg-card p-5 sm:p-6 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
            {perfil.icono} Perfil elegido
          </span>
          <p className="mt-3 text-lg font-black">{perfil.nombre}</p>
          <div className="mt-3 rounded-2xl border border-primary/40 bg-accent/50 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">Primera opción recomendada</p>
            <p className="font-bold">{perfil.primera}</p>
            <EnlacesMarca ids={perfil.idsPrimera} contenido="perfil" className="mt-2" />
          </div>
          <div className="mt-2 rounded-2xl border border-border bg-background p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Alternativa</p>
            <p className="font-bold">{perfil.alternativa}</p>
            <EnlacesMarca ids={perfil.idsAlternativa} contenido="perfil" className="mt-2" />
          </div>
        </div>
        <div className="rounded-2xl bg-muted/60 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Fundamento del estudio 2026
          </p>
          <p className="mt-2 leading-relaxed">{perfil.fundamento}</p>
        </div>
      </div>
    </div>
  );
}
