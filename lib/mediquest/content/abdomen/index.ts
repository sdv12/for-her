import type { ContentPack } from "../../types";
import { ABDOMEN_CONCEPTS } from "./concepts";
import { M71_ACTO1, M71_ACTO2, M71_ACTO3, M71_ACTO4, M71_ACTO5, M71_ACTO6, M71_ACTO7, M71_MESA, M71_RONDA1, M71_RONDA2, M71_RONDA3, M71_RONDA4, M71_RONDA5, M71_RONDA6, M71_RONDA7 } from "./items-m71";
import { M71, M71_DEBATES, M71_LADDERS } from "./mission-m71";
import { ABDOMEN_SOURCES } from "./sources";

export const ABDOMEN: ContentPack = {
  campaign: { id: "abdomen", matriz: "TX-03", title: "Abdomen agudo", eje: "abdomen-agudo", missions: [M71.id] },
  missions: [M71],
  concepts: ABDOMEN_CONCEPTS,
  items: [...M71_ACTO1, ...M71_RONDA1, ...M71_ACTO2, ...M71_RONDA2, ...M71_ACTO3, ...M71_RONDA3, ...M71_ACTO4, ...M71_RONDA4, ...M71_ACTO5, ...M71_RONDA5, ...M71_ACTO6, ...M71_RONDA6, ...M71_ACTO7, ...M71_RONDA7, ...M71_MESA],
  debates: M71_DEBATES,
  ladders: M71_LADDERS,
  sources: ABDOMEN_SOURCES,
};
