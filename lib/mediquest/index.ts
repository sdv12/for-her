/* Registro de todo el contenido de MediQuest. Cada campaña se suma como un ContentPack. */

import { ABDOMEN } from "./content/abdomen";
import { CORONARIA } from "./content/coronaria";
import { DIABETES } from "./content/diabetes";
import { DIARREA } from "./content/diarrea";
import { EMBARAZO } from "./content/embarazo";
import { HTA } from "./content/hta";
import { IC } from "./content/ic";
import { ANEMIA } from "./content/anemia";
import { CIRROSIS } from "./content/cirrosis";
import { ACV } from "./content/acv";
import { ITS } from "./content/its";
import { NAC } from "./content/nac";
import { SEPSIS } from "./content/sepsis";
import { TBC } from "./content/tbc";
import { TRAUMA } from "./content/trauma";
import { ERC } from "./content/erc";
import { ASMA } from "./content/asma";
import { IRA } from "./content/ira";
import { ONCO } from "./content/onco";
import { MUJER } from "./content/mujer";
import { PREECLAMPSIA } from "./content/preeclampsia";
import { FRACTURAS } from "./content/fracturas";
import { VIH } from "./content/vih";
import { TEV } from "./content/tev";
import { TIROIDES } from "./content/tiroides";
import { DENGUE } from "./content/dengue";
import { CHAGAS } from "./content/chagas";
import { MENINGITIS } from "./content/meningitis";
import { HEMORRAGIAS } from "./content/hemorragias";
import { EPILEPSIA } from "./content/epilepsia";
import { URINARIA } from "./content/urinaria";
import { ULCERA } from "./content/ulcera";
import { HEPATITIS } from "./content/hepatitis";
import { BILIAR } from "./content/biliar";
import { LRA } from "./content/lra";
import { DELIRIUM } from "./content/delirium";
import { ANTICONCEPCION } from "./content/anticoncepcion";
import { EXANTEMAS } from "./content/exantemas";
import { ARTRITIS } from "./content/artritis";
import { OJO } from "./content/ojo";
import { TEC } from "./content/tec";
import { DEPRESION } from "./content/depresion";
import { ANAFILAXIA } from "./content/anafilaxia";
import { EPOC } from "./content/epoc";
import { COLORRECTAL } from "./content/colorrectal";
import { ICTERICIA } from "./content/ictericia";
import { ALCOHOL } from "./content/alcohol";
import { QUEMADURAS } from "./content/quemaduras";
import type { Campaign, Concept, ContentPack, DebateNode, Item, Mission, Source, WhyLadder } from "./types";

export const PACKS: ContentPack[] = [DIABETES, HTA, SEPSIS, EMBARAZO, NAC, DIARREA, ABDOMEN, CORONARIA, ITS, TBC, TRAUMA, IC, ANEMIA, CIRROSIS, ACV, ERC, ASMA, IRA, ONCO, MUJER, PREECLAMPSIA, FRACTURAS, VIH, TEV, TIROIDES, DENGUE, CHAGAS, MENINGITIS, HEMORRAGIAS, EPILEPSIA, URINARIA, ULCERA, HEPATITIS, BILIAR, LRA, DELIRIUM, ANTICONCEPCION, EXANTEMAS, ARTRITIS, OJO, TEC, DEPRESION, ANAFILAXIA, EPOC, COLORRECTAL, ICTERICIA, ALCOHOL, QUEMADURAS];

const index = <T extends { id: string }>(xs: T[]): Record<string, T> => Object.fromEntries(xs.map((x) => [x.id, x]));

export const CAMPAIGNS: Campaign[] = PACKS.map((p) => p.campaign);
export const MISSIONS: Record<string, Mission> = index(PACKS.flatMap((p) => p.missions));
export const CONCEPTS: Record<string, Concept> = index(PACKS.flatMap((p) => p.concepts));
export const ITEMS: Record<string, Item> = index(PACKS.flatMap((p) => p.items));
export const DEBATES: Record<string, DebateNode> = index(PACKS.flatMap((p) => p.debates));
export const LADDERS: Record<string, WhyLadder> = index(PACKS.flatMap((p) => p.ladders));
export const SOURCES: Record<string, Source> = index(PACKS.flatMap((p) => p.sources));

/** Conceptos que trabaja una misión (por sus desafíos y debates). */
export function missionConcepts(missionId: string): string[] {
  const m = MISSIONS[missionId];
  if (!m) return [];
  const ids = new Set<string>();
  for (const act of m.acts) {
    for (const s of act.scenes) {
      const items = s.kind === "desafio" || s.kind === "ronda" ? s.items : s.kind === "porque" ? s.ladders.flatMap((l) => LADDERS[l]?.rungs.map((r) => r.item) ?? []) : [];
      for (const it of items) ITEMS[it]?.assesses.forEach((a) => ids.add(a.concept));
      if (s.kind === "debate") DEBATES[s.debate]?.assesses.forEach((a) => ids.add(a.concept));
    }
  }
  return [...ids];
}
