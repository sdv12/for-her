import type { ContentPack } from "../../types";
import { DIABETES_CONCEPTS } from "./concepts";
import { DIABETES_CONCEPTS_2 } from "./concepts-2";
import { DIABETES_CONCEPTS_3 } from "./concepts-3";
import { M11_ACTO1_ITEMS } from "./items-m11-acto1";
import { M11_ACTO2_ITEMS, M11_RONDA_ACTO2, M11_RONDA_DIFERENCIALES } from "./items-m11-acto2";
import { M11_ACTO3_ITEMS, M11_RONDA_ACTO3 } from "./items-m11-acto3";
import { M11_ACTO4_ITEMS, M11_RONDA_ACTO4 } from "./items-m11-acto4";
import { M11_ACTO5_ITEMS, M11_RONDA_ACTO5 } from "./items-m11-acto5";
import { M11_ACTO6_ITEMS, M11_RONDA_ACTO6 } from "./items-m11-acto6";
import { M11_ACTO7_ITEMS, M11_MESA, M11_RONDA_ACTO7 } from "./items-m11-acto7";
import { M11, M11_DEBATES, M11_LADDERS } from "./mission-m11";
import { DIABETES_SOURCES } from "./sources";

export const DIABETES: ContentPack = {
  campaign: { id: "diabetes", matriz: "EN-01", title: "Diabetes Mellitus", eje: "diabetes", missions: [M11.id] },
  missions: [M11],
  concepts: [...DIABETES_CONCEPTS, ...DIABETES_CONCEPTS_2, ...DIABETES_CONCEPTS_3],
  items: [
    ...M11_ACTO1_ITEMS,
    ...M11_RONDA_DIFERENCIALES,
    ...M11_ACTO2_ITEMS,
    ...M11_RONDA_ACTO2,
    ...M11_ACTO3_ITEMS,
    ...M11_RONDA_ACTO3,
    ...M11_ACTO4_ITEMS,
    ...M11_RONDA_ACTO4,
    ...M11_ACTO5_ITEMS,
    ...M11_RONDA_ACTO5,
    ...M11_ACTO6_ITEMS,
    ...M11_RONDA_ACTO6,
    ...M11_ACTO7_ITEMS,
    ...M11_RONDA_ACTO7,
    ...M11_MESA,
  ],
  debates: M11_DEBATES,
  ladders: M11_LADDERS,
  sources: DIABETES_SOURCES,
};
