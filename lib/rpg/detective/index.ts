import { CASO_EHH } from "./casos/ehh";
import type { CasoDetective } from "./types";

/** Casos del Detective. Resolver uno cuenta como comprobación de la competencia diagnóstica de su expediente. */
export const DETECTIVES: CasoDetective[] = [CASO_EHH];
export const DETECTIVE: Record<string, CasoDetective> = Object.fromEntries(DETECTIVES.map((c) => [c.id, c]));
