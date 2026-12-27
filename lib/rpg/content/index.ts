import type { ExpedienteManual } from "../types";
import { DIABETES_EXPEDIENTE } from "./diabetes";
import { HTA_EXPEDIENTE } from "./hta";
import { SEPSIS_EXPEDIENTE } from "./sepsis";
import { NAC_EXPEDIENTE } from "./nac";
import { PREECLAMPSIA_EXPEDIENTE } from "./preeclampsia";
import { IRA_EXPEDIENTE } from "./ira";
import { BILIAR_EXPEDIENTE } from "./biliar";
import { DEPRESION_EXPEDIENTE } from "./depresion";
import { DIARREA_EXPEDIENTE } from "./diarrea";
import { ACV_EXPEDIENTE } from "./acv";
import { URINARIA_EXPEDIENTE } from "./urinaria";
import { IC_EXPEDIENTE } from "./ic";

/** Expedientes escritos a mano, por id de campaña. Los demás se arman con los conceptos de su campaña. */
export const MANUALES: Record<string, ExpedienteManual> = {
  [DIABETES_EXPEDIENTE.campaign]: DIABETES_EXPEDIENTE,
  [HTA_EXPEDIENTE.campaign]: HTA_EXPEDIENTE,
  [SEPSIS_EXPEDIENTE.campaign]: SEPSIS_EXPEDIENTE,
  [NAC_EXPEDIENTE.campaign]: NAC_EXPEDIENTE,
  [PREECLAMPSIA_EXPEDIENTE.campaign]: PREECLAMPSIA_EXPEDIENTE,
  [IRA_EXPEDIENTE.campaign]: IRA_EXPEDIENTE,
  [BILIAR_EXPEDIENTE.campaign]: BILIAR_EXPEDIENTE,
  [DEPRESION_EXPEDIENTE.campaign]: DEPRESION_EXPEDIENTE,
  [DIARREA_EXPEDIENTE.campaign]: DIARREA_EXPEDIENTE,
  [ACV_EXPEDIENTE.campaign]: ACV_EXPEDIENTE,
  [URINARIA_EXPEDIENTE.campaign]: URINARIA_EXPEDIENTE,
  [IC_EXPEDIENTE.campaign]: IC_EXPEDIENTE,
};

export { FARMACOS } from "./farmacos";
