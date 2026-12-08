"use client";

import Link from "next/link";
import { ChevronRight, Settings2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import type { DB } from "@/lib/data/types";
import { carreraItem, materiasQueRinde } from "@/lib/programa/carrera";
import { casesForMateria } from "@/lib/programa/match";

/** Modo general: las materias que rinde, con sus casos y un acceso directo a cada una. */
export function TusMaterias({ db }: { db: DB }) {
  const carrera = db.profile.carrera;
  if (!carrera) return null;
  const played = new Set(db.case_attempts.map((a) => a.case_id));
  const materias = materiasQueRinde(carrera);
  const sinContenido = carrera.rinde.filter((id) => !materias.some((m) => m.id === id)).map((id) => carreraItem(id)?.name).filter(Boolean);

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-lg font-semibold">Lo que rendís</h2>
        <Link href="/inicio" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
          <Settings2 aria-hidden className="size-4" /> Cambiar materias
        </Link>
      </div>
      {materias.length === 0 && sinContenido.length === 0 ? (
        <p className="text-sm text-muted">Todavía no marcaste qué estás rindiendo.</p>
      ) : (
        <ul className="grid gap-2 desk:grid-cols-2">
          {materias.map((m) => {
            const cases = m.match.all ? null : casesForMateria(m);
            const solved = cases?.filter((c) => played.has(c.id)).length ?? 0;
            return (
              <li key={m.id}>
                <Link href={`/programa/materia/${m.id}`} className="flex min-h-14 items-center justify-between gap-3 rounded-btn border border-line bg-surface px-4 py-2.5 hover:bg-sunken">
                  <span className="min-w-0">
                    <span className="block font-semibold">{m.name}</span>
                    <span className="block text-xs text-muted">
                      {m.unidades.length} unidades · {cases ? `${solved}/${cases.length} casos` : "se integra en todos los casos"}
                    </span>
                  </span>
                  <ChevronRight aria-hidden className="size-4 shrink-0 text-muted" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      {sinContenido.length > 0 && <p className="text-xs text-muted">Sin contenido propio todavía: {sinContenido.join(" · ")}.</p>}
    </Card>
  );
}
