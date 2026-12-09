import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 12.1 (Ramón, 72 años): insuficiencia cardíaca con fracción reducida descompensada por AINE y sal. */

/* ---------------- Acto I: la guardia ---------------- */
export const M121_ACTO1: Item[] = [
  free({
    id: "m121-def",
    speaker: "vega",
    prompt: "¿Qué es la insuficiencia cardíaca?",
    assesses: [{ concept: "ic-definicion", level: 2 }],
    model: "Es un sindrome clinico en el que el corazon no logra bombear la sangre que el organismo necesita, o solo lo logra con presiones de llenado altas. Da sintomas como disnea y cansancio, y signos de congestion como edemas, por una alteracion estructural o funcional del corazon.",
    rubric: rubric([pt("sindrome", "Es un síndrome.", "sindrome"), pt("bombear", "No bombea lo que se necesita o lo hace con presiones altas.", "bombe", "presiones de llenado", "gasto"), pt("congestion", "Síntomas y signos de congestión.", "congestion", "disnea", "edema")]),
    hints: hints("¿Es una enfermedad o un síndrome?", "Un síndrome.", "¿Qué falla?", "El bombeo o el llenado."),
    explanation: "Insuficiencia cardíaca es un punto de llegada de muchas enfermedades del corazón.",
    difficulty: 1,
    citations: [ref("sac-ic")],
  }),
  free({
    id: "m121-congestion",
    speaker: "nico",
    prompt: "Ramón no puede acostarse, se despierta ahogado, tiene las piernas hinchadas y aumentó 4 kilos en dos semanas. ¿Qué pensás?",
    assesses: [{ concept: "ic-semiologia", level: 4 }],
    model: "Pienso en una insuficiencia cardiaca descompensada con congestion: la ortopnea y la disnea paroxistica nocturna son congestion pulmonar, y los edemas con el aumento de peso son retencion de liquido. Con un infarto previo, la causa probable es isquemica.",
    rubric: rubric(
      [pt("ic", "Insuficiencia cardíaca descompensada.", "insuficiencia cardiaca", "\\bic\\b"), pt("ortopnea", "Ortopnea y disnea paroxística nocturna: congestión pulmonar.", "ortopnea", "paroxistica"), pt("liquido", "Edemas y peso: retención de líquido.", "retencion", "liquido", "peso")],
      [pt("isquemica", "Causa isquémica por el infarto previo.", "isquemic", "infarto")],
    ),
    hints: hints("¿Qué significa no poder acostarse?", "Ortopnea.", "¿Y los 4 kilos?", "Líquido retenido."),
    explanation: "Peso, edemas y ortopnea: la tríada de la congestión en la consulta.",
    difficulty: 2,
    citations: [ref("argente-ic")],
  }),
  chain({
    id: "m121-cadena-ortopnea",
    prompt: "¿Por qué Ramón se ahoga al acostarse? Armá la cadena.",
    assesses: [{ concept: "ic-starling", level: 3 }],
    start: "Ramón se acuesta",
    end: "Disnea que mejora al sentarse (ortopnea)",
    links: [
      { id: "retorno", label: "Vuelve más sangre de las piernas y el abdomen al corazón" },
      { id: "vi", label: "El ventrículo izquierdo enfermo no puede aumentar el gasto: sube la presión de llenado" },
      { id: "capilar", label: "La presión se transmite a las venas y los capilares pulmonares" },
      { id: "edema", label: "Pasa líquido al intersticio: el pulmón se pone rígido y cuesta respirar" },
    ],
    traps: [{ id: "diafragma", label: "Se ahoga porque la panza le aprieta el diafragma", why: "Puede sumar, pero la causa es el aumento del retorno venoso que el ventrículo no maneja." }],
    hints: hints("¿Qué pasa con la sangre de las piernas al acostarse?", "Vuelve al corazón.", "¿El ventrículo puede con más volumen?", "No: sube la presión."),
    explanation: "Contar almohadas es medir la congestión.",
    difficulty: 3,
    citations: [ref("guyton-ic")],
  }),
];

export const M121_RONDA1: Item[] = [
  connect({
    id: "m121-r1-signos",
    speaker: "nico",
    prompt: "Uní cada signo con su lado.",
    assesses: [{ concept: "ic-semiologia", level: 2 }],
    left: [
      { id: "ortopnea", label: "Ortopnea" },
      { id: "crepitantes", label: "Crepitantes bibasales" },
      { id: "yugulares", label: "Ingurgitación yugular" },
      { id: "hepatomegalia", label: "Hepatomegalia dolorosa" },
    ],
    right: [
      { id: "izq1", label: "Congestión pulmonar (izquierda)" },
      { id: "izq2", label: "Líquido en los alvéolos (izquierda)" },
      { id: "der1", label: "Presión venosa sistémica alta (derecha)" },
      { id: "der2", label: "Congestión hepática (derecha)" },
    ],
    pairs: [
      ["ortopnea", "izq1"],
      ["crepitantes", "izq2"],
      ["yugulares", "der1"],
      ["hepatomegalia", "der2"],
    ],
    hints: hints("¿Dónde se acumula si falla el izquierdo?", "En el pulmón.", "¿Y si falla el derecho?", "En las venas del cuerpo."),
    explanation: "La causa más frecuente de falla derecha es la falla izquierda.",
    difficulty: 1,
    citations: [ref("argente-ic")],
  }),
  choice({
    id: "m121-r1-desencadenantes",
    speaker: "nico",
    prompt: "¿Qué puede descompensar a una persona con insuficiencia cardíaca estable? Marcá todas.",
    assesses: [{ concept: "ic-causas", level: 3 }],
    multiple: true,
    options: [
      opt("sal", "Comer con mucha sal", true, "Retiene agua."),
      opt("aine", "Tomar AINE como el ibuprofeno", true, "Retienen sodio y bloquean los diuréticos."),
      opt("abandono", "Dejar la medicación", true, "Es de las causas más frecuentes."),
      opt("fa", "Una fibrilación auricular o una infección", true, "Aumentan la demanda o bajan el llenado."),
      opt("paracetamol", "Tomar paracetamol en dosis habituales", false, "No retiene sodio: es el analgésico preferido."),
    ],
    hints: hints("¿Qué retiene sodio?", "La sal y los AINE.", "¿Qué pasa si deja los remedios?", "Se descompensa."),
    explanation: "Toda descompensación tiene un desencadenante: hay que buscarlo.",
    difficulty: 2,
    citations: [ref("sac-ic")],
  }),
];

/* ---------------- Acto II: el examen y los estudios ---------------- */
export const M121_ACTO2: Item[] = [
  decision({
    id: "m121-estudios",
    speaker: "sofia",
    prompt: "¿Qué estudios pedís en la guardia?",
    assesses: [{ concept: "ic-diagnostico", level: 3 }],
    options: [
      { id: "ecg", label: "Electrocardiograma", relevance: "clave", why: "Busca isquemia aguda, infarto previo y arritmias." },
      { id: "rx", label: "Radiografía de tórax", relevance: "clave", why: "Congestión, cardiomegalia, derrame; descarta otras causas." },
      { id: "lab", label: "Péptido natriurético, troponina, función renal, ionograma y hemograma", relevance: "clave", why: "Apoya el diagnóstico y busca desencadenantes y complicaciones." },
      { id: "eco", label: "Ecocardiograma", relevance: "util", why: "Mide la fracción de eyección; puede hacerse en las primeras horas o días." },
      { id: "ergometria", label: "Ergometría en la guardia", relevance: "riesgoso", why: "Un esfuerzo en plena congestión es peligroso." },
    ],
    hints: hints("¿Qué estudio busca un infarto en minutos?", "El ECG.", "¿Qué marcador sube con el estiramiento del ventrículo?", "El BNP."),
    explanation: "Los estudios confirman, miden y buscan el desencadenante.",
    difficulty: 2,
    citations: [ref("esc-ic")],
  }),
  free({
    id: "m121-bnp",
    speaker: "vega",
    prompt: "¿Qué es el BNP y por qué sirve?",
    assesses: [{ concept: "ic-diagnostico", level: 3 }],
    model: "Es un peptido natriuretico que liberan los ventriculos cuando se estiran por exceso de volumen o presion. Un valor bajo hace muy improbable la insuficiencia cardiaca, y uno alto la apoya, aunque tambien sube con la edad, la insuficiencia renal y otras causas.",
    rubric: rubric([pt("ventriculo", "Lo liberan los ventrículos al estirarse.", "ventricul", "estira"), pt("negativo", "Un valor bajo la hace improbable.", "bajo", "improbable", "descarta")], [pt("otras", "Sube también por edad o insuficiencia renal.", "renal", "edad")]),
    hints: hints("¿Qué cavidad lo libera?", "El ventrículo.", "¿Cuándo?", "Al estirarse."),
    explanation: "El BNP es mejor para descartar que para confirmar.",
    difficulty: 2,
    citations: [ref("esc-ic")],
    verify: ["Puntos de corte vigentes."],
  }),
];

export const M121_RONDA2: Item[] = [
  choice({
    id: "m121-r2-rx",
    speaker: "sofia",
    prompt: "¿Qué esperás ver en la radiografía de Ramón? Marcá todas.",
    assesses: [{ concept: "ic-diagnostico", level: 2 }],
    multiple: true,
    options: [
      opt("cardiomegalia", "Cardiomegalia", true, "Ventrículo dilatado."),
      opt("redistribucion", "Redistribución del flujo hacia los vértices", true, "Primer signo de hipertensión venosa pulmonar."),
      opt("kerley", "Líneas B de Kerley", true, "Edema de los septos interlobulillares."),
      opt("derrame", "Derrame pleural bilateral", true, "Trasudado por congestión."),
      opt("cavidad", "Una cavidad apical", false, "Eso orienta a tuberculosis."),
    ],
    hints: hints("¿Cómo está el corazón?", "Grande.", "¿Y el pulmón?", "Congestivo."),
    explanation: "La radiografía cuenta la historia de la presión venosa pulmonar.",
    difficulty: 1,
    citations: [ref("sac-ic")],
  }),
  tf({
    id: "m121-r2-r3",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Un tercer ruido en un adulto de 72 años con disnea apoya la insuficiencia cardíaca.",
    answer: true,
    assesses: [{ concept: "ic-semiologia", level: 3 }],
    model: "Verdadero. El tercer ruido se produce por el llenado rapido de un ventriculo con presion alta y poco distensible; en un adulto mayor es un signo especifico de insuficiencia cardiaca, aunque en jovenes puede ser normal.",
    rubric: rubric([pt("llenado", "Llenado rápido de un ventrículo con presión alta.", "llenado", "presion"), pt("especifico", "Es específico en el adulto.", "especifico", "adulto")], [pt("joven", "En jóvenes puede ser normal.", "joven")]),
    hints: hints("¿En qué momento del ciclo aparece?", "En el llenado rápido.", "¿Es normal en un adulto mayor?", "No lo es."),
    explanation: "El galope por tercer ruido es de los signos más específicos.",
    difficulty: 2,
    citations: [ref("argente-ic")],
  }),
];

/* ---------------- Acto III: el tratamiento agudo ---------------- */
export const M121_ACTO3: Item[] = [
  decision({
    id: "m121-agudo",
    speaker: "vega",
    prompt: "Ramón: presión 150/90, frecuencia 104, saturación 89 %, crepitantes hasta la mitad de los campos, troponina negativa. ¿Qué hacés?",
    assesses: [{ concept: "ic-aguda", level: 4 }],
    options: [
      { id: "sentar", label: "Sentarlo y darle oxígeno para llevar la saturación a más de 90 %", relevance: "clave", why: "Baja el retorno venoso y corrige la hipoxemia." },
      { id: "furosemida", label: "Furosemida intravenosa", relevance: "clave", why: "Saca la congestión." },
      { id: "nitro", label: "Nitroglicerina si la presión lo permite", relevance: "util", why: "Baja la precarga y la poscarga." },
      { id: "desencadenante", label: "Suspender el ibuprofeno y buscar otros desencadenantes", relevance: "clave", why: "Sin corregir la causa, vuelve a descompensarse." },
      { id: "sueros", label: "Pasar solución fisiológica por la taquicardia", relevance: "riesgoso", why: "Agrega volumen a un paciente congestivo." },
    ],
    hints: hints("¿Le sobra o le falta líquido?", "Le sobra.", "¿Qué lo descompensó?", "Buscá en la medicación."),
    explanation: "Descongestionar y corregir el desencadenante.",
    difficulty: 3,
    citations: [ref("esc-ic")],
    verify: ["Dosis vigentes."],
  }),
  free({
    id: "m121-controles",
    speaker: "sofia",
    prompt: "Ya recibió furosemida. ¿Qué controlás en las próximas horas y días?",
    assesses: [{ concept: "ic-aguda", level: 3 }],
    model: "Controlo la diuresis y el balance, el peso diario, los sintomas y la saturacion, y en el laboratorio la creatinina y el potasio, porque el diuretico puede deshidratar, empeorar la funcion renal y bajar el potasio.",
    rubric: rubric([pt("diuresis", "Diuresis y balance.", "diuresis", "balance"), pt("peso", "Peso diario.", "peso"), pt("laboratorio", "Creatinina y potasio.", "potasio", "creatinina")]),
    hints: hints("¿Cómo sabés si orina lo suficiente?", "Midiendo la diuresis.", "¿Qué ion baja con la furosemida?", "El potasio."),
    explanation: "El peso es el mejor indicador de cuánto líquido sacaste.",
    difficulty: 2,
    citations: [ref("sac-ic")],
  }),
];

export const M121_RONDA3: Item[] = [
  choice({
    id: "m121-r3-furosemida",
    speaker: "nico",
    prompt: "¿Dónde actúa la furosemida?",
    assesses: [{ concept: "ic-aguda", level: 2 }],
    options: [
      opt("asa", "En la rama ascendente gruesa del asa de Henle, inhibiendo el cotransportador Na-K-2Cl", true, "Es un diurético de asa, muy potente."),
      opt("distal", "En el túbulo distal, como las tiazidas", false, "Eso es la hidroclorotiazida."),
      opt("colector", "En el colector, bloqueando la aldosterona", false, "Eso es la espironolactona."),
    ],
    hints: hints("¿Por qué se llama «de asa»?", "Actúa en el asa de Henle.", "¿Qué transportador?", "El Na-K-2Cl."),
    explanation: "Por eso baja el potasio: llega más sodio al distal y se intercambia por potasio.",
    difficulty: 2,
    citations: [ref("goodman-ic")],
  }),
  tf({
    id: "m121-r3-edema-agudo",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En el edema agudo de pulmón con mucho trabajo respiratorio, la ventilación no invasiva puede evitar la intubación.",
    answer: true,
    assesses: [{ concept: "ic-aguda", level: 3 }],
    model: "Verdadero. La presion positiva recluta alveolos, mejora la oxigenacion, baja el trabajo respiratorio y reduce la precarga y la poscarga del ventriculo izquierdo, y muchas veces evita la intubacion.",
    rubric: rubric([pt("alveolos", "Mejora la oxigenación y recluta alvéolos.", "alveol", "oxigenacion"), pt("carga", "Baja la precarga o la poscarga.", "precarga", "poscarga")], [pt("intubacion", "Evita la intubación.", "intubacion")]),
    hints: hints("¿Qué hace la presión positiva en el alvéolo?", "Lo abre.", "¿Y en el retorno venoso?", "Lo baja."),
    explanation: "Presión positiva: tratamiento respiratorio y hemodinámico a la vez.",
    difficulty: 3,
    citations: [ref("esc-ic")],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M121_ACTO4: Item[] = [
  chain({
    id: "m121-cadena-aine",
    prompt: "Ramón empezó ibuprofeno por la rodilla hace tres semanas. ¿Cómo lo descompensó? Armá la cadena.",
    assesses: [{ concept: "ic-aine", level: 4 }],
    start: "Ibuprofeno que inhibe la ciclooxigenasa",
    end: "Más volumen y congestión en un corazón que no lo tolera",
    links: [
      { id: "pg", label: "Bajan las prostaglandinas renales" },
      { id: "aferente", label: "Se contrae la arteriola aferente y baja la excreción de sodio" },
      { id: "diuretico", label: "Se reduce el efecto de la furosemida" },
    ],
    traps: [{ id: "estomago", label: "Lo descompensó porque le dañó el estómago", why: "El problema es renal: retención de sodio y agua y menos efecto del diurético." }],
    hints: hints("¿Qué fabrica la COX en el riñón?", "Prostaglandinas.", "¿Qué hacen esas prostaglandinas?", "Dilatan la aferente y ayudan a eliminar sodio."),
    explanation: "En la insuficiencia cardíaca, el riñón depende de las prostaglandinas.",
    difficulty: 3,
    citations: [ref("goodman-ic")],
  }),
  chain({
    id: "m121-cadena-neurohormonal",
    prompt: "¿Por qué el cuerpo «empeora» la insuficiencia cardíaca al intentar compensarla? Armá la cadena.",
    assesses: [{ concept: "ic-neurohormonal", level: 4 }],
    start: "Cae el gasto cardíaco",
    end: "Remodelado y progresión de la insuficiencia cardíaca",
    links: [
      { id: "activacion", label: "Se activan el simpático y el sistema renina-angiotensina-aldosterona" },
      { id: "retencion", label: "Retienen sodio y agua y contraen los vasos" },
      { id: "carga", label: "Aumentan la precarga, la poscarga y el trabajo del corazón" },
      { id: "fibrosis", label: "La angiotensina y la aldosterona promueven fibrosis e hipertrofia" },
    ],
    traps: [{ id: "solo-bueno", label: "La activación es siempre beneficiosa", why: "Compensa a corto plazo, pero sostenida daña el corazón: por eso bloquearla prolonga la vida." }],
    hints: hints("¿Qué sistemas se activan?", "Simpático y renina-angiotensina-aldosterona.", "¿Qué hacen a largo plazo?", "Remodelan el corazón."),
    explanation: "Los fármacos que prolongan la vida bloquean justamente estos sistemas.",
    difficulty: 4,
    citations: [ref("guyton-ic"), ref("robbins-ic")],
  }),
];

export const M121_RONDA4: Item[] = [
  choice({
    id: "m121-r4-starling",
    speaker: "sofia",
    prompt: "En la curva de Frank-Starling de un ventrículo enfermo, ¿qué pasa si aumenta el llenado?",
    assesses: [{ concept: "ic-starling", level: 3 }],
    options: [
      opt("plana", "El gasto casi no sube y la presión de llenado sí: aparece la congestión", true, "La curva está aplanada."),
      opt("sube", "El gasto sube igual que en un corazón sano", false, "Esa es la curva normal."),
      opt("baja", "Baja la presión de llenado", false, "Sube."),
    ],
    hints: hints("¿Cómo es la curva del ventrículo enfermo?", "Más plana y baja.", "¿Qué sube entonces?", "La presión de llenado."),
    explanation: "Más volumen ya no ayuda: solo congestiona.",
    difficulty: 2,
    citations: [ref("guyton-ic")],
  }),
  connect({
    id: "m121-r4-causas",
    speaker: "sofia",
    prompt: "Uní cada causa con su pista.",
    assesses: [{ concept: "ic-causas", level: 2 }],
    left: [
      { id: "isquemica", label: "Cardiopatía isquémica" },
      { id: "hipertensiva", label: "Cardiopatía hipertensiva" },
      { id: "chagas", label: "Miocardiopatía chagásica" },
      { id: "valvular", label: "Valvulopatía" },
    ],
    right: [
      { id: "q", label: "Ondas Q y alteración de la motilidad segmentaria" },
      { id: "hvi", label: "Hipertrofia ventricular izquierda" },
      { id: "bloqueo", label: "Bloqueo de rama derecha y aneurisma de la punta, con serología positiva" },
      { id: "soplo", label: "Soplo importante y válvula alterada en el eco" },
    ],
    pairs: [
      ["isquemica", "q"],
      ["hipertensiva", "hvi"],
      ["chagas", "bloqueo"],
      ["valvular", "soplo"],
    ],
    hints: hints("¿Qué deja un infarto en el ECG?", "Ondas Q.", "¿Qué causa propia de Argentina hay que buscar?", "El Chagas."),
    explanation: "Saber la causa cambia el tratamiento.",
    difficulty: 2,
    citations: [ref("sac-ic"), ref("robbins-ic")],
  }),
];

/* ---------------- Acto V: el ecocardiograma y los pilares ---------------- */
export const M121_ACTO5: Item[] = [
  free({
    id: "m121-fey",
    speaker: "vega",
    prompt: "Ecocardiograma: ventrículo izquierdo dilatado, hipoquinesia anterior, fracción de eyección 30 %. ¿Cómo la clasificás?",
    assesses: [{ concept: "ic-clasificacion", level: 3 }],
    model: "Es una insuficiencia cardiaca con fraccion de eyeccion reducida, porque es de 40 % o menos, de causa isquemica por la hipoquinesia anterior del infarto previo. Hoy esta en clase funcional IV por disnea en reposo, y habra que reclasificarla cuando se compense.",
    rubric: rubric([pt("reducida", "Fracción de eyección reducida.", "reducida"), pt("isquemica", "Causa isquémica.", "isquemic", "infarto")], [pt("nyha", "Clase funcional.", "clase", "nyha")]),
    hints: hints("¿Dónde está el corte de la fracción reducida?", "En 40 %.", "¿Qué indica la hipoquinesia anterior?", "Un infarto previo."),
    explanation: "La fracción de eyección decide qué fármacos prolongan la vida.",
    difficulty: 2,
    citations: [ref("esc-ic")],
  }),
  decision({
    id: "m121-pilares",
    speaker: "sofia",
    prompt: "Ramón ya está compensado. ¿Qué tratamiento de base le armás?",
    assesses: [{ concept: "ic-pilares", level: 4 }],
    options: [
      { id: "sra", label: "Inhibidor del sistema renina-angiotensina (ARA II o sacubitrilo-valsartán, porque el enalapril le daba tos)", relevance: "clave", why: "Reduce la mortalidad." },
      { id: "bb", label: "Betabloqueante en dosis baja, para subir de a poco", relevance: "clave", why: "Reduce la mortalidad y la muerte súbita." },
      { id: "arm", label: "Espironolactona controlando potasio y creatinina", relevance: "clave", why: "Reduce la mortalidad." },
      { id: "sglt2", label: "Inhibidor de SGLT2", relevance: "clave", why: "Reduce internaciones y mortalidad." },
      { id: "diuretico", label: "Diurético en la menor dosis que lo mantenga sin congestión", relevance: "util", why: "Alivia síntomas." },
      { id: "aine", label: "Volver al ibuprofeno para la rodilla", relevance: "riesgoso", why: "Lo descompensa." },
    ],
    hints: hints("¿Cuántos pilares hay?", "Cuatro.", "¿Qué bloquean?", "Los sistemas neurohormonales."),
    explanation: "Cuatro pilares para vivir más; el diurético para respirar mejor.",
    difficulty: 4,
    citations: [ref("esc-ic"), ref("sac-ic")],
    verify: ["Pilares y secuencia vigentes."],
  }),
];

export const M121_RONDA5: Item[] = [
  tf({
    id: "m121-r5-tos",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si el enalapril da tos seca, se puede cambiar por un ARA II, como el losartán.",
    answer: true,
    assesses: [{ concept: "ic-ieca-efectos", level: 2 }],
    model: "Verdadero. La tos de los IECA se debe a la acumulacion de bradicinina, porque la enzima convertidora tambien la degrada; los ARA II bloquean el receptor de angiotensina sin acumular bradicinina, asi que no dan tos.",
    rubric: rubric([pt("bradicinina", "Tos por bradicinina.", "bradicinina"), pt("ara", "El ARA II no la acumula.", "ara", "receptor", "losartan")]),
    hints: hints("¿Qué otra sustancia degrada la ECA?", "La bradicinina.", "¿El ARA II actúa en la enzima?", "No: en el receptor."),
    explanation: "Ramón había dejado el enalapril por la tos: había que cambiarlo, no suspenderlo.",
    difficulty: 2,
    citations: [ref("goodman-ic")],
  }),
  choice({
    id: "m121-r5-potasio",
    speaker: "nico",
    prompt: "¿Qué combinación aumenta más el riesgo de hiperkalemia?",
    assesses: [{ concept: "ic-ieca-efectos", level: 3 }],
    options: [
      opt("combo", "IECA o ARA II más espironolactona en una persona con insuficiencia renal", true, "Los dos bajan la acción de la aldosterona."),
      opt("furosemida", "Furosemida sola", false, "Baja el potasio."),
      opt("bb", "Betabloqueante solo", false, "Puede subirlo un poco, pero no es lo más riesgoso."),
    ],
    hints: hints("¿Qué hormona elimina potasio?", "La aldosterona.", "¿Qué fármacos la bloquean?", "Espironolactona e inhibidores del eje."),
    explanation: "Potasio y creatinina al iniciar y al subir la dosis.",
    difficulty: 3,
    citations: [ref("goodman-ic")],
  }),
];

/* ---------------- Acto VI: el betabloqueante ---------------- */
export const M121_ACTO6: Item[] = [
  free({
    id: "m121-bb",
    speaker: "vega",
    prompt: "La hija de Ramón pregunta: «¿Por qué le dan un remedio que hace latir más despacio a un corazón que ya funciona mal?».",
    assesses: [{ concept: "ic-betabloqueante", level: 4 }],
    model: "Porque en la insuficiencia cardiaca el simpatico esta activado de mas y, a la larga, dana el corazon. El betabloqueante lo protege de ese exceso, ayuda a que se recupere en parte y reduce la muerte subita. Por eso se empieza en dosis bajas con el paciente estable y se sube de a poco.",
    rubric: rubric(
      [pt("simpatico", "Bloquea el exceso de simpático que daña.", "simpatico", "adrenalina", "catecolaminas"), pt("protege", "Protege y prolonga la vida o reduce la muerte súbita.", "protege", "muerte subita", "vivir", "mortalidad"), pt("dosis", "Dosis baja y subida lenta.", "dosis baja", "de a poco", "lento")],
      [],
      [pen("plena", "Indica dosis plena en la descompensación.", { keywords: ["dosis plena ya"], misconception: "ic-bb-dosis-plena" })],
    ),
    hints: hints("¿Qué sistema está activado de más?", "El simpático.", "¿Cómo se empieza?", "Bajo y lento."),
    explanation: "Parece paradójico, pero es de los fármacos que más vida agregan.",
    difficulty: 3,
    citations: [ref("goodman-ic"), ref("esc-ic")],
  }),
];

export const M121_RONDA6: Item[] = [
  order({
    id: "m121-r6-titulacion",
    speaker: "sofia",
    prompt: "Ordená cómo se inicia el betabloqueante.",
    assesses: [{ concept: "ic-betabloqueante", level: 2 }],
    steps: [
      { id: "estable", label: "Paciente compensado, sin congestión importante" },
      { id: "baja", label: "Dosis inicial baja" },
      { id: "control", label: "Control de frecuencia, presión y síntomas" },
      { id: "subir", label: "Duplicar la dosis cada algunas semanas si lo tolera" },
      { id: "objetivo", label: "Llegar a la dosis objetivo o la máxima tolerada" },
    ],
    hints: hints("¿Cuándo se empieza?", "Con el paciente estable.", "¿Cómo se sube?", "De a poco."),
    explanation: "Empezar bajo, ir lento, pero llegar.",
    difficulty: 1,
    citations: [ref("esc-ic")],
  }),
  choice({
    id: "m121-r6-cuales",
    speaker: "sofia",
    prompt: "¿Qué betabloqueantes demostraron reducir la mortalidad en la insuficiencia cardíaca con fracción reducida?",
    assesses: [{ concept: "ic-betabloqueante", level: 2 }],
    options: [
      opt("correctos", "Carvedilol, bisoprolol y metoprolol de liberación prolongada", true, "Son los estudiados en esta indicación."),
      opt("atenolol", "Atenolol y propranolol", false, "No son los recomendados en esta indicación."),
      opt("todos", "Cualquier betabloqueante por igual", false, "No es efecto de clase en todos."),
    ],
    hints: hints("¿Es efecto de clase?", "No del todo.", "¿Cuáles se estudiaron?", "Carvedilol, bisoprolol, metoprolol."),
    explanation: "Se eligen los que tienen evidencia en insuficiencia cardíaca.",
    difficulty: 2,
    citations: [ref("esc-ic")],
  }),
];

/* ---------------- Acto VII: el alta ---------------- */
export const M121_ACTO7: Item[] = [
  free({
    id: "m121-educacion",
    speaker: "vega",
    prompt: "Ramón se va de alta. ¿Qué le enseñás a él y a su hija?",
    assesses: [{ concept: "ic-educacion", level: 4 }],
    model: "Que se pese todos los dias y consulte si sube unos 2 kilos en pocos dias o si vuelve la falta de aire o los edemas; que modere la sal, tome todos los remedios aunque se sienta bien, no tome ibuprofeno ni otros AINE y use paracetamol para la rodilla, se vacune contra la gripe y el neumococo y haga actividad fisica adaptada, con un control pronto.",
    rubric: rubric(
      [pt("peso", "Pesarse todos los días y consultar si sube.", "pes"), pt("sal", "Moderar la sal.", "sal"), pt("medicacion", "Adherencia a la medicación.", "remedios", "medicacion"), pt("aine", "Evitar AINE.", "ibuprofeno", "aine")],
      [pt("vacunas", "Vacunas.", "vacun"), pt("control", "Control pronto.", "control")],
    ),
    hints: hints("¿Qué medís en casa todos los días?", "El peso.", "¿Qué no tiene que tomar?", "Los AINE."),
    explanation: "Una buena educación al alta evita la próxima internación.",
    difficulty: 2,
    citations: [ref("sac-ic")],
  }),
];

export const M121_RONDA7: Item[] = [
  tf({
    id: "m121-r7-paracetamol",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Para el dolor de rodilla de Ramón, el paracetamol es preferible al ibuprofeno.",
    answer: true,
    assesses: [{ concept: "ic-aine", level: 3 }],
    model: "Verdadero. El paracetamol en dosis habituales no inhibe las prostaglandinas renales de forma relevante, asi que no retiene sodio ni bloquea los diureticos, a diferencia de los AINE.",
    rubric: rubric([pt("renal", "No afecta las prostaglandinas renales.", "prostaglandinas", "renal"), pt("sodio", "No retiene sodio.", "sodio", "no retiene")]),
    hints: hints("¿Cuál retiene sodio?", "El ibuprofeno.", "¿Y el paracetamol?", "No en dosis habituales."),
    explanation: "Revisar los medicamentos de venta libre es parte del tratamiento.",
    difficulty: 1,
    citations: [ref("goodman-ic")],
  }),
  choice({
    id: "m121-r7-chagas",
    speaker: "nico",
    prompt: "Ramón nació en Santiago del Estero. ¿Qué agregarías a su estudio?",
    assesses: [{ concept: "ic-chagas", level: 3 }],
    options: [
      opt("serologia", "Serología para Chagas", true, "En Argentina se busca en toda miocardiopatía, sobre todo con antecedente epidemiológico."),
      opt("nada", "Nada: ya se sabe que es isquémica", false, "Pueden coexistir; el Chagas cambia el seguimiento y el estudio de la familia."),
      opt("biopsia", "Biopsia endomiocárdica de rutina", false, "No es el primer paso."),
    ],
    hints: hints("¿Qué parásito afecta el corazón en Argentina?", "Trypanosoma cruzi.", "¿Cómo se busca?", "Con serología."),
    explanation: "El Chagas es una causa de insuficiencia cardíaca que no hay que olvidar acá.",
    difficulty: 2,
    citations: [ref("sac-ic")],
  }),
];

/* ---------------- Acto VIII: la mesa ---------------- */
const mesa = (id: string, prompt: string, concept: string, model: string, must: ReturnType<typeof pt>[], cite: string) =>
  free({
    id,
    speaker: "vega",
    prompt,
    long: true,
    assesses: [{ concept, level: 5 }],
    model,
    rubric: rubric(must),
    hints: hints("Ordená la respuesta.", "Definición primero.", "Después el mecanismo.", "Cerrá con la conducta."),
    explanation: "Respuesta de oral: definición, mecanismo, consecuencia y conducta.",
    difficulty: 4,
    citations: [ref(cite)],
  });

export const M121_MESA: Item[] = [
  mesa("m121-o-fisiopato", "Explicame la fisiopatología de la insuficiencia cardíaca.", "ic-neurohormonal",
    "Una lesion del corazon baja el gasto o sube las presiones de llenado. Por Frank-Starling, el ventriculo enfermo no aumenta el gasto con mas volumen y la presion se transmite al pulmon y a las venas: congestion. Se activan el simpatico y el sistema renina-angiotensina-aldosterona, que retienen sodio y agua y contraen los vasos; a largo plazo producen remodelado y fibrosis, y la enfermedad progresa.",
    [pt("starling", "Frank-Starling y congestión.", "starling", "congestion"), pt("simpatico", "Activación simpática.", "simpatico"), pt("raa", "Renina-angiotensina-aldosterona.", "renina", "aldosterona"), pt("remodelado", "Remodelado.", "remodelado", "fibrosis")], "guyton-ic"),
  mesa("m121-o-clinica", "¿Cómo diagnosticás una insuficiencia cardíaca?", "ic-semiologia",
    "Por la clinica: disnea de esfuerzo, ortopnea, disnea paroxistica nocturna, crepitantes y tercer ruido del lado izquierdo; ingurgitacion yugular, hepatomegalia y edemas del derecho. La apoyo con el peptido natriuretico, la radiografia y el electrocardiograma, y la confirmo con el ecocardiograma, que mide la fraccion de eyeccion y muestra la causa.",
    [pt("ortopnea", "Síntomas izquierdos.", "ortopnea"), pt("yugular", "Signos derechos.", "yugular", "edema"), pt("bnp", "Péptido natriurético.", "natriuretico", "bnp"), pt("eco", "Ecocardiograma y fracción de eyección.", "ecocardiograma", "fraccion")], "sac-ic"),
  mesa("m121-o-aguda", "¿Cómo tratás una insuficiencia cardíaca aguda con congestión?", "ic-aguda",
    "Siento al paciente, doy oxigeno si satura menos de 90 %, furosemida intravenosa y nitroglicerina si la presion es alta; ventilacion no invasiva si hay edema agudo de pulmon. Busco y corrijo el desencadenante, como AINE, sal, abandono, infeccion, arritmia o isquemia, y controlo diuresis, peso, creatinina y potasio.",
    [pt("diuretico", "Diurético intravenoso.", "furosemida", "diuretico"), pt("oxigeno", "Oxígeno o ventilación.", "oxigeno", "ventilacion"), pt("desencadenante", "Buscar el desencadenante.", "desencadenante"), pt("controles", "Controles.", "potasio", "peso", "diuresis")], "esc-ic"),
  mesa("m121-o-cronico", "¿Qué tratamiento prolonga la vida en la insuficiencia cardíaca con fracción reducida?", "ic-pilares",
    "Cuatro pilares: un inhibidor del sistema renina-angiotensina, IECA, ARA II o sacubitrilo-valsartan; un betabloqueante como carvedilol, bisoprolol o metoprolol, empezado bajo y subido de a poco; un antagonista mineralocorticoide como la espironolactona; y un inhibidor de SGLT2. Los diureticos alivian la congestion pero no prolongan la vida.",
    [pt("sra", "Inhibidor del sistema renina-angiotensina.", "ieca", "ara", "sacubitrilo"), pt("bb", "Betabloqueante.", "betabloqueante", "carvedilol"), pt("arm", "Espironolactona.", "espironolactona", "mineralocorticoide"), pt("sglt2", "Inhibidor de SGLT2.", "sglt2", "dapagliflozina", "empagliflozina")], "esc-ic"),
  mesa("m121-o-educacion", "¿Qué le enseñás a un paciente con insuficiencia cardíaca para que no vuelva a internarse?", "ic-educacion",
    "A pesarse todos los dias y consultar si sube unos 2 kilos en pocos dias, moderar la sal, tomar la medicacion aunque se sienta bien, evitar los AINE, vacunarse contra la gripe y el neumococo, hacer actividad fisica adaptada y reconocer los signos de alarma como la falta de aire al acostarse o los edemas.",
    [pt("peso", "Peso diario.", "pes"), pt("sal", "Sal.", "sal"), pt("aine", "Evitar AINE.", "aine"), pt("alarma", "Signos de alarma.", "alarma", "falta de aire", "edemas")], "sac-ic"),
  mesa("m121-o-integracion", "Integrá: ¿qué une a Ramón con Raúl y con Roberto?", "ic-causas",
    "Raul tenia hipertension y Roberto un sindrome coronario: son las dos causas mas frecuentes de insuficiencia cardiaca. La hipertension sostenida hipertrofia el ventriculo y el infarto deja una zona que no se contrae; en ambos casos el remodelado puede terminar en una insuficiencia cardiaca como la de Ramon. Por eso controlar la presion y tratar bien el infarto previene la insuficiencia cardiaca.",
    [pt("hta", "La hipertensión es causa.", "hipertension"), pt("infarto", "El infarto es causa.", "infarto", "coronario"), pt("remodelado", "Remodelado.", "remodelado", "hipertrof"), pt("prevenir", "Prevención.", "previene", "prevenir")], "sac-ic"),
];
