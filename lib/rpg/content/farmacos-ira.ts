import type { Farmaco } from "../types";

/* Fichas de fármacos de las IRA en pediatría. Dosis, en "verificar". */
export const FARMACOS_IRA: Record<string, Farmaco> = {
  salbutamol: {
    id: "salbutamol",
    nombre: "Salbutamol",
    grupo: "Agonistas beta-2 de acción corta",
    diana: "Receptores beta-2 adrenérgicos del músculo liso bronquial.",
    mecanismo: "Activa la adenilato ciclasa, sube el AMP cíclico y relaja el músculo liso de la vía aérea; también mejora la limpieza mucociliar. Actúa en minutos y dura pocas horas.",
    efectos: "Broncodilatación rápida cuando la obstrucción se debe a broncoespasmo. En la bronquiolitis el efecto es escaso porque predominan el edema y los tapones de moco.",
    indicaciones: "Crisis de asma y síndrome bronquial obstructivo con respuesta. En la bronquiolitis, solo como prueba terapéutica según la recomendación local, que se continúa si mejora el puntaje.",
    contraindicaciones: "Hipersensibilidad. Precaución en taquiarritmias, cardiopatías con taquicardia mal tolerada, hipertiroidismo e hipopotasemia.",
    adversos: "Taquicardia, temblor, irritabilidad, hipopotasemia, hiperglucemia leve. En la bronquiolitis puede bajar transitoriamente la saturación por alteración de la ventilación-perfusión.",
    interacciones: "Los bloqueantes beta no selectivos antagonizan su efecto. Con diuréticos y corticoides aumenta el riesgo de hipopotasemia.",
    eleccion: "Se elige por su comienzo rápido por vía inhalatoria con aerocámara, preferida a la nebulización en la mayoría de los casos.",
    fuentes: ["goodman-ira", "sap-ira"],
    verificar: ["Dosis por peso, intervalos y forma de administración según la recomendación vigente."],
  },
};
