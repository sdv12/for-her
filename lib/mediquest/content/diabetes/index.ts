import type { ContentPack } from "../../types";
import { DIABETES_CONCEPTS } from "./concepts";
import { M11_ACTO1_ITEMS } from "./items-m11-acto1";
import { M11, M11_DEBATES, M11_LADDERS } from "./mission-m11";
import { DIABETES_SOURCES } from "./sources";

export const DIABETES: ContentPack = {
  campaign: { id: "diabetes", matriz: "EN-01", title: "Diabetes Mellitus", eje: "diabetes", missions: [M11.id] },
  missions: [M11],
  concepts: DIABETES_CONCEPTS,
  items: M11_ACTO1_ITEMS,
  debates: M11_DEBATES,
  ladders: M11_LADDERS,
  sources: DIABETES_SOURCES,
};
