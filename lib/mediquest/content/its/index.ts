import type { ContentPack } from "../../types";
import { ITS_CONCEPTS } from "./concepts";
import { M91_ACTO1, M91_ACTO2, M91_ACTO3, M91_ACTO4, M91_ACTO5, M91_ACTO6, M91_ACTO7, M91_MESA, M91_RONDA1, M91_RONDA2, M91_RONDA3, M91_RONDA4, M91_RONDA5, M91_RONDA6, M91_RONDA7 } from "./items-m91";
import { M91, M91_DEBATES, M91_LADDERS } from "./mission-m91";
import { ITS_SOURCES } from "./sources";

export const ITS: ContentPack = {
  campaign: { id: "its", matriz: "IN-05", title: "ITS y sífilis", eje: "salud-sexual", missions: [M91.id] },
  missions: [M91],
  concepts: ITS_CONCEPTS,
  items: [...M91_ACTO1, ...M91_RONDA1, ...M91_ACTO2, ...M91_RONDA2, ...M91_ACTO3, ...M91_RONDA3, ...M91_ACTO4, ...M91_RONDA4, ...M91_ACTO5, ...M91_RONDA5, ...M91_ACTO6, ...M91_RONDA6, ...M91_ACTO7, ...M91_RONDA7, ...M91_MESA],
  debates: M91_DEBATES,
  ladders: M91_LADDERS,
  sources: ITS_SOURCES,
};
