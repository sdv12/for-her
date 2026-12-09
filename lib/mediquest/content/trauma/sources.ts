import type { Source } from "../../types";

/* Fuentes de la campaña de politraumatismo. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const TRAUMA_SOURCES: Source[] = [
  { id: "atls", title: "Advanced Trauma Life Support (ATLS), manual vigente", author: "American College of Surgeons, Committee on Trauma", kind: "guia", scope: "Revisión primaria (ABCDE), shock hemorrágico, trauma de tórax y abdomen, revisión secundaria" },
  { id: "phtls", title: "Prehospital Trauma Life Support (PHTLS), manual vigente", author: "National Association of Emergency Medical Technicians y American College of Surgeons", kind: "guia", scope: "Atención prehospitalaria, control de hemorragias exanguinantes, restricción de movimiento espinal" },
  { id: "sabiston-trauma", title: "Tratado de cirugía", author: "Sabiston", kind: "libro", scope: "Trauma torácico y abdominal, lesión esplénica, cirugía de control de daños" },
  { id: "michans-trauma", title: "Patología quirúrgica", author: "Michans", kind: "libro", scope: "Politraumatizado, neumotórax, hemotórax y trauma abdominal" },
  { id: "guyton-trauma", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Shock circulatorio, barorreceptores, retorno venoso y compensación" },
  { id: "latarjet-trauma", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Pared torácica, pleura, mediastino, bazo y su relación con las costillas" },
  { id: "msal-vacunas-asplenia", title: "Recomendaciones nacionales de vacunación: personas con asplenia", author: "Ministerio de Salud de la Nación", kind: "oficial", scope: "Vacunas antineumocócicas, antimeningocócicas y contra Haemophilus influenzae b en asplenia" },
];
