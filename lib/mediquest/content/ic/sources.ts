import type { Source } from "../../types";

/* Fuentes de la campaña de insuficiencia cardíaca. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const IC_SOURCES: Source[] = [
  { id: "sac-ic", title: "Consenso de insuficiencia cardíaca (vigente)", author: "Sociedad Argentina de Cardiología", kind: "consenso", scope: "Diagnóstico, clasificación por fracción de eyección, tratamiento de la insuficiencia cardíaca crónica y aguda" },
  { id: "esc-ic", title: "Guidelines for the diagnosis and treatment of acute and chronic heart failure (vigentes)", author: "European Society of Cardiology", kind: "guia", scope: "Pilares del tratamiento con fracción de eyección reducida, insuficiencia cardíaca aguda, péptidos natriuréticos" },
  { id: "guyton-ic", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Ley de Frank-Starling, gasto cardíaco, presión capilar pulmonar y edema" },
  { id: "robbins-ic", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Remodelado ventricular, congestión pulmonar y hepática, miocardiopatía chagásica" },
  { id: "goodman-ic", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Diuréticos, IECA y ARA II, betabloqueantes, antagonistas mineralocorticoides, AINE" },
  { id: "argente-ic", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Disnea, ortopnea, ingurgitación yugular, tercer ruido, edemas" },
];
