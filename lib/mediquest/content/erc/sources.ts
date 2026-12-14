import type { Source } from "../../types";

/* Fuentes de la campaña de enfermedad renal crónica. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const ERC_SOURCES: Source[] = [
  { id: "kdigo-erc", title: "Guía de práctica clínica para la evaluación y el manejo de la enfermedad renal crónica", author: "KDIGO (Kidney Disease: Improving Global Outcomes)", kind: "guia", scope: "Definición, estadios por filtrado y albuminuria, nefroprotección, complicaciones y derivación" },
  { id: "harrison-erc", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Enfermedad renal crónica, nefropatía diabética, hiperkalemia y diálisis" },
  { id: "guyton-erc", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Filtrado glomerular, concentración de la orina, equilibrio ácido-base y del potasio, eritropoyetina y vitamina D" },
  { id: "robbins-erc", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Nefropatía diabética, nefroesclerosis hipertensiva y riñón terminal" },
  { id: "goodman-erc", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "IECA, ARA II, inhibidores de SGLT2, ajuste de dosis en la insuficiencia renal" },
];
