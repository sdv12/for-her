import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 15.1 (Carmen, 68 años): ACV isquémico cardioembólico de la cerebral media izquierda por fibrilación auricular sin anticoagular. */

/* ---------------- Acto I: el llamado ---------------- */
export const M151_ACTO1: Item[] = [
  free({
    id: "m151-def",
    speaker: "vega",
    prompt: "¿Qué es un accidente cerebrovascular?",
    assesses: [{ concept: "acv-definicion", level: 2 }],
    model: "Es un deficit neurologico focal de comienzo brusco por una alteracion vascular del encefalo. Puede ser isquemico, el mas frecuente, por oclusion de una arteria, o hemorragico, por ruptura de un vaso.",
    rubric: rubric([pt("focal", "Déficit neurológico focal brusco.", "focal", "brusco", "subito"), pt("isquemico", "Isquémico.", "isquemic"), pt("hemorragico", "Hemorrágico.", "hemorragic")]),
    hints: hints("¿Cómo empieza?", "De golpe.", "¿Qué dos tipos hay?", "Isquémico y hemorrágico."),
    explanation: "Brusco y focal: las dos palabras que lo definen.",
    difficulty: 1,
    citations: [ref("harrison-acv")],
  }),
  free({
    id: "m151-reconocer",
    speaker: "nico",
    prompt: "A las 10:15, mientras cocinaba, a Carmen se le cayó la taza; no mueve el brazo derecho, tiene la boca torcida y no le salen las palabras. Llega a las 11:00. ¿Qué pensás y qué hacés primero?",
    assesses: [{ concept: "acv-reconocimiento", level: 4 }],
    model: "Pienso en un ACV de la cerebral media izquierda: hemiparesia derecha faciobraquial con afasia. Activo el codigo ACV: registro la hora de inicio, las 10:15, mido la glucemia capilar para descartar una hipoglucemia y la llevo a tomografia sin contraste de inmediato, porque esta dentro de la ventana para reperfundir.",
    rubric: rubric(
      [pt("acv", "ACV.", "\\bacv\\b", "cerebrovascular"), pt("hora", "Hora de inicio.", "hora", "10:15"), pt("glucemia", "Glucemia capilar.", "glucemia"), pt("tomografia", "Tomografía inmediata.", "tomografia")],
      [pt("media", "Territorio de la cerebral media izquierda.", "cerebral media")],
    ),
    hints: hints("¿Qué dato define si se puede trombolisar?", "La hora de inicio.", "¿Qué imitador se descarta en un minuto?", "La hipoglucemia."),
    explanation: "Hora, glucemia, tomografía: en ese orden y sin demoras.",
    difficulty: 2,
    citations: [ref("aha-acv")],
  }),
  chain({
    id: "m151-cadena-territorio",
    prompt: "¿Por qué Carmen no mueve el brazo derecho y no puede hablar? Armá la cadena.",
    assesses: [{ concept: "acv-anatomia", level: 3 }],
    start: "Un émbolo entra en la carótida interna izquierda",
    end: "Hemiparesia derecha de predominio faciobraquial y afasia",
    links: [
      { id: "media", label: "Sigue el flujo hacia la arteria cerebral media izquierda y la ocluye" },
      { id: "motora", label: "Se queda sin sangre la corteza motora de la cara y el brazo, en la convexidad" },
      { id: "broca", label: "También el área del lenguaje del hemisferio dominante" },
      { id: "decusacion", label: "La vía piramidal cruza en el bulbo: el déficit es del lado opuesto" },
    ],
    traps: [{ id: "derecha", label: "La lesión está en el hemisferio derecho porque el brazo afectado es el derecho", why: "La vía piramidal se decusa: un brazo derecho débil es un hemisferio izquierdo." }],
    hints: hints("¿Qué arteria irriga la convexidad?", "La cerebral media.", "¿Dónde cruza la vía piramidal?", "En el bulbo."),
    explanation: "Cara y brazo más que pierna, con afasia: cerebral media izquierda.",
    difficulty: 3,
    citations: [ref("latarjet-acv")],
  }),
];

export const M151_RONDA1: Item[] = [
  connect({
    id: "m151-r1-territorios",
    speaker: "nico",
    prompt: "Uní cada arteria con su cuadro típico.",
    assesses: [{ concept: "acv-anatomia", level: 2 }],
    left: [
      { id: "media", label: "Cerebral media izquierda" },
      { id: "anterior", label: "Cerebral anterior derecha" },
      { id: "posterior", label: "Cerebral posterior izquierda" },
      { id: "basilar", label: "Vertebrobasilar" },
    ],
    right: [
      { id: "afasia", label: "Hemiparesia derecha faciobraquial con afasia" },
      { id: "pierna", label: "Paresia de la pierna izquierda" },
      { id: "hemianopsia", label: "Hemianopsia homónima derecha" },
      { id: "vertigo", label: "Vértigo, diplopía, disartria y ataxia" },
    ],
    pairs: [
      ["media", "afasia"],
      ["anterior", "pierna"],
      ["posterior", "hemianopsia"],
      ["basilar", "vertigo"],
    ],
    hints: hints("¿Qué irriga la cara medial del hemisferio?", "La cerebral anterior: la pierna.", "¿Qué lóbulo irriga la posterior?", "El occipital."),
    explanation: "El homúnculo explica por qué la media afecta cara y brazo y la anterior, la pierna.",
    difficulty: 2,
    citations: [ref("latarjet-acv"), ref("argente-acv")],
  }),
  choice({
    id: "m151-r1-imitadores",
    speaker: "nico",
    prompt: "¿Qué cuadros pueden imitar un ACV? Marcá todos.",
    assesses: [{ concept: "acv-reconocimiento", level: 3 }],
    multiple: true,
    options: [
      opt("hipoglucemia", "Hipoglucemia", true, "Puede dar un déficit focal: se descarta con la glucemia capilar."),
      opt("postictal", "Parálisis posterior a una convulsión (Todd)", true, "Déficit transitorio después de una crisis."),
      opt("migrana", "Migraña con aura", true, "Síntomas que se extienden de a poco."),
      opt("tumor", "Tumor o hematoma subdural", true, "Suelen ser más progresivos, pero a veces se presentan bruscos."),
      opt("hta", "Una presión de 178/96", false, "No imita un ACV: es frecuente que suba como respuesta."),
    ],
    hints: hints("¿Qué se mide en un minuto?", "La glucemia.", "¿Qué pasa después de una convulsión?", "Puede quedar una paresia transitoria."),
    explanation: "Por eso la glucemia es parte del código ACV.",
    difficulty: 2,
    citations: [ref("aha-acv")],
  }),
];

/* ---------------- Acto II: la tomografía ---------------- */
export const M151_ACTO2: Item[] = [
  decision({
    id: "m151-estudios",
    speaker: "sofia",
    prompt: "Carmen llega a las 11:00. ¿Qué pedís ya?",
    assesses: [{ concept: "acv-imagen", level: 3 }],
    options: [
      { id: "glucemia", label: "Glucemia capilar", relevance: "clave", why: "Descarta la hipoglucemia en un minuto." },
      { id: "tc", label: "Tomografía de cerebro sin contraste", relevance: "clave", why: "Descarta la hemorragia." },
      { id: "angio", label: "Angiotomografía de vasos del cuello y del cerebro", relevance: "clave", why: "Busca una oclusión de gran vaso para trombectomía." },
      { id: "lab", label: "Hemograma, coagulograma, función renal y ECG", relevance: "util", why: "Se piden, pero no deben demorar la trombolisis." },
      { id: "pl", label: "Punción lumbar", relevance: "riesgoso", why: "No aporta y contraindica la trombolisis." },
    ],
    hints: hints("¿Qué hay que descartar antes de trombolisar?", "La hemorragia.", "¿Cómo se ve si hay un gran vaso ocluido?", "Con la angiotomografía."),
    explanation: "Cada minuto sin reperfusión mueren millones de neuronas.",
    difficulty: 2,
    citations: [ref("aha-acv")],
  }),
  free({
    id: "m151-tc",
    speaker: "vega",
    prompt: "¿Por qué la primera imagen es una tomografía sin contraste y no una resonancia?",
    assesses: [{ concept: "acv-imagen", level: 3 }],
    model: "Porque es rapida y esta disponible, y lo que necesito saber primero es si hay sangre, que la tomografia muestra muy bien. Si no hay hemorragia y estoy en ventana, puedo trombolisar. El infarto puede no verse en las primeras horas, pero eso no cambia la conducta. La resonancia ve antes el infarto pero no debe demorar el tratamiento.",
    rubric: rubric([
      pt("rapida", "Rápida y disponible.", "rapida", "disponible"),
      pt("sangre", "Descarta la hemorragia.", "sangre", "hemorragia"),
      pt("temprano", "El infarto puede no verse temprano.", "no verse", "primeras horas"),
    ]),
    hints: hints("¿Qué pregunta responde la tomografía?", "Si hay sangre.", "¿Se ve el infarto en la primera hora?", "Muchas veces no."),
    explanation: "Una tomografía normal en la primera hora es lo esperable en un isquémico.",
    difficulty: 2,
    citations: [ref("aha-acv")],
  }),
];

export const M151_RONDA2: Item[] = [
  choice({
    id: "m151-r2-tipos",
    speaker: "sofia",
    prompt: "¿Qué proporción aproximada de los ACV son isquémicos?",
    assesses: [{ concept: "acv-definicion", level: 1 }],
    options: [
      opt("80", "Alrededor del 80 a 85 %", true, "La gran mayoría."),
      opt("50", "La mitad", false, "Los hemorrágicos son la minoría."),
      opt("20", "Alrededor del 20 %", false, "Esa es la proporción de los hemorrágicos."),
    ],
    hints: hints("¿Cuál es más frecuente?", "El isquémico.", "¿Cuántos de cada diez?", "Unos ocho."),
    explanation: "Por eso el código ACV se arma pensando en reperfundir.",
    difficulty: 1,
    citations: [ref("harrison-acv")],
  }),
  tf({
    id: "m151-r2-tc-normal",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si la tomografía de la primera hora es normal, Carmen no tiene un ACV.",
    answer: false,
    assesses: [{ concept: "acv-imagen", level: 3 }],
    model: "Falso. En las primeras horas el infarto isquemico muchas veces no se ve en la tomografia. Una tomografia sin sangre con un deficit focal brusco es justamente la situacion en la que se trombolisa.",
    rubric: rubric([pt("no-se-ve", "El infarto temprano no se ve.", "no se ve", "primeras horas"), pt("trombolisa", "Sin sangre, se trombolisa.", "trombolis")]),
    hints: hints("¿Cuándo se hace visible el infarto en la tomografía?", "Después de varias horas.", "¿Qué buscabas en realidad?", "Sangre."),
    explanation: "La tomografía del ACV agudo sirve para descartar, no para confirmar.",
    difficulty: 2,
    citations: [ref("aha-acv")],
  }),
];

/* ---------------- Acto III: la reperfusión ---------------- */
export const M151_ACTO3: Item[] = [
  decision({
    id: "m151-reperfusion",
    speaker: "vega",
    prompt: "11:25. Tomografía sin sangre. Angiotomografía: oclusión del primer segmento de la cerebral media izquierda. Presión 178/96, glucemia 128, NIHSS 14. ¿Qué hacés?",
    assesses: [{ concept: "acv-trombolisis", level: 4 }],
    options: [
      { id: "trombolisis", label: "Trombolisis intravenosa", relevance: "clave", why: "Está a 1 hora y 10 minutos del inicio, sin sangre y sin contraindicaciones." },
      { id: "trombectomia", label: "Trombectomía mecánica", relevance: "clave", why: "Hay oclusión de un gran vaso." },
      { id: "presion", label: "Mantener la presión por debajo de 185/110 y luego de 180/105", relevance: "clave", why: "Reduce el riesgo de sangrado con el trombolítico." },
      { id: "heparina", label: "Heparina en dosis plenas", relevance: "riesgoso", why: "Aumenta el sangrado y no mejora el pronóstico en la fase aguda." },
      { id: "rmn", label: "Esperar una resonancia para confirmar", relevance: "riesgoso", why: "Demora la reperfusión: el tiempo es cerebro." },
    ],
    hints: hints("¿Cuánto tiempo pasó?", "Algo más de una hora.", "¿Qué se hace con un gran vaso ocluido?", "Trombectomía."),
    explanation: "Trombolisis y trombectomía se suman, no compiten.",
    difficulty: 3,
    citations: [ref("aha-acv")],
    verify: ["Ventanas y criterios vigentes."],
  }),
  free({
    id: "m151-penumbra",
    speaker: "sofia",
    prompt: "¿Qué significa «tiempo es cerebro»?",
    assesses: [{ concept: "acv-penumbra", level: 3 }],
    model: "Que alrededor del nucleo del infarto, que muere enseguida, hay una penumbra de tejido que no funciona pero sigue vivo gracias a colaterales. Esa penumbra se va perdiendo minuto a minuto; si se reperfunde a tiempo se salva y el paciente recupera funcion.",
    rubric: rubric([
      pt("nucleo", "Núcleo que muere.", "nucleo"),
      pt("penumbra", "Penumbra viable.", "penumbra"),
      pt("reperfundir", "Se salva si se reperfunde a tiempo.", "reperfund", "a tiempo"),
    ]),
    hints: hints("¿Todo el territorio muere a la vez?", "No, de a poco.", "¿Cómo se llama lo que se puede salvar?", "La penumbra."),
    explanation: "Tratamos la penumbra, no el núcleo.",
    difficulty: 2,
    citations: [ref("harrison-acv")],
  }),
];

export const M151_RONDA3: Item[] = [
  choice({
    id: "m151-r3-contraindicaciones",
    speaker: "nico",
    prompt: "¿Qué contraindica la trombolisis? Marcá todas.",
    assesses: [{ concept: "acv-trombolisis", level: 3 }],
    multiple: true,
    options: [
      opt("sangre", "Hemorragia en la tomografía", true, "La principal."),
      opt("presion", "Presión que no baja de 185/110", true, "Aumenta el sangrado."),
      opt("anticoagulada", "Anticoagulación efectiva actual", true, "Riesgo de sangrado."),
      opt("cirugia", "Cirugía mayor o sangrado grave reciente", true, "Riesgo de sangrado."),
      opt("edad", "Tener más de 65 años", false, "La edad sola no contraindica."),
    ],
    hints: hints("¿Qué riesgo tiene el trombolítico?", "El sangrado.", "¿La edad sola contraindica?", "No, la edad sola no."),
    explanation: "Las contraindicaciones son casi todas riesgos de sangrado.",
    difficulty: 2,
    citations: [ref("aha-acv"), ref("goodman-acv")],
    verify: ["Lista de contraindicaciones vigente."],
  }),
  tf({
    id: "m151-r3-trombectomia",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En pacientes seleccionados con oclusión de un gran vaso, la trombectomía puede hacerse hasta 24 horas después del inicio.",
    answer: true,
    assesses: [{ concept: "acv-trombolisis", level: 3 }],
    model: "Verdadero. Hasta 6 horas se indica en la oclusion de un gran vaso, y entre 6 y 24 horas en pacientes seleccionados por imagenes que muestran un nucleo chico con mucha penumbra. Por eso un paciente fuera de la ventana de trombolisis no queda sin opciones.",
    rubric: rubric([pt("6", "Hasta 6 horas en general.", "6 horas"), pt("seleccionados", "Hasta 24 en seleccionados por imagen.", "seleccionad", "24")], [pt("penumbra", "Núcleo chico con penumbra.", "penumbra")]),
    hints: hints("¿Qué decide la ventana tardía?", "La imagen.", "¿Qué tiene que haber?", "Penumbra para salvar."),
    explanation: "La ventana tardía depende de la imagen, no solo del reloj.",
    difficulty: 3,
    citations: [ref("aha-acv")],
    verify: ["Criterios de selección vigentes."],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M151_ACTO4: Item[] = [
  chain({
    id: "m151-cadena-fa",
    prompt: "¿Cómo la fibrilación auricular de Carmen terminó en la cerebral media? Armá la cadena.",
    assesses: [{ concept: "acv-causas", level: 4 }],
    start: "Fibrilación auricular sin anticoagulación",
    end: "Émbolo que ocluye la cerebral media",
    links: [
      { id: "contraccion", label: "La aurícula no se contrae de forma eficaz" },
      { id: "estasis", label: "La sangre se estanca en la orejuela izquierda" },
      { id: "trombo", label: "Se forma un trombo" },
      { id: "embolo", label: "Un fragmento sale por la aorta hacia la carótida" },
    ],
    traps: [{ id: "placa", label: "La fibrilación rompe una placa de la carótida", why: "La fibrilación forma trombos en la aurícula; la placa carotídea es otro mecanismo (aterotrombótico)." }],
    hints: hints("¿Qué cámara deja de contraerse?", "La aurícula.", "¿Dónde se estanca la sangre?", "En la orejuela."),
    explanation: "Tríada de Virchow en la aurícula: estasis.",
    difficulty: 3,
    citations: [ref("esc-fa"), ref("harrison-acv")],
  }),
  free({
    id: "m151-isquemia",
    speaker: "vega",
    prompt: "¿Qué le pasa a una neurona sin flujo sanguíneo?",
    assesses: [{ concept: "acv-penumbra", level: 4 }],
    model: "Se queda sin oxigeno y glucosa y en minutos sin ATP. Falla la bomba sodio-potasio, la celula se despolariza y se edematiza, entra calcio y se libera glutamato, que sobreestimula a las vecinas: excitotoxicidad. El calcio activa enzimas que destruyen la celula y aparecen radicales libres.",
    rubric: rubric([
      pt("atp", "Sin ATP.", "atp"),
      pt("bomba", "Falla la bomba sodio-potasio.", "bomba", "sodio-potasio"),
      pt("glutamato", "Glutamato y excitotoxicidad.", "glutamato", "excitotox"),
    ], [pt("calcio", "Entrada de calcio.", "calcio")]),
    hints: hints("¿Qué energía depende del oxígeno?", "El ATP.", "¿Qué neurotransmisor se libera de más?", "El glutamato."),
    explanation: "El cerebro no tiene reservas: por eso los minutos cuentan.",
    difficulty: 3,
    citations: [ref("guyton-acv")],
  }),
];

export const M151_RONDA4: Item[] = [
  order({
    id: "m151-r4-cascada",
    speaker: "sofia",
    prompt: "Ordená la cascada isquémica.",
    assesses: [{ concept: "acv-penumbra", level: 2 }],
    steps: [
      { id: "flujo", label: "Cae el flujo sanguíneo cerebral" },
      { id: "atp", label: "Se agota el ATP" },
      { id: "bomba", label: "Falla la bomba sodio-potasio y la célula se despolariza" },
      { id: "glutamato", label: "Se libera glutamato y entra calcio" },
      { id: "muerte", label: "Muerte neuronal" },
    ],
    hints: hints("¿Qué falla primero?", "El flujo.", "¿Qué se agota después?", "La energía."),
    explanation: "Cada paso es un blanco que se estudió para proteger la neurona.",
    difficulty: 2,
    citations: [ref("guyton-acv")],
  }),
  connect({
    id: "m151-r4-causas",
    speaker: "sofia",
    prompt: "Uní cada causa con su mecanismo.",
    assesses: [{ concept: "acv-causas", level: 3 }],
    left: [
      { id: "fa", label: "Fibrilación auricular" },
      { id: "carotida", label: "Estenosis carotídea" },
      { id: "lacunar", label: "Hipertensión crónica con lipohialinosis" },
      { id: "diseccion", label: "Disección arterial en un joven" },
    ],
    right: [
      { id: "cardioembolico", label: "Cardioembólico" },
      { id: "aterotrombotico", label: "Aterotrombótico de gran vaso" },
      { id: "pequeno", label: "Infarto lacunar de pequeño vaso" },
      { id: "otra", label: "Otra causa determinada" },
    ],
    pairs: [
      ["fa", "cardioembolico"],
      ["carotida", "aterotrombotico"],
      ["lacunar", "pequeno"],
      ["diseccion", "otra"],
    ],
    hints: hints("¿Qué causa daña las arterias perforantes?", "La hipertensión.", "¿Qué causa en un joven tras un movimiento brusco de cuello?", "La disección."),
    explanation: "La causa define la prevención secundaria.",
    difficulty: 2,
    citations: [ref("harrison-acv")],
  }),
];

/* ---------------- Acto V: las otras caras ---------------- */
export const M151_ACTO5: Item[] = [
  free({
    id: "m151-ait",
    speaker: "nico",
    prompt: "La hermana de Carmen tuvo hace un mes 20 minutos de debilidad en la mano izquierda que se le pasaron solos. No consultó. ¿Qué fue y qué debería haber hecho?",
    assesses: [{ concept: "acv-ait", level: 4 }],
    model: "Un accidente isquemico transitorio: un deficit focal que se resuelve en minutos sin infarto en las imagenes. Es una alarma, porque el riesgo de ACV es alto en los dias siguientes. Tendria que haber consultado de urgencia para estudiarla con imagen, vasos del cuello, ECG y busqueda de fibrilacion auricular, e iniciar prevencion secundaria.",
    rubric: rubric([
      pt("ait", "Accidente isquémico transitorio.", "transitorio", "\\bait\\b"),
      pt("riesgo", "Alto riesgo de ACV en los días siguientes.", "riesgo", "alarma"),
      pt("estudio", "Estudio urgente.", "urgencia", "urgente", "estudiar"),
    ], [pt("prevencion", "Prevención secundaria.", "prevencion")]),
    hints: hints("¿Que se pase quiere decir que no fue nada?", "No, es una alarma.", "¿Cuándo es más alto el riesgo?", "En los primeros días."),
    explanation: "El AIT es la oportunidad de evitar el ACV.",
    difficulty: 3,
    citations: [ref("aha-acv")],
  }),
  decision({
    id: "m151-hemorragico",
    speaker: "sofia",
    prompt: "En la cama de al lado: hombre de 70 años, hipertenso, anticoagulado con warfarina, con cefalea brusca, vómitos y hemiparesia. Tomografía: hematoma en el putamen. ¿Qué hacés?",
    assesses: [{ concept: "acv-hemorragico", level: 4 }],
    options: [
      { id: "revertir", label: "Revertir la anticoagulación", relevance: "clave", why: "Evita que el hematoma crezca." },
      { id: "presion", label: "Bajar la presión en forma controlada", relevance: "clave", why: "Reduce el crecimiento del hematoma." },
      { id: "neurocirugia", label: "Consultar a neurocirugía", relevance: "util", why: "Algunos hematomas, como los cerebelosos grandes, se operan." },
      { id: "trombolisis", label: "Trombolisis", relevance: "riesgoso", why: "Está contraindicada: es una hemorragia." },
    ],
    hints: hints("¿Qué lo hace sangrar más?", "La warfarina.", "¿Qué se le hace a la presión?", "Se baja."),
    explanation: "Revertir, bajar la presión y evaluar cirugía.",
    difficulty: 3,
    citations: [ref("harrison-acv")],
    verify: ["Metas de presión y agentes de reversión vigentes."],
  }),
];

export const M151_RONDA5: Item[] = [
  choice({
    id: "m151-r5-putamen",
    speaker: "nico",
    prompt: "¿Dónde es más típica la hemorragia por hipertensión crónica?",
    assesses: [{ concept: "acv-hemorragico", level: 2 }],
    options: [
      opt("profundas", "En estructuras profundas: putamen, tálamo, protuberancia y cerebelo", true, "Las irrigan arterias perforantes dañadas por la hipertensión."),
      opt("lobar", "En la corteza de los lóbulos, en personas mayores sin hipertensión", false, "Esa es la típica de la angiopatía amiloide."),
      opt("subaracnoidea", "En el espacio subaracnoideo", false, "Esa suele deberse a un aneurisma."),
    ],
    hints: hints("¿Qué arterias daña la hipertensión?", "Las perforantes.", "¿Dónde están?", "En lo profundo."),
    explanation: "La localización orienta la causa.",
    difficulty: 2,
    citations: [ref("harrison-acv")],
  }),
  tf({
    id: "m151-r5-hsa",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Ante una cefalea brusca, «la peor de la vida», con tomografía normal, se hace una punción lumbar.",
    answer: true,
    assesses: [{ concept: "acv-hemorragico", level: 3 }],
    model: "Verdadero. Es la presentacion de una hemorragia subaracnoidea. La tomografia la detecta muy bien en las primeras horas, pero si es normal y la sospecha sigue, la puncion lumbar busca sangre o xantocromia en el liquido.",
    rubric: rubric([pt("hsa", "Hemorragia subaracnoidea.", "subaracnoidea"), pt("puncion", "Punción lumbar si la TC es normal.", "puncion", "xantocromia")]),
    hints: hints("¿Qué causa esa cefalea?", "Una hemorragia subaracnoidea.", "¿Qué se busca en el líquido?", "Sangre o xantocromía."),
    explanation: "Una tomografía normal no alcanza para descartarla si la clínica es típica.",
    difficulty: 2,
    citations: [ref("harrison-acv")],
  }),
];

/* ---------------- Acto VI: la unidad de ACV ---------------- */
export const M151_ACTO6: Item[] = [
  free({
    id: "m151-unidad",
    speaker: "sofia",
    prompt: "Carmen mejoró: NIHSS 4. ¿Qué cuidados tiene en la unidad de ACV?",
    assesses: [{ concept: "acv-unidad", level: 3 }],
    model: "Evaluar la deglucion antes de darle comida o pastillas por boca para evitar una neumonia aspirativa, controlar la glucemia, la temperatura y la saturacion, prevenir la trombosis venosa, movilizarla temprano y empezar la rehabilitacion con kinesiologia y fonoaudiologia.",
    rubric: rubric([
      pt("deglucion", "Evaluar la deglución.", "deglucion", "disfagia"),
      pt("controles", "Glucemia, temperatura y saturación.", "glucemia", "temperatura", "fiebre"),
      pt("rehabilitacion", "Movilización y rehabilitación.", "rehabilitacion", "moviliz"),
    ], [pt("tvp", "Prevenir la trombosis venosa.", "trombosis")]),
    hints: hints("¿Qué pasa si come con disfagia?", "Se aspira.", "¿Cuándo empieza la rehabilitación?", "Temprano."),
    explanation: "La unidad de ACV salva vidas con cuidados simples.",
    difficulty: 2,
    citations: [ref("aha-acv")],
  }),
];

export const M151_RONDA6: Item[] = [
  choice({
    id: "m151-r6-cha2ds2",
    speaker: "sofia",
    prompt: "Carmen: 68 años, mujer, hipertensa y ahora con un ACV. ¿Cuál es su CHA2DS2-VASc?",
    assesses: [{ concept: "acv-anticoagulacion", level: 3 }],
    options: [
      opt("5", "5: hipertensión 1, edad de 65 a 74 años 1, sexo femenino 1 y ACV 2", true, "Riesgo alto: se anticoagula."),
      opt("3", "3: hipertensión, edad y ACV", false, "El ACV suma 2 y el sexo femenino 1."),
      opt("2", "2: solo el ACV", false, "Faltan la hipertensión, la edad y el sexo."),
    ],
    hints: hints("¿Cuánto suma el ACV?", "Dos puntos.", "¿Suma el sexo femenino?", "Sí, un punto."),
    explanation: "Con un ACV previo, el puntaje ya es alto.",
    difficulty: 2,
    citations: [ref("esc-fa")],
  }),
  tf({
    id: "m151-r6-aspirina",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En la fibrilación auricular, la aspirina previene los ACV igual que un anticoagulante.",
    answer: false,
    assesses: [{ concept: "acv-anticoagulacion", level: 3 }],
    model: "Falso. Los trombos de la auricula se forman por estasis y son ricos en fibrina; la aspirina casi no los previene y sangra parecido. Para prevenir el ACV en la fibrilacion auricular se anticoagula, de preferencia con un anticoagulante oral directo.",
    rubric: rubric([pt("fibrina", "Trombos de estasis, ricos en fibrina.", "fibrina", "estasis"), pt("anticoagula", "Se anticoagula.", "anticoag")], [pt("directo", "Anticoagulante oral directo.", "directo", "apixaban", "rivaroxaban")]),
    hints: hints("¿De qué está hecho el trombo de la aurícula?", "Sobre todo de fibrina.", "¿Qué fármaco actúa sobre la fibrina?", "El anticoagulante."),
    explanation: "Antiagregar para las arterias, anticoagular para la aurícula.",
    difficulty: 2,
    citations: [ref("esc-fa")],
  }),
];

/* ---------------- Acto VII: el alta ---------------- */
export const M151_ACTO7: Item[] = [
  free({
    id: "m151-prevencion",
    speaker: "vega",
    prompt: "¿Qué prevención secundaria le indicás a Carmen?",
    assesses: [{ concept: "acv-prevencion", level: 4 }],
    model: "Anticoagulacion por la fibrilacion auricular, de preferencia con un anticoagulante oral directo, empezada unos dias despues segun el tamano del infarto. Control estricto de la presion, estatina, actividad fisica y alimentacion saludable, y rehabilitacion. Le enseno a la familia a reconocer los signos de un nuevo ACV y a llamar enseguida.",
    rubric: rubric([
      pt("anticoagulacion", "Anticoagulación.", "anticoag"),
      pt("presion", "Control de la presión.", "presion"),
      pt("estatina", "Estatina.", "estatina"),
    ], [pt("signos", "Reconocer los signos y llamar.", "signos", "llamar")]),
    hints: hints("¿Qué causó el ACV?", "La fibrilación auricular.", "¿Cuál es el factor de riesgo más importante?", "La presión."),
    explanation: "La prevención secundaria se elige según la causa.",
    difficulty: 3,
    citations: [ref("esc-fa"), ref("aha-acv")],
    verify: ["Momento de inicio de la anticoagulación tras el ACV."],
  }),
];

export const M151_RONDA7: Item[] = [
  choice({
    id: "m151-r7-factores",
    speaker: "nico",
    prompt: "¿Qué factores de riesgo de ACV se pueden modificar? Marcá todos.",
    assesses: [{ concept: "acv-prevencion", level: 2 }],
    multiple: true,
    options: [
      opt("hta", "Hipertensión", true, "El más importante."),
      opt("tabaco", "Tabaco", true, "Duplica el riesgo."),
      opt("fa", "Fibrilación auricular sin anticoagular", true, "Se previene anticoagulando."),
      opt("diabetes", "Diabetes y dislipemia", true, "Aceleran la aterosclerosis."),
      opt("edad", "Edad", false, "No se modifica."),
    ],
    hints: hints("¿Cuál es el principal?", "La hipertensión.", "¿Cuál no se puede cambiar?", "La edad."),
    explanation: "La mayoría de los ACV se asocian a factores modificables.",
    difficulty: 1,
    citations: [ref("harrison-acv")],
  }),
  tf({
    id: "m151-r7-directos",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Los anticoagulantes orales directos no necesitan controles de RIN, pero sí ajustar la dosis según la función renal.",
    answer: true,
    assesses: [{ concept: "acv-anticoagulacion", level: 2 }],
    model: "Verdadero. Tienen efecto predecible y no se controlan con el RIN, a diferencia de la warfarina. Se eliminan en parte por el rinon, asi que se ajusta la dosis segun la funcion renal, la edad y el peso.",
    rubric: rubric([pt("rin", "No necesitan RIN.", "rin", "warfarina"), pt("renal", "Ajuste renal.", "renal", "rinon")]),
    hints: hints("¿Cuál necesita RIN?", "La warfarina.", "¿Qué órgano los elimina?", "El riñón, en parte."),
    explanation: "Más simples, pero no sin cuidados.",
    difficulty: 2,
    citations: [ref("goodman-acv")],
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

export const M151_MESA: Item[] = [
  mesa("m151-o-territorios", "Describime los síndromes de las arterias cerebrales.", "acv-anatomia",
    "Cerebral media: hemiparesia e hipoestesia contralateral de predominio faciobraquial, con afasia si es el hemisferio dominante o negligencia si es el no dominante. Cerebral anterior: paresia de la pierna contralateral. Cerebral posterior: hemianopsia homonima contralateral. Vertebrobasilar: vertigo, diplopia, disartria, ataxia y signos cruzados.",
    [pt("media", "Cerebral media.", "cerebral media", "faciobraquial"), pt("anterior", "Cerebral anterior: pierna.", "cerebral anterior", "pierna"), pt("posterior", "Cerebral posterior: hemianopsia.", "hemianopsia"), pt("basilar", "Vertebrobasilar.", "vertebrobasilar", "vertigo")], "latarjet-acv"),
  mesa("m151-o-agudo", "¿Cómo manejás un ACV isquémico en las primeras horas?", "acv-trombolisis",
    "Codigo ACV: hora de inicio, glucemia capilar y tomografia sin contraste inmediata. Si no hay sangre y estoy dentro de las 4,5 horas, trombolisis intravenosa con la presion por debajo de 185/110. Angiotomografia para buscar una oclusion de gran vaso y hacer trombectomia hasta 6 horas, o hasta 24 en seleccionados. Sin antiagregantes en las primeras 24 horas despues del trombolitico. Luego, unidad de ACV.",
    [pt("tc", "Tomografía sin contraste.", "tomografia"), pt("trombolisis", "Trombolisis en 4,5 horas.", "trombolisis", "4,5"), pt("trombectomia", "Trombectomía.", "trombectomia"), pt("presion", "Presión debajo de 185/110.", "185")], "aha-acv"),
  mesa("m151-o-hemorragico", "Hablame del ACV hemorrágico.", "acv-hemorragico",
    "Puede ser intraparenquimatoso, sobre todo por hipertension en estructuras profundas como el putamen, el talamo, la protuberancia y el cerebelo, por angiopatia amiloide o por anticoagulantes; o subaracnoideo, por un aneurisma, con cefalea brusca. Se diagnostica con tomografia. Se baja la presion, se revierte la anticoagulacion y se consulta a neurocirugia.",
    [pt("hipertension", "Causa hipertensiva.", "hipertension"), pt("subaracnoideo", "Subaracnoideo por aneurisma.", "subaracnoide", "aneurisma"), pt("revertir", "Revertir la anticoagulación.", "revierte", "revertir"), pt("neurocirugia", "Neurocirugía.", "neurocirugia")], "harrison-acv"),
  mesa("m151-o-ait", "¿Qué es un AIT y por qué es una urgencia?", "acv-ait",
    "Es un deficit neurologico focal transitorio, de minutos, sin infarto en las imagenes. Es una urgencia porque el riesgo de ACV es alto en los dias siguientes. Se estudia rapido con imagen, vasos del cuello, ECG y monitoreo para fibrilacion auricular, y se inicia prevencion secundaria segun la causa.",
    [pt("transitorio", "Déficit transitorio sin infarto.", "transitorio"), pt("riesgo", "Alto riesgo de ACV.", "riesgo"), pt("estudio", "Estudio urgente.", "cuello", "ecg"), pt("prevencion", "Prevención secundaria.", "prevencion")], "aha-acv"),
  mesa("m151-o-fa", "¿Cómo prevenís el ACV en un paciente con fibrilación auricular?", "acv-anticoagulacion",
    "Estimo el riesgo con CHA2DS2-VASc. Si es alto, anticoagulo, de preferencia con un anticoagulante oral directo como apixaban o rivaroxaban, o con warfarina con RIN entre 2 y 3. La aspirina no la reemplaza. La edad y el riesgo de caidas no contraindican por si mismos; evaluo el riesgo de sangrado y corrijo lo modificable.",
    [pt("cha2ds2", "CHA2DS2-VASc.", "cha2ds2"), pt("anticoagulo", "Anticoagular.", "anticoag"), pt("aspirina", "La aspirina no la reemplaza.", "aspirina"), pt("edad", "La edad no contraindica.", "edad", "caidas")], "esc-fa"),
  mesa("m151-o-integracion", "Integrá: ¿qué une a Carmen con Raúl, Roberto y Ramón?", "acv-prevencion",
    "La hipertension de Raul es el principal factor de riesgo de ACV y de hemorragia cerebral. La aterosclerosis de Roberto, que dio un sindrome coronario, es la misma que da el ACV aterotrombotico carotideo. Ramon, con insuficiencia cardiaca, tiene riesgo de fibrilacion auricular, que fue la causa del ACV cardioembolico de Carmen. Corazon y cerebro comparten factores de riesgo y prevencion.",
    [pt("hipertension", "Hipertensión.", "hipertension"), pt("aterosclerosis", "Aterosclerosis.", "aterosclerosis", "aterotrombotico"), pt("fa", "Fibrilación auricular.", "fibrilacion"), pt("comparten", "Comparten factores de riesgo.", "comparten", "factores de riesgo")], "harrison-acv"),
];
