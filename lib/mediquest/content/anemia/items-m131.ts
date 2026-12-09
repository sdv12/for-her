import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 13.1 (Patricia, 47 años): anemia ferropénica por menstruaciones abundantes con miomas; colon a estudiar por antecedente familiar. */

/* ---------------- Acto I: la consulta ---------------- */
export const M131_ACTO1: Item[] = [
  free({
    id: "m131-def",
    speaker: "vega",
    prompt: "¿Qué es una anemia?",
    assesses: [{ concept: "anemia-definicion", level: 2 }],
    model: "Es el descenso de la hemoglobina por debajo del valor normal para la edad y el sexo: en el adulto, menos de 13 g/dl en el hombre y menos de 12 g/dl en la mujer no embarazada. Es un signo y no un diagnostico, asi que siempre hay que buscar la causa.",
    rubric: rubric([pt("hemoglobina", "Descenso de la hemoglobina.", "hemoglobina"), pt("valores", "Valores según sexo.", "13", "12", "sexo"), pt("causa", "Es un signo: buscar la causa.", "signo", "causa")]),
    hints: hints("¿Qué se mide para definirla?", "La hemoglobina.", "¿Es un diagnóstico final?", "No: hay que buscar la causa."),
    explanation: "Decir «anemia» sin apellido es dejar el diagnóstico por la mitad.",
    difficulty: 1,
    citations: [ref("harrison-anemia")],
    verify: ["Valores de corte vigentes."],
  }),
  free({
    id: "m131-sospecha",
    speaker: "nico",
    prompt: "Patricia está cansada hace meses, se agita al subir la escalera, come hielo todo el día y menstrúa muy abundante. ¿Qué pensás?",
    assesses: [{ concept: "anemia-semiologia", level: 4 }],
    model: "Pienso en un sindrome anemico por anemia ferropenica: el cansancio y la disnea de esfuerzo son del sindrome anemico, comer hielo es pica, tipica del deficit de hierro, y las menstruaciones abundantes son la perdida que la explica.",
    rubric: rubric(
      [pt("sindrome", "Síndrome anémico.", "sindrome anemico", "anemia"), pt("ferropenia", "Déficit de hierro.", "ferropeni", "hierro"), pt("perdida", "Pérdida menstrual.", "menstrua", "perdida", "sangrado")],
      [pt("pica", "Comer hielo es pica (pagofagia).", "pica", "pagofagia")],
    ),
    hints: hints("¿Qué junta cansancio y agitación?", "El síndrome anémico.", "¿Comer hielo te suena a qué déficit?", "Al de hierro."),
    explanation: "La pagofagia es rara de oír si no se pregunta, pero muy sugestiva de ferropenia.",
    difficulty: 2,
    citations: [ref("argente-anemia")],
  }),
  chain({
    id: "m131-cadena-sangrado",
    prompt: "¿Por qué Patricia está tan cansada? Armá la cadena.",
    assesses: [{ concept: "anemia-ferropenica", level: 3 }],
    start: "Menstruaciones abundantes durante meses",
    end: "Cansancio y disnea de esfuerzo",
    links: [
      { id: "perdida", label: "Pierde más hierro del que absorbe con la dieta" },
      { id: "depositos", label: "Se vacían los depósitos (baja la ferritina)" },
      { id: "sintesis", label: "Falta hierro para fabricar hemoglobina: glóbulos chicos y pálidos" },
      { id: "oxigeno", label: "Llega menos oxígeno a los tejidos" },
    ],
    traps: [{ id: "dieta", label: "Está cansada porque no come carne", why: "La dieta puede sumar, pero lo que vacía los depósitos es la pérdida de sangre." }],
    hints: hints("¿Qué se pierde con la sangre?", "Hierro.", "¿Qué se vacía primero?", "Los depósitos."),
    explanation: "En la mujer en edad fértil, la causa más común de ferropenia es la menstrual.",
    difficulty: 2,
    citations: [ref("harrison-anemia")],
  }),
];

export const M131_RONDA1: Item[] = [
  connect({
    id: "m131-r1-signos",
    speaker: "nico",
    prompt: "Uní cada hallazgo con lo que sugiere.",
    assesses: [{ concept: "anemia-semiologia", level: 2 }],
    left: [
      { id: "coiloniquia", label: "Uñas en cuchara (coiloniquia)" },
      { id: "neuro", label: "Glositis con hormigueos y pérdida de la sensibilidad vibratoria" },
      { id: "ictericia", label: "Ictericia con orina de color normal y bazo grande" },
      { id: "soplo", label: "Soplo sistólico suave y taquicardia" },
    ],
    right: [
      { id: "ferro", label: "Déficit de hierro" },
      { id: "b12", label: "Déficit de vitamina B12" },
      { id: "hemolisis", label: "Hemólisis" },
      { id: "anemia", label: "Cualquier anemia moderada (circulación hiperdinámica)" },
    ],
    pairs: [
      ["coiloniquia", "ferro"],
      ["neuro", "b12"],
      ["ictericia", "hemolisis"],
      ["soplo", "anemia"],
    ],
    hints: hints("¿Qué déficit afecta los nervios?", "El de B12.", "¿Por qué la orina no se oscurece en la hemólisis?", "La bilirrubina es indirecta."),
    explanation: "El examen da pistas del tipo de anemia antes del laboratorio.",
    difficulty: 2,
    citations: [ref("argente-anemia")],
  }),
  choice({
    id: "m131-r1-causas",
    speaker: "nico",
    prompt: "¿Qué puede causar una anemia ferropénica? Marcá todas.",
    assesses: [{ concept: "anemia-ferropenica", level: 2 }],
    multiple: true,
    options: [
      opt("menstrual", "Menstruaciones abundantes", true, "La causa más común en la mujer en edad fértil."),
      opt("digestivo", "Sangrado digestivo, incluido el cáncer de colon", true, "Hay que buscarlo en hombres y mujeres posmenopáusicas."),
      opt("celiaquia", "Celiaquía", true, "Malabsorción en el duodeno."),
      opt("embarazo", "Embarazo", true, "Aumenta la demanda."),
      opt("metformina", "Uso prolongado de metformina", false, "Se asocia a déficit de B12, no de hierro."),
    ],
    hints: hints("¿Dónde se absorbe el hierro?", "En el duodeno.", "¿Qué fármaco baja la B12?", "La metformina."),
    explanation: "Ferropenia: pérdida, demanda o falta de absorción.",
    difficulty: 2,
    citations: [ref("sah-guias")],
  }),
];

/* ---------------- Acto II: el laboratorio ---------------- */
export const M131_ACTO2: Item[] = [
  decision({
    id: "m131-estudios",
    speaker: "sofia",
    prompt: "¿Qué pedís para estudiar la anemia de Patricia?",
    assesses: [{ concept: "anemia-laboratorio-hierro", level: 3 }],
    options: [
      { id: "hemograma", label: "Hemograma con índices (VCM, HCM, RDW) y frotis", relevance: "clave", why: "Confirma la anemia y la clasifica." },
      { id: "reticulocitos", label: "Recuento de reticulocitos", relevance: "clave", why: "Dice si la médula responde." },
      { id: "hierro", label: "Ferritina, hierro sérico, transferrina y saturación", relevance: "clave", why: "Confirma la ferropenia." },
      { id: "eco", label: "Ecografía transvaginal", relevance: "util", why: "Busca la causa del sangrado uterino." },
      { id: "medula", label: "Punción de médula ósea de entrada", relevance: "innecesario", why: "Invasiva y sin indicación con una causa clara." },
    ],
    hints: hints("¿Qué índice clasifica la anemia?", "El VCM.", "¿Qué dato es el más específico del déficit de hierro?", "La ferritina."),
    explanation: "Primero el hemograma y el perfil de hierro; lo invasivo, solo si no hay explicación.",
    difficulty: 2,
    citations: [ref("sah-guias")],
  }),
  free({
    id: "m131-clasificacion",
    speaker: "vega",
    prompt: "Hemoglobina 8,2, VCM 68. ¿Cómo clasificás las anemias por el VCM y qué causas pensás en cada grupo?",
    assesses: [{ concept: "anemia-clasificacion", level: 3 }],
    model: "Por el volumen corpuscular medio: microcitica, con ferropenia, talasemia y enfermedad cronica; normocitica, con hemorragia aguda, enfermedad cronica, enfermedad renal y hemolisis; y macrocitica, con deficit de B12 o folato, alcohol, hipotiroidismo y hepatopatia. Patricia tiene una anemia microcitica.",
    rubric: rubric([
      pt("micro", "Microcítica: ferropenia y talasemia.", "microcitica"),
      pt("normo", "Normocítica.", "normocitica"),
      pt("macro", "Macrocítica: B12 y folato.", "macrocitica"),
    ], [pt("patricia", "La de Patricia es microcítica.", "patricia")]),
    hints: hints("¿Qué mide el VCM?", "El tamaño del glóbulo rojo.", "¿Cuántos grupos hay?", "Tres: micro, normo y macro."),
    explanation: "El VCM es la primera bifurcación del algoritmo.",
    difficulty: 2,
    citations: [ref("harrison-anemia")],
  }),
];

export const M131_RONDA2: Item[] = [
  choice({
    id: "m131-r2-perfil",
    speaker: "sofia",
    prompt: "¿Qué patrón de laboratorio esperás en una ferropenia? Marcá todas.",
    assesses: [{ concept: "anemia-laboratorio-hierro", level: 2 }],
    multiple: true,
    options: [
      opt("ferritina", "Ferritina baja", true, "El dato más específico."),
      opt("saturacion", "Saturación de transferrina baja", true, "Hay poco hierro circulando."),
      opt("transferrina", "Transferrina o capacidad de fijación alta", true, "El hígado la aumenta para captar más hierro."),
      opt("rdw", "RDW alto", true, "Conviven glóbulos de distintos tamaños."),
      opt("ferritina-alta", "Ferritina alta y transferrina baja", false, "Ese es el patrón de la anemia de enfermedad crónica."),
    ],
    hints: hints("¿Qué refleja la ferritina?", "Los depósitos.", "¿Qué hace la transferrina cuando falta hierro?", "Aumenta para captar más."),
    explanation: "Ferritina baja con transferrina alta: ferropenia.",
    difficulty: 2,
    citations: [ref("sah-guias")],
  }),
  tf({
    id: "m131-r2-plaquetas",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Las plaquetas en 520.000 de Patricia obligan a pensar en una enfermedad de la médula.",
    answer: false,
    assesses: [{ concept: "anemia-laboratorio-hierro", level: 3 }],
    model: "Falso. La ferropenia produce con frecuencia una trombocitosis reactiva leve a moderada, que se corrige al reponer el hierro. Solo si persiste despues de corregir la ferropenia se estudia una causa medular.",
    rubric: rubric([pt("reactiva", "Trombocitosis reactiva de la ferropenia.", "reactiva", "ferropenia"), pt("corrige", "Se corrige con el hierro.", "corrige", "reponer", "hierro")], [pt("persiste", "Si persiste, se estudia.", "persiste")]),
    hints: hints("¿La ferropenia puede subir las plaquetas?", "Sí, de forma reactiva.", "¿Qué pasa al reponer hierro?", "Se normalizan."),
    explanation: "Reponer y volver a mirar antes de pensar en la médula.",
    difficulty: 3,
    citations: [ref("harrison-anemia")],
  }),
];

/* ---------------- Acto III: el tratamiento ---------------- */
export const M131_ACTO3: Item[] = [
  decision({
    id: "m131-tratamiento",
    speaker: "vega",
    prompt: "Patricia: hemoglobina 8,2, ferritina 5, presión 115/70, frecuencia 92, sin dolor de pecho ni sangrado activo. ¿Qué hacés?",
    assesses: [{ concept: "anemia-transfusion", level: 4 }],
    options: [
      { id: "hierro", label: "Hierro oral y control en 3 a 4 semanas", relevance: "clave", why: "Está estable y la anemia es crónica: se repone hierro." },
      { id: "causa", label: "Estudiar el sangrado uterino y derivar a ginecología", relevance: "clave", why: "Sin tratar la causa, la anemia vuelve." },
      { id: "dieta", label: "Explicarle cómo tomar el hierro y qué alimentos lo aportan", relevance: "util", why: "Mejora la adherencia y la absorción." },
      { id: "transfusion", label: "Transfundir dos unidades de glóbulos rojos", relevance: "riesgoso", why: "Estable y bien tolerada: expone a riesgos sin beneficio." },
    ],
    hints: hints("¿Está inestable?", "No, está estable.", "¿Qué le falta?", "Hierro."),
    explanation: "Se transfunde a la paciente, no al número.",
    difficulty: 3,
    citations: [ref("sah-guias")],
    verify: ["Umbrales transfusionales vigentes."],
  }),
  free({
    id: "m131-como-tomar",
    speaker: "sofia",
    prompt: "¿Cómo le indicás el hierro oral para que lo absorba y lo tolere?",
    assesses: [{ concept: "anemia-hierro-oral", level: 3 }],
    model: "Sulfato ferroso con el estomago vacio o con vitamina C, como un jugo de naranja, lejos del te, el cafe, los lacteos y los antiacidos. Si le cae mal, con algo de comida o en dias alternos. Le aviso que las heces se ponen oscuras y que puede dar constipacion o nauseas.",
    rubric: rubric([
      pt("vacio", "Ayunas o con vitamina C.", "vacio", "ayunas", "vitamina c"),
      pt("interacciones", "Lejos del té, el café, los lácteos o los antiácidos.", "te", "cafe", "lacteos", "antiacidos"),
      pt("efectos", "Efectos: heces oscuras, constipación, náuseas.", "oscuras", "constipacion", "nauseas"),
    ]),
    hints: hints("¿Qué ayuda a absorberlo?", "La vitamina C.", "¿Qué lo bloquea?", "El té, el café y los lácteos."),
    explanation: "Avisar de las heces oscuras evita consultas y abandonos.",
    difficulty: 2,
    citations: [ref("goodman-anemia")],
    verify: ["Dosis y esquema vigentes."],
  }),
];

export const M131_RONDA3: Item[] = [
  choice({
    id: "m131-r3-respuesta",
    speaker: "nico",
    prompt: "¿Cuál es el primer signo de que el hierro está funcionando?",
    assesses: [{ concept: "anemia-hierro-oral", level: 2 }],
    options: [
      opt("reticulocitos", "Suben los reticulocitos a los 7 a 10 días", true, "La médula responde enseguida si tiene materia prima."),
      opt("ferritina", "Se normaliza la ferritina en una semana", false, "Los depósitos se llenan al final, en meses."),
      opt("vcm", "Se normaliza el VCM a los 3 días", false, "El VCM cambia lento, a medida que se renuevan los glóbulos."),
    ],
    hints: hints("¿Qué célula sale primero de la médula?", "El reticulocito.", "¿Qué se llena al final?", "Los depósitos."),
    explanation: "Reticulocitos primero, hemoglobina después y ferritina al final.",
    difficulty: 2,
    citations: [ref("harrison-anemia")],
  }),
  tf({
    id: "m131-r3-omeprazol",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El omeprazol que Patricia toma hace años puede reducir la absorción del hierro.",
    answer: true,
    assesses: [{ concept: "anemia-hierro-metabolismo", level: 3 }],
    model: "Verdadero. El acido del estomago ayuda a reducir el hierro de la dieta de ferrico a ferroso, la forma que entra por el DMT1 del duodeno. Al bajar la acidez, el omeprazol reduce la absorcion; conviene revisar si sigue haciendo falta.",
    rubric: rubric([pt("acido", "El ácido reduce el hierro a ferroso.", "acido", "ferroso"), pt("absorcion", "Menos absorción.", "absorcion")], [pt("revisar", "Revisar la indicación.", "revisar", "indicacion")]),
    hints: hints("¿En qué forma se absorbe el hierro?", "Ferroso.", "¿Qué ayuda a convertirlo?", "El ácido."),
    explanation: "Revisar la medicación es parte del estudio de toda ferropenia.",
    difficulty: 2,
    citations: [ref("goodman-anemia")],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M131_ACTO4: Item[] = [
  chain({
    id: "m131-cadena-absorcion",
    prompt: "¿Cómo pasa el hierro de un plato de lentejas a la médula ósea? Armá la cadena.",
    assesses: [{ concept: "anemia-hierro-metabolismo", level: 4 }],
    start: "Hierro no hemo de la dieta, en forma férrica",
    end: "Hierro disponible en la médula para fabricar hemoglobina",
    links: [
      { id: "reduccion", label: "El ácido gástrico y la vitamina C lo reducen a ferroso" },
      { id: "dmt1", label: "Entra al enterocito del duodeno por el DMT1" },
      { id: "ferroportina", label: "Sale a la sangre por la ferroportina" },
      { id: "transferrina", label: "Viaja unido a la transferrina" },
    ],
    traps: [{ id: "ileon", label: "Se absorbe en el íleon terminal junto con la B12", why: "El íleon absorbe la B12; el hierro se absorbe en el duodeno." }],
    hints: hints("¿Dónde se absorbe?", "En el duodeno.", "¿Cómo viaja en la sangre?", "Con la transferrina."),
    explanation: "Cada paso de la cadena es un sitio donde puede fallar la absorción.",
    difficulty: 3,
    citations: [ref("guyton-anemia")],
  }),
  free({
    id: "m131-hepcidina",
    speaker: "vega",
    prompt: "¿Qué es la hepcidina y qué papel tiene en la anemia de enfermedad crónica?",
    assesses: [{ concept: "anemia-hierro-metabolismo", level: 4 }],
    model: "La hepcidina es una hormona del higado que degrada la ferroportina: frena la absorcion del hierro en el duodeno y su salida de los macrofagos. La inflamacion, por la interleucina 6, la aumenta, entonces el hierro queda atrapado en los depositos: ferritina normal o alta con hierro serico bajo. Esa es la anemia de enfermedad cronica.",
    rubric: rubric([
      pt("ferroportina", "Degrada la ferroportina.", "ferroportina"),
      pt("inflamacion", "Sube con la inflamación.", "inflamacion", "interleucina"),
      pt("atrapado", "El hierro queda atrapado: ferritina normal o alta.", "atrapado", "deposito", "ferritina"),
    ]),
    hints: hints("¿Qué órgano la produce?", "El hígado.", "¿Qué proteína degrada?", "La ferroportina."),
    explanation: "La hepcidina explica por qué la inflamación da anemia aunque haya hierro.",
    difficulty: 4,
    citations: [ref("harrison-anemia"), ref("guyton-anemia")],
  }),
];

export const M131_RONDA4: Item[] = [
  order({
    id: "m131-r4-etapas",
    speaker: "sofia",
    prompt: "Ordená cómo se instala la ferropenia.",
    assesses: [{ concept: "anemia-ferropenica", level: 2 }],
    steps: [
      { id: "depositos", label: "Se vacían los depósitos: baja la ferritina" },
      { id: "serico", label: "Baja el hierro sérico y la saturación; sube la transferrina" },
      { id: "eritropoyesis", label: "La eritropoyesis se queda sin hierro: sube el RDW" },
      { id: "anemia", label: "Anemia microcítica e hipocrómica" },
    ],
    hints: hints("¿Qué se gasta primero?", "Los depósitos.", "¿Qué aparece al final?", "La anemia."),
    explanation: "La ferritina baja antes de que haya anemia: sirve para detectarla temprano.",
    difficulty: 2,
    citations: [ref("harrison-anemia")],
  }),
  connect({
    id: "m131-r4-proteinas",
    speaker: "sofia",
    prompt: "Uní cada proteína con su función.",
    assesses: [{ concept: "anemia-hierro-metabolismo", level: 2 }],
    left: [
      { id: "dmt1", label: "DMT1" },
      { id: "ferroportina", label: "Ferroportina" },
      { id: "transferrina", label: "Transferrina" },
      { id: "ferritina", label: "Ferritina" },
    ],
    right: [
      { id: "entrada", label: "Entrada del hierro ferroso al enterocito" },
      { id: "salida", label: "Salida del hierro de las células a la sangre" },
      { id: "transporte", label: "Transporte en el plasma" },
      { id: "deposito", label: "Depósito dentro de las células" },
    ],
    pairs: [
      ["dmt1", "entrada"],
      ["ferroportina", "salida"],
      ["transferrina", "transporte"],
      ["ferritina", "deposito"],
    ],
    hints: hints("¿Cuál exporta?", "La ferroportina.", "¿Cuál guarda?", "La ferritina."),
    explanation: "Entrar, salir, viajar y guardar.",
    difficulty: 1,
    citations: [ref("guyton-anemia")],
  }),
];

/* ---------------- Acto V: las otras anemias ---------------- */
export const M131_ACTO5: Item[] = [
  free({
    id: "m131-mentzer",
    speaker: "nico",
    prompt: "La hermana de Patricia tiene VCM 64 con 5,8 millones de glóbulos rojos, hemoglobina 11,5 y ferritina normal. ¿Qué pensás?",
    assesses: [{ concept: "anemia-talasemia", level: 4 }],
    model: "Pienso en una talasemia menor: microcitosis marcada con anemia leve, muchos globulos rojos y ferritina normal. El indice de Mentzer, 64 dividido 5,8, da alrededor de 11, menor de 13. Se confirma con electroforesis de hemoglobina y no se trata con hierro.",
    rubric: rubric(
      [pt("talasemia", "Talasemia menor.", "talasemia"), pt("mentzer", "Índice de Mentzer menor de 13.", "mentzer", "13"), pt("electroforesis", "Electroforesis de hemoglobina.", "electroforesis")],
      [pt("nohierro", "No se trata con hierro.", "no se trata con hierro", "sin hierro")],
    ),
    hints: hints("¿Muchos glóbulos y chicos con ferritina normal?", "No es ferropenia.", "¿Qué índice los separa?", "El de Mentzer."),
    explanation: "Darle hierro a una talasemia no corrige nada y puede sobrecargar.",
    difficulty: 3,
    citations: [ref("robbins-anemia")],
  }),
  decision({
    id: "m131-macrocitica",
    speaker: "sofia",
    prompt: "En la sala de al lado: hombre de 68 años con gastrectomía, VCM 112, hormigueos en los pies y marcha inestable. ¿Qué pedís y qué hacés?",
    assesses: [{ concept: "anemia-megaloblastica", level: 4 }],
    options: [
      { id: "b12", label: "Dosar vitamina B12 y folato", relevance: "clave", why: "Separa los dos déficits." },
      { id: "frotis", label: "Frotis: macro-ovalocitos y neutrófilos hipersegmentados", relevance: "util", why: "Apoya la megaloblastosis." },
      { id: "parenteral", label: "Vitamina B12 intramuscular", relevance: "clave", why: "Sin estómago no hay factor intrínseco: la vía oral habitual no alcanza." },
      { id: "folico", label: "Solo ácido fólico", relevance: "riesgoso", why: "Mejora la anemia pero deja avanzar el daño neurológico del déficit de B12." },
    ],
    hints: hints("¿Qué produce el estómago para absorber la B12?", "El factor intrínseco.", "¿Qué pasa si das solo folato?", "Progresa la neuropatía."),
    explanation: "Macrocitosis con síntomas neurológicos: B12 hasta que se demuestre lo contrario.",
    difficulty: 3,
    citations: [ref("harrison-anemia"), ref("goodman-anemia")],
  }),
];

export const M131_RONDA5: Item[] = [
  choice({
    id: "m131-r5-hemolisis",
    speaker: "nico",
    prompt: "¿Qué esperás en el laboratorio de una hemólisis? Marcá todas.",
    assesses: [{ concept: "anemia-hemolitica", level: 2 }],
    multiple: true,
    options: [
      opt("reticulocitos", "Reticulocitos altos", true, "La médula compensa la destrucción."),
      opt("ldh", "LDH alta", true, "Sale de los glóbulos rotos."),
      opt("bilirrubina", "Bilirrubina indirecta alta", true, "Más hemo para degradar."),
      opt("haptoglobina", "Haptoglobina baja", true, "Se consume al unir hemoglobina libre."),
      opt("haptoglobina-alta", "Haptoglobina alta", false, "Baja, porque se consume."),
    ],
    hints: hints("¿Qué pasa con la proteína que atrapa la hemoglobina libre?", "Se consume.", "¿Qué bilirrubina sube?", "La indirecta."),
    explanation: "Después, la prueba de Coombs directa separa las autoinmunes.",
    difficulty: 2,
    citations: [ref("harrison-anemia")],
  }),
  tf({
    id: "m131-r5-coombs",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una prueba de Coombs directa positiva en una anemia hemolítica orienta a una causa autoinmune.",
    answer: true,
    assesses: [{ concept: "anemia-hemolitica", level: 3 }],
    model: "Verdadero. La prueba de Coombs directa detecta anticuerpos o complemento pegados a la superficie de los globulos rojos; si es positiva, la hemolisis es inmune. Si es negativa se buscan causas no inmunes como esferocitosis, deficit de G6PD o microangiopatia.",
    rubric: rubric([pt("anticuerpos", "Detecta anticuerpos o complemento en el glóbulo rojo.", "anticuerpo", "complemento"), pt("inmune", "Positiva: hemólisis inmune.", "inmune")], [pt("negativa", "Negativa: causas no inmunes.", "esferocitosis", "g6pd", "microangiopatia")]),
    hints: hints("¿Qué detecta sobre el glóbulo rojo?", "Anticuerpos.", "¿Y si es negativa?", "Causas no inmunes."),
    explanation: "Coombs es la bifurcación de las hemolíticas.",
    difficulty: 2,
    citations: [ref("robbins-anemia")],
  }),
];

/* ---------------- Acto VI: el colon ---------------- */
export const M131_ACTO6: Item[] = [
  free({
    id: "m131-colon",
    speaker: "vega",
    prompt: "Patricia cuenta que su padre tuvo cáncer de colon a los 52 años. ¿Cambia algo?",
    assesses: [{ concept: "anemia-ferropenica", level: 5 }],
    model: "Si. Aunque las menstruaciones abundantes explican la ferropenia, un familiar de primer grado con cancer de colon antes de los 60 la pone en riesgo aumentado, y un sangrado digestivo puede sumarse. Le indico una colonoscopia, ademas de estudiar los miomas.",
    rubric: rubric([
      pt("riesgo", "Familiar de primer grado: riesgo aumentado.", "primer grado", "riesgo", "padre"),
      pt("colonoscopia", "Indicar colonoscopia.", "colonoscopia"),
      pt("ambos", "Estudiar también la causa ginecológica.", "miomas", "ginecolog"),
    ]),
    hints: hints("¿Puede haber dos causas a la vez?", "Sí, pueden sumarse.", "¿Qué estudio mira el colon?", "La colonoscopia."),
    explanation: "Que haya una causa no descarta otra más grave.",
    difficulty: 3,
    citations: [ref("sah-guias"), ref("harrison-anemia")],
    verify: ["Edad de inicio del rastreo con antecedente familiar según las guías vigentes."],
  }),
];

export const M131_RONDA6: Item[] = [
  choice({
    id: "m131-r6-iv",
    speaker: "sofia",
    prompt: "¿Cuándo indicás hierro intravenoso en lugar de oral? Marcá todas.",
    assesses: [{ concept: "anemia-hierro-iv", level: 3 }],
    multiple: true,
    options: [
      opt("intolerancia", "Intolerancia al hierro oral que impide seguirlo", true, "Es la causa más común."),
      opt("malabsorcion", "Malabsorción: celiaquía o gastrectomía", true, "No llega a absorberse."),
      opt("perdidas", "Pérdidas mayores que lo que se repone por boca", true, "El oral no alcanza."),
      opt("cirugia", "Cirugía próxima con anemia que hay que corregir rápido", true, "Repone en días."),
      opt("rapido", "Toda anemia ferropénica, porque es más rápido", false, "El oral es de primera línea si se tolera y se absorbe."),
    ],
    hints: hints("¿Cuál es la primera línea?", "El oral.", "¿Cuándo no sirve?", "Si no se tolera o no se absorbe."),
    explanation: "El intravenoso es para cuando la vía oral no alcanza.",
    difficulty: 2,
    citations: [ref("sah-guias")],
    verify: ["Indicaciones vigentes."],
  }),
  tf({
    id: "m131-r6-miomas",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Los miomas submucosos son los que más se asocian a menstruaciones abundantes.",
    answer: true,
    assesses: [{ concept: "anemia-miomas", level: 2 }],
    model: "Verdadero. Los miomas submucosos protruyen en la cavidad, aumentan la superficie del endometrio y alteran la contraccion del utero, por eso son los que mas sangrado dan; los subserosos casi no lo alteran.",
    rubric: rubric([pt("cavidad", "Protruyen en la cavidad y aumentan la superficie endometrial.", "cavidad", "endometrio", "superficie"), pt("contraccion", "Alteran la contracción.", "contraccion")], [pt("subserosos", "Los subserosos sangran poco.", "subseroso")]),
    hints: hints("¿Cuál está más cerca del endometrio?", "El submucoso.", "¿Cuál casi no sangra?", "El subseroso."),
    explanation: "La ubicación del mioma importa más que el tamaño para el sangrado.",
    difficulty: 2,
    citations: [ref("williams-gine")],
  }),
];

/* ---------------- Acto VII: el control ---------------- */
export const M131_ACTO7: Item[] = [
  free({
    id: "m131-seguimiento",
    speaker: "sofia",
    prompt: "A las 4 semanas, hemoglobina 10,1. ¿Cómo seguís con Patricia?",
    assesses: [{ concept: "anemia-hierro-oral", level: 4 }],
    model: "Subio casi 2 g/dl, asi que responde. Sigo con el hierro hasta normalizar la hemoglobina y despues unos 3 meses mas para llenar los depositos, controlando la ferritina. Al mismo tiempo, ginecologia trata los miomas para frenar la perdida, y espero la colonoscopia.",
    rubric: rubric([
      pt("responde", "Responde: subió la hemoglobina.", "responde", "subio"),
      pt("depositos", "Seguir unos 3 meses para llenar los depósitos.", "3 meses", "depositos", "ferritina"),
      pt("causa", "Tratar la causa.", "miomas", "ginecolog", "colonoscopia"),
    ]),
    hints: hints("¿Cuánto debía subir?", "Unos 1 a 2 g/dl en un mes.", "¿Cuándo se llenan los depósitos?", "Al final."),
    explanation: "Normalizar la hemoglobina no es terminar el tratamiento.",
    difficulty: 3,
    citations: [ref("sah-guias")],
  }),
];

export const M131_RONDA7: Item[] = [
  choice({
    id: "m131-r7-no-responde",
    speaker: "nico",
    prompt: "Si Patricia no hubiera respondido al hierro oral, ¿qué pensarías? Marcá todas.",
    assesses: [{ concept: "anemia-ferropenica", level: 4 }],
    multiple: true,
    options: [
      opt("adherencia", "Que no lo toma o lo toma con el mate", true, "Lo primero que se pregunta."),
      opt("perdida", "Que la pérdida sigue siendo mayor que lo que repone", true, "Hay que frenar el sangrado."),
      opt("malabsorcion", "Una malabsorción, como la celiaquía", true, "Se busca con serología."),
      opt("diagnostico", "Que el diagnóstico era otro, como una talasemia", true, "Revisar el diagnóstico."),
      opt("dosis", "Que hay que triplicar la dosis de entrada", false, "Más dosis aumenta los efectos adversos y no la absorción."),
    ],
    hints: hints("¿Qué se pregunta primero?", "Si lo toma bien.", "¿Qué enfermedad del duodeno impide absorberlo?", "La celiaquía."),
    explanation: "No responder es una pista: adherencia, pérdida, absorción o diagnóstico.",
    difficulty: 3,
    citations: [ref("sah-guias")],
  }),
  free({
    id: "m131-r7-alimentos",
    speaker: "nico",
    prompt: "¿Qué le decís a Patricia sobre la alimentación?",
    assesses: [{ concept: "anemia-hierro-metabolismo", level: 2 }],
    model: "Que el hierro de las carnes, el hierro hemo, se absorbe mucho mejor que el de las legumbres y las verduras. Que las legumbres se absorben mejor con vitamina C, como un citrico, y que evite el mate, el te y el cafe con las comidas. La dieta ayuda, pero sola no repone una ferropenia.",
    rubric: rubric([
      pt("hemo", "El hierro hemo de las carnes se absorbe mejor.", "hemo", "carne"),
      pt("vitaminac", "Vitamina C con las legumbres.", "vitamina c", "citrico"),
      pt("inhibidores", "Evitar mate, té o café con las comidas.", "mate", "te", "cafe"),
    ]),
    hints: hints("¿Qué hierro se absorbe mejor?", "El de la carne.", "¿Qué bebida argentina lo bloquea?", "El mate."),
    explanation: "La dieta previene, pero el déficit establecido se repone con hierro medicinal.",
    difficulty: 1,
    citations: [ref("guyton-anemia")],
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

export const M131_MESA: Item[] = [
  mesa("m131-o-enfoque", "¿Cómo estudiás a un paciente con anemia?", "anemia-clasificacion",
    "Confirmo la anemia con la hemoglobina y la clasifico por el volumen corpuscular medio en microcitica, normocitica o macrocitica. Pido reticulocitos para saber si es regenerativa, como la hemorragia o la hemolisis, o arregenerativa. Despues, segun el grupo, el perfil de hierro, la B12 y el folato o los marcadores de hemolisis, y siempre busco la causa.",
    [pt("vcm", "Clasificación por VCM.", "volumen corpuscular", "vcm", "microcitica"), pt("reticulocitos", "Reticulocitos.", "reticulocito"), pt("perfil", "Estudios según el grupo.", "hierro", "b12", "hemolisis"), pt("causa", "Buscar la causa.", "causa")], "harrison-anemia"),
  mesa("m131-o-ferropenica", "Hablame de la anemia ferropénica.", "anemia-ferropenica",
    "Es la anemia mas frecuente. Se produce por perdidas, como menstruaciones abundantes o sangrado digestivo, por aumento de la demanda o por malabsorcion. Da sindrome anemico, pica y coiloniquia. Laboratorio: microcitosis, ferritina baja, saturacion baja y transferrina alta. Se trata con hierro oral y se busca la causa; en hombres y posmenopausicas se estudia el colon.",
    [pt("causas", "Pérdidas, demanda o malabsorción.", "perdida", "sangrado"), pt("clinica", "Clínica.", "pica", "coiloniquia", "sindrome anemico"), pt("lab", "Ferritina baja.", "ferritina"), pt("tratamiento", "Hierro y causa.", "hierro oral", "causa")], "sah-guias"),
  mesa("m131-o-metabolismo", "Explicame el metabolismo del hierro.", "anemia-hierro-metabolismo",
    "El hierro de la dieta se reduce a ferroso y entra al enterocito del duodeno por el DMT1; sale a la sangre por la ferroportina y viaja con la transferrina. Se guarda como ferritina. La hepcidina del higado degrada la ferroportina y frena la absorcion: sube con la inflamacion y baja con el deficit. No hay excrecion regulada: se pierde con el sangrado.",
    [pt("dmt1", "Absorción duodenal por DMT1.", "dmt1", "duodeno"), pt("ferroportina", "Ferroportina.", "ferroportina"), pt("transferrina", "Transferrina y ferritina.", "transferrina"), pt("hepcidina", "Hepcidina.", "hepcidina")], "guyton-anemia"),
  mesa("m131-o-megaloblastica", "¿Cómo diferenciás el déficit de B12 del de folato?", "anemia-megaloblastica",
    "Ambos dan anemia macrocitica megaloblastica con neutrofilos hipersegmentados. El deficit de B12 da ademas sintomas neurologicos, como la degeneracion combinada subaguda, y sube el acido metilmalonico; aparece en la anemia perniciosa, la gastrectomia o con metformina. El de folato no da sintomas neurologicos y se ve con alcohol o dieta pobre. Dar solo folato a un deficit de B12 deja avanzar el dano neurologico.",
    [pt("macro", "Macrocitosis megaloblástica.", "macrocitica", "megaloblastica"), pt("neuro", "La B12 da síntomas neurológicos.", "neurologic"), pt("causas", "Causas de cada uno.", "perniciosa", "gastrectomia", "alcohol"), pt("folato", "No dar solo folato.", "solo folato")], "harrison-anemia"),
  mesa("m131-o-transfusion", "¿Cuándo transfundís a un paciente con anemia?", "anemia-transfusion",
    "Cuando hay inestabilidad hemodinamica, sangrado activo, isquemia o sintomas graves. En el paciente estable uso un umbral restrictivo, alrededor de 7 g/dl, u 8 si es cardiopata. Una anemia ferropenica cronica y bien tolerada se trata con hierro aunque la hemoglobina este baja, porque transfundir tiene riesgos.",
    [pt("clinica", "Por la clínica.", "inestabilidad", "sangrado activo", "isquemia"), pt("umbral", "Umbral restrictivo.", "7", "restrictivo"), pt("cronica", "Crónica estable: hierro.", "cronica", "hierro"), pt("riesgos", "Riesgos de la transfusión.", "riesgo")], "sah-guias"),
  mesa("m131-o-integracion", "Integrá: ¿qué une a Patricia con Florencia, la embarazada, y con Javier, el de la tuberculosis?", "anemia-hierro-metabolismo",
    "El hierro. En Patricia falta por perdida: las menstruaciones abundantes vacian los depositos y la ferritina cae. En Florencia aumenta la demanda del embarazo, por eso se suplementa hierro. En Javier, la inflamacion cronica sube la hepcidina y el hierro queda atrapado en los depositos: anemia de enfermedad cronica con ferritina normal o alta, que no se corrige con hierro sino tratando la infeccion.",
    [pt("perdida", "Patricia: pérdida.", "perdida"), pt("demanda", "Florencia: demanda del embarazo.", "embarazo", "demanda"), pt("hepcidina", "Javier: inflamación y hepcidina.", "hepcidina", "inflamacion"), pt("cronica", "Anemia de enfermedad crónica con ferritina normal o alta.", "enfermedad cronica", "ferritina")], "harrison-anemia"),
];
