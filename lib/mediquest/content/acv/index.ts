import type { ContentPack } from "../../types";
import { ACV_CONCEPTS } from "./concepts";
import { M151_ACTO1, M151_ACTO2, M151_ACTO3, M151_ACTO4, M151_ACTO5, M151_ACTO6, M151_ACTO7, M151_MESA, M151_RONDA1, M151_RONDA2, M151_RONDA3, M151_RONDA4, M151_RONDA5, M151_RONDA6, M151_RONDA7 } from "./items-m151";
import { M151, M151_DEBATES, M151_LADDERS } from "./mission-m151";
import { ACV_SOURCES } from "./sources";

export const ACV: ContentPack = {
  campaign: { id: "acv", matriz: "NE-01", title: "Accidente cerebrovascular", eje: "neuro", missions: [M151.id] },
  missions: [M151],
  concepts: ACV_CONCEPTS,
  items: [...M151_ACTO1, ...M151_RONDA1, ...M151_ACTO2, ...M151_RONDA2, ...M151_ACTO3, ...M151_RONDA3, ...M151_ACTO4, ...M151_RONDA4, ...M151_ACTO5, ...M151_RONDA5, ...M151_ACTO6, ...M151_RONDA6, ...M151_ACTO7, ...M151_RONDA7, ...M151_MESA],
  debates: M151_DEBATES,
  ladders: M151_LADDERS,
  sources: ACV_SOURCES,
};
