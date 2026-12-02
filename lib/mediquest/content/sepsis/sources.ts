import type { Source } from "../../types";

/*
 * Fuentes de la campaña de sepsis. Sin ediciones, capítulos ni páginas mientras no estén verificadas
 * (blueprint 8). Lo que depende del documento vigente va en `verify` de cada concepto o desafío.
 */
export const SEPSIS_SOURCES: Source[] = [
  { id: "sepsis-3", title: "Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3)", author: "Singer y colaboradores, JAMA", kind: "consenso", scope: "Definiciones de sepsis y shock séptico, SOFA y qSOFA" },
  { id: "ssc", title: "Surviving Sepsis Campaign: guías internacionales de manejo de la sepsis y el shock séptico (edición vigente)", author: "Society of Critical Care Medicine y European Society of Intensive Care Medicine", kind: "guia", scope: "Tamizaje, reanimación, antibióticos, vasopresores, corticoides y cuidados generales" },
  { id: "sadi", title: "Recomendaciones de la Sociedad Argentina de Infectología (vigentes)", author: "Sociedad Argentina de Infectología", kind: "consenso", scope: "Tratamiento empírico de infecciones urinarias y sepsis según epidemiología local" },
  { id: "sati", title: "Recomendaciones de la Sociedad Argentina de Terapia Intensiva (vigentes)", author: "Sociedad Argentina de Terapia Intensiva", kind: "consenso", scope: "Manejo del paciente crítico con sepsis" },
  { id: "msal-vacunas", title: "Calendario Nacional de Vacunación y lineamientos técnicos", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Vacunas del adulto mayor: antigripal, neumococo y otras" },
  { id: "mandell", title: "Enfermedades infecciosas. Principios y práctica", author: "Mandell, Douglas y Bennett", kind: "libro", scope: "Infección urinaria, bacteriemia por gramnegativos y antimicrobianos" },
  { id: "harrison", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Sepsis, shock, lesión renal aguda y delirium" },
  { id: "robbins-sepsis", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Inflamación, shock séptico, CID y pielonefritis" },
  { id: "abbas", title: "Inmunología celular y molecular", author: "Abbas, Lichtman y Pillai", kind: "libro", scope: "Inmunidad innata, receptores de patrones y citoquinas" },
  { id: "guyton-sepsis", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Microcirculación, intercambio capilar, equilibrio ácido-base y shock" },
  { id: "goodman-sepsis", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Antibióticos, vasopresores, corticoides y metformina" },
  { id: "latarjet-sepsis", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Riñón, uréter y vía urinaria" },
  { id: "argente-sepsis", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Semiología de la fiebre, la perfusión, el sensorio y la puñopercusión" },
];
