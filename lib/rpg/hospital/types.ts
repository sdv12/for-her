/*
 * Hospital: casos simulados donde las decisiones cambian al paciente.
 * Un caso es una serie de fases (momentos en el tiempo). En cada fase el jugador elige órdenes; cada orden tiene
 * una clase (clave, útil, neutra, innecesaria o riesgosa) con su porqué, puede revelar estudios y marcar banderas.
 * Las banderas deciden cómo evoluciona el paciente en la fase siguiente y qué eventos se disparan.
 */

import type { SeccionId } from "../types";

export type Clase = "clave" | "util" | "neutro" | "innecesario" | "riesgoso";
export type TipoOrden = "estudio" | "tratamiento" | "monitoreo" | "conducta";
export type Valores = Record<string, number | string>;

export type Ctx = {
  flags: ReadonlySet<string>;
  /** Valores del paciente en la fase actual (antes de aplicar las órdenes). */
  v: Valores;
  /** Parámetros que el jugador ya conoce (pidió el estudio). */
  conocidos: ReadonlySet<string>;
};

export type Orden = {
  id: string;
  label: string;
  tipo: TipoOrden;
  clase: Clase | ((c: Ctx) => Clase);
  por: string | ((c: Ctx) => string);
  /** Parámetros que se conocen al pedirla. */
  revela?: string[];
  /** Banderas que marca al elegirla. */
  flags?: string[] | ((c: Ctx) => string[]);
  /** Solo aparece si se cumple (ramas del caso). */
  visible?: (c: Ctx) => boolean;
};

export type Evento = {
  id: string;
  si: (c: Ctx, elegidas: ReadonlySet<string>) => boolean;
  titulo: string;
  explica: string;
  flags?: string[];
};

export type Fase = {
  id: string;
  tiempo: string;
  relato: (c: Ctx) => string;
  valores: (flags: ReadonlySet<string>) => Valores;
  ordenes: Orden[];
  claves: (c: Ctx) => string[];
  eventos?: Evento[];
};

export type Parametro = { id: string; label: string; unidad?: string; normal?: [number, number]; grupo: "signos" | "laboratorio" | "ecg"; /** Decimales al mostrarlo. */ dec?: number };

export type NivelCaso = "inicial" | "intermedio" | "avanzado" | "guardia" | "terapia-intensiva" | "integrador";

export type Caso = {
  id: string;
  expediente: string;
  titulo: string;
  nivel: NivelCaso;
  dificultad: 1 | 2 | 3;
  paciente: { nombre: string; edad: number; sexo: "F" | "M"; resumen: string };
  parametros: Parametro[];
  /** Se conocen desde el principio (signos vitales). */
  visibles: string[];
  fases: Fase[];
  informe: {
    diagnostico: string;
    diferenciales: string[];
    fisiopatologia: string;
    conducta: string;
    temas: SeccionId[];
    fuentes: string[];
    verificar?: string[];
  };
};
