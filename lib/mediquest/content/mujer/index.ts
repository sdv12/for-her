import type { ContentPack } from "../../types";
import { MUJER_CONCEPTS } from "./concepts";
import { M201_ACTO1, M201_ACTO2, M201_ACTO3, M201_ACTO4, M201_ACTO5, M201_ACTO6, M201_ACTO7, M201_MESA, M201_RONDA1, M201_RONDA2, M201_RONDA3, M201_RONDA4, M201_RONDA5, M201_RONDA6, M201_RONDA7 } from "./items-m201";
import { M201, M201_DEBATES, M201_LADDERS } from "./mission-m201";
import { MUJER_SOURCES } from "./sources";

export const MUJER: ContentPack = {
  campaign: { id: "mujer", matriz: "ON-02", title: "Cánceres de la mujer", eje: "neoplasias", missions: [M201.id] },
  missions: [M201],
  concepts: MUJER_CONCEPTS,
  items: [...M201_ACTO1, ...M201_RONDA1, ...M201_ACTO2, ...M201_RONDA2, ...M201_ACTO3, ...M201_RONDA3, ...M201_ACTO4, ...M201_RONDA4, ...M201_ACTO5, ...M201_RONDA5, ...M201_ACTO6, ...M201_RONDA6, ...M201_ACTO7, ...M201_RONDA7, ...M201_MESA],
  debates: M201_DEBATES,
  ladders: M201_LADDERS,
  sources: MUJER_SOURCES,
};
