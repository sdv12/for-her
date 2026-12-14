import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 19.1 (Carlos, 74 años): carcinoma escamoso de pulmón con hipercalcemia paraneoplásica en un ex fumador. */

/* ---------------- Acto I: el fumador que adelgaza ---------------- */
export const M191_ACTO1: Item[] = [
  free({
    id: "m191-def",
    speaker: "vega",
    prompt: "¿Qué es una neoplasia y qué diferencia a una benigna de una maligna?",
    assesses: [{ concept: "onco-neoplasia", level: 2 }],
    model: "Es una proliferacion celular autonoma, excesiva y persistente, que no responde a los controles normales. La benigna es bien diferenciada, crece lento y no invade. La maligna tiene atipia y anaplasia, invade los tejidos vecinos y puede dar metastasis.",
    rubric: rubric([pt("autonoma", "Proliferación autónoma.", "autonoma", "proliferacion"), pt("invade", "La maligna invade.", "invade", "invasion"), pt("metastasis", "La maligna da metástasis.", "metastasis")]),
    hints: hints("¿Qué la distingue de una hiperplasia?", "Que es autónoma.", "¿Qué hace solo la maligna?", "Invadir y dar metástasis."),
    explanation: "Invasión y metástasis son el corazón de la malignidad.",
    difficulty: 1,
    citations: [ref("robbins-onco")],
  }),
  free({
    id: "m191-sospecha",
    speaker: "nico",
    prompt: "Carlos, 74 años, fumó 40 años un atado por día y dejó hace 5. Hace 3 meses tiene tos que cambió, dos episodios de esputo con sangre y bajó 8 kg sin hacer dieta. ¿Qué sospechás y por qué?",
    assesses: [{ concept: "onco-semiologia", level: 3 }],
    model: "Sospecho un cancer de pulmon: fumador intenso, mayor, con tos que cambio, hemoptisis y perdida de peso no intencional, que es un sindrome de impregnacion. Hay que descartar tambien tuberculosis.",
    rubric: rubric(
      [pt("pulmon", "Cáncer de pulmón.", "cancer de pulmon", "pulmon"), pt("hemoptisis", "Hemoptisis.", "hemoptisis", "sangre"), pt("peso", "Pérdida de peso.", "peso", "impregnacion")],
      [pt("tbc", "Diferencial con tuberculosis.", "tuberculosis")],
    ),
    hints: hints("¿Qué antecedente pesa más?", "El tabaco.", "¿Qué diferencial infeccioso hay?", "La tuberculosis."),
    explanation: "Tos que cambia en un fumador: pensar en cáncer hasta demostrar lo contrario.",
    difficulty: 2,
    citations: [ref("argente-onco")],
  }),
  chain({
    id: "m191-cadena-tabaco",
    prompt: "¿Cómo pasó del cigarrillo al tumor? Armá la cadena.",
    assesses: [{ concept: "onco-carcinogenesis", level: 3 }],
    start: "Cuarenta años de humo de tabaco",
    end: "Un carcinoma que invade",
    links: [
      { id: "aductos", label: "Los carcinógenos forman aductos con el ADN" },
      { id: "mutaciones", label: "Se acumulan mutaciones: se activan oncogenes y se pierden supresores como p53" },
      { id: "displasia", label: "Metaplasia escamosa, displasia y carcinoma in situ" },
      { id: "invasion", label: "Las células rompen la membrana basal" },
    ],
    traps: [{ id: "una", label: "Una sola mutación alcanza para producir el cáncer", why: "La carcinogénesis es de varios pasos: hacen falta muchas mutaciones acumuladas." }],
    hints: hints("¿Qué daña el humo?", "El ADN.", "¿Qué estructura marca la invasión?", "La membrana basal."),
    explanation: "Por eso el riesgo crece con los paquetes por año.",
    difficulty: 3,
    citations: [ref("robbins-onco")],
  }),
];

export const M191_RONDA1: Item[] = [
  connect({
    id: "m191-r1-agentes",
    speaker: "nico",
    prompt: "Uní cada agente con el cáncer que más se le asocia.",
    assesses: [{ concept: "onco-tabaco", level: 2 }],
    left: [
      { id: "vph", label: "Virus del papiloma humano" },
      { id: "hbv", label: "Hepatitis B" },
      { id: "hp", label: "Helicobacter pylori" },
      { id: "asbesto", label: "Asbesto" },
    ],
    right: [
      { id: "cervix", label: "Cáncer de cuello uterino" },
      { id: "hepato", label: "Hepatocarcinoma" },
      { id: "gastrico", label: "Adenocarcinoma gástrico y linfoma MALT" },
      { id: "mesotelioma", label: "Mesotelioma pleural" },
    ],
    pairs: [
      ["vph", "cervix"],
      ["hbv", "hepato"],
      ["hp", "gastrico"],
      ["asbesto", "mesotelioma"],
    ],
    hints: hints("¿Qué bacteria vive en el estómago?", "Helicobacter pylori.", "¿Qué tumor da el asbesto?", "El mesotelioma."),
    explanation: "Varios cánceres se previenen con vacunas o tratando infecciones.",
    difficulty: 1,
    citations: [ref("robbins-onco")],
  }),
  choice({
    id: "m191-r1-genes",
    speaker: "nico",
    prompt: "¿Qué es correcto sobre oncogenes y genes supresores? Marcá todos.",
    assesses: [{ concept: "onco-carcinogenesis", level: 2 }],
    multiple: true,
    options: [
      opt("ganancia", "Los oncogenes actúan por ganancia de función", true, "Basta un alelo alterado."),
      opt("dos", "En los supresores hacen falta los dos alelos alterados", true, "Hipótesis de los dos golpes."),
      opt("p53", "p53 frena el ciclo celular ante daño del ADN", true, "Guardián del genoma."),
      opt("ras", "RAS es un oncogén frecuente", true, "Señal de proliferación constante."),
      opt("supresor-un", "Un supresor alterado en un alelo ya produce el tumor", false, "Hace falta perder los dos."),
    ],
    hints: hints("¿Cuántos golpes necesita un supresor?", "Son dos.", "¿Qué hace p53?", "Frena el ciclo ante el daño."),
    explanation: "Acelerador trabado y frenos rotos: así se resume.",
    difficulty: 2,
    citations: [ref("robbins-onco")],
  }),
];

/* ---------------- Acto II: el calcio ---------------- */
export const M191_ACTO2: Item[] = [
  decision({
    id: "m191-hipercalcemia",
    speaker: "sofia",
    prompt: "Carlos llega confuso, con sed, mucha orina y constipación. Calcio 14,2 mg/dl, PTH baja, creatinina 1,6. ¿Qué hacés?",
    assesses: [{ concept: "onco-hipercalcemia", level: 4 }],
    options: [
      { id: "hidratacion", label: "Hidratación endovenosa abundante con solución fisiológica", relevance: "clave", why: "Está deshidratado por la poliuria; la hidratación aumenta la excreción de calcio." },
      { id: "bifosfonato", label: "Zoledronato endovenoso", relevance: "clave", why: "Frena la resorción ósea; actúa en 2 a 4 días." },
      { id: "calcitonina", label: "Calcitonina", relevance: "util", why: "Efecto rápido mientras actúa el bifosfonato." },
      { id: "tiazida", label: "Hidroclorotiazida", relevance: "riesgoso", why: "Aumenta la reabsorción de calcio." },
      { id: "calcio-dieta", label: "Restringir los lácteos como medida principal", relevance: "innecesario", why: "El calcio viene del hueso, no de la dieta." },
    ],
    hints: hints("¿Cómo está su volemia?", "Deshidratado por la poliuria.", "¿De dónde sale el calcio?", "Del hueso."),
    explanation: "Primero volumen, después frenar el hueso.",
    difficulty: 3,
    citations: [ref("harrison-onco"), ref("goodman-onco")],
    verify: ["Dosis vigentes."],
  }),
  chain({
    id: "m191-cadena-calcio",
    prompt: "¿Por qué está confuso? Armá la cadena.",
    assesses: [{ concept: "onco-paraneoplasicos", level: 4 }],
    start: "El carcinoma escamoso secreta péptido relacionado con la PTH",
    end: "Confusión",
    links: [
      { id: "resorcion", label: "Activa a los osteoclastos y la reabsorción renal de calcio" },
      { id: "calcemia", label: "Sube el calcio en sangre" },
      { id: "poliuria", label: "El riñón no concentra la orina: poliuria y deshidratación" },
      { id: "neuro", label: "El calcio alto altera la excitabilidad neuronal" },
    ],
    traps: [{ id: "paratiroides", label: "Las paratiroides producen más PTH", why: "La PTH está baja: el calcio alto la frena. La hormona viene del tumor." }],
    hints: hints("¿Cómo está la PTH?", "Baja, disminuye.", "¿Por qué orina tanto?", "Diabetes insípida nefrogénica por el calcio."),
    explanation: "Un síndrome paraneoplásico puede ser la primera manifestación del tumor.",
    difficulty: 3,
    citations: [ref("harrison-onco")],
  }),
];

export const M191_RONDA2: Item[] = [
  connect({
    id: "m191-r2-paraneo",
    speaker: "sofia",
    prompt: "Uní cada síndrome paraneoplásico con su mecanismo.",
    assesses: [{ concept: "onco-paraneoplasicos", level: 2 }],
    left: [
      { id: "hipercalcemia", label: "Hipercalcemia" },
      { id: "hiponatremia", label: "Hiponatremia" },
      { id: "cushing", label: "Cushing ectópico" },
      { id: "lambert", label: "Debilidad proximal que mejora con el ejercicio" },
    ],
    right: [
      { id: "pthrp", label: "Péptido relacionado con la PTH" },
      { id: "adh", label: "Secreción inadecuada de ADH" },
      { id: "acth", label: "ACTH producida por el tumor" },
      { id: "canales", label: "Anticuerpos contra canales de calcio presinápticos" },
    ],
    pairs: [
      ["hipercalcemia", "pthrp"],
      ["hiponatremia", "adh"],
      ["cushing", "acth"],
      ["lambert", "canales"],
    ],
    hints: hints("¿Qué tumor da los endocrinos?", "El de células pequeñas.", "¿Qué hormona retiene agua?", "La ADH."),
    explanation: "Escamoso: calcio. Células pequeñas: sodio, ACTH y Lambert-Eaton.",
    difficulty: 2,
    citations: [ref("harrison-onco")],
  }),
  tf({
    id: "m191-r2-pth",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En la hipercalcemia paraneoplásica la PTH está alta.",
    answer: false,
    assesses: [{ concept: "onco-hipercalcemia", level: 2 }],
    model: "Falso. La PTH esta baja porque el calcio alto la suprime. La que esta alta es el peptido relacionado con la PTH, que produce el tumor. Una PTH alta orienta a hiperparatiroidismo primario.",
    rubric: rubric([pt("baja", "PTH baja.", "baja", "suprim"), pt("pthrp", "Péptido relacionado con la PTH.", "peptido")]),
    hints: hints("¿Qué hace el calcio alto con la PTH?", "La suprime.", "¿Qué produce el tumor?", "Un péptido parecido."),
    explanation: "PTH alta con calcio alto: paratiroides. PTH baja: buscar tumor.",
    difficulty: 2,
    citations: [ref("harrison-onco")],
  }),
];

/* ---------------- Acto III: la biopsia ---------------- */
export const M191_ACTO3: Item[] = [
  decision({
    id: "m191-diagnostico",
    speaker: "vega",
    prompt: "La radiografía muestra una masa hiliar derecha. ¿Qué pedís?",
    assesses: [{ concept: "onco-diagnostico", level: 4 }],
    options: [
      { id: "tc", label: "Tomografía de tórax y abdomen superior con contraste", relevance: "clave", why: "Define la extensión local, ganglios, hígado y suprarrenales." },
      { id: "biopsia", label: "Biopsia por broncoscopía", relevance: "clave", why: "Sin anatomía patológica no hay diagnóstico ni tratamiento." },
      { id: "esputo", label: "Baciloscopía de esputo", relevance: "util", why: "Descarta tuberculosis, que también da hemoptisis." },
      { id: "marcadores", label: "Marcadores tumorales en sangre para confirmar", relevance: "innecesario", why: "No confirman ni descartan cáncer." },
      { id: "quimio", label: "Empezar quimioterapia ya, por la imagen", relevance: "riesgoso", why: "Sin biopsia no se sabe qué tumor es ni qué tratamiento corresponde." },
    ],
    hints: hints("¿Quién da el diagnóstico de cáncer?", "La anatomía patológica.", "¿Los marcadores confirman?", "No, no alcanza."),
    explanation: "Imagen sospecha, biopsia diagnostica, estadificación decide.",
    difficulty: 3,
    citations: [ref("harrison-onco")],
  }),
  free({
    id: "m191-histologia",
    speaker: "sofia",
    prompt: "La biopsia informa carcinoma escamoso infiltrante, moderadamente diferenciado. ¿Qué significa cada palabra?",
    assesses: [{ concept: "onco-neoplasia", level: 3 }],
    model: "Carcinoma: tumor maligno de origen epitelial. Escamoso: sus celulas se parecen al epitelio plano estratificado, con queratina y puentes intercelulares; en el bronquio aparece sobre una metaplasia escamosa por el tabaco. Infiltrante: atraveso la membrana basal. Moderadamente diferenciado: conserva en parte el aspecto del tejido de origen; cuanto menos diferenciado, mas agresivo.",
    rubric: rubric([
      pt("epitelial", "Carcinoma: maligno epitelial.", "epitelial", "epitelio"),
      pt("membrana", "Infiltrante: atravesó la membrana basal.", "membrana basal"),
      pt("diferenciado", "Grado de diferenciación.", "diferenciad"),
    ], [pt("metaplasia", "Metaplasia escamosa por el tabaco.", "metaplasia")]),
    hints: hints("¿Carcinoma de qué tejido?", "Epitelio.", "¿Qué atravesó si es infiltrante?", "La membrana basal."),
    explanation: "El informe patológico es un resumen de pronóstico.",
    difficulty: 2,
    citations: [ref("robbins-onco")],
  }),
];

export const M191_RONDA3: Item[] = [
  order({
    id: "m191-r3-pasos",
    speaker: "nico",
    prompt: "Ordená la progresión del epitelio bronquial de un fumador.",
    assesses: [{ concept: "onco-carcinogenesis", level: 2 }],
    steps: [
      { id: "metaplasia", label: "Metaplasia escamosa" },
      { id: "displasia", label: "Displasia" },
      { id: "insitu", label: "Carcinoma in situ" },
      { id: "infiltrante", label: "Carcinoma infiltrante" },
      { id: "metastasis", label: "Metástasis" },
    ],
    hints: hints("¿Qué es reversible?", "La metaplasia.", "¿Qué marca la invasión?", "Atravesar la membrana basal."),
    explanation: "Cuanto antes se deja de fumar, más atrás se frena la cadena.",
    difficulty: 1,
    citations: [ref("robbins-onco")],
  }),
  choice({
    id: "m191-r3-malignidad",
    speaker: "nico",
    prompt: "¿Qué rasgos histológicos indican malignidad? Marcá todos.",
    assesses: [{ concept: "onco-neoplasia", level: 2 }],
    multiple: true,
    options: [
      opt("pleomorfismo", "Pleomorfismo nuclear", true, "Núcleos de forma y tamaño variable."),
      opt("mitosis", "Mitosis atípicas", true, "Divisiones anormales."),
      opt("relacion", "Aumento de la relación núcleo-citoplasma", true, "Núcleos grandes."),
      opt("invasion", "Invasión del estroma", true, "Criterio central."),
      opt("capsula", "Cápsula fibrosa bien definida", false, "Es típico de lo benigno."),
    ],
    hints: hints("¿La cápsula es de benigno o maligno?", "De benigno.", "¿Qué ves en los núcleos?", "Pleomorfismo."),
    explanation: "Anaplasia: pérdida de la diferenciación.",
    difficulty: 1,
    citations: [ref("robbins-onco")],
  }),
];

/* ---------------- Acto IV: el estadio ---------------- */
export const M191_ACTO4: Item[] = [
  free({
    id: "m191-tnm",
    speaker: "vega",
    prompt: "La tomografía muestra un tumor de 5 cm, ganglios mediastinales homolaterales y una lesión en la suprarrenal izquierda que la biopsia confirma como metástasis. ¿Qué es el TNM y qué estadio tiene?",
    assesses: [{ concept: "onco-tnm", level: 4 }],
    model: "TNM es la estadificacion por tumor primario, ganglios regionales y metastasis a distancia. Carlos tiene ganglios positivos y una metastasis suprarrenal: es M1, estadio IV. La intencion del tratamiento pasa a ser paliativa, buscando control de la enfermedad y calidad de vida.",
    rubric: rubric([
      pt("tnm", "Tumor, ganglios, metástasis.", "ganglio", "metastasis"),
      pt("iv", "Estadio IV.", "estadio iv", "\\biv\\b", "m1"),
      pt("paliativa", "Intención paliativa.", "paliativ"),
    ]),
    hints: hints("¿Qué letra cambia todo?", "La M de metástasis.", "¿Qué estadio es con metástasis?", "El IV."),
    explanation: "La M manda: con metástasis a distancia es estadio IV.",
    difficulty: 3,
    citations: [ref("harrison-onco")],
    verify: ["Edición vigente del TNM de pulmón."],
  }),
  free({
    id: "m191-pilares",
    speaker: "sofia",
    prompt: "¿Cuáles son los pilares del tratamiento oncológico y cuándo se usa cada uno?",
    assesses: [{ concept: "onco-tratamiento", level: 3 }],
    model: "Cirugia y radioterapia para el control local, con intencion curativa en tumores localizados. Quimioterapia, terapias dirigidas e inmunoterapia para el control sistemico; neoadyuvante antes de la cirugia, adyuvante despues. En la enfermedad metastasica predomina el tratamiento sistemico paliativo y la radioterapia para sintomas. Se decide segun estadio, tipo de tumor y estado funcional.",
    rubric: rubric([
      pt("local", "Cirugía y radioterapia: control local.", "cirugia", "radioterapia"),
      pt("sistemico", "Tratamiento sistémico.", "quimioterapia", "sistemic", "inmunoterapia"),
      pt("decide", "Según estadio y estado funcional.", "estadio", "funcional"),
    ], [pt("adyuvante", "Neoadyuvante y adyuvante.", "adyuvante")]),
    hints: hints("¿Qué trata lo local?", "Cirugía y radioterapia.", "¿Qué trata lo sistémico?", "Quimio, dirigidas e inmunoterapia."),
    explanation: "El estado funcional del paciente pesa tanto como el estadio.",
    difficulty: 2,
    citations: [ref("harrison-onco")],
  }),
];

export const M191_RONDA4: Item[] = [
  tf({
    id: "m191-r4-metastasis",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Los carcinomas suelen diseminar por vía linfática y los sarcomas por vía hematógena.",
    answer: true,
    assesses: [{ concept: "onco-neoplasia", level: 2 }],
    model: "Verdadero. Los carcinomas suelen ir primero a los ganglios regionales por via linfatica, y los sarcomas por via hematogena, sobre todo al pulmon. Hay excepciones, como el carcinoma renal y el hepatocarcinoma, que invaden venas.",
    rubric: rubric([pt("linfatica", "Carcinoma: linfática.", "linfatic"), pt("hematogena", "Sarcoma: hematógena.", "hematogen")]),
    hints: hints("¿Adónde van primero los carcinomas?", "A los ganglios.", "¿Y los sarcomas?", "Por sangre al pulmón."),
    explanation: "Por eso se estudian los ganglios en los carcinomas.",
    difficulty: 2,
    citations: [ref("robbins-onco")],
  }),
  choice({
    id: "m191-r4-pulmon",
    speaker: "sofia",
    prompt: "¿Qué es correcto sobre los tipos de cáncer de pulmón? Marcá todos.",
    assesses: [{ concept: "onco-pulmon", level: 2 }],
    multiple: true,
    options: [
      opt("adeno", "El adenocarcinoma es el más frecuente y suele ser periférico", true, "También en no fumadores."),
      opt("escamoso", "El escamoso suele ser central y muy ligado al tabaco", true, "Da hipercalcemia."),
      opt("pequenas", "El de células pequeñas es muy agresivo y da síndromes endocrinos", true, "Suele diagnosticarse diseminado."),
      opt("egfr", "En el adenocarcinoma se buscan mutaciones tratables como EGFR", true, "Terapias dirigidas."),
      opt("cirugia", "El de células pequeñas se trata habitualmente con cirugía", false, "Suele estar diseminado: quimio y radioterapia."),
    ],
    hints: hints("¿Cuál es el más frecuente?", "El adenocarcinoma.", "¿Cuál es el más agresivo?", "El de células pequeñas."),
    explanation: "Tipo histológico y mutaciones definen el tratamiento.",
    difficulty: 2,
    citations: [ref("harrison-onco")],
  }),
];

/* ---------------- Acto V: la noticia ---------------- */
export const M191_ACTO5: Item[] = [
  free({
    id: "m191-spikes",
    speaker: "vega",
    prompt: "Hay que contarle a Carlos el diagnóstico y el estadio. ¿Cómo lo hacés?",
    assesses: [{ concept: "onco-malas-noticias", level: 4 }],
    model: "Con el protocolo SPIKES. Busco un lugar privado, sentado, sin apuro y con quien el elija. Pregunto que sabe y que entiende de sus estudios. Le pregunto cuanta informacion quiere. Doy la informacion en lenguaje simple, de a poco, con un aviso previo. Respondo a sus emociones con silencio y empatia. Cierro con un plan concreto y un proximo encuentro.",
    rubric: rubric([
      pt("lugar", "Preparar el lugar.", "lugar", "privad", "sentad"),
      pt("sabe", "Explorar qué sabe y qué quiere saber.", "que sabe", "cuanta informacion", "quiere saber"),
      pt("emociones", "Responder a las emociones.", "emocion", "empatia"),
      pt("plan", "Acordar un plan.", "plan"),
    ]),
    hints: hints("¿Qué siglas usás?", "SPIKES.", "¿Qué hacés antes de informar?", "Preguntar qué sabe."),
    explanation: "Una mala noticia bien dada no deja de ser mala, pero deja al paciente acompañado.",
    difficulty: 3,
    citations: [ref("baile-spikes")],
  }),
];

export const M191_RONDA5: Item[] = [
  order({
    id: "m191-r5-spikes",
    speaker: "nico",
    prompt: "Ordená los pasos de SPIKES.",
    assesses: [{ concept: "onco-malas-noticias", level: 2 }],
    steps: [
      { id: "setting", label: "Preparar el entorno" },
      { id: "perception", label: "Explorar qué sabe el paciente" },
      { id: "invitation", label: "Preguntar cuánto quiere saber" },
      { id: "knowledge", label: "Dar la información" },
      { id: "emotions", label: "Responder a las emociones" },
      { id: "strategy", label: "Acordar un plan y resumir" },
    ],
    hints: hints("¿Qué va primero?", "El entorno.", "¿Qué va al final?", "El plan."),
    explanation: "Se aprende como una técnica más del examen físico.",
    difficulty: 1,
    citations: [ref("baile-spikes")],
  }),
  tf({
    id: "m191-r5-derecho",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El derecho a conocer el diagnóstico es del paciente, no de la familia.",
    answer: true,
    assesses: [{ concept: "onco-malas-noticias", level: 2 }],
    model: "Verdadero. El paciente tiene derecho a la informacion sobre su salud y tambien a decidir no saber o a quien se le informa. La familia acompana, pero no decide por el si es capaz.",
    rubric: rubric([pt("paciente", "El derecho es del paciente.", "paciente"), pt("decide", "Él decide qué y a quién.", "decid", "no saber")]),
    hints: hints("¿De quién es la información?", "Del paciente.", "¿Puede no querer saber?", "Sí, también es su derecho."),
    explanation: "Se pregunta al paciente, no se supone.",
    difficulty: 1,
    citations: [ref("baile-spikes")],
  }),
];

/* ---------------- Acto VI: la fiebre ---------------- */
export const M191_ACTO6: Item[] = [
  decision({
    id: "m191-neutropenia",
    speaker: "sofia",
    prompt: "Diez días después del primer ciclo de quimioterapia, Carlos consulta con 38,6 °C. Neutrófilos 300/mm3, tensión 110/70. ¿Qué hacés?",
    assesses: [{ concept: "onco-emergencias", level: 4 }],
    options: [
      { id: "cultivos", label: "Hemocultivos y antibiótico de amplio espectro con cobertura de Pseudomonas en la primera hora", relevance: "clave", why: "La demora aumenta la mortalidad." },
      { id: "internar", label: "Internar y evaluar foco", relevance: "clave", why: "Neutropenia febril: emergencia." },
      { id: "examen", label: "Revisar catéter, boca, piel y zona perianal sin tacto rectal", relevance: "util", why: "Los signos de infección están atenuados sin neutrófilos." },
      { id: "esperar", label: "Esperar el resultado de los cultivos para elegir el antibiótico", relevance: "riesgoso", why: "Un neutropénico puede entrar en shock en horas." },
      { id: "antitermico", label: "Antitérmico y control en 48 horas", relevance: "riesgoso", why: "Subestima una emergencia." },
    ],
    hints: hints("¿Cuántos neutrófilos tiene?", "Menos de 500.", "¿Cuándo va el antibiótico?", "En la primera hora."),
    explanation: "Fiebre más neutropenia: antibiótico ya, se ajusta después.",
    difficulty: 3,
    citations: [ref("harrison-onco")],
    verify: ["Esquemas antibióticos vigentes."],
  }),
  free({
    id: "m191-emergencias",
    speaker: "vega",
    prompt: "¿Qué otras emergencias oncológicas tenés que reconocer en Carlos y cómo se presentan?",
    assesses: [{ concept: "onco-emergencias", level: 4 }],
    model: "Sindrome de vena cava superior: edema de cara, cuello y brazos, circulacion colateral en el torax e ingurgitacion yugular, por un tumor central. Compresion medular por metastasis: dolor de espalda que empeora acostado y luego debilidad de piernas, nivel sensitivo y retencion urinaria; dexametasona y resonancia urgentes. Sindrome de lisis tumoral al iniciar tratamiento: hiperpotasemia, hiperuricemia, hiperfosfatemia e hipocalcemia.",
    rubric: rubric([
      pt("vena", "Síndrome de vena cava superior.", "vena cava"),
      pt("medular", "Compresión medular.", "compresion medular", "medular"),
      pt("dexametasona", "Dexametasona y resonancia urgentes.", "dexametasona", "resonancia"),
    ], [pt("lisis", "Lisis tumoral.", "lisis")]),
    hints: hints("¿Qué se hincha en la vena cava?", "La cara y los brazos.", "¿Qué dolor anuncia la compresión?", "El de espalda."),
    explanation: "El dolor de espalda nuevo en un oncológico es una compresión hasta que se demuestre lo contrario.",
    difficulty: 3,
    citations: [ref("harrison-onco")],
  }),
];

export const M191_RONDA6: Item[] = [
  connect({
    id: "m191-r6-toxicidad",
    speaker: "nico",
    prompt: "Uní cada quimioterápico con su toxicidad típica.",
    assesses: [{ concept: "onco-farmacos", level: 2 }],
    left: [
      { id: "cisplatino", label: "Cisplatino" },
      { id: "doxorrubicina", label: "Doxorrubicina" },
      { id: "vincristina", label: "Vincristina" },
      { id: "bleomicina", label: "Bleomicina" },
    ],
    right: [
      { id: "renal", label: "Nefrotoxicidad y vómitos intensos" },
      { id: "cardio", label: "Miocardiopatía" },
      { id: "neuro", label: "Neuropatía periférica" },
      { id: "fibrosis", label: "Fibrosis pulmonar" },
    ],
    pairs: [
      ["cisplatino", "renal"],
      ["doxorrubicina", "cardio"],
      ["vincristina", "neuro"],
      ["bleomicina", "fibrosis"],
    ],
    hints: hints("¿Cuál es una antraciclina?", "La doxorrubicina.", "¿Cuál deriva del platino?", "El cisplatino."),
    explanation: "Además, casi todas dan mielosupresión, mucositis y alopecia.",
    difficulty: 2,
    citations: [ref("goodman-onco")],
  }),
  tf({
    id: "m191-r6-ondansetron",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "El ondansetrón previene los vómitos de la quimioterapia bloqueando receptores de serotonina.",
    answer: true,
    assesses: [{ concept: "onco-farmacos", level: 2 }],
    model: "Verdadero. Bloquea los receptores 5-HT3 de serotonina en el tubo digestivo y en el area postrema. Se combina con dexametasona y, en los esquemas muy emetogenos, con un antagonista NK1.",
    rubric: rubric([pt("5ht3", "Bloquea 5-HT3.", "5-ht3", "5ht3", "serotonina"), pt("combina", "Se combina con dexametasona.", "dexametasona", "combina")]),
    hints: hints("¿Qué receptor bloquea?", "El 5-HT3.", "¿Con qué se combina?", "Con dexametasona."),
    explanation: "Prevenir los vómitos es más fácil que tratarlos.",
    difficulty: 1,
    citations: [ref("goodman-onco")],
  }),
];

/* ---------------- Acto VII: lo que importa ---------------- */
export const M191_ACTO7: Item[] = [
  free({
    id: "m191-dolor",
    speaker: "sofia",
    prompt: "Carlos tiene dolor costal 7/10 por una metástasis, que no calma con paracetamol. ¿Cómo lo tratás?",
    assesses: [{ concept: "onco-paliativos", level: 4 }],
    model: "Sigo la escalera analgesica de la OMS: con dolor moderado a intenso paso a un opioide, como morfina oral en dosis bajas, por reloj y con rescates para el dolor irruptivo, manteniendo el paracetamol. Siempre con laxante para la constipacion y antiemetico al inicio. Puedo sumar radioterapia para la metastasis osea. Lo hago junto con el equipo de cuidados paliativos.",
    rubric: rubric([
      pt("escalera", "Escalera de la OMS.", "escalera", "oms"),
      pt("morfina", "Opioide: morfina.", "morfina", "opioide"),
      pt("reloj", "Por reloj con rescates.", "reloj", "rescate"),
      pt("laxante", "Laxante.", "laxante"),
    ], [pt("paliativos", "Equipo de cuidados paliativos.", "paliativ")]),
    hints: hints("¿Qué guía usás?", "La escalera de la OMS.", "¿Qué efecto adverso no tiene tolerancia?", "La constipación."),
    explanation: "El dolor se previene por reloj, no se persigue a demanda.",
    difficulty: 3,
    citations: [ref("oms-dolor"), ref("goodman-onco")],
    verify: ["Dosis de inicio vigentes."],
  }),
  free({
    id: "m191-tamizaje",
    speaker: "vega",
    prompt: "Carlos pregunta si su hijo de 50 años, que fuma, debería hacerse algún estudio. ¿Qué es un tamizaje y qué le recomendás?",
    assesses: [{ concept: "onco-tamizaje", level: 4 }],
    model: "Tamizaje es buscar la enfermedad en personas sin sintomas, cuando es tratable y el tratamiento precoz mejora el pronostico. Al hijo le recomiendo primero dejar de fumar, el tamizaje de cancer colorrectal desde los 50 anos con sangre oculta en materia fecal o colonoscopia, y evaluar la tomografia de baja dosis si cumple el criterio de fumador intenso. No sirven la radiografia de torax ni los marcadores tumorales.",
    rubric: rubric([
      pt("asintomaticos", "En personas sin síntomas.", "sin sintomas", "asintomatic"),
      pt("colon", "Tamizaje colorrectal.", "colorrectal", "colonoscopia", "sangre oculta"),
      pt("tc", "Tomografía de baja dosis en fumadores intensos.", "baja dosis", "tomografia"),
    ], [pt("dejar", "Dejar de fumar.", "dejar de fumar")]),
    hints: hints("¿A quién se le hace un tamizaje?", "A personas sin síntomas.", "¿Qué estudio sirve en pulmón?", "La tomografía de baja dosis."),
    explanation: "La mejor prevención primaria del cáncer de pulmón sigue siendo no fumar.",
    difficulty: 3,
    citations: [ref("inc-tamizaje")],
    verify: ["Edades, intervalos y criterios vigentes."],
  }),
];

export const M191_RONDA7: Item[] = [
  choice({
    id: "m191-r7-tamizajes",
    speaker: "sofia",
    prompt: "¿Qué tamizajes tienen evidencia en la población que corresponde? Marcá todos.",
    assesses: [{ concept: "onco-tamizaje", level: 2 }],
    multiple: true,
    options: [
      opt("colon", "Sangre oculta en materia fecal o colonoscopía para cáncer colorrectal", true, "Desde los 50 años."),
      opt("mama", "Mamografía para cáncer de mama", true, "En mujeres de la edad indicada."),
      opt("cervix", "PAP o test de VPH para cáncer cervicouterino", true, "Previene el cáncer tratando lesiones precursoras."),
      opt("pulmon", "Tomografía de baja dosis en fumadores intensos", true, "Reduce la mortalidad."),
      opt("rx", "Radiografía de tórax anual en fumadores", false, "No reduce la mortalidad."),
    ],
    hints: hints("¿La radiografía sirve para tamizar?", "No, no alcanza.", "¿Qué tamizaje previene el cáncer, no solo lo detecta?", "El de cérvix y el de colon."),
    explanation: "Tamizar sin evidencia genera falsos positivos y daño.",
    difficulty: 2,
    citations: [ref("inc-tamizaje")],
    verify: ["Recomendaciones vigentes."],
  }),
  tf({
    id: "m191-r7-paliativos",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Los cuidados paliativos empiezan cuando ya no hay tratamiento oncológico.",
    answer: false,
    assesses: [{ concept: "onco-paliativos", level: 2 }],
    model: "Falso. Empiezan desde el diagnostico de una enfermedad avanzada, junto con el tratamiento oncologico, para aliviar el dolor y el sufrimiento; su intervencion temprana mejora la calidad de vida.",
    rubric: rubric([pt("diagnostico", "Desde el diagnóstico.", "diagnostico", "temprana"), pt("junto", "Junto con el tratamiento.", "junto")]),
    hints: hints("¿Cuándo empiezan?", "Desde el diagnóstico.", "¿Reemplazan al tratamiento?", "No, lo acompañan."),
    explanation: "Paliativo no es sinónimo de final.",
    difficulty: 1,
    citations: [ref("oms-dolor")],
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

export const M191_MESA: Item[] = [
  mesa("m191-o-carcinogenesis", "Hablame de la carcinogénesis.", "onco-carcinogenesis",
    "Es un proceso de varios pasos en el que se acumulan mutaciones, la mayoria adquiridas por carcinogenos como el tabaco, virus o radiacion. Se activan oncogenes, como RAS, por ganancia de funcion, y se inactivan genes supresores, como p53 o RB, en los dos alelos. Las celulas ganan autonomia de proliferacion, evaden la apoptosis, se replican sin limite, inducen angiogenesis, invaden y dan metastasis.",
    [pt("pasos", "Varios pasos.", "varios pasos", "acumul"), pt("oncogenes", "Oncogenes.", "oncogen"), pt("supresores", "Supresores.", "supresor"), pt("invasion", "Invasión y metástasis.", "invad", "metastasis")], "robbins-onco"),
  mesa("m191-o-paraneo", "Hablame de los síndromes paraneoplásicos.", "onco-paraneoplasicos",
    "Son manifestaciones a distancia del tumor, no por invasion ni metastasis, por sustancias que secreta o por autoinmunidad. En el pulmon: hipercalcemia por peptido relacionado con la PTH en el escamoso; secrecion inadecuada de ADH con hiponatremia, ACTH ectopica y Lambert-Eaton en el de celulas pequenas. Pueden ser la primera manifestacion. La hipercalcemia se trata con hidratacion y bifosfonatos.",
    [pt("distancia", "A distancia, no por invasión.", "distancia"), pt("calcio", "Hipercalcemia por PTHrP.", "hipercalcemia"), pt("adh", "ADH.", "adh"), pt("primera", "Primera manifestación.", "primera manifestacion")], "harrison-onco"),
  mesa("m191-o-emergencias", "¿Cuáles son las emergencias oncológicas?", "onco-emergencias",
    "Neutropenia febril: fiebre con menos de 500 neutrofilos, hemocultivos y antibiotico de amplio espectro en la primera hora. Compresion medular: dolor de espalda y deficit neurologico, dexametasona y resonancia urgentes. Sindrome de vena cava superior: edema de cara y brazos. Hipercalcemia: hidratacion y bifosfonatos. Lisis tumoral: hiperpotasemia e hiperuricemia, se previene con hidratacion.",
    [pt("neutropenia", "Neutropenia febril.", "neutropenia"), pt("medular", "Compresión medular.", "medular"), pt("cava", "Vena cava superior.", "vena cava"), pt("lisis", "Lisis tumoral.", "lisis")], "harrison-onco"),
  mesa("m191-o-tamizaje", "¿Qué es un tamizaje y cuáles tienen evidencia?", "onco-tamizaje",
    "Es buscar la enfermedad en personas sin sintomas. Requiere una enfermedad frecuente y grave, una fase preclinica detectable, una prueba aceptable y un tratamiento precoz que mejore el pronostico. Tienen evidencia el colorrectal con sangre oculta o colonoscopia, la mamografia, el PAP o test de VPH y la tomografia de baja dosis en fumadores intensos. No la tienen la radiografia de torax ni los marcadores.",
    [pt("asintomaticos", "Sin síntomas.", "sin sintomas"), pt("requisitos", "Requisitos.", "preclinica", "precoz"), pt("ejemplos", "Ejemplos con evidencia.", "mamografia", "colonoscopia"), pt("no", "Lo que no sirve.", "marcadores", "radiografia")], "inc-tamizaje"),
  mesa("m191-o-paliativos", "Hablame de comunicar malas noticias y de los cuidados paliativos.", "onco-paliativos",
    "Las malas noticias se dan con el protocolo SPIKES: entorno, percepcion, invitacion, informacion, emociones y plan. El derecho a saber es del paciente. Los cuidados paliativos alivian el sufrimiento fisico, psicologico, social y espiritual desde el diagnostico, junto con el tratamiento. El dolor se trata con la escalera de la OMS, por reloj, con rescates y laxante; bien usada, la morfina no acorta la vida.",
    [pt("spikes", "SPIKES.", "spikes"), pt("paciente", "Derecho del paciente.", "paciente"), pt("diagnostico", "Desde el diagnóstico.", "diagnostico"), pt("escalera", "Escalera de la OMS.", "escalera", "morfina")], "oms-dolor"),
  mesa("m191-o-integracion", "Integrá: ¿qué une a Carlos con Javier, Fernando y Gabriel?", "onco-diagnostico",
    "Con Javier, la hemoptisis: en un fumador mayor con perdida de peso hay que pensar en cancer y en tuberculosis, y la baciloscopia y la biopsia los distinguen. Con Fernando, la neumonia que no resuelve o se repite en el mismo lobulo obliga a buscar un tumor que obstruye el bronquio. Con Gabriel, el tamizaje: el cirrotico tiene riesgo de hepatocarcinoma y se controla con ecografia cada 6 meses.",
    [pt("hemoptisis", "Hemoptisis y tuberculosis.", "tuberculosis"), pt("neumonia", "Neumonía que no resuelve.", "neumonia"), pt("hepato", "Hepatocarcinoma.", "hepatocarcinoma"), pt("ecografia", "Ecografía cada 6 meses.", "ecografia")], "harrison-onco"),
];
