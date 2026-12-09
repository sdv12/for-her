import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 15.1: "Carmen, 68 años: se le cayó la taza". ACV isquémico cardioembólico. Completa: ocho actos. */

export const M151_DEBATES: DebateNode[] = [
  {
    id: "m151-d1-aspirina",
    speaker: "nico",
    claim: "Mientras esperamos la tomografía, démosle una aspirina: no perdemos tiempo.",
    truth: "falsa",
    assesses: [{ concept: "acv-trombolisis", level: 5 }],
    rubric: rubric(
      [
        pt("hemorragia", "Puede ser una hemorragia, que la aspirina empeora.", "hemorragia", "sangre"),
        pt("imagen", "Primero la tomografía.", "tomografia", "primero"),
      ],
      [pt("trombolisis", "Complica la trombolisis.", "trombolisis")],
      [pen("aspirina", "Acepta dar la aspirina.", { keywords: ["demosle una aspirina"], misconception: "acv-aspirina-antes" })],
    ),
    replies: {
      concede: [say("nico", "Ok: nada por boca ni antiagregantes hasta ver la tomografía."), say("vega", "Además, con la boca torcida, ¿cómo sabés que traga bien?")],
      askWhy: [say("nico", "¿No es buena la aspirina en el infarto?")],
      challenge: [say("sofia", "¿Ya sabés si es isquémico o hemorrágico? ¿Qué le hace la aspirina a un sangrado?")],
      explain: [say("vega", "Sin tomografía no sabemos si es una hemorragia, y la aspirina la empeoraría. Si es isquémico y se trombolisa, no se dan antiagregantes en las 24 horas siguientes. Y antes de dar algo por boca hay que evaluar la deglución.")],
    },
    citations: [ref("aha-acv")],
  },
  {
    id: "m151-d2-presion",
    speaker: "sofia",
    claim: "Tiene 178/96: bajémosla a 120/80 ya, que es lo normal.",
    truth: "falsa",
    assesses: [{ concept: "acv-presion", level: 5 }],
    rubric: rubric(
      [
        pt("penumbra", "La penumbra depende de la presión.", "penumbra", "autorregulacion"),
        pt("meta", "Para trombolisar alcanza con menos de 185/110.", "185", "180"),
      ],
      [pt("agranda", "Bajarla de golpe agranda el infarto.", "agranda", "empeora")],
      [pen("120", "Acepta bajarla a 120.", { keywords: ["bajemosla a 120"], misconception: "acv-bajar-presion" })],
    ),
    replies: {
      concede: [say("sofia", "Entendido: ya está debajo de 185/110, la dejamos y la controlamos."), say("vega", "La presión alta está regando la penumbra.")],
      askWhy: [say("sofia", "¿No es peligrosa la presión alta?")],
      challenge: [say("nico", "¿Qué pasa con la autorregulación en el tejido isquémico? ¿Cuál es la meta para trombolisar?")],
      explain: [say("vega", "En el ACV isquémico se pierde la autorregulación y la penumbra depende de la presión. Para trombolisar alcanza con menos de 185/110 antes y menos de 180/105 después. Bajarla bruscamente a valores normales puede agrandar el infarto.")],
    },
    citations: [ref("aha-acv")],
  },
  {
    id: "m151-d3-ait",
    speaker: "nico",
    claim: "Lo de la hermana se le pasó en 20 minutos: si hubiera consultado, la mandábamos a casa.",
    truth: "falsa",
    assesses: [{ concept: "acv-ait", level: 5 }],
    rubric: rubric(
      [
        pt("riesgo", "El AIT tiene alto riesgo de ACV en los días siguientes.", "riesgo", "alarma"),
        pt("estudio", "Se estudia y se trata con urgencia.", "urgente", "urgencia", "estudi"),
      ],
      [pt("prevencion", "Se inicia prevención secundaria.", "prevencion", "antiagreg")],
      [pen("casa", "Acepta mandarla a casa.", { keywords: ["la mandabamos a casa"], misconception: "acv-ait-casa" })],
    ),
    replies: {
      concede: [say("nico", "Ok: AIT es urgencia. Imagen, vasos del cuello, ECG y prevención."), say("vega", "El AIT es el aviso; Carmen es lo que pasa si no se escucha.")],
      askWhy: [say("nico", "¿Para qué estudiar algo que ya se fue?")],
      challenge: [say("sofia", "¿Cuándo es más alto el riesgo de un ACV después de un AIT?")],
      explain: [say("vega", "El riesgo de ACV después de un AIT es alto, sobre todo en los primeros días. Se estudia con urgencia para encontrar la causa, como una estenosis carotídea o una fibrilación auricular, y se inicia la prevención secundaria.")],
    },
    citations: [ref("aha-acv"), ref("harrison-acv")],
  },
  {
    id: "m151-d4-edad",
    speaker: "sofia",
    claim: "Tiene 68 y se puede caer: mejor aspirina que anticoagularla.",
    truth: "falsa",
    assesses: [{ concept: "acv-anticoagulacion", level: 5 }],
    rubric: rubric(
      [
        pt("beneficio", "El beneficio supera el riesgo de sangrado por caídas.", "beneficio", "supera"),
        pt("aspirina", "La aspirina no la reemplaza.", "aspirina no", "no reemplaza", "no previene"),
      ],
      [pt("caidas", "Se previenen las caídas.", "prevenir caidas", "caidas")],
      [pen("noanticoagular", "Acepta no anticoagular.", { keywords: ["mejor aspirina"], misconception: "acv-edad-anticoagular" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: anticoagulante directo y kinesiología para la marcha."), say("vega", "No anticoagularla ya tuvo un costo: este ACV.")],
      askWhy: [say("sofia", "¿Y si se golpea la cabeza?")],
      challenge: [say("nico", "¿Cuál es su CHA2DS2-VASc? ¿Qué pasó la última vez que se decidió no anticoagularla?")],
      explain: [say("vega", "Con un CHA2DS2-VASc de 5 el riesgo de otro ACV es alto. La edad y las caídas no contraindican por sí mismas: el beneficio suele superar el riesgo. La aspirina no previene bien los trombos de la aurícula. Se anticoagula y se trabaja en prevenir las caídas.")],
    },
    citations: [ref("esc-fa")],
  },
];

export const M151_LADDERS: WhyLadder[] = [
  { id: "m151-p1-territorio", fact: "f-curso", question: "¿Por qué el brazo derecho y la palabra?", rungs: [{ item: "m151-cadena-territorio", mandatory: true }] },
  { id: "m151-p2-fa", fact: "f-antecedentes", question: "¿Cómo las palpitaciones terminaron en el cerebro?", rungs: [{ item: "m151-cadena-fa", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "El marido: “Se le cayó la taza, la boca se le torció y no le salen las palabras.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "A las 10:15, cocinando, se le cayó la taza de la mano derecha; de golpe no pudo mover el brazo ni hablar. El marido llamó al 107 a las 10:20. Llega a la guardia a las 11:00.", ladder: "m151-p1-territorio" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Hipertensa. Hace dos años, palpitaciones: le dijeron que tenía «el corazón desordenado» y que «era grande para anticoagular». Sin cirugías ni sangrados recientes.", ladder: "m151-p2-fa" },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Enalapril 10 mg dos veces por día y aspirina 100 mg «cuando se acuerda». No toma anticoagulantes." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Jubilada, costurera. No fuma. Camina con el marido." },
  { id: "f-familiares", section: "familiares", label: "Familia", text: "Una hermana que hace un mes tuvo 20 minutos de debilidad en la mano izquierda y no consultó." },
  { id: "f-ex-general", section: "examen", label: "Signos vitales", text: "Presión 178/96, frecuencia 112 irregular, saturación 96 %, afebril. Glucemia capilar 128 mg/dl." },
  { id: "f-ex-neuro", section: "examen", label: "Examen neurológico", text: "Desviación de la comisura hacia la izquierda, hemiparesia derecha de predominio braquial, afasia de expresión, mirada desviada a la izquierda. NIHSS 14." },
  { id: "f-imagenes", section: "estudios", label: "Tomografía y angiotomografía", text: "Tomografía sin sangre, sin infarto establecido. Angiotomografía: oclusión del segmento M1 de la cerebral media izquierda. ECG: fibrilación auricular a 110 por minuto." },
  { id: "f-evolucion", section: "enfermedad-actual", label: "A las 24 horas", text: "Recibió trombolisis a las 11:30 y trombectomía con recanalización completa. Tomografía de control sin sangrado. NIHSS 4: leve debilidad de la mano y algunas palabras le cuestan. Todavía no comió." },
  { id: "f-alta", section: "enfermedad-actual", label: "Antes del alta", text: "Camina con ayuda, habla con frases cortas. Ecocardiograma: aurícula izquierda dilatada. El marido pregunta si no es peligroso anticoagularla a su edad." },
];

export const M151: Mission = {
  id: "m151-carmen",
  campaign: "acv",
  code: "15.1",
  dx: { pattern: "\\bacv\\b|accidente cerebrovascular|stroke|ictus|cerebral media|isquemia cerebral", name: "El ACV isquémico de la cerebral media izquierda", miss: "Volvé al motivo: hemiparesia derecha y afasia de comienzo brusco es un ACV hasta que se demuestre lo contrario, y el reloj ya corre." },
  title: "Carmen, 68 años: se le cayó la taza",
  status: "completa",
  patient: { name: "Carmen", age: 68, sex: "F", context: "Jubilada, costurera; la trae el marido en ambulancia.", complaint: "De golpe no mueve el brazo derecho y no puede hablar.", look: "mayor", avatar: "carmen-68" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "El llamado",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("enfermeria", "Ambulancia en la puerta: mujer de 68, código ACV, inicio 10:15."),
            say("vega", "Son las 11:00. Carmen mira asustada, quiere hablar y no le sale."),
            say("nico", "Tranqui, que primero hagamos la historia completa."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Carmen? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m151-def"], mandatory: ["m151-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá al marido. Rápido: el reloj corre.",
          actions: [
            { id: "curso", label: "¿A qué hora exacta empezó? ¿Cómo empezó?", relevance: "clave", result: "“A las 10:15, estaba cocinando. Se le cayó la taza y no pudo hablar.”", reveals: "f-curso" },
            { id: "antecedentes", label: "¿Enfermedades del corazón? ¿Presión? ¿Sangrados o cirugías recientes?", relevance: "clave", result: "“Presión alta. Hace dos años tenía palpitaciones; le dijeron que era grande para anticoagular. Cirugías no.”", reveals: "f-antecedentes" },
            { id: "medicacion", label: "¿Qué remedios toma? ¿Anticoagulantes?", relevance: "clave", result: "“Enalapril. Aspirina cuando se acuerda. Anticoagulante no.”", reveals: "f-medicacion" },
            { id: "familiares", label: "¿Alguien de la familia tuvo algo parecido?", relevance: "util", result: "“La hermana, hace un mes: la mano izquierda 20 minutos. No fue al médico.”", reveals: "f-familiares" },
            { id: "habitos", label: "¿Fuma? ¿Qué hace?", relevance: "util", result: "“No fuma. Es costurera jubilada, caminamos juntos.”", reveals: "f-habitos" },
            { id: "comida", label: "¿Qué estaba cocinando?", relevance: "neutro", result: "“Un guiso de lentejas.” No aporta a la historia y el reloj sigue." },
          ],
          nudges: [{ after: 1, ifMissing: "curso", line: say("sofia", "¿Ya tenés la hora exacta de inicio? Sin eso no podemos decidir nada.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué hacés?", items: ["m151-reconocer"], mandatory: ["m151-reconocer"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué del brazo y la palabra", ladders: ["m151-p1-territorio"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los territorios", speaker: "nico", intro: "Arterias e imitadores.", items: ["m151-r1-territorios", "m151-r1-imitadores"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "La tomografía",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen rápido",
          prompt: "¿Qué examinás camino al tomógrafo?",
          actions: [
            { id: "vitales", label: "Signos vitales y glucemia capilar", relevance: "clave", result: "178/96, 112 irregular, 96 %, glucemia 128.", reveals: "f-ex-general" },
            { id: "neuro", label: "Examen neurológico dirigido y NIHSS", relevance: "clave", result: "Hemiparesia derecha braquial, afasia, desviación de la mirada a la izquierda. NIHSS 14.", reveals: "f-ex-neuro" },
            { id: "reflejo", label: "Reflejo aquiliano", relevance: "neutro", result: "Normal. No aporta ahora y gasta minutos." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m151-estudios", "m151-tc"], mandatory: ["m151-estudios", "m151-tc"] },
        { id: "e4-debate", kind: "debate", title: "Debate con Nico: ¿aspirina ya?", debate: "m151-d1-aspirina" },
        {
          id: "e5-giro",
          kind: "giro",
          title: "Las imágenes",
          lines: [say("enfermeria", "11:25, imágenes listas."), say("vega", "Sin sangre. M1 izquierda ocluida. Y el monitor muestra fibrilación auricular.")],
          reveals: ["f-imagenes"],
        },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y la tomografía", speaker: "sofia", intro: "Tipos y tomografía normal.", items: ["m151-r2-tipos", "m151-r2-tc-normal"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "La reperfusión",
      scenes: [
        { id: "e6-desafio", kind: "desafio", title: "Qué hacés", items: ["m151-reperfusion", "m151-penumbra"], mandatory: ["m151-reperfusion", "m151-penumbra"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Sofía: ¿bajar a 120?", debate: "m151-d2-presion" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y las ventanas", speaker: "nico", intro: "Contraindicaciones y trombectomía.", items: ["m151-r3-contraindicaciones", "m151-r3-trombectomia"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e8-relato",
          kind: "relato",
          title: "Qué pasa adentro",
          lines: [say("vega", "Del corazón desordenado al cerebro sin sangre."), say("sofia", "Fisiología de la neurona y la tríada de Virchow en la aurícula.")],
        },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué de la fibrilación", ladders: ["m151-p2-fa"] },
        { id: "e8-desafio", kind: "desafio", title: "La neurona sin flujo", items: ["m151-isquemia"], mandatory: ["m151-isquemia"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y las causas", speaker: "sofia", intro: "Cascada isquémica y causas.", items: ["m151-r4-cascada", "m151-r4-causas"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Las otras caras",
      scenes: [
        {
          id: "e10-relato",
          kind: "relato",
          title: "La hermana y la cama de al lado",
          lines: [say("familiar", "La hermana de Carmen está en la sala de espera: dice que a ella le pasó algo parecido hace un mes, pero se le fue."), say("sofia", "Y en la cama de al lado entró un señor anticoagulado con un hematoma.")],
        },
        { id: "e10-desafio", kind: "desafio", title: "AIT y hemorragia", items: ["m151-ait", "m151-hemorragico"], mandatory: ["m151-ait", "m151-hemorragico"] },
        { id: "e10-debate", kind: "debate", title: "Debate con Nico: ¿a casa si se pasó?", debate: "m151-d3-ait" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y las hemorragias", speaker: "nico", intro: "Localización y subaracnoidea.", items: ["m151-r5-putamen", "m151-r5-hsa"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La unidad de ACV",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "A las 24 horas",
          lines: [say("enfermeria", "Carmen mueve mejor la mano y dice algunas palabras. Pide un té."), say("vega", "Antes del té, ¿qué hacemos?")],
          reveals: ["f-evolucion"],
        },
        { id: "e12-desafio", kind: "desafio", title: "Los cuidados", items: ["m151-unidad"], mandatory: ["m151-unidad"] },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y la fibrilación", speaker: "sofia", intro: "Puntaje y aspirina.", items: ["m151-r6-cha2ds2", "m151-r6-aspirina"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El alta",
      scenes: [
        {
          id: "e14-giro",
          kind: "giro",
          title: "La pregunta del marido",
          lines: [say("familiar", "Doctor, a los 68 años, ¿no es peligroso anticoagularla? ¿Y si se cae?")],
          reveals: ["f-alta"],
        },
        { id: "e14-desafio", kind: "desafio", title: "La prevención", items: ["m151-prevencion"], mandatory: ["m151-prevencion"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Sofía: ¿aspirina por la edad?", debate: "m151-d4-edad" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y lo que falta", speaker: "nico", intro: "Factores de riesgo y anticoagulantes directos.", items: ["m151-r7-factores", "m151-r7-directos"] },
        { id: "a7-cierre", kind: "cierre", title: "Cierre del acto VII" },
      ],
    },
    {
      id: "acto-8",
      n: 8,
      title: "La mesa",
      scenes: [
        {
          id: "e16-relato",
          kind: "relato",
          title: "La mesa",
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Raúl, Roberto y Ramón.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m151-o-territorios", "m151-o-agudo", "m151-o-hemorragico", "m151-o-ait", "m151-o-fa", "m151-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
