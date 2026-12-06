import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 7.1 (Tomás, 24 años): abdomen agudo inflamatorio, apendicitis. */

/* ---------------- Acto I: la guardia ---------------- */
export const M71_ACTO1: Item[] = [
  free({
    id: "m71-def",
    speaker: "vega",
    prompt: "¿Qué es un abdomen agudo y cómo lo clasificás?",
    assesses: [
      { concept: "abd-definicion", level: 2 },
      { concept: "abd-clasificacion", level: 2 },
    ],
    model: "Es un dolor abdominal de comienzo reciente que requiere un diagnostico y una decision rapidos, muchas veces quirurgica. Lo clasifico en inflamatorio, obstructivo, perforativo, vascular y hemorragico.",
    rubric: rubric([pt("reciente", "Dolor de comienzo reciente con decisión rápida.", "reciente", "rapid"), pt("tipos", "Inflamatorio, obstructivo, perforativo, vascular, hemorrágico.", "inflamatorio", "obstructivo", "perforativo")], [pt("quirurgica", "Muchas veces quirúrgico.", "quirurgic")]),
    hints: hints("¿Hace cuánto empezó el dolor?", "Horas a pocos días.", "¿Qué hay que hacer rápido?", "Decidir si es quirúrgico."),
    explanation: "La clasificación ordena el diferencial y la urgencia.",
    difficulty: 1,
    citations: [ref("michans")],
  }),
];

export const M71_RONDA1: Item[] = [
  connect({
    id: "m71-r1-tipos",
    speaker: "nico",
    prompt: "Uní cada tipo de abdomen agudo con un ejemplo.",
    assesses: [{ concept: "abd-clasificacion", level: 2 }],
    left: [
      { id: "inflamatorio", label: "Inflamatorio" },
      { id: "obstructivo", label: "Obstructivo" },
      { id: "perforativo", label: "Perforativo" },
      { id: "hemorragico", label: "Hemorrágico" },
    ],
    right: [
      { id: "apendicitis", label: "Apendicitis" },
      { id: "bridas", label: "Bridas o hernia atascada" },
      { id: "ulcera", label: "Úlcera perforada" },
      { id: "ectopico", label: "Embarazo ectópico roto" },
    ],
    pairs: [
      ["inflamatorio", "apendicitis"],
      ["obstructivo", "bridas"],
      ["perforativo", "ulcera"],
      ["hemorragico", "ectopico"],
    ],
    hints: hints("¿Cuál es inflamación?", "La apendicitis.", "¿Qué tapa el intestino?", "Bridas o hernias."),
    explanation: "Cada tipo tiene su mecanismo y su urgencia.",
    difficulty: 1,
    citations: [ref("michans")],
  }),
  choice({
    id: "m71-r1-visceral",
    speaker: "nico",
    prompt: "¿Cómo es el dolor visceral?",
    assesses: [{ concept: "abd-dolor", level: 2 }],
    options: [opt("sordo", "Sordo, mal localizado y en la línea media", true, "Viaja por fibras autonómicas."), opt("punzante", "Punzante y bien localizado", false, "Eso es el parietal."), opt("lateral", "Siempre del lado del órgano", false, "Se proyecta a la línea media.")],
    hints: hints("¿Qué fibras lo llevan?", "Autonómicas.", "¿Se localiza bien?", "No: línea media."),
    explanation: "El dolor visceral se localiza por el origen embriológico, no por la posición del órgano.",
    difficulty: 1,
    citations: [ref("guyton-abd")],
  }),
];

/* ---------------- Acto II: el diferencial ---------------- */
export const M71_ACTO2: Item[] = [
  chain({
    id: "m71-cadena-migracion",
    prompt: "A Tomás le empezó doliendo alrededor del ombligo y a las 12 horas le duele abajo a la derecha. Armá la cadena.",
    assesses: [{ concept: "abd-dolor", level: 4 }],
    start: "Luz del apéndice obstruida y distendida",
    end: "Dolor localizado en la fosa ilíaca derecha",
    links: [
      { id: "visceral", label: "La distensión estimula fibras viscerales: dolor periumbilical (intestino medio)" },
      { id: "pared", label: "La inflamación avanza a toda la pared del apéndice" },
      { id: "parietal", label: "Toca el peritoneo parietal, con inervación somática: el dolor se localiza" },
    ],
    traps: [{ id: "movio", label: "El apéndice se movió de lugar", why: "Lo que cambia es el tipo de dolor, no la posición del apéndice." }],
    hints: hints("¿Qué duele primero, víscera o peritoneo?", "La víscera.", "¿De qué segmento embriológico es el apéndice?", "Intestino medio: periumbilical."),
    explanation: "La migración del dolor es el pasaje de dolor visceral a parietal: uno de los datos más valiosos.",
    difficulty: 3,
    citations: [ref("guyton-abd"), ref("sabiston")],
  }),
  choice({
    id: "m71-diferencial",
    speaker: "sofia",
    prompt: "¿Qué diferenciales considerás ante un dolor en la fosa ilíaca derecha en un hombre joven? Marcá todos.",
    assesses: [{ concept: "abd-diferenciales", level: 3 }],
    multiple: true,
    options: [
      opt("apendicitis", "Apendicitis", true, "La más frecuente."),
      opt("adenitis", "Adenitis mesentérica o gastroenteritis", true, "Frecuente en jóvenes, con diarrea o cuadro viral."),
      opt("colico", "Cólico renal derecho", true, "Dolor cólico con hematuria."),
      opt("crohn", "Enfermedad de Crohn ileal", true, "Sobre todo si hay antecedentes."),
      opt("ectopico", "Embarazo ectópico", false, "Es un hombre; en una mujer, siempre se descarta."),
    ],
    hints: hints("¿Qué es lo más frecuente?", "La apendicitis.", "¿Qué otras causas digestivas?", "¿Y urológicas?"),
    explanation: "En la mujer se suman las causas ginecológicas: siempre test de embarazo.",
    difficulty: 2,
    citations: [ref("michans")],
  }),
];

export const M71_RONDA2: Item[] = [
  tf({
    id: "m71-r2-mujer",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En una mujer en edad fértil con dolor en la fosa ilíaca derecha hay que pedir siempre un test de embarazo.",
    answer: true,
    assesses: [{ concept: "abd-diferenciales", level: 3 }],
    model: "Verdadero. Hay que descartar un embarazo ectopico, que puede romperse y sangrar, y ademas el embarazo cambia las imagenes y los farmacos que se pueden usar.",
    rubric: rubric([pt("ectopico", "Descartar embarazo ectópico.", "ectopico"), pt("cambia", "Cambia imágenes y fármacos.", "imagenes", "farmacos")]),
    hints: hints("¿Qué causa grave hay que descartar?", "El ectópico.", "¿Qué más cambia?", "Imágenes y fármacos."),
    explanation: "Regla de oro: test de embarazo en toda mujer en edad fértil con dolor abdominal.",
    difficulty: 1,
    citations: [ref("michans")],
  }),
  choice({
    id: "m71-r2-mayor",
    speaker: "sofia",
    prompt: "Un hombre de 72 años con dolor en la fosa ilíaca izquierda y fiebre. ¿Qué pensás primero?",
    assesses: [{ concept: "abd-diferenciales", level: 2 }],
    options: [opt("diverticulitis", "Diverticulitis", true, "Es la causa típica a esa edad y en ese lado."), opt("apendicitis", "Apendicitis", false, "Es del lado derecho."), opt("adenitis", "Adenitis mesentérica", false, "Es de niños y jóvenes.")],
    hints: hints("¿Qué lado?", "Izquierdo.", "¿Qué hay en el sigmoides de los mayores?", "Divertículos."),
    explanation: "La diverticulitis es la «apendicitis del lado izquierdo» de los mayores.",
    difficulty: 1,
    citations: [ref("sabiston")],
  }),
];

/* ---------------- Acto III: el examen ---------------- */
export const M71_ACTO3: Item[] = [
  connect({
    id: "m71-signos",
    speaker: "vega",
    prompt: "Uní cada signo con lo que indica.",
    assesses: [{ concept: "abd-signos", level: 3 }],
    left: [
      { id: "blumberg", label: "Blumberg" },
      { id: "rovsing", label: "Rovsing" },
      { id: "psoas", label: "Psoas" },
      { id: "obturador", label: "Obturador" },
    ],
    right: [
      { id: "peritoneo", label: "Irritación peritoneal: dolor al descomprimir" },
      { id: "izquierda", label: "Dolor en la fosa ilíaca derecha al presionar la izquierda" },
      { id: "retrocecal", label: "Apéndice retrocecal: dolor al extender el muslo" },
      { id: "pelvico", label: "Apéndice pélvico: dolor al rotar internamente el muslo" },
    ],
    pairs: [
      ["blumberg", "peritoneo"],
      ["rovsing", "izquierda"],
      ["psoas", "retrocecal"],
      ["obturador", "pelvico"],
    ],
    hints: hints("¿Qué signo es de rebote?", "Blumberg.", "¿Cuál se busca del otro lado?", "Rovsing."),
    explanation: "Los signos del psoas y del obturador orientan la posición del apéndice.",
    difficulty: 2,
    citations: [ref("argente-abd")],
  }),
  chain({
    id: "m71-cadena-blumberg",
    prompt: "¿Por qué a Tomás le duele más al soltar la mano que al apretar? Armá la cadena.",
    assesses: [{ concept: "abd-signos", level: 4 }],
    start: "Peritoneo parietal inflamado sobre el apéndice",
    end: "Dolor intenso a la descompresión brusca (Blumberg positivo)",
    links: [
      { id: "somatico", label: "El peritoneo parietal tiene inervación somática sensible al movimiento" },
      { id: "presion", label: "Al presionar despacio, las hojas se acomodan" },
      { id: "rebote", label: "Al soltar de golpe, el peritoneo inflamado se mueve bruscamente y duele" },
    ],
    traps: [{ id: "visceral", label: "Duele la víscera al soltarla", why: "El rebote expresa irritación del peritoneo parietal, no de la víscera." }],
    hints: hints("¿Qué capa tiene inervación somática?", "El peritoneo parietal.", "¿Qué estimula esa inervación?", "El movimiento brusco."),
    explanation: "El Blumberg positivo indica irritación peritoneal: el proceso salió del órgano.",
    difficulty: 3,
    citations: [ref("argente-abd")],
  }),
];

export const M71_RONDA3: Item[] = [
  free({
    id: "m71-r3-mcburney",
    speaker: "nico",
    prompt: "¿Dónde está el punto de McBurney y qué representa?",
    assesses: [{ concept: "abd-apendice-anatomia", level: 2 }],
    model: "Esta en la union del tercio externo con los dos tercios internos de la linea que va de la espina iliaca anterosuperior derecha al ombligo, y representa la proyeccion de la base del apendice en la pared.",
    rubric: rubric([pt("linea", "Línea espina ilíaca–ombligo, tercio externo.", "espina iliaca", "ombligo", "tercio externo"), pt("base", "Proyección de la base del apéndice.", "base del apendice")]),
    hints: hints("¿Entre qué dos puntos va la línea?", "Espina ilíaca y ombligo.", "¿En qué tercio?", "Externo."),
    explanation: "El punto marca la base; la punta puede estar en distintas posiciones.",
    difficulty: 1,
    citations: [ref("latarjet-abd")],
  }),
  tf({
    id: "m71-r3-retrocecal",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Un apéndice retrocecal puede dar poca defensa anterior y signo del psoas positivo.",
    answer: true,
    assesses: [{ concept: "abd-apendice-anatomia", level: 3 }],
    model: "Verdadero. Detras del ciego el apendice queda lejos del peritoneo anterior, por eso hay menos defensa, y apoyado sobre el musculo psoas, que duele al extender el muslo.",
    rubric: rubric([pt("lejos", "Lejos del peritoneo anterior.", "lejos", "menos defensa"), pt("psoas", "Apoyado sobre el psoas.", "psoas")]),
    hints: hints("¿Dónde queda un apéndice retrocecal?", "Detrás del ciego.", "¿Qué músculo tiene cerca?", "El psoas."),
    explanation: "La posición del apéndice explica por qué la apendicitis puede ser atípica.",
    difficulty: 2,
    citations: [ref("latarjet-abd"), ref("argente-abd")],
  }),
];

/* ---------------- Acto IV: los estudios ---------------- */
export const M71_ACTO4: Item[] = [
  free({
    id: "m71-alvarado",
    speaker: "vega",
    prompt: "Calculá el Alvarado de Tomás: dolor que migró, anorexia, náuseas, dolor en fosa ilíaca derecha, Blumberg positivo, 37,8 °C, 14.500 leucocitos con 84 % de neutrófilos.",
    assesses: [{ concept: "abd-alvarado", level: 4 }],
    model: "Suma 10: migracion 1, anorexia 1, nauseas 1, dolor en fosa iliaca derecha 2, rebote 1, fiebre 1, leucocitosis 2 y desviacion a la izquierda 1. Es un puntaje alto: apendicitis muy probable.",
    rubric: rubric([pt("diez", "Alvarado de 10.", "10", "diez"), pt("probable", "Apendicitis muy probable.", "muy probable", "alto")]),
    hints: hints("Migración, anorexia, náuseas: uno cada uno.", "Dolor en FID y leucocitosis: dos cada uno.", "Rebote, fiebre y desviación: uno.", "Sumá todo."),
    explanation: "Con un Alvarado alto y clínica típica en un hombre joven, la imagen confirma pero no siempre es imprescindible.",
    difficulty: 2,
    citations: [ref("wses")],
    verify: ["Puntos de corte del score."],
  }),
  decision({
    id: "m71-imagen",
    speaker: "nico",
    prompt: "¿Qué estudios pedís?",
    assesses: [{ concept: "abd-imagenes", level: 3 }],
    options: [
      { id: "eco", label: "Ecografía abdominal", relevance: "clave", why: "Primera opción en un joven delgado: confirma sin radiación." },
      { id: "orina", label: "Sedimento urinario", relevance: "util", why: "Ayuda a descartar el cólico renal y la infección urinaria." },
      { id: "tc", label: "Tomografía si la ecografía no es concluyente", relevance: "util", why: "Más precisa en adultos con dudas." },
      { id: "rx-simple", label: "Radiografía de abdomen como estudio principal", relevance: "innecesario", why: "Aporta poco en la apendicitis." },
    ],
    hints: hints("¿Qué estudio no irradia?", "La ecografía.", "¿Qué diferencial descartás con la orina?", "El cólico renal."),
    explanation: "Ecografía primero; tomografía si quedan dudas.",
    difficulty: 2,
    citations: [ref("wses")],
  }),
];

export const M71_RONDA4: Item[] = [
  choice({
    id: "m71-r4-eco",
    speaker: "nico",
    prompt: "¿Qué hallazgo ecográfico sugiere apendicitis?",
    assesses: [{ concept: "abd-imagenes", level: 2 }],
    options: [opt("no-compresible", "Apéndice no compresible y engrosado, con cambios inflamatorios alrededor", true, "Es el hallazgo característico."), opt("gas", "Gas en el colon", false, "Es normal."), opt("rinon", "Riñón de tamaño normal", false, "No orienta.")],
    hints: hints("¿El apéndice sano se comprime?", "Sí, se comprime.", "¿Y el inflamado?", "No se comprime."),
    explanation: "La compresión graduada es la base de la ecografía del apéndice.",
    difficulty: 1,
    citations: [ref("wses")],
  }),
  tf({
    id: "m71-r4-analgesia",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Darle morfina a Tomás antes de que lo vea el cirujano enmascara la apendicitis.",
    answer: false,
    assesses: [{ concept: "abd-analgesia", level: 3 }],
    model: "Falso. Los estudios muestran que la analgesia no aumenta los errores diagnosticos: los signos peritoneales persisten. Hay que calmar el dolor y reevaluar.",
    rubric: rubric([pt("no-errores", "No aumenta los errores.", "no aumenta", "persisten"), pt("calmar", "Hay que calmar el dolor.", "calmar")], [], [pen("enmascara", "Dice que enmascara.", { keywords: ["la analgesia enmascara"], misconception: "abd-analgesia-enmascara" })]),
    hints: hints("¿Qué muestran los estudios?", "No hay más errores.", "¿Qué derecho tiene el paciente?", "A no sufrir."),
    explanation: "El mito de no dar analgesia está superado.",
    difficulty: 2,
    citations: [ref("sabiston")],
  }),
];

/* ---------------- Acto V: qué pasa adentro ---------------- */
export const M71_ACTO5: Item[] = [
  chain({
    id: "m71-cadena-fisiopato",
    prompt: "La ecografía muestra un fecalito en la base del apéndice. Armá la cadena hasta la perforación.",
    assesses: [{ concept: "abd-apendicitis-fisiopatologia", level: 4 }],
    start: "Fecalito que obstruye la luz apendicular",
    end: "Perforación y peritonitis",
    links: [
      { id: "presion", label: "La mucosa sigue secretando: sube la presión en la luz" },
      { id: "isquemia", label: "Se comprimen las venas y después las arterias: isquemia de la pared" },
      { id: "bacterias", label: "Las bacterias invaden la pared isquémica: gangrena" },
    ],
    traps: [{ id: "infeccion-primero", label: "Primero entra una bacteria desde la sangre", why: "El mecanismo típico empieza por la obstrucción de la luz." }],
    hints: hints("¿Qué pasa si la luz se tapa?", "Sube la presión.", "¿Qué se comprime primero?", "Las venas."),
    explanation: "Por eso la apendicitis es una carrera contra el tiempo: la obstrucción progresa a perforación.",
    difficulty: 3,
    citations: [ref("robbins-abd"), ref("sabiston")],
  }),
  order({
    id: "m71-fases",
    prompt: "Ordená las fases de la apendicitis.",
    assesses: [{ concept: "abd-fases", level: 2 }],
    steps: [
      { id: "catarral", label: "Catarral o congestiva" },
      { id: "flemonosa", label: "Flemonosa o supurada" },
      { id: "gangrenosa", label: "Gangrenosa" },
      { id: "perforada", label: "Perforada" },
    ],
    hints: hints("Primero se congestiona.", "Después supura.", "Luego se necrosa.", "Al final se perfora."),
    explanation: "Gangrenosa y perforada son complicadas: cambian el antibiótico posoperatorio.",
    difficulty: 1,
    citations: [ref("michans")],
  }),
];

export const M71_RONDA5: Item[] = [
  choice({
    id: "m71-r5-base",
    speaker: "sofia",
    prompt: "¿Cómo encuentra el cirujano la base del apéndice en el quirófano?",
    assesses: [{ concept: "abd-apendice-anatomia", level: 3 }],
    options: [opt("tenias", "Siguiendo las tenias del ciego hasta donde convergen", true, "Las tres tenias confluyen en la base."), opt("ileon", "Siguiendo el íleon hacia arriba", false, "No es la referencia."), opt("punta", "Buscando la punta, que siempre está en el mismo lugar", false, "La punta es variable.")],
    hints: hints("¿Qué estructuras longitudinales tiene el colon?", "Las tenias.", "¿Dónde se juntan?", "En la base del apéndice."),
    explanation: "La base es constante; la punta, no.",
    difficulty: 2,
    citations: [ref("latarjet-abd")],
  }),
  tf({
    id: "m71-r5-ninos",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En los niños pequeños y los ancianos la apendicitis se perfora con más frecuencia.",
    answer: true,
    assesses: [{ concept: "abd-apendicitis-fisiopatologia", level: 3 }],
    model: "Verdadero. La presentacion es atipica y el diagnostico se demora: en los niños el epiplon es corto y la pared fina, y en los ancianos la respuesta inflamatoria y el dolor son menores.",
    rubric: rubric([pt("atipica", "Presentación atípica y demora.", "atipica", "demora"), pt("razones", "Razones anatómicas o de respuesta.", "epiplon", "respuesta")]),
    hints: hints("¿Cómo se presentan?", "De forma atípica.", "¿Qué pasa con el diagnóstico?", "Se demora."),
    explanation: "Los extremos de la vida: más perforación por demora.",
    difficulty: 2,
    citations: [ref("sabiston")],
  }),
];

/* ---------------- Acto VI: el quirófano ---------------- */
export const M71_ACTO6: Item[] = [
  decision({
    id: "m71-tratamiento",
    speaker: "vega",
    prompt: "Tomás tiene una apendicitis aguda. ¿Qué indicás antes de ir al quirófano?",
    assesses: [
      { concept: "abd-tratamiento", level: 4 },
      { concept: "abd-profilaxis", level: 3 },
    ],
    options: [
      { id: "cirugia", label: "Apendicectomía laparoscópica", relevance: "clave", why: "Es el tratamiento de elección." },
      { id: "profilaxis", label: "Profilaxis antibiótica dentro de los 60 minutos antes de la incisión", relevance: "clave", why: "Reduce la infección del sitio quirúrgico." },
      { id: "ayuno", label: "Ayuno, hidratación y analgesia", relevance: "util", why: "Preparación básica." },
      { id: "alta", label: "Alta con antibióticos por boca y control en 72 horas", relevance: "riesgoso", why: "Con peritonitis localizada y fecalito no es candidato a manejo no operatorio." },
    ],
    hints: hints("¿Cuál es el tratamiento de elección?", "La apendicectomía.", "¿Cuándo va el antibiótico profiláctico?", "Antes de la incisión."),
    explanation: "El antibiótico no reemplaza a la cirugía cuando hay fecalito y signos peritoneales.",
    difficulty: 3,
    citations: [ref("wses"), ref("msal-isq")],
  }),
  free({
    id: "m71-hallazgo",
    speaker: "nico",
    prompt: "En la cirugía encuentran un apéndice gangrenoso con una perforación pequeña y pus localizado. ¿Qué cambia?",
    assesses: [{ concept: "abd-tratamiento", level: 4 }],
    model: "Es una apendicitis complicada: ademas de sacar el apendice y lavar el pus para controlar el foco, se indica un tratamiento antibiotico corto despues de la cirugia, que cubra gramnegativos y anaerobios.",
    rubric: rubric([pt("complicada", "Apendicitis complicada.", "complicada"), pt("atb", "Antibiótico corto posoperatorio.", "antibiotico corto", "corto"), pt("cobertura", "Gramnegativos y anaerobios.", "anaerobios")]),
    hints: hints("¿Gangrenosa y perforada son…?", "Complicadas.", "¿Alcanza con la profilaxis?", "No: tratamiento corto."),
    explanation: "Controlado el foco, el antibiótico es corto.",
    difficulty: 3,
    citations: [ref("sis-iai")],
    verify: ["Duración del tratamiento antibiótico."],
  }),
];

export const M71_RONDA6: Item[] = [
  choice({
    id: "m71-r6-profilaxis",
    speaker: "sofia",
    prompt: "¿Por qué la profilaxis antibiótica va antes de la incisión y no después?",
    assesses: [{ concept: "abd-profilaxis", level: 3 }],
    options: [opt("tejido", "Para que el antibiótico ya esté en el tejido cuando se abre y se contamina", true, "Es una profilaxis, no un tratamiento."), opt("alergia", "Para ver si da alergia antes de operar", false, "No es el motivo."), opt("igual", "Da lo mismo antes o después", false, "Después pierde eficacia.")],
    hints: hints("¿Cuándo entran las bacterias?", "Al abrir.", "¿Dónde tiene que estar el antibiótico?", "En el tejido."),
    explanation: "Profilaxis en tiempo: dentro de los 60 minutos previos a la incisión.",
    difficulty: 2,
    citations: [ref("msal-isq")],
  }),
  tf({
    id: "m71-r6-laparoscopia",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La apendicectomía laparoscópica tiene menos infecciones de herida y una recuperación más rápida que la abierta.",
    answer: true,
    assesses: [{ concept: "abd-tratamiento", level: 2 }],
    model: "Verdadero. Las incisiones son pequeñas, hay menos infeccion de herida y menos dolor, y la recuperacion es mas rapida; ademas permite explorar el abdomen si el diagnostico no era el esperado.",
    rubric: rubric([pt("infeccion", "Menos infección de herida.", "menos infeccion"), pt("recuperacion", "Recuperación más rápida.", "recuperacion")], [pt("explorar", "Permite explorar.", "explorar")]),
    hints: hints("¿Cómo son las incisiones?", "Pequeñas.", "¿Y la recuperación?", "Más rápida."),
    explanation: "La laparoscopia es la vía preferida cuando está disponible.",
    difficulty: 1,
    citations: [ref("wses")],
  }),
];

/* ---------------- Acto VII: el posoperatorio ---------------- */
export const M71_ACTO7: Item[] = [
  decision({
    id: "m71-isq",
    speaker: "vega",
    prompt: "Al cuarto día, la herida del ombligo está roja, caliente y supura un poco. Tomás está bien y sin fiebre alta. ¿Qué hacés?",
    assesses: [{ concept: "abd-isq", level: 4 }],
    options: [
      { id: "abrir", label: "Abrir y drenar la herida, curaciones", relevance: "clave", why: "Es una infección superficial del sitio quirúrgico." },
      { id: "cultivo", label: "Tomar cultivo del material", relevance: "util", why: "Orienta si hace falta antibiótico." },
      { id: "tc", label: "Tomografía urgente", relevance: "innecesario", why: "Sin signos de absceso profundo no hace falta." },
      { id: "carba", label: "Meropenem de entrada", relevance: "riesgoso", why: "Espectro innecesario: la superficial se resuelve drenando." },
    ],
    hints: hints("¿Es superficial o profunda?", "Superficial.", "¿Cómo se trata una colección superficial?", "Abriendo y drenando."),
    explanation: "Una colección se drena; el antibiótico se agrega si hay celulitis extensa o compromiso sistémico.",
    difficulty: 3,
    citations: [ref("msal-isq")],
  }),
];

export const M71_RONDA7: Item[] = [
  choice({
    id: "m71-r7-prevencion",
    speaker: "sofia",
    prompt: "¿Qué medidas previenen la infección del sitio quirúrgico? Marcá todas.",
    assesses: [{ concept: "abd-isq", level: 3 }],
    multiple: true,
    options: [opt("manos", "Higiene de manos y técnica estéril", true, "Base de la prevención."), opt("profilaxis", "Profilaxis antibiótica en tiempo", true, "Antes de la incisión."), opt("glucemia", "Control de la glucemia", true, "La hiperglucemia aumenta las infecciones."), opt("rasurar", "Rasurar con hoja el día antes", false, "Aumenta las infecciones; si hace falta, se corta el vello con máquina.")],
    hints: hints("Manos.", "Antibiótico.", "Metabolismo.", "¿Y el vello?"),
    explanation: "Un paquete de medidas simples reduce mucho la infección quirúrgica.",
    difficulty: 2,
    citations: [ref("msal-isq")],
  }),
  free({
    id: "m71-r7-alarma",
    speaker: "sofia",
    prompt: "¿Qué signos de alarma le explicás a Tomás al alta?",
    assesses: [{ concept: "abd-peritonitis", level: 3 }],
    model: "Que consulte si tiene fiebre, dolor abdominal que aumenta en lugar de disminuir, vomitos, distension, si no puede evacuar o si la herida se pone roja o supura, porque pueden indicar un absceso o una peritonitis.",
    rubric: rubric([pt("fiebre", "Fiebre.", "fiebre"), pt("dolor", "Dolor que aumenta.", "dolor"), pt("herida", "Herida roja o que supura.", "herida")], [pt("absceso", "Absceso o peritonitis.", "absceso", "peritonitis")]),
    hints: hints("¿Qué indica una infección?", "La fiebre.", "¿Y el dolor?", "Si aumenta, alarma."),
    explanation: "El absceso intraabdominal es la complicación de la apendicitis complicada a vigilar.",
    difficulty: 2,
    citations: [ref("michans")],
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

export const M71_MESA: Item[] = [
  mesa("m71-o-abdomen", "Definime abdomen agudo, clasificalo y decime cómo lo encarás.", "abd-clasificacion",
    "Es un dolor abdominal de comienzo reciente que exige un diagnostico y una decision rapidos, muchas veces quirurgica. Lo clasifico en inflamatorio, obstructivo, perforativo, vascular y hemorragico. Lo encaro con interrogatorio del dolor, examen con signos peritoneales, laboratorio, test de embarazo en mujeres en edad fertil e imagenes, con analgesia desde el principio.",
    [pt("def", "Definición.", "reciente"), pt("clasif", "Clasificación.", "obstructivo", "perforativo"), pt("embarazo", "Test de embarazo.", "embarazo"), pt("analgesia", "Analgesia.", "analgesia")], "michans"),
  mesa("m71-o-dolor", "Explicame por qué el dolor de la apendicitis migra del ombligo a la fosa ilíaca derecha.", "abd-dolor",
    "Al principio la obstruccion distiende el apendice y estimula fibras viscerales autonomicas: el dolor es sordo y se siente en la linea media periumbilical, porque el apendice deriva del intestino medio. Cuando la inflamacion alcanza el peritoneo parietal, con inervacion somatica, el dolor se vuelve agudo y se localiza en la fosa iliaca derecha.",
    [pt("visceral", "Dolor visceral periumbilical.", "viscera"), pt("intestino-medio", "Intestino medio.", "intestino medio"), pt("parietal", "Peritoneo parietal somático.", "peritoneo parietal", "somatica")], "guyton-abd"),
  mesa("m71-o-fisiopato", "Contame la fisiopatología de la apendicitis y sus fases.", "abd-apendicitis-fisiopatologia",
    "La luz se obstruye por un fecalito o hiperplasia linfoide; la mucosa sigue secretando y sube la presion, se comprimen las venas y despues las arterias, la pared se vuelve isquemica y la invaden las bacterias. Pasa por las fases catarral, flemonosa, gangrenosa y perforada, y la perforacion produce peritonitis.",
    [pt("obstruccion", "Obstrucción de la luz.", "obstruye", "fecalito"), pt("isquemia", "Isquemia de la pared.", "isquemica"), pt("fases", "Fases.", "flemonosa", "gangrenosa"), pt("peritonitis", "Peritonitis.", "peritonitis")], "robbins-abd"),
  mesa("m71-o-diagnostico", "¿Cómo diagnosticás una apendicitis?", "abd-alvarado",
    "Con la clinica: migracion del dolor, anorexia, nauseas, dolor en el punto de McBurney y signos como Blumberg, Rovsing, psoas u obturador. Con el laboratorio, leucocitosis con neutrofilia, y un score como el de Alvarado. Con imagenes cuando hace falta: ecografia primero y tomografia si hay dudas. Y descarto los diferenciales, incluido el embarazo en la mujer.",
    [pt("clinica", "Clínica y signos.", "mcburney", "blumberg"), pt("score", "Score de Alvarado.", "alvarado"), pt("imagenes", "Ecografía y tomografía.", "ecografia")], "wses"),
  mesa("m71-o-tto", "¿Cómo tratás la apendicitis no complicada y la complicada?", "abd-tratamiento",
    "La no complicada con apendicectomia laparoscopica y profilaxis antibiotica antes de la incision, sin antibioticos despues; en casos seleccionados puede considerarse el tratamiento solo con antibioticos. La complicada, gangrenosa o perforada, con cirugia para controlar el foco y un tratamiento antibiotico corto que cubra gramnegativos y anaerobios.",
    [pt("laparoscopica", "Apendicectomía laparoscópica.", "laparoscopic"), pt("profilaxis", "Profilaxis.", "profilaxis"), pt("complicada", "Complicada: foco y antibiótico corto.", "corto"), pt("cobertura", "Gramnegativos y anaerobios.", "anaerobios")], "wses"),
  mesa("m71-o-integracion", "Integrá: ¿qué tienen en común el riñón obstruido de Elsa y el apéndice de Tomás?", "abd-peritonitis",
    "En los dos hay una obstruccion de una viscera hueca con infeccion detras: el calculo en el ureter de Elsa y el fecalito en el apendice de Tomas. En los dos la presion y la isquemia favorecen la invasion bacteriana y el antibiotico solo no alcanza: hace falta controlar el foco, con un doble J en Elsa y con la apendicectomia en Tomas.",
    [pt("obstruccion", "Obstrucción de víscera hueca.", "obstruccion"), pt("foco", "Control del foco.", "controlar el foco"), pt("antibiotico", "El antibiótico solo no alcanza.", "no alcanza"), pt("elsa", "Doble J en Elsa.", "doble j")], "sis-iai"),
];
