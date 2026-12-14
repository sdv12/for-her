import type { ContentPack } from "../../types";
import { ERC_CONCEPTS } from "./concepts";
import { M161_ACTO1, M161_ACTO2, M161_ACTO3, M161_ACTO4, M161_ACTO5, M161_ACTO6, M161_ACTO7, M161_MESA, M161_RONDA1, M161_RONDA2, M161_RONDA3, M161_RONDA4, M161_RONDA5, M161_RONDA6, M161_RONDA7 } from "./items-m161";
import { M161, M161_DEBATES, M161_LADDERS } from "./mission-m161";
import { ERC_SOURCES } from "./sources";

export const ERC: ContentPack = {
  campaign: { id: "erc", matriz: "NU-02", title: "Enfermedad renal crónica", eje: "renal", missions: [M161.id] },
  missions: [M161],
  concepts: ERC_CONCEPTS,
  items: [...M161_ACTO1, ...M161_RONDA1, ...M161_ACTO2, ...M161_RONDA2, ...M161_ACTO3, ...M161_RONDA3, ...M161_ACTO4, ...M161_RONDA4, ...M161_ACTO5, ...M161_RONDA5, ...M161_ACTO6, ...M161_RONDA6, ...M161_ACTO7, ...M161_RONDA7, ...M161_MESA],
  debates: M161_DEBATES,
  ladders: M161_LADDERS,
  sources: ERC_SOURCES,
};
