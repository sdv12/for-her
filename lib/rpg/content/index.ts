import type { ExpedienteManual } from "../types";
import { DIABETES_EXPEDIENTE } from "./diabetes";
import { HTA_EXPEDIENTE } from "./hta";
import { SEPSIS_EXPEDIENTE } from "./sepsis";
import { NAC_EXPEDIENTE } from "./nac";
import { PREECLAMPSIA_EXPEDIENTE } from "./preeclampsia";

/** Expedientes escritos a mano, por id de campaña. Los demás se arman con los conceptos de su campaña. */
export const MANUALES: Record<string, ExpedienteManual> = {
  [DIABETES_EXPEDIENTE.campaign]: DIABETES_EXPEDIENTE,
  [HTA_EXPEDIENTE.campaign]: HTA_EXPEDIENTE,
  [SEPSIS_EXPEDIENTE.campaign]: SEPSIS_EXPEDIENTE,
  [NAC_EXPEDIENTE.campaign]: NAC_EXPEDIENTE,
  [PREECLAMPSIA_EXPEDIENTE.campaign]: PREECLAMPSIA_EXPEDIENTE,
};

export { FARMACOS } from "./farmacos";
