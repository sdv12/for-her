/*
 * La carrera completa por año (FCM-UNC): las materias troncales del Programa (con contenido) más las otras asignaturas del año
 * (solo nombre). Es lo que se elige en el inicio del modo general. Sin correlatividades: hasta tener la fuente oficial,
 * cada alumno marca lo suyo.
 */

import { getMateria, materiasByYear, OTRAS_MATERIAS } from "./materias";
import type { Materia, Year } from "./types";

export type CarreraItem = { id: string; name: string; year: Year; materia?: Materia };

const slug = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const CARRERA: Array<{ year: Year; items: CarreraItem[] }> = materiasByYear().map(({ year, materias }) => ({
  year,
  items: [...materias.map((m) => ({ id: m.id as string, name: m.name, year, materia: m })), ...OTRAS_MATERIAS[year].map((name) => ({ id: `otra-${slug(name)}`, name, year }))],
}));

const byId = new Map(CARRERA.flatMap((y) => y.items).map((i) => [i.id, i]));

export function carreraItem(id: string): CarreraItem | undefined {
  return byId.get(id);
}

export type EstadoMateria = "aprobada" | "rinde" | "pendiente";

export function estadoMateria(carrera: { aprobadas: string[]; rinde: string[] } | undefined, id: string): EstadoMateria | null {
  if (!carrera) return null;
  if (carrera.rinde.includes(id)) return "rinde";
  if (carrera.aprobadas.includes(id)) return "aprobada";
  return "pendiente";
}

/** Materias troncales (con contenido) que está rindiendo, en orden de la carrera. */
export function materiasQueRinde(carrera: { rinde: string[] } | undefined): Materia[] {
  return (carrera?.rinde ?? []).map((id) => getMateria(id)).filter((m): m is Materia => !!m);
}

/** Limpia la elección: ids conocidos, sin repetir, y lo que rinde no puede estar aprobado. */
export function normalizarCarrera(aprobadas: string[], rinde: string[]): { aprobadas: string[]; rinde: string[] } {
  const r = [...new Set(rinde)].filter((id) => byId.has(id));
  const a = [...new Set(aprobadas)].filter((id) => byId.has(id) && !r.includes(id));
  return { aprobadas: a, rinde: r };
}
