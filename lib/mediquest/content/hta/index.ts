import type { ContentPack } from "../../types";
import { HTA_CONCEPTS } from "./concepts";
import { M21_ACTO1_ITEMS, M21_ACTO2_ITEMS, M21_RONDA_ACTO1, M21_RONDA_ACTO2 } from "./items-m21-a12";
import { M21_ACTO3_ITEMS, M21_ACTO4_ITEMS, M21_RONDA_ACTO3, M21_RONDA_ACTO4 } from "./items-m21-a34";
import { M21_ACTO5_ITEMS, M21_ACTO6_ITEMS, M21_RONDA_ACTO5, M21_RONDA_ACTO6 } from "./items-m21-a56";
import { M21_ACTO7_ITEMS, M21_MESA, M21_RONDA_ACTO7 } from "./items-m21-a78";
import { M21, M21_DEBATES, M21_LADDERS } from "./mission-m21";
import { HTA_SOURCES } from "./sources";

export const HTA: ContentPack = {
  campaign: { id: "hta", matriz: "CV-01", title: "Hipertensión arterial y riesgo cardiovascular", eje: "cardiovascular", missions: [M21.id] },
  missions: [M21],
  concepts: HTA_CONCEPTS,
  items: [
    ...M21_ACTO1_ITEMS,
    ...M21_RONDA_ACTO1,
    ...M21_ACTO2_ITEMS,
    ...M21_RONDA_ACTO2,
    ...M21_ACTO3_ITEMS,
    ...M21_RONDA_ACTO3,
    ...M21_ACTO4_ITEMS,
    ...M21_RONDA_ACTO4,
    ...M21_ACTO5_ITEMS,
    ...M21_RONDA_ACTO5,
    ...M21_ACTO6_ITEMS,
    ...M21_RONDA_ACTO6,
    ...M21_ACTO7_ITEMS,
    ...M21_RONDA_ACTO7,
    ...M21_MESA,
  ],
  debates: M21_DEBATES,
  ladders: M21_LADDERS,
  sources: HTA_SOURCES,
};
