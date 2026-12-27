/*
 * Registro de expedientes: uno por campaña de MediQuest. Cada sección combina el texto escrito a mano
 * (lib/rpg/content) con los conceptos de la campaña que caen en ella; casos, integración, preguntas y bibliografía
 * se arman solos con las misiones, relaciones, errores típicos y fuentes del pack.
 */

import { getEje } from "@/lib/programa/ejes";
import { getMateria } from "@/lib/programa/materias";
import { PACKS, SOURCES } from "@/lib/mediquest/index";
import type { Concept, Mission, Misconception, Source } from "@/lib/mediquest/types";
import { MANUALES } from "./content";
import { DETECTIVES } from "./detective";
import { DUELOS } from "./duelo";
import { CASOS } from "./hospital";
import { FUENTES_RPG } from "./fuentes";
import { COMPETENCIAS, SECCION_DE_CATEGORIA, SECCIONES } from "./secciones";
import type { Chequeo, Competencia, PreguntaOral, Seccion, SeccionId } from "./types";

export type Enlace = { expediente: string; titulo: string; concepto: string };

export type SeccionResuelta = {
  id: SeccionId;
  manual: Seccion | null;
  conceptos: Concept[];
  misiones: Mission[];
  enlaces: Enlace[];
  errores: Array<Misconception & { concepto: string }>;
  fuentes: Source[];
};

export type Estado = "completo" | "en-desarrollo" | "base";

export type Expediente = {
  id: string;
  titulo: string;
  eje: string;
  ejeTitulo: string;
  materias: Array<{ id: string; nombre: string }>;
  resumen: string;
  estado: Estado;
  secciones: SeccionResuelta[];
  /** Secciones con algo para estudiar. */
  conContenido: number;
  /** Preguntas del tribunal (defensa oral). */
  oral: PreguntaOral[];
  chequeos: Record<Competencia, string[]>;
};

export const ESTADO_LABEL: Record<Estado, string> = { completo: "Expediente completo", "en-desarrollo": "En desarrollo", base: "Expediente base" };

export const FUENTES: Record<string, Source> = { ...SOURCES, ...FUENTES_RPG };

const CONCEPTO_PACK: Record<string, string> = Object.fromEntries(PACKS.flatMap((p) => p.concepts.map((c) => [c.id, p.campaign.id])));
const CONCEPTO: Record<string, Concept> = Object.fromEntries(PACKS.flatMap((p) => p.concepts.map((c) => [c.id, c])));

export type ChequeoUbicado = Chequeo & { expediente: string; seccion: SeccionId };
export const CHEQUEOS: Record<string, ChequeoUbicado> = {};
export const ORALES: Record<string, PreguntaOral & { expediente: string }> = {};

function construir(pack: (typeof PACKS)[number]): Expediente {
  const { campaign } = pack;
  const manual = MANUALES[campaign.id];
  const porSeccion = new Map<SeccionId, Concept[]>();
  for (const c of pack.concepts) {
    const s = SECCION_DE_CATEGORIA[c.category];
    porSeccion.set(s, [...(porSeccion.get(s) ?? []), c]);
  }

  const enlaces: Enlace[] = [];
  const vistos = new Set<string>();
  for (const c of pack.concepts)
    for (const r of c.related) {
      const otro = CONCEPTO_PACK[r.id];
      if (!otro || otro === campaign.id || vistos.has(r.id)) continue;
      vistos.add(r.id);
      const p = PACKS.find((x) => x.campaign.id === otro)!;
      enlaces.push({ expediente: otro, titulo: p.campaign.title, concepto: CONCEPTO[r.id].title });
    }
  for (const rel of manual?.relacionados ?? []) {
    const p = PACKS.find((x) => x.campaign.id === rel);
    if (p && !enlaces.some((e) => e.expediente === rel && e.concepto === "")) enlaces.push({ expediente: rel, titulo: p.campaign.title, concepto: "" });
  }

  const chequeos = Object.fromEntries(COMPETENCIAS.map((c) => [c.id, [] as string[]])) as Record<Competencia, string[]>;
  const secciones: SeccionResuelta[] = SECCIONES.map(({ id }) => {
    const m = manual?.secciones[id] ?? null;
    for (const b of m?.bloques ?? [])
      if (b.t === "chequeo") {
        chequeos[b.competencia].push(b.id);
        CHEQUEOS[b.id] = { ...b, expediente: campaign.id, seccion: id };
      }
    return {
      id,
      manual: m,
      conceptos: porSeccion.get(id) ?? [],
      misiones: id === "casos" ? pack.missions : [],
      enlaces: id === "integracion" ? enlaces : [],
      errores: id === "preguntas" ? pack.concepts.flatMap((c) => c.misconceptions.map((x) => ({ ...x, concepto: c.title }))) : [],
      fuentes: id === "bibliografia" ? pack.sources : [],
    };
  });

  for (const caso of CASOS.filter((x) => x.expediente === campaign.id)) chequeos.terapeutica.push(caso.id);
  for (const caso of DETECTIVES.filter((x) => x.expediente === campaign.id)) chequeos.diagnostico.push(caso.id);
  for (const d of DUELOS.filter((x) => x.expediente === campaign.id)) chequeos.diferencial.push(d.id);
  for (const o of manual?.oral ?? []) {
    chequeos.defensa.push(o.id);
    ORALES[o.id] = { ...o, expediente: campaign.id };
  }

  const materias = [...new Set(pack.concepts.flatMap((c) => c.materias))].map((id) => ({ id, nombre: getMateria(id)?.name ?? id }));
  const eje = getEje(campaign.eje);
  const conManual = secciones.filter((s) => s.manual).length;
  return {
    id: campaign.id,
    titulo: campaign.title,
    eje: campaign.eje,
    ejeTitulo: eje?.title ?? campaign.eje,
    materias,
    resumen: manual?.resumen ?? eje?.objetivo ?? "",
    estado: conManual === SECCIONES.length ? "completo" : conManual > 0 ? "en-desarrollo" : "base",
    secciones,
    conContenido: secciones.filter((s) => s.manual || s.conceptos.length || s.misiones.length || s.enlaces.length || s.errores.length || s.fuentes.length).length,
    chequeos,
    oral: manual?.oral ?? [],
  };
}

export const EXPEDIENTES: Expediente[] = PACKS.map(construir);
export const EXPEDIENTE: Record<string, Expediente> = Object.fromEntries(EXPEDIENTES.map((e) => [e.id, e]));

/** Ejes en el orden del Programa integrado, con sus expedientes. */
export function porEje(): Array<{ eje: string; titulo: string; expedientes: Expediente[] }> {
  const out = new Map<string, { eje: string; titulo: string; expedientes: Expediente[] }>();
  for (const e of EXPEDIENTES) {
    if (!out.has(e.eje)) out.set(e.eje, { eje: e.eje, titulo: e.ejeTitulo, expedientes: [] });
    out.get(e.eje)!.expedientes.push(e);
  }
  return [...out.values()];
}
