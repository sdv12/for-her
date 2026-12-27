import type { CasoDetective } from "../types";

/*
 * Estado hiperglucémico hiperosmolar en una mujer mayor con diabetes tipo 2, desencadenado por una infección urinaria
 * y con una tiazida reciente. Los pesos son aproximaciones docentes (cuánto inclina cada dato), no razones de
 * verosimilitud publicadas.
 */
export const CASO_EHH: CasoDetective = {
  id: "det-ehh-elena",
  expediente: "diabetes",
  titulo: "La abuela que no se despierta",
  dificultad: 2,
  presentacion:
    "Elena, 74 años, vive sola. La hija la encuentra en la cama, somnolienta y confundida; hace días que «está rara». Sabe que tiene diabetes desde hace años. Llega a la guardia en ambulancia.",
  inicial: ["Somnolienta, responde con palabras sueltas", "TA 95/60 mmHg, FC 112 lpm, FR 20, T 37,9 °C, SatO2 95%", "Peso estimado 60 kg"],
  limite: 11,
  candidatos: [
    { id: "ehh", nombre: "Estado hiperglucémico hiperosmolar", descarte: "Es el diagnóstico: glucemia muy alta, osmolalidad efectiva mayor de 320, sin acidosis ni cetosis importantes." },
    { id: "cad", nombre: "Cetoacidosis diabética", descarte: "Se descarta con el pH y el bicarbonato casi normales y la cetonemia baja. Puede haber cuadros mixtos: por eso se miden los dos." },
    { id: "hipoglucemia", nombre: "Hipoglucemia", descarte: "La glucemia capilar la descarta en un minuto. Es lo primero que se mide en toda alteración de conciencia." },
    { id: "acv", nombre: "Accidente cerebrovascular", descarte: "Sin foco neurológico y con una causa metabólica que explica el sensorio. Si al corregir no mejora, o aparece un foco, se pide imagen." },
    { id: "meningitis", nombre: "Meningitis o encefalitis", descarte: "Sin rigidez de nuca, sin cefalea y con un foco urinario claro. La punción lumbar no se indica de entrada." },
    { id: "hiponatremia", nombre: "Hiponatremia por tiazidas", descarte: "El sodio medido es normal y, corregido por la glucemia, en realidad está alto: falta agua, no sobra." },
  ],
  principal: "ehh",
  desencadenantes: [
    { id: "itu", nombre: "Infección urinaria", descarte: "Presente: disuria previa, leucocituria y nitritos. Es el desencadenante." },
    { id: "tiazida", nombre: "Diurético tiazídico reciente", descarte: "Contribuye: aumenta la diuresis y la glucemia. Figura entre los fármacos que precipitan el cuadro." },
    { id: "neumonia", nombre: "Neumonía", descarte: "Auscultación y radiografía sin infiltrados." },
    { id: "iam", nombre: "Infarto de miocardio", descarte: "ECG sin isquemia. En personas mayores con diabetes puede ser silente: si hay dudas se pide troponina." },
    { id: "omision", nombre: "Abandono del tratamiento", descarte: "Según la hija toma la medicación." },
  ],
  desencadenante: ["itu", "tiazida"],
  pistas: [
    // Anamnesis
    { id: "a-poliuria", categoria: "anamnesis", pide: "¿Orinaba mucho o tenía sed?", resultado: "Desde hace 5 días orina mucho y toma poco: «no tenía ganas de levantarse».", relevancia: "util", por: "La poliuria con poca ingesta de agua es el motor del cuadro: la glucosuria arrastra agua y, en una persona mayor que no siente sed o no puede tomar, se deshidrata en días.", pesos: { ehh: 1.5, cad: 0.8 } },
    { id: "a-disuria", categoria: "anamnesis", pide: "¿Síntomas urinarios?", resultado: "Hace una semana se quejaba de ardor al orinar.", relevancia: "util", por: "Buscar el desencadenante es parte del diagnóstico: las infecciones son la causa más frecuente.", pesos: { itu: 1.5, ehh: 0.3 } },
    { id: "a-farmacos", categoria: "anamnesis", pide: "¿Qué medicación toma?", resultado: "Metformina 850 mg dos veces al día, la toma bien. Hace tres semanas le agregaron hidroclorotiazida para la presión.", relevancia: "clave", por: "Sin insulina ni sulfonilureas, una hipoglucemia es poco probable. La tiazida aumenta la diuresis y la glucemia; la metformina obliga a pensar en el riñón y en el lactato.", pesos: { ehh: 0.8, hiponatremia: 0.5, hipoglucemia: -1, tiazida: 2, omision: -2 } },
    { id: "a-abdomen", categoria: "anamnesis", pide: "¿Dolor abdominal o vómitos?", resultado: "Sin dolor abdominal. Un vómito aislado ayer.", relevancia: "util", por: "El dolor abdominal y los vómitos repetidos son típicos de la cetoacidosis; su ausencia inclina hacia el estado hiperosmolar.", pesos: { cad: -0.8, ehh: 0.3 } },
    { id: "a-cefalea", categoria: "anamnesis", pide: "¿Cefalea o algo raro al hablar o moverse?", resultado: "La hija no notó cefalea, ni boca torcida, ni que dejara de mover un lado.", relevancia: "neutro", por: "Orienta, pero en una persona confundida la anamnesis neurológica es poco confiable: manda el examen.", pesos: { acv: -0.5, meningitis: -0.3 } },
    // Examen
    { id: "e-neuro", categoria: "examen", pide: "Examen neurológico", resultado: "Desorientada, Glasgow 13. Sin foco motor, pupilas simétricas y reactivas, sin rigidez de nuca.", relevancia: "clave", por: "Separa lo metabólico (alteración global, sin foco) de lo estructural. La rigidez de nuca se busca siempre que haya fiebre y confusión.", pesos: { acv: -2, meningitis: -2, ehh: 0.5, hiponatremia: 0.3 } },
    { id: "e-respiracion", categoria: "examen", pide: "Patrón respiratorio y aliento", resultado: "Respiración regular, sin Kussmaul. Sin aliento cetónico.", relevancia: "util", por: "La respiración de Kussmaul es la compensación de una acidosis metabólica. Si no está, la cetoacidosis importante es poco probable.", pesos: { cad: -1.5, ehh: 0.5 } },
    { id: "e-hidratacion", categoria: "examen", pide: "Signos de deshidratación", resultado: "Mucosas secas, signo del pliegue positivo, relleno capilar de 4 segundos.", relevancia: "util", por: "Cuantifica la pérdida de agua, que en el estado hiperosmolar es mayor que en la cetoacidosis (puede llegar a 8–12 litros).", pesos: { ehh: 1, cad: 0.5, hiponatremia: -0.5 } },
    { id: "e-pulmon", categoria: "examen", pide: "Auscultación pulmonar", resultado: "Murmullo vesicular conservado, sin crepitantes.", relevancia: "util", por: "Busca un desencadenante frecuente: la neumonía.", pesos: { neumonia: -1.5 } },
    { id: "e-abdomen", categoria: "examen", pide: "Palpación abdominal y puño percusión", resultado: "Abdomen blando, dolor suprapúbico leve. Puño percusión negativa.", relevancia: "neutro", por: "Orienta a cistitis más que a pielonefritis; no cambia el diagnóstico principal.", pesos: { itu: 0.5 } },
    // Laboratorio
    { id: "l-glucemia", categoria: "laboratorio", pide: "Glucemia capilar y plasmática", resultado: "Capilar: «HI» (fuera de rango). Plasmática: 1020 mg/dL.", relevancia: "clave", por: "Es lo primero en cualquier alteración de conciencia. Descarta la hipoglucemia y muestra una hiperglucemia que en la cetoacidosis rara vez llega a tanto.", pesos: { ehh: 2.5, cad: 1, hipoglucemia: -6, hiponatremia: -0.5 } },
    { id: "l-gases", categoria: "laboratorio", pide: "Gasometría venosa", resultado: "pH 7,34 · bicarbonato 19 mEq/L · pCO2 36 mmHg.", relevancia: "clave", por: "Sin acidosis importante no hay cetoacidosis. El bicarbonato apenas bajo puede ser por lactato (hipoperfusión) o algo de cetosis por ayuno.", pesos: { cad: -2.5, ehh: 1 }, confirma: true },
    { id: "l-cetonas", categoria: "laboratorio", pide: "Cetonemia (beta-hidroxibutirato)", resultado: "0,9 mmol/L.", relevancia: "clave", por: "La insulina residual de la tipo 2 alcanza para frenar la lipólisis y la cetogénesis, aunque no alcance para la glucemia: por eso hay poca cetosis.", pesos: { cad: -1.5, ehh: 1 }, confirma: true },
    { id: "l-iono", categoria: "laboratorio", pide: "Ionograma", resultado: "Na 138 · K 4,9 · Cl 102 mEq/L.", relevancia: "clave", por: "El sodio medido es normal, pero con 1020 de glucemia el corregido está alto (falta agua libre). El potasio normal esconde un déficit corporal total.", pesos: { hiponatremia: -3, ehh: 0.5 } },
    { id: "l-osm", categoria: "laboratorio", pide: "Osmolalidad efectiva calculada", resultado: "333 mOsm/kg (2 × Na + glucemia / 18).", relevancia: "clave", por: "Es el criterio que define el cuadro (más de 320) y explica el sensorio: el agua sale de las neuronas hacia el plasma hiperosmolar.", pesos: { ehh: 2.5, cad: -0.3 }, confirma: true },
    { id: "l-renal", categoria: "laboratorio", pide: "Urea y creatinina", resultado: "Urea 120 mg/dL · creatinina 2,1 mg/dL (la basal era 0,9).", relevancia: "util", por: "Insuficiencia renal aguda prerrenal por la deshidratación. Al bajar el filtrado se pierde la vía de escape de la glucosa y la glucemia sube todavía más. Obliga a suspender la metformina.", pesos: { ehh: 0.8 } },
    { id: "l-orina", categoria: "laboratorio", pide: "Orina completa", resultado: "Leucocituria abundante, nitritos positivos, glucosuria 4+, cetonuria en trazas.", relevancia: "clave", por: "Confirma el foco urinario. La cetonuria mínima va en contra de una cetoacidosis.", pesos: { itu: 2.5, cad: -0.5 } },
    { id: "l-hemograma", categoria: "laboratorio", pide: "Hemograma", resultado: "Leucocitos 14.500/mm³ con neutrofilia. Hematocrito 48%.", relevancia: "util", por: "Apoya una infección. El hematocrito alto es hemoconcentración.", pesos: { itu: 0.5, meningitis: 0.2, ehh: 0.3 } },
    { id: "l-hba1c", categoria: "laboratorio", pide: "Hemoglobina glicosilada", resultado: "10,8%.", relevancia: "neutro", por: "Habla del control de los últimos meses. Sirve para planear el alta, no cambia nada de lo que se hace en la guardia.", pesos: {} },
    { id: "l-cultivos", categoria: "laboratorio", pide: "Urocultivo y hemocultivos", resultado: "Tomados. Resultado en 48 a 72 horas.", relevancia: "util", por: "Se toman antes del antibiótico para poder ajustarlo después.", pesos: { itu: 0.3 } },
    // Imágenes
    { id: "i-rx", categoria: "imagenes", pide: "Radiografía de tórax", resultado: "Sin infiltrados ni derrame.", relevancia: "util", por: "Completa la búsqueda del desencadenante en una persona mayor con fiebre.", pesos: { neumonia: -2 } },
    { id: "i-tc", categoria: "imagenes", pide: "TC de cerebro sin contraste", resultado: "Sin lesiones agudas.", relevancia: "neutro", por: "Sin foco y con una causa metabólica que explica el sensorio, no hace falta de entrada; se pide si aparece un foco o si no mejora al corregir. Una TC normal en las primeras horas no descarta un infarto.", pesos: { acv: -1 } },
    { id: "i-eco", categoria: "imagenes", pide: "Ecografía abdominal", resultado: "Sin hallazgos relevantes.", relevancia: "innecesario", por: "No responde ninguna pregunta del caso y demora la reanimación.", pesos: {} },
    // Específicos
    { id: "s-ecg", categoria: "especificos", pide: "Electrocardiograma", resultado: "Taquicardia sinusal. Sin ondas T picudas ni signos de isquemia.", relevancia: "util", por: "Busca un infarto silente como desencadenante y muestra el efecto del potasio sobre el corazón antes del resultado de laboratorio.", pesos: { iam: -1.5 } },
    { id: "s-pl", categoria: "especificos", pide: "Punción lumbar", resultado: "No se realiza: sin rigidez de nuca, sin cefalea y con un foco infeccioso explicado.", relevancia: "innecesario", por: "Es invasiva y no está indicada sin sospecha clínica de infección del sistema nervioso. Se reconsidera si el sensorio no mejora.", pesos: { meningitis: -0.5 } },
  ],
  informe: {
    fisiopatologia:
      "En la tipo 2 queda algo de insulina: no alcanza para que la glucosa entre al músculo, pero sí para frenar la lipólisis. Por eso hay hiperglucemia extrema sin cetoacidosis. La glucosuria arrastra agua (diuresis osmótica), la persona mayor no repone lo que pierde, baja el filtrado renal y la glucosa ya no se elimina: la glucemia sube más. El plasma hiperosmolar saca agua de las neuronas y eso produce la alteración de conciencia, que se correlaciona con la osmolalidad.",
    conducta:
      "Reanimación con solución fisiológica (es la medida principal y por sí sola baja la glucemia), control del potasio antes de la insulina, insulina en infusión a dosis bajas cuando el potasio lo permite, descenso lento de la osmolalidad para evitar el edema cerebral, antibiótico para la infección urinaria, suspensión de la metformina y de la tiazida, y prevención de la trombosis.",
    temas: ["comp-agudas", "laboratorio", "diferenciales", "fp-sistemica"],
    fuentes: ["ada", "sad", "rpg-farreras"],
    verificar: [
      "Criterios vigentes del estado hiperglucémico hiperosmolar (glucemia, osmolalidad efectiva, pH, bicarbonato y cetonemia); el consenso internacional se actualizó.",
      "Factor de corrección del sodio por la glucemia (1,6 o 2,4 mEq/L por cada 100 mg/dL) y velocidad máxima de descenso de la osmolalidad.",
    ],
  },
};
