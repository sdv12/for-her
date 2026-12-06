import type { ContentPack } from "../../types";
import { DIARREA_CONCEPTS } from "./concepts";
import { M61_ACTO1, M61_ACTO2, M61_ACTO3, M61_ACTO4, M61_ACTO5, M61_ACTO6, M61_ACTO7, M61_MESA, M61_RONDA1, M61_RONDA2, M61_RONDA3, M61_RONDA4, M61_RONDA5, M61_RONDA6, M61_RONDA7 } from "./items-m61";
import { M61, M61_DEBATES, M61_LADDERS } from "./mission-m61";
import { DIARREA_SOURCES } from "./sources";

export const DIARREA: ContentPack = {
  campaign: { id: "diarrea", matriz: "PE-02", title: "Diarrea aguda y SUH", eje: "infecciones", missions: [M61.id] },
  missions: [M61],
  concepts: DIARREA_CONCEPTS,
  items: [...M61_ACTO1, ...M61_RONDA1, ...M61_ACTO2, ...M61_RONDA2, ...M61_ACTO3, ...M61_RONDA3, ...M61_ACTO4, ...M61_RONDA4, ...M61_ACTO5, ...M61_RONDA5, ...M61_ACTO6, ...M61_RONDA6, ...M61_ACTO7, ...M61_RONDA7, ...M61_MESA],
  debates: M61_DEBATES,
  ladders: M61_LADDERS,
  sources: DIARREA_SOURCES,
};
