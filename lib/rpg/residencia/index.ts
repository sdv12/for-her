/*
 * Residencia: rotaciones por servicio. Cada rotación agrupa expedientes; se abre cuando al menos uno está completo y
 * se aprueba cuando todos sus expedientes completos están dominados. El pase de guardia es una sesión intercalada de
 * comprobaciones de toda la rotación: primero lo vencido, después lo fallado y lo nuevo.
 */

import { CHEQUEOS, EXPEDIENTE } from "../expedientes";
import { APROBADA, competencias, dominado, type RpgState } from "../progreso";
import { COMPETENCIAS } from "../secciones";

export type Rotacion = { id: string; servicio: string; sub: string; jefe: string; expedientes: string[] };

export const ROTACIONES: Rotacion[] = [
  {
    id: "clinica-medica",
    servicio: "Clínica médica",
    sub: "Internación general: crónicos descompensados, metabolismo y órganos.",
    jefe: "El jefe de clínica pasa sala a las 8 en punto y pregunta el porqué de cada indicación.",
    expedientes: ["diabetes", "hta", "ic", "coronaria", "erc", "lesion-renal-aguda", "tiroides", "anemia", "cirrosis", "hepatitis", "ulcera", "epoc", "asma", "artritis", "delirium", "consumo-alcohol"],
  },
  {
    id: "guardia",
    servicio: "Guardia y emergencias",
    sub: "Lo que no puede esperar: primeras horas, prioridades y decisiones con poca información.",
    jefe: "En la guardia se decide rápido, pero se explica igual: el jefe de guardia revisa cada pase.",
    expedientes: ["sepsis", "trauma", "traumatismo-craneo", "quemaduras", "anafilaxia", "acv", "tev", "hemorragias", "fracturas", "abdomen", "epilepsia"],
  },
  {
    id: "infectologia",
    servicio: "Infectología",
    sub: "Infecciones comunitarias, endémicas y de transmisión sexual.",
    jefe: "La infectóloga pide siempre el foco, el germen probable y el antibiótico con su porqué.",
    expedientes: ["nac", "urinaria", "meningitis", "tbc", "vih", "its", "chagas", "dengue"],
  },
  {
    id: "pediatria",
    servicio: "Pediatría",
    sub: "Niños y recién nacidos: dosis por peso, signos de alarma y familia.",
    jefe: "La jefa de pediatría quiere que le expliques a la familia lo mismo que le explicás a ella.",
    expedientes: ["ira", "diarrea", "exantemas", "ictericia-neonatal"],
  },
  {
    id: "tocoginecologia",
    servicio: "Tocoginecología",
    sub: "Embarazo, sus complicaciones y salud sexual y reproductiva.",
    jefe: "En la sala de partos hay dos pacientes: el jefe pregunta por las dos.",
    expedientes: ["embarazo", "preeclampsia", "anticoncepcion", "mujer"],
  },
  {
    id: "cirugia-oncologia",
    servicio: "Cirugía y oncología",
    sub: "Abdomen quirúrgico, vía biliar y cánceres frecuentes.",
    jefe: "El cirujano pregunta cuándo operar; la oncóloga, cuándo sospechar.",
    expedientes: ["biliar", "cancer-colorrectal", "onco"],
  },
  {
    id: "salud-mental",
    servicio: "Salud mental y especialidades",
    sub: "Interconsultas que llegan desde todos los servicios.",
    jefe: "Cada interconsulta se responde con un diagnóstico, una conducta y cuándo volver.",
    expedientes: ["depresion", "ojo-rojo"],
  },
];

export const ROTACION: Record<string, Rotacion> = Object.fromEntries(ROTACIONES.map((r) => [r.id, r]));

export function completos(r: Rotacion) {
  return r.expedientes.filter((id) => EXPEDIENTE[id]?.estado === "completo");
}

export function progresoRotacion(r: Rotacion, state: RpgState) {
  const listos = completos(r);
  const niveles = listos.map((id) => competencias(EXPEDIENTE[id].chequeos, state));
  const aprobadas = niveles.reduce((n, niv) => n + COMPETENCIAS.filter((c) => APROBADA.includes(niv[c.id])).length, 0);
  const total = listos.length * COMPETENCIAS.length;
  return {
    abierta: listos.length > 0,
    listos,
    aprobadas,
    total,
    dominados: niveles.filter(dominado).length,
    aprobada: listos.length > 0 && niveles.every(dominado),
  };
}

/**
 * Pase de guardia: hasta `n` comprobaciones de la rotación. Orden: vencidas, falladas, nuevas (intercalando
 * competencias, de menor a mayor dificultad) y, si falta, las aprobadas que vencen antes.
 */
export function armarGuardia(r: Rotacion, state: RpgState, n = 8, now: Date = new Date()): string[] {
  const exps = new Set(r.expedientes);
  const ids = Object.values(CHEQUEOS)
    .filter((c) => exps.has(c.expediente))
    .map((c) => c.id);
  const st = (id: string) => state.chequeos[id];
  const vencidas = ids.filter((id) => st(id)?.due_at && new Date(st(id)!.due_at!) <= now && st(id)!.ultimoOk);
  const falladas = ids.filter((id) => st(id) && !st(id)!.ultimoOk);
  const nuevas = intercalar(ids.filter((id) => !st(id)).sort((a, b) => CHEQUEOS[a].dificultad - CHEQUEOS[b].dificultad));
  const resto = ids
    .filter((id) => st(id)?.ultimoOk && !vencidas.includes(id))
    .sort((a, b) => (st(a)!.due_at ?? "").localeCompare(st(b)!.due_at ?? ""));
  return [...new Set([...vencidas, ...falladas, ...nuevas, ...resto])].slice(0, n);
}

/** Alterna competencias para no responder seis preguntas seguidas del mismo tema. */
function intercalar(ids: string[]): string[] {
  const grupos = new Map<string, string[]>();
  for (const id of ids) {
    const k = CHEQUEOS[id].competencia;
    grupos.set(k, [...(grupos.get(k) ?? []), id]);
  }
  const out: string[] = [];
  const colas = [...grupos.values()];
  while (colas.some((c) => c.length)) for (const c of colas) if (c.length) out.push(c.shift()!);
  return out;
}
