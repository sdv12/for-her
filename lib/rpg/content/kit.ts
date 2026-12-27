import type { Bloque, Competencia, Nivel, PreguntaOral, Seccion, SeccionId } from "../types";
import { mezclar } from "../mezclar";

/* Atajos para escribir expedientes de forma compacta. Los separadores son "|". */

export const t = (nivel: Nivel, texto: string, titulo?: string): Bloque => ({ t: "texto", nivel, texto, ...(titulo ? { titulo } : {}) });

/** Cadena causal: cada paso "Etapa|Título|Explicación". */
export const cad = (nivel: Nivel, titulo: string, ...pasos: string[]): Bloque => ({
  t: "cadena",
  nivel,
  titulo,
  pasos: pasos.map((p) => {
    const [etapa, tit, explica] = p.split("|");
    return { etapa, titulo: tit, explica };
  }),
});

export const tab = (nivel: Nivel, titulo: string, columnas: string, filas: string[], nota?: string): Bloque => ({
  t: "tabla",
  nivel,
  titulo,
  columnas: columnas.split("|"),
  filas: filas.map((f) => f.split("|")),
  ...(nota ? { nota } : {}),
});

export const corr = (nivel: Nivel, estructura: string, normal: string, alterada: string, clinica: string): Bloque => ({ t: "correlacion", nivel, estructura, normal, alterada, clinica });

export const far = (nivel: Nivel, id: string): Bloque => ({ t: "farmaco", nivel, id });

export const perla = (nivel: Nivel, texto: string): Bloque => ({ t: "perla", nivel, texto });

export const trib = (nivel: Nivel, pregunta: string, respuesta: string): Bloque => ({ t: "tribunal", nivel, pregunta, respuesta });

/** Comprobación. Opciones "+texto|por qué" (correcta) o "-texto|por qué". */
export const q = (nivel: Nivel, id: string, competencia: Competencia, dificultad: 1 | 2 | 3, pregunta: string, explica: string, ...opciones: string[]): Bloque => ({
  t: "chequeo",
  nivel,
  id,
  competencia,
  dificultad,
  pregunta,
  explica,
  opciones: mezclar(
    opciones.map((o) => {
      const [texto, por] = o.slice(1).split("|");
      return { texto, ok: o[0] === "+", por };
    }),
    id,
  ),
});


export const s = (fuentes: string, bloques: Bloque[], verificar?: string[]): Seccion => ({ fuentes: fuentes.split(" "), bloques, ...(verificar ? { verificar } : {}) });

/**
 * Pregunta del tribunal. Cada punto: "texto|clave1;clave2|repregunta|explicación". Las claves son expresiones
 * (sin tildes, en minúsculas) que premarcan el punto; el jugador confirma la corrección.
 */
export const oral = (id: string, dificultad: 1 | 2 | 3, tema: SeccionId, pregunta: string, modelo: string, profundiza: string | null, ...puntos: string[]): PreguntaOral => ({
  id,
  dificultad,
  tema,
  pregunta,
  modelo,
  ...(profundiza ? { profundiza } : {}),
  puntos: puntos.map((p, i) => {
    const [texto, claves, repregunta, explica] = p.split("|");
    return { id: `${id}-p${i + 1}`, texto, claves: claves.split(";"), repregunta, explica };
  }),
});
