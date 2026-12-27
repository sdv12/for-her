import type { Farmaco } from "../types";

/* Fichas de fármacos de la sepsis. Dosis, en "verificar". */
export const FARMACOS_SEPSIS: Record<string, Farmaco> = {
  noradrenalina: {
    id: "noradrenalina",
    nombre: "Noradrenalina",
    grupo: "Catecolaminas vasopresoras",
    diana: "Receptores alfa-1 del músculo liso vascular (potente) y beta-1 cardíacos (moderado).",
    mecanismo: "La vasoconstricción alfa-1 sube la resistencia vascular y el retorno venoso; el efecto beta-1 sostiene la contractilidad. Sube la presión media con poca taquicardia.",
    efectos: "Restituye la presión de perfusión en el shock distributivo. Aumenta la precarga al contraer el lecho venoso.",
    indicaciones: "Vasopresor de primera elección en el shock séptico, cuando persiste la hipotensión pese a los líquidos o en hipotensión grave mientras se reanima.",
    contraindicaciones: "No reemplaza la reposición de volumen en la hipovolemia. Precaución en isquemia arterial periférica o mesentérica.",
    adversos: "Isquemia digital y periférica, arritmias, isquemia mesentérica, necrosis tisular si se extravasa (se prefiere vía central; por vía periférica, en vena grande y por poco tiempo).",
    interacciones: "Los antidepresivos tricíclicos y los IMAO aumentan su efecto. Se titula junto con vasopresina o adrenalina si hace falta un segundo agente.",
    eleccion: "Se elige sobre la dopamina porque produce menos arritmias y se asoció a mejor evolución. Se titula hasta la meta de presión media y se reevalúa la perfusión.",
    fuentes: ["goodman-sepsis", "ssc"],
    verificar: ["Dosis de inicio, umbral para agregar vasopresina y meta de presión media según la Surviving Sepsis Campaign vigente."],
  },
  "piperacilina-tazobactam": {
    id: "piperacilina-tazobactam",
    nombre: "Piperacilina-tazobactam",
    grupo: "Betalactámicos con inhibidor de betalactamasas",
    diana: "Proteínas fijadoras de penicilina de la pared bacteriana; el tazobactam inhibe muchas betalactamasas.",
    mecanismo: "Inhibe la síntesis del peptidoglicano y produce la lisis bacteriana. El tazobactam protege a la piperacilina de betalactamasas comunes. Su efecto depende del tiempo por encima de la concentración inhibitoria mínima.",
    efectos: "Bactericida de amplio espectro: grampositivos sensibles, enterobacterias, Pseudomonas aeruginosa y anaerobios.",
    indicaciones: "Empírico en sepsis asociada al cuidado de la salud, abdominal, neutropenia febril y cuando hay riesgo de Pseudomonas, según la epidemiología local.",
    contraindicaciones: "Alergia grave a betalactámicos. No cubre Staphylococcus aureus resistente a meticilina ni gérmenes atípicos, y es poco fiable frente a productores de betalactamasas de espectro extendido.",
    adversos: "Alergia, diarrea (incluida la asociada a Clostridioides difficile), citopenias con el uso prolongado, nefrotoxicidad aumentada asociada a vancomicina.",
    interacciones: "Vancomicina (más lesión renal). Metotrexato (menor eliminación). Ajustar la dosis al filtrado glomerular.",
    eleccion: "Se elige cuando se necesita cubrir gramnegativos incluida Pseudomonas y anaerobios a la vez. Se desescala con los cultivos para reducir resistencia.",
    fuentes: ["goodman-sepsis", "sadi", "mandell"],
    verificar: ["Dosis, infusión extendida y ajuste renal según las recomendaciones vigentes y la epidemiología local."],
  },
};
