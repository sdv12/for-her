import type { ContentPack } from "../../types";
import { IC_CONCEPTS } from "./concepts";
import { M121_ACTO1, M121_ACTO2, M121_ACTO3, M121_ACTO4, M121_ACTO5, M121_ACTO6, M121_ACTO7, M121_MESA, M121_RONDA1, M121_RONDA2, M121_RONDA3, M121_RONDA4, M121_RONDA5, M121_RONDA6, M121_RONDA7 } from "./items-m121";
import { M121, M121_DEBATES, M121_LADDERS } from "./mission-m121";
import { IC_SOURCES } from "./sources";

export const IC: ContentPack = {
  campaign: { id: "ic", matriz: "CV-05", title: "Insuficiencia cardíaca", eje: "cardiovascular", missions: [M121.id] },
  missions: [M121],
  concepts: IC_CONCEPTS,
  items: [...M121_ACTO1, ...M121_RONDA1, ...M121_ACTO2, ...M121_RONDA2, ...M121_ACTO3, ...M121_RONDA3, ...M121_ACTO4, ...M121_RONDA4, ...M121_ACTO5, ...M121_RONDA5, ...M121_ACTO6, ...M121_RONDA6, ...M121_ACTO7, ...M121_RONDA7, ...M121_MESA],
  debates: M121_DEBATES,
  ladders: M121_LADDERS,
  sources: IC_SOURCES,
};
