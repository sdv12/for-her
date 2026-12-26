import { CASO_CAD } from "./casos/cad";
import type { Caso } from "./types";

/** Casos del Hospital. Aprobar un caso cuenta como comprobación de la competencia terapéutica de su expediente. */
export const CASOS: Caso[] = [CASO_CAD];
export const CASO: Record<string, Caso> = Object.fromEntries(CASOS.map((c) => [c.id, c]));
