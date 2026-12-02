import type { ContentPack } from "../../types";
import { SEPSIS_CONCEPTS } from "./concepts";
import { M31_ACTO1_ITEMS, M31_ACTO2_ITEMS, M31_RONDA_ACTO1, M31_RONDA_ACTO2 } from "./items-m31-a12";
import { M31_ACTO3_ITEMS, M31_ACTO4_ITEMS, M31_RONDA_ACTO3, M31_RONDA_ACTO4 } from "./items-m31-a34";
import { M31_ACTO5_ITEMS, M31_ACTO6_ITEMS, M31_RONDA_ACTO5, M31_RONDA_ACTO6 } from "./items-m31-a56";
import { M31_ACTO7_ITEMS, M31_MESA, M31_RONDA_ACTO7 } from "./items-m31-a78";
import { M31, M31_DEBATES, M31_LADDERS } from "./mission-m31";
import { SEPSIS_SOURCES } from "./sources";

export const SEPSIS: ContentPack = {
  campaign: { id: "sepsis", matriz: "IN-01", title: "Sepsis y shock séptico", eje: "infecciones", missions: [M31.id] },
  missions: [M31],
  concepts: SEPSIS_CONCEPTS,
  items: [
    ...M31_ACTO1_ITEMS,
    ...M31_RONDA_ACTO1,
    ...M31_ACTO2_ITEMS,
    ...M31_RONDA_ACTO2,
    ...M31_ACTO3_ITEMS,
    ...M31_RONDA_ACTO3,
    ...M31_ACTO4_ITEMS,
    ...M31_RONDA_ACTO4,
    ...M31_ACTO5_ITEMS,
    ...M31_RONDA_ACTO5,
    ...M31_ACTO6_ITEMS,
    ...M31_RONDA_ACTO6,
    ...M31_ACTO7_ITEMS,
    ...M31_RONDA_ACTO7,
    ...M31_MESA,
  ],
  debates: M31_DEBATES,
  ladders: M31_LADDERS,
  sources: SEPSIS_SOURCES,
};
