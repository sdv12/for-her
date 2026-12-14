import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 20.1 (Laura, 42 años): carcinoma ductal infiltrante luminal y, en el mismo control, una lesión de alto grado por VPH 16. */

/* ---------------- Acto I: el bulto ---------------- */
export const M201_ACTO1: Item[] = [
  free({
    id: "m201-semiologia",
    speaker: "vega",
    prompt: "Laura, 42 años, se palpó un bulto en la mama derecha hace 3 semanas. Tiene 2 cm, está en el cuadrante superoexterno, es duro, irregular, poco móvil, con una leve retracción de la piel encima. ¿Qué te preocupa y por qué?",
    assesses: [{ concept: "mujer-mama-semiologia", level: 3 }],
    model: "Es un nodulo sospechoso de cancer de mama: duro, irregular, adherido y con retraccion de la piel, que indica traccion de los ligamentos de Cooper. Hay que estudiarlo ya con mamografia, ecografia y biopsia, aunque sea joven. Un fibroadenoma seria liso, elastico y movil.",
    rubric: rubric(
      [pt("sospechoso", "Nódulo sospechoso de cáncer.", "sospechos", "cancer"), pt("caracteristicas", "Duro, irregular, adherido.", "duro", "irregular", "adherid"), pt("estudiar", "Estudiar ya.", "mamografia", "ecografia", "biopsia")],
      [pt("cooper", "Ligamentos de Cooper.", "cooper")],
    ),
    hints: hints("¿Cómo es un fibroadenoma?", "Liso, elástico y móvil.", "¿Qué tira de la piel?", "Los ligamentos de Cooper."),
    explanation: "La edad no descarta: las características del nódulo mandan.",
    difficulty: 2,
    citations: [ref("williams-mujer")],
  }),
  free({
    id: "m201-anatomia",
    speaker: "sofia",
    prompt: "¿Por qué el cuadrante superoexterno y por qué te importa tanto la axila?",
    assesses: [{ concept: "mujer-mama-anatomia", level: 3 }],
    model: "El cuadrante superoexterno tiene mas tejido glandular, incluida la cola axilar, y por eso concentra mas tumores. La mayor parte de la linfa de la mama drena a los ganglios axilares, la primera estacion de diseminacion. El ganglio centinela es el primero que recibe la linfa del tumor: si esta libre, probablemente el resto tambien.",
    rubric: rubric([
      pt("tejido", "Más tejido glandular.", "tejido", "glandul"),
      pt("axila", "Drenaje linfático a la axila.", "axila", "linfa"),
      pt("centinela", "Ganglio centinela.", "centinela"),
    ]),
    hints: hints("¿Dónde hay más glándula?", "Arriba y afuera, hacia la axila.", "¿Adónde va la linfa?", "A los ganglios axilares."),
    explanation: "Saber el drenaje es saber dónde buscar la diseminación.",
    difficulty: 2,
    citations: [ref("williams-mujer")],
  }),
];

export const M201_RONDA1: Item[] = [
  choice({
    id: "m201-r1-riesgo",
    speaker: "nico",
    prompt: "¿Qué antecedentes de Laura aumentan su riesgo de cáncer de mama? Marcá todos.",
    assesses: [{ concept: "mujer-mama-riesgo", level: 2 }],
    multiple: true,
    options: [
      opt("menarca", "Menarca a los 11 años", true, "Más años de estrógenos."),
      opt("primerhijo", "Primer hijo a los 34", true, "Primer embarazo tardío."),
      opt("madre", "Madre con cáncer de mama", true, "Antecedente familiar de primer grado."),
      opt("alcohol", "Consumo de alcohol frecuente", true, "Aumenta el riesgo en forma dosis dependiente."),
      opt("lactancia", "Haber amamantado un año", false, "La lactancia protege."),
    ],
    hints: hints("¿Qué hormona está detrás?", "El estrógeno.", "¿La lactancia suma o resta?", "Resta riesgo."),
    explanation: "Más ciclos de estrógeno sin interrupción, más riesgo.",
    difficulty: 1,
    citations: [ref("robbins-mujer")],
  }),
  connect({
    id: "m201-r1-signos",
    speaker: "nico",
    prompt: "Uní cada signo con lo que lo produce.",
    assesses: [{ concept: "mujer-mama-semiologia", level: 2 }],
    left: [
      { id: "retraccion", label: "Retracción de la piel" },
      { id: "naranja", label: "Piel de naranja" },
      { id: "secrecion", label: "Secreción sanguinolenta por un conducto" },
      { id: "axilar", label: "Ganglio axilar duro y fijo" },
    ],
    right: [
      { id: "cooper", label: "Tracción de los ligamentos de Cooper" },
      { id: "linfaticos", label: "Obstrucción de los linfáticos de la dermis" },
      { id: "intraductal", label: "Lesión intraductal" },
      { id: "diseminacion", label: "Diseminación linfática" },
    ],
    pairs: [
      ["retraccion", "cooper"],
      ["naranja", "linfaticos"],
      ["secrecion", "intraductal"],
      ["axilar", "diseminacion"],
    ],
    hints: hints("¿Qué causa el edema de la piel?", "La obstrucción linfática.", "¿De dónde sale la sangre por el pezón?", "De un conducto."),
    explanation: "Cada signo cuenta qué estructura tomó el tumor.",
    difficulty: 2,
    citations: [ref("williams-mujer")],
  }),
];

/* ---------------- Acto II: las imágenes ---------------- */
export const M201_ACTO2: Item[] = [
  decision({
    id: "m201-imagenes",
    speaker: "sofia",
    prompt: "¿Qué pedís para el nódulo de Laura?",
    assesses: [{ concept: "mujer-birads", level: 4 }],
    options: [
      { id: "mamo", label: "Mamografía bilateral y ecografía", relevance: "clave", why: "Se complementan y evalúan las dos mamas y la axila." },
      { id: "core", label: "Biopsia con aguja gruesa (core) guiada por ecografía", relevance: "clave", why: "Da histología y receptores." },
      { id: "pap", label: "Aprovechar para hacer el PAP que nunca se hizo", relevance: "util", why: "Cada contacto es una oportunidad de tamizaje." },
      { id: "marcadores", label: "CA 15-3 para confirmar", relevance: "innecesario", why: "No diagnostica cáncer." },
      { id: "esperar", label: "Control en 6 meses porque es joven", relevance: "riesgoso", why: "Demora el diagnóstico de un nódulo sospechoso." },
    ],
    hints: hints("¿Qué estudio da el diagnóstico?", "La biopsia.", "¿Qué tamizaje le falta?", "El PAP."),
    explanation: "Triple evaluación: clínica, imagen y biopsia.",
    difficulty: 2,
    citations: [ref("inc-mama")],
  }),
  free({
    id: "m201-birads",
    speaker: "vega",
    prompt: "El informe dice BI-RADS 5. ¿Qué es el BI-RADS y qué conducta corresponde a cada categoría principal?",
    assesses: [{ concept: "mujer-birads", level: 3 }],
    model: "Es un sistema para informar las imagenes de mama con una categoria que lleva a una conducta. BI-RADS 0 es incompleto y requiere mas estudios; 1 y 2 son negativo y benigno, control habitual; 3 es probablemente benigno, control cercano a 6 meses; 4 y 5 son sospechoso y altamente sugestivo, requieren biopsia; 6 es cancer ya confirmado. Laura necesita biopsia.",
    rubric: rubric([
      pt("sistema", "Sistema de informe con conducta.", "sistema", "conducta", "categoria"),
      pt("tres", "BI-RADS 3: control cercano.", "6 meses", "control cercano"),
      pt("biopsia", "BI-RADS 4 y 5: biopsia.", "biopsia"),
    ]),
    hints: hints("¿Qué categoría es la del control a 6 meses?", "La categoría 3.", "¿Qué se hace con 4 y 5?", "Biopsia."),
    explanation: "El BI-RADS ordena la conversación entre el radiólogo y el clínico.",
    difficulty: 2,
    citations: [ref("inc-mama")],
    verify: ["Conducta vigente por categoría."],
  }),
];

export const M201_RONDA2: Item[] = [
  connect({
    id: "m201-r2-birads",
    speaker: "sofia",
    prompt: "Uní cada categoría BI-RADS con su conducta.",
    assesses: [{ concept: "mujer-birads", level: 2 }],
    left: [
      { id: "b0", label: "BI-RADS 0" },
      { id: "b2", label: "BI-RADS 2" },
      { id: "b3", label: "BI-RADS 3" },
      { id: "b5", label: "BI-RADS 5" },
    ],
    right: [
      { id: "mas", label: "Completar con más estudios" },
      { id: "habitual", label: "Control habitual" },
      { id: "cercano", label: "Control a corto plazo" },
      { id: "biopsia", label: "Biopsia" },
    ],
    pairs: [
      ["b0", "mas"],
      ["b2", "habitual"],
      ["b3", "cercano"],
      ["b5", "biopsia"],
    ],
    hints: hints("¿Qué significa 0?", "Incompleto.", "¿Qué es el 2?", "Hallazgo benigno."),
    explanation: "El 3 es el que más se confunde: no es sospechoso, pero se controla de cerca.",
    difficulty: 1,
    citations: [ref("inc-mama")],
  }),
  tf({
    id: "m201-r2-radiacion",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La radiación de la mamografía es un motivo para no hacerla.",
    answer: false,
    assesses: [{ concept: "mujer-birads", level: 2 }],
    model: "Falso. La mamografia usa dosis muy bajas de radiacion y, en las edades indicadas o ante un sintoma, el beneficio de detectar un cancer supera ampliamente ese riesgo.",
    rubric: rubric([pt("dosis", "Dosis muy bajas.", "dosis", "baja"), pt("beneficio", "El beneficio supera el riesgo.", "beneficio")]),
    hints: hints("¿Cuánta radiación usa?", "Muy poca.", "¿Qué pesa más?", "El beneficio."),
    explanation: "Un mito que aleja a muchas mujeres del tamizaje.",
    difficulty: 1,
    citations: [ref("inc-mama")],
  }),
];

/* ---------------- Acto III: la biopsia ---------------- */
export const M201_ACTO3: Item[] = [
  chain({
    id: "m201-cadena-receptores",
    prompt: "¿Por qué el informe de receptores define el tratamiento? Armá la cadena.",
    assesses: [{ concept: "mujer-tamoxifeno", level: 4 }],
    start: "El tumor de Laura tiene receptores de estrógeno positivos",
    end: "El tamoxifeno reduce la recaída",
    links: [
      { id: "estrogeno", label: "El estrógeno se une al receptor de las células tumorales" },
      { id: "proliferacion", label: "El complejo activa genes de proliferación" },
      { id: "bloqueo", label: "El tamoxifeno ocupa el receptor y actúa como antagonista en la mama" },
      { id: "freno", label: "Se frena el crecimiento de las células tumorales que quedaron" },
    ],
    traps: [{ id: "her2", label: "El tamoxifeno actúa sobre HER2", why: "HER2 se bloquea con trastuzumab; el tamoxifeno actúa sobre el receptor de estrógeno." }],
    hints: hints("¿Qué estimula a estas células?", "El estrógeno.", "¿Qué hace el tamoxifeno en la mama?", "Es antagonista."),
    explanation: "Receptor positivo es una buena noticia: hay un blanco.",
    difficulty: 3,
    citations: [ref("goodman-mujer")],
  }),
  free({
    id: "m201-subtipos",
    speaker: "vega",
    prompt: "Biopsia: carcinoma ductal infiltrante, receptores de estrógeno y progesterona positivos, HER2 negativo, Ki-67 10 %. ¿Qué subtipo es y qué implica?",
    assesses: [{ concept: "mujer-mama-tipos", level: 4 }],
    model: "Es un luminal A: receptores hormonales positivos, HER2 negativo y Ki-67 bajo. Es el subtipo de mejor pronostico, de crecimiento mas lento, y responde a la hormonoterapia; la quimioterapia aporta menos. Al ser HER2 negativo no lleva trastuzumab.",
    rubric: rubric([
      pt("luminal", "Luminal A.", "luminal"),
      pt("pronostico", "Mejor pronóstico.", "pronostico"),
      pt("hormono", "Responde a hormonoterapia.", "hormonoterapia", "tamoxifeno"),
    ], [pt("trastuzumab", "Sin trastuzumab.", "trastuzumab")]),
    hints: hints("¿Qué mide el Ki-67?", "La proliferación.", "¿Cuál es el subtipo de mejor pronóstico?", "El luminal A."),
    explanation: "Dos tumores del mismo tamaño pueden ser enfermedades distintas.",
    difficulty: 3,
    citations: [ref("harrison-mujer")],
  }),
];

export const M201_RONDA3: Item[] = [
  connect({
    id: "m201-r3-subtipos",
    speaker: "nico",
    prompt: "Uní cada subtipo con su característica o tratamiento clave.",
    assesses: [{ concept: "mujer-mama-tipos", level: 2 }],
    left: [
      { id: "luminala", label: "Luminal A" },
      { id: "her2", label: "HER2 positivo" },
      { id: "triple", label: "Triple negativo" },
      { id: "lobulillar", label: "Carcinoma lobulillar" },
    ],
    right: [
      { id: "hormono", label: "Hormonoterapia, mejor pronóstico" },
      { id: "trastuzumab", label: "Trastuzumab" },
      { id: "quimio", label: "Quimioterapia, más agresivo, asociado a BRCA1" },
      { id: "cadherina", label: "Pierde E-cadherina, crece en fila india y suele ser multicéntrico" },
    ],
    pairs: [
      ["luminala", "hormono"],
      ["her2", "trastuzumab"],
      ["triple", "quimio"],
      ["lobulillar", "cadherina"],
    ],
    hints: hints("¿Qué anticuerpo bloquea HER2?", "El trastuzumab.", "¿Cuál no tiene blanco hormonal ni HER2?", "El triple negativo."),
    explanation: "Los receptores definen más que la histología.",
    difficulty: 2,
    citations: [ref("harrison-mujer"), ref("robbins-mujer")],
  }),
  tf({
    id: "m201-r3-ductal",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El carcinoma ductal infiltrante es el tipo histológico más frecuente de cáncer de mama.",
    answer: true,
    assesses: [{ concept: "mujer-mama-tipos", level: 1 }],
    model: "Verdadero. El carcinoma ductal infiltrante, o de tipo no especial, es el mas frecuente; le sigue el lobulillar infiltrante.",
    rubric: rubric([pt("frecuente", "Es el más frecuente.", "frecuente"), pt("lobulillar", "Le sigue el lobulillar.", "lobulillar")]),
    hints: hints("¿Cuál es el segundo?", "El lobulillar.", "¿Cómo se llama también?", "De tipo no especial."),
    explanation: "Base para leer cualquier informe de mama.",
    difficulty: 1,
    citations: [ref("robbins-mujer")],
  }),
];

/* ---------------- Acto IV: el tratamiento ---------------- */
export const M201_ACTO4: Item[] = [
  decision({
    id: "m201-tratamiento",
    speaker: "vega",
    prompt: "Tumor de 2 cm, axila clínicamente negativa, luminal A, 42 años, premenopáusica. ¿Qué plan proponés?",
    assesses: [{ concept: "mujer-mama-tratamiento", level: 4 }],
    options: [
      { id: "conservadora", label: "Cirugía conservadora con biopsia del ganglio centinela", relevance: "clave", why: "Tumor chico en una mama que lo permite: igual sobrevida que la mastectomía." },
      { id: "radio", label: "Radioterapia de la mama después de la cirugía", relevance: "clave", why: "Completa la conservación y reduce la recaída local." },
      { id: "tamoxifeno", label: "Tamoxifeno por 5 años o más", relevance: "clave", why: "Receptores positivos en una premenopáusica." },
      { id: "trastuzumab", label: "Trastuzumab", relevance: "innecesario", why: "Es HER2 negativo." },
      { id: "vaciamiento", label: "Vaciamiento axilar de entrada", relevance: "innecesario", why: "Con axila negativa basta el ganglio centinela; el vaciamiento suma linfedema." },
    ],
    hints: hints("¿Hace falta sacar la mama?", "No necesariamente.", "¿Qué completa la cirugía conservadora?", "La radioterapia."),
    explanation: "Tratar menos, cuando alcanza, también es tratar bien.",
    difficulty: 3,
    citations: [ref("harrison-mujer")],
    verify: ["Duración vigente de la hormonoterapia."],
  }),
  free({
    id: "m201-tamoxifeno",
    speaker: "sofia",
    prompt: "¿Cómo actúa el tamoxifeno, qué efectos adversos tiene y por qué a Laura no le das un inhibidor de aromatasa solo?",
    assesses: [{ concept: "mujer-tamoxifeno", level: 4 }],
    model: "Es un modulador selectivo del receptor de estrogenos: antagonista en la mama y agonista en el endometrio y el hueso. Puede dar sofocos, trombosis venosa y aumenta el riesgo de hiperplasia y cancer de endometrio. Los inhibidores de aromatasa bloquean la produccion periferica de estrogenos, pero en una premenopausica el ovario sigue produciendolos, asi que solos no sirven.",
    rubric: rubric([
      pt("modulador", "Modulador selectivo: antagonista en mama.", "modulador", "antagonista"),
      pt("adversos", "Trombosis y endometrio.", "trombosis", "endometrio"),
      pt("ovario", "En premenopáusicas el ovario produce estrógenos.", "ovario", "premenopausica"),
    ]),
    hints: hints("¿Dónde es agonista?", "En el endometrio y el hueso.", "¿Quién produce estrógenos antes de la menopausia?", "El ovario."),
    explanation: "Un mismo fármaco, tres tejidos, tres efectos.",
    difficulty: 3,
    citations: [ref("goodman-mujer")],
  }),
];

export const M201_RONDA4: Item[] = [
  choice({
    id: "m201-r4-efectos",
    speaker: "sofia",
    prompt: "¿Qué hay que vigilar en una mujer con tamoxifeno? Marcá todos.",
    assesses: [{ concept: "mujer-tamoxifeno", level: 2 }],
    multiple: true,
    options: [
      opt("sangrado", "Sangrado vaginal anormal", true, "Por el riesgo endometrial."),
      opt("trombosis", "Dolor e hinchazón de una pierna", true, "Trombosis venosa."),
      opt("sofocos", "Sofocos", true, "Muy frecuentes."),
      opt("cataratas", "Alteraciones visuales", true, "Puede dar cataratas."),
      opt("osteoporosis", "Osteoporosis rápida como efecto típico", false, "Es agonista en el hueso; la osteoporosis es típica de los inhibidores de aromatasa."),
    ],
    hints: hints("¿En qué tejido es agonista y preocupa?", "En el endometrio.", "¿Qué fármaco da osteoporosis?", "Los inhibidores de aromatasa."),
    explanation: "Conocer los efectos sostiene la adherencia.",
    difficulty: 2,
    citations: [ref("goodman-mujer")],
  }),
  tf({
    id: "m201-r4-ia",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Un inhibidor de aromatasa solo es una buena opción en una mujer premenopáusica.",
    answer: false,
    assesses: [{ concept: "mujer-tamoxifeno", level: 2 }],
    model: "Falso. En la premenopausica el ovario sigue produciendo estrogenos, que la aromatasa periferica no explica; el inhibidor solo no alcanza. Se puede usar si se suprime la funcion ovarica.",
    rubric: rubric([pt("ovario", "El ovario produce estrógenos.", "ovario"), pt("supresion", "Solo con supresión ovárica.", "suprim", "supres")]),
    hints: hints("¿De dónde vienen los estrógenos antes de la menopausia?", "Del ovario.", "¿Cómo podría usarse?", "Suprimiendo el ovario."),
    explanation: "Primero preguntá si menstrúa.",
    difficulty: 2,
    citations: [ref("goodman-mujer")],
  }),
];

/* ---------------- Acto V: el PAP que nunca se hizo ---------------- */
export const M201_ACTO5: Item[] = [
  chain({
    id: "m201-cadena-vph",
    prompt: "¿Cómo llega el VPH a producir una lesión de alto grado? Armá la cadena.",
    assesses: [{ concept: "mujer-vph", level: 4 }],
    start: "Infección por VPH 16 en la zona de transformación",
    end: "Lesión intraepitelial de alto grado",
    links: [
      { id: "persiste", label: "La infección persiste en vez de eliminarse" },
      { id: "integra", label: "El ADN viral se integra al de la célula" },
      { id: "e6e7", label: "E6 degrada p53 y E7 inactiva RB" },
      { id: "proliferacion", label: "La célula prolifera sin control y acumula mutaciones" },
    ],
    traps: [{ id: "rapido", label: "Pasa en pocos meses después del contagio", why: "La progresión a alto grado y a cáncer suele llevar años: por eso el tamizaje funciona." }],
    hints: hints("¿Qué proteína degrada E6?", "La proteína p53.", "¿Qué inactiva E7?", "La proteína RB."),
    explanation: "Los mismos genes supresores que en Carlos, apagados por un virus.",
    difficulty: 3,
    citations: [ref("robbins-mujer")],
  }),
  free({
    id: "m201-lesiones",
    speaker: "vega",
    prompt: "El test de VPH dio positivo para el tipo 16 y la citología, lesión de alto grado. ¿Qué hacés?",
    assesses: [{ concept: "mujer-lesiones", level: 4 }],
    model: "Indico colposcopia con biopsia dirigida de las zonas anormales. Si la biopsia confirma CIN 2 o CIN 3, la trato con escision de la zona de transformacion, con asa o LEEP, que diagnostica y trata a la vez. Despues hago seguimiento con test de VPH, porque la lesion puede recurrir.",
    rubric: rubric([
      pt("colposcopia", "Colposcopía.", "colposcopia"),
      pt("biopsia", "Biopsia dirigida.", "biopsia"),
      pt("leep", "Escisión con asa (LEEP).", "leep", "escision", "asa", "cono"),
    ], [pt("seguimiento", "Seguimiento con test de VPH.", "seguimiento")]),
    hints: hints("¿Qué estudio ve el cuello con aumento?", "La colposcopía.", "¿Cómo se trata un alto grado?", "Con escisión."),
    explanation: "Tratar el alto grado es prevenir el cáncer.",
    difficulty: 3,
    citations: [ref("williams-mujer"), ref("inc-cervicouterino")],
    verify: ["Algoritmo vigente."],
  }),
];

export const M201_RONDA5: Item[] = [
  order({
    id: "m201-r5-historia",
    speaker: "nico",
    prompt: "Ordená la historia natural de la infección por VPH de alto riesgo cuando progresa.",
    assesses: [{ concept: "mujer-vph", level: 2 }],
    steps: [
      { id: "infeccion", label: "Infección" },
      { id: "persistencia", label: "Persistencia" },
      { id: "bajo", label: "Lesión de bajo grado" },
      { id: "alto", label: "Lesión de alto grado" },
      { id: "invasor", label: "Carcinoma invasor" },
    ],
    hints: hints("¿Qué condición hace falta?", "Que persista.", "¿Qué va al final?", "El invasor."),
    explanation: "Entre la infección y el cáncer hay años: la ventana del tamizaje.",
    difficulty: 1,
    citations: [ref("robbins-mujer")],
  }),
  tf({
    id: "m201-r5-regresa",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La mayoría de las infecciones por VPH se eliminan solas.",
    answer: true,
    assesses: [{ concept: "mujer-vph", level: 2 }],
    model: "Verdadero. La mayoria se eliminan en uno o dos anos por la respuesta inmune. El riesgo esta en la infeccion persistente por tipos de alto riesgo, que es la que puede progresar.",
    rubric: rubric([pt("eliminan", "Se eliminan en 1 o 2 años.", "elimina", "ano"), pt("persistente", "El riesgo es la persistencia.", "persist")]),
    hints: hints("¿Cuánto tarda en eliminarse?", "Uno o dos años.", "¿Cuál es la peligrosa?", "La persistente."),
    explanation: "Un test positivo no es un cáncer: es un motivo para seguir.",
    difficulty: 1,
    citations: [ref("robbins-mujer")],
  }),
];

/* ---------------- Acto VI: el tamizaje ---------------- */
export const M201_ACTO6: Item[] = [
  free({
    id: "m201-tamizaje",
    speaker: "sofia",
    prompt: "Laura nunca se hizo un PAP ni una mamografía. ¿Qué tamizajes le correspondían y con qué frecuencia?",
    assesses: [{ concept: "mujer-tamizaje", level: 4 }],
    model: "Para el cuello: desde los 30 anos el test de VPH, cada 5 anos si es negativo y con citologia si es positivo; el PAP en las mas jovenes o donde no hay test. Para la mama, por su edad sin alto riesgo, la mamografia de tamizaje empieza a los 50, cada 1 o 2 anos hasta los 69; con su madre con cancer de mama se evalua empezar antes. El tamizaje es para mujeres sin sintomas.",
    rubric: rubric([
      pt("vph", "Test de VPH desde los 30.", "test de vph", "30"),
      pt("mamografia", "Mamografía desde los 50.", "mamografia", "50"),
      pt("sinsintomas", "Para mujeres sin síntomas.", "sin sintomas"),
    ], [pt("familiar", "Antecedente familiar.", "madre", "antes")]),
    hints: hints("¿Desde qué edad el test de VPH?", "Desde los 30.", "¿Y la mamografía?", "Desde los 50."),
    explanation: "El cuello se previene; la mama se detecta temprano.",
    difficulty: 3,
    citations: [ref("inc-cervicouterino"), ref("inc-mama")],
    verify: ["Edades e intervalos vigentes."],
  }),
];

export const M201_RONDA6: Item[] = [
  choice({
    id: "m201-r6-hereditario",
    speaker: "sofia",
    prompt: "¿Qué datos harían sospechar un cáncer de mama hereditario? Marcá todos.",
    assesses: [{ concept: "mujer-hereditario", level: 2 }],
    multiple: true,
    options: [
      opt("joven", "Diagnóstico antes de los 50", true, "Edad temprana."),
      opt("ovario", "Familiares con cáncer de ovario", true, "BRCA."),
      opt("varon", "Cáncer de mama en un varón de la familia", true, "BRCA2."),
      opt("triple", "Triple negativo en una mujer joven", true, "BRCA1."),
      opt("madre65", "Solo una madre diagnosticada a los 65 años", false, "Aumenta algo el riesgo, pero no alcanza para sospechar un síndrome hereditario."),
    ],
    hints: hints("¿Qué otro cáncer se asocia a BRCA?", "El de ovario.", "¿Qué edad pesa?", "Menos de 50."),
    explanation: "Sospechar a tiempo permite estudiar a toda la familia.",
    difficulty: 2,
    citations: [ref("harrison-mujer")],
    verify: ["Criterios vigentes de derivación."],
  }),
  tf({
    id: "m201-r6-sintomas",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una mujer con un nódulo palpable entra en el programa de tamizaje y espera su turno de mamografía.",
    answer: false,
    assesses: [{ concept: "mujer-tamizaje", level: 2 }],
    model: "Falso. El tamizaje es para mujeres sin sintomas. Una mujer con un nodulo es sintomatica: se estudia con mamografia y ecografia diagnosticas y biopsia, sin esperar, a cualquier edad.",
    rubric: rubric([pt("sinsintomas", "Tamizaje: sin síntomas.", "sin sintomas"), pt("diagnostica", "Se estudia ya, diagnóstico.", "diagnostic", "sin esperar")]),
    hints: hints("¿El tamizaje es para quién?", "Para mujeres sin síntomas.", "¿Qué es una mujer con un nódulo?", "Una paciente sintomática."),
    explanation: "Tamizaje y diagnóstico son circuitos distintos.",
    difficulty: 1,
    citations: [ref("inc-mama")],
  }),
];

/* ---------------- Acto VII: la hija ---------------- */
export const M201_ACTO7: Item[] = [
  free({
    id: "m201-vacuna",
    speaker: "vega",
    prompt: "Laura tiene una hija de 11 años. ¿Qué le recomendás y por qué?",
    assesses: [{ concept: "mujer-vacuna", level: 3 }],
    model: "La vacuna contra el VPH, que en Argentina se aplica a ninas y ninos a los 11 anos. Previene la infeccion por los tipos de alto riesgo y asi las lesiones precursoras y el cancer de cuello. Funciona mejor antes del inicio de la vida sexual. No reemplaza al tamizaje cuando sea adulta, porque no cubre todos los tipos.",
    rubric: rubric([
      pt("vacuna", "Vacuna contra el VPH.", "vacuna"),
      pt("antes", "Antes del inicio sexual.", "antes", "inicio"),
      pt("tamizaje", "No reemplaza al tamizaje.", "tamizaje", "no reemplaza"),
    ], [pt("once", "A los 11 años.", "11")]),
    hints: hints("¿A qué edad se vacuna?", "A los 11 años.", "¿La vacunada se libra del PAP?", "No: sigue el tamizaje."),
    explanation: "Una vacuna contra un cáncer: aprovecharla.",
    difficulty: 2,
    citations: [ref("msal-vacuna-vph")],
    verify: ["Esquema vigente."],
  }),
];

export const M201_RONDA7: Item[] = [
  choice({
    id: "m201-r7-vacuna",
    speaker: "nico",
    prompt: "¿Qué es correcto sobre la vacuna contra el VPH? Marcá todos.",
    assesses: [{ concept: "mujer-vacuna", level: 2 }],
    multiple: true,
    options: [
      opt("ninos", "Se aplica también a varones", true, "Protege de otros cánceres y corta la transmisión."),
      opt("prevencion", "Previene lesiones precursoras de alto grado", true, "Y con ellas el cáncer."),
      opt("antes", "Es más eficaz antes del inicio de la vida sexual", true, "Antes de la exposición."),
      opt("segura", "Es segura", true, "Millones de dosis aplicadas."),
      opt("trata", "Trata una infección por VPH ya establecida", false, "Es preventiva, no terapéutica."),
    ],
    hints: hints("¿Sirve para curar una infección?", "No, es preventiva.", "¿Se vacuna a varones?", "Sí, así es."),
    explanation: "Prevención primaria del cáncer cervicouterino.",
    difficulty: 1,
    citations: [ref("msal-vacuna-vph")],
  }),
  tf({
    id: "m201-r7-vacunadas",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Las mujeres vacunadas contra el VPH no necesitan tamizaje.",
    answer: false,
    assesses: [{ concept: "mujer-tamizaje", level: 2 }],
    model: "Falso. La vacuna no cubre todos los tipos de alto riesgo y no actua sobre infecciones previas, asi que las vacunadas siguen con el tamizaje.",
    rubric: rubric([pt("tipos", "No cubre todos los tipos.", "tipos", "no cubre"), pt("sigue", "Siguen con el tamizaje.", "tamizaje")]),
    hints: hints("¿Cubre todos los tipos?", "No, no alcanza.", "¿Entonces?", "Sigue el tamizaje."),
    explanation: "Vacuna más tamizaje: las dos patas.",
    difficulty: 1,
    citations: [ref("inc-cervicouterino")],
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

export const M201_MESA: Item[] = [
  mesa("m201-o-nodulo", "¿Cómo estudiás un nódulo de mama?", "mujer-birads",
    "Con la triple evaluacion: examen clinico, imagenes y biopsia. Un nodulo duro, irregular, adherido o con retraccion de la piel es sospechoso a cualquier edad. Pido mamografia y ecografia, que se informan con el BI-RADS; con 4 o 5 hago biopsia con aguja gruesa, que da la histologia y los receptores. Los marcadores no diagnostican.",
    [pt("triple", "Triple evaluación.", "triple", "examen"), pt("imagenes", "Mamografía y ecografía.", "mamografia", "ecografia"), pt("birads", "BI-RADS.", "bi-rads", "birads"), pt("biopsia", "Biopsia core.", "biopsia")], "inc-mama"),
  mesa("m201-o-subtipos", "Hablame de los subtipos del cáncer de mama y su tratamiento.", "mujer-mama-tratamiento",
    "Se definen por receptores de estrogeno y progesterona, HER2 y Ki-67. Luminal A: receptores positivos, HER2 negativo, Ki-67 bajo, hormonoterapia. Luminal B: mas proliferativo, suma quimioterapia. HER2 positivo: trastuzumab con quimioterapia. Triple negativo: quimioterapia, mas agresivo. El tratamiento local es cirugia conservadora con radioterapia o mastectomia, con ganglio centinela.",
    [pt("receptores", "Receptores y HER2.", "receptor", "her2"), pt("luminal", "Luminal: hormonoterapia.", "luminal", "hormonoterapia"), pt("trastuzumab", "HER2: trastuzumab.", "trastuzumab"), pt("local", "Tratamiento local.", "conservadora", "radioterapia", "centinela")], "harrison-mujer"),
  mesa("m201-o-vph", "Hablame del VPH y el cáncer de cuello uterino.", "mujer-vph",
    "El VPH es la infeccion de transmision sexual mas frecuente y la mayoria se elimina sola. Los tipos de alto riesgo, sobre todo 16 y 18, cuando persisten integran su ADN: E6 degrada p53 y E7 inactiva RB. Aparecen lesiones intraepiteliales de bajo y alto grado en la zona de transformacion que en anos pueden progresar a carcinoma escamoso. Se previene con vacuna y tamizaje.",
    [pt("persistente", "Infección persistente.", "persist"), pt("e6", "E6 y E7, p53 y RB.", "p53", "e6"), pt("lesiones", "Lesiones precursoras.", "lesion", "intraepitelial"), pt("prevencion", "Vacuna y tamizaje.", "vacuna", "tamizaje")], "robbins-mujer"),
  mesa("m201-o-tamizaje", "Compará el tamizaje de cuello y el de mama.", "mujer-tamizaje",
    "El de cuello es prevencion: detecta lesiones precursoras y al tratarlas evita el cancer. Se hace con test de VPH desde los 30, cada 5 anos si es negativo, o con PAP. El de mama es deteccion temprana: encuentra cancer en etapas mas curables, con mamografia entre los 50 y los 69 cada 1 o 2 anos. Los dos son para mujeres sin sintomas; una mujer con sintomas se estudia en el circuito diagnostico.",
    [pt("prevencion", "Cuello: previene.", "prevencion", "precursora"), pt("vph", "Test de VPH o PAP.", "test de vph", "pap"), pt("mamografia", "Mama: mamografía.", "mamografia"), pt("sintomas", "Sin síntomas.", "sin sintomas")], "inc-cervicouterino"),
  mesa("m201-o-hormono", "Hablame de la hormonoterapia en el cáncer de mama.", "mujer-tamoxifeno",
    "Se indica si los receptores hormonales son positivos. El tamoxifeno es un modulador selectivo del receptor de estrogenos: antagonista en la mama, agonista en el endometrio y el hueso; da sofocos, trombosis y riesgo de cancer de endometrio, por eso todo sangrado se estudia. Los inhibidores de aromatasa bloquean la sintesis periferica de estrogenos, solo en posmenopausicas, y dan osteoporosis. Se usan por 5 anos o mas.",
    [pt("receptores", "Receptores positivos.", "receptor"), pt("modulador", "Tamoxifeno: modulador.", "modulador", "tamoxifeno"), pt("endometrio", "Riesgo endometrial.", "endometrio"), pt("aromatasa", "Inhibidores de aromatasa.", "aromatasa")], "goodman-mujer"),
  mesa("m201-o-integracion", "Integrá: ¿qué une a Laura con Agustina, Florencia y Carlos?", "mujer-vph",
    "Con Agustina, las infecciones de transmision sexual: el VPH es la mas frecuente, el preservativo reduce pero no elimina el contagio, y una ITS es una oportunidad para ofrecer el tamizaje y la vacuna. Con Florencia, el control prenatal es una oportunidad para hacer el PAP o el test de VPH. Con Carlos, las bases: p53 y RB son los mismos supresores, el TNM, y la forma de dar una mala noticia.",
    [pt("its", "VPH como ITS.", "transmision sexual", "its"), pt("prenatal", "Control prenatal y PAP.", "prenatal"), pt("p53", "Supresores p53 y RB.", "p53"), pt("noticia", "Mala noticia o TNM.", "noticia", "tnm")], "inc-cervicouterino"),
];
