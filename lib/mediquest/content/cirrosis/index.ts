import type { ContentPack } from "../../types";
import { CIRROSIS_CONCEPTS } from "./concepts";
import { M141_ACTO1, M141_ACTO2, M141_ACTO3, M141_ACTO4, M141_ACTO5, M141_ACTO6, M141_ACTO7, M141_MESA, M141_RONDA1, M141_RONDA2, M141_RONDA3, M141_RONDA4, M141_RONDA5, M141_RONDA6, M141_RONDA7 } from "./items-m141";
import { M141, M141_DEBATES, M141_LADDERS } from "./mission-m141";
import { CIRROSIS_SOURCES } from "./sources";

export const CIRROSIS: ContentPack = {
  campaign: { id: "cirrosis", matriz: "GA-07", title: "Cirrosis", eje: "digestiva-cronica", missions: [M141.id] },
  missions: [M141],
  concepts: CIRROSIS_CONCEPTS,
  items: [...M141_ACTO1, ...M141_RONDA1, ...M141_ACTO2, ...M141_RONDA2, ...M141_ACTO3, ...M141_RONDA3, ...M141_ACTO4, ...M141_RONDA4, ...M141_ACTO5, ...M141_RONDA5, ...M141_ACTO6, ...M141_RONDA6, ...M141_ACTO7, ...M141_RONDA7, ...M141_MESA],
  debates: M141_DEBATES,
  ladders: M141_LADDERS,
  sources: CIRROSIS_SOURCES,
};
