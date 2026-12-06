import type { ContentPack } from "../../types";
import { CORONARIA_CONCEPTS } from "./concepts";
import { M81_ACTO1, M81_ACTO2, M81_ACTO3, M81_ACTO4, M81_ACTO5, M81_ACTO6, M81_ACTO7, M81_MESA, M81_RONDA1, M81_RONDA2, M81_RONDA3, M81_RONDA4, M81_RONDA5, M81_RONDA6, M81_RONDA7 } from "./items-m81";
import { M81, M81_DEBATES, M81_LADDERS } from "./mission-m81";
import { CORONARIA_SOURCES } from "./sources";

export const CORONARIA: ContentPack = {
  campaign: { id: "coronaria", matriz: "CV-04", title: "Cardiopatía isquémica", eje: "cardiovascular", missions: [M81.id] },
  missions: [M81],
  concepts: CORONARIA_CONCEPTS,
  items: [...M81_ACTO1, ...M81_RONDA1, ...M81_ACTO2, ...M81_RONDA2, ...M81_ACTO3, ...M81_RONDA3, ...M81_ACTO4, ...M81_RONDA4, ...M81_ACTO5, ...M81_RONDA5, ...M81_ACTO6, ...M81_RONDA6, ...M81_ACTO7, ...M81_RONDA7, ...M81_MESA],
  debates: M81_DEBATES,
  ladders: M81_LADDERS,
  sources: CORONARIA_SOURCES,
};
