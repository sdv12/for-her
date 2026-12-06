import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 8.1: "Roberto, 63 años: dolor de pecho paleando tierra". Infarto inferior con compromiso del VD. Completa: ocho actos. */

export const M81_DEBATES: DebateNode[] = [
  {
    id: "m81-d1-troponina",
    speaker: "nico",
    claim: "Esperemos la troponina antes de llamar a hemodinamia, por si no es un infarto.",
    truth: "falsa",
    assesses: [{ concept: "ci-troponina", level: 5 }],
    rubric: rubric(
      [
        pt("ecg", "El ECG con supradesnivel ya diagnostica el SCACEST.", "ecg", "supradesnivel", "elevacion del st"),
        pt("tiempo", "Esperar es perder músculo.", "tiempo", "musculo", "demora", "minutos"),
      ],
      [pt("tarda", "La troponina tarda horas en subir.", "tarda", "horas")],
      [pen("esperar", "Acepta esperar la troponina.", { keywords: ["(esperar|esperemos) la troponina"], misconception: "ci-esperar-troponina" })],
    ),
    replies: {
      concede: [say("nico", "Ok: el ECG ya lo dice. Si espero la troponina, pierdo músculo. Llamo a hemodinamia."), say("vega", "Primer contacto al balón: ese es el reloj.")],
      askWhy: [say("nico", "¿Y si es una pericarditis?")],
      challenge: [say("sofia", "¿Cuánto tarda en subir la troponina? ¿Y qué le pasa al subendocardio mientras tanto?")],
      explain: [say("vega", "En el SCACEST el diagnóstico es electrocardiográfico y la reperfusión no espera la troponina, que puede tardar horas en subir. Cada minuto de demora es miocardio que se pierde.")],
    },
    citations: [ref("esc-sca")],
  },
  {
    id: "m81-d2-nitro",
    speaker: "nico",
    claim: "Tiene dolor: nitroglicerina sublingual ya.",
    truth: "falsa",
    assesses: [{ concept: "ci-iam-vd", level: 5 }],
    rubric: rubric(
      [
        pt("vd", "Tiene compromiso del VD: depende de la precarga.", "ventriculo derecho", "\\bvd\\b", "precarga"),
        pt("hipotension", "La nitroglicerina baja la precarga y produce hipotensión grave.", "hipotension", "baja la precarga", "venodilat"),
      ],
      [pt("analgesia", "Otra analgesia y reperfusión.", "morfina", "analgesia", "reperfusion")],
      [pen("nitro", "Acepta la nitroglicerina.", { keywords: ["nitroglicerina (ya|esta bien)"], misconception: "ci-nitratos-siempre" })],
    ),
    replies: {
      concede: [say("nico", "Uh: con 96/60 y V4R positivo, la nitro lo tira. El VD necesita volumen, no venodilatación."), say("vega", "Exacto. El dolor se calma reperfundiendo.")],
      askWhy: [say("nico", "¿Por qué no? Es el antianginoso clásico.")],
      challenge: [say("sofia", "¿Viste las yugulares y la presión? ¿Qué le hace la nitroglicerina al retorno venoso?")],
      explain: [say("vega", "En el infarto de ventrículo derecho el gasto depende de la precarga. La nitroglicerina dilata las venas, baja el retorno y puede producir hipotensión grave. Se evita, igual que con hipotensión o uso de inhibidores de la PDE5.")],
    },
    citations: [ref("harrison-ci"), ref("esc-sca")],
  },
  {
    id: "m81-d3-oxigeno",
    speaker: "sofia",
    claim: "A todo infarto se le pone oxígeno, aunque sature bien.",
    truth: "falsa",
    assesses: [{ concept: "ci-oxigeno", level: 4 }],
    rubric: rubric(
      [
        pt("hipoxemia", "Solo si hay hipoxemia.", "hipoxemia", "menor de 90", "satura"),
        pt("beneficio", "De rutina no mejora la evolución.", "no mejora", "sin beneficio", "no aporta"),
      ],
      [],
      [pen("todos", "Acepta oxígeno a todos.", { keywords: ["oxigeno a todos"], misconception: "ci-oxigeno-todos" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: satura 96 %. El oxígeno de rutina no mejora nada."), say("vega", "Se indica si satura menos de 90 %.")],
      askWhy: [say("sofia", "¿Qué daño puede hacer?")],
      challenge: [say("nico", "¿Cuánto satura Roberto? ¿Y qué mostraron los estudios que dieron oxígeno a todos?")],
      explain: [say("vega", "En el infarto sin hipoxemia el oxígeno no mejora la evolución. Se reserva para saturaciones menores de 90 %.")],
    },
    citations: [ref("esc-sca")],
  },
  {
    id: "m81-d4-stent",
    speaker: "nico",
    claim: "Ya le pusieron el stent: está curado, que deje los remedios en unos meses.",
    truth: "falsa",
    assesses: [{ concept: "ci-prevencion-secundaria", level: 5 }],
    rubric: rubric(
      [
        pt("enfermedad", "El stent trata una lesión; la aterosclerosis sigue.", "aterosclerosis", "sigue", "otras placas", "una lesion"),
        pt("prevencion", "Prevención secundaria de por vida.", "de por vida", "prevencion", "estatina", "aspirina"),
      ],
      [pt("dapt", "La doble antiagregación no se suspende antes de tiempo.", "trombosis del stent", "doble")],
      [pen("curado", "Acepta que está curado.", { keywords: ["esta curado"], misconception: "ci-stent-cura" })],
    ),
    replies: {
      concede: [say("nico", "Ok: el stent arregló una placa, pero tiene las otras. Estatina, aspirina y dejar el cigarrillo, para siempre."), say("vega", "Y la doble antiagregación no se corta antes de tiempo.")],
      askWhy: [say("nico", "¿Para qué tantos remedios si la arteria está abierta?")],
      challenge: [say("sofia", "¿Y las otras coronarias? ¿Cuántas placas tiene un diabético fumador de 63 años?")],
      explain: [say("vega", "El stent trata una lesión, no la enfermedad. La aterosclerosis sigue en todo el árbol arterial: la prevención secundaria (antiagregación, estatina, control de factores de riesgo, rehabilitación) es para toda la vida.")],
    },
    citations: [ref("esc-sca"), ref("sac-sca")],
  },
];

export const M81_LADDERS: WhyLadder[] = [
  { id: "m81-p1-esfuerzo", fact: "f-curso", question: "¿Por qué empezó paleando tierra?", rungs: [{ item: "m81-cadena-esfuerzo", mandatory: true }] },
  { id: "m81-p2-riesgo", fact: "f-antecedentes", question: "¿Por qué Roberto tenía una placa?", rungs: [{ item: "m81-cadena-riesgo", mandatory: true }] },
  { id: "m81-p3-yugulares", fact: "f-ex-vitales", question: "¿Por qué tiene presión baja, yugulares ingurgitadas y pulmones limpios?", rungs: [{ item: "m81-cadena-vd", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "Lo trae la ambulancia: “Me agarró un dolor en el pecho, como una piedra, y no se me pasa.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Dolor", text: "Empezó hace 50 minutos paleando tierra en el patio. Opresivo, retroesternal, irradiado a la mandíbula, con sudoración y náuseas. No cedió al parar.", ladder: "m81-p1-esfuerzo" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Diabetes tipo 2 hace 12 años, hipertensión. Nunca estudió su colesterol.", ladder: "m81-p2-riesgo" },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Fuma 15 cigarrillos por día desde los 18. Sedentario." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Metformina y enalapril, con irregularidad. No tomó sildenafil." },
  { id: "f-familiares", section: "familiares", label: "Familiares", text: "Padre muerto de un infarto a los 58." },
  { id: "f-ex-vitales", section: "examen", label: "Vitales", text: "TA 96/60, FC 52, FR 20, saturación 96 % con aire. Sudoroso. Yugulares ingurgitadas, pulmones limpios.", ladder: "m81-p3-yugulares" },
  { id: "f-ex-cardio", section: "examen", label: "Corazón", text: "Ruidos hipofonéticos, sin soplos ni frote." },
  { id: "f-ex-pulsos", section: "examen", label: "Pulsos", text: "Simétricos en los cuatro miembros. Sin diferencia de presión entre brazos." },
  { id: "f-ecg", section: "estudios", label: "ECG", text: "Supradesnivel del ST de 3 mm en II, III y aVF, descenso del ST en I y aVL. Bradicardia sinusal de 52." },
  { id: "f-v4r", section: "estudios", label: "Derivaciones derechas", text: "Supradesnivel del ST de 1,5 mm en V4R." },
  { id: "f-cate", section: "estudios", label: "Coronariografía", text: "Oclusión trombótica de la coronaria derecha proximal; se colocó un stent con flujo normal. Lesiones moderadas en la descendente anterior." },
  { id: "f-labs", section: "estudios", label: "Laboratorio", text: "Troponina ultrasensible en ascenso. Glucemia 210. LDL 128 mg/dl. HbA1c 8,6 %." },
  { id: "f-dia3", section: "enfermedad-actual", label: "Día 3", text: "Disnea leve y un soplo holosistólico apical nuevo. El ecocardiograma muestra insuficiencia mitral moderada por disfunción del músculo papilar, sin rotura." },
];

export const M81: Mission = {
  id: "m81-roberto",
  campaign: "coronaria",
  code: "8.1",
  dx: { pattern: "infarto|\\biam\\b|coronari|scacest|sindrome coronario|isquemi", name: "El infarto con elevación del ST", miss: "Volvé al motivo: dolor opresivo de 50 minutos con sudoración en un diabético fumador es un síndrome coronario agudo hasta que se demuestre lo contrario." },
  title: "Roberto, 63 años: dolor de pecho paleando tierra",
  status: "completa",
  patient: { name: "Roberto", age: 63, sex: "M", context: "Jubilado ferroviario en Córdoba, diabético e hipertenso, fumador.", complaint: "Dolor opresivo retroesternal de 50 minutos irradiado a la mandíbula.", look: "mayor", avatar: "roberto-63" },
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
            say("vega", "Shock room, sábado a la tarde. Llega Roberto en ambulancia, pálido y sudoroso."),
            say("paciente", "Me agarró paleando. Es como una piedra en el pecho."),
            say("enfermeria", "Le estoy haciendo el ECG."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Roberto? Escribí hasta tres hipótesis.", max: 3 },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio rápido",
          prompt: "Preguntá lo justo: el ECG corre.",
          actions: [
            { id: "dolor", label: "¿Cuándo empezó, cómo es, adónde va?", relevance: "clave", result: "“Hace casi una hora, paleando. Como una piedra, me sube a la mandíbula. Transpiro.”", reveals: "f-curso" },
            { id: "antecedentes", label: "¿Qué enfermedades tenés?", relevance: "clave", result: "“Diabetes y presión.”", reveals: "f-antecedentes" },
            { id: "habitos", label: "¿Fumás?", relevance: "clave", result: "“Quince por día desde los 18.”", reveals: "f-habitos" },
            { id: "meds", label: "¿Qué tomás? ¿Sildenafil u otro para la erección?", relevance: "clave", result: "“Metformina y enalapril, cuando me acuerdo. Lo otro no.”", reveals: "f-medicacion" },
            { id: "familia", label: "¿Infartos en la familia?", relevance: "util", result: "“Mi viejo, a los 58.”", reveals: "f-familiares" },
            { id: "vacaciones", label: "¿Dónde fuiste de vacaciones?", relevance: "neutro", result: "“A Carlos Paz.” No aporta en este momento." },
          ],
        },
        {
          id: "e2-ecg",
          kind: "giro",
          title: "El ECG",
          lines: [say("enfermeria", "Acá está el ECG."), say("vega", "Miralo bien.")],
          reveals: ["f-ecg"],
        },
        { id: "e2-desafio", kind: "desafio", title: "El ECG y la decisión", items: ["m81-ecg", "m81-activar"], mandatory: ["m81-ecg", "m81-activar"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué", ladders: ["m81-p1-esfuerzo"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿esperar la troponina?", debate: "m81-d1-troponina" },
        { id: "e3-ronda", kind: "ronda", title: "Nico y el SCA", speaker: "nico", intro: "Espectro, dolor torácico y troponina.", items: ["m81-r1-sca", "m81-r1-dolor", "m81-r1-troponina"] },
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
          lines: [say("vega", "Diabético, hipertenso, fumador y con un padre infartado a los 58. Nada de esto es casual."), say("sofia", "Es como Raúl y María juntos, con veinte años más.")],
        },
        { id: "e4-porques", kind: "porque", title: "Escalera del porqué de los factores de riesgo", ladders: ["m81-p2-riesgo"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y el riesgo", speaker: "sofia", intro: "Diabetes y factores modificables.", items: ["m81-r2-diabetes", "m81-r2-riesgo"] },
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
          prompt: "¿Qué examinás mientras llega la hemodinamia?",
          actions: [
            { id: "vitales", label: "Signos vitales, saturación, yugulares y pulmones", relevance: "clave", result: "96/60, FC 52, saturación 96 %. Yugulares ingurgitadas, pulmones limpios.", reveals: "f-ex-vitales" },
            { id: "corazon", label: "Auscultación cardíaca", relevance: "clave", result: "Ruidos hipofonéticos, sin soplos ni frote.", reveals: "f-ex-cardio" },
            { id: "pulsos", label: "Pulsos y presión en ambos brazos", relevance: "clave", result: "Simétricos; sin diferencia entre brazos.", reveals: "f-ex-pulsos" },
            { id: "reflejos", label: "Reflejos osteotendinosos", relevance: "neutro", result: "Normales. No aportan ahora." },
          ],
          nudges: [{ after: 2, ifMissing: "pulsos", line: say("sofia", "¿Y la disección? Pulsos y presión en los dos brazos antes de anticoagular.") }],
        },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué de la hipotensión", ladders: ["m81-p3-yugulares"] },
        { id: "e6-desafio", kind: "desafio", title: "Confirmar el VD", items: ["m81-v4r"], mandatory: ["m81-v4r"] },
        {
          id: "e7-giro",
          kind: "giro",
          title: "Derivaciones derechas",
          lines: [say("enfermeria", "Hice V4R como pediste."), say("vega", "Supradesnivel. Compromiso del VD.")],
          reveals: ["f-v4r"],
        },
        { id: "e7-debate", kind: "debate", title: "Debate con Nico: ¿nitroglicerina?", debate: "m81-d2-nitro" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y la bradicardia", speaker: "nico", intro: "Bradicardia e infarto inferior.", items: ["m81-r3-bradicardia", "m81-r3-atropina"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "La reperfusión",
      scenes: [
        { id: "e8-desafio", kind: "desafio", title: "Lo que indicás", items: ["m81-manejo", "m81-orden"], mandatory: ["m81-manejo"] },
        { id: "e8-debate", kind: "debate", title: "Debate con Sofía: ¿oxígeno a todos?", debate: "m81-d3-oxigeno" },
        { id: "e9-ronda", kind: "ronda", title: "Nico y la reperfusión", speaker: "nico", intro: "Fibrinólisis y tiempo.", items: ["m81-r4-fibrinolisis", "m81-r4-tiempo"] },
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
          lines: [say("vega", "Mientras lo llevan a hemodinamia: ¿por qué se muere primero el subendocardio?"), say("nico", "Esto lo vi en Patología y en Fisio, pero nunca juntos.")],
        },
        { id: "e10-desafio", kind: "desafio", title: "La necrosis y las caras", items: ["m81-cadena-necrosis", "m81-caras"], mandatory: ["m81-cadena-necrosis"] },
        { id: "e10-ronda", kind: "ronda", title: "Sofía y la placa", speaker: "sofia", intro: "Placa vulnerable y reperfusión.", items: ["m81-r5-placa", "m81-r5-reperfusion-arritmias"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La hemodinamia",
      scenes: [
        {
          id: "e11-giro",
          kind: "giro",
          title: "Vuelve de hemodinamia",
          lines: [say("enfermeria", "Volvió Roberto con un stent en la derecha. Ya no tiene dolor."), say("vega", "Y llegó el laboratorio.")],
          reveals: ["f-cate", "f-labs"],
        },
        {
          id: "e12-giro",
          kind: "giro",
          title: "Día 3",
          lines: [say("paciente", "Me falta un poco el aire."), say("sofia", "Tiene un soplo nuevo.")],
          reveals: ["f-dia3"],
        },
        { id: "e12-desafio", kind: "desafio", title: "El soplo nuevo", items: ["m81-complicaciones"], mandatory: ["m81-complicaciones"] },
        { id: "e12-ronda", kind: "ronda", title: "Sofía y la antiagregación", speaker: "sofia", intro: "Aspirina y doble antiagregación.", items: ["m81-r6-aspirina", "m81-r6-dapt"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El alta",
      scenes: [
        { id: "e13-desafio", kind: "desafio", title: "La receta del alta", items: ["m81-alta"], mandatory: ["m81-alta"] },
        { id: "e13-debate", kind: "debate", title: "Debate con Nico: ¿curado con el stent?", debate: "m81-d4-stent" },
        { id: "e14-ronda", kind: "ronda", title: "Nico y lo que sigue", speaker: "nico", intro: "Rehabilitación y LDL.", items: ["m81-r7-rehab", "m81-r7-ldl"] },
        { id: "a7-cierre", kind: "cierre", title: "Cierre del acto VII" },
      ],
    },
    {
      id: "acto-8",
      n: 8,
      title: "La mesa",
      scenes: [
        {
          id: "e15-relato",
          kind: "relato",
          title: "La mesa",
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última junta a Raúl, María y Roberto.")],
        },
        {
          id: "e15-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m81-o-sca", "m81-o-fisio", "m81-o-ecg", "m81-o-tto", "m81-o-vd", "m81-o-integracion"],
        },
        { id: "e16-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
