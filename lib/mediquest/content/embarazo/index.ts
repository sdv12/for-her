import type { ContentPack } from "../../types";
import { EMBARAZO_CONCEPTS } from "./concepts";
import { M41_ACTO1, M41_ACTO2, M41_ACTO3, M41_ACTO4, M41_ACTO5, M41_ACTO6, M41_ACTO7, M41_MESA, M41_RONDA1, M41_RONDA2, M41_RONDA3, M41_RONDA4, M41_RONDA5, M41_RONDA6, M41_RONDA7 } from "./items-m41";
import { M41, M41_DEBATES, M41_LADDERS } from "./mission-m41";
import { EMBARAZO_SOURCES } from "./sources";

export const EMBARAZO: ContentPack = {
  campaign: { id: "embarazo", matriz: "OB-01", title: "Embarazo normal y control prenatal", eje: "embarazo", missions: [M41.id] },
  missions: [M41],
  concepts: EMBARAZO_CONCEPTS,
  items: [...M41_ACTO1, ...M41_RONDA1, ...M41_ACTO2, ...M41_RONDA2, ...M41_ACTO3, ...M41_RONDA3, ...M41_ACTO4, ...M41_RONDA4, ...M41_ACTO5, ...M41_RONDA5, ...M41_ACTO6, ...M41_RONDA6, ...M41_ACTO7, ...M41_RONDA7, ...M41_MESA],
  debates: M41_DEBATES,
  ladders: M41_LADDERS,
  sources: EMBARAZO_SOURCES,
};
