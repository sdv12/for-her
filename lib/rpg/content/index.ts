import type { ExpedienteManual } from "../types";
import { DIABETES_EXPEDIENTE } from "./diabetes";

/** Expedientes escritos a mano, por id de campaña. Los demás se arman con los conceptos de su campaña. */
export const MANUALES: Record<string, ExpedienteManual> = {
  [DIABETES_EXPEDIENTE.campaign]: DIABETES_EXPEDIENTE,
};

export { FARMACOS } from "./farmacos";
