import type { ContentPack } from "../../types";
import { ASMA_CONCEPTS } from "./concepts";
import { M171_ACTO1, M171_ACTO2, M171_ACTO3, M171_ACTO4, M171_ACTO5, M171_ACTO6, M171_ACTO7, M171_MESA, M171_RONDA1, M171_RONDA2, M171_RONDA3, M171_RONDA4, M171_RONDA5, M171_RONDA6, M171_RONDA7 } from "./items-m171";
import { M171, M171_DEBATES, M171_LADDERS } from "./mission-m171";
import { ASMA_SOURCES } from "./sources";

export const ASMA: ContentPack = {
  campaign: { id: "asma", matriz: "RE-03", title: "Asma", eje: "respiratorio", missions: [M171.id] },
  missions: [M171],
  concepts: ASMA_CONCEPTS,
  items: [...M171_ACTO1, ...M171_RONDA1, ...M171_ACTO2, ...M171_RONDA2, ...M171_ACTO3, ...M171_RONDA3, ...M171_ACTO4, ...M171_RONDA4, ...M171_ACTO5, ...M171_RONDA5, ...M171_ACTO6, ...M171_RONDA6, ...M171_ACTO7, ...M171_RONDA7, ...M171_MESA],
  debates: M171_DEBATES,
  ladders: M171_LADDERS,
  sources: ASMA_SOURCES,
};
