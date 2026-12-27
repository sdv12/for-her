/* Puntaje del Duelo. Rasgo bien ubicado: 1 punto. Punto de la explicación: 3. */

import type { Duelo, Lado } from "./types";

export const PUNTO_RASGO = 1;
export const PUNTO_EXPLICACION = 3;

export type RondaJugada = { lados: Lado[]; puntos: Record<string, boolean> };

export function puntajeDuelo(duelo: Duelo, jugadas: RondaJugada[]) {
  let rasgos = 0;
  let rasgosTotal = 0;
  let expl = 0;
  let explTotal = 0;
  duelo.rondas.forEach((r, i) => {
    const j = jugadas[i];
    rasgosTotal += r.rasgos.length;
    explTotal += r.puntos.length;
    if (!j) return;
    rasgos += r.rasgos.filter((x, k) => j.lados[k] === x.lado).length;
    expl += r.puntos.filter((p) => j.puntos[p.id]).length;
  });
  const puntos = rasgos * PUNTO_RASGO + expl * PUNTO_EXPLICACION;
  const maximo = rasgosTotal * PUNTO_RASGO + explTotal * PUNTO_EXPLICACION;
  return {
    rasgos,
    rasgosTotal,
    expl,
    explTotal,
    puntos,
    maximo,
    /** Aprueba con el 75% de los rasgos y el 60% de la explicación. */
    aprobado: rasgos >= 0.75 * rasgosTotal && expl >= 0.6 * explTotal,
    completo: rasgos === rasgosTotal && expl === explTotal,
  };
}
