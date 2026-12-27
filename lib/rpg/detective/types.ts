/*
 * Detective diagnóstico: un caso sin diagnóstico. El jugador pide datos de a uno (con un límite de pedidos),
 * arma su pizarra de diferenciales y declara el diagnóstico. Cada dato tiene un peso por diagnóstico
 * (puntos de log-odds: positivo a favor, negativo en contra) con el que se calcula, al final, cómo fue cambiando
 * la probabilidad.
 */

import type { SeccionId } from "../types";

export type CategoriaPista = "anamnesis" | "examen" | "laboratorio" | "imagenes" | "especificos";
export type Relevancia = "clave" | "util" | "neutro" | "innecesario";

export type Pista = {
  id: string;
  categoria: CategoriaPista;
  /** Lo que se pide o se pregunta. */
  pide: string;
  resultado: string;
  relevancia: Relevancia;
  /** Por qué es (o no) relevante pedirlo. */
  por: string;
  /** Peso por diagnóstico. Lo que no figura vale 0. */
  pesos: Record<string, number>;
  /** Es uno de los estudios que confirman el diagnóstico. */
  confirma?: boolean;
};

export type Candidato = { id: string; nombre: string; descarte: string };

export type CasoDetective = {
  id: string;
  expediente: string;
  titulo: string;
  dificultad: 1 | 2 | 3;
  presentacion: string;
  /** Lo que se ve al llegar, sin pedir nada. */
  inicial: string[];
  limite: number;
  /** Diagnósticos excluyentes del cuadro: entre ellos se reparte la probabilidad. */
  candidatos: Candidato[];
  principal: string;
  /** Posibles desencadenantes o factores que contribuyen; pueden ser varios a la vez. */
  desencadenantes: Candidato[];
  desencadenante: string[];
  pistas: Pista[];
  informe: { fisiopatologia: string; conducta: string; temas: SeccionId[]; fuentes: string[]; verificar?: string[] };
};
