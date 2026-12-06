import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 6.1 (Joaquín, 4 años): de la diarrea acuosa al síndrome urémico hemolítico. */

/* ---------------- Acto I: la guardia ---------------- */
export const M61_ACTO1: Item[] = [
  free({
    id: "m61-def",
    speaker: "vega",
    prompt: "¿Qué es una diarrea aguda y cómo la clasificás según el aspecto de las deposiciones?",
    assesses: [{ concept: "dia-definicion", level: 2 }],
    model: "Es el aumento de la frecuencia de las deposiciones, tres o mas por dia, con menor consistencia, de menos de 14 dias de evolucion. Se clasifica en acuosa, sin sangre y casi siempre viral, y disenterica, con sangre, que orienta a bacterias invasoras o productoras de toxina.",
    rubric: rubric([pt("frecuencia", "Tres o más deposiciones blandas por día.", "tres o mas", "frecuencia"), pt("aguda", "Menos de 14 días.", "14 dias"), pt("tipos", "Acuosa o con sangre.", "acuosa", "sangre")]),
    hints: hints("¿Cuántas deposiciones?", "Tres o más por día.", "¿Cuánto dura una aguda?", "¿Qué cambia si hay sangre?"),
    explanation: "Acuosa o disentérica: la sangre cambia la conducta y la vigilancia.",
    difficulty: 1,
    citations: [ref("sap-diarrea")],
  }),
  decision({
    id: "m61-evaluar",
    speaker: "nico",
    prompt: "Joaquín está irritable, con ojos hundidos, toma agua con desesperación y el pliegue se recupera lento. ¿Cómo lo clasificás y qué plan indicás?",
    assesses: [
      { concept: "dia-deshidratacion", level: 4 },
      { concept: "dia-planes", level: 4 },
    ],
    options: [
      { id: "plan-b", label: "Algún grado de deshidratación: plan B con sales de rehidratación oral supervisadas", relevance: "clave", why: "Irritable, ojos hundidos, sed y pliegue lento." },
      { id: "reevaluar", label: "Reevaluar a las horas y pasar a plan A cuando se hidrate", relevance: "util", why: "La rehidratación se controla clínicamente." },
      { id: "plan-c", label: "Plan C: hidratación intravenosa rápida", relevance: "innecesario", why: "No tiene signos de deshidratación grave ni shock." },
      { id: "casa-sin-sro", label: "A casa con jugo y gaseosa", relevance: "riesgoso", why: "Tiene deshidratación y esas bebidas empeoran la diarrea." },
    ],
    hints: hints("¿Está letárgico o irritable?", "Irritable.", "¿Toma con ganas?", "Algún grado: plan B."),
    explanation: "La clasificación define el plan: sin deshidratación (A), algún grado (B), grave (C).",
    difficulty: 3,
    citations: [ref("oms-diarrea"), ref("sap-diarrea")],
  }),
  chain({
    id: "m61-cadena-sed",
    prompt: "¿Por qué Joaquín tiene tanta sed y los ojos hundidos? Armá la cadena.",
    assesses: [{ concept: "dia-deshidratacion", level: 3 }],
    start: "Diarrea y vómitos de dos días",
    end: "Sed intensa, ojos hundidos y pliegue lento",
    links: [
      { id: "perdida", label: "Pierde agua y sodio por heces y vómitos" },
      { id: "volumen", label: "Cae el volumen extracelular" },
      { id: "respuesta", label: "Se activan la sed y la ADH, y los tejidos pierden turgencia" },
    ],
    traps: [{ id: "fiebre", label: "Es por la fiebre alta", why: "No tiene fiebre alta: la pérdida es intestinal." }],
    hints: hints("¿Qué se pierde por la diarrea?", "Agua y sodio.", "¿Qué compartimento baja?", "El extracelular."),
    explanation: "Los signos de deshidratación reflejan la caída del volumen extracelular.",
    difficulty: 2,
    citations: [ref("guyton-dia"), ref("nelson")],
  }),
];

export const M61_RONDA1: Item[] = [
  choice({
    id: "m61-r1-viral",
    speaker: "nico",
    prompt: "¿Cuál es la causa más frecuente de diarrea aguda en los niños?",
    assesses: [{ concept: "dia-definicion", level: 2 }],
    options: [opt("virus", "Virus (rotavirus, norovirus)", true, "La mayoría es viral."), opt("bacterias", "Bacterias", false, "Son menos frecuentes; se sospechan con sangre."), opt("parasitos", "Parásitos", false, "Dan cuadros más prolongados.")],
    hints: hints("¿Lleva antibiótico la mayoría?", "No, no lo lleva.", "¿Por qué?", "Porque es viral."),
    explanation: "Por eso el tratamiento es la hidratación, no los antibióticos.",
    difficulty: 1,
    citations: [ref("sap-diarrea")],
  }),
  tf({
    id: "m61-r1-rotavirus",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La vacuna contra el rotavirus del calendario se aplica en los primeros meses de vida y reduce las internaciones por diarrea grave.",
    answer: true,
    assesses: [{ concept: "dia-rotavirus", level: 2 }],
    model: "Verdadero. Es una vacuna oral que se da en los primeros meses de vida, con edades limite, y redujo mucho las internaciones por diarrea grave con deshidratacion en lactantes.",
    rubric: rubric([pt("oral", "Vacuna oral temprana.", "oral", "primeros meses"), pt("internaciones", "Menos internaciones.", "internaciones")]),
    hints: hints("¿Cómo se aplica?", "Por boca.", "¿Cuándo?", "En los primeros meses."),
    explanation: "Tiene edades límite: no se aplica fuera de ellas.",
    difficulty: 1,
    citations: [ref("msal-rotavirus")],
  }),
  connect({
    id: "m61-r1-signos",
    speaker: "nico",
    prompt: "Uní cada estado con lo que corresponde.",
    assesses: [{ concept: "dia-deshidratacion", level: 3 }],
    left: [
      { id: "sin", label: "Sin deshidratación" },
      { id: "algun", label: "Algún grado de deshidratación" },
      { id: "grave", label: "Deshidratación grave" },
    ],
    right: [
      { id: "a", label: "Plan A en el hogar" },
      { id: "b", label: "Plan B con sales en el centro de salud" },
      { id: "c", label: "Plan C intravenoso" },
    ],
    pairs: [
      ["sin", "a"],
      ["algun", "b"],
      ["grave", "c"],
    ],
    hints: hints("Sin signos: en casa.", "Algún grado: por boca, supervisado.", "Grave: por vena.", "A, B y C."),
    explanation: "Cada plan responde a un grado de deshidratación.",
    difficulty: 1,
    citations: [ref("oms-diarrea")],
  }),
];

/* ---------------- Acto II: la rehidratación ---------------- */
export const M61_ACTO2: Item[] = [
  chain({
    id: "m61-cadena-sro",
    prompt: "¿Por qué las sales de rehidratación funcionan aunque el intestino esté enfermo? Armá la cadena.",
    assesses: [{ concept: "dia-sro", level: 3 }],
    start: "Solución con sodio y glucosa en la luz intestinal",
    end: "Se recupera el volumen",
    links: [
      { id: "sglt1", label: "El cotransportador sodio-glucosa (SGLT1) del enterocito sigue funcionando en la diarrea" },
      { id: "sodio", label: "La glucosa entra y arrastra sodio" },
      { id: "agua", label: "El agua sigue al sodio por ósmosis" },
    ],
    traps: [{ id: "azucar", label: "Cuanta más azúcar, mejor absorción", why: "El exceso de glucosa no absorbida arrastra agua a la luz y empeora la diarrea.", misconception: "dia-gaseosa" }],
    hints: hints("¿Qué transportador une sodio y glucosa?", "SGLT1.", "¿Qué arrastra el sodio?", "Arrastra agua."),
    explanation: "Un descubrimiento fisiológico que salvó millones de vidas: el cotransporte sodio-glucosa.",
    difficulty: 3,
    citations: [ref("guyton-dia"), ref("oms-diarrea")],
  }),
  free({
    id: "m61-pautas",
    speaker: "sofia",
    prompt: "Joaquín ya está hidratado. ¿Qué le explicás a la mamá para el hogar?",
    assesses: [
      { concept: "dia-planes", level: 3 },
      { concept: "dia-alimentacion", level: 3 },
    ],
    model: "Que siga con las sales despues de cada deposicion liquida, que lo alimente con su comida habitual sin ayuno, y que vuelva si aparecen signos de alarma: sangre en la materia fecal, vomitos que no lo dejan tomar, decaimiento, que orine poco o este palido.",
    rubric: rubric([pt("sales", "Sales después de cada deposición.", "sales"), pt("comida", "Alimentación habitual, sin ayuno.", "habitual", "sin ayuno"), pt("alarma", "Signos de alarma.", "alarma")], [pt("sangre", "Sangre en la materia fecal.", "sangre")], [pen("ayuno", "Indica ayuno.", { keywords: ["que no coma", "dejarlo sin comer"], misconception: "dia-ayuno" })]),
    hints: hints("¿Qué toma en casa?", "Sales.", "¿Y la comida?", "¿Cuándo vuelve?"),
    explanation: "El plan A es educación: líquidos, comida y signos de alarma.",
    difficulty: 2,
    citations: [ref("sap-diarrea")],
  }),
];

export const M61_RONDA2: Item[] = [
  tf({
    id: "m61-r2-gaseosa",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una gaseosa sin gas sirve para hidratar a un niño con diarrea.",
    answer: false,
    assesses: [{ concept: "dia-sro", level: 3 }],
    model: "Falso. Tiene mucha azucar y casi nada de sodio: la glucosa que no se absorbe arrastra agua a la luz intestinal y la diarrea empeora. Se usan sales de rehidratacion oral.",
    rubric: rubric([pt("azucar", "Mucha azúcar y poco sodio.", "azucar", "sodio"), pt("sales", "Se usan sales de rehidratación.", "sales")]),
    hints: hints("¿Cuánto sodio tiene?", "Casi nada.", "¿Y azúcar?", "Muchísima."),
    explanation: "La composición importa: sodio y glucosa en proporción.",
    difficulty: 2,
    citations: [ref("oms-diarrea")],
  }),
  choice({
    id: "m61-r2-loperamida",
    speaker: "sofia",
    prompt: "La abuela quiere darle loperamida. ¿Qué le decís?",
    assesses: [{ concept: "dia-antidiarreicos", level: 3 }],
    options: [opt("no", "Que no: en los niños no se usan antidiarreicos", true, "No acortan la enfermedad y tienen efectos adversos graves."), opt("si", "Que sí, media dosis", false, "No se usan en niños."), opt("si-sangre", "Solo si hay sangre", false, "Con sangre son todavía más peligrosos.")],
    hints: hints("¿Sirven en niños?", "No, no sirven.", "¿Tienen riesgos?", "Íleo y depresión del sistema nervioso."),
    explanation: "La diarrea se trata hidratando, no frenando el intestino.",
    difficulty: 2,
    citations: [ref("sap-diarrea")],
  }),
  tf({
    id: "m61-r2-zinc",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La OMS recomienda zinc en niños con diarrea en contextos de riesgo de déficit.",
    answer: true,
    assesses: [{ concept: "dia-zinc", level: 2 }],
    model: "Verdadero. El zinc acorta la duracion de la diarrea y reduce los episodios siguientes en contextos con riesgo de deficit.",
    rubric: rubric([pt("acorta", "Acorta la duración.", "acorta"), pt("episodios", "Reduce episodios siguientes.", "episodios")]),
    hints: hints("¿Qué mineral?", "El zinc.", "¿Qué efecto?", "Acorta y previene."),
    explanation: "Su uso depende del contexto local.",
    difficulty: 2,
    citations: [ref("oms-diarrea")],
    verify: ["Recomendación local."],
  }),
];

/* ---------------- Acto III: la sangre ---------------- */
export const M61_ACTO3: Item[] = [
  decision({
    id: "m61-sangre",
    speaker: "vega",
    prompt: "Al cuarto día Joaquín vuelve: la diarrea tiene sangre y le duele la panza. Está hidratado y sin fiebre. ¿Qué hacés?",
    assesses: [
      { concept: "dia-antidiarreicos", level: 4 },
      { concept: "dia-stec", level: 4 },
    ],
    options: [
      { id: "no-atb", label: "No dar antibióticos ni antidiarreicos", relevance: "clave", why: "Si es E. coli productora de toxina Shiga, pueden aumentar el riesgo de SUH." },
      { id: "control", label: "Control diario con pautas de alarma de SUH (palidez, orina poco, edemas, petequias)", relevance: "clave", why: "El SUH aparece días después de la diarrea." },
      { id: "coprocultivo", label: "Buscar E. coli productora de toxina Shiga en materia fecal", relevance: "util", why: "Confirma y permite la vigilancia." },
      { id: "cipro", label: "Ciprofloxacina por la sangre", relevance: "riesgoso", why: "Puede aumentar la liberación de toxina." },
    ],
    hints: hints("¿Qué bacteria pensás con sangre y sin fiebre?", "E. coli productora de toxina Shiga.", "¿Qué hacen los antibióticos con la toxina?", "Pueden liberarla."),
    explanation: "Diarrea con sangre en un niño: no antibiótico de rutina, vigilancia del SUH.",
    difficulty: 4,
    citations: [ref("sap-suh"), ref("sap-diarrea")],
  }),
  chain({
    id: "m61-cadena-stec",
    prompt: "Joaquín comió una hamburguesa en un cumpleaños hace seis días. Armá la cadena hasta la diarrea con sangre.",
    assesses: [{ concept: "dia-stec", level: 3 }],
    start: "Carne picada poco cocida contaminada",
    end: "Diarrea sanguinolenta",
    links: [
      { id: "picada", label: "Al picar la carne, la bacteria de la superficie queda en el interior" },
      { id: "adhiere", label: "La E. coli se adhiere al colon y libera toxina Shiga" },
      { id: "colitis", label: "La toxina daña el epitelio y los vasos del colon: colitis hemorrágica" },
    ],
    traps: [{ id: "invade", label: "La bacteria invade la sangre y llega al riñón", why: "Lo que pasa a la sangre es la toxina, no la bacteria." }],
    hints: hints("¿Por qué la carne picada?", "La bacteria queda adentro.", "¿Qué produce la bacteria?", "Toxina Shiga."),
    explanation: "Por eso la prevención es cocinar bien la carne picada.",
    difficulty: 3,
    citations: [ref("mandell-dia")],
  }),
];

export const M61_RONDA3: Item[] = [
  choice({
    id: "m61-r3-transmision",
    speaker: "nico",
    prompt: "¿Por qué vías se transmite la E. coli productora de toxina Shiga? Marcá todas.",
    assesses: [{ concept: "dia-stec", level: 2 }],
    multiple: true,
    options: [opt("carne", "Carne picada mal cocida", true, "La vía clásica."), opt("leche", "Leche o jugos sin pasteurizar", true, "Contaminación de origen animal."), opt("persona", "De persona a persona", true, "Por eso importa el lavado de manos."), opt("aire", "Por el aire", false, "No se transmite por vía respiratoria.")],
    hints: hints("Alimentos de origen animal.", "Sin pasteurizar.", "Manos.", "¿Y por el aire?"),
    explanation: "Las vías explican las medidas de prevención.",
    difficulty: 1,
    citations: [ref("msal-suh")],
  }),
  tf({
    id: "m61-r3-fiebre",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La diarrea por E. coli productora de toxina Shiga suele dar fiebre alta.",
    answer: false,
    assesses: [{ concept: "dia-stec", level: 2 }],
    model: "Falso. Suele dar poca o ninguna fiebre, con dolor colico y diarrea que a los pocos dias se vuelve sanguinolenta; la fiebre alta orienta mas a Shigella.",
    rubric: rubric([pt("poca", "Poca o ninguna fiebre.", "poca", "ninguna"), pt("shigella", "Fiebre alta: Shigella.", "shigella")]),
    hints: hints("¿Cómo estaba Joaquín?", "Sin fiebre.", "¿Qué otra bacteria da sangre y fiebre?", "Shigella."),
    explanation: "Sangre sin fiebre en un niño: pensar en E. coli productora de toxina Shiga.",
    difficulty: 2,
    citations: [ref("mandell-dia")],
  }),
];

/* ---------------- Acto IV: día 7, la palidez ---------------- */
export const M61_ACTO4: Item[] = [
  free({
    id: "m61-lab",
    speaker: "vega",
    prompt: "Hb 7,2 g/dl con esquistocitos, plaquetas 45.000, creatinina 2,4 mg/dl, Coombs directo negativo. ¿Qué tiene Joaquín?",
    assesses: [
      { concept: "dia-suh", level: 4 },
      { concept: "dia-laboratorio-suh", level: 4 },
    ],
    model: "Tiene un sindrome uremico hemolitico: anemia hemolitica microangiopatica con esquistocitos y Coombs negativo, plaquetopenia e insuficiencia renal aguda, despues de una diarrea con sangre.",
    rubric: rubric([pt("suh", "Síndrome urémico hemolítico.", "sindrome uremico hemolitico", "\\bsuh\\b"), pt("triada", "Anemia hemolítica, plaquetopenia e insuficiencia renal.", "plaquetopenia", "insuficiencia renal")], [pt("esquistocitos", "Esquistocitos y Coombs negativo.", "esquistocitos", "coombs negativo")]),
    hints: hints("¿Qué indican los esquistocitos?", "Glóbulos rojos rotos.", "¿Qué otras dos cosas fallan?", "Plaquetas y riñón."),
    explanation: "La tríada después de una diarrea con sangre es SUH hasta que se demuestre lo contrario.",
    difficulty: 3,
    citations: [ref("sap-suh")],
  }),
  choice({
    id: "m61-triada",
    speaker: "nico",
    prompt: "¿Cuál es la tríada del SUH?",
    assesses: [{ concept: "dia-suh", level: 2 }],
    options: [opt("triada", "Anemia hemolítica microangiopática, plaquetopenia e insuficiencia renal aguda", true, "Es la definición."), opt("fiebre", "Fiebre, diarrea y deshidratación", false, "Eso es una gastroenteritis."), opt("edema", "Edema, proteinuria e hipoalbuminemia", false, "Eso es un síndrome nefrótico.")],
    hints: hints("Algo en la sangre roja.", "Algo en las plaquetas.", "Algo en el riñón.", "Hemólisis, plaquetas, riñón."),
    explanation: "Tríada clásica del SUH.",
    difficulty: 1,
    citations: [ref("sap-suh")],
  }),
];

export const M61_RONDA4: Item[] = [
  tf({
    id: "m61-r4-coombs",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En el SUH el Coombs directo es positivo porque la hemólisis es autoinmune.",
    answer: false,
    assesses: [{ concept: "dia-laboratorio-suh", level: 3 }],
    model: "Falso. La hemolisis es mecanica: los globulos rojos se rompen al pasar por microtrombos, por eso aparecen esquistocitos y el Coombs es negativo.",
    rubric: rubric([pt("mecanica", "Hemólisis mecánica.", "mecanica"), pt("negativo", "Coombs negativo.", "negativo")]),
    hints: hints("¿Hay anticuerpos?", "No, no los hay.", "¿Qué rompe los glóbulos rojos?", "Los microtrombos."),
    explanation: "Coombs negativo con esquistocitos: hemólisis microangiopática.",
    difficulty: 2,
    citations: [ref("sap-suh")],
  }),
  choice({
    id: "m61-r4-argentina",
    speaker: "nico",
    prompt: "¿Qué lugar ocupa Argentina en la epidemiología del SUH?",
    assesses: [{ concept: "dia-suh", level: 2 }],
    options: [opt("alta", "Una de las incidencias más altas del mundo", true, "Es endémico y una causa importante de insuficiencia renal aguda pediátrica."), opt("baja", "Una incidencia muy baja", false, "Es al revés."), opt("adultos", "Afecta sobre todo a adultos", false, "Predomina en menores de 5 años.")],
    hints: hints("¿Es frecuente acá?", "Sí, mucho.", "¿En qué edad?", "Menores de 5."),
    explanation: "Por eso el SUH se pregunta tanto en los exámenes argentinos.",
    difficulty: 1,
    citations: [ref("msal-suh")],
  }),
];

/* ---------------- Acto V: qué pasa adentro ---------------- */
export const M61_ACTO5: Item[] = [
  chain({
    id: "m61-cadena-microangiopatia",
    prompt: "¿Por qué una toxina del colon le rompe los glóbulos rojos y le apaga el riñón? Armá la cadena.",
    assesses: [{ concept: "dia-microangiopatia", level: 4 }],
    start: "Toxina Shiga que pasa a la sangre",
    end: "Anemia, plaquetopenia e insuficiencia renal",
    links: [
      { id: "gb3", label: "Se une al receptor Gb3 del endotelio, abundante en el glomérulo" },
      { id: "dano", label: "Daña el endotelio y activa la formación de microtrombos de plaquetas" },
      { id: "consecuencias", label: "Los microtrombos consumen plaquetas, rompen glóbulos rojos y obstruyen los capilares glomerulares" },
    ],
    traps: [{ id: "bacteria", label: "La bacteria coloniza el riñón", why: "En el riñón actúa la toxina, no la bacteria." }],
    hints: hints("¿A qué receptor se une?", "Al Gb3.", "¿Dónde abunda?", "En el glomérulo."),
    explanation: "Una sola lesión, la microangiopatía, explica los tres componentes de la tríada.",
    difficulty: 4,
    citations: [ref("robbins-dia"), ref("sap-suh")],
  }),
  chain({
    id: "m61-cadena-potasio",
    prompt: "El potasio de Joaquín es 6,1 mEq/l. Armá la cadena.",
    assesses: [{ concept: "dia-hiperpotasemia", level: 3 }],
    start: "Insuficiencia renal y hemólisis",
    end: "Riesgo de arritmias",
    links: [
      { id: "no-filtra", label: "El riñón no elimina el potasio" },
      { id: "hemolisis", label: "Los glóbulos rojos rotos liberan su potasio" },
      { id: "membrana", label: "El potasio alto altera el potencial de membrana del miocardio" },
    ],
    traps: [{ id: "diarrea", label: "La diarrea hace subir el potasio", why: "La diarrea hace perder potasio; acá sube por el riñón y la hemólisis." }],
    hints: hints("¿Quién elimina el potasio?", "El riñón.", "¿Dónde hay mucho potasio?", "Dentro de las células."),
    explanation: "La hiperpotasemia grave es una indicación de diálisis.",
    difficulty: 3,
    citations: [ref("guyton-dia")],
  }),
];

export const M61_RONDA5: Item[] = [
  free({
    id: "m61-r5-esquistocito",
    speaker: "nico",
    prompt: "¿Qué es un esquistocito y qué te dice?",
    assesses: [{ concept: "dia-microangiopatia", level: 3 }],
    model: "Es un globulo rojo fragmentado que se ve en el frotis. Indica hemolisis mecanica: los globulos rojos se rompen al pasar por vasos pequeños con microtrombos, como en la microangiopatia trombotica.",
    rubric: rubric([pt("fragmentado", "Glóbulo rojo fragmentado.", "fragmentado"), pt("mecanica", "Hemólisis mecánica por microtrombos.", "mecanica", "microtrombos")]),
    hints: hints("Es una célula de la sangre.", "Un glóbulo rojo.", "¿Entero o roto?", "Está roto."),
    explanation: "Esquistocitos: firma de la microangiopatía.",
    difficulty: 2,
    citations: [ref("robbins-dia")],
  }),
  order({
    id: "m61-r5-orden",
    speaker: "nico",
    prompt: "Ordená la historia natural del SUH típico.",
    assesses: [{ concept: "dia-suh", level: 3 }],
    steps: [
      { id: "ingesta", label: "Ingesta del alimento contaminado" },
      { id: "acuosa", label: "Diarrea acuosa" },
      { id: "sangre", label: "Diarrea con sangre" },
      { id: "suh", label: "Palidez, oliguria y petequias: SUH" },
    ],
    hints: hints("Todo empieza con la comida.", "Primero diarrea sin sangre.", "Después con sangre.", "Días después, el SUH."),
    explanation: "El SUH aparece cuando la diarrea ya está mejorando: por eso se vigila.",
    difficulty: 1,
    citations: [ref("sap-suh")],
  }),
];

/* ---------------- Acto VI: el tratamiento ---------------- */
export const M61_ACTO6: Item[] = [
  decision({
    id: "m61-manejo",
    speaker: "vega",
    prompt: "Joaquín se interna. Orinó 40 ml en 12 horas. ¿Qué indicás?",
    assesses: [{ concept: "dia-tratamiento-suh", level: 4 }],
    options: [
      { id: "balance", label: "Balance estricto de líquidos y electrolitos, control de presión", relevance: "clave", why: "Base del tratamiento de sostén." },
      { id: "dialisis", label: "Evaluar diálisis por oliguria e hiperpotasemia", relevance: "clave", why: "Son indicaciones de diálisis." },
      { id: "gr", label: "Transfundir glóbulos rojos si la anemia es grave o sintomática", relevance: "util", why: "La hemólisis puede progresar." },
      { id: "plaquetas", label: "Transfundir plaquetas de rutina", relevance: "riesgoso", why: "Pueden alimentar los microtrombos; solo ante sangrado." },
      { id: "atb", label: "Antibióticos para la E. coli", relevance: "innecesario", why: "No modifican el SUH y pueden empeorarlo." },
    ],
    hints: hints("¿El tratamiento es específico?", "No: es de sostén.", "¿Qué hacés si no orina?", "Balance y diálisis."),
    explanation: "Tratamiento de sostén: líquidos, electrolitos, presión, anemia y diálisis cuando hace falta.",
    difficulty: 4,
    citations: [ref("sap-suh")],
    verify: ["Criterios de diálisis y transfusión."],
  }),
  choice({
    id: "m61-dialisis",
    speaker: "nico",
    prompt: "¿Cuáles son indicaciones de diálisis en el SUH? Marcá todas.",
    assesses: [{ concept: "dia-tratamiento-suh", level: 3 }],
    multiple: true,
    options: [opt("anuria", "Anuria u oliguria prolongada", true, "El riñón no responde."), opt("potasio", "Hiperpotasemia grave", true, "Riesgo de arritmias."), opt("sobrecarga", "Sobrecarga de volumen con edema pulmonar", true, "No puede eliminar el agua."), opt("diarrea", "Diarrea persistente", false, "No es indicación.")],
    hints: hints("Piensa en lo que el riñón no puede hacer.", "Orinar.", "Sacar potasio.", "Sacar agua."),
    explanation: "Las indicaciones de diálisis son las de cualquier insuficiencia renal aguda.",
    difficulty: 2,
    citations: [ref("sap-suh"), ref("nelson")],
    verify: ["Criterios vigentes."],
  }),
];

export const M61_RONDA6: Item[] = [
  tf({
    id: "m61-r6-plaquetas",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Con 45.000 plaquetas hay que transfundir plaquetas a Joaquín aunque no sangre.",
    answer: false,
    assesses: [{ concept: "dia-tratamiento-suh", level: 3 }],
    model: "Falso. En el SUH las plaquetas se consumen en microtrombos y transfundirlas puede empeorar la microangiopatia; se reservan para sangrados o procedimientos.",
    rubric: rubric([pt("microtrombos", "Pueden alimentar los microtrombos.", "microtrombos", "microangiopatia"), pt("sangrado", "Solo ante sangrado o procedimiento.", "sangrado")]),
    hints: hints("¿Dónde se gastan las plaquetas?", "En microtrombos.", "¿Qué pasa si agregás más?", "Más trombos."),
    explanation: "El número no decide: decide el sangrado.",
    difficulty: 3,
    citations: [ref("sap-suh")],
  }),
  choice({
    id: "m61-r6-hta",
    speaker: "sofia",
    prompt: "¿Por qué Joaquín puede tener la presión alta en el SUH?",
    assesses: [{ concept: "dia-tratamiento-suh", level: 3 }],
    options: [opt("volumen", "Por sobrecarga de volumen y activación de la renina por la isquemia renal", true, "El riñón no elimina agua y la isquemia activa el SRAA."), opt("dolor", "Solo por el dolor", false, "Hay un mecanismo renal."), opt("normal", "Es normal en los niños internados", false, "No es normal.")],
    hints: hints("¿El riñón elimina agua?", "No, no la elimina.", "¿Qué sistema activa la isquemia renal?", "Renina-angiotensina."),
    explanation: "La hipertensión del SUH es volumen más renina, como en Raúl pero por otra causa.",
    difficulty: 2,
    citations: [ref("nelson")],
  }),
];

/* ---------------- Acto VII: después ---------------- */
export const M61_ACTO7: Item[] = [
  tf({
    id: "m61-seguimiento",
    speaker: "vega",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si la creatinina de Joaquín se normaliza al alta, no necesita más controles nefrológicos.",
    answer: false,
    assesses: [{ concept: "dia-tratamiento-suh", level: 4 }],
    model: "Falso. Una parte de los niños queda con secuelas renales a largo plazo, como proteinuria, hipertension o enfermedad renal cronica, aunque la creatinina se normalice: necesita seguimiento nefrologico durante años.",
    rubric: rubric([pt("secuelas", "Secuelas a largo plazo.", "secuelas"), pt("seguimiento", "Seguimiento durante años.", "seguimiento")], [pt("cuales", "Proteinuria, hipertensión o ERC.", "proteinuria", "hipertension", "cronica")]),
    hints: hints("¿Se cura siempre sin secuelas?", "No, no siempre.", "¿Qué puede quedar?", "Proteinuria, hipertensión, ERC."),
    explanation: "El SUH es una causa de enfermedad renal crónica en la infancia y la adolescencia.",
    difficulty: 3,
    citations: [ref("sap-suh")],
  }),
  choice({
    id: "m61-prevencion",
    speaker: "sofia",
    prompt: "¿Qué le enseñás a la familia para prevenir otro caso? Marcá todas.",
    assesses: [{ concept: "dia-prevencion-suh", level: 3 }],
    multiple: true,
    options: [
      opt("coccion", "Cocinar bien la carne picada, sin partes rosadas", true, "La bacteria queda en el interior."),
      opt("utensilios", "Separar utensilios para crudos y cocidos", true, "Evita la contaminación cruzada."),
      opt("pasteurizado", "Leche y jugos pasteurizados", true, "Elimina la bacteria."),
      opt("manos", "Lavado de manos, sobre todo al cambiar pañales y antes de comer", true, "Corta la transmisión entre personas."),
      opt("vuelta-vuelta", "La carne «vuelta y vuelta» es segura si es de buena calidad", false, "La calidad no elimina la bacteria; la cocción sí."),
    ],
    hints: hints("Cocción.", "Cocina.", "Lácteos.", "Manos."),
    explanation: "Medidas simples que previenen una enfermedad grave sin tratamiento específico.",
    difficulty: 1,
    citations: [ref("msal-suh")],
  }),
];

export const M61_RONDA7: Item[] = [
  tf({
    id: "m61-r7-notificacion",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El SUH es una enfermedad de notificación obligatoria en Argentina.",
    answer: true,
    assesses: [{ concept: "dia-prevencion-suh", level: 2 }],
    model: "Verdadero. Se notifica al sistema de vigilancia para detectar brotes, buscar la fuente, por ejemplo un alimento o un comercio, y cortar la transmision.",
    rubric: rubric([pt("vigilancia", "Al sistema de vigilancia.", "vigilancia"), pt("brotes", "Detectar brotes y la fuente.", "brotes", "fuente")]),
    hints: hints("¿Se informa a quién?", "Al sistema de vigilancia.", "¿Para qué?", "Brotes y fuentes."),
    explanation: "La notificación permite actuar sobre la fuente y proteger a otros niños.",
    difficulty: 1,
    citations: [ref("msal-suh")],
  }),
  free({
    id: "m61-r7-hermano",
    speaker: "sofia",
    prompt: "Joaquín tiene un hermanito de 2 años que va al jardín. ¿Qué indicás?",
    assesses: [{ concept: "dia-prevencion-suh", level: 4 }],
    model: "Lavado de manos estricto en la casa, sobre todo al cambiar pañales y antes de comer, y vigilar si el hermano tiene diarrea, sobre todo con sangre, para consultar enseguida. Tambien avisar al jardin si el hermano tiene diarrea para evitar la transmision.",
    rubric: rubric([pt("manos", "Lavado de manos.", "lavado de manos"), pt("vigilar", "Vigilar diarrea y consultar.", "vigilar", "consultar")], [pt("jardin", "Avisar al jardín.", "jardin")]),
    hints: hints("¿Se contagia de persona a persona?", "Sí, se contagia.", "¿Qué corta esa vía?", "Las manos."),
    explanation: "La transmisión intrafamiliar y en jardines es una vía importante.",
    difficulty: 2,
    citations: [ref("msal-suh")],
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

export const M61_MESA: Item[] = [
  mesa("m61-o-deshidratacion", "Contame cómo evaluás y tratás la deshidratación por diarrea en un niño.", "dia-planes",
    "Evaluo el estado general, los ojos, la sed, el pliegue, las mucosas, la diuresis y el relleno capilar, y clasifico en sin deshidratacion, algun grado o grave. Sin deshidratacion, plan A en el hogar; con algun grado, plan B con sales de rehidratacion oral supervisadas; grave, plan C intravenoso. Siempre se mantiene la alimentacion y no se usan antidiarreicos.",
    [pt("evaluacion", "Signos de evaluación.", "pliegue", "sed"), pt("planes", "Planes A, B y C.", "plan a", "plan b", "plan c"), pt("sales", "Sales de rehidratación.", "sales"), pt("alimentacion", "Mantener la alimentación.", "alimentacion")], "oms-diarrea"),
  mesa("m61-o-sro", "¿Por qué funcionan las sales de rehidratación oral?", "dia-sro",
    "Por el cotransporte sodio glucosa del enterocito, el sglt1, que sigue funcionando en la diarrea: la glucosa entra con sodio y el agua sigue al sodio por osmosis. Por eso la solucion tiene una proporcion definida de sodio y glucosa, y las gaseosas, con mucha azucar y poco sodio, empeoran la diarrea.",
    [pt("sglt1", "Cotransporte sodio-glucosa.", "sglt1", "sodio glucosa"), pt("agua", "El agua sigue al sodio.", "osmosis", "agua sigue"), pt("gaseosa", "Las gaseosas empeoran.", "gaseosas")], "guyton-dia"),
  mesa("m61-o-suh", "Definime el SUH, su fisiopatología y su laboratorio.", "dia-suh",
    "Es la triada de anemia hemolitica microangiopatica, plaquetopenia e insuficiencia renal aguda, en los niños despues de una diarrea por E. coli productora de toxina Shiga. La toxina pasa a la sangre, se une al receptor Gb3 del endotelio glomerular, lo daña y se forman microtrombos que consumen plaquetas y rompen globulos rojos. En el laboratorio hay esquistocitos, LDH alta, Coombs negativo, plaquetas bajas y creatinina en aumento.",
    [pt("triada", "Tríada.", "plaquetopenia", "insuficiencia renal"), pt("toxina", "Toxina Shiga y Gb3.", "toxina", "gb3"), pt("microtrombos", "Microtrombos.", "microtrombos"), pt("lab", "Esquistocitos y Coombs negativo.", "esquistocitos", "coombs")], "sap-suh"),
  mesa("m61-o-tto", "¿Cómo tratás el SUH y qué no tenés que hacer?", "dia-tratamiento-suh",
    "El tratamiento es de sosten: balance estricto de liquidos y electrolitos, control de la presion, transfusion de globulos rojos si la anemia es grave y dialisis si hay oliguria prolongada, hiperpotasemia grave o sobrecarga de volumen. No hay que dar antibioticos ni antidiarreicos ni transfundir plaquetas sin sangrado. Despues del alta, seguimiento nefrologico por las secuelas.",
    [pt("sosten", "Tratamiento de sostén.", "sosten"), pt("dialisis", "Diálisis con indicaciones.", "dialisis"), pt("no", "No antibióticos ni plaquetas.", "no hay que dar", "plaquetas"), pt("seguimiento", "Seguimiento nefrológico.", "seguimiento")], "sap-suh"),
  mesa("m61-o-prevencion", "¿Cómo se previene el SUH a nivel familiar y poblacional?", "dia-prevencion-suh",
    "En la familia: cocinar bien la carne picada, separar utensilios, consumir leche y jugos pasteurizados, lavar frutas y verduras, agua segura y lavado de manos. A nivel poblacional: notificacion obligatoria y vigilancia para detectar brotes y fuentes, control de alimentos y educacion.",
    [pt("carne", "Cocción de la carne picada.", "carne picada"), pt("pasteurizada", "Productos pasteurizados.", "pasteurizad"), pt("manos", "Lavado de manos.", "lavado de manos"), pt("notificacion", "Notificación y vigilancia.", "notificacion")], "msal-suh"),
  mesa("m61-o-integracion", "Integrá: compará el riñón de Joaquín con el de Elsa y explicá por qué los dos hicieron una insuficiencia renal aguda.", "dia-microangiopatia",
    "En Elsa la insuficiencia renal fue sobre todo por hipoperfusion en la sepsis y por la obstruccion del ureter. En Joaquin fue por una lesion del propio glomerulo: la toxina Shiga daño el endotelio y los microtrombos taparon los capilares. En los dos cae el filtrado, sube la creatinina y el potasio, y la diálisis se indica por los mismos criterios; pero en Joaquin no se trata con antibioticos sino con sosten.",
    [pt("elsa", "Elsa: hipoperfusión y obstrucción.", "hipoperfusion", "obstruccion"), pt("joaquin", "Joaquín: lesión glomerular por microtrombos.", "glomerulo", "microtrombos"), pt("comun", "En los dos cae el filtrado.", "filtrado"), pt("dialisis", "Mismos criterios de diálisis.", "dialisis")], "sap-suh"),
];
