"use client";

import { useState } from "react";
import { CRITERIOS, PLATAFORMAS, puestoDe, totalDe } from "@/lib/content/informe-cad-2026";
import { EnlacesMarca } from "@/components/informe-cad/enlaces-marca";

const SERIES = [
  { etiqueta: "Programa A", color: "oklch(0.52 0.1 75)", relleno: "oklch(0.52 0.1 75 / 0.18)", inicial: "texia" },
  { etiqueta: "Programa B", color: "oklch(0.52 0.09 180)", relleno: "oklch(0.52 0.09 180 / 0.14)", inicial: "audaces" },
  { etiqueta: "Programa C", color: "oklch(0.4 0.03 260)", relleno: "oklch(0.4 0.03 260 / 0.12)", inicial: "clo" },
];

const TAM = 360;
const CENTRO = TAM / 2;
const RADIO = 118;

function punto(i: number, fraccion: number) {
  const angulo = -Math.PI / 2 + (i * 2 * Math.PI) / CRITERIOS.length;
  return [CENTRO + Math.cos(angulo) * RADIO * fraccion, CENTRO + Math.sin(angulo) * RADIO * fraccion] as const;
}

export function RadarComparator() {
  const [ids, setIds] = useState(SERIES.map((s) => s.inicial));
  const elegidas = ids.map((id) => PLATAFORMAS.find((p) => p.id === id) ?? PLATAFORMAS[0]);

  return (
    <div className="rounded-3xl border border-border bg-card p-4 sm:p-6">
      <div className="grid gap-3 md:grid-cols-3">
        {SERIES.map((s, i) => (
          <label key={s.etiqueta} className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider" style={{ color: s.color }}>
            {s.etiqueta}
            <select
              value={ids[i]}
              onChange={(e) => setIds((prev) => prev.map((v, j) => (j === i ? e.target.value : v)))}
              className="h-10 rounded-xl border-2 bg-background px-3 text-sm font-normal normal-case tracking-normal text-foreground"
              style={{ borderColor: s.color }}
            >
              {PLATAFORMAS.map((p) => (
                <option key={p.id} value={p.id}>
                  #{puestoDe(p.id)} {p.nombre} ({totalDe(p)}/100)
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <div className="mt-5 grid items-center gap-6 lg:grid-cols-[minmax(0,480px)_1fr]">
        <figure>
          <svg viewBox={`-95 -5 ${TAM + 190} ${TAM + 10}`} className="mx-auto w-full max-w-[480px]" role="img" aria-label="Gráfico de radar con los 7 criterios del informe">
            {[0.25, 0.5, 0.75, 1].map((f) => (
              <polygon
                key={f}
                points={CRITERIOS.map((_, i) => punto(i, f).join(",")).join(" ")}
                fill="none"
                stroke="var(--border)"
                strokeWidth={1}
              />
            ))}
            {CRITERIOS.map((c, i) => {
              const [x, y] = punto(i, 1);
              const [tx, ty] = punto(i, 1.24);
              return (
                <g key={c.id}>
                  <line x1={CENTRO} y1={CENTRO} x2={x} y2={y} stroke="var(--border)" strokeWidth={1} />
                  <text
                    x={tx}
                    y={ty}
                    textAnchor={Math.abs(tx - CENTRO) < 10 ? "middle" : tx > CENTRO ? "start" : "end"}
                    dominantBaseline="middle"
                    fontSize={10}
                    fontWeight={600}
                    fill="var(--muted-foreground)"
                  >
                    {c.codigo} {c.corto}
                  </text>
                </g>
              );
            })}
            {elegidas
              .map((p, s) => ({ p, s }))
              .reverse()
              .map(({ p, s }) => (
                <polygon
                  key={`${s}-${p.id}`}
                  points={CRITERIOS.map((c, i) => punto(i, p.puntos[c.id] / c.max).join(",")).join(" ")}
                  fill={SERIES[s].relleno}
                  stroke={SERIES[s].color}
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
              ))}
          </svg>
          <figcaption className="mt-2 flex flex-wrap justify-center gap-3 text-xs">
            {elegidas.map((p, s) => (
              <span key={s} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm" style={{ background: SERIES[s].color }} />
                {p.nombre} ({totalDe(p)})
              </span>
            ))}
          </figcaption>
        </figure>

        <div className="space-y-3">
          {elegidas.map((p, s) => (
            <div key={s} className="rounded-2xl border-2 bg-background p-4" style={{ borderColor: SERIES[s].color }}>
              <div className="flex items-start justify-between gap-2">
                <p className="font-bold">
                  #{puestoDe(p.id)} {p.nombre}
                </p>
                <span className="rounded-full border border-border px-2 py-0.5 text-xs font-bold">{totalDe(p)} / 100</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{p.resumen ?? p.tipo}</p>
              <p className="mt-2 text-xs">
                <span className="font-semibold">Modelo:</span> {p.modelo}
              </p>
              <EnlacesMarca ids={[p.id]} contenido="radar" className="mt-2" />
            </div>
          ))}

          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-xs">
              <thead className="bg-muted/60 text-muted-foreground">
                <tr>
                  <th className="px-2 py-1.5 text-left">Criterio</th>
                  {elegidas.map((p, s) => (
                    <th key={s} className="px-2 py-1.5 text-center" style={{ color: SERIES[s].color }}>
                      {p.nombre}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CRITERIOS.map((c) => {
                  const mejor = Math.max(...elegidas.map((p) => p.puntos[c.id]));
                  return (
                    <tr key={c.id} className="border-t border-border">
                      <td className="px-2 py-1.5">
                        {c.codigo} · {c.corto} <span className="text-muted-foreground">/{c.max}</span>
                      </td>
                      {elegidas.map((p, s) => (
                        <td key={s} className={`px-2 py-1.5 text-center tabular-nums ${p.puntos[c.id] === mejor ? "font-black" : ""}`}>
                          {p.puntos[c.id]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
