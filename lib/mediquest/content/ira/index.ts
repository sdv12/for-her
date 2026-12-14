import type { ContentPack } from "../../types";
import { IRA_CONCEPTS } from "./concepts";
import { M181_ACTO1, M181_ACTO2, M181_ACTO3, M181_ACTO4, M181_ACTO5, M181_ACTO6, M181_ACTO7, M181_MESA, M181_RONDA1, M181_RONDA2, M181_RONDA3, M181_RONDA4, M181_RONDA5, M181_RONDA6, M181_RONDA7 } from "./items-m181";
import { M181, M181_DEBATES, M181_LADDERS } from "./mission-m181";
import { IRA_SOURCES } from "./sources";

export const IRA: ContentPack = {
  campaign: { id: "ira", matriz: "PE-03", title: "Infecciones respiratorias en pediatría", eje: "respiratorio", missions: [M181.id] },
  missions: [M181],
  concepts: IRA_CONCEPTS,
  items: [...M181_ACTO1, ...M181_RONDA1, ...M181_ACTO2, ...M181_RONDA2, ...M181_ACTO3, ...M181_RONDA3, ...M181_ACTO4, ...M181_RONDA4, ...M181_ACTO5, ...M181_RONDA5, ...M181_ACTO6, ...M181_RONDA6, ...M181_ACTO7, ...M181_RONDA7, ...M181_MESA],
  debates: M181_DEBATES,
  ladders: M181_LADDERS,
  sources: IRA_SOURCES,
};
