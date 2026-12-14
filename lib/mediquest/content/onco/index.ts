import type { ContentPack } from "../../types";
import { ONCO_CONCEPTS } from "./concepts";
import { M191_ACTO1, M191_ACTO2, M191_ACTO3, M191_ACTO4, M191_ACTO5, M191_ACTO6, M191_ACTO7, M191_MESA, M191_RONDA1, M191_RONDA2, M191_RONDA3, M191_RONDA4, M191_RONDA5, M191_RONDA6, M191_RONDA7 } from "./items-m191";
import { M191, M191_DEBATES, M191_LADDERS } from "./mission-m191";
import { ONCO_SOURCES } from "./sources";

export const ONCO: ContentPack = {
  campaign: { id: "onco", matriz: "ON-01", title: "Bases de oncología", eje: "neoplasias", missions: [M191.id] },
  missions: [M191],
  concepts: ONCO_CONCEPTS,
  items: [...M191_ACTO1, ...M191_RONDA1, ...M191_ACTO2, ...M191_RONDA2, ...M191_ACTO3, ...M191_RONDA3, ...M191_ACTO4, ...M191_RONDA4, ...M191_ACTO5, ...M191_RONDA5, ...M191_ACTO6, ...M191_RONDA6, ...M191_ACTO7, ...M191_RONDA7, ...M191_MESA],
  debates: M191_DEBATES,
  ladders: M191_LADDERS,
  sources: ONCO_SOURCES,
};
