import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 11.1 (Facundo, 28 años): politraumatismo en moto, neumotórax a tensión, shock hemorrágico por lesión de bazo. */

/* ---------------- Acto I: la llegada ---------------- */
export const M111_ACTO1: Item[] = [
  free({
    id: "m111-def",
    speaker: "vega",
    prompt: "¿Qué es un politraumatizado y por qué se lo atiende con un orden fijo?",
    assesses: [{ concept: "trauma-politrauma", level: 2 }],
    model: "Es un paciente con lesiones en dos o mas sistemas, y al menos una pone en riesgo la vida. Se lo atiende con un orden fijo, la revision primaria, porque prioriza lo que mata primero y permite tratar sin tener todavia el diagnostico exacto.",
    rubric: rubric([pt("sistemas", "Lesiones en varios sistemas.", "dos o mas", "varios sistemas", "sistemas"), pt("vida", "Al menos una pone en riesgo la vida.", "riesgo la vida", "amenaza la vida", "vital"), pt("orden", "El orden prioriza lo que mata primero.", "mata primero", "prioriza", "orden")]),
    hints: hints("¿Cuántos sistemas?", "Dos o más.", "¿Qué tiene al menos una lesión?", "Riesgo de vida."),
    explanation: "En trauma se trata lo que mata primero, no lo que se ve primero.",
    difficulty: 1,
    citations: [ref("atls")],
  }),
  order({
    id: "m111-orden",
    speaker: "nico",
    prompt: "Ordená la revisión primaria.",
    assesses: [{ concept: "trauma-abcde", level: 2 }],
    steps: [
      { id: "x", label: "X: hemorragia exanguinante externa" },
      { id: "a", label: "A: vía aérea con restricción cervical" },
      { id: "b", label: "B: respiración y ventilación" },
      { id: "c", label: "C: circulación y control del sangrado" },
      { id: "d", label: "D: déficit neurológico" },
      { id: "e", label: "E: exposición y control de la temperatura" },
    ],
    hints: hints("¿Qué mata en segundos?", "Un sangrado a chorro.", "Después, ¿el aire o la sangre?", "Primero el aire: A y B."),
    explanation: "Cada letra se resuelve antes de pasar a la siguiente.",
    difficulty: 1,
    citations: [ref("atls"), ref("phtls")],
    verify: ["Uso de la X según la edición vigente."],
  }),
];

export const M111_RONDA1: Item[] = [
  tf({
    id: "m111-r1-habla",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si Facundo habla con voz clara, la vía aérea está permeable en este momento.",
    answer: true,
    assesses: [{ concept: "trauma-via-aerea", level: 2 }],
    model: "Verdadero. Si habla con voz clara, el aire pasa por la via aerea en ese momento, pero eso no asegura la ventilacion ni la circulacion: hay que seguir con la B y la C y reevaluar.",
    rubric: rubric([pt("permeable", "La vía aérea está permeable ahora.", "pasa", "permeable"), pt("seguir", "No asegura la B ni la C.", "no asegura", "seguir", "ventilacion")], [pt("reevaluar", "Reevaluar.", "reevaluar")], [pen("todo-bien", "Dice que el ABC está bien.", { keywords: ["abc esta bien"], misconception: "trauma-habla-todo-bien" })]),
    hints: hints("¿Qué necesita para hablar?", "Que pase aire.", "¿Eso dice algo de la circulación?", "No dice nada."),
    explanation: "Hablar es la mejor prueba rápida de la A, y solo de la A.",
    difficulty: 1,
    citations: [ref("atls")],
  }),
  choice({
    id: "m111-r1-cervical",
    speaker: "nico",
    prompt: "¿Por qué se restringe el movimiento de la columna cervical desde la escena?",
    assesses: [{ concept: "trauma-via-aerea", level: 2 }],
    options: [
      opt("lesion", "Porque una lesión cervical inestable puede dañar la médula si se mueve el cuello, y todavía no se descartó", true, "Se mantiene hasta descartarla por clínica o imágenes."),
      opt("dolor", "Para que no le duela el cuello", false, "El motivo es proteger la médula."),
      opt("siempre", "Porque todo traumatizado tiene una fractura cervical", false, "La mayoría no la tiene; se protege hasta descartarla."),
    ],
    hints: hints("¿Qué pasa por adentro de las vértebras cervicales?", "La médula.", "¿Ya se descartó una fractura?", "Todavía no."),
    explanation: "Se protege lo que todavía no se pudo descartar.",
    difficulty: 1,
    citations: [ref("phtls")],
  }),
];

/* ---------------- Acto II: la B ---------------- */
export const M111_ACTO2: Item[] = [
  free({
    id: "m111-neumotorax",
    speaker: "vega",
    prompt: "Frecuencia respiratoria 34, saturación 86 %, tráquea desviada a la derecha, yugulares ingurgitadas, hemitórax izquierdo sin murmullo y timpánico, presión 86/58. ¿Qué tiene y qué hacés ya?",
    assesses: [{ concept: "trauma-neumotorax-tension", level: 4 }],
    model: "Tiene un neumotorax a tension izquierdo. Es un diagnostico clinico: lo descomprimo de inmediato con aguja o toracostomia digital, sin esperar la radiografia, y despues coloco un tubo de drenaje pleural.",
    rubric: rubric(
      [pt("tension", "Neumotórax a tensión.", "neumotorax a tension", "hipertensivo"), pt("descomprimir", "Descompresión inmediata.", "descomprim", "aguja", "toracostomia"), pt("sin-rx", "Sin esperar la radiografía.", "sin esperar", "clinico")],
      [pt("tubo", "Luego tubo de tórax.", "tubo")],
      [pen("rx", "Pide radiografía antes de tratar.", { keywords: ["pido una radiografia primero"], misconception: "trauma-esperar-rx" })],
    ),
    hints: hints("¿Qué hace que la tráquea se corra?", "Aire a presión del otro lado.", "¿Hay tiempo para una radiografía?", "No: se trata ya."),
    explanation: "Neumotórax a tensión: diagnóstico clínico, tratamiento inmediato.",
    difficulty: 3,
    citations: [ref("atls")],
  }),
  chain({
    id: "m111-cadena-tension",
    prompt: "¿Por qué un problema del pulmón le baja la presión y le hincha las yugulares? Armá la cadena.",
    assesses: [{ concept: "trauma-neumotorax-tension", level: 4 }],
    start: "Lesión pleural que deja entrar aire y no salir (válvula)",
    end: "Hipotensión con yugulares ingurgitadas (shock obstructivo)",
    links: [
      { id: "presion", label: "Sube la presión en el hemitórax izquierdo y el pulmón colapsa" },
      { id: "mediastino", label: "El mediastino se desplaza a la derecha y comprime o acoda las venas cavas" },
      { id: "retorno", label: "Cae el retorno venoso y la sangre se acumula en las venas del cuello" },
      { id: "gasto", label: "Con menos precarga cae el gasto cardíaco" },
    ],
    traps: [{ id: "sangrado", label: "Baja la presión porque sangra el pulmón", why: "Las yugulares ingurgitadas indican un problema de retorno (obstructivo), no de volumen: en el shock hemorrágico las yugulares están vacías." }],
    hints: hints("¿Hacia dónde empuja el aire?", "Al mediastino.", "¿Qué venas pasan por ahí?", "Las cavas."),
    explanation: "Yugulares llenas con hipotensión: obstructivo (tensión o taponamiento).",
    difficulty: 4,
    citations: [ref("guyton-trauma"), ref("atls")],
  }),
  decision({
    id: "m111-descompresion",
    speaker: "sofia",
    prompt: "¿Cómo resolvés la B de Facundo?",
    assesses: [{ concept: "trauma-descompresion", level: 3 }],
    options: [
      { id: "aguja", label: "Descompresión inmediata con aguja o toracostomía digital del lado izquierdo", relevance: "clave", why: "Saca la tensión en segundos." },
      { id: "tubo", label: "Tubo de drenaje pleural izquierdo a continuación", relevance: "clave", why: "Trata el neumotórax y drena la sangre si hay hemotórax." },
      { id: "oxigeno", label: "Oxígeno a alto flujo", relevance: "util", why: "Mientras se resuelve la causa." },
      { id: "rx", label: "Esperar la radiografía de tórax para confirmar", relevance: "riesgoso", why: "Puede hacer un paro mientras espera." },
    ],
    hints: hints("¿Qué se hace primero, la aguja o el tubo?", "La descompresión.", "¿Y después?", "El tubo."),
    explanation: "Aguja o dedo para salvar; tubo para resolver.",
    difficulty: 3,
    citations: [ref("atls")],
    verify: ["Sitio y técnica de descompresión vigentes."],
  }),
];

export const M111_RONDA2: Item[] = [
  choice({
    id: "m111-r2-borde",
    speaker: "sofia",
    prompt: "¿Por qué la aguja o el tubo de tórax se pasan por el borde superior de la costilla inferior?",
    assesses: [{ concept: "trauma-descompresion", level: 2 }],
    options: [
      opt("paquete", "Porque el paquete vasculonervioso intercostal corre por el borde inferior de cada costilla", true, "Vena, arteria y nervio, en el surco costal."),
      opt("fuerza", "Porque es más fácil atravesar el músculo", false, "El motivo es anatómico: el paquete."),
      opt("pulmon", "Para no tocar el pulmón", false, "El pulmón está debajo en todo el espacio."),
    ],
    hints: hints("¿Por dónde corre el paquete intercostal?", "Por el borde inferior de la costilla.", "¿Entonces dónde entrás?", "Pegado a la costilla de abajo."),
    explanation: "Anatomía que salva una hemorragia evitable.",
    difficulty: 2,
    citations: [ref("latarjet-trauma")],
  }),
  tf({
    id: "m111-r2-hemotorax",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Si el tubo de tórax drena alrededor de 1500 ml de sangre de entrada, hay que pensar en una toracotomía.",
    answer: true,
    assesses: [{ concept: "trauma-hemotorax", level: 3 }],
    model: "Verdadero. Es un hemotorax masivo: unos 1500 ml de entrada, o un debito sostenido de unos 200 ml por hora durante varias horas, indican toracotomia para controlar el sangrado.",
    rubric: rubric([pt("masivo", "Hemotórax masivo.", "masivo"), pt("toracotomia", "Indica toracotomía.", "toracotomia", "cirugia")], [pt("debito", "También el débito sostenido.", "por hora", "sostenido")]),
    hints: hints("¿Cómo se llama un hemotórax tan grande?", "Masivo.", "¿El tubo lo resuelve?", "No: hay que operar."),
    explanation: "Facundo drenó 400 ml: no es masivo, pero se vigila el débito.",
    difficulty: 2,
    citations: [ref("atls")],
    verify: ["Umbrales vigentes."],
  }),
];

/* ---------------- Acto III: la C ---------------- */
export const M111_ACTO3: Item[] = [
  free({
    id: "m111-shock",
    speaker: "vega",
    prompt: "Ya descomprimido: frecuencia cardíaca 128, presión 88/60, piel fría y pálida, relleno capilar de 4 segundos, ansioso. ¿Qué tipo de shock es y cuánto perdió aproximadamente?",
    assesses: [{ concept: "trauma-shock", level: 4 }],
    model: "Es un shock hemorragico, porque en el traumatizado todo shock es hemorragico hasta demostrar lo contrario. Con taquicardia mayor de 120, hipotension y ansiedad, perdio alrededor de un 30 a 40 % de la volemia, una clase III.",
    rubric: rubric([pt("hemorragico", "Shock hemorrágico.", "hemorragic", "hipovolemic"), pt("porcentaje", "Pérdida del 30 al 40 % (clase III).", "30", "40", "clase iii", "clase 3")], [pt("hasta-demostrar", "Hasta demostrar lo contrario.", "hasta demostrar")]),
    hints: hints("¿Qué causa el shock en el trauma casi siempre?", "La hemorragia.", "¿Cuándo cae la presión?", "Pasado el 30 %."),
    explanation: "La presión cae tarde: cuando baja, ya perdió mucho.",
    difficulty: 3,
    citations: [ref("atls")],
  }),
  chain({
    id: "m111-cadena-compensa",
    prompt: "¿Por qué Facundo tiene la piel fría y taquicardia antes de que la presión caiga del todo? Armá la cadena.",
    assesses: [{ concept: "trauma-compensacion", level: 3 }],
    start: "Pérdida de sangre con menos retorno venoso",
    end: "Taquicardia, piel fría y relleno capilar lento con presión todavía sostenida",
    links: [
      { id: "baro", label: "Los barorreceptores del seno carotídeo y del cayado detectan menos estiramiento" },
      { id: "simpatico", label: "Se activa el simpático y se liberan catecolaminas" },
      { id: "efectos", label: "Aumenta la frecuencia cardíaca y se contraen los vasos de piel, músculo y riñón" },
    ],
    traps: [{ id: "frio", label: "Tiene la piel fría porque hace frío en la ruta", why: "La palidez y el frío de la piel en el shock son vasoconstricción simpática para preservar cerebro y corazón." }],
    hints: hints("¿Quién mide la presión?", "Los barorreceptores.", "¿Qué sistema activan?", "El simpático."),
    explanation: "La compensación compra tiempo, pero no es estabilidad.",
    difficulty: 3,
    citations: [ref("guyton-trauma")],
  }),
  decision({
    id: "m111-reanimacion",
    speaker: "sofia",
    prompt: "¿Cómo reanimás la C de Facundo?",
    assesses: [{ concept: "trauma-reanimacion", level: 4 }],
    options: [
      { id: "accesos", label: "Dos accesos venosos gruesos y muestras para grupo y pruebas cruzadas", relevance: "clave", why: "Para reponer rápido y tener sangre." },
      { id: "sangre", label: "Cristaloides tibios en volumen limitado y glóbulos rojos temprano", relevance: "clave", why: "Repone sin diluir ni enfriar." },
      { id: "txa", label: "Ácido tranexámico precoz", relevance: "util", why: "Reduce la mortalidad por sangrado si se da temprano." },
      { id: "fuente", label: "Buscar la fuente del sangrado para controlarla", relevance: "clave", why: "Sin control de la fuente, la reanimación no alcanza." },
      { id: "litros", label: "Cuatro litros de solución fisiológica fría hasta normalizar la presión", relevance: "riesgoso", why: "Diluye, enfría y acidifica: empeora la coagulopatía." },
    ],
    hints: hints("¿Qué necesita reponer?", "Sangre, no agua.", "¿Qué es lo más importante?", "Cortar el sangrado."),
    explanation: "Reanimar es puente: el tratamiento es controlar la hemorragia.",
    difficulty: 3,
    citations: [ref("atls")],
    verify: ["Volumen inicial y ventana del ácido tranexámico vigentes."],
  }),
];

export const M111_RONDA3: Item[] = [
  connect({
    id: "m111-r3-clases",
    speaker: "nico",
    prompt: "Uní cada clase de shock hemorrágico con su perfil.",
    assesses: [{ concept: "trauma-shock", level: 2 }],
    left: [
      { id: "i", label: "Clase I (menos del 15 %)" },
      { id: "ii", label: "Clase II (15 a 30 %)" },
      { id: "iii", label: "Clase III (30 a 40 %)" },
      { id: "iv", label: "Clase IV (más del 40 %)" },
    ],
    right: [
      { id: "casi-nada", label: "Signos vitales casi normales" },
      { id: "taqui", label: "Taquicardia y ansiedad con presión sostenida" },
      { id: "hipotension", label: "Hipotensión, taquicardia marcada y confusión" },
      { id: "extremo", label: "Hipotensión grave, letargo, riesgo de paro" },
    ],
    pairs: [
      ["i", "casi-nada"],
      ["ii", "taqui"],
      ["iii", "hipotension"],
      ["iv", "extremo"],
    ],
    hints: hints("¿Cuándo empieza la taquicardia?", "En la clase II.", "¿Cuándo cae la presión?", "En la clase III."),
    explanation: "Los porcentajes orientan; el paciente se reevalúa siempre.",
    difficulty: 2,
    citations: [ref("atls")],
  }),
  choice({
    id: "m111-r3-respuesta",
    speaker: "nico",
    prompt: "Tras el primer litro y dos unidades de glóbulos rojos, Facundo mejora 15 minutos y vuelve a caer. ¿Qué significa?",
    assesses: [{ concept: "trauma-reanimacion", level: 3 }],
    options: [
      opt("transitorio", "Respondedor transitorio: sigue sangrando y necesita control de la fuente", true, "Indica una hemorragia activa."),
      opt("bien", "Que ya está estable", false, "Volvió a caer: no lo está."),
      opt("mas-agua", "Que necesita más solución fisiológica", false, "Necesita cortar el sangrado y sangre."),
    ],
    hints: hints("¿Se sostuvo la mejoría?", "No se sostuvo.", "¿Qué indica eso?", "Que sigue sangrando."),
    explanation: "La respuesta a la reanimación decide el camino: quirófano.",
    difficulty: 3,
    citations: [ref("atls")],
  }),
];

/* ---------------- Acto IV: el FAST ---------------- */
export const M111_ACTO4: Item[] = [
  free({
    id: "m111-fast",
    speaker: "vega",
    prompt: "FAST con líquido libre en el espacio esplenorrenal y en la pelvis. Fracturas de las costillas 9 y 10 izquierdas. Respondedor transitorio. ¿Qué pensás y adónde va Facundo?",
    assesses: [{ concept: "trauma-fast", level: 4 }],
    model: "Pienso en una lesion de bazo, por las fracturas de las costillas 9 y 10 izquierdas y el liquido esplenorrenal. Como esta inestable y el FAST es positivo, va directo al quirofano a una laparotomia, sin pasar por la tomografia.",
    rubric: rubric(
      [pt("bazo", "Lesión de bazo.", "bazo", "esplenic"), pt("quirofano", "Va al quirófano: laparotomía.", "quirofano", "laparotomia", "cirugia"), pt("sin-tac", "No va a la tomografía por estar inestable.", "sin pasar", "no va a la tomografia", "inestable")],
      [],
      [pen("tac", "Lo manda a tomografía.", { keywords: ["lo mando a tomografia"], misconception: "trauma-tac-primero" })],
    ),
    hints: hints("¿Qué órgano protegen esas costillas?", "El bazo.", "¿Un inestable va al tomógrafo?", "No: va al quirófano."),
    explanation: "Inestable con FAST positivo: quirófano.",
    difficulty: 3,
    citations: [ref("atls"), ref("sabiston-trauma")],
  }),
];

export const M111_RONDA4: Item[] = [
  choice({
    id: "m111-r4-ventanas",
    speaker: "sofia",
    prompt: "¿Qué espacios mira el FAST? Marcá todos.",
    assesses: [{ concept: "trauma-fast", level: 2 }],
    multiple: true,
    options: [
      opt("pericardio", "Pericardio", true, "Busca taponamiento."),
      opt("morrison", "Espacio hepatorrenal (Morison)", true, "El lugar más declive del abdomen superior en decúbito."),
      opt("esplenorrenal", "Espacio esplenorrenal", true, "Sangre del bazo."),
      opt("pelvis", "Pelvis (fondo de saco)", true, "Donde se acumula el líquido libre."),
      opt("retro", "Retroperitoneo con precisión", false, "El FAST ve mal el retroperitoneo."),
    ],
    hints: hints("¿Dónde busca taponamiento?", "En el pericardio.", "¿Y en el abdomen?", "Hígado, bazo y pelvis."),
    explanation: "El FAST es rápido y repetible, pero no ve bien el retroperitoneo.",
    difficulty: 2,
    citations: [ref("atls")],
  }),
  choice({
    id: "m111-r4-estable",
    speaker: "sofia",
    prompt: "Si Facundo hubiera estado estable con la misma lesión de bazo, ¿qué cambiaba?",
    assesses: [{ concept: "trauma-bazo", level: 3 }],
    options: [
      opt("no-operatorio", "Tomografía y, según la lesión, tratamiento no operatorio con controles en un centro con quirófano", true, "Muchas lesiones de bazo en pacientes estables no necesitan cirugía."),
      opt("siempre", "Igual se saca el bazo siempre", false, "Se intenta conservarlo si está estable."),
      opt("alta", "Alta a su casa", false, "Necesita internación y vigilancia."),
    ],
    hints: hints("¿Qué decide la conducta?", "La estabilidad.", "¿Se intenta conservar el bazo?", "Sí, si está estable."),
    explanation: "Conservar el bazo evita los riesgos de la asplenia.",
    difficulty: 3,
    citations: [ref("sabiston-trauma")],
  }),
];

/* ---------------- Acto V: qué pasa adentro ---------------- */
export const M111_ACTO5: Item[] = [
  chain({
    id: "m111-cadena-triada",
    prompt: "Armá la cadena de la tríada letal.",
    assesses: [{ concept: "trauma-triada", level: 4 }],
    start: "Hemorragia con shock y exposición al frío",
    end: "Sangrado que no para (coagulopatía)",
    links: [
      { id: "hipotermia", label: "La hipotermia enlentece las enzimas de la coagulación y la función de las plaquetas" },
      { id: "acidosis", label: "La hipoperfusión produce acidosis láctica, que también altera la coagulación" },
      { id: "dilucion", label: "El exceso de cristaloides diluye los factores y enfría más" },
    ],
    traps: [{ id: "agua", label: "Se corrige pasando más solución fisiológica fría", why: "Más cristaloide frío profundiza la hipotermia, la acidosis y la dilución." }],
    hints: hints("¿Qué le pasa a una enzima con frío?", "Trabaja más lento.", "¿Y con la acidez?", "También."),
    explanation: "Calor, sangre temprana y control del sangrado cortan el círculo.",
    difficulty: 4,
    citations: [ref("atls"), ref("sabiston-trauma")],
  }),
];

export const M111_RONDA5: Item[] = [
  tf({
    id: "m111-r5-permisiva",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La hipotensión permisiva también se usa en el trauma de cráneo grave.",
    answer: false,
    assesses: [{ concept: "trauma-reanimacion", level: 4 }],
    model: "Falso. En el trauma de craneo grave la hipotension empeora la perfusion cerebral y el pronostico, asi que se busca mantener una presion adecuada; la hipotension permisiva se usa hasta controlar el sangrado en pacientes sin lesion cerebral.",
    rubric: rubric([pt("perfusion", "La hipotensión empeora la perfusión cerebral.", "perfusion cerebral", "cerebro"), pt("mantener", "Se mantiene una presión adecuada.", "mantener", "adecuada")]),
    hints: hints("¿Qué órgano sufre con la presión baja?", "El cerebro lesionado.", "¿Entonces?", "No se tolera la hipotensión."),
    explanation: "La estrategia de presión depende de la lesión.",
    difficulty: 3,
    citations: [ref("atls")],
  }),
  choice({
    id: "m111-r5-calor",
    speaker: "nico",
    prompt: "Facundo tiene 35,6 °C. ¿Qué previene la hipotermia? Marcá todas.",
    assesses: [{ concept: "trauma-triada", level: 2 }],
    multiple: true,
    options: [
      opt("fluidos", "Fluidos y sangre calentados", true, "Evitan enfriarlo desde adentro."),
      opt("mantas", "Cubrirlo después de examinarlo y ambiente cálido", true, "La E incluye evitar la hipotermia."),
      opt("ropa", "Sacarle la ropa mojada", true, "La ropa mojada enfría."),
      opt("dejar", "Dejarlo destapado para seguir examinando", false, "Se expone, se examina y se cubre."),
    ],
    hints: hints("¿Cómo se enfría desde adentro?", "Con fluidos fríos.", "¿Y desde afuera?", "Destapado y con ropa mojada."),
    explanation: "La hipotermia en trauma se previene: corregirla después cuesta mucho.",
    difficulty: 1,
    citations: [ref("atls")],
  }),
];

/* ---------------- Acto VI: la D, la E y la revisión secundaria ---------------- */
export const M111_ACTO6: Item[] = [
  free({
    id: "m111-glasgow",
    speaker: "vega",
    prompt: "Abre los ojos cuando lo llamás, está confuso y obedece órdenes. Pupilas iguales y reactivas. ¿Cuál es su Glasgow y qué significa?",
    assesses: [{ concept: "trauma-glasgow", level: 3 }],
    model: "Glasgow 13: apertura ocular al llamado 3, verbal confuso 4 y motor obedece 6. Es un trauma de craneo leve a moderado; no requiere via aerea definitiva por el Glasgow, pero hay que repetirlo, porque la confusion tambien puede deberse al shock.",
    rubric: rubric([pt("trece", "Glasgow 13.", "13", "trece"), pt("componentes", "Ojos 3, verbal 4, motor 6.", "3", "4", "6")], [pt("repetir", "Repetirlo.", "repet", "reevalu"), pt("shock", "La confusión puede ser por el shock.", "shock", "hipoperfusion")]),
    hints: hints("¿Cuánto vale abrir los ojos al llamado?", "Tres puntos.", "¿Y confuso?", "Cuatro; obedecer vale seis."),
    explanation: "El Glasgow se registra y se repite: importa la tendencia.",
    difficulty: 2,
    citations: [ref("atls")],
  }),
  decision({
    id: "m111-secundaria",
    speaker: "sofia",
    prompt: "Ya en el quirófano tiene el bazo resuelto. Antes, en la sala, ¿qué incluías en la revisión secundaria?",
    assesses: [{ concept: "trauma-secundaria", level: 3 }],
    options: [
      { id: "cabeza-pies", label: "Examen de la cabeza a los pies, incluida la espalda con rolado en bloque", relevance: "clave", why: "Encuentra lesiones que no matan en minutos." },
      { id: "historia", label: "Historia breve: alergias, medicación, antecedentes, última comida y qué pasó", relevance: "clave", why: "Cambia la anestesia y el tratamiento." },
      { id: "extremidades", label: "Inmovilizar el antebrazo deformado y revisar los pulsos distales", relevance: "util", why: "Evita más daño y detecta lesión vascular." },
      { id: "antes", label: "Hacer todo esto antes de la descompresión del tórax", relevance: "riesgoso", why: "La revisión secundaria va después de estabilizar." },
    ],
    hints: hints("¿Cuándo se hace la revisión secundaria?", "Con el paciente estabilizado.", "¿Qué historia rápida se pregunta?", "Alergias, medicación, antecedentes, comida y evento."),
    explanation: "Primero salvar la vida; después no perder lesiones.",
    difficulty: 2,
    citations: [ref("atls")],
  }),
];

export const M111_RONDA6: Item[] = [
  choice({
    id: "m111-r6-pelvis",
    speaker: "sofia",
    prompt: "Si la pelvis hubiera estado inestable, ¿qué hacías?",
    assesses: [{ concept: "trauma-pelvis", level: 3 }],
    options: [
      opt("binder", "Cerrar el anillo con un cinturón pélvico o una sábana a la altura de los trocánteres, sin movilizarla repetidamente", true, "Reduce el volumen pélvico y el sangrado venoso."),
      opt("abrir", "Movilizarla varias veces para confirmar la inestabilidad", false, "Cada maniobra puede aumentar el sangrado."),
      opt("nada", "Nada hasta la radiografía", false, "El cierre del anillo se hace temprano."),
    ],
    hints: hints("¿De dónde sangra una pelvis rota?", "Del plexo venoso.", "¿Cómo se achica ese espacio?", "Cerrando el anillo."),
    explanation: "La pelvis puede alojar litros de sangre.",
    difficulty: 2,
    citations: [ref("atls"), ref("phtls")],
  }),
  tf({
    id: "m111-r6-volet",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "En un tórax inestable (volet costal), lo que más compromete la oxigenación suele ser la contusión pulmonar de abajo.",
    answer: true,
    assesses: [{ concept: "trauma-neumotorax-tension", level: 3 }],
    model: "Verdadero. El segmento que se mueve paradojicamente duele y dificulta respirar, pero la hipoxemia se debe sobre todo a la contusion pulmonar subyacente; se trata con analgesia, oxigeno y vigilancia de la ventilacion.",
    rubric: rubric([pt("contusion", "La contusión pulmonar causa la hipoxemia.", "contusion"), pt("analgesia", "Analgesia y oxígeno.", "analgesia", "oxigeno", "dolor")]),
    hints: hints("¿Qué hay debajo de las costillas rotas?", "Pulmón golpeado.", "¿Qué le pasa a ese pulmón?", "Se contunde y no oxigena."),
    explanation: "Tratar el dolor es parte de tratar la respiración.",
    difficulty: 3,
    citations: [ref("atls")],
  }),
];

/* ---------------- Acto VII: después ---------------- */
export const M111_ACTO7: Item[] = [
  free({
    id: "m111-asplenia",
    speaker: "vega",
    prompt: "La madre de Facundo pregunta: «¿Tiene que cuidarse de algo ahora que no tiene bazo?».",
    assesses: [{ concept: "trauma-asplenia", level: 4 }],
    model: "Si. Sin bazo tiene mas riesgo de infecciones graves por bacterias encapsuladas: neumococo, meningococo y Haemophilus influenzae b. Hay que vacunarlo contra las tres, y que sepa que la fiebre es una urgencia y tiene que consultar enseguida, avisando que no tiene bazo.",
    rubric: rubric(
      [pt("encapsuladas", "Riesgo por bacterias encapsuladas.", "encapsulad", "neumococo"), pt("vacunas", "Vacunas contra neumococo, meningococo y Haemophilus.", "vacun"), pt("fiebre", "La fiebre es una urgencia.", "fiebre")],
      [],
      [pen("nada", "Dice que no hace falta nada.", { keywords: ["no hace falta nada"], misconception: "trauma-sin-bazo-nada" })],
    ),
    hints: hints("¿Qué filtra el bazo?", "Bacterias encapsuladas.", "¿Cómo se previene?", "Con vacunas."),
    explanation: "La esplenectomía cambia el plan de vacunas para siempre.",
    difficulty: 3,
    citations: [ref("msal-vacunas-asplenia")],
    verify: ["Esquema vigente."],
  }),
  choice({
    id: "m111-prevencion",
    speaker: "sofia",
    prompt: "Facundo trabajaba de repartidor. ¿Qué medidas previenen lesiones como la suya? Marcá todas.",
    assesses: [{ concept: "trauma-prevencion", level: 3 }],
    multiple: true,
    options: [
      opt("casco", "Casco homologado y bien abrochado", true, "Reduce la muerte y el trauma de cráneo."),
      opt("alcohol", "No manejar después de tomar alcohol", true, "Aumenta mucho el riesgo de siniestro."),
      opt("trabajo", "Condiciones laborales que no premien la velocidad", true, "Los repartidores tienen un riesgo particular."),
      opt("velocidad", "Velocidad adecuada y diseño vial seguro", true, "Menos energía en el impacto."),
      opt("suerte", "Nada: los choques son accidentes inevitables", false, "Son lesiones previsibles y prevenibles."),
    ],
    hints: hints("¿Qué protege la cabeza?", "El casco.", "¿Y lo que no depende del motociclista?", "Trabajo y diseño vial."),
    explanation: "Por eso muchos prefieren «siniestro» a «accidente».",
    difficulty: 1,
    citations: [ref("phtls")],
  }),
];

export const M111_RONDA7: Item[] = [
  choice({
    id: "m111-r7-encapsulados",
    speaker: "nico",
    prompt: "¿Por qué el bazo es tan importante contra las bacterias encapsuladas?",
    assesses: [{ concept: "trauma-asplenia", level: 3 }],
    options: [
      opt("filtro", "Porque filtra la sangre, fagocita bacterias opsonizadas y produce anticuerpos IgM contra los polisacáridos de la cápsula", true, "Sin bazo, la cápsula protege a la bacteria."),
      opt("glucosa", "Porque regula la glucemia", false, "No es su función."),
      opt("plaquetas", "Porque fabrica plaquetas", false, "Las plaquetas se producen en la médula ósea."),
    ],
    hints: hints("¿Qué pasa por el bazo?", "Toda la sangre.", "¿Qué anticuerpo arma contra la cápsula?", "La IgM."),
    explanation: "Fisiología e inmunología explican la indicación de vacunas.",
    difficulty: 3,
    citations: [ref("guyton-trauma")],
  }),
  tf({
    id: "m111-r7-tac",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Un politraumatizado inestable debe ir primero a la tomografía de cuerpo entero para no perder lesiones.",
    answer: false,
    assesses: [{ concept: "trauma-abcde", level: 4 }],
    model: "Falso. El paciente inestable no va al tomografo: se hace la revision primaria, se resuelve lo que amenaza la vida y, si sigue inestable con una fuente identificada, va al quirofano. La tomografia es para el paciente estable.",
    rubric: rubric([pt("inestable", "El inestable no va al tomógrafo.", "no va", "inestable"), pt("quirofano", "Revisión primaria y quirófano.", "quirofano", "revision primaria")], [pt("estable", "La tomografía es para el estable.", "estable")], [pen("tac", "Acepta la tomografía primero.", { keywords: ["primero la tomografia"], misconception: "trauma-tac-primero" })]),
    hints: hints("¿Qué pasa si se descompensa en el tomógrafo?", "No hay cómo reanimarlo bien.", "¿Adónde va el inestable?", "Al quirófano."),
    explanation: "La «rosquilla de la muerte»: no se lleva al inestable al tomógrafo.",
    difficulty: 3,
    citations: [ref("atls")],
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

export const M111_MESA: Item[] = [
  mesa("m111-o-abcde", "Contame la revisión primaria del politraumatizado.", "trauma-abcde",
    "Primero controlo la hemorragia exanguinante externa. Despues la via aerea con restriccion cervical, la respiracion buscando neumotorax a tension y hemotorax, la circulacion con control del sangrado y reposicion, el deficit neurologico con Glasgow y pupilas, y la exposicion completa evitando la hipotermia. Cada problema se resuelve al encontrarlo y se reevalua.",
    [pt("hemorragia", "Hemorragia exanguinante.", "hemorragia", "exanguinante"), pt("via-aerea", "Vía aérea con restricción cervical.", "via aerea", "cervical"), pt("circulacion", "Circulación y control del sangrado.", "circulacion", "sangrado"), pt("exposicion", "Déficit y exposición.", "glasgow", "exposicion", "hipotermia")], "atls"),
  mesa("m111-o-tension", "Explicame el neumotórax a tensión: mecanismo, clínica y tratamiento.", "trauma-neumotorax-tension",
    "El aire entra a la pleura y no sale, sube la presion, colapsa el pulmon y el mediastino se desplaza y comprime las venas cavas: cae el retorno venoso y aparece un shock obstructivo. Da disnea, hipotension, yugulares ingurgitadas, desviacion traqueal, ausencia de murmullo y timpanismo. Es clinico: descompresion inmediata con aguja o toracostomia y luego tubo de torax.",
    [pt("valvula", "Mecanismo valvular.", "no sale", "valvul"), pt("retorno", "Cae el retorno venoso.", "retorno venoso", "cavas"), pt("clinica", "Clínica: yugulares, tráquea, timpanismo.", "yugulares", "traquea", "timpanismo"), pt("descompresion", "Descompresión inmediata.", "descompresion", "aguja")], "atls"),
  mesa("m111-o-shock", "Contame el shock hemorrágico: fisiología y clasificación.", "trauma-shock",
    "Es una perfusion insuficiente por perdida de sangre. Los barorreceptores activan el simpatico: taquicardia y vasoconstriccion de piel, musculo y rinon para preservar cerebro y corazon. Por eso la presion cae tarde. Clase I menos del 15 %, clase II del 15 al 30 % con taquicardia, clase III del 30 al 40 % con hipotension, y clase IV mas del 40 %.",
    [pt("perfusion", "Perfusión insuficiente.", "perfusion"), pt("simpatico", "Compensación simpática.", "simpatico", "barorreceptores"), pt("tarde", "La presión cae tarde.", "cae tarde", "tarde"), pt("clases", "Clases por porcentaje.", "clase")], "guyton-trauma"),
  mesa("m111-o-reanimacion", "¿Cómo reanimás un shock hemorrágico?", "trauma-reanimacion",
    "Lo central es controlar la fuente del sangrado. Coloco dos accesos gruesos, doy cristaloides tibios en volumen limitado y sangre temprano, con plasma y plaquetas equilibrados si hace falta transfusion masiva, acido tranexamico precoz e hipotension permisiva hasta controlar el sangrado, salvo trauma de craneo. Evito la triada letal: hipotermia, acidosis y coagulopatia.",
    [pt("fuente", "Control de la fuente.", "fuente", "controlar el sangrado"), pt("sangre", "Sangre temprana y cristaloides limitados.", "sangre", "limitado"), pt("permisiva", "Hipotensión permisiva.", "permisiva"), pt("triada", "Evitar la tríada letal.", "triada", "hipotermia")], "atls"),
  mesa("m111-o-abdomen", "¿Cómo estudiás y decidís en el trauma cerrado de abdomen?", "trauma-fast",
    "Con el FAST en la sala de reanimacion busco liquido en pericardio, espacio hepatorrenal, esplenorrenal y pelvis. Si el paciente esta inestable con FAST positivo, va a laparotomia. Si esta estable, tomografia con contraste, y muchas lesiones de bazo o higado se tratan sin cirugia con vigilancia en un centro con quirofano.",
    [pt("fast", "FAST y sus ventanas.", "fast"), pt("inestable", "Inestable con FAST positivo: laparotomía.", "laparotomia"), pt("estable", "Estable: tomografía.", "tomografia"), pt("no-operatorio", "Tratamiento no operatorio en el estable.", "sin cirugia", "no operatorio")], "atls"),
  mesa("m111-o-integracion", "Integrá: ¿qué une a Facundo con Elsa y con Tomás?", "trauma-shock",
    "Con Elsa comparte el shock, pero el de ella era distributivo por la sepsis, con vasodilatacion, y el de Facundo es hemorragico, con vasoconstriccion y piel fria; la reanimacion y el control de la causa son el centro en ambos. Con Tomas comparte el abdomen quirurgico: en los dos la estabilidad del paciente decide si va al quirofano o se estudia mas.",
    [pt("elsa", "Shock séptico distributivo vs hemorrágico.", "distributivo", "sepsis"), pt("piel", "Diferencia en la piel o los vasos.", "vasodilatacion", "vasoconstriccion", "piel fria"), pt("causa", "Control de la causa en ambos.", "causa", "fuente"), pt("tomas", "Abdomen quirúrgico y estabilidad.", "quirofano", "estabilidad")], "atls"),
];
