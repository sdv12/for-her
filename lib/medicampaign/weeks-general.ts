/*
 * Modo general: la campaña usa las semanas del Plan Maestro que tocan las materias que el alumno rinde,
 * una detrás de otra desde el lunes en que eligió sus materias (sin las fechas ni la pausa de fin de año del plan original).
 * Si ninguna semana coincide (o todavía no eligió), van todas.
 */

import { addDays, format, parseISO, startOfWeek } from "date-fns";
import { carreraItem } from "@/lib/programa/carrera";
import type { McWeek } from "./types";

const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();

/** Nombres del Plan Maestro que no coinciden con el nombre ni los alias de la materia. */
const EXTRA: Record<string, string[]> = {
  "otra-clinica-neurologica": ["Neurología"],
};

/** Todos los nombres con los que el Plan Maestro puede nombrar a esta materia. */
export function namesFor(id: string): string[] {
  const it = carreraItem(id);
  if (!it) return [];
  return [it.name, ...(it.materia ? [it.materia.name, it.materia.official, ...it.materia.aliases] : []), ...(EXTRA[id] ?? [])].map(fold);
}

export function mondayOf(date: string): string {
  return format(startOfWeek(parseISO(date), { weekStartsOn: 1 }), "yyyy-MM-dd");
}

export function weeksFor(all: McWeek[], carrera: { rinde: string[]; desde?: string } | undefined, fallbackStart: string): McWeek[] {
  const names = new Set((carrera?.rinde ?? []).flatMap(namesFor));
  const picked = all.filter((w) => w.materias_activas.some((m) => names.has(fold(m))));
  const list = picked.length ? picked : all;
  const start = parseISO(mondayOf(carrera?.desde ?? fallbackStart));
  return list.map((w, i) => {
    const from = addDays(start, 7 * i);
    return { ...w, date_from: format(from, "yyyy-MM-dd"), date_to: format(addDays(from, 4), "yyyy-MM-dd") };
  });
}
