import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 5.1: "Fernando, 53 años: fiebre y puntada de costado". Neumonía de la comunidad. Completa: ocho actos. */

export const M51_DEBATES: DebateNode[] = [
  {
    id: "m51-d1-placa",
    speaker: "nico",
    claim: "Tos y fiebre: es una bronquitis. Antibiótico y a casa, no hace falta la placa.",
    truth: "falsa",
    assesses: [{ concept: "nac-definicion", level: 4 }],
    rubric: rubric(
      [
        pt("infiltrado", "Para diagnosticar neumonía hace falta ver el infiltrado.", "infiltrado", "placa", "radiografia", "imagen"),
        pt("signos", "Tiene signos de neumonía: puntada, taquipnea, saturación baja.", "puntada", "pleuritico", "saturacion", "taquipnea", "focal", "condensacion"),
      ],
      [pt("bronquitis-viral", "La bronquitis es viral y no lleva antibiótico.", "viral", "sin antibiotico")],
      [pen("sin-placa", "Acepta no hacer la placa.", { keywords: ["no hace falta la placa"], misconception: "nac-sin-placa" })],
    ),
    replies: {
      concede: [say("nico", "Ok: con puntada de costado, 90 % de saturación y foco, no es una bronquitis. Placa."), say("vega", "Y si fuera bronquitis, tampoco llevaba antibiótico.")],
      askWhy: [say("nico", "¿Para qué irradiarlo si igual le voy a dar antibiótico?")],
      challenge: [say("sofia", "¿Viste que satura 90 y tiene una puntada que aumenta al respirar? ¿Eso es una bronquitis?")],
      explain: [say("vega", "La neumonía se diagnostica con clínica más un infiltrado nuevo. La placa confirma, muestra la extensión y busca complicaciones. Y la bronquitis aguda es viral: no lleva antibiótico.")],
    },
    citations: [ref("sadi-nac"), ref("ats-idsa")],
  },
  {
    id: "m51-d2-curb",
    speaker: "sofia",
    claim: "CURB-65 de 1: bajo riesgo. Amoxicilina y a casa.",
    truth: "falsa",
    assesses: [
      { concept: "nac-curb65", level: 5 },
      { concept: "nac-internacion", level: 4 },
    ],
    rubric: rubric(
      [
        pt("hipoxemia", "Tiene hipoxemia: necesita oxígeno.", "hipoxemia", "satura", "90", "oxigeno"),
        pt("score", "El score no decide solo.", "no decide", "orienta", "no mide", "no incluye"),
      ],
      [pt("social", "También pesan lo social y las comorbilidades.", "social", "comorbilidad")],
      [pen("casa", "Acepta mandarlo a la casa.", { keywords: ["a (la )?casa (esta bien|con amoxicilina)"], misconception: "nac-score-decide-solo" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: el CURB-65 no mira la saturación. Con 90 % necesita oxígeno: se interna."), say("vega", "El score es una herramienta, no la decisión.")],
      askWhy: [say("sofia", "¿Por qué internarlo si el score es bajo?")],
      challenge: [say("nico", "¿Le vas a mandar un tubo de oxígeno a la casa? ¿Qué saturación tenía?")],
      explain: [say("vega", "El CURB-65 estima mortalidad pero no incluye la oxigenación. La hipoxemia, las comorbilidades descompensadas, no poder tomar la medicación o la situación social también indican internación.")],
    },
    citations: [ref("bts-curb"), ref("sadi-nac")],
  },
  {
    id: "m51-d3-espectro",
    speaker: "nico",
    claim: "Para no errarle: meropenem más vancomicina más levofloxacina. Cubrimos todo.",
    truth: "falsa",
    assesses: [{ concept: "nac-tto-internado", level: 5 }],
    rubric: rubric(
      [
        pt("germenes", "Los gérmenes probables son neumococo y atípicos: betalactámico + macrólido.", "neumococo", "atipicos", "macrolido", "betalactamico"),
        pt("resistencia", "El espectro innecesario selecciona resistencias sin mejorar la evolución.", "resisten", "innecesario", "no mejora"),
      ],
      [pt("riesgo", "Se amplía solo con factores de riesgo.", "factores de riesgo", "solo si")],
      [pen("todo", "Acepta cubrir todo.", { keywords: ["cubrir todo (esta bien|conviene)"], misconception: "nac-cubrir-todo" })],
    ),
    replies: {
      concede: [say("nico", "Ok: neumococo y atípicos. Ampicilina-sulbactam más claritromicina; el meropenem queda para otra cosa."), say("vega", "Cuidar el espectro hoy es tener antibióticos mañana.")],
      askWhy: [say("nico", "¿Qué pierdo con cubrir de más?")],
      challenge: [say("sofia", "¿Tiene algún factor de riesgo para Pseudomonas o estafilococo resistente? ¿Y qué le pasó a Elsa con la cefalexina previa?")],
      explain: [say("vega", "En la neumonía de la comunidad internada en sala, betalactámico más macrólido cubre los gérmenes probables. El amplio espectro sin factores de riesgo no mejora la evolución y selecciona resistencias.")],
    },
    citations: [ref("sadi-nac")],
  },
  {
    id: "m51-d4-fiebre",
    speaker: "sofia",
    claim: "Sigue con 37,8 a las 36 horas: el antibiótico no está funcionando, cambiémoslo.",
    truth: "falsa",
    assesses: [{ concept: "nac-evolucion", level: 5 }],
    rubric: rubric(
      [
        pt("tiempo", "La fiebre puede durar 48 a 72 horas.", "48", "72", "dias"),
        pt("mejora", "Mejora en todo lo demás.", "mejora", "satura", "frecuencia", "come"),
      ],
      [pt("cuando", "Se cambia si empeora o no mejora a las 72 horas.", "empeora", "no mejora")],
      [pen("cambiar", "Acepta cambiar a las 36 horas.", { keywords: ["hay que cambiar(lo)? ya"], misconception: "nac-cambiar-48h" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: respira mejor, satura mejor y come. La fiebre tarda; reevaluamos a las 72."), say("vega", "Se mira al paciente, no solo el termómetro.")],
      askWhy: [say("sofia", "¿Y si es resistente?")],
      challenge: [say("nico", "¿Cómo está la frecuencia respiratoria? ¿Y la saturación? ¿Empeoró algo?")],
      explain: [say("vega", "Con el antibiótico correcto la fiebre puede durar 48 a 72 horas. Si el resto mejora, no se cambia; se reevalúa a las 72 horas y se buscan complicaciones si empeora o no mejora.")],
    },
    citations: [ref("sadi-nac")],
  },
  {
    id: "m51-d5-despues",
    speaker: "nico",
    claim: "Ya está bien: no hace falta placa de control ni hablar del cigarrillo ahora.",
    truth: "falsa",
    assesses: [
      { concept: "nac-control-rx", level: 4 },
      { concept: "nac-tabaco", level: 4 },
    ],
    rubric: rubric(
      [
        pt("rx", "Fumador de más de 50: placa de control para no pasar por alto un cáncer.", "cancer", "control", "6 a 8", "semanas"),
        pt("tabaco", "La internación es la mejor oportunidad para dejar de fumar.", "fumar", "tabaco", "cesacion", "oportunidad"),
      ],
      [pt("vacunas", "Indicar vacunas antineumocócica y antigripal.", "vacuna")],
      [],
    ),
    replies: {
      concede: [say("nico", "Ok: placa en 6 a 8 semanas y le ofrezco tratamiento para dejar de fumar. Y las vacunas."), say("vega", "La neumonía fue el aviso: el alta es para prevenir la próxima.")],
      askWhy: [say("nico", "¿Para qué otra placa si está bien?")],
      challenge: [say("sofia", "53 años, 30 años de atado por día. ¿Qué puede haber detrás de una neumonía en un fumador? ¿Y cuándo va a estar más motivado para dejar?")],
      explain: [say("vega", "En fumadores mayores de 50 se controla la radiografía a las 6 a 8 semanas para descartar un cáncer de pulmón. Y la internación es el mejor momento para ofrecer cesación tabáquica y vacunas.")],
    },
    citations: [ref("sadi-nac"), ref("msal-tabaco")],
  },
];

export const M51_LADDERS: WhyLadder[] = [
  { id: "m51-p1-esputo", fact: "f-motivo", question: "¿Por qué la expectoración es color óxido?", rungs: [{ item: "m51-cadena-herrumbre", mandatory: true }] },
  { id: "m51-p2-puntada", fact: "f-curso", question: "¿Por qué le duele el costado al respirar hondo?", rungs: [{ item: "m51-cadena-pleuritico", mandatory: true }] },
  { id: "m51-p3-tabaco", fact: "f-habitos", question: "¿Por qué importa que fume desde los 20?", rungs: [{ item: "m51-cadena-tabaco", mandatory: true }, { item: "m51-bronquio", mandatory: false }] },
  { id: "m51-p4-saturacion", fact: "f-ex-vitales", question: "¿Por qué satura 90 % y respira rápido?", rungs: [{ item: "m51-cadena-hipoxemia", mandatory: true }] },
  { id: "m51-p5-torax", fact: "f-ex-torax", question: "¿Por qué la base derecha suena mate y vibra más?", rungs: [{ item: "m51-cadena-condensacion", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Hace tres días que tengo fiebre y tos. Escupo como color óxido y me falta el aire.”", ladder: "m51-p1-esputo" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Empezó con escalofríos y fiebre de 39 °C. Desde ayer, puntada en el costado derecho que aumenta al respirar hondo y al toser.", ladder: "m51-p2-puntada" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Sin enfermedades conocidas. Nunca se hizo una espirometría." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Fuma un atado por día desde los 20 años. Toma cerveza los fines de semana, a veces mucha.", ladder: "m51-p3-tabaco" },
  { id: "f-trabajo", section: "habitos", label: "Trabajo", text: "Albañil. Vive con su esposa y dos hijos adolescentes." },
  { id: "f-vacunas", section: "antecedentes", label: "Vacunas", text: "No recuerda haberse vacunado de adulto. Nunca recibió la antineumocócica ni la antigripal." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Ibuprofeno para la fiebre desde hace dos días. No tomó antibióticos en los últimos meses." },
  { id: "f-contactos", section: "enfermedad-actual", label: "Contactos y viajes", text: "Sin viajes. Nadie enfermo en la casa. No tuvo tos de más de tres semanas antes de esto." },
  { id: "f-ex-vitales", section: "examen", label: "Signos vitales", text: "T 38,7 °C, FC 104, FR 26, TA 118/74, saturación 90 % con aire ambiente. Lúcido.", ladder: "m51-p4-saturacion" },
  { id: "f-ex-torax", section: "examen", label: "Tórax", text: "Base derecha: expansión disminuida, vibraciones vocales aumentadas, matidez, soplo tubario y crepitantes.", ladder: "m51-p5-torax" },
  { id: "f-ex-cardio", section: "examen", label: "Cardiovascular", text: "Taquicárdico, ruidos normales, sin soplos. Sin edemas ni ingurgitación yugular." },
  { id: "f-ex-boca", section: "examen", label: "Boca", text: "Mala higiene dental, caries múltiples." },
  { id: "f-lab", section: "estudios", label: "Laboratorio", text: "Leucocitos 17.800 (neutrófilos 88 %). Hb 14,6. Urea 48 mg/dl, creatinina 1,1 mg/dl. Glucemia 118. PCR 180 mg/l." },
  { id: "f-gases", section: "estudios", label: "Gases", text: "pH 7,46, PaO2 58 mmHg, PaCO2 32 mmHg, HCO3 23 (aire ambiente)." },
  { id: "f-rx", section: "estudios", label: "Radiografía de tórax", text: "Opacidad homogénea en el lóbulo inferior derecho con broncograma aéreo. Sin derrame." },
  { id: "f-dia2", section: "enfermedad-actual", label: "36 horas", text: "37,8 °C. FR 20, saturación 95 % con 1 litro de oxígeno. Come bien. Esputo menos purulento." },
  { id: "f-dia3", section: "enfermedad-actual", label: "Día 3", text: "Afebril desde hace 24 horas. FC 82, FR 18, TA 124/78, saturación 95 % sin oxígeno. Tolera la vía oral." },
  { id: "f-cultivos", section: "estudios", label: "Cultivos", text: "Hemocultivos 1 de 2: Streptococcus pneumoniae sensible a penicilina. Antígeno urinario de neumococo positivo." },
];

export const M51: Mission = {
  id: "m51-fernando",
  campaign: "nac",
  code: "5.1",
  dx: { pattern: "neumon|\\bnac\\b|neumococ|condensacion|infeccion respiratoria baja", name: "La neumonía de la comunidad", miss: "Volvé al motivo: fiebre, tos con expectoración y puntada de costado en un fumador es una neumonía hasta que se demuestre lo contrario." },
  title: "Fernando, 53 años: fiebre y puntada de costado",
  status: "completa",
  patient: { name: "Fernando", age: 53, sex: "M", context: "Albañil en Córdoba, fumador desde los 20.", complaint: "Tres días de fiebre, tos con expectoración color óxido y puntada en el costado derecho.", look: "hombre", avatar: "fernando-53" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La guardia",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Guardia, martes a la noche. Entra Fernando, albañil, agarrándose el costado derecho."),
            say("paciente", "Doctor, hace tres días que vuelo de fiebre. Escupo como óxido y me pincha acá cuando respiro."),
            say("nico", "Debe ser una bronquitis, con este frío están todos igual."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "Antes de preguntar nada: ¿qué tiene Fernando? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m51-def"], mandatory: ["m51-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Armá la historia. Cada respuesta se suma a la historia clínica.",
          actions: [
            { id: "curso", label: "¿Cómo empezó y cómo siguió? ¿Dónde te duele?", relevance: "clave", result: "“Con temblores y 39 de fiebre. Desde ayer me pincha el costado derecho cuando respiro hondo o toso.”", reveals: "f-curso" },
            { id: "habitos", label: "¿Fumás? ¿Tomás alcohol?", relevance: "clave", result: "“Un atado por día desde los 20. Cerveza el fin de semana, a veces me paso.”", reveals: "f-habitos" },
            { id: "antecedentes", label: "¿Tenés alguna enfermedad?", relevance: "clave", result: "“Nada. Nunca fui al médico.”", reveals: "f-antecedentes" },
            { id: "vacunas", label: "¿Te vacunaste de grande? ¿Gripe, neumonía?", relevance: "clave", result: "“Nunca.”", reveals: "f-vacunas" },
            { id: "meds", label: "¿Tomaste algo? ¿Antibióticos en los últimos meses?", relevance: "clave", result: "“Ibuprofeno para la fiebre. Antibióticos, nada.”", reveals: "f-medicacion" },
            { id: "contactos", label: "¿Viajaste? ¿Alguien enfermo en tu casa? ¿Tos de antes?", relevance: "util", result: "“No, nada. La tos empezó con esto.”", reveals: "f-contactos" },
            { id: "trabajo", label: "¿De qué trabajás? ¿Con quién vivís?", relevance: "util", result: "“Albañil. Vivo con mi señora y los chicos.”", reveals: "f-trabajo" },
            { id: "futbol", label: "¿De qué cuadro sos?", relevance: "neutro", result: "“De Talleres, obvio.” No aporta a la historia." },
            { id: "comida", label: "¿Qué comiste ayer?", relevance: "neutro", result: "“Un guiso.” No aporta a la historia." },
          ],
          nudges: [
            { after: 3, ifMissing: "habitos", line: say("sofia", "¿No le preguntás si fuma? Cambia todo en un respiratorio.") },
            { after: 5, ifMissing: "meds", line: say("nico", "¿Tomó antibióticos hace poco? Cambia lo que le vamos a dar.") },
          ],
        },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué", ladders: ["m51-p1-esputo", "m51-p2-puntada"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿bronquitis sin placa?", debate: "m51-d1-placa" },
        { id: "e3-ronda", kind: "ronda", title: "Nico te toma los gérmenes", speaker: "nico", intro: "Gérmenes de la neumonía: me los toman seguro.", items: ["m51-r1-germen", "m51-r1-atipicos", "m51-r1-bronquitis"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "Lo que trae de antes",
      scenes: [
        {
          id: "e4-relato",
          kind: "relato",
          title: "Lo que trae de antes",
          lines: [say("vega", "Treinta años de cigarrillo, alcohol los fines de semana y ninguna vacuna. Cada cosa explica algo de hoy."), say("paciente", "¿Tanto influye el pucho?")],
        },
        { id: "e4-porques", kind: "porque", title: "Escalera del porqué de los hábitos", ladders: ["m51-p3-tabaco"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y los factores de riesgo", speaker: "sofia", intro: "Factores de riesgo y vacunas. Preguntas cortas.", items: ["m51-r2-riesgo", "m51-r2-vacuna-fumador"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "El examen",
      scenes: [
        {
          id: "e6-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué le examinás? Buscá la oxigenación y el foco.",
          actions: [
            { id: "vitales", label: "Signos vitales completos y saturación", relevance: "clave", result: "38,7 °C, FC 104, FR 26, TA 118/74, saturación 90 %. Lúcido.", reveals: "f-ex-vitales" },
            { id: "torax", label: "Inspección, palpación, percusión y auscultación del tórax", relevance: "clave", result: "Base derecha: matidez, vibraciones aumentadas, soplo tubario y crepitantes.", reveals: "f-ex-torax" },
            { id: "cardio", label: "Examen cardiovascular, yugulares y edemas", relevance: "clave", result: "Taquicardia, sin soplos, sin signos de insuficiencia cardíaca.", reveals: "f-ex-cardio" },
            { id: "boca", label: "Boca y dientes", relevance: "util", result: "Mala higiene dental y caries.", reveals: "f-ex-boca" },
            { id: "fondo", label: "Fondo de ojo", relevance: "neutro", result: "Normal. No orienta." },
            { id: "reflejos", label: "Reflejos osteotendinosos", relevance: "neutro", result: "Normales. No orienta." },
          ],
          nudges: [{ after: 2, ifMissing: "vitales", line: say("vega", "¿Cuánto satura? Es lo primero en un respiratorio.") }],
        },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué del examen", ladders: ["m51-p4-saturacion", "m51-p5-torax"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la semiología", speaker: "nico", intro: "Condensación, derrame y gases. Rápido.", items: ["m51-r3-semiologia", "m51-r3-co2"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "Los estudios y la decisión",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "Llegan los estudios",
          lines: [say("enfermeria", "Llegaron el laboratorio, los gases y la placa de Fernando."), say("vega", "Con esto decidimos dónde se trata.")],
          reveals: ["f-lab", "f-gases", "f-rx"],
        },
        { id: "e8-desafio", kind: "desafio", title: "La placa y el score", items: ["m51-rx", "m51-curb", "m51-internar"], mandatory: ["m51-curb", "m51-internar"] },
        { id: "e8-debate", kind: "debate", title: "Debate con Sofía: ¿CURB-65 de 1, a casa?", debate: "m51-d2-curb" },
        { id: "e9-ronda", kind: "ronda", title: "Nico y los scores", speaker: "nico", intro: "CURB-65 y hemocultivos.", items: ["m51-r4-curb-orden", "m51-r4-score", "m51-r4-hemocultivos"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e10-relato",
          kind: "relato",
          title: "Qué pasa adentro",
          lines: [say("vega", "¿Qué le pasa al alvéolo y por qué el oxígeno le sube tan poco?"), say("sofia", "Patología de tercero: hepatización roja y gris.")],
        },
        { id: "e10-desafio", kind: "desafio", title: "El alvéolo", items: ["m51-fases", "m51-oxigeno-poco"], mandatory: ["m51-fases", "m51-oxigeno-poco"] },
        { id: "e10-ronda", kind: "ronda", title: "Nico y los macrólidos", speaker: "nico", intro: "Por qué se suma un macrólido.", items: ["m51-r5-macrolido", "m51-r5-ribosoma"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "El tratamiento",
      scenes: [
        { id: "e11-desafio", kind: "desafio", title: "El antibiótico y el oxígeno", items: ["m51-atb", "m51-ambulatorio"], mandatory: ["m51-atb"] },
        { id: "e11-debate", kind: "debate", title: "Debate con Nico: ¿cubrir todo?", debate: "m51-d3-espectro" },
        { id: "e12-ronda", kind: "ronda", title: "Sofía y el tratamiento", speaker: "sofia", intro: "Oxígeno y quinolonas.", items: ["m51-r6-saturacion", "m51-r6-quinolona"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "La evolución",
      scenes: [
        {
          id: "e13-giro",
          kind: "giro",
          title: "Las primeras 36 horas",
          lines: [say("enfermeria", "Fernando sigue con 37,8, pero respira mejor y comió todo."), say("sofia", "Para mí el antibiótico no funciona.")],
          reveals: ["f-dia2"],
        },
        { id: "e13-desafio", kind: "desafio", title: "¿Cambiar o esperar?", items: ["m51-48h"], mandatory: ["m51-48h"] },
        { id: "e13-debate", kind: "debate", title: "Debate con Sofía: ¿cambiar el antibiótico?", debate: "m51-d4-fiebre" },
        {
          id: "e14-giro",
          kind: "giro",
          title: "Día 3",
          lines: [say("enfermeria", "Afebril, sin oxígeno, y llegaron los cultivos."), say("vega", "Neumococo sensible. ¿Lo mandamos a casa?")],
          reveals: ["f-dia3", "f-cultivos"],
        },
        { id: "e14-desafio", kind: "desafio", title: "El alta", items: ["m51-alta"], mandatory: ["m51-alta"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Nico: ¿y después del alta?", debate: "m51-d5-despues" },
        { id: "e15-ronda", kind: "ronda", title: "Sofía y lo que viene después", speaker: "sofia", intro: "Placa de control, derrame y cigarrillo.", items: ["m51-r7-rx-control", "m51-r7-derrame", "m51-r7-tabaco"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("nico", "La última cruza con Elsa. Acordate de las vacunas que no tenía.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m51-o-definir", "m51-o-fisio", "m51-o-semio", "m51-o-decision", "m51-o-tto", "m51-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
