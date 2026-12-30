import type { ExpedienteManual } from "../types";
import { DIABETES_EXPEDIENTE } from "./diabetes";
import { HTA_EXPEDIENTE } from "./hta";
import { SEPSIS_EXPEDIENTE } from "./sepsis";
import { NAC_EXPEDIENTE } from "./nac";
import { PREECLAMPSIA_EXPEDIENTE } from "./preeclampsia";
import { IRA_EXPEDIENTE } from "./ira";
import { BILIAR_EXPEDIENTE } from "./biliar";
import { TEC_EXPEDIENTE } from "./tec";
import { QUEMADURAS_EXPEDIENTE } from "./quemaduras";
import { OJO_EXPEDIENTE } from "./ojo";
import { MUJER_EXPEDIENTE } from "./mujer";
import { ICTERICIA_EXPEDIENTE } from "./ictericia";
import { FRACTURAS_EXPEDIENTE } from "./fracturas";
import { ALCOHOL_EXPEDIENTE } from "./alcohol";
import { COLORRECTAL_EXPEDIENTE } from "./colorrectal";
import { ARTRITIS_EXPEDIENTE } from "./artritis";
import { ANTICONCEPCION_EXPEDIENTE } from "./anticoncepcion";
import { DELIRIUM_EXPEDIENTE } from "./delirium";
import { LRA_EXPEDIENTE } from "./lra";
import { HEPATITIS_EXPEDIENTE } from "./hepatitis";
import { ULCERA_EXPEDIENTE } from "./ulcera";
import { HEMORRAGIAS_EXPEDIENTE } from "./hemorragias";
import { TIROIDES_EXPEDIENTE } from "./tiroides";
import { CIRROSIS_EXPEDIENTE } from "./cirrosis";
import { TRAUMA_EXPEDIENTE } from "./trauma";
import { ITS_EXPEDIENTE } from "./its";
import { ABDOMEN_EXPEDIENTE } from "./abdomen";
import { EXANTEMAS_EXPEDIENTE } from "./exantemas";
import { DENGUE_EXPEDIENTE } from "./dengue";
import { CHAGAS_EXPEDIENTE } from "./chagas";
import { VIH_EXPEDIENTE } from "./vih";
import { TBC_EXPEDIENTE } from "./tbc";
import { EPILEPSIA_EXPEDIENTE } from "./epilepsia";
import { ANAFILAXIA_EXPEDIENTE } from "./anafilaxia";
import { ANEMIA_EXPEDIENTE } from "./anemia";
import { ERC_EXPEDIENTE } from "./erc";
import { EPOC_EXPEDIENTE } from "./epoc";
import { EMBARAZO_EXPEDIENTE } from "./embarazo";
import { MENINGITIS_EXPEDIENTE } from "./meningitis";
import { TEV_EXPEDIENTE } from "./tev";
import { ASMA_EXPEDIENTE } from "./asma";
import { CORONARIA_EXPEDIENTE } from "./coronaria";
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
  [TEC_EXPEDIENTE.campaign]: TEC_EXPEDIENTE,
  [QUEMADURAS_EXPEDIENTE.campaign]: QUEMADURAS_EXPEDIENTE,
  [OJO_EXPEDIENTE.campaign]: OJO_EXPEDIENTE,
  [MUJER_EXPEDIENTE.campaign]: MUJER_EXPEDIENTE,
  [ICTERICIA_EXPEDIENTE.campaign]: ICTERICIA_EXPEDIENTE,
  [FRACTURAS_EXPEDIENTE.campaign]: FRACTURAS_EXPEDIENTE,
  [ALCOHOL_EXPEDIENTE.campaign]: ALCOHOL_EXPEDIENTE,
  [COLORRECTAL_EXPEDIENTE.campaign]: COLORRECTAL_EXPEDIENTE,
  [ARTRITIS_EXPEDIENTE.campaign]: ARTRITIS_EXPEDIENTE,
  [ANTICONCEPCION_EXPEDIENTE.campaign]: ANTICONCEPCION_EXPEDIENTE,
  [DELIRIUM_EXPEDIENTE.campaign]: DELIRIUM_EXPEDIENTE,
  [LRA_EXPEDIENTE.campaign]: LRA_EXPEDIENTE,
  [HEPATITIS_EXPEDIENTE.campaign]: HEPATITIS_EXPEDIENTE,
  [ULCERA_EXPEDIENTE.campaign]: ULCERA_EXPEDIENTE,
  [HEMORRAGIAS_EXPEDIENTE.campaign]: HEMORRAGIAS_EXPEDIENTE,
  [TIROIDES_EXPEDIENTE.campaign]: TIROIDES_EXPEDIENTE,
  [CIRROSIS_EXPEDIENTE.campaign]: CIRROSIS_EXPEDIENTE,
  [TRAUMA_EXPEDIENTE.campaign]: TRAUMA_EXPEDIENTE,
  [ITS_EXPEDIENTE.campaign]: ITS_EXPEDIENTE,
  [ABDOMEN_EXPEDIENTE.campaign]: ABDOMEN_EXPEDIENTE,
  [EXANTEMAS_EXPEDIENTE.campaign]: EXANTEMAS_EXPEDIENTE,
  [DENGUE_EXPEDIENTE.campaign]: DENGUE_EXPEDIENTE,
  [CHAGAS_EXPEDIENTE.campaign]: CHAGAS_EXPEDIENTE,
  [VIH_EXPEDIENTE.campaign]: VIH_EXPEDIENTE,
  [TBC_EXPEDIENTE.campaign]: TBC_EXPEDIENTE,
  [EPILEPSIA_EXPEDIENTE.campaign]: EPILEPSIA_EXPEDIENTE,
  [ANAFILAXIA_EXPEDIENTE.campaign]: ANAFILAXIA_EXPEDIENTE,
  [ANEMIA_EXPEDIENTE.campaign]: ANEMIA_EXPEDIENTE,
  [ERC_EXPEDIENTE.campaign]: ERC_EXPEDIENTE,
  [EPOC_EXPEDIENTE.campaign]: EPOC_EXPEDIENTE,
  [EMBARAZO_EXPEDIENTE.campaign]: EMBARAZO_EXPEDIENTE,
  [MENINGITIS_EXPEDIENTE.campaign]: MENINGITIS_EXPEDIENTE,
  [TEV_EXPEDIENTE.campaign]: TEV_EXPEDIENTE,
  [ASMA_EXPEDIENTE.campaign]: ASMA_EXPEDIENTE,
  [CORONARIA_EXPEDIENTE.campaign]: CORONARIA_EXPEDIENTE,
  [DEPRESION_EXPEDIENTE.campaign]: DEPRESION_EXPEDIENTE,
  [DIARREA_EXPEDIENTE.campaign]: DIARREA_EXPEDIENTE,
  [ACV_EXPEDIENTE.campaign]: ACV_EXPEDIENTE,
  [URINARIA_EXPEDIENTE.campaign]: URINARIA_EXPEDIENTE,
  [IC_EXPEDIENTE.campaign]: IC_EXPEDIENTE,
};

export { FARMACOS } from "./farmacos";
