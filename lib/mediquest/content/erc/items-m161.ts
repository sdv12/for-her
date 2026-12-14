import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 16.1 (Andrés, 58 años): enfermedad renal crónica G4 A3 por diabetes e hipertensión, con hiperkalemia, anemia y alteración mineral. */

/* ---------------- Acto I: la consulta ---------------- */
export const M161_ACTO1: Item[] = [
  free({
    id: "m161-def",
    speaker: "vega",
    prompt: "¿Qué es la enfermedad renal crónica?",
    assesses: [{ concept: "erc-definicion", level: 2 }],
    model: "Es una alteracion de la estructura o la funcion del rinon que dura mas de 3 meses: filtrado glomerular menor de 60 o marcadores de dano como la albuminuria. Suele ser silenciosa hasta etapas avanzadas.",
    rubric: rubric([pt("tiempo", "Más de 3 meses.", "3 meses", "tres meses"), pt("filtrado", "Filtrado menor de 60.", "60", "filtrado"), pt("dano", "O marcadores de daño como albuminuria.", "albuminuria", "dano")]),
    hints: hints("¿Cuánto tiempo tiene que durar?", "Más de 3 meses.", "¿Alcanza con el filtrado?", "También cuentan los marcadores de daño."),
    explanation: "Tiempo, filtrado y daño: las tres patas de la definición.",
    difficulty: 1,
    citations: [ref("kdigo-erc")],
  }),
  free({
    id: "m161-sospecha",
    speaker: "nico",
    prompt: "Andrés tiene diabetes hace 15 años e hipertensión. En el control: creatinina 2,4, filtrado estimado 29 y cociente albúmina/creatinina de 650 mg/g. ¿Qué tiene y en qué estadio está?",
    assesses: [{ concept: "erc-clasificacion", level: 4 }],
    model: "Tiene una enfermedad renal cronica, probablemente por nefropatia diabetica con componente hipertensivo. Con filtrado de 29 esta en G4 y con albuminuria de 650 en A3: riesgo muy alto. Hay que confirmar que dure mas de 3 meses y derivarlo a nefrologia.",
    rubric: rubric(
      [pt("erc", "Enfermedad renal crónica.", "enfermedad renal cronica", "\\berc\\b"), pt("g4", "G4.", "g4"), pt("a3", "A3.", "a3"), pt("diabetica", "Por diabetes e hipertensión.", "diabet", "hipertens")],
      [pt("nefro", "Derivar a nefrología.", "nefrolog")],
    ),
    hints: hints("¿Entre qué valores de filtrado está G4?", "Entre 15 y 29.", "¿Y una albuminuria de más de 300?", "Es A3."),
    explanation: "El estadio se nombra con las dos letras: G y A.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
  }),
  chain({
    id: "m161-cadena-nicturia",
    prompt: "¿Por qué Andrés se levanta tres veces por noche a orinar? Armá la cadena.",
    assesses: [{ concept: "erc-fisiopatologia", level: 3 }],
    start: "Pérdida progresiva de nefronas",
    end: "Nicturia",
    links: [
      { id: "carga", label: "Cada nefrona que queda recibe más carga de solutos" },
      { id: "diuresis", label: "Esa carga arrastra agua: diuresis osmótica por nefrona" },
      { id: "concentrar", label: "Se pierde la capacidad de concentrar la orina (isostenuria)" },
      { id: "volumen", label: "Hace falta más volumen de orina, también de noche, para eliminar los solutos" },
    ],
    traps: [{ id: "prostata", label: "Orina de noche solo por la próstata", why: "Puede sumar, pero la isostenuria de la enfermedad renal explica la nicturia sin obstrucción." }],
    hints: hints("¿Qué pasa con las nefronas que quedan?", "Trabajan de más.", "¿Puede concentrar la orina?", "No: queda isostenúrica."),
    explanation: "La nicturia es de los primeros síntomas, y casi nadie la pregunta.",
    difficulty: 3,
    citations: [ref("guyton-erc")],
  }),
];

export const M161_RONDA1: Item[] = [
  connect({
    id: "m161-r1-estadios",
    speaker: "nico",
    prompt: "Uní cada filtrado con su estadio.",
    assesses: [{ concept: "erc-clasificacion", level: 2 }],
    left: [
      { id: "g1", label: "Filtrado 95 con albuminuria" },
      { id: "g3a", label: "Filtrado 52" },
      { id: "g4", label: "Filtrado 22" },
      { id: "g5", label: "Filtrado 11" },
    ],
    right: [
      { id: "e1", label: "G1" },
      { id: "e3a", label: "G3a" },
      { id: "e4", label: "G4" },
      { id: "e5", label: "G5" },
    ],
    pairs: [
      ["g1", "e1"],
      ["g3a", "e3a"],
      ["g4", "e4"],
      ["g5", "e5"],
    ],
    hints: hints("¿Dónde empieza G3?", "Debajo de 60.", "¿Y G5?", "Debajo de 15."),
    explanation: "Un filtrado normal con albuminuria también es enfermedad renal crónica.",
    difficulty: 1,
    citations: [ref("kdigo-erc")],
  }),
  choice({
    id: "m161-r1-causas",
    speaker: "nico",
    prompt: "¿Qué puede causar una enfermedad renal crónica? Marcá todas.",
    assesses: [{ concept: "erc-causas", level: 2 }],
    multiple: true,
    options: [
      opt("diabetes", "Diabetes", true, "La causa más frecuente."),
      opt("hta", "Hipertensión", true, "La segunda."),
      opt("glomerulo", "Glomerulonefritis", true, "Primarias o por enfermedades sistémicas."),
      opt("poliquistosis", "Poliquistosis renal", true, "Hereditaria."),
      opt("litiasis-unica", "Un cálculo único que se expulsó sin complicaciones", false, "No deja daño crónico por sí solo."),
    ],
    hints: hints("¿Cuáles son las dos más frecuentes?", "Diabetes e hipertensión.", "¿Hay causas hereditarias?", "La poliquistosis."),
    explanation: "Buscar la enfermedad renal en diabéticos e hipertensos es parte del control.",
    difficulty: 1,
    citations: [ref("harrison-erc")],
  }),
];

/* ---------------- Acto II: los estudios ---------------- */
export const M161_ACTO2: Item[] = [
  decision({
    id: "m161-estudios",
    speaker: "sofia",
    prompt: "¿Qué pedís para completar el estudio de Andrés?",
    assesses: [{ concept: "erc-diagnostico", level: 3 }],
    options: [
      { id: "ionograma", label: "Ionograma, estado ácido-base, calcio, fósforo, PTH y hemograma", relevance: "clave", why: "Busca las complicaciones." },
      { id: "eco", label: "Ecografía renal", relevance: "clave", why: "Tamaño, ecogenicidad y descarta obstrucción." },
      { id: "sedimento", label: "Sedimento urinario", relevance: "util", why: "Hematuria o cilindros sugieren una glomerulopatía." },
      { id: "biopsia", label: "Biopsia renal de entrada", relevance: "innecesario", why: "Con diabetes de larga data, retinopatía y albuminuria progresiva, la causa es clara." },
      { id: "contraste", label: "Tomografía con contraste iodado", relevance: "riesgoso", why: "Nefrotóxico con filtrado de 29, y no aporta." },
    ],
    hints: hints("¿Qué estudio muestra el tamaño de los riñones?", "La ecografía.", "¿Qué complicaciones buscás en sangre?", "Potasio, ácido-base, calcio y fósforo, anemia."),
    explanation: "Estudiar la enfermedad renal es buscar su causa y sus complicaciones.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
  }),
  free({
    id: "m161-tfg",
    speaker: "vega",
    prompt: "¿Por qué se usa el filtrado estimado y no la creatinina sola?",
    assesses: [{ concept: "erc-diagnostico", level: 3 }],
    model: "Porque la creatinina depende de la masa muscular, la edad y el sexo, y sube tarde: hay que perder mucho filtrado antes de que salga del rango normal. Las ecuaciones como CKD-EPI corrigen por esas variables y estiman mejor el filtrado.",
    rubric: rubric([
      pt("musculo", "Depende de la masa muscular.", "muscul"),
      pt("tarde", "Sube tarde.", "tarde"),
      pt("ecuacion", "Las ecuaciones corrigen.", "ecuacion", "ckd-epi"),
    ]),
    hints: hints("¿De dónde sale la creatinina?", "Del músculo.", "¿Cuándo empieza a subir?", "Tarde."),
    explanation: "Una mujer mayor y delgada puede tener creatinina normal con filtrado bajo.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
  }),
];

export const M161_RONDA2: Item[] = [
  choice({
    id: "m161-r2-cronicidad",
    speaker: "sofia",
    prompt: "¿Qué datos sugieren que la falla renal es crónica y no aguda? Marcá todos.",
    assesses: [{ concept: "erc-diagnostico", level: 3 }],
    multiple: true,
    options: [
      opt("chicos", "Riñones chicos y ecogénicos", true, "Fibrosis de larga data."),
      opt("anemia", "Anemia normocítica", true, "Falta de eritropoyetina."),
      opt("pth", "PTH alta con fósforo alto", true, "Hiperparatiroidismo secundario: lleva meses."),
      opt("previos", "Creatininas altas en análisis de años anteriores", true, "El dato más simple."),
      opt("oliguria", "Que orine poco desde ayer", false, "Orienta a una falla aguda."),
    ],
    hints: hints("¿Qué tamaño tienen los riñones crónicos?", "Chicos.", "¿Qué hormona tarda meses en subir?", "La PTH."),
    explanation: "Los análisis viejos valen oro.",
    difficulty: 2,
    citations: [ref("harrison-erc")],
  }),
  tf({
    id: "m161-r2-creatinina",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una creatinina de 1,1 mg/dl en una mujer de 82 años y 45 kilos descarta la enfermedad renal.",
    answer: false,
    assesses: [{ concept: "erc-diagnostico", level: 3 }],
    model: "Falso. Con poca masa muscular produce poca creatinina, asi que un valor de 1,1 puede corresponder a un filtrado estimado menor de 60. Hay que calcular el filtrado y medir la albuminuria.",
    rubric: rubric([pt("musculo", "Poca masa muscular.", "muscul"), pt("filtrado", "Calcular el filtrado.", "filtrado")]),
    hints: hints("¿Cuánto músculo tiene?", "Muy poco.", "¿Qué hay que calcular?", "El filtrado estimado."),
    explanation: "Normal para el laboratorio no es normal para la paciente.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
  }),
];

/* ---------------- Acto III: el potasio ---------------- */
export const M161_ACTO3: Item[] = [
  decision({
    id: "m161-hiperkalemia",
    speaker: "vega",
    prompt: "Potasio 6,4 mEq/l. El ECG muestra ondas T picudas. Andrés está estable. ¿Qué hacés?",
    assesses: [{ concept: "erc-hiperkalemia", level: 4 }],
    options: [
      { id: "calcio", label: "Gluconato de calcio intravenoso", relevance: "clave", why: "Estabiliza la membrana del miocardio en minutos." },
      { id: "insulina", label: "Insulina regular con glucosa", relevance: "clave", why: "Mete el potasio en la célula." },
      { id: "salbutamol", label: "Salbutamol nebulizado", relevance: "util", why: "También lo desplaza a la célula." },
      { id: "suspender", label: "Suspender el diclofenac y revisar el enalapril", relevance: "util", why: "Fármacos que suben el potasio." },
      { id: "solo-resina", label: "Solo resina de intercambio y control mañana", relevance: "riesgoso", why: "Tarda horas: con cambios en el ECG no alcanza." },
    ],
    hints: hints("¿Qué protege primero al corazón?", "El calcio.", "¿Qué hormona mete el potasio en la célula?", "La insulina."),
    explanation: "Proteger, desplazar, eliminar: en ese orden.",
    difficulty: 3,
    citations: [ref("harrison-erc")],
    verify: ["Dosis vigentes."],
  }),
  free({
    id: "m161-k-mecanismo",
    speaker: "sofia",
    prompt: "Explicá cómo actúa cada medida contra la hiperkalemia.",
    assesses: [{ concept: "erc-hiperkalemia", level: 4 }],
    model: "El calcio no baja el potasio: estabiliza la membrana del miocardio y reduce el riesgo de arritmias. La insulina y el salbutamol activan la bomba sodio-potasio y meten el potasio en la celula, pero es transitorio. Para eliminarlo del cuerpo hacen falta diureticos de asa, resinas de intercambio o dialisis.",
    rubric: rubric([
      pt("calcio", "El calcio estabiliza la membrana, no baja el potasio.", "membrana", "no baja"),
      pt("bomba", "Insulina y salbutamol activan la bomba sodio-potasio.", "bomba", "sodio-potasio"),
      pt("eliminar", "Eliminar: diuréticos, resinas o diálisis.", "dialisis", "resina", "diuretic"),
    ]),
    hints: hints("¿El calcio cambia el potasio en sangre?", "No, no lo cambia.", "¿Qué bomba activa la insulina?", "La sodio-potasio ATPasa."),
    explanation: "Desplazar no es eliminar: el potasio vuelve si no se saca.",
    difficulty: 3,
    citations: [ref("guyton-erc")],
  }),
];

export const M161_RONDA3: Item[] = [
  choice({
    id: "m161-r3-causas-k",
    speaker: "nico",
    prompt: "¿Qué puede subir el potasio de Andrés? Marcá todas.",
    assesses: [{ concept: "erc-hiperkalemia", level: 2 }],
    multiple: true,
    options: [
      opt("ieca", "Enalapril", true, "Baja la aldosterona."),
      opt("aine", "Diclofenac", true, "Baja la renina y el flujo renal."),
      opt("espiro", "Espironolactona", true, "Bloquea la aldosterona."),
      opt("acidosis", "La acidosis metabólica", true, "Saca potasio de las células."),
      opt("furosemida", "Furosemida", false, "Baja el potasio."),
    ],
    hints: hints("¿Qué hormona elimina potasio?", "La aldosterona.", "¿Qué diurético lo baja?", "La furosemida."),
    explanation: "Revisar la medicación es la primera medida preventiva.",
    difficulty: 2,
    citations: [ref("goodman-erc")],
  }),
  tf({
    id: "m161-r3-calcio",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El gluconato de calcio baja el potasio en sangre.",
    answer: false,
    assesses: [{ concept: "erc-hiperkalemia", level: 2 }],
    model: "Falso. El calcio no cambia el potasio: estabiliza la membrana del miocardio y gana tiempo mientras actuan la insulina y las medidas que lo eliminan.",
    rubric: rubric([pt("no", "No cambia el potasio.", "no cambia", "no baja"), pt("membrana", "Estabiliza la membrana.", "membrana")]),
    hints: hints("¿Sobre qué actúa?", "Sobre la membrana.", "¿Para qué sirve entonces?", "Para ganar tiempo."),
    explanation: "Calcio: escudo para el corazón, no tratamiento del potasio.",
    difficulty: 1,
    citations: [ref("harrison-erc")],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M161_ACTO4: Item[] = [
  chain({
    id: "m161-cadena-pth",
    prompt: "¿Por qué Andrés tiene la PTH en 180? Armá la cadena.",
    assesses: [{ concept: "erc-mineral", level: 4 }],
    start: "Menos nefronas funcionantes",
    end: "Hiperparatiroidismo secundario",
    links: [
      { id: "fosforo", label: "Se retiene fósforo y sube el FGF23" },
      { id: "calcitriol", label: "Baja la formación de calcitriol (vitamina D activa)" },
      { id: "calcio", label: "Se absorbe menos calcio en el intestino: tiende a bajar" },
      { id: "paratiroides", label: "El calcio bajo y el fósforo alto estimulan las paratiroides" },
    ],
    traps: [{ id: "adenoma", label: "Tiene un adenoma de paratiroides", why: "Eso es hiperparatiroidismo primario, con calcio alto; acá el calcio es bajo y la causa es renal." }],
    hints: hints("¿Dónde se activa la vitamina D?", "En el riñón.", "¿Qué ion retiene el riñón enfermo?", "El fósforo."),
    explanation: "El hueso del renal crónico paga la cuenta del riñón.",
    difficulty: 3,
    citations: [ref("guyton-erc"), ref("kdigo-erc")],
  }),
  free({
    id: "m161-histologia",
    speaker: "vega",
    prompt: "¿Qué vería el patólogo en el riñón de Andrés?",
    assesses: [{ concept: "erc-nefropatia-diabetica", level: 3 }],
    model: "Una nefropatia diabetica: engrosamiento de la membrana basal glomerular, expansion del mesangio y nodulos de Kimmelstiel-Wilson, que son la glomeruloesclerosis nodular, con hialinosis de las arteriolas aferente y eferente. Por la hipertension, ademas, nefroesclerosis.",
    rubric: rubric([
      pt("membrana", "Engrosamiento de la membrana basal.", "membrana basal"),
      pt("mesangio", "Expansión mesangial.", "mesangi"),
      pt("kimmelstiel", "Nódulos de Kimmelstiel-Wilson.", "kimmelstiel"),
    ], [pt("hialinosis", "Hialinosis arteriolar.", "hialinosis")]),
    hints: hints("¿Qué se engrosa?", "La membrana basal.", "¿Cómo se llaman los nódulos?", "Kimmelstiel-Wilson."),
    explanation: "La hialinosis de la eferente es bastante típica de la diabetes.",
    difficulty: 3,
    citations: [ref("robbins-erc")],
  }),
];

export const M161_RONDA4: Item[] = [
  order({
    id: "m161-r4-progresion",
    speaker: "sofia",
    prompt: "Ordená cómo avanza la nefropatía diabética.",
    assesses: [{ concept: "erc-nefropatia-diabetica", level: 2 }],
    steps: [
      { id: "hiperfiltracion", label: "Hiperfiltración con riñones grandes" },
      { id: "micro", label: "Albuminuria moderada (A2)" },
      { id: "macro", label: "Albuminuria grave (A3)" },
      { id: "caida", label: "Caída progresiva del filtrado" },
      { id: "terminal", label: "Enfermedad renal terminal" },
    ],
    hints: hints("¿Qué pasa primero con el filtrado?", "Sube (hiperfiltración).", "¿Qué aparece antes que la caída del filtrado?", "La albuminuria."),
    explanation: "Detectar la albuminuria temprano permite frenar la progresión.",
    difficulty: 2,
    citations: [ref("robbins-erc")],
  }),
  connect({
    id: "m161-r4-complicaciones",
    speaker: "sofia",
    prompt: "Uní cada complicación con su mecanismo.",
    assesses: [{ concept: "erc-anemia", level: 2 }],
    left: [
      { id: "anemia", label: "Anemia normocítica" },
      { id: "acidosis", label: "Acidosis metabólica" },
      { id: "hta", label: "Hipertensión y edemas" },
      { id: "fosforo", label: "Hiperfosfatemia" },
    ],
    right: [
      { id: "epo", label: "Menos eritropoyetina" },
      { id: "amonio", label: "Menos excreción de ácido y amonio" },
      { id: "sodio", label: "Retención de sodio y agua" },
      { id: "excrecion", label: "Menos excreción de fósforo" },
    ],
    pairs: [
      ["anemia", "epo"],
      ["acidosis", "amonio"],
      ["hta", "sodio"],
      ["fosforo", "excrecion"],
    ],
    hints: hints("¿Qué hormona fabrica el riñón para la médula?", "La eritropoyetina.", "¿Qué buffer urinario cae?", "El amonio."),
    explanation: "Cada función que pierde el riñón es una complicación.",
    difficulty: 1,
    citations: [ref("guyton-erc")],
  }),
];

/* ---------------- Acto V: frenar el daño ---------------- */
export const M161_ACTO5: Item[] = [
  free({
    id: "m161-nefroproteccion",
    speaker: "vega",
    prompt: "¿Cómo frenás la progresión de la enfermedad renal de Andrés?",
    assesses: [{ concept: "erc-nefroproteccion", level: 4 }],
    model: "IECA o ARA II a la dosis maxima tolerada por la albuminuria, un inhibidor de SGLT2 como la dapagliflozina, control de la presion y de la glucemia, sal moderada, proteinas normales de alrededor de 0,8 g/kg, dejar de fumar, estatina y evitar nefrotoxicos como los AINE.",
    rubric: rubric([
      pt("ieca", "IECA o ARA II.", "ieca", "ara ii", "enalapril", "losartan"),
      pt("sglt2", "Inhibidor de SGLT2.", "sglt2", "dapagliflozina", "empagliflozina"),
      pt("presion", "Control de la presión.", "presion"),
      pt("nefrotoxicos", "Evitar nefrotóxicos.", "aine", "nefrotox"),
    ]),
    hints: hints("¿Qué fármaco baja la presión dentro del glomérulo?", "El IECA o el ARA II.", "¿Qué familia nueva protege el riñón?", "Los inhibidores de SGLT2."),
    explanation: "Dos fármacos cambiaron la historia de la nefropatía diabética: IECA y SGLT2.",
    difficulty: 3,
    citations: [ref("kdigo-erc")],
    verify: ["Metas de presión y fármacos vigentes."],
  }),
  decision({
    id: "m161-medicacion",
    speaker: "sofia",
    prompt: "Andrés toma metformina 850 mg tres veces por día, glibenclamida, enalapril y diclofenac por la espalda. Filtrado 29. ¿Qué cambiás?",
    assesses: [{ concept: "erc-farmacos", level: 4 }],
    options: [
      { id: "metformina", label: "Suspender la metformina", relevance: "clave", why: "Con filtrado menor de 30, riesgo de acidosis láctica." },
      { id: "diclofenac", label: "Suspender el diclofenac", relevance: "clave", why: "Nefrotóxico y sube el potasio." },
      { id: "glibenclamida", label: "Cambiar la glibenclamida por un fármaco con menos riesgo de hipoglucemia", relevance: "clave", why: "Se acumula y da hipoglucemias prolongadas." },
      { id: "dapagliflozina", label: "Agregar dapagliflozina", relevance: "util", why: "Nefroprotección." },
      { id: "subir-metformina", label: "Subir la metformina porque la glucosilada está en 8,1", relevance: "riesgoso", why: "Contraindicada con este filtrado." },
    ],
    hints: hints("¿Qué antidiabético se suspende con filtrado menor de 30?", "La metformina.", "¿Qué analgésico daña el riñón?", "El diclofenac."),
    explanation: "Con el riñón enfermo, cada receta se revisa.",
    difficulty: 3,
    citations: [ref("goodman-erc")],
    verify: ["Cortes de filtrado vigentes."],
  }),
];

export const M161_RONDA5: Item[] = [
  choice({
    id: "m161-r5-sglt2",
    speaker: "nico",
    prompt: "¿Qué beneficios tienen los inhibidores de SGLT2 en la enfermedad renal? Marcá todos.",
    assesses: [{ concept: "erc-nefroproteccion", level: 3 }],
    multiple: true,
    options: [
      opt("progresion", "Frenan la caída del filtrado", true, "Aun sin diabetes."),
      opt("albuminuria", "Bajan la albuminuria", true, "Reducen la hiperfiltración."),
      opt("ic", "Reducen las internaciones por insuficiencia cardíaca", true, "Beneficio cardiorrenal."),
      opt("mortalidad", "Reducen la mortalidad", true, "En los grandes estudios."),
      opt("glucemia", "Bajan mucho la glucemia con filtrado bajo", false, "Con filtrado bajo el efecto glucémico es pequeño; el beneficio renal persiste."),
    ],
    hints: hints("¿El beneficio depende de la glucemia?", "No, es independiente.", "¿Qué otro órgano protegen?", "El corazón."),
    explanation: "Al principio el filtrado puede bajar un poco: es la misma lógica que con el IECA.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
  }),
  tf({
    id: "m161-r5-proteinas",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "A Andrés hay que indicarle una dieta casi sin proteínas para cuidar el riñón.",
    answer: false,
    assesses: [{ concept: "erc-nefroproteccion", level: 2 }],
    model: "Falso. Se recomiendan proteinas en cantidad normal, de alrededor de 0,8 g/kg por dia, evitando el exceso. Una dieta casi sin proteinas lleva a la desnutricion, que empeora el pronostico.",
    rubric: rubric([pt("08", "Alrededor de 0,8 g/kg.", "0,8"), pt("desnutricion", "Sin proteínas lleva a la desnutrición.", "desnutricion")]),
    hints: hints("¿Cuántas proteínas por kilo?", "Alrededor de 0,8 g.", "¿Qué riesgo tiene restringirlas de más?", "La desnutrición."),
    explanation: "Moderar, no prohibir: igual que la sal en el cirrótico.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
    verify: ["Recomendación de proteínas vigente."],
  }),
];

/* ---------------- Acto VI: la anemia y el hueso ---------------- */
export const M161_ACTO6: Item[] = [
  free({
    id: "m161-anemia",
    speaker: "sofia",
    prompt: "Hemoglobina 10,1, normocítica. ¿Por qué tiene anemia y cómo la tratás?",
    assesses: [{ concept: "erc-anemia", level: 4 }],
    model: "Porque el rinon enfermo produce poca eritropoyetina, y suelen sumarse deficit de hierro e inflamacion. Primero estudio el hierro con ferritina y saturacion y lo repongo si falta; si no alcanza, agentes estimulantes de la eritropoyesis con una meta de 10 a 11,5, sin normalizarla porque aumenta el riesgo de ACV y trombosis.",
    rubric: rubric([
      pt("epo", "Falta de eritropoyetina.", "eritropoyetina"),
      pt("hierro", "Estudiar y reponer hierro primero.", "hierro", "ferritina"),
      pt("meta", "Meta sin normalizar.", "11,5", "sin normalizar", "no normalizar"),
    ]),
    hints: hints("¿Qué hormona falta?", "La eritropoyetina.", "¿Qué se repone antes?", "El hierro."),
    explanation: "Como Patricia, primero el hierro; a diferencia de ella, después la eritropoyetina.",
    difficulty: 3,
    citations: [ref("kdigo-erc")],
    verify: ["Metas vigentes."],
  }),
];

export const M161_RONDA6: Item[] = [
  choice({
    id: "m161-r6-mineral",
    speaker: "sofia",
    prompt: "¿Cómo tratás la alteración mineral y ósea? Marcá todas.",
    assesses: [{ concept: "erc-mineral", level: 3 }],
    multiple: true,
    options: [
      opt("dieta", "Menos fósforo en la dieta (fiambres, gaseosas cola, procesados)", true, "Los aditivos con fosfato se absorben mucho."),
      opt("quelantes", "Quelantes de fósforo con las comidas", true, "Atrapan el fósforo en el intestino."),
      opt("vitamina", "Vitamina D activa o análogos", true, "Frenan la PTH."),
      opt("calcimimeticos", "Calcimiméticos en casos seleccionados", true, "Bajan la PTH."),
      opt("calcio-mucho", "Mucho calcio para subir el calcio a lo más alto posible", false, "Favorece la calcificación vascular."),
    ],
    hints: hints("¿Dónde se atrapa el fósforo?", "En el intestino.", "¿Qué frena la PTH?", "La vitamina D activa."),
    explanation: "El fósforo escondido en los alimentos procesados es el gran enemigo.",
    difficulty: 2,
    citations: [ref("kdigo-erc")],
  }),
  tf({
    id: "m161-r6-hb",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Llevar la hemoglobina a 13 con eritropoyetina mejora el pronóstico del paciente renal.",
    answer: false,
    assesses: [{ concept: "erc-anemia", level: 3 }],
    model: "Falso. Los estudios mostraron que normalizar la hemoglobina con agentes estimulantes aumenta el riesgo de ACV, trombosis y eventos cardiovasculares; por eso la meta es de alrededor de 10 a 11,5.",
    rubric: rubric([pt("riesgo", "Aumenta ACV y trombosis.", "acv", "trombosis", "cardiovascular"), pt("meta", "Meta 10 a 11,5.", "11,5")]),
    hints: hints("¿Más es mejor?", "No siempre.", "¿Qué eventos aumentaron?", "ACV y trombosis."),
    explanation: "Una lección de la medicina basada en evidencia: corregir un número no es curar.",
    difficulty: 3,
    citations: [ref("kdigo-erc")],
  }),
];

/* ---------------- Acto VII: el futuro ---------------- */
export const M161_ACTO7: Item[] = [
  free({
    id: "m161-dialisis",
    speaker: "vega",
    prompt: "Andrés pregunta: «¿Voy a terminar en diálisis?». ¿Qué le explicás y qué planificás?",
    assesses: [{ concept: "erc-dialisis", level: 4 }],
    model: "Que con el tratamiento podemos frenar la progresion, pero que conviene prepararse. Si el filtrado baja de 15 con sintomas o aparecen urgencias, hace falta tratamiento renal sustitutivo: hemodialisis, dialisis peritoneal o trasplante, que es la mejor opcion. Lo derivo a nefrologia, planifico la fistula arteriovenosa con tiempo y lo vacuno contra la hepatitis B.",
    rubric: rubric([
      pt("frenar", "Se puede frenar la progresión.", "frenar", "progresion"),
      pt("modalidades", "Hemodiálisis, diálisis peritoneal o trasplante.", "hemodialisis", "peritoneal", "trasplante"),
      pt("planificar", "Planificar: nefrología, fístula, vacuna.", "fistula", "nefrolog", "hepatitis b"),
    ]),
    hints: hints("¿Qué opciones hay?", "Hemodiálisis, peritoneal y trasplante.", "¿Qué acceso se prepara meses antes?", "La fístula."),
    explanation: "Planificar evita empezar diálisis por la guardia con un catéter.",
    difficulty: 3,
    citations: [ref("harrison-erc")],
  }),
];

export const M161_RONDA7: Item[] = [
  choice({
    id: "m161-r7-urgencias",
    speaker: "nico",
    prompt: "¿Qué situaciones obligan a una diálisis de urgencia? Marcá todas.",
    assesses: [{ concept: "erc-dialisis", level: 3 }],
    multiple: true,
    options: [
      opt("k", "Hiperkalemia que no responde al tratamiento", true, "Riesgo de arritmia."),
      opt("acidosis", "Acidosis grave refractaria", true, "No se corrige con bicarbonato."),
      opt("volumen", "Edema pulmonar que no responde a diuréticos", true, "Sobrecarga de volumen."),
      opt("uremia", "Pericarditis o encefalopatía urémicas", true, "Toxicidad urémica."),
      opt("creatinina", "Una creatinina de 3 sin síntomas", false, "Un número aislado no es una urgencia."),
    ],
    hints: hints("¿Qué ion puede parar el corazón?", "El potasio.", "¿Qué pasa con el líquido si no orina?", "Se acumula en el pulmón."),
    explanation: "Se dializa a la persona por sus problemas, no por un valor de creatinina.",
    difficulty: 2,
    citations: [ref("harrison-erc")],
  }),
  tf({
    id: "m161-r7-hepatitis",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Andrés debería vacunarse contra la hepatitis B antes de llegar a la diálisis.",
    answer: true,
    assesses: [{ concept: "erc-prevencion", level: 2 }],
    model: "Verdadero. En hemodialisis aumenta el riesgo de exposicion, y con la enfermedad renal avanzada la respuesta a la vacuna empeora; por eso conviene vacunar temprano y controlar los anticuerpos.",
    rubric: rubric([pt("riesgo", "Más riesgo en hemodiálisis.", "hemodialisis", "riesgo"), pt("respuesta", "Responde peor con la enfermedad avanzada.", "respuesta", "temprano")]),
    hints: hints("¿Dónde se expone más?", "En la hemodiálisis.", "¿Cuándo responde mejor a la vacuna?", "Temprano."),
    explanation: "Prevenir también es parte de preparar la diálisis.",
    difficulty: 1,
    citations: [ref("kdigo-erc")],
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

export const M161_MESA: Item[] = [
  mesa("m161-o-definicion", "Definí y clasificá la enfermedad renal crónica.", "erc-clasificacion",
    "Es una alteracion de la estructura o la funcion renal de mas de 3 meses: filtrado menor de 60 o marcadores de dano como la albuminuria. Se clasifica por filtrado, de G1 a G5, y por albuminuria, de A1 a A3, con el cociente albumina/creatinina. El riesgo de progresion y de eventos cardiovasculares sube con ambos.",
    [pt("tiempo", "Más de 3 meses.", "3 meses"), pt("g", "Estadios G1 a G5.", "g1", "g5"), pt("a", "Albuminuria A1 a A3.", "a1", "a3"), pt("riesgo", "Riesgo combinado.", "riesgo")], "kdigo-erc"),
  mesa("m161-o-fisiopato", "¿Por qué progresa la enfermedad renal y qué complicaciones da?", "erc-fisiopatologia",
    "Al perderse nefronas, las que quedan se hiperfiltran por accion de la angiotensina II; la hiperfiltracion y la proteinuria producen esclerosis y fibrosis, y se pierden mas nefronas. Las complicaciones son las funciones perdidas: retencion de sodio con hipertension, hiperkalemia, acidosis, anemia por falta de eritropoyetina y alteracion mineral con hiperparatiroidismo secundario.",
    [pt("hiperfiltracion", "Hiperfiltración.", "hiperfiltra"), pt("angiotensina", "Angiotensina II.", "angiotensina"), pt("complicaciones", "Potasio, acidosis, anemia.", "hiperkalemia", "acidosis", "anemia"), pt("pth", "Hiperparatiroidismo secundario.", "paratiroid")], "guyton-erc"),
  mesa("m161-o-nefroproteccion", "¿Cómo se frena la progresión?", "erc-nefroproteccion",
    "Con IECA o ARA II a dosis maxima si hay albuminuria, aceptando una suba de la creatinina de hasta un 30 %; inhibidores de SGLT2; control de la presion y de la glucemia; sal moderada y proteinas normales; dejar de fumar, estatina y evitar nefrotoxicos como AINE y contraste, ajustando las dosis de los farmacos.",
    [pt("ieca", "IECA o ARA II.", "ieca", "ara ii"), pt("30", "Aceptar suba de hasta 30 %.", "30"), pt("sglt2", "SGLT2.", "sglt2"), pt("nefrotoxicos", "Evitar nefrotóxicos.", "aine", "nefrotox")], "kdigo-erc"),
  mesa("m161-o-hiperkalemia", "¿Cómo tratás una hiperkalemia con cambios en el ECG?", "erc-hiperkalemia",
    "Gluconato de calcio intravenoso para estabilizar la membrana del miocardio; insulina con glucosa y salbutamol para meter el potasio en la celula; y eliminarlo con diureticos de asa, resinas de intercambio o dialisis si no responde. Suspendo los farmacos que lo suben y controlo el ECG y el potasio.",
    [pt("calcio", "Calcio.", "calcio"), pt("insulina", "Insulina con glucosa.", "insulina"), pt("eliminar", "Eliminar.", "dialisis", "resina"), pt("farmacos", "Suspender fármacos.", "suspend", "farmac")], "harrison-erc"),
  mesa("m161-o-mineral", "Explicame la alteración mineral y ósea de la enfermedad renal.", "erc-mineral",
    "El rinon enfermo retiene fosforo y forma menos calcitriol; sube el FGF23, baja la absorcion de calcio y la paratiroides se estimula: hiperparatiroidismo secundario. Produce enfermedad osea y calcificacion vascular. Se trata con menos fosforo en la dieta, quelantes, vitamina D activa y calcimimeticos.",
    [pt("fosforo", "Retención de fósforo.", "fosforo"), pt("calcitriol", "Menos calcitriol.", "calcitriol"), pt("pth", "Hiperparatiroidismo secundario.", "paratiroid"), pt("tratamiento", "Quelantes y vitamina D.", "quelante", "vitamina d")], "kdigo-erc"),
  mesa("m161-o-integracion", "Integrá: ¿qué une a Andrés con María, Raúl y Ramón?", "erc-causas",
    "Maria tiene diabetes y Raul hipertension: son las dos causas principales de enfermedad renal cronica, y por eso en ambos se mide cada ano el filtrado y la albuminuria. Con Ramon lo une el eje cardiorrenal: la insuficiencia cardiaca y la enfermedad renal se empeoran mutuamente, comparten la activacion del sistema renina-angiotensina-aldosterona y los dos se benefician de IECA e inhibidores de SGLT2, cuidando el potasio.",
    [pt("diabetes", "Diabetes.", "diabetes"), pt("hipertension", "Hipertensión.", "hipertension"), pt("cardiorrenal", "Eje cardiorrenal.", "cardiorrenal", "insuficiencia cardiaca"), pt("sglt2", "IECA y SGLT2 compartidos.", "sglt2", "ieca")], "kdigo-erc"),
];
