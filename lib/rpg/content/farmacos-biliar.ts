import type { Farmaco } from "../types";

/* Fichas de fármacos de la patología biliar. Dosis y esquemas, en "verificar". */
export const FARMACOS_BILIAR: Record<string, Farmaco> = {
  "ampicilina-sulbactam": {
    id: "ampicilina-sulbactam",
    nombre: "Ampicilina-sulbactam",
    grupo: "Betalactámicos con inhibidor de betalactamasas",
    diana: "Proteínas fijadoras de penicilina de la pared bacteriana; el sulbactam inhibe betalactamasas.",
    mecanismo: "La ampicilina inhibe la síntesis del peptidoglicano y lisa la bacteria; el sulbactam bloquea muchas betalactamasas y la protege. El efecto depende del tiempo por encima de la concentración inhibitoria mínima.",
    efectos: "Cubre estreptococos, enterococo sensible, muchas enterobacterias productoras de betalactamasas comunes y anaerobios.",
    indicaciones: "Infecciones biliares e intraabdominales comunitarias leves a moderadas, como la colecistitis aguda, según la resistencia local de Escherichia coli. También infecciones de piel, aspiración y mordeduras.",
    contraindicaciones: "Alergia grave a penicilinas. En infecciones graves, intrahospitalarias o con alta resistencia local de enterobacterias se prefiere otro esquema.",
    adversos: "Alergia, diarrea, colitis por Clostridioides difficile, erupción en la mononucleosis, elevación transitoria de transaminasas.",
    interacciones: "El alopurinol aumenta las erupciones. Puede potenciar los anticoagulantes orales. Requiere ajuste en la insuficiencia renal.",
    eleccion: "Se elige porque cubre con un solo fármaco enterobacterias y anaerobios de la vía biliar; se ajusta con los cultivos.",
    fuentes: ["goodman-cirrosis", "sis-iai"],
    verificar: ["Dosis, ajuste renal y lugar frente a la resistencia local según la guía vigente."],
  },
  ursodesoxicolico: {
    id: "ursodesoxicolico",
    nombre: "Ácido ursodesoxicólico",
    grupo: "Ácidos biliares",
    diana: "Secreción hepática de colesterol y pool de ácidos biliares.",
    mecanismo: "Reduce la secreción de colesterol a la bilis y su absorción intestinal, y aumenta la proporción de un ácido biliar hidrofílico: la bilis se desatura y los cálculos de colesterol se disuelven lentamente.",
    efectos: "Disolución lenta de cálculos pequeños de colesterol en vesículas que funcionan; previene cálculos durante el descenso rápido de peso; mejora la colestasis en algunas enfermedades hepáticas.",
    indicaciones: "Cálculos pequeños de colesterol con vesícula funcionante en quien no puede o no quiere operarse, prevención en la cirugía bariátrica, colangitis biliar primaria.",
    contraindicaciones: "Cálculos pigmentarios o calcificados, vesícula excluida, colecistitis o colangitis aguda, obstrucción de la vía biliar.",
    adversos: "Diarrea; en general bien tolerado. Los cálculos recurren con frecuencia al suspenderlo.",
    interacciones: "Los quelantes de ácidos biliares (colestiramina) y los antiácidos con aluminio reducen su absorción. Los estrógenos y los fibratos aumentan el colesterol biliar y se oponen a su efecto.",
    eleccion: "Se elige solo en casos seleccionados: no reemplaza a la colecistectomía en la litiasis sintomática.",
    fuentes: ["goodman-cirrosis", "sabiston"],
    verificar: ["Dosis y duración según la indicación vigente."],
  },
};
