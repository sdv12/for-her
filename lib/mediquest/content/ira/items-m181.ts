import { chain, choice, connect, decision, free, hints, opt, order, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 18.1 (Francesca, 16 meses): bronquiolitis por virus sincicial respiratorio en una ex prematura; el hermano con laringitis. */

/* ---------------- Acto I: la guardia de invierno ---------------- */
export const M181_ACTO1: Item[] = [
  free({
    id: "m181-def",
    speaker: "vega",
    prompt: "¿Qué es una bronquiolitis?",
    assesses: [{ concept: "ira-definicion", level: 2 }],
    model: "Es el primer episodio de sibilancias en un menor de 2 anos, precedido por un cuadro catarral, por una infeccion viral de los bronquiolos, casi siempre por virus sincicial respiratorio. Es la infeccion respiratoria baja mas frecuente del lactante en invierno.",
    rubric: rubric([pt("primer", "Primer episodio de sibilancias.", "primer episodio", "sibilancias"), pt("edad", "Menor de 2 años.", "2 anos", "lactante"), pt("viral", "Viral, sobre todo VSR.", "viral", "sincicial", "vsr")]),
    hints: hints("¿A qué edad?", "Menores de 2 años.", "¿Qué virus es el más frecuente?", "El sincicial respiratorio."),
    explanation: "Primer episodio, menor de 2 años, catarro previo: las tres condiciones.",
    difficulty: 1,
    citations: [ref("sap-ira")],
  }),
  free({
    id: "m181-sospecha",
    speaker: "nico",
    prompt: "Francesca, 16 meses, ex prematura: dos días de mocos y ahora tos, respira rápido y come la mitad. Frecuencia respiratoria 56, tiraje subcostal, sibilancias y rales en ambos campos, saturación 91 %, temperatura 37,8. ¿Qué tiene y qué tan grave es?",
    assesses: [{ concept: "ira-gravedad", level: 4 }],
    model: "Una bronquiolitis, por el primer episodio de sibilancias con catarro previo en una menor de 2 anos. Es moderada a grave: taquipnea, tiraje, saturacion menor de 92 % y rechazo parcial del alimento, con el factor de riesgo de la prematurez. Necesita oxigeno e internacion.",
    rubric: rubric(
      [pt("bronquiolitis", "Bronquiolitis.", "bronquiolitis"), pt("gravedad", "Moderada a grave.", "grave", "moderada"), pt("saturacion", "Saturación menor de 92 %.", "92", "saturacion")],
      [pt("internar", "Internar con oxígeno.", "internacion", "internar", "oxigeno")],
    ),
    hints: hints("¿La fiebre mide la gravedad?", "No: la mide la dificultad respiratoria.", "¿Qué saturación preocupa?", "Menos de 92 %."),
    explanation: "Una febrícula no tranquiliza si la saturación es baja.",
    difficulty: 2,
    citations: [ref("sap-ira")],
  }),
  chain({
    id: "m181-cadena-taquipnea",
    prompt: "¿Por qué Francesca respira tan rápido? Armá la cadena.",
    assesses: [{ concept: "ira-bronquiolitis", level: 3 }],
    start: "El virus sincicial respiratorio infecta los bronquiolos",
    end: "Taquipnea y tiraje",
    links: [
      { id: "necrosis", label: "Necrosis del epitelio, edema y moco" },
      { id: "tapones", label: "Se forman tapones en vías de calibre muy pequeño" },
      { id: "atrapamiento", label: "Atrapamiento de aire y atelectasias" },
      { id: "hipoxemia", label: "Se altera la ventilación-perfusión: hipoxemia" },
    ],
    traps: [{ id: "fiebre", label: "Respira rápido por la fiebre", why: "Con 37,8 la fiebre no explica 56 respiraciones por minuto ni la saturación baja." }],
    hints: hints("¿Qué tapa los bronquiolos?", "Moco, edema y restos celulares.", "¿Qué pasa con el oxígeno?", "Baja la saturación."),
    explanation: "Vía aérea chica más tapones: el lactante tiene poca reserva.",
    difficulty: 3,
    citations: [ref("nelson-ira")],
  }),
];

export const M181_RONDA1: Item[] = [
  connect({
    id: "m181-r1-signos",
    speaker: "nico",
    prompt: "Uní cada signo con lo que indica.",
    assesses: [{ concept: "ira-gravedad", level: 2 }],
    left: [
      { id: "aleteo", label: "Aleteo nasal" },
      { id: "quejido", label: "Quejido espiratorio" },
      { id: "apnea", label: "Pausas respiratorias" },
      { id: "rechazo", label: "Rechazo del alimento" },
    ],
    right: [
      { id: "esfuerzo", label: "Intenta bajar la resistencia de la vía aérea" },
      { id: "peep", label: "Cierra la glotis para no colapsar los alvéolos" },
      { id: "apneas", label: "Riesgo, sobre todo en menores de 3 meses y prematuros" },
      { id: "deshidratacion", label: "No puede respirar y comer a la vez: riesgo de deshidratación" },
    ],
    pairs: [
      ["aleteo", "esfuerzo"],
      ["quejido", "peep"],
      ["apnea", "apneas"],
      ["rechazo", "deshidratacion"],
    ],
    hints: hints("¿Qué hace la glotis en el quejido?", "Se cierra al espirar.", "¿Por qué come menos?", "Respira por la nariz y está tapada."),
    explanation: "Cada signo es una forma de compensar; cuando faltan, el niño se agota.",
    difficulty: 2,
    citations: [ref("sap-ira")],
  }),
  choice({
    id: "m181-r1-internar",
    speaker: "nico",
    prompt: "¿Qué motiva internar a un lactante con bronquiolitis? Marcá todos.",
    assesses: [{ concept: "ira-gravedad", level: 3 }],
    multiple: true,
    options: [
      opt("saturacion", "Saturación menor de 92 %", true, "Necesita oxígeno."),
      opt("alimento", "Rechazo del alimento o deshidratación", true, "No puede sostener la hidratación."),
      opt("apneas", "Apneas", true, "Riesgo de paro."),
      opt("riesgo", "Dificultad importante en un menor de 3 meses o prematuro", true, "Evolucionan peor."),
      opt("mocos", "Muchos mocos sin dificultad respiratoria", false, "Se maneja en casa con aspiración y pautas."),
    ],
    hints: hints("¿Qué saturación es el corte?", "Menos de 92 %.", "¿Qué pasa si no come?", "Se deshidrata."),
    explanation: "La mayoría se trata en casa: se interna por oxígeno, alimentación o riesgo.",
    difficulty: 2,
    citations: [ref("sap-ira")],
    verify: ["Criterios vigentes."],
  }),
];

/* ---------------- Acto II: el examen y los estudios ---------------- */
export const M181_ACTO2: Item[] = [
  decision({
    id: "m181-estudios",
    speaker: "sofia",
    prompt: "¿Qué estudios pedís para Francesca?",
    assesses: [{ concept: "ira-diagnostico", level: 3 }],
    options: [
      { id: "saturometria", label: "Saturometría continua", relevance: "clave", why: "Define la necesidad de oxígeno." },
      { id: "puntaje", label: "Puntaje de gravedad seriado", relevance: "clave", why: "Sigue la evolución." },
      { id: "virus", label: "Detección de virus en secreciones", relevance: "util", why: "Organiza el aislamiento en la sala." },
      { id: "rx", label: "Radiografía de tórax de rutina", relevance: "innecesario", why: "No cambia la conducta en una bronquiolitis típica." },
      { id: "pcr", label: "Hemograma y PCR de rutina", relevance: "innecesario", why: "No distinguen bien y llevan a dar antibióticos." },
    ],
    hints: hints("¿El diagnóstico es clínico o por imágenes?", "Clínico.", "¿Qué medís en forma continua?", "La saturación."),
    explanation: "En la bronquiolitis, pedir de más lleva a tratar de más.",
    difficulty: 2,
    citations: [ref("sap-ira"), ref("aap-bronquiolitis")],
  }),
  free({
    id: "m181-anatomia",
    speaker: "vega",
    prompt: "¿Por qué la misma infección que a un adulto le da un resfrío a Francesca la deja sin aire?",
    assesses: [{ concept: "ira-anatomia", level: 4 }],
    model: "Porque sus vias aereas son de calibre pequeno y la resistencia es inversamente proporcional al radio a la cuarta: un poco de edema reduce mucho el flujo. Ademas respira casi solo por la nariz, tiene las costillas horizontales y un diafragma con poca reserva, y menos ventilacion colateral.",
    rubric: rubric([
      pt("calibre", "Vías de calibre pequeño.", "calibre", "pequen", "chica"),
      pt("radio", "Resistencia y radio a la cuarta.", "radio", "cuarta"),
      pt("reserva", "Poca reserva: nariz, costillas, diafragma.", "nariz", "nasal", "diafragma", "costillas"),
    ]),
    hints: hints("¿Cómo cambia la resistencia con el radio?", "Con el radio a la cuarta.", "¿Por dónde respira un lactante?", "Por la nariz."),
    explanation: "La ley de Poiseuille explica la mitad de la pediatría respiratoria.",
    difficulty: 3,
    citations: [ref("guyton-ira"), ref("nelson-ira")],
  }),
];

export const M181_RONDA2: Item[] = [
  tf({
    id: "m181-r2-rx",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Para diagnosticar una bronquiolitis hace falta una radiografía de tórax.",
    answer: false,
    assesses: [{ concept: "ira-diagnostico", level: 2 }],
    model: "Falso. El diagnostico es clinico. La radiografia se reserva para cuadros graves, atipicos o con mala evolucion; de rutina puede mostrar atelectasias que se confunden con neumonia y llevan a dar antibioticos.",
    rubric: rubric([pt("clinico", "Diagnóstico clínico.", "clinico"), pt("atelectasia", "Atelectasias que se confunden.", "atelectasia", "confund")]),
    hints: hints("¿Cómo se diagnostica?", "Con la clínica.", "¿Qué puede confundir en la placa?", "Las atelectasias."),
    explanation: "Una atelectasia no es una neumonía.",
    difficulty: 1,
    citations: [ref("aap-bronquiolitis")],
  }),
  choice({
    id: "m181-r2-tal",
    speaker: "sofia",
    prompt: "¿Qué evalúa el puntaje de Tal modificado? Marcá todos.",
    assesses: [{ concept: "ira-gravedad", level: 2 }],
    multiple: true,
    options: [
      opt("fr", "Frecuencia respiratoria", true, "Según la edad."),
      opt("sibilancias", "Sibilancias", true, "Su extensión."),
      opt("tiraje", "Uso de músculos accesorios (tiraje)", true, "Trabajo respiratorio."),
      opt("sat", "Saturación o cianosis", true, "Oxigenación."),
      opt("temperatura", "Temperatura", false, "La fiebre no mide la gravedad respiratoria."),
    ],
    hints: hints("¿La fiebre entra en el puntaje?", "No, no entra.", "¿Cuántos ítems tiene?", "Cuatro."),
    explanation: "Un puntaje permite que todo el equipo hable el mismo idioma.",
    difficulty: 2,
    citations: [ref("sap-ira")],
    verify: ["Versión vigente del puntaje."],
  }),
];

/* ---------------- Acto III: el tratamiento ---------------- */
export const M181_ACTO3: Item[] = [
  decision({
    id: "m181-tratamiento",
    speaker: "vega",
    prompt: "¿Qué le indicás a Francesca en la sala?",
    assesses: [{ concept: "ira-bronq-tratamiento", level: 4 }],
    options: [
      { id: "oxigeno", label: "Oxígeno para mantener la saturación en 92 % o más", relevance: "clave", why: "Corrige la hipoxemia." },
      { id: "aspiracion", label: "Aspiración de secreciones nasales", relevance: "clave", why: "Respira por la nariz: destaparla ayuda a respirar y comer." },
      { id: "alimentacion", label: "Alimentación fraccionada o hidratación endovenosa si no tolera", relevance: "clave", why: "Previene la deshidratación." },
      { id: "corticoide", label: "Corticoide sistémico", relevance: "innecesario", why: "No mostró beneficio en la bronquiolitis." },
      { id: "antitusivo", label: "Jarabe para la tos", relevance: "riesgoso", why: "No sirve y puede ser peligroso en menores de 2 años." },
    ],
    hints: hints("¿La bronquiolitis tiene tratamiento específico?", "No: es de sostén.", "¿Por dónde respira?", "Por la nariz."),
    explanation: "Oxígeno, nariz destapada y buena hidratación: el resto no cambia la evolución.",
    difficulty: 3,
    citations: [ref("sap-ira"), ref("aap-bronquiolitis")],
    verify: ["Umbral de saturación vigente."],
  }),
  free({
    id: "m181-sin-antibiotico",
    speaker: "sofia",
    prompt: "La abuela pregunta por qué no le dan antibiótico si «tiene el pecho lleno». ¿Qué le explicás?",
    assesses: [{ concept: "ira-bronq-tratamiento", level: 3 }],
    model: "Que la bronquiolitis la causa un virus y los antibioticos solo sirven contra bacterias: no la acortan ni la mejoran, y pueden dar diarrea, alergias y resistencia. Los ruidos del pecho son parte del cuadro viral. Si aparecieran signos de una infeccion bacteriana, como una otitis o una neumonia, ahi si se indicaria.",
    rubric: rubric([
      pt("virus", "Es viral.", "virus", "viral"),
      pt("bacterias", "Los antibióticos solo sirven contra bacterias.", "bacteria"),
      pt("efectos", "Tienen efectos adversos y resistencia.", "resistencia", "diarrea", "alergia"),
    ]),
    hints: hints("¿Qué la causa?", "Un virus.", "¿Qué riesgos tiene dar antibióticos de más?", "Efectos adversos y resistencia."),
    explanation: "Explicar bien evita que la familia lo pida en otro lado.",
    difficulty: 2,
    citations: [ref("aap-bronquiolitis")],
  }),
];

export const M181_RONDA3: Item[] = [
  choice({
    id: "m181-r3-alarma",
    speaker: "nico",
    prompt: "¿Qué signos de alarma le enseñás a la familia para el alta? Marcá todos.",
    assesses: [{ concept: "ira-gravedad", level: 2 }],
    multiple: true,
    options: [
      opt("hundimiento", "Que se le hunda el pecho o las costillas al respirar", true, "Tiraje."),
      opt("color", "Labios morados o color gris", true, "Cianosis."),
      opt("come", "Que no quiera comer o moje pocos pañales", true, "Deshidratación."),
      opt("pausas", "Pausas al respirar o que esté muy dormida", true, "Apneas o agotamiento."),
      opt("tos", "Que siga con tos una semana más", false, "La tos puede durar semanas sin ser grave."),
    ],
    hints: hints("¿Qué se ve en el pecho?", "Que se hunde.", "¿Cómo se ve la deshidratación?", "Pocos pañales mojados."),
    explanation: "Los padres son el monitor más importante después del alta.",
    difficulty: 1,
    citations: [ref("sap-ira")],
  }),
  tf({
    id: "m181-r3-kinesio",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La kinesioterapia respiratoria de rutina acorta la internación por bronquiolitis.",
    answer: false,
    assesses: [{ concept: "ira-bronq-tratamiento", level: 2 }],
    model: "Falso. Los estudios no mostraron que la kinesioterapia de rutina acorte la internacion ni mejore la evolucion de la bronquiolitis; puede molestar y aumentar el trabajo respiratorio. Se reserva para situaciones especificas.",
    rubric: rubric([pt("nomostro", "No mostró beneficio.", "no mostr", "no acorta"), pt("rutina", "No de rutina.", "rutina")]),
    hints: hints("¿Hay evidencia de beneficio?", "No, no la hay.", "¿Puede empeorar algo?", "El trabajo respiratorio."),
    explanation: "Hacer algo no siempre es mejor que observar bien.",
    difficulty: 2,
    citations: [ref("aap-bronquiolitis")],
  }),
];

/* ---------------- Acto IV: qué pasa adentro ---------------- */
export const M181_ACTO4: Item[] = [
  chain({
    id: "m181-cadena-riesgo",
    prompt: "¿Por qué Francesca tiene más riesgo que otros lactantes? Armá la cadena.",
    assesses: [{ concept: "ira-riesgo", level: 4 }],
    start: "Nació a las 34 semanas, dejó el pecho a los 2 meses y la mamá fuma",
    end: "Más riesgo de bronquiolitis grave",
    links: [
      { id: "igg", label: "Recibió menos IgG materna, que pasa sobre todo en el último trimestre" },
      { id: "iga", label: "No recibe la IgA de la leche materna" },
      { id: "pulmon", label: "Su pulmón y su vía aérea son más chicos e inmaduros" },
      { id: "humo", label: "El humo daña el epitelio y la limpieza de los cilios" },
    ],
    traps: [{ id: "vacunas", label: "Tiene más riesgo porque recibió muchas vacunas", why: "Las vacunas protegen contra las infecciones respiratorias; no aumentan el riesgo." }],
    hints: hints("¿Cuándo pasa la IgG por la placenta?", "Al final del embarazo.", "¿Qué aporta la leche materna?", "IgA secretora."),
    explanation: "Cada factor de riesgo es una oportunidad de prevención.",
    difficulty: 3,
    citations: [ref("nelson-ira")],
  }),
  free({
    id: "m181-inmunidad",
    speaker: "vega",
    prompt: "¿Por qué los lactantes de 2 a 6 meses son tan vulnerables a las infecciones?",
    assesses: [{ concept: "ira-inmunologia", level: 3 }],
    model: "Porque la IgG que paso por la placenta va bajando y llega a su punto mas bajo entre los 3 y 6 meses, mientras su propia produccion de anticuerpos todavia es baja. La leche materna los protege con IgA secretora. Por eso se vacuna a la embarazada y se insiste con la lactancia.",
    rubric: rubric([
      pt("igg", "Baja la IgG materna.", "igg", "materna"),
      pt("propia", "Su producción propia es baja.", "propia", "inmadur"),
      pt("iga", "IgA de la leche.", "iga", "leche"),
    ]),
    hints: hints("¿Qué anticuerpo pasa por la placenta?", "La IgG.", "¿Qué aporta la leche?", "IgA secretora."),
    explanation: "Vacunar a la madre es vacunar al bebé de los primeros meses.",
    difficulty: 3,
    citations: [ref("nelson-ira")],
  }),
];

export const M181_RONDA4: Item[] = [
  order({
    id: "m181-r4-evolucion",
    speaker: "sofia",
    prompt: "Ordená la evolución típica de una bronquiolitis.",
    assesses: [{ concept: "ira-bronquiolitis", level: 2 }],
    steps: [
      { id: "catarro", label: "Catarro y febrícula por 2 o 3 días" },
      { id: "tos", label: "Tos, taquipnea y sibilancias" },
      { id: "pico", label: "Pico de gravedad entre los días 3 y 5" },
      { id: "mejora", label: "Mejoría en 1 a 2 semanas" },
      { id: "tosresidual", label: "La tos puede seguir algunas semanas más" },
    ],
    hints: hints("¿Qué viene primero?", "El catarro.", "¿Cuándo es el peor momento?", "Entre los días 3 y 5."),
    explanation: "Avisar del pico evita que la familia piense que el tratamiento falla.",
    difficulty: 1,
    citations: [ref("nelson-ira")],
  }),
  connect({
    id: "m181-r4-virus",
    speaker: "sofia",
    prompt: "Uní cada virus con el cuadro típico.",
    assesses: [{ concept: "ira-definicion", level: 2 }],
    left: [
      { id: "vsr", label: "Virus sincicial respiratorio" },
      { id: "parainfluenza", label: "Parainfluenza" },
      { id: "influenza", label: "Influenza" },
      { id: "adenovirus", label: "Adenovirus" },
    ],
    right: [
      { id: "bronquiolitis", label: "Bronquiolitis" },
      { id: "crup", label: "Laringitis (crup)" },
      { id: "gripe", label: "Fiebre alta, decaimiento y dolores" },
      { id: "faringoconjuntival", label: "Fiebre faringoconjuntival" },
    ],
    pairs: [
      ["vsr", "bronquiolitis"],
      ["parainfluenza", "crup"],
      ["influenza", "gripe"],
      ["adenovirus", "faringoconjuntival"],
    ],
    hints: hints("¿Qué virus da tos perruna?", "El parainfluenza.", "¿Cuál da ojos rojos con faringitis?", "El adenovirus."),
    explanation: "El adenovirus puede dar exudado y fiebre alta: imita al estreptococo.",
    difficulty: 2,
    citations: [ref("nelson-ira")],
  }),
];

/* ---------------- Acto V: el hermano ---------------- */
export const M181_ACTO5: Item[] = [
  decision({
    id: "m181-laringitis",
    speaker: "sofia",
    prompt: "Benjamín, el hermano de 3 años, se despertó con tos perruna, disfonía y estridor que se escucha en reposo. Afebril, saturación 96 %. ¿Qué hacés?",
    assesses: [{ concept: "ira-laringitis", level: 4 }],
    options: [
      { id: "dexametasona", label: "Dexametasona en dosis única", relevance: "clave", why: "Reduce el edema subglótico en horas." },
      { id: "adrenalina", label: "Adrenalina nebulizada y observación", relevance: "clave", why: "Estridor en reposo: efecto rápido, y hay que vigilar el rebote." },
      { id: "calma", label: "Que esté tranquilo en brazos de la mamá", relevance: "util", why: "El llanto empeora la obstrucción." },
      { id: "vapor", label: "Nebulizar con vapor de agua caliente", relevance: "innecesario", why: "No mostró beneficio y puede quemar." },
      { id: "antibiotico", label: "Antibiótico", relevance: "innecesario", why: "Es viral." },
    ],
    hints: hints("¿Qué baja el edema por horas?", "La dexametasona.", "¿Qué actúa en minutos?", "La adrenalina nebulizada."),
    explanation: "Estridor en reposo: adrenalina y corticoide.",
    difficulty: 3,
    citations: [ref("nelson-ira")],
    verify: ["Dosis vigentes."],
  }),
  free({
    id: "m181-faringitis",
    speaker: "vega",
    prompt: "Si Benjamín tuviera 7 años, fiebre de 39, placas en las amígdalas, ganglios dolorosos y no tuviera tos, ¿qué harías?",
    assesses: [{ concept: "ira-faringitis", level: 4 }],
    model: "Sospecho una faringitis estreptococica: mayor de 3 anos, fiebre, exudado, adenopatias y sin tos. La confirmo con un test rapido o un cultivo de fauces y, si es positivo, indico amoxicilina por 10 dias o penicilina benzatinica, para prevenir la fiebre reumatica.",
    rubric: rubric([
      pt("estreptococo", "Faringitis estreptocócica.", "estreptococ"),
      pt("confirmar", "Confirmar con test rápido o cultivo.", "test rapido", "cultivo"),
      pt("amoxicilina", "Amoxicilina 10 días o penicilina.", "amoxicilina", "penicilina"),
    ], [pt("reumatica", "Prevenir la fiebre reumática.", "reumatica")]),
    hints: hints("¿Tiene tos?", "No: eso apoya el estreptococo.", "¿Cómo se confirma?", "Test rápido o cultivo."),
    explanation: "Diez días de antibiótico: no se corta cuando baja la fiebre.",
    difficulty: 3,
    citations: [ref("nelson-ira")],
  }),
];

export const M181_RONDA5: Item[] = [
  choice({
    id: "m181-r5-neumonia",
    speaker: "nico",
    prompt: "¿Qué datos orientan a una neumonía bacteriana más que a una bronquiolitis? Marcá todos.",
    assesses: [{ concept: "ira-neumonia", level: 3 }],
    multiple: true,
    options: [
      opt("fiebre", "Fiebre alta y decaimiento", true, "Más sistémico."),
      opt("focal", "Rales o soplo en una sola zona", true, "Consolidación focal."),
      opt("sinsibilancias", "Ausencia de sibilancias", true, "Las sibilancias orientan a virus."),
      opt("mayor", "Edad mayor de 2 años", true, "Fuera de la edad de la bronquiolitis."),
      opt("catarro", "Catarro de dos días con sibilancias difusas", false, "Eso es la bronquiolitis típica."),
    ],
    hints: hints("¿Las sibilancias orientan a virus o bacteria?", "A virus.", "¿Rales en todo el pulmón o en una zona?", "En una zona."),
    explanation: "Focal, febril y sin sibilancias: pensá en neumonía.",
    difficulty: 2,
    citations: [ref("sap-ira")],
  }),
  tf({
    id: "m181-r5-amoxicilina",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La neumonía bacteriana del niño sin complicaciones se trata en forma ambulatoria con amoxicilina en dosis altas.",
    answer: true,
    assesses: [{ concept: "ira-neumonia", level: 2 }],
    model: "Verdadero. El germen principal es el neumococo, y la amoxicilina en dosis altas, de alrededor de 80 a 90 mg/kg por dia, lo cubre aun con sensibilidad intermedia. Se interna si hay signos de gravedad o el nino es muy pequeno.",
    rubric: rubric([pt("neumococo", "El germen es el neumococo.", "neumococo"), pt("dosis", "Dosis altas.", "80", "90", "dosis alta")]),
    hints: hints("¿Qué germen es el principal?", "El neumococo.", "¿Por qué dosis altas?", "Para cubrir la sensibilidad intermedia."),
    explanation: "La misma lógica que en el adulto de Fernando, con dosis por kilo.",
    difficulty: 2,
    citations: [ref("sap-ira")],
    verify: ["Dosis vigente."],
  }),
];

/* ---------------- Acto VI: la oreja ---------------- */
export const M181_ACTO6: Item[] = [
  free({
    id: "m181-otitis",
    speaker: "sofia",
    prompt: "Día 5: Francesca respira mejor, pero está irritable, con fiebre de 38,7 y se toca la oreja. La membrana timpánica derecha está abombada y roja. ¿Qué tiene y qué hacés?",
    assesses: [{ concept: "ira-otitis", level: 4 }],
    model: "Una otitis media aguda, complicacion frecuente despues de una infeccion viral porque la trompa de Eustaquio del nino es corta y horizontal. Los germenes son neumococo, Haemophilus influenzae no tipificable y Moraxella. Por ser menor de 2 anos indico amoxicilina, ademas de analgesia con paracetamol o ibuprofeno.",
    rubric: rubric([
      pt("otitis", "Otitis media aguda.", "otitis"),
      pt("trompa", "Trompa de Eustaquio corta y horizontal.", "trompa", "eustaquio"),
      pt("amoxicilina", "Amoxicilina por ser menor de 2 años.", "amoxicilina"),
    ], [pt("analgesia", "Analgesia.", "analgesia", "paracetamol", "ibuprofeno")]),
    hints: hints("¿Qué conducto comunica el oído con la faringe?", "La trompa de Eustaquio.", "¿Se observa o se trata en menores de 2 años?", "Se trata."),
    explanation: "La fiebre que vuelve después de mejorar obliga a buscar una complicación.",
    difficulty: 3,
    citations: [ref("nelson-ira")],
    verify: ["Criterios vigentes de tratamiento y observación."],
  }),
];

export const M181_RONDA6: Item[] = [
  choice({
    id: "m181-r6-alta",
    speaker: "sofia",
    prompt: "¿Qué tiene que cumplir Francesca para el alta? Marcá todos.",
    assesses: [{ concept: "ira-bronq-tratamiento", level: 3 }],
    multiple: true,
    options: [
      opt("saturacion", "Saturación adecuada sin oxígeno", true, "Sin necesidad de oxígeno."),
      opt("come", "Que se alimente bien", true, "Hidratación asegurada."),
      opt("dificultad", "Dificultad respiratoria leve o ausente", true, "Estable."),
      opt("familia", "Familia que entiende los signos de alarma y puede volver", true, "Control seguro."),
      opt("sinsibilancias", "Que no tenga ninguna sibilancia ni tos", false, "Pueden durar días o semanas."),
    ],
    hints: hints("¿Necesita estar sin tos?", "No, puede seguir con tos.", "¿Qué aprende la familia?", "Los signos de alarma."),
    explanation: "El alta no espera a que desaparezca la tos.",
    difficulty: 2,
    citations: [ref("sap-ira")],
  }),
  tf({
    id: "m181-r6-jarabes",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Los jarabes para la tos y los descongestivos no se recomiendan en menores de 2 años.",
    answer: true,
    assesses: [{ concept: "ira-farmacos", level: 2 }],
    model: "Verdadero. No demostraron beneficio y pueden dar efectos adversos graves, como depresion respiratoria con los antitusivos o arritmias con los descongestivos. La tos ayuda a limpiar la via aerea.",
    rubric: rubric([pt("beneficio", "Sin beneficio.", "beneficio"), pt("adversos", "Efectos adversos graves.", "adverso", "depresion", "arritmia")]),
    hints: hints("¿Sirven?", "No demostraron beneficio.", "¿Son inocuos?", "No: pueden ser peligrosos."),
    explanation: "Miel para los mayores de un año, nunca para los menores.",
    difficulty: 1,
    citations: [ref("goodman-ira")],
  }),
];

/* ---------------- Acto VII: la prevención ---------------- */
export const M181_ACTO7: Item[] = [
  free({
    id: "m181-prevencion",
    speaker: "vega",
    prompt: "¿Qué medidas de prevención le indicás a la familia para el próximo invierno?",
    assesses: [{ concept: "ira-prevencion", level: 4 }],
    model: "Lavado de manos, ambientes ventilados, evitar el contacto con personas resfriadas y el humo de tabaco, y que la mama deje de fumar. Vacunas al dia: neumococo conjugada, Haemophilus influenzae b, tos convulsa y la antigripal; si vuelve a embarazarse, la vacuna contra el virus sincicial respiratorio en el embarazo. Y lactancia materna para el proximo bebe.",
    rubric: rubric([
      pt("manos", "Lavado de manos.", "manos"),
      pt("tabaco", "Sin humo de tabaco.", "tabaco", "fumar"),
      pt("vacunas", "Vacunas al día.", "vacuna", "antigripal", "neumococo"),
    ], [pt("vsr", "Vacuna contra el VSR en el embarazo.", "sincicial", "vsr")]),
    hints: hints("¿Qué medida es la más simple?", "Lavarse las manos.", "¿Qué vacuna recibe la embarazada?", "La del virus sincicial respiratorio."),
    explanation: "La campaña de invierno empieza en el otoño.",
    difficulty: 2,
    citations: [ref("msal-vacunas-ira"), ref("sap-ira")],
    verify: ["Vacunas vigentes del calendario."],
  }),
];

export const M181_RONDA7: Item[] = [
  choice({
    id: "m181-r7-vacunas",
    speaker: "nico",
    prompt: "¿Qué vacunas previenen infecciones respiratorias en los niños? Marcá todas.",
    assesses: [{ concept: "ira-prevencion", level: 2 }],
    multiple: true,
    options: [
      opt("neumococo", "Neumococo conjugada", true, "Neumonía y otitis."),
      opt("hib", "Haemophilus influenzae b", true, "Neumonía, epiglotitis y meningitis."),
      opt("pertussis", "Tos convulsa (en la quíntuple, la séxtuple y la triple bacteriana)", true, "Coqueluche."),
      opt("gripe", "Antigripal", true, "Influenza."),
      opt("bcg", "BCG para prevenir la bronquiolitis", false, "La BCG protege de las formas graves de tuberculosis, no de los virus respiratorios."),
    ],
    hints: hints("¿Qué bacteria da epiglotitis?", "Haemophilus influenzae b.", "¿La BCG protege de virus?", "No, de la tuberculosis."),
    explanation: "Gracias a las vacunas, la epiglotitis casi desapareció.",
    difficulty: 1,
    citations: [ref("msal-vacunas-ira")],
  }),
  tf({
    id: "m181-r7-lactancia",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La lactancia materna reduce la frecuencia y la gravedad de las infecciones respiratorias del lactante.",
    answer: true,
    assesses: [{ concept: "ira-inmunologia", level: 2 }],
    model: "Verdadero. La leche materna aporta IgA secretora, lactoferrina y otros factores que protegen las mucosas, y se asocia a menos internaciones por infecciones respiratorias.",
    rubric: rubric([pt("iga", "IgA secretora.", "iga"), pt("menos", "Menos infecciones e internaciones.", "menos", "internacion")]),
    hints: hints("¿Qué anticuerpo tiene la leche?", "La IgA secretora.", "¿Qué pasa con las internaciones?", "Bajan."),
    explanation: "La primera vacuna es la leche.",
    difficulty: 1,
    citations: [ref("nelson-ira")],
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

export const M181_MESA: Item[] = [
  mesa("m181-o-bronquiolitis", "Hablame de la bronquiolitis.", "ira-bronquiolitis",
    "Es el primer episodio de sibilancias en un menor de 2 anos con catarro previo, casi siempre por virus sincicial respiratorio, en otono e invierno. El virus produce necrosis del epitelio bronquiolar, edema y moco que tapan vias de calibre pequeno: atrapamiento, atelectasias e hipoxemia. El diagnostico es clinico y el tratamiento de sosten: oxigeno, aspiracion nasal e hidratacion.",
    [pt("definicion", "Primer episodio en menor de 2 años.", "primer episodio"), pt("vsr", "VSR.", "sincicial"), pt("fisiopato", "Tapones y atrapamiento.", "atrapamiento", "tapon"), pt("sosten", "Tratamiento de sostén.", "sosten", "oxigeno")], "sap-ira"),
  mesa("m181-o-gravedad", "¿Cómo evaluás la gravedad de un lactante con dificultad respiratoria?", "ira-gravedad",
    "Por la frecuencia respiratoria segun la edad, el tiraje, el aleteo, el quejido, la saturacion, las apneas, la coloracion, la alimentacion y el estado de conciencia, con un puntaje como el de Tal modificado. Interno si satura menos de 92 %, no se alimenta, tiene apneas o dificultad importante, sobre todo en menores de 3 meses, prematuros o con cardiopatia. La fiebre no mide la gravedad.",
    [pt("signos", "Taquipnea, tiraje, quejido.", "tiraje", "quejido", "aleteo"), pt("saturacion", "Saturación.", "saturacion", "92"), pt("tal", "Puntaje de Tal.", "tal"), pt("riesgo", "Grupos de riesgo.", "prematur", "3 meses")], "sap-ira"),
  mesa("m181-o-tratamiento", "¿Qué indicás y qué no indicás en una bronquiolitis?", "ira-bronq-tratamiento",
    "Indico oxigeno si la saturacion es menor de 92 %, aspiracion de secreciones nasales, alimentacion fraccionada o hidratacion endovenosa y control; alto flujo en los cuadros moderados a graves. No indico de rutina antibioticos, corticoides, kinesioterapia, radiografia ni antitusivos. El broncodilatador solo como prueba, y se sigue si hay respuesta clara.",
    [pt("oxigeno", "Oxígeno.", "oxigeno"), pt("aspiracion", "Aspiración nasal.", "aspiracion"), pt("noantibiotico", "No antibióticos ni corticoides.", "antibiotico", "corticoide"), pt("prueba", "Broncodilatador como prueba.", "prueba")], "aap-bronquiolitis"),
  mesa("m181-o-laringitis", "¿Cómo reconocés y tratás una laringitis?", "ira-laringitis",
    "Es una infeccion viral, sobre todo por parainfluenza, entre los 6 meses y los 3 anos. Da tos perruna, disfonia y estridor inspiratorio, de noche, por edema de la region subglotica, la mas estrecha de la laringe del nino. Trato con dexametasona en dosis unica y, si hay estridor en reposo, adrenalina nebulizada con observacion. Mantengo al nino tranquilo.",
    [pt("parainfluenza", "Parainfluenza.", "parainfluenza"), pt("clinica", "Tos perruna y estridor.", "perruna", "estridor"), pt("dexametasona", "Dexametasona.", "dexametasona"), pt("adrenalina", "Adrenalina nebulizada.", "adrenalina")], "nelson-ira"),
  mesa("m181-o-altas", "Hablame de la faringitis y la otitis en el niño.", "ira-faringitis",
    "La faringitis es casi siempre viral, sobre todo en menores de 3 anos. La estreptococica se sospecha en mayores de 3 con fiebre, exudado, adenopatias y sin tos; se confirma con test rapido o cultivo y se trata con amoxicilina 10 dias para prevenir la fiebre reumatica. La otitis media aguda aparece despues de un resfrio por la trompa corta y horizontal; neumococo, Haemophilus y Moraxella; amoxicilina en menores de 2 anos o cuadros graves.",
    [pt("viral", "Faringitis casi siempre viral.", "viral"), pt("estreptococo", "Estreptococo: confirmar y tratar.", "estreptococ", "test rapido"), pt("otitis", "Otitis y trompa.", "otitis", "trompa"), pt("amoxicilina", "Amoxicilina.", "amoxicilina")], "nelson-ira"),
  mesa("m181-o-integracion", "Integrá: ¿qué une a Francesca con Joaquín, Camila y Florencia?", "ira-prevencion",
    "Con Joaquin, la deshidratacion: un lactante que no puede comer por la dificultad respiratoria se deshidrata igual que uno con diarrea, y se evalua de la misma manera. Con Camila, las sibilancias: no todo lactante con bronquiolitis sera asmatico, pero las sibilancias recurrentes con atopia aumentan ese riesgo. Con Florencia, la prevencion en el embarazo: la vacuna contra el virus sincicial respiratorio a la embarazada protege al bebe en sus primeros meses.",
    [pt("deshidratacion", "Deshidratación.", "deshidrata"), pt("asma", "Sibilancias y asma.", "asma", "sibilancias"), pt("embarazo", "Vacuna en el embarazo.", "embaraz"), pt("vsr", "VSR.", "sincicial")], "sap-ira"),
];
