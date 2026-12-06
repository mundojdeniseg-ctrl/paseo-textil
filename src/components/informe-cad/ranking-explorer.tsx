"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  CRITERIOS,
  PLATAFORMAS,
  SEGMENTOS,
  enlaceTexia,
  puestoDe,
  totalDe,
  type CriterioId,
  type Plataforma,
  type Segmento,
} from "@/lib/content/informe-cad-2026";

type Orden = "total" | CriterioId;

const COLOR_TEXIA = "var(--primary)";
const COLOR_RESTO = "oklch(0.55 0.08 185)";

function puntajeSegun(p: Plataforma, orden: Orden) {
  return orden === "total" ? totalDe(p) : p.puntos[orden];
}

function maximoSegun(orden: Orden) {
  return orden === "total" ? 100 : CRITERIOS.find((c) => c.id === orden)!.max;
}

export function RankingExplorer() {
  const [busqueda, setBusqueda] = useState("");
  const [segmento, setSegmento] = useState<Segmento | "todos">("todos");
  const [orden, setOrden] = useState<Orden>("total");
  const [elegida, setElegida] = useState("texia");

  const lista = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PLATAFORMAS.filter((p) => segmento === "todos" || p.segmento === segmento)
      .filter((p) => !q || `${p.nombre} ${p.tipo}`.toLowerCase().includes(q))
      .sort((a, b) => puntajeSegun(b, orden) - puntajeSegun(a, orden) || totalDe(b) - totalDe(a));
  }, [busqueda, segmento, orden]);

  const detalle = PLATAFORMAS.find((p) => p.id === elegida) ?? PLATAFORMAS[0];
  const maximo = maximoSegun(orden);
  const top = lista.slice(0, 10);

  return (
    <div className="rounded-3xl border border-border bg-card p-4 sm:p-6">
      <div className="grid gap-3 md:grid-cols-3">
        <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Buscar programa
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Ej.: TexIA, Audaces, CLO, Optitex…"
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm font-normal normal-case tracking-normal text-foreground outline-none focus:border-primary"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Filtrar por segmento
          <select
            value={segmento}
            onChange={(e) => setSegmento(e.target.value as Segmento | "todos")}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm font-normal normal-case tracking-normal text-foreground"
          >
            <option value="todos">Todos los segmentos (22 programas)</option>
            {SEGMENTOS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nombre}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Ordenar por
          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value as Orden)}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm font-normal normal-case tracking-normal text-foreground"
          >
            <option value="total">Puntaje total (0–100)</option>
            {CRITERIOS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.codigo} · {c.nombre} (máx. {c.max})
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
        {/* Gráfico de barras: primeros 10 según el filtro */}
        <div className="rounded-2xl border border-border bg-background p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-bold">Top 10 según filtro y orden</p>
              <p className="text-xs text-muted-foreground">Tocá una barra para ver la ficha del programa.</p>
            </div>
            <span className="rounded-full border border-border px-2.5 py-0.5 text-xs">{lista.length} resultados</span>
          </div>
          {top.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">Ningún programa coincide con la búsqueda.</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {top.map((p) => {
                const valor = puntajeSegun(p, orden);
                return (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => setElegida(p.id)}
                      className={cn(
                        "grid w-full grid-cols-[7.5rem_1fr_2.5rem] items-center gap-2 rounded-lg px-1 py-0.5 text-left text-xs transition-colors hover:bg-muted",
                        elegida === p.id && "bg-muted"
                      )}
                    >
                      <span className="truncate font-semibold">
                        #{puestoDe(p.id)} {p.nombre}
                      </span>
                      <span className="h-4 overflow-hidden rounded-full bg-muted">
                        <span
                          className="block h-full rounded-full"
                          style={{
                            width: `${(valor / maximo) * 100}%`,
                            background: p.id === "texia" ? COLOR_TEXIA : COLOR_RESTO,
                          }}
                        />
                      </span>
                      <span className="text-right font-bold tabular-nums">{valor}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Ficha del programa elegido */}
        <FichaPlataforma p={detalle} />
      </div>

      {/* Tabla completa */}
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="bg-muted/60 text-xs text-muted-foreground">
            <tr>
              <th className="sticky left-0 bg-muted px-3 py-2 text-left">Programa</th>
              {CRITERIOS.map((c) => (
                <th key={c.id} className="px-2 py-2 text-center" title={c.nombre}>
                  {c.codigo}
                  <span className="block font-normal">/{c.max}</span>
                </th>
              ))}
              <th className="px-2 py-2 text-center">Total</th>
              <th className="px-3 py-2 text-left">Modelo comercial (2026)</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((p) => (
              <tr
                key={p.id}
                onClick={() => setElegida(p.id)}
                className={cn(
                  "cursor-pointer border-t border-border transition-colors hover:bg-muted/50",
                  p.id === "texia" && "bg-accent/40",
                  elegida === p.id && "outline outline-2 -outline-offset-2 outline-primary"
                )}
              >
                <td className="sticky left-0 bg-card px-3 py-2">
                  <span className="font-bold">
                    #{puestoDe(p.id)} {p.nombre}
                  </span>
                  <span className="block text-xs text-muted-foreground">{p.tipo}</span>
                  {p.web && (
                    <a
                      href={p.id === "texia" ? enlaceTexia("/", "tabla-ranking") : p.web}
                      target="_blank"
                      rel={p.id === "texia" ? "noopener" : "nofollow noopener"}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      {p.web.replace(/^https?:\/\/(www\.)?/, "")} ↗
                    </a>
                  )}
                </td>
                {CRITERIOS.map((c) => (
                  <td key={c.id} className="px-2 py-2 text-center tabular-nums">
                    {p.puntos[c.id]}
                  </td>
                ))}
                <td className={cn("px-2 py-2 text-center font-black tabular-nums", p.id === "texia" && "text-primary")}>
                  {totalDe(p)}
                </td>
                <td className="px-3 py-2 text-xs text-muted-foreground">{p.modelo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FichaPlataforma({ p }: { p: Plataforma }) {
  const total = totalDe(p);
  const mejor = [...CRITERIOS].sort((a, b) => p.puntos[b.id] / b.max - p.puntos[a.id] / a.max)[0];
  const peor = [...CRITERIOS].sort((a, b) => p.puntos[a.id] / a.max - p.puntos[b.id] / b.max)[0];
  const esTexia = p.id === "texia";

  return (
    <div className={cn("rounded-2xl border p-4", esTexia ? "border-primary/50 bg-accent/40" : "border-border bg-background")}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-bold text-primary-foreground">
            Puesto #{puestoDe(p.id)}
          </span>
          <p className="mt-2 text-xl font-black">{p.nombre}</p>
          <p className="text-xs text-muted-foreground">{p.tipo}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-black text-primary">
            {total}
            <span className="text-sm font-semibold text-muted-foreground">/100</span>
          </p>
          <p className="max-w-[11rem] text-[11px] text-muted-foreground">{p.modelo}</p>
        </div>
      </div>

      {p.resumen && <p className="mt-3 text-sm">{p.resumen}</p>}

      {(p.origen || p.ia) && (
        <dl className="mt-3 grid gap-1 rounded-xl bg-muted/50 p-3 text-xs">
          {p.origen && (
            <div>
              <dt className="inline font-semibold">Origen: </dt>
              <dd className="inline text-muted-foreground">{p.origen}</dd>
            </div>
          )}
          {p.ia && (
            <div>
              <dt className="inline font-semibold">IA y automatización: </dt>
              <dd className="inline text-muted-foreground">{p.ia}</dd>
            </div>
          )}
        </dl>
      )}

      {esTexia ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <a
            href={enlaceTexia("/contacto?motivo=ventas", "ficha-ranking")}
            target="_blank"
            rel="noopener"
            className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground"
          >
            Pedí tu demostración
          </a>
          <a
            href={enlaceTexia("/", "ficha-ranking")}
            target="_blank"
            rel="noopener"
            className="rounded-full border border-border bg-background px-4 py-1.5 text-xs font-semibold"
          >
            Sitio oficial: tex-ia.com ↗
          </a>
        </div>
      ) : p.web ? (
        <a
          href={p.web}
          target="_blank"
          rel="nofollow noopener"
          className="mt-3 inline-block text-xs font-semibold text-primary underline"
        >
          Sitio oficial: {p.web.replace(/^https?:\/\/(www\.)?/, "")} ↗
        </a>
      ) : (
        <p className="mt-3 text-xs text-muted-foreground">Sin sitio oficial propio en funcionamiento.</p>
      )}

      <ul className="mt-4 space-y-2">
        {CRITERIOS.map((c) => (
          <li key={c.id} className="text-xs">
            <div className="flex justify-between">
              <span>
                {c.codigo} · {c.corto}
              </span>
              <span className="font-semibold tabular-nums">
                {p.puntos[c.id]}/{c.max}
              </span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(p.puntos[c.id] / c.max) * 100}%`,
                  background: esTexia ? COLOR_TEXIA : COLOR_RESTO,
                }}
              />
            </div>
          </li>
        ))}
      </ul>

      {p.fortalezas ? (
        <div className="mt-4 text-xs">
          <p className="font-bold">Fortalezas clave</p>
          <ul className="mt-1 space-y-1">
            {p.fortalezas.map((f) => (
              <li key={f}>• {f}</li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-4 text-xs text-muted-foreground">
          <span className="font-semibold text-foreground">Lectura rápida:</span> su punto más fuerte es {mejor.codigo}{" "}
          {mejor.nombre.toLowerCase()} ({p.puntos[mejor.id]}/{mejor.max}) y el más débil, {peor.codigo}{" "}
          {peor.nombre.toLowerCase()} ({p.puntos[peor.id]}/{peor.max}).
        </p>
      )}

      {p.limites && (
        <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-950">
          <span className="font-bold">Límite:</span> {p.limites}
        </p>
      )}
    </div>
  );
}
