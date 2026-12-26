import type { Source } from "@/lib/mediquest/types";

/*
 * Fuentes que suma Medical RPG a las de las campañas. Solo obra y autor: la edición, el año y el capítulo se agregan
 * cuando estén verificados contra el ejemplar que se usa.
 */
export const FUENTES_RPG: Record<string, Source> = {
  "rpg-harper": { id: "rpg-harper", title: "Bioquímica ilustrada", author: "Harper", kind: "libro", scope: "Metabolismo de hidratos de carbono, lípidos y cuerpos cetónicos" },
  "rpg-farreras": { id: "rpg-farreras", title: "Medicina interna", author: "Farreras y Rozman", kind: "libro", scope: "Diabetes mellitus: clínica, diagnóstico y tratamiento" },
  "rpg-oms-dm": { id: "rpg-oms-dm", title: "Definición, diagnóstico y clasificación de la diabetes mellitus", author: "Organización Mundial de la Salud", kind: "oficial", scope: "Criterios diagnósticos y categorías de glucemia intermedia" },
  "rpg-idf": { id: "rpg-idf", title: "Atlas de la diabetes (edición vigente)", author: "Federación Internacional de Diabetes", kind: "consenso", scope: "Prevalencia mundial y proporción sin diagnóstico" },
};
