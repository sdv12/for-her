import { DUELO_CAD_EHH, DUELO_DM1_DM2 } from "./duelos/diabetes";
import type { Duelo } from "./types";

/** Duelos. Ganar uno cuenta como comprobación de la competencia de diagnóstico diferencial de su expediente. */
export const DUELOS: Duelo[] = [DUELO_DM1_DM2, DUELO_CAD_EHH];
export const DUELO: Record<string, Duelo> = Object.fromEntries(DUELOS.map((d) => [d.id, d]));
