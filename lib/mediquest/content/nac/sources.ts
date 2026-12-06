import type { Source } from "../../types";

/* Fuentes de la campaña de neumonía de la comunidad. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const NAC_SOURCES: Source[] = [
  { id: "sadi-nac", title: "Guía de neumonía adquirida en la comunidad en adultos (SADI y sociedades afines, vigente)", author: "Sociedad Argentina de Infectología", kind: "consenso", scope: "Etiología, estratificación, tratamiento empírico y prevención en Argentina" },
  { id: "ats-idsa", title: "Diagnosis and treatment of adults with community-acquired pneumonia", author: "American Thoracic Society e Infectious Diseases Society of America", kind: "guia", scope: "Criterios de gravedad, estudios microbiológicos y tratamiento" },
  { id: "bts-curb", title: "Guidelines for the management of community acquired pneumonia in adults (CURB-65)", author: "British Thoracic Society", kind: "guia", scope: "Score CURB-65 y decisión de internación" },
  { id: "msal-vacunas-nac", title: "Calendario Nacional de Vacunación: vacunas antineumocócicas y antigripal en adultos", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Indicaciones de vacunación en adultos y grupos de riesgo" },
  { id: "robbins-nac", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Neumonía lobar, fases anatomopatológicas y derrame" },
  { id: "guyton-nac", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Ventilación-perfusión, cortocircuito e hipoxemia" },
  { id: "argente-nac", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Síndrome de condensación, derrame pleural y dolor pleurítico" },
  { id: "latarjet-nac", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Árbol bronquial, lóbulos pulmonares y pleura" },
  { id: "mandell-nac", title: "Enfermedades infecciosas. Principios y práctica", author: "Mandell, Douglas y Bennett", kind: "libro", scope: "Neumococo, atípicos, Legionella y antimicrobianos" },
  { id: "goodman-nac", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Betalactámicos, macrólidos y quinolonas" },
];
