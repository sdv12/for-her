import type { Source } from "../../types";

/* Fuentes de la campaña de asma. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ASMA_SOURCES: Source[] = [
  { id: "gina-asma", title: "Estrategia global para el manejo y la prevención del asma", author: "Global Initiative for Asthma (GINA)", kind: "guia", scope: "Diagnóstico, control, tratamiento escalonado, crisis y plan de acción" },
  { id: "harrison-asma", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Asma: fisiopatología, diagnóstico, crisis y tratamiento" },
  { id: "guyton-asma", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Mecánica respiratoria, resistencia de la vía aérea y gases en sangre" },
  { id: "robbins-asma", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Inflamación tipo 2, hipersensibilidad inmediata y remodelado de la vía aérea" },
  { id: "goodman-asma", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Agonistas beta 2, corticoides inhalados, antimuscarínicos y biológicos" },
  { id: "argente-asma", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Sibilancias, signos de dificultad respiratoria y espirometría" },
];
