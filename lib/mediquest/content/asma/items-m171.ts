import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 17.1 (Camila, 21 años): crisis asmática grave desencadenada por un virus en una asmática tratada solo con salbutamol. */

/* ---------------- Acto I: la guardia ---------------- */
export const M171_ACTO1: Item[] = [
  free({
    id: "m171-def",
    speaker: "vega",
    prompt: "¿Qué es el asma?",
    assesses: [{ concept: "asma-definicion", level: 2 }],
    model: "Es una enfermedad inflamatoria cronica de la via aerea con sintomas respiratorios variables, como sibilancias, disnea, opresion de pecho y tos, y obstruccion variable del flujo espiratorio que mejora espontaneamente o con tratamiento.",
    rubric: rubric([pt("inflamatoria", "Inflamatoria crónica.", "inflamatori"), pt("variable", "Síntomas y obstrucción variables.", "variable"), pt("obstruccion", "Obstrucción reversible del flujo.", "obstruccion")]),
    hints: hints("¿Es una enfermedad del músculo o de la inflamación?", "De la inflamación.", "¿La obstrucción es fija?", "Es variable."),
    explanation: "Variable es la palabra clave: separa el asma de la EPOC.",
    difficulty: 1,
    citations: [ref("gina-asma")],
  }),
  free({
    id: "m171-sospecha",
    speaker: "nico",
    prompt: "Camila, asmática, llega con un resfrío de 4 días: habla con frases cortas, frecuencia respiratoria 28, pulso 118, saturación 92 %, sibilancias en ambos campos y pico flujo de 45 % de su mejor valor. ¿Qué tiene y qué tan grave es?",
    assesses: [{ concept: "asma-crisis-gravedad", level: 4 }],
    model: "Una crisis asmatica desencadenada por una infeccion viral. Es moderada a grave: habla con frases, taquipnea, taquicardia, saturacion de 92 % y pico flujo menor del 50 %. Hay que tratarla ya y reevaluarla en una hora buscando signos de riesgo vital.",
    rubric: rubric(
      [pt("crisis", "Crisis asmática.", "crisis"), pt("grave", "Moderada a grave.", "grave"), pt("pico", "Pico flujo menor de 50 %.", "pico flujo", "50")],
      [pt("viral", "Desencadenada por virus.", "viral", "virus", "resfrio")],
    ),
    hints: hints("¿Puede decir una oración completa?", "No, solo frases.", "¿Cuánto es su pico flujo?", "Menos de la mitad de lo normal."),
    explanation: "La gravedad se mide con el habla, la frecuencia, la saturación y el pico flujo.",
    difficulty: 2,
    citations: [ref("gina-asma")],
  }),
  chain({
    id: "m171-cadena-virus",
    prompt: "¿Cómo un resfrío terminó en esta crisis? Armá la cadena.",
    assesses: [{ concept: "asma-fisiopatologia", level: 3 }],
    start: "Un virus respiratorio infecta el epitelio bronquial",
    end: "Crisis asmática",
    links: [
      { id: "epitelio", label: "El epitelio dañado libera alarminas y citocinas" },
      { id: "inflamacion", label: "Se amplifica la inflamación de una vía aérea ya inflamada" },
      { id: "hiperreactividad", label: "Aumenta la hiperreactividad: el músculo liso se contrae con estímulos mínimos" },
      { id: "obstruccion", label: "Broncoconstricción, edema y moco obstruyen la vía aérea" },
    ],
    traps: [{ id: "bacteria", label: "El virus se transformó en una neumonía bacteriana", why: "Sin fiebre alta, sin foco ni consolidación, la crisis se explica por la inflamación viral." }],
    hints: hints("¿Qué daña el virus?", "El epitelio.", "¿Cómo responde el músculo?", "Se contrae de más."),
    explanation: "Los virus son el desencadenante más frecuente de las crisis.",
    difficulty: 3,
    citations: [ref("harrison-asma")],
  }),
];

export const M171_RONDA1: Item[] = [
  connect({
    id: "m171-r1-signos",
    speaker: "nico",
    prompt: "Uní cada signo con lo que significa.",
    assesses: [{ concept: "asma-crisis-gravedad", level: 3 }],
    left: [
      { id: "silencioso", label: "Tórax silencioso" },
      { id: "accesorios", label: "Uso de músculos accesorios y tiraje" },
      { id: "sibilancias", label: "Sibilancias espiratorias" },
      { id: "confusion", label: "Somnolencia o confusión" },
    ],
    right: [
      { id: "noaire", label: "Casi no entra aire: riesgo vital" },
      { id: "trabajo", label: "Mucho trabajo respiratorio" },
      { id: "obstruccion", label: "Aire pasando por vías estrechas" },
      { id: "hipercapnia", label: "Hipoxemia o hipercapnia: riesgo vital" },
    ],
    pairs: [
      ["silencioso", "noaire"],
      ["accesorios", "trabajo"],
      ["sibilancias", "obstruccion"],
      ["confusion", "hipercapnia"],
    ],
    hints: hints("¿Que no se escuchen sibilancias es bueno?", "No siempre: puede no entrar aire.", "¿Qué indica que esté confusa?", "Que el cerebro recibe poco oxígeno o mucho CO2."),
    explanation: "El silencio en el tórax de un asmático en crisis es una alarma.",
    difficulty: 2,
    citations: [ref("argente-asma")],
  }),
  choice({
    id: "m171-r1-desencadenantes",
    speaker: "nico",
    prompt: "¿Qué puede desencadenar una crisis en Camila? Marcá todos.",
    assesses: [{ concept: "asma-desencadenantes", level: 2 }],
    multiple: true,
    options: [
      opt("virus", "Infecciones virales", true, "El más frecuente."),
      opt("gato", "El gato de la novia", true, "Alérgeno del epitelio."),
      opt("vapeo", "Vapear o el humo de tabaco", true, "Irritan la vía aérea."),
      opt("aine", "Ibuprofeno, en algunas personas", true, "Enfermedad respiratoria exacerbada por AINE."),
      opt("agua", "Tomar mucha agua fría en verano", false, "No es un desencadenante reconocido."),
    ],
    hints: hints("¿Cuál es el más frecuente?", "Los virus.", "¿Hay fármacos que la disparan?", "Algunos AINE y los betabloqueantes."),
    explanation: "Cada crisis tiene un desencadenante: buscarlo es prevenir la próxima.",
    difficulty: 1,
    citations: [ref("gina-asma")],
  }),
];

/* ---------------- Acto II: la primera hora ---------------- */
export const M171_ACTO2: Item[] = [
  decision({
    id: "m171-tratamiento",
    speaker: "sofia",
    prompt: "¿Qué hacés con Camila en los primeros minutos?",
    assesses: [{ concept: "asma-crisis-tratamiento", level: 4 }],
    options: [
      { id: "salbutamol", label: "Salbutamol repetido cada 20 minutos en la primera hora", relevance: "clave", why: "Broncodilatador de acción rápida." },
      { id: "corticoide", label: "Corticoide sistémico ya", relevance: "clave", why: "Tarda horas en actuar: cuanto antes, mejor." },
      { id: "oxigeno", label: "Oxígeno para llevar la saturación a 93 a 95 %", relevance: "clave", why: "Corrige la hipoxemia sin excederse." },
      { id: "ipratropio", label: "Ipratropio junto con el salbutamol", relevance: "util", why: "Suma broncodilatación en las crisis graves." },
      { id: "antibiotico", label: "Antibiótico de rutina", relevance: "innecesario", why: "La crisis es viral; no hay foco bacteriano." },
      { id: "sedante", label: "Una benzodiacepina para calmarla", relevance: "riesgoso", why: "Deprime la respiración en una paciente que se puede agotar." },
    ],
    hints: hints("¿Qué abre los bronquios en minutos?", "El salbutamol.", "¿Qué trata la inflamación?", "El corticoide."),
    explanation: "Broncodilatar, desinflamar y oxigenar, y nunca sedar.",
    difficulty: 3,
    citations: [ref("gina-asma")],
    verify: ["Dosis vigentes."],
  }),
  free({
    id: "m171-salbutamol",
    speaker: "vega",
    prompt: "¿Cómo actúa el salbutamol y qué efectos adversos tiene?",
    assesses: [{ concept: "asma-farmacologia", level: 3 }],
    model: "Es un agonista beta 2: activa la adenilato ciclasa, sube el AMPc y relaja el musculo liso bronquial en minutos. Efectos adversos: taquicardia y palpitaciones, temblor, hipokalemia porque mete potasio en las celulas, y en dosis altas hiperglucemia y acidosis lactica.",
    rubric: rubric([
      pt("beta2", "Agonista beta 2.", "beta 2", "beta2"),
      pt("ampc", "Sube el AMPc y relaja el músculo liso.", "ampc", "relaja"),
      pt("adversos", "Taquicardia, temblor, hipokalemia.", "taquicardia", "temblor", "hipokalemia"),
    ]),
    hints: hints("¿Qué receptor activa?", "El beta 2.", "¿Qué segundo mensajero sube?", "El AMPc."),
    explanation: "La hipokalemia del salbutamol es la misma que se aprovecha en la hiperkalemia.",
    difficulty: 2,
    citations: [ref("goodman-asma")],
  }),
];

export const M171_RONDA2: Item[] = [
  tf({
    id: "m171-r2-corticoide",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El corticoide sistémico se da en la primera hora porque tarda varias horas en hacer efecto.",
    answer: true,
    assesses: [{ concept: "asma-crisis-tratamiento", level: 2 }],
    model: "Verdadero. Actua modificando la transcripcion de genes inflamatorios, asi que su efecto empieza a las 4 a 6 horas; darlo temprano reduce las internaciones y las recaidas.",
    rubric: rubric([pt("genes", "Actúa sobre la transcripción.", "gen", "transcripcion"), pt("horas", "Tarda horas.", "horas")]),
    hints: hints("¿Cómo actúa el corticoide?", "Sobre los genes.", "¿Es inmediato?", "No: tarda horas."),
    explanation: "Por eso se da junto con el primer salbutamol, no después.",
    difficulty: 2,
    citations: [ref("gina-asma")],
  }),
  choice({
    id: "m171-r2-adversos",
    speaker: "sofia",
    prompt: "¿Qué efecto esperás después de varias dosis de salbutamol? Marcá todos.",
    assesses: [{ concept: "asma-farmacologia", level: 2 }],
    multiple: true,
    options: [
      opt("taquicardia", "Taquicardia", true, "Efecto beta."),
      opt("temblor", "Temblor fino", true, "Efecto sobre el músculo esquelético."),
      opt("hipokalemia", "Hipokalemia", true, "Mete potasio en la célula."),
      opt("bradicardia", "Bradicardia", false, "Es al revés: taquicardia."),
    ],
    hints: hints("¿Sube o baja la frecuencia?", "Sube, aumenta.", "¿Qué pasa con el potasio?", "Baja, disminuye."),
    explanation: "Una taquicardia por salbutamol no es motivo para suspenderlo en una crisis.",
    difficulty: 1,
    citations: [ref("goodman-asma")],
  }),
];

/* ---------------- Acto III: la reevaluación ---------------- */
export const M171_ACTO3: Item[] = [
  decision({
    id: "m171-escalar",
    speaker: "vega",
    prompt: "Pasó una hora. Camila habla con palabras sueltas, satura 90 % con oxígeno y está más cansada. Gases: pH 7,36, PCO2 42. ¿Qué hacés?",
    assesses: [{ concept: "asma-crisis-tratamiento", level: 5 }],
    options: [
      { id: "magnesio", label: "Sulfato de magnesio intravenoso", relevance: "clave", why: "Broncodilatador en las crisis graves que no responden." },
      { id: "uti", label: "Avisar a terapia intensiva", relevance: "clave", why: "PCO2 normal en una crisis grave: se está agotando." },
      { id: "seguir", label: "Seguir con salbutamol e ipratropio", relevance: "clave", why: "No se suspende lo que funciona a medias." },
      { id: "rx", label: "Radiografía de tórax", relevance: "util", why: "Busca neumotórax o neumonía si no mejora." },
      { id: "alta", label: "Darle el alta con corticoide oral", relevance: "riesgoso", why: "Empeora: no está en condiciones." },
    ],
    hints: hints("¿Cómo debería estar la PCO2 con la taquipnea?", "Baja, disminuye.", "¿Qué fármaco intravenoso se agrega?", "El magnesio."),
    explanation: "La PCO2 que sube es la alarma que precede al paro.",
    difficulty: 4,
    citations: [ref("gina-asma")],
    verify: ["Dosis vigentes."],
  }),
  free({
    id: "m171-pco2",
    speaker: "sofia",
    prompt: "¿Por qué una PCO2 de 42 en Camila es mala señal?",
    assesses: [{ concept: "asma-fisiologia", level: 4 }],
    model: "Porque con la taquipnea de la crisis deberia estar baja, por hiperventilacion. Si se normaliza o sube es que la ventilacion alveolar esta cayendo por la obstruccion y la fatiga de los musculos respiratorios: esta cerca de la falla respiratoria y puede necesitar ventilacion.",
    rubric: rubric([
      pt("baja", "Debería estar baja por la hiperventilación.", "baja", "hiperventila"),
      pt("fatiga", "Fatiga muscular.", "fatiga", "agota"),
      pt("falla", "Falla respiratoria inminente.", "falla respiratoria", "ventilacion"),
    ]),
    hints: hints("¿Qué hace la taquipnea con la PCO2?", "La baja.", "¿Qué pasa cuando los músculos se cansan?", "Ventila menos."),
    explanation: "Un número normal en el contexto equivocado es una alarma.",
    difficulty: 3,
    citations: [ref("guyton-asma")],
  }),
];

export const M171_RONDA3: Item[] = [
  choice({
    id: "m171-r3-riesgo-vital",
    speaker: "nico",
    prompt: "¿Qué indica una crisis con riesgo vital? Marcá todos.",
    assesses: [{ concept: "asma-crisis-gravedad", level: 3 }],
    multiple: true,
    options: [
      opt("silencioso", "Tórax silencioso", true, "No entra aire."),
      opt("cianosis", "Cianosis", true, "Hipoxemia grave."),
      opt("confusion", "Confusión o somnolencia", true, "Hipoxemia o hipercapnia."),
      opt("bradicardia", "Bradicardia", true, "Paro inminente."),
      opt("sibilancias", "Sibilancias fuertes que se escuchan sin estetoscopio", false, "Indican obstrucción, pero entra aire."),
    ],
    hints: hints("¿Qué pasa si no se escucha nada?", "No entra aire.", "¿Y si baja el pulso?", "Se acerca el paro."),
    explanation: "Los signos de riesgo vital son de terapia intensiva.",
    difficulty: 2,
    citations: [ref("gina-asma")],
  }),
  tf({
    id: "m171-r3-rx",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En toda crisis asmática hay que pedir una radiografía de tórax.",
    answer: false,
    assesses: [{ concept: "asma-crisis-tratamiento", level: 2 }],
    model: "Falso. No se pide de rutina: se reserva para cuando se sospecha una complicacion, como neumotorax o neumonia, o cuando no hay buena respuesta al tratamiento.",
    rubric: rubric([pt("rutina", "No de rutina.", "rutina"), pt("complicacion", "Si se sospecha una complicación.", "neumotorax", "neumonia", "complicacion")]),
    hints: hints("¿Cambia la conducta en una crisis típica?", "No, no la cambia.", "¿Cuándo sí?", "Si sospechás una complicación."),
    explanation: "Pedir de más también es un error.",
    difficulty: 1,
    citations: [ref("gina-asma")],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M171_ACTO4: Item[] = [
  chain({
    id: "m171-cadena-pco2",
    prompt: "¿Cómo se pasa de una PCO2 baja a una normal en una crisis que empeora? Armá la cadena.",
    assesses: [{ concept: "asma-fisiologia", level: 4 }],
    start: "Obstrucción bronquial grave",
    end: "PCO2 normal o alta: falla respiratoria inminente",
    links: [
      { id: "taquipnea", label: "Al principio la taquipnea baja la PCO2" },
      { id: "atrapamiento", label: "El aire queda atrapado y el pulmón se hiperinsufla" },
      { id: "fatiga", label: "El diafragma aplanado trabaja peor y se fatiga" },
      { id: "ventilacion", label: "Cae la ventilación alveolar" },
    ],
    traps: [{ id: "mejora", label: "La PCO2 se normaliza porque la crisis está mejorando", why: "Si los signos empeoran, la PCO2 normal indica agotamiento, no mejoría." }],
    hints: hints("¿Qué hace el diafragma con el pulmón hiperinsuflado?", "Se aplana.", "¿Qué pasa con la ventilación cuando se fatiga?", "Cae, disminuye."),
    explanation: "Atrapamiento, fatiga, hipoventilación: la secuencia que hay que anticipar.",
    difficulty: 3,
    citations: [ref("guyton-asma")],
  }),
  free({
    id: "m171-tipo2",
    speaker: "vega",
    prompt: "Explicá la inflamación tipo 2 del asma alérgica.",
    assesses: [{ concept: "asma-fisiopatologia", level: 4 }],
    model: "La celula dendritica presenta el alergeno a linfocitos Th2, que liberan IL-4, IL-5 e IL-13. La IL-4 y la IL-13 llevan a producir IgE, que se une a los mastocitos; la IL-5 recluta eosinofilos; la IL-13 aumenta el moco y la hiperreactividad. Al reexponerse, el mastocito libera histamina y leucotrienos.",
    rubric: rubric([
      pt("th2", "Linfocitos Th2.", "th2"),
      pt("interleucinas", "IL-4, IL-5 e IL-13.", "il-4", "il-5", "il-13"),
      pt("ige", "IgE y mastocitos.", "ige", "mastocit"),
      pt("eosinofilos", "Eosinófilos.", "eosinofil"),
    ]),
    hints: hints("¿Qué linfocito domina?", "El Th2.", "¿Qué célula recluta la IL-5?", "El eosinófilo."),
    explanation: "Cada interleucina es hoy un blanco de los biológicos.",
    difficulty: 4,
    citations: [ref("robbins-asma")],
  }),
];

export const M171_RONDA4: Item[] = [
  order({
    id: "m171-r4-alergia",
    speaker: "sofia",
    prompt: "Ordená la respuesta alérgica en la vía aérea.",
    assesses: [{ concept: "asma-fisiopatologia", level: 3 }],
    steps: [
      { id: "sensibilizacion", label: "Primer contacto: se producen IgE contra el alérgeno" },
      { id: "mastocito", label: "La IgE se fija a los mastocitos" },
      { id: "reexposicion", label: "Reexposición: el alérgeno une dos IgE y el mastocito se degranula" },
      { id: "inmediata", label: "Fase inmediata: histamina y leucotrienos contraen el bronquio" },
      { id: "tardia", label: "Fase tardía: llegan eosinófilos y se mantiene la inflamación" },
    ],
    hints: hints("¿Qué pasa en el primer contacto?", "Sensibilización.", "¿Qué célula llega en la fase tardía?", "El eosinófilo."),
    explanation: "Hipersensibilidad tipo I, de la inmunología de segundo.",
    difficulty: 2,
    citations: [ref("robbins-asma")],
  }),
  connect({
    id: "m171-r4-histologia",
    speaker: "sofia",
    prompt: "Uní cada hallazgo con su significado.",
    assesses: [{ concept: "asma-histologia", level: 2 }],
    left: [
      { id: "membrana", label: "Membrana basal engrosada" },
      { id: "caliciformes", label: "Hiperplasia de células caliciformes" },
      { id: "musculo", label: "Músculo liso hipertrófico" },
      { id: "charcot", label: "Cristales de Charcot-Leyden" },
    ],
    right: [
      { id: "remodelado", label: "Remodelado por inflamación crónica" },
      { id: "moco", label: "Más moco que tapa la vía aérea" },
      { id: "hiperreactividad", label: "Broncoconstricción más intensa" },
      { id: "eosinofilos", label: "Restos de eosinófilos" },
    ],
    pairs: [
      ["membrana", "remodelado"],
      ["caliciformes", "moco"],
      ["musculo", "hiperreactividad"],
      ["charcot", "eosinofilos"],
    ],
    hints: hints("¿Qué célula produce moco?", "La caliciforme.", "¿De qué célula vienen los cristales?", "Del eosinófilo."),
    explanation: "El remodelado explica por qué un asma mal tratada puede dejar obstrucción fija.",
    difficulty: 2,
    citations: [ref("robbins-asma")],
  }),
];

/* ---------------- Acto V: el diagnóstico ---------------- */
export const M171_ACTO5: Item[] = [
  free({
    id: "m171-espirometria",
    speaker: "sofia",
    prompt: "Un mes después: VEF1/CVF 0,65, VEF1 68 % del predicho; después del broncodilatador el VEF1 sube 18 % y 400 ml. ¿Cómo lo interpretás?",
    assesses: [{ concept: "asma-diagnostico", level: 4 }],
    model: "Es un patron obstructivo, porque la relacion VEF1/CVF esta baja, con respuesta broncodilatadora significativa, ya que el VEF1 sube mas de 12 % y 200 ml. Obstruccion reversible: confirma el asma en una paciente con sintomas variables.",
    rubric: rubric([
      pt("obstructivo", "Patrón obstructivo.", "obstructiv"),
      pt("respuesta", "Respuesta broncodilatadora: más de 12 % y 200 ml.", "12", "200", "reversible"),
      pt("asma", "Confirma el asma.", "asma"),
    ]),
    hints: hints("¿Qué indica una relación VEF1/CVF baja?", "Obstrucción.", "¿Cuánto tiene que subir para ser respuesta?", "12 % y 200 ml."),
    explanation: "Obstrucción reversible más síntomas variables: asma.",
    difficulty: 3,
    citations: [ref("gina-asma")],
    verify: ["Criterios vigentes."],
  }),
  free({
    id: "m171-control",
    speaker: "vega",
    prompt: "Antes de la crisis, Camila usaba el salbutamol 4 veces por semana y se despertaba de noche una vez por semana. ¿Cómo estaba su asma?",
    assesses: [{ concept: "asma-control", level: 3 }],
    model: "No controlada. En las ultimas 4 semanas tenia sintomas diurnos y uso de rescate mas de 2 veces por semana y despertares nocturnos. Ademas, usar solo salbutamol es un factor de riesgo de crisis grave.",
    rubric: rubric([
      pt("nocontrolada", "No controlada.", "no controlada"),
      pt("criterios", "Rescate más de 2 veces y despertares.", "2 veces", "despert", "rescate"),
      pt("riesgo", "Solo salbutamol es un factor de riesgo.", "riesgo"),
    ]),
    hints: hints("¿Cuántas veces por semana se tolera el rescate?", "Hasta 2.", "¿Despertarse de noche cuenta?", "Sí, cuenta."),
    explanation: "Muchos asmáticos creen estar bien porque se acostumbraron a sus síntomas.",
    difficulty: 2,
    citations: [ref("gina-asma")],
  }),
];

export const M171_RONDA5: Item[] = [
  tf({
    id: "m171-r5-espiro-normal",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una espirometría normal en un día sin síntomas descarta el asma.",
    answer: false,
    assesses: [{ concept: "asma-diagnostico", level: 3 }],
    model: "Falso. La obstruccion del asma es variable: entre crisis la espirometria puede ser normal. Se repite con sintomas, se mide la variabilidad del pico flujo o se hace una prueba de provocacion.",
    rubric: rubric([pt("variable", "La obstrucción es variable.", "variable"), pt("alternativas", "Pico flujo o provocación.", "pico flujo", "provocacion", "repite")]),
    hints: hints("¿La obstrucción está siempre?", "No: es variable.", "¿Qué otra prueba sirve?", "La variabilidad del pico flujo."),
    explanation: "Un estudio normal en el momento equivocado no descarta.",
    difficulty: 2,
    citations: [ref("gina-asma")],
  }),
  choice({
    id: "m171-r5-epoc",
    speaker: "nico",
    prompt: "¿Qué datos apoyan asma más que EPOC? Marcá todos.",
    assesses: [{ concept: "asma-diagnostico", level: 3 }],
    multiple: true,
    options: [
      opt("joven", "Síntomas desde la infancia o juventud", true, "El asma suele empezar temprano."),
      opt("atopia", "Rinitis alérgica o dermatitis atópica", true, "Atopía."),
      opt("reversible", "Obstrucción que revierte con el broncodilatador", true, "Variable y reversible."),
      opt("variabilidad", "Síntomas que van y vienen", true, "Variabilidad."),
      opt("fumador", "Fumador de 40 paquetes por año con obstrucción fija", false, "Eso orienta a EPOC."),
    ],
    hints: hints("¿Cuándo empieza el asma?", "Temprano.", "¿La obstrucción de la EPOC revierte?", "No del todo."),
    explanation: "Pueden coexistir, pero el perfil ayuda a orientar.",
    difficulty: 2,
    citations: [ref("harrison-asma")],
  }),
];

/* ---------------- Acto VI: el tratamiento de fondo ---------------- */
export const M171_ACTO6: Item[] = [
  free({
    id: "m171-fondo",
    speaker: "sofia",
    prompt: "¿Qué tratamiento de fondo le indicás a Camila?",
    assesses: [{ concept: "asma-escalonado", level: 4 }],
    model: "Corticoide inhalado, que trata la inflamacion; la opcion preferida es budesonida-formoterol como mantenimiento y rescate con la misma inhaladora, porque tuvo una crisis grave y no estaba controlada. Nunca salbutamol solo. Reviso la tecnica, la adherencia y los desencadenantes, le doy un plan de accion escrito y la controlo en 1 a 3 meses.",
    rubric: rubric([
      pt("corticoide", "Corticoide inhalado.", "corticoide inhalado", "budesonida"),
      pt("formoterol", "Budesonida-formoterol como mantenimiento y rescate.", "formoterol"),
      pt("nosolo", "Nunca salbutamol solo.", "nunca salbutamol", "no salbutamol solo", "salbutamol solo"),
      pt("plan", "Técnica y plan de acción.", "tecnica", "plan de accion"),
    ]),
    hints: hints("¿Qué trata la inflamación?", "El corticoide inhalado.", "¿Qué inhalador sirve de fondo y de rescate?", "Budesonida con formoterol."),
    explanation: "El cambio más importante de las guías: nadie con asma solo con salbutamol.",
    difficulty: 3,
    citations: [ref("gina-asma")],
    verify: ["Escalones vigentes."],
  }),
];

export const M171_RONDA6: Item[] = [
  connect({
    id: "m171-r6-farmacos",
    speaker: "sofia",
    prompt: "Uní cada fármaco con su mecanismo.",
    assesses: [{ concept: "asma-farmacologia", level: 2 }],
    left: [
      { id: "salbutamol", label: "Salbutamol" },
      { id: "budesonida", label: "Budesonida" },
      { id: "tiotropio", label: "Tiotropio" },
      { id: "omalizumab", label: "Omalizumab" },
    ],
    right: [
      { id: "beta", label: "Agonista beta 2: relaja el músculo liso" },
      { id: "corticoide", label: "Corticoide: reduce la inflamación" },
      { id: "antimuscarinico", label: "Antimuscarínico de acción larga" },
      { id: "antiige", label: "Anticuerpo anti-IgE" },
    ],
    pairs: [
      ["salbutamol", "beta"],
      ["budesonida", "corticoide"],
      ["tiotropio", "antimuscarinico"],
      ["omalizumab", "antiige"],
    ],
    hints: hints("¿Cuál es un anticuerpo?", "El que termina en -mab.", "¿Cuál bloquea la acetilcolina?", "El tiotropio."),
    explanation: "Los biológicos se reservan para el asma grave.",
    difficulty: 1,
    citations: [ref("goodman-asma")],
  }),
  tf({
    id: "m171-r6-enjuague",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Enjuagarse la boca después del corticoide inhalado ayuda a prevenir la candidiasis oral.",
    answer: true,
    assesses: [{ concept: "asma-farmacologia", level: 1 }],
    model: "Verdadero. Parte del corticoide queda en la boca y la faringe y favorece la candidiasis y la disfonia; enjuagarse y usar aerocamara reduce ese deposito.",
    rubric: rubric([pt("deposito", "Queda corticoide en la boca.", "boca", "faringe", "deposito"), pt("aerocamara", "Enjuague o aerocámara.", "enjuag", "aerocamara")]),
    hints: hints("¿Dónde queda parte del polvo?", "En la boca.", "¿Qué hongo aparece?", "La cándida."),
    explanation: "Un consejo de 10 segundos que evita abandonos.",
    difficulty: 1,
    citations: [ref("goodman-asma")],
  }),
];

/* ---------------- Acto VII: el alta ---------------- */
export const M171_ACTO7: Item[] = [
  free({
    id: "m171-plan",
    speaker: "vega",
    prompt: "¿Qué incluye el plan de acción que se lleva Camila?",
    assesses: [{ concept: "asma-desencadenantes", level: 3 }],
    model: "Que tratamiento usar todos los dias, como reconocer que empeora, por ejemplo mas sintomas, mas rescate o pico flujo bajo, como aumentar el tratamiento, cuando empezar el corticoide oral y cuando ir a la guardia. Ademas, la tecnica con aerocamara, evitar desencadenantes como el vapeo y vacunarse contra la gripe y el neumococo.",
    rubric: rubric([
      pt("diario", "Tratamiento diario.", "todos los dias", "diario"),
      pt("empeora", "Reconocer el empeoramiento.", "empeora", "pico flujo"),
      pt("guardia", "Cuándo consultar.", "guardia", "consultar"),
    ], [pt("vacunas", "Vacunas.", "vacuna")]),
    hints: hints("¿Qué hace si empeora?", "Aumenta el tratamiento según el plan.", "¿Cuándo va a la guardia?", "Si no mejora o tiene signos graves."),
    explanation: "El plan escrito reduce las crisis y las internaciones.",
    difficulty: 2,
    citations: [ref("gina-asma")],
  }),
];

export const M171_RONDA7: Item[] = [
  order({
    id: "m171-r7-tecnica",
    speaker: "nico",
    prompt: "Ordená la técnica del aerosol con aerocámara.",
    assesses: [{ concept: "asma-farmacologia", level: 2 }],
    steps: [
      { id: "agitar", label: "Agitar el aerosol y colocarlo en la aerocámara" },
      { id: "exhalar", label: "Exhalar y sellar los labios en la boquilla" },
      { id: "disparar", label: "Disparar una sola dosis" },
      { id: "inspirar", label: "Inspirar lento y profundo o hacer varias respiraciones" },
      { id: "esperar", label: "Esperar unos 30 segundos antes de la siguiente dosis" },
    ],
    hints: hints("¿Qué se hace antes de disparar?", "Agitar y exhalar.", "¿Cuántas dosis por vez?", "Una sola."),
    explanation: "La mala técnica es la primera causa de asma que «no responde».",
    difficulty: 1,
    citations: [ref("gina-asma")],
  }),
  tf({
    id: "m171-r7-propranolol",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si Camila tuviera migraña, el propranolol sería una buena opción preventiva.",
    answer: false,
    assesses: [{ concept: "asma-desencadenantes", level: 3 }],
    model: "Falso. El propranolol es un betabloqueante no selectivo: bloquea los receptores beta 2 bronquiales y puede desencadenar un broncoespasmo grave en una persona con asma. Se eligen otras opciones preventivas.",
    rubric: rubric([pt("noselectivo", "Betabloqueante no selectivo.", "no selectivo"), pt("broncoespasmo", "Puede dar broncoespasmo.", "broncoespasmo")]),
    hints: hints("¿Qué receptor bloquea en el bronquio?", "El beta 2.", "¿Qué le pasa al asmático?", "Broncoespasmo."),
    explanation: "Antes de recetar, preguntar por el asma.",
    difficulty: 2,
    citations: [ref("goodman-asma")],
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

export const M171_MESA: Item[] = [
  mesa("m171-o-fisiopato", "Explicame la fisiopatología del asma.", "asma-fisiopatologia",
    "Es una inflamacion cronica de la via aerea, en la forma alergica de tipo 2: linfocitos Th2 con IL-4, IL-5 e IL-13, IgE, mastocitos y eosinofilos. Produce broncoconstriccion, edema, moco e hiperreactividad, con obstruccion variable. Con el tiempo hay remodelado: membrana basal engrosada, hiperplasia de caliciformes y musculo liso hipertrofico.",
    [pt("th2", "Inflamación tipo 2.", "th2"), pt("mastocitos", "IgE y mastocitos.", "ige", "mastocit"), pt("hiperreactividad", "Hiperreactividad.", "hiperreactividad"), pt("remodelado", "Remodelado.", "remodelado")], "robbins-asma"),
  mesa("m171-o-diagnostico", "¿Cómo diagnosticás el asma?", "asma-diagnostico",
    "Por sintomas respiratorios variables, como sibilancias, disnea, opresion y tos, de predominio nocturno o con desencadenantes, mas obstruccion variable demostrada: espirometria con relacion VEF1/CVF baja y respuesta broncodilatadora de 12 % y 200 ml, o variabilidad del pico flujo, o prueba de provocacion. Una espirometria normal entre crisis no la descarta.",
    [pt("sintomas", "Síntomas variables.", "variable"), pt("espirometria", "Espirometría.", "espirometria"), pt("respuesta", "Respuesta broncodilatadora.", "12", "broncodilatador"), pt("pico", "Pico flujo o provocación.", "pico flujo", "provocacion")], "gina-asma"),
  mesa("m171-o-crisis", "¿Cómo evaluás y tratás una crisis asmática?", "asma-crisis-tratamiento",
    "Evaluo la gravedad por el habla, la frecuencia respiratoria y cardiaca, la saturacion, el pico flujo y los signos de riesgo vital como torax silencioso, confusion o PCO2 normal o alta. Trato con salbutamol repetido, ipratropio si es grave, corticoide sistemico temprano, oxigeno para una saturacion de 93 a 95 % y sulfato de magnesio si no responde. Reevaluo a la hora y derivo a terapia intensiva si empeora.",
    [pt("gravedad", "Evaluar la gravedad.", "gravedad", "pico flujo"), pt("salbutamol", "Salbutamol.", "salbutamol"), pt("corticoide", "Corticoide sistémico.", "corticoide"), pt("magnesio", "Magnesio.", "magnesio")], "gina-asma"),
  mesa("m171-o-fondo", "¿Cómo es el tratamiento de fondo del asma?", "asma-escalonado",
    "Escalonado segun el control. Todo adulto y adolescente recibe corticoide inhalado; nunca salbutamol solo, porque aumenta el riesgo de crisis graves. La opcion preferida es budesonida-formoterol a demanda en el asma leve y como mantenimiento y rescate en los escalones altos; luego antimuscarinicos y biologicos en el asma grave. Siempre reviso tecnica, adherencia, desencadenantes y doy un plan de accion.",
    [pt("escalonado", "Escalonado según el control.", "escalon", "control"), pt("corticoide", "Corticoide inhalado para todos.", "corticoide inhalado"), pt("formoterol", "Budesonida-formoterol.", "formoterol"), pt("plan", "Técnica y plan de acción.", "tecnica", "plan")], "gina-asma"),
  mesa("m171-o-farmacos", "Hablame de los fármacos del asma.", "asma-farmacologia",
    "Agonistas beta 2: salbutamol de accion corta y formoterol o salmeterol de accion larga, suben el AMPc y relajan el musculo liso, con taquicardia, temblor e hipokalemia. Corticoides inhalados, antiinflamatorios con efectos locales como candidiasis. Antimuscarinicos como ipratropio y tiotropio. Biologicos anti-IgE y anti-IL-5 para el asma grave. Los betabloqueantes no selectivos estan contraindicados.",
    [pt("beta2", "Agonistas beta 2.", "beta 2"), pt("corticoides", "Corticoides inhalados.", "corticoide"), pt("antimuscarinicos", "Antimuscarínicos.", "antimuscarinic", "tiotropio"), pt("biologicos", "Biológicos.", "biologic", "ige")], "goodman-asma"),
  mesa("m171-o-integracion", "Integrá: ¿qué une a Camila con Fernando, Raúl y Florencia?", "asma-desencadenantes",
    "Con Fernando, las infecciones respiratorias: en el asmatico desencadenan crisis, y por eso se vacuna contra la gripe y el neumococo. Con Raul, los farmacos: un betabloqueante no selectivo para su presion podria dar un broncoespasmo grave en Camila. Con Florencia, el embarazo: el asma se sigue tratando con corticoides inhalados, porque una crisis es mas peligrosa para el bebe que el tratamiento.",
    [pt("infeccion", "Infecciones y vacunas.", "vacuna", "infeccion"), pt("betabloqueante", "Betabloqueantes no selectivos.", "betabloqueante"), pt("embarazo", "Asma en el embarazo.", "embarazo"), pt("tratamiento", "Seguir el tratamiento.", "corticoide")], "gina-asma"),
];
