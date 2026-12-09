import type { ContentPack } from "../../types";
import { TBC_CONCEPTS } from "./concepts";
import { M101_ACTO1, M101_ACTO2, M101_ACTO3, M101_ACTO4, M101_ACTO5, M101_ACTO6, M101_ACTO7, M101_MESA, M101_RONDA1, M101_RONDA2, M101_RONDA3, M101_RONDA4, M101_RONDA5, M101_RONDA6, M101_RONDA7 } from "./items-m101";
import { M101, M101_DEBATES, M101_LADDERS } from "./mission-m101";
import { TBC_SOURCES } from "./sources";

export const TBC: ContentPack = {
  campaign: { id: "tbc", matriz: "IN-03", title: "Tuberculosis", eje: "infecciones", missions: [M101.id] },
  missions: [M101],
  concepts: TBC_CONCEPTS,
  items: [...M101_ACTO1, ...M101_RONDA1, ...M101_ACTO2, ...M101_RONDA2, ...M101_ACTO3, ...M101_RONDA3, ...M101_ACTO4, ...M101_RONDA4, ...M101_ACTO5, ...M101_RONDA5, ...M101_ACTO6, ...M101_RONDA6, ...M101_ACTO7, ...M101_RONDA7, ...M101_MESA],
  debates: M101_DEBATES,
  ladders: M101_LADDERS,
  sources: TBC_SOURCES,
};
