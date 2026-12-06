import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 8.1 (Roberto, 63 años): infarto inferior con compromiso del ventrículo derecho. */

/* ---------------- Acto I: la guardia ---------------- */
export const M81_ACTO1: Item[] = [
  free({
    id: "m81-ecg",
    speaker: "vega",
    prompt: "ECG de Roberto: supradesnivel del ST en II, III y aVF, con descenso en I y aVL. ¿Qué es y qué arteria pensás?",
    assesses: [{ concept: "ci-ecg-caras", level: 4 }],
    model: "Es un infarto con elevacion del ST de cara inferior. El descenso en I y aVL es la imagen especular. La arteria responsable suele ser la coronaria derecha.",
    rubric: rubric([pt("inferior", "SCACEST de cara inferior.", "inferior"), pt("especular", "Imagen especular.", "especular"), pt("cd", "Coronaria derecha.", "coronaria derecha")]),
    hints: hints("¿Qué cara miran II, III y aVF?", "La inferior.", "¿Qué es el descenso en I y aVL?", "La imagen especular."),
    explanation: "Inferior: II, III, aVF. Casi siempre coronaria derecha.",
    difficulty: 2,
    citations: [ref("harrison-ci")],
  }),
  decision({
    id: "m81-activar",
    speaker: "nico",
    prompt: "¿Qué hacés en los próximos minutos?",
    assesses: [
      { concept: "ci-reperfusion", level: 4 },
      { concept: "ci-sca", level: 4 },
    ],
    options: [
      { id: "hemodinamia", label: "Activar la hemodinamia para angioplastia primaria", relevance: "clave", why: "Es un SCACEST: reperfusión inmediata." },
      { id: "aas", label: "Aspirina masticada y carga de inhibidor del P2Y12", relevance: "clave", why: "Antiagregación desde el diagnóstico." },
      { id: "monitor", label: "Monitor, acceso venoso y desfibrilador a mano", relevance: "util", why: "Riesgo de arritmias." },
      { id: "troponina", label: "Esperar la troponina para confirmar", relevance: "riesgoso", why: "El ECG ya diagnostica: esperar es perder músculo." },
    ],
    hints: hints("¿El ECG ya alcanza?", "Sí, alcanza.", "¿Qué necesita la arteria tapada?", "Abrirse ya."),
    explanation: "SCACEST: el reloj corre desde el primer contacto médico.",
    difficulty: 3,
    citations: [ref("esc-sca")],
  }),
  chain({
    id: "m81-cadena-esfuerzo",
    prompt: "A Roberto le empezó el dolor paleando tierra. Armá la cadena.",
    assesses: [{ concept: "ci-placa", level: 3 }],
    start: "Placa vulnerable en la coronaria derecha",
    end: "Dolor opresivo prolongado: infarto",
    links: [
      { id: "esfuerzo", label: "El esfuerzo sube la presión, la frecuencia y el estrés sobre la placa" },
      { id: "rotura", label: "La capa fibrosa fina se rompe y expone material trombogénico" },
      { id: "trombo", label: "Se forma un trombo que ocluye la arteria" },
    ],
    traps: [{ id: "espasmo", label: "Es solo un espasmo que se pasa al descansar", why: "Un dolor de 40 minutos que no cede es un infarto hasta demostrar lo contrario." }],
    hints: hints("¿Qué le hace el esfuerzo a la placa?", "La estresa.", "¿Qué pasa si se rompe?", "Trombo."),
    explanation: "El esfuerzo puede gatillar la rotura de una placa que ya era vulnerable.",
    difficulty: 2,
    citations: [ref("robbins-ci")],
  }),
];

export const M81_RONDA1: Item[] = [
  connect({
    id: "m81-r1-sca",
    speaker: "nico",
    prompt: "Uní cada síndrome con lo que lo define.",
    assesses: [{ concept: "ci-sca", level: 2 }],
    left: [
      { id: "inestable", label: "Angina inestable" },
      { id: "scasest", label: "Infarto sin elevación del ST" },
      { id: "scacest", label: "Infarto con elevación del ST" },
    ],
    right: [
      { id: "trop-normal", label: "Isquemia con troponina normal" },
      { id: "trop-alta", label: "Troponina elevada sin supradesnivel persistente" },
      { id: "supra", label: "Supradesnivel del ST: oclusión aguda" },
    ],
    pairs: [
      ["inestable", "trop-normal"],
      ["scasest", "trop-alta"],
      ["scacest", "supra"],
    ],
    hints: hints("¿Qué separa la angina del infarto?", "La troponina.", "¿Qué separa los infartos?", "El ST."),
    explanation: "Troponina y ECG ordenan el espectro del SCA.",
    difficulty: 1,
    citations: [ref("esc-sca")],
  }),
  choice({
    id: "m81-r1-dolor",
    speaker: "nico",
    prompt: "¿Qué causas de dolor torácico agudo no se pueden pasar por alto? Marcá todas.",
    assesses: [{ concept: "ci-dolor-toracico", level: 3 }],
    multiple: true,
    options: [opt("sca", "Síndrome coronario agudo", true, "La más frecuente de las graves."), opt("diseccion", "Disección aórtica", true, "Contraindica anticoagular."), opt("tep", "Tromboembolismo pulmonar", true, "Disnea y factores de riesgo."), opt("neumo", "Neumotórax a tensión", true, "Shock obstructivo."), opt("costo", "Costocondritis", false, "Es benigna; se considera después.")],
    hints: hints("Pensá en lo que mata.", "Corazón.", "Aorta y pulmón.", "Pleura."),
    explanation: "Primero lo que mata, después lo frecuente.",
    difficulty: 2,
    citations: [ref("argente-ci")],
  }),
  tf({
    id: "m81-r1-troponina",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si la troponina inicial de Roberto es normal, se descarta el infarto.",
    answer: false,
    assesses: [{ concept: "ci-troponina", level: 3 }],
    model: "Falso. La troponina tarda en subir y se mide seriada; ademas, en el SCACEST el diagnostico y la reperfusion se deciden por el ECG, sin esperar la troponina.",
    rubric: rubric([pt("tarda", "Tarda en subir: seriada.", "tarda", "seriada"), pt("ecg", "En el SCACEST decide el ECG.", "ecg")], [], [pen("descarta", "Dice que descarta.", { keywords: ["normal descarta"], misconception: "ci-esperar-troponina" })]),
    hints: hints("¿Cuándo sube la troponina?", "Al cabo de horas.", "¿Qué decide en el SCACEST?", "El ECG."),
    explanation: "Una troponina inicial normal no descarta nada si los síntomas son recientes.",
    difficulty: 2,
    citations: [ref("esc-sca")],
  }),
];

/* ---------------- Acto II: lo que trae de antes ---------------- */
export const M81_ACTO2: Item[] = [
  chain({
    id: "m81-cadena-riesgo",
    prompt: "Roberto es diabético, fumador e hipertenso. Armá la cadena hasta su placa.",
    assesses: [{ concept: "ci-placa", level: 3 }],
    start: "Diabetes, tabaco e hipertensión durante años",
    end: "Placa vulnerable en la coronaria",
    links: [
      { id: "endotelio", label: "Dañan el endotelio: menos óxido nítrico, más adhesión y permeabilidad" },
      { id: "ldl", label: "El LDL entra a la íntima, se oxida y atrae macrófagos" },
      { id: "inflamacion", label: "La inflamación adelgaza la capa fibrosa" },
    ],
    traps: [{ id: "colesterol", label: "Sin colesterol alto no hay aterosclerosis", why: "La diabetes, el tabaco y la presión dañan el endotelio aun con LDL moderado." }],
    hints: hints("¿Qué capa se daña primero?", "El endotelio.", "¿Qué lípido entra?", "El LDL."),
    explanation: "Los factores de riesgo suman: por eso se controlan todos.",
    difficulty: 2,
    citations: [ref("robbins-ci")],
  }),
];

export const M81_RONDA2: Item[] = [
  tf({
    id: "m81-r2-diabetes",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En los diabéticos el infarto puede presentarse con poco dolor o solo con disnea o cansancio.",
    answer: true,
    assesses: [{ concept: "ci-dolor-toracico", level: 3 }],
    model: "Verdadero. La neuropatia autonomica diabetica altera la percepcion del dolor visceral, y el infarto puede presentarse de forma atipica, con disnea, cansancio o malestar.",
    rubric: rubric([pt("neuropatia", "Neuropatía autonómica.", "neuropatia"), pt("atipica", "Presentación atípica.", "atipica", "disnea")]),
    hints: hints("¿Qué nervios daña la diabetes?", "Los autonómicos.", "¿Qué pasa con el dolor visceral?", "Se percibe menos."),
    explanation: "Acordate de María y de Elsa: la diabetes cambia las presentaciones.",
    difficulty: 2,
    citations: [ref("harrison-ci")],
  }),
  choice({
    id: "m81-r2-riesgo",
    speaker: "sofia",
    prompt: "¿Cuáles son factores de riesgo coronario modificables? Marcá todos.",
    assesses: [{ concept: "ci-prevencion-secundaria", level: 2 }],
    multiple: true,
    options: [opt("tabaco", "Tabaquismo", true, "El más evitable."), opt("hta", "Hipertensión", true, "Se controla."), opt("ldl", "LDL elevado", true, "Se baja con dieta y estatinas."), opt("diabetes", "Diabetes", true, "Se controla."), opt("edad", "Edad", false, "No es modificable.")],
    hints: hints("¿Qué se puede cambiar?", "Hábitos.", "¿Y qué se puede tratar?", "Presión, lípidos, glucemia."),
    explanation: "Los modificables son el blanco de la prevención.",
    difficulty: 1,
    citations: [ref("sac-sca")],
  }),
];

/* ---------------- Acto III: el examen ---------------- */
export const M81_ACTO3: Item[] = [
  chain({
    id: "m81-cadena-vd",
    prompt: "Roberto tiene 96/60 mmHg, yugulares ingurgitadas y pulmones limpios. Armá la cadena.",
    assesses: [{ concept: "ci-iam-vd", level: 4 }],
    start: "Oclusión proximal de la coronaria derecha",
    end: "Hipotensión con yugulares ingurgitadas y pulmones limpios",
    links: [
      { id: "vd", label: "Isquemia del ventrículo derecho" },
      { id: "bomba", label: "El VD no impulsa la sangre al pulmón: se acumula en las venas sistémicas" },
      { id: "precarga", label: "Llega menos sangre al ventrículo izquierdo: cae el gasto" },
    ],
    traps: [{ id: "edema", label: "Por eso tiene edema de pulmón", why: "Los pulmones están limpios: el problema es que llega poca sangre al lado izquierdo." }],
    hints: hints("¿Qué irriga la coronaria derecha proximal?", "El VD.", "¿Dónde se acumula la sangre?", "En las venas sistémicas."),
    explanation: "Tríada del IAM de VD: hipotensión, yugulares ingurgitadas, pulmones limpios.",
    difficulty: 3,
    citations: [ref("harrison-ci")],
  }),
  choice({
    id: "m81-v4r",
    speaker: "vega",
    prompt: "¿Qué estudio pedís para confirmar el compromiso del ventrículo derecho?",
    assesses: [{ concept: "ci-ecg-caras", level: 3 }],
    options: [opt("v4r", "ECG con derivaciones derechas (V4R)", true, "El supradesnivel en V4R confirma el compromiso del VD."), opt("rx", "Radiografía de tórax", false, "No muestra el infarto de VD."), opt("ck", "CPK", false, "No localiza.")],
    hints: hints("¿Qué derivaciones miran el VD?", "Las derechas.", "¿Cuál es la clásica?", "La V4R."),
    explanation: "Todo IAM inferior merece derivaciones derechas.",
    difficulty: 2,
    citations: [ref("harrison-ci")],
  }),
];

export const M81_RONDA3: Item[] = [
  free({
    id: "m81-r3-bradicardia",
    speaker: "nico",
    prompt: "Roberto tiene 52 latidos por minuto. ¿Por qué un infarto inferior da bradicardia?",
    assesses: [{ concept: "ci-bradicardia", level: 3 }],
    model: "Porque la coronaria derecha suele irrigar el nodo AV y el nodo sinusal, y la isquemia los enlentece; ademas la cara inferior tiene muchos receptores vagales, y su isquemia produce un reflejo con bradicardia e hipotension.",
    rubric: rubric([pt("nodo", "La coronaria derecha irriga los nodos.", "nodo"), pt("vagal", "Reflejo vagal.", "vagal", "vago")]),
    hints: hints("¿Qué arteria irriga el nodo AV?", "La coronaria derecha.", "¿Qué receptores tiene la cara inferior?", "Vagales."),
    explanation: "La bradicardia del IAM inferior suele ser transitoria.",
    difficulty: 2,
    citations: [ref("latarjet-ci"), ref("harrison-ci")],
  }),
  choice({
    id: "m81-r3-atropina",
    speaker: "nico",
    prompt: "Si la bradicardia de Roberto produce hipotensión, ¿qué das primero?",
    assesses: [{ concept: "ci-bradicardia", level: 3 }],
    options: [opt("atropina", "Atropina", true, "Bloquea el vago."), opt("bb", "Betabloqueante", false, "Empeora la bradicardia."), opt("amiodarona", "Amiodarona", false, "Es para taquiarritmias.")],
    hints: hints("¿Qué nervio frena?", "El vago.", "¿Qué fármaco lo bloquea?", "Un anticolinérgico."),
    explanation: "Si no responde, marcapasos transitorio.",
    difficulty: 1,
    citations: [ref("harrison-ci")],
  }),
];

/* ---------------- Acto IV: la reperfusión ---------------- */
export const M81_ACTO4: Item[] = [
  decision({
    id: "m81-manejo",
    speaker: "vega",
    prompt: "Roberto: SCACEST inferior con compromiso del VD, 96/60 mmHg, saturación 96 %. ¿Qué indicás mientras llega la hemodinamia?",
    assesses: [
      { concept: "ci-antitromboticos", level: 4 },
      { concept: "ci-iam-vd", level: 4 },
    ],
    options: [
      { id: "antiagregar", label: "Aspirina, inhibidor del P2Y12 y heparina", relevance: "clave", why: "Tratamiento antitrombótico." },
      { id: "volumen", label: "Cristaloides si la presión baja", relevance: "clave", why: "El VD depende de la precarga." },
      { id: "estatina", label: "Estatina de alta intensidad", relevance: "util", why: "Desde el inicio." },
      { id: "nitro", label: "Nitroglicerina para el dolor", relevance: "riesgoso", why: "Baja la precarga: hipotensión grave en el IAM de VD." },
      { id: "o2", label: "Oxígeno a alto flujo", relevance: "innecesario", why: "Satura 96 %: no lo necesita." },
    ],
    hints: hints("¿Qué antitrombóticos van siempre?", "Aspirina, P2Y12 y heparina.", "¿Qué necesita el VD?", "Precarga."),
    explanation: "En el IAM de VD: volumen sí, nitratos no.",
    difficulty: 4,
    citations: [ref("esc-sca"), ref("harrison-ci")],
  }),
  order({
    id: "m81-orden",
    speaker: "nico",
    prompt: "Ordená la secuencia desde que llega Roberto.",
    assesses: [{ concept: "ci-reperfusion", level: 3 }],
    steps: [
      { id: "ecg", label: "ECG en menos de 10 minutos" },
      { id: "dx", label: "Diagnóstico de SCACEST" },
      { id: "aas", label: "Aspirina, P2Y12 y heparina" },
      { id: "hemo", label: "Angioplastia primaria" },
    ],
    hints: hints("¿Qué se hace primero?", "El ECG.", "¿Qué se decide con el ECG?", "El diagnóstico."),
    explanation: "Cada minuto entre el ECG y el balón es músculo.",
    difficulty: 1,
    citations: [ref("esc-sca")],
  }),
];

export const M81_RONDA4: Item[] = [
  choice({
    id: "m81-r4-fibrinolisis",
    speaker: "nico",
    prompt: "Si no hubiera hemodinamia a tiempo, ¿cuáles son contraindicaciones de la fibrinólisis? Marcá todas.",
    assesses: [{ concept: "ci-reperfusion", level: 3 }],
    multiple: true,
    options: [opt("acv-hem", "ACV hemorrágico previo", true, "Contraindicación absoluta."), opt("diseccion", "Sospecha de disección aórtica", true, "Contraindicación absoluta."), opt("sangrado", "Sangrado activo", true, "Contraindicación absoluta."), opt("edad", "Tener 63 años", false, "La edad sola no contraindica.")],
    hints: hints("¿Qué riesgo tiene la fibrinólisis?", "El sangrado.", "¿Dónde es más grave?", "En el cerebro."),
    explanation: "Las contraindicaciones absolutas giran alrededor del sangrado y la disección.",
    difficulty: 2,
    citations: [ref("esc-sca")],
    verify: ["Lista completa de contraindicaciones."],
  }),
  tf({
    id: "m81-r4-tiempo",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En el infarto, tiempo es músculo.",
    answer: true,
    assesses: [{ concept: "ci-necrosis", level: 2 }],
    model: "Verdadero. La necrosis empieza en el subendocardio a los pocos minutos de la oclusion y avanza hacia el epicardio en horas: cuanto antes se reperfunde, mas miocardio se salva.",
    rubric: rubric([pt("subendocardio", "Empieza en el subendocardio.", "subendocardio"), pt("antes", "Cuanto antes, más se salva.", "antes", "se salva")]),
    hints: hints("¿Dónde empieza la necrosis?", "En el subendocardio.", "¿Hacia dónde avanza?", "Hacia el epicardio."),
    explanation: "La frase resume por qué el SCACEST es una carrera contra el reloj.",
    difficulty: 1,
    citations: [ref("robbins-ci")],
  }),
];

/* ---------------- Acto V: qué pasa adentro ---------------- */
export const M81_ACTO5: Item[] = [
  chain({
    id: "m81-cadena-necrosis",
    prompt: "¿Por qué la necrosis empieza en el subendocardio? Armá la cadena.",
    assesses: [{ concept: "ci-necrosis", level: 4 }],
    start: "Oclusión de una arteria epicárdica",
    end: "Necrosis que avanza del subendocardio al epicardio",
    links: [
      { id: "lejos", label: "El subendocardio está al final del recorrido de las arterias que penetran desde el epicardio" },
      { id: "compresion", label: "Es la capa más comprimida en la sístole y la de mayor tensión" },
      { id: "primero", label: "Es la primera en quedarse sin oxígeno y la primera en morir" },
    ],
    traps: [{ id: "epicardio", label: "Empieza en el epicardio porque está más cerca de la arteria tapada", why: "Al revés: la zona más alejada y comprimida es la más vulnerable." }],
    hints: hints("¿De dónde vienen las arterias?", "Del epicardio.", "¿Qué capa queda más lejos?", "El subendocardio."),
    explanation: "El frente de onda de la necrosis explica la urgencia de reperfundir.",
    difficulty: 3,
    citations: [ref("robbins-ci"), ref("guyton-ci")],
  }),
  connect({
    id: "m81-caras",
    prompt: "Uní cada cara del ECG con su arteria habitual.",
    assesses: [{ concept: "ci-ecg-caras", level: 3 }],
    left: [
      { id: "inferior", label: "Inferior (II, III, aVF)" },
      { id: "anterior", label: "Anterior (V1-V4)" },
      { id: "lateral", label: "Lateral (I, aVL, V5-V6)" },
    ],
    right: [
      { id: "cd", label: "Coronaria derecha" },
      { id: "da", label: "Descendente anterior" },
      { id: "cx", label: "Circunfleja" },
    ],
    pairs: [
      ["inferior", "cd"],
      ["anterior", "da"],
      ["lateral", "cx"],
    ],
    hints: hints("¿Qué arteria va por delante?", "La descendente anterior.", "¿Cuál va al costado?", "La circunfleja."),
    explanation: "La anatomía coronaria se lee en el ECG.",
    difficulty: 2,
    citations: [ref("latarjet-ci")],
  }),
];

export const M81_RONDA5: Item[] = [
  choice({
    id: "m81-r5-placa",
    speaker: "sofia",
    prompt: "¿Qué hace vulnerable a una placa?",
    assesses: [{ concept: "ci-placa", level: 2 }],
    options: [opt("fina", "Capa fibrosa fina con núcleo lipídico grande e inflamación", true, "Es la que se rompe."), opt("calcio", "Mucho calcio", false, "La calcificación no define la vulnerabilidad."), opt("estenosis", "Estenosis mayor al 90 %", false, "Muchos infartos ocurren sobre estenosis moderadas.")],
    hints: hints("¿Qué capa se rompe?", "La fibrosa.", "¿Gruesa o fina?", "Es fina."),
    explanation: "El infarto lo hace la placa más inflamada, no necesariamente la más grande.",
    difficulty: 2,
    citations: [ref("robbins-ci")],
  }),
  tf({
    id: "m81-r5-reperfusion-arritmias",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Al reperfundir pueden aparecer arritmias, como el ritmo idioventricular acelerado.",
    answer: true,
    assesses: [{ concept: "ci-complicaciones", level: 3 }],
    model: "Verdadero. La reperfusion produce cambios ionicos bruscos en el miocardio isquemico y pueden aparecer arritmias; el ritmo idioventricular acelerado es frecuente y suele ser benigno, un signo de reperfusion.",
    rubric: rubric([pt("ionicos", "Cambios iónicos.", "ionicos"), pt("benigno", "Suele ser benigno.", "benigno")]),
    hints: hints("¿Qué pasa al volver la sangre?", "Cambios bruscos.", "¿Es grave el ritmo idioventricular?", "Suele ser benigno."),
    explanation: "Arritmias de reperfusión: se vigilan, la mayoría no se trata.",
    difficulty: 3,
    citations: [ref("harrison-ci")],
  }),
];

/* ---------------- Acto VI: la hemodinamia ---------------- */
export const M81_ACTO6: Item[] = [
  choice({
    id: "m81-complicaciones",
    speaker: "vega",
    prompt: "Al tercer día Roberto tiene un soplo holosistólico nuevo y disnea. ¿Qué pensás?",
    assesses: [{ concept: "ci-complicaciones", level: 4 }],
    options: [opt("papilar", "Insuficiencia mitral por rotura o disfunción del músculo papilar", true, "Complicación mecánica de los primeros días."), opt("pericarditis", "Pericarditis", false, "Da frote, no soplo holosistólico."), opt("normal", "Es normal después del stent", false, "Un soplo nuevo nunca es normal.")],
    hints: hints("¿Qué complicaciones aparecen en los primeros días?", "Las mecánicas.", "¿Qué válvula depende de los músculos papilares?", "La mitral."),
    explanation: "Soplo nuevo después de un infarto: ecocardiograma urgente.",
    difficulty: 3,
    citations: [ref("harrison-ci")],
  }),
];

export const M81_RONDA6: Item[] = [
  choice({
    id: "m81-r6-aspirina",
    speaker: "sofia",
    prompt: "¿Por qué el efecto de la aspirina dura toda la vida de la plaqueta?",
    assesses: [{ concept: "ci-antitromboticos", level: 3 }],
    options: [opt("irreversible", "Porque inhibe la COX-1 de forma irreversible y la plaqueta no tiene núcleo para fabricar más", true, "El efecto dura unos 7 a 10 días."), opt("acumula", "Porque se acumula en la sangre", false, "No es por acumulación."), opt("reversible", "Porque se une de forma reversible pero fuerte", false, "La inhibición es irreversible.")],
    hints: hints("¿Cómo inhibe la COX-1?", "Irreversiblemente.", "¿La plaqueta puede fabricar más?", "No tiene núcleo."),
    explanation: "Por eso se suspende días antes de algunas cirugías.",
    difficulty: 2,
    citations: [ref("goodman-ci")],
  }),
  tf({
    id: "m81-r6-dapt",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Después del stent, la doble antiagregación se mantiene habitualmente alrededor de un año.",
    answer: true,
    assesses: [{ concept: "ci-antitromboticos", level: 3 }],
    model: "Verdadero. La aspirina mas un inhibidor del P2Y12 se mantienen en general un año para prevenir la trombosis del stent y nuevos eventos, ajustando segun el riesgo de sangrado; despues sigue la aspirina.",
    rubric: rubric([pt("ano", "Alrededor de un año.", "un año"), pt("stent", "Previene la trombosis del stent.", "trombosis del stent"), pt("sangrado", "Se ajusta al riesgo de sangrado.", "sangrado")]),
    hints: hints("¿Cuántos antiagregantes?", "Son dos.", "¿Por cuánto tiempo?", "Alrededor de un año."),
    explanation: "Suspender antes de tiempo la doble antiagregación aumenta la trombosis del stent.",
    difficulty: 2,
    citations: [ref("esc-sca")],
    verify: ["Duración según riesgo."],
  }),
];

/* ---------------- Acto VII: el alta ---------------- */
export const M81_ACTO7: Item[] = [
  decision({
    id: "m81-alta",
    speaker: "vega",
    prompt: "Roberto se va de alta. ¿Qué le indicás?",
    assesses: [{ concept: "ci-prevencion-secundaria", level: 4 }],
    options: [
      { id: "dapt", label: "Aspirina e inhibidor del P2Y12", relevance: "clave", why: "Doble antiagregación." },
      { id: "estatina", label: "Estatina de alta intensidad", relevance: "clave", why: "Baja el LDL y estabiliza las placas." },
      { id: "fumar", label: "Dejar de fumar con tratamiento", relevance: "clave", why: "Es lo que más reduce el riesgo." },
      { id: "rehab", label: "Rehabilitación cardiovascular", relevance: "util", why: "Mejora la capacidad y reduce eventos." },
      { id: "nada", label: "Nada: con el stent quedó curado", relevance: "riesgoso", why: "La enfermedad aterosclerótica sigue." },
    ],
    hints: hints("¿Qué previene la trombosis del stent?", "La doble antiagregación.", "¿Qué estabiliza las otras placas?", "La estatina."),
    explanation: "La prevención secundaria es para toda la vida.",
    difficulty: 3,
    citations: [ref("esc-sca"), ref("sac-sca")],
  }),
];

export const M81_RONDA7: Item[] = [
  tf({
    id: "m81-r7-rehab",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Después de un infarto conviene hacer reposo absoluto por meses.",
    answer: false,
    assesses: [{ concept: "ci-prevencion-secundaria", level: 3 }],
    model: "Falso. Se indica rehabilitacion cardiovascular con actividad fisica progresiva y supervisada, que mejora la capacidad funcional y reduce eventos y mortalidad.",
    rubric: rubric([pt("rehab", "Rehabilitación cardiovascular.", "rehabilitacion"), pt("actividad", "Actividad física progresiva.", "actividad fisica")]),
    hints: hints("¿Reposo o movimiento?", "Movimiento.", "¿Cómo?", "Supervisado y progresivo."),
    explanation: "La rehabilitación cardiovascular es tratamiento, no un extra.",
    difficulty: 1,
    citations: [ref("sac-sca")],
  }),
  free({
    id: "m81-r7-ldl",
    speaker: "nico",
    prompt: "¿Por qué Roberto toma estatina de alta intensidad aunque su LDL sea «normal»?",
    assesses: [{ concept: "ci-prevencion-secundaria", level: 4 }],
    model: "Porque ya tuvo un infarto: su riesgo es muy alto y la meta de LDL es mucho mas baja que la de la poblacion general. Ademas la estatina estabiliza las placas y reduce nuevos eventos aunque el LDL de partida sea normal.",
    rubric: rubric([pt("riesgo", "Riesgo muy alto: meta más baja.", "muy alto", "meta"), pt("estabiliza", "Estabiliza las placas.", "estabiliza")]),
    hints: hints("¿Qué riesgo tiene después de un infarto?", "Muy alto.", "¿La meta es la misma que en sanos?", "No: es más baja."),
    explanation: "En prevención secundaria el LDL «normal» no alcanza.",
    difficulty: 3,
    citations: [ref("esc-sca")],
    verify: ["Meta de LDL vigente."],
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

export const M81_MESA: Item[] = [
  mesa("m81-o-sca", "Definime síndrome coronario agudo e infarto, y cómo los diferenciás.", "ci-sca",
    "El sindrome coronario agudo es la isquemia miocardica aguda por una placa complicada. Incluye la angina inestable, con troponina normal, el infarto sin elevacion del ST, con troponina elevada, y el infarto con elevacion del ST, por oclusion aguda. Infarto es lesion miocardica con troponina por encima del percentil 99 mas evidencia de isquemia.",
    [pt("espectro", "Espectro del SCA.", "angina inestable"), pt("troponina", "Troponina.", "troponina"), pt("st", "Elevación del ST.", "elevacion del st"), pt("percentil", "Percentil 99.", "percentil 99")], "def-universal"),
  mesa("m81-o-fisio", "Contame la fisiopatología del infarto con elevación del ST.", "ci-placa",
    "Una placa vulnerable, con capa fibrosa fina e inflamacion, se rompe o erosiona; se expone material trombogenico, se activan las plaquetas y se forma un trombo que ocluye la arteria. La necrosis empieza en el subendocardio y avanza hacia el epicardio: tiempo es musculo.",
    [pt("placa", "Placa vulnerable.", "vulnerable"), pt("trombo", "Trombo oclusivo.", "trombo"), pt("subendocardio", "Del subendocardio al epicardio.", "subendocardio"), pt("tiempo", "Tiempo es músculo.", "tiempo es musculo")], "robbins-ci"),
  mesa("m81-o-ecg", "¿Cómo localizás un infarto en el ECG y qué buscás en uno inferior?", "ci-ecg-caras",
    "Inferior en II, III y aVF, en general coronaria derecha; anterior en V1 a V4, descendente anterior; lateral en I, aVL, V5 y V6, circunfleja. En el inferior busco el compromiso del ventriculo derecho con derivaciones derechas como V4R, y bradicardia o bloqueo AV.",
    [pt("inferior", "Inferior y coronaria derecha.", "coronaria derecha"), pt("anterior", "Anterior y descendente anterior.", "descendente anterior"), pt("v4r", "V4R.", "v4r"), pt("bloqueo", "Bradicardia o bloqueo.", "bloqueo")], "harrison-ci"),
  mesa("m81-o-tto", "Contame el tratamiento inicial de un SCACEST.", "ci-reperfusion",
    "Reperfusion lo antes posible: angioplastia primaria si llega a tiempo, o fibrinolisis sin contraindicaciones. Aspirina, inhibidor del P2Y12 y heparina; estatina de alta intensidad; oxigeno solo si hay hipoxemia; nitratos para el dolor salvo hipotension o infarto de ventriculo derecho.",
    [pt("angioplastia", "Angioplastia o fibrinólisis.", "angioplastia"), pt("antitromboticos", "Aspirina, P2Y12 y heparina.", "p2y12", "heparina"), pt("oxigeno", "Oxígeno solo con hipoxemia.", "hipoxemia"), pt("nitratos", "Nitratos con precaución.", "nitratos")], "esc-sca"),
  mesa("m81-o-vd", "¿Qué es el infarto de ventrículo derecho y por qué cambia el tratamiento?", "ci-iam-vd",
    "Es el compromiso del ventriculo derecho, en general por oclusion proximal de la coronaria derecha en un infarto inferior. El VD isquemico depende de la precarga: da hipotension, yugulares ingurgitadas y pulmones limpios. Se trata con volumen y reperfusion, y se evitan los nitratos y los diureticos porque bajan la precarga.",
    [pt("cd", "Coronaria derecha proximal.", "coronaria derecha"), pt("precarga", "Depende de la precarga.", "precarga"), pt("triada", "Tríada.", "yugulares", "pulmones limpios"), pt("evitar", "Evitar nitratos.", "nitratos")], "harrison-ci"),
  mesa("m81-o-integracion", "Integrá: ¿qué une a Raúl, María y Roberto?", "ci-prevencion-secundaria",
    "Los tres tienen factores de riesgo cardiovascular: Raul hipertension, Maria diabetes y Roberto ambas mas el tabaco. Esos factores dañan el endotelio y aceleran la aterosclerosis, que en Roberto termino en un infarto. La prevencion es la misma: controlar la presion, la glucemia y el LDL, dejar de fumar y hacer actividad fisica.",
    [pt("riesgo", "Factores de riesgo compartidos.", "factores de riesgo"), pt("endotelio", "Daño endotelial y aterosclerosis.", "aterosclerosis"), pt("raul-maria", "Raúl y María.", "raul", "maria"), pt("prevencion", "Prevención común.", "dejar de fumar")], "sac-sca"),
];
