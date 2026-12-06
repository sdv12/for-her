import type { Source } from "../../types";

/* Fuentes de la campaña de cardiopatía isquémica. Sin ediciones ni páginas mientras no estén verificadas (blueprint 8). */
export const CORONARIA_SOURCES: Source[] = [
  { id: "sac-sca", title: "Consensos de síndromes coronarios agudos (vigentes)", author: "Sociedad Argentina de Cardiología", kind: "consenso", scope: "Diagnóstico, reperfusión, antitrombóticos y prevención secundaria" },
  { id: "esc-sca", title: "Guía de síndromes coronarios agudos (vigente)", author: "European Society of Cardiology", kind: "guia", scope: "Tiempos de reperfusión, oxígeno, antitrombóticos y alta" },
  { id: "def-universal", title: "Cuarta definición universal de infarto de miocardio", author: "Thygesen y colaboradores (ESC/ACC/AHA/WHF)", kind: "consenso", scope: "Definición de infarto, lesión miocárdica y troponina" },
  { id: "harrison-ci", title: "Principios de medicina interna", author: "Harrison", kind: "libro", scope: "Cardiopatía isquémica, ECG e infarto de ventrículo derecho" },
  { id: "guyton-ci", title: "Tratado de fisiología médica", author: "Guyton y Hall", kind: "libro", scope: "Circulación coronaria, consumo de oxígeno y electrocardiograma" },
  { id: "robbins-ci", title: "Patología estructural y funcional", author: "Robbins y Cotran", kind: "libro", scope: "Placa aterosclerótica, trombosis y necrosis miocárdica" },
  { id: "latarjet-ci", title: "Anatomía humana", author: "Latarjet y Ruiz Liard", kind: "libro", scope: "Arterias coronarias y sistema de conducción" },
  { id: "goodman-ci", title: "Las bases farmacológicas de la terapéutica", author: "Goodman y Gilman", kind: "libro", scope: "Antiagregantes, anticoagulantes, nitratos, betabloqueantes y estatinas" },
  { id: "argente-ci", title: "Semiología médica", author: "Argente y Álvarez", kind: "libro", scope: "Semiología del dolor torácico" },
];
