/*
 * Duelo de patologías: dos enfermedades que se parecen, frente a frente. Cada ronda es un eje (fisiopatología,
 * clínica, laboratorio, tratamiento): primero se reparten rasgos (de una, de la otra, de ambas o de ninguna) y después
 * se explica la diferencia por escrito. La explicación vale más que la clasificación.
 */

import type { SeccionId } from "../types";

export type Lado = "a" | "b" | "ambos" | "ninguno";

export type Rasgo = { texto: string; lado: Lado; por: string };
export type PuntoDuelo = { id: string; texto: string; claves: string[] };

export type Ronda = {
  eje: string;
  tema: SeccionId;
  rasgos: Rasgo[];
  pregunta: string;
  modelo: string;
  puntos: PuntoDuelo[];
};

export type Duelo = {
  id: string;
  expediente: string;
  titulo: string;
  dificultad: 1 | 2 | 3;
  a: string;
  b: string;
  /** Nombres cortos para los botones. */
  aCorto: string;
  bCorto: string;
  rondas: Ronda[];
  fuentes: string[];
  verificar?: string[];
};
