import type { Source } from "../../types";

/* Fuentes de la campaña de diarrea aguda y SUH. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const DIARREA_SOURCES: Source[] = [
  { id: "sap-diarrea", title: "Consenso de diarrea aguda en la infancia (vigente)", author: "Sociedad Argentina de Pediatría", kind: "consenso", scope: "Evaluación de la deshidratación, rehidratación oral, alimentación y uso de antibióticos" },
  { id: "oms-diarrea", title: "Tratamiento de la diarrea: manual para médicos y otros profesionales de la salud", author: "Organización Mundial de la Salud", kind: "guia", scope: "Planes A, B y C, sales de rehidratación oral y zinc" },
  { id: "sap-suh", title: "Consenso de síndrome urémico hemolítico (vigente)", author: "Sociedad Argentina de Pediatría", kind: "consenso", scope: "Diagnóstico, manejo y prevención del SUH" },
  { id: "msal-suh", title: "Vigilancia y prevención del síndrome urémico hemolítico", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Notificación obligatoria y medidas de prevención" },
  { id: "nelson", title: "Tratado de pediatría", author: "Nelson", kind: "libro", scope: "Gastroenteritis, deshidratación, SUH e insuficiencia renal en el niño" },
  { id: "guyton-dia", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Absorción intestinal, cotransporte sodio-glucosa y compartimentos líquidos" },
  { id: "robbins-dia", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Enterocolitis infecciosa y microangiopatía trombótica" },
  { id: "mandell-dia", title: "Enfermedades infecciosas. Principios y práctica", author: "Mandell, Douglas y Bennett", kind: "libro", scope: "Escherichia coli productora de toxina Shiga, rotavirus y Shigella" },
  { id: "msal-rotavirus", title: "Calendario Nacional de Vacunación: vacuna contra rotavirus", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Esquema e indicaciones de la vacuna contra rotavirus" },
];
