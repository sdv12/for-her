/* Motor del Detective: probabilidad, puntaje e informe. Lógica pura. */

import type { CasoDetective, Pista } from "./types";

/** Probabilidad de cada candidato (softmax de la suma de pesos), con priors iguales. */
export function probabilidades(caso: CasoDetective, pedidas: string[]): Record<string, number> {
  const score = Object.fromEntries(caso.candidatos.map((c) => [c.id, 0]));
  for (const id of pedidas) {
    const p = caso.pistas.find((x) => x.id === id);
    for (const [dx, w] of Object.entries(p?.pesos ?? {})) if (dx in score) score[dx] += w;
  }
  const max = Math.max(...Object.values(score));
  const exp = Object.fromEntries(Object.entries(score).map(([k, v]) => [k, Math.exp(v - max)]));
  const total = Object.values(exp).reduce((a, b) => a + b, 0);
  return Object.fromEntries(Object.entries(exp).map(([k, v]) => [k, v / total]));
}

/** Cómo cambió la probabilidad del diagnóstico correcto con cada dato, en el orden en que se pidieron. */
export function evolucion(caso: CasoDetective, pedidas: string[]): Array<{ pista: Pista; antes: number; despues: number }> {
  const out: Array<{ pista: Pista; antes: number; despues: number }> = [];
  for (let i = 0; i < pedidas.length; i++) {
    const antes = probabilidades(caso, pedidas.slice(0, i))[caso.principal];
    const despues = probabilidades(caso, pedidas.slice(0, i + 1))[caso.principal];
    out.push({ pista: caso.pistas.find((p) => p.id === pedidas[i])!, antes, despues });
  }
  return out;
}

export type Declaracion = { principal: string; desencadenantes: string[] };

export function evaluar(caso: CasoDetective, pedidas: string[], d: Declaracion) {
  const pistas = pedidas.map((id) => caso.pistas.find((p) => p.id === id)!);
  const clavesNoPedidas = caso.pistas.filter((p) => p.relevancia === "clave" && !pedidas.includes(p.id));
  const innecesarias = pistas.filter((p) => p.relevancia === "innecesario");
  const principalOk = d.principal === caso.principal;
  const desencadenantesOk = caso.desencadenante.every((a) => d.desencadenantes.includes(a)) && d.desencadenantes.every((a) => caso.desencadenante.includes(a));
  const puntos = (principalOk ? 50 : 0) + (desencadenantesOk ? 20 : 0) - 5 * clavesNoPedidas.length - 5 * innecesarias.length + Math.max(0, caso.limite - pedidas.length);
  return { principalOk, desencadenantesOk, clavesNoPedidas, innecesarias, puntos: Math.max(0, puntos), aprobado: principalOk && desencadenantesOk && clavesNoPedidas.length <= 1 };
}

/** Datos a favor y en contra de un diagnóstico entre lo que se pidió. */
export function datos(caso: CasoDetective, pedidas: string[], dx: string) {
  const pistas = pedidas.map((id) => caso.pistas.find((p) => p.id === id)!);
  return {
    aFavor: pistas.filter((p) => (p.pesos[dx] ?? 0) > 0).sort((a, b) => b.pesos[dx] - a.pesos[dx]),
    enContra: pistas.filter((p) => (p.pesos[dx] ?? 0) < 0).sort((a, b) => a.pesos[dx] - b.pesos[dx]),
  };
}
