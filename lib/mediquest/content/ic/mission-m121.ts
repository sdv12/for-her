import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 12.1: "Ramón, 72 años: no puede acostarse". Insuficiencia cardíaca con fracción reducida descompensada. Completa: ocho actos. */

export const M121_DEBATES: DebateNode[] = [
  {
    id: "m121-d1-neumonia",
    speaker: "nico",
    claim: "Disnea y crepitantes: es una neumonía. Antibiótico y listo.",
    truth: "falsa",
    assesses: [{ concept: "ic-semiologia", level: 4 }],
    rubric: rubric(
      [
        pt("congestion", "Ortopnea, yugulares, edemas y aumento de peso son congestión.", "ortopnea", "yugular", "edema", "peso"),
        pt("ic", "Es una insuficiencia cardíaca descompensada.", "insuficiencia cardiaca"),
      ],
      [pt("fiebre", "No tiene fiebre ni expectoración purulenta.", "fiebre", "expectoracion")],
      [pen("neumonia", "Acepta que es neumonía.", { keywords: ["es una neumonia"], misconception: "ic-crepitantes-neumonia" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: sin fiebre, con ortopnea, yugulares llenas, edemas y 4 kilos más. Es congestión."), say("vega", "Los crepitantes no tienen apellido: el contexto se lo pone.")],
      askWhy: [say("nico", "¿Por qué no? Los crepitantes son de neumonía.")],
      challenge: [say("sofia", "¿Tiene fiebre? ¿Cómo están las yugulares y las piernas? ¿Cuánto pesa?")],
      explain: [say("vega", "Crepitantes bibasales con ortopnea, disnea paroxística nocturna, ingurgitación yugular, edemas y aumento de peso, sin fiebre, son congestión por insuficiencia cardíaca. Una infección puede desencadenarla, pero hay que tratar la congestión.")],
    },
    citations: [ref("argente-ic")],
  },
  {
    id: "m121-d2-bb",
    speaker: "sofia",
    claim: "Si el betabloqueante prolonga la vida, empecémoslo hoy en dosis plena.",
    truth: "falsa",
    assesses: [{ concept: "ic-betabloqueante", level: 5 }],
    rubric: rubric(
      [
        pt("estable", "Se empieza con el paciente compensado.", "compensado", "estable", "sin congestion"),
        pt("baja", "Dosis baja y subida lenta.", "dosis baja", "de a poco", "lento", "titul"),
      ],
      [pt("empeora", "En plena congestión puede empeorarlo.", "empeor", "inotropico negativo")],
      [pen("plena", "Acepta la dosis plena hoy.", { keywords: ["dosis plena hoy"], misconception: "ic-bb-dosis-plena" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: primero lo descongestionamos, después dosis baja y subimos cada algunas semanas."), say("vega", "Empezar bajo, ir lento, pero llegar.")],
      askWhy: [say("sofia", "¿Para qué esperar si es bueno?")],
      challenge: [say("nico", "¿Qué le pasa a un corazón congestionado si le bajás la contractilidad de golpe?")],
      explain: [say("vega", "El betabloqueante baja la contractilidad al principio: en plena descompensación puede empeorarla. Se inicia en dosis bajas cuando el paciente está compensado y se sube de a poco; el beneficio aparece en semanas y meses.")],
    },
    citations: [ref("esc-ic"), ref("goodman-ic")],
  },
  {
    id: "m121-d3-furosemida",
    speaker: "nico",
    claim: "Lo que lo va a hacer vivir más es la furosemida: es lo que más lo mejoró.",
    truth: "falsa",
    assesses: [{ concept: "ic-pilares", level: 5 }],
    rubric: rubric(
      [
        pt("sintomas", "La furosemida alivia la congestión pero no prolonga la vida.", "alivia", "sintomas", "no prolonga", "no reduce"),
        pt("pilares", "La vida la prolongan los pilares que bloquean los sistemas neurohormonales.", "pilares", "betabloqueante", "espironolactona", "sglt2", "ieca", "ara"),
      ],
      [],
      [pen("furo", "Acepta que la furosemida prolonga la vida.", { keywords: ["la furosemida prolonga"], misconception: "ic-furosemida-sobrevida" })],
    ),
    replies: {
      concede: [say("nico", "Ok: la furosemida lo hace respirar; los cuatro pilares lo hacen vivir más."), say("vega", "Lo que más se nota no siempre es lo que más importa.")],
      askWhy: [say("nico", "¿Cómo que no? Bajó 4 kilos con eso.")],
      challenge: [say("sofia", "¿Qué fármacos bloquean el remodelado? ¿La furosemida bloquea alguno de esos sistemas?")],
      explain: [say("vega", "Los diuréticos sacan la congestión y alivian los síntomas, pero no reducen la mortalidad. La reducen el inhibidor del sistema renina-angiotensina, el betabloqueante, la espironolactona y el inhibidor de SGLT2.")],
    },
    citations: [ref("esc-ic")],
  },
  {
    id: "m121-d4-ibuprofeno",
    speaker: "sofia",
    claim: "Para la rodilla que siga con ibuprofeno: es de venta libre.",
    truth: "falsa",
    assesses: [{ concept: "ic-aine", level: 5 }],
    rubric: rubric(
      [
        pt("retiene", "Los AINE retienen sodio y agua y bloquean los diuréticos.", "retiene", "sodio", "diuretico"),
        pt("descompensa", "Fue lo que lo descompensó.", "descompens"),
      ],
      [pt("paracetamol", "Usar paracetamol.", "paracetamol")],
      [pen("sigue", "Acepta que siga con ibuprofeno.", { keywords: ["que siga con ibuprofeno"], misconception: "ic-aine-venta-libre" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: fue lo que lo descompensó. Paracetamol y kinesiología para la rodilla."), say("vega", "Venta libre no quiere decir libre de riesgo.")],
      askWhy: [say("sofia", "¿Qué tiene que ver la rodilla con el corazón?")],
      challenge: [say("nico", "¿Qué hacen los AINE con las prostaglandinas renales? ¿Cuándo empezó a hincharse Ramón?")],
      explain: [say("vega", "Los AINE inhiben las prostaglandinas renales, retienen sodio y agua y reducen el efecto de los diuréticos: en la insuficiencia cardíaca pueden descompensar. Para el dolor se prefiere el paracetamol.")],
    },
    citations: [ref("goodman-ic")],
  },
];

export const M121_LADDERS: WhyLadder[] = [
  { id: "m121-p1-ortopnea", fact: "f-curso", question: "¿Por qué no puede dormir acostado?", rungs: [{ item: "m121-cadena-ortopnea", mandatory: true }] },
  { id: "m121-p2-ibuprofeno", fact: "f-medicacion", question: "¿Por qué el ibuprofeno lo descompensó?", rungs: [{ item: "m121-cadena-aine", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Hace dos semanas que me falta el aire y esta noche no pude dormir: me tuve que sentar en la silla.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Disnea progresiva desde hace dos semanas, primero al caminar y ahora en reposo. Duerme con tres almohadas y se despierta ahogado a la madrugada. Piernas hinchadas; aumentó 4 kilos.", ladder: "m121-p1-ortopnea" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Hipertenso. Infarto anterior hace 4 años. Nacido en Santiago del Estero, vive en Córdoba desde joven." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Dejó el enalapril hace un mes porque le daba tos seca. Hace tres semanas empezó ibuprofeno 600 mg tres veces por día por la rodilla. Toma furosemida «cuando se hincha».", ladder: "m121-p2-ibuprofeno" },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Ex fumador. Comió fiambres y picadas en varios cumpleaños de las últimas semanas." },
  { id: "f-ex-general", section: "examen", label: "Signos vitales", text: "Sentado, con dificultad para hablar frases largas. Presión 150/90, frecuencia 104 regular, frecuencia respiratoria 26, saturación 89 %, afebril." },
  { id: "f-ex-cuello", section: "examen", label: "Cuello y abdomen", text: "Ingurgitación yugular a 45° y reflujo hepatoyugular positivo. Hígado palpable a 3 cm del reborde, doloroso." },
  { id: "f-ex-cardiopulmonar", section: "examen", label: "Corazón y pulmones", text: "Tercer ruido (galope). Crepitantes en ambas bases hasta la mitad de los campos." },
  { id: "f-ex-piernas", section: "examen", label: "Miembros inferiores", text: "Edema con godet hasta las rodillas, bilateral y simétrico." },
  { id: "f-estudios", section: "estudios", label: "Primeros estudios", text: "ECG: taquicardia sinusal, ondas Q en V1 a V4, sin cambios agudos. Radiografía: cardiomegalia, redistribución del flujo, líneas B de Kerley y derrame pleural bilateral pequeño. NT-proBNP muy elevado. Troponina negativa. Creatinina 1,4 mg/dl, potasio 4,8, sodio 134." },
  { id: "f-respuesta", section: "enfermedad-actual", label: "A las 48 horas", text: "Orinó mucho, bajó 3 kilos, duerme con una almohada, satura 95 % sin oxígeno. Creatinina 1,5, potasio 4,0." },
  { id: "f-eco", section: "estudios", label: "Ecocardiograma", text: "Ventrículo izquierdo dilatado con hipoquinesia anterior y apical. Fracción de eyección 30 %. Sin valvulopatía significativa." },
  { id: "f-alta", section: "enfermedad-actual", label: "Antes del alta", text: "Compensado. La hija pregunta por los remedios nuevos y por qué uno le baja las pulsaciones." },
];

export const M121: Mission = {
  id: "m121-ramon",
  campaign: "ic",
  code: "12.1",
  dx: { pattern: "insuficiencia cardiaca|\\bic\\b|falla cardiaca|edema agudo|congestion", name: "La insuficiencia cardíaca descompensada", miss: "Volvé al motivo: disnea con ortopnea, edemas y 4 kilos más en un hombre con un infarto previo es insuficiencia cardíaca descompensada hasta que se demuestre lo contrario." },
  title: "Ramón, 72 años: no puede acostarse",
  status: "completa",
  patient: { name: "Ramón", age: 72, sex: "M", context: "Jubilado, vive con su hija.", complaint: "Falta de aire desde hace dos semanas; esta noche no pudo dormir acostado.", look: "mayor", avatar: "ramon-72" },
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
            say("vega", "Guardia, 4 de la mañana. Ramón llega sentado en la silla de ruedas, empujado por su hija, sin poder terminar una frase."),
            say("paciente", "No pude dormir… me tuve que sentar en la silla."),
            say("nico", "Respira mal y tiene ruidos en el pulmón: neumonía."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Ramón? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m121-def"], mandatory: ["m121-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá a Ramón y a su hija.",
          actions: [
            { id: "curso", label: "¿Desde cuándo? ¿Cuántas almohadas usa? ¿Se despierta ahogado? ¿Se le hinchan las piernas?", relevance: "clave", result: "“Dos semanas. Tres almohadas, y a la madrugada me despierto ahogado. Las piernas hinchadas, y aumenté 4 kilos.”", reveals: "f-curso" },
            { id: "medicacion", label: "¿Qué remedios toma? ¿Cambió o agregó alguno?", relevance: "clave", result: "“Dejé el enalapril por la tos. Y tomo ibuprofeno por la rodilla hace tres semanas.”", reveals: "f-medicacion" },
            { id: "antecedentes", label: "¿Problemas del corazón? ¿Presión? ¿De dónde es?", relevance: "clave", result: "“Hipertenso. Un infarto hace 4 años. Soy de Santiago del Estero.”", reveals: "f-antecedentes" },
            { id: "habitos", label: "¿Cómo viene comiendo? ¿Fuma?", relevance: "util", result: "“Dejé de fumar. Hubo muchos cumpleaños, con picadas.”", reveals: "f-habitos" },
            { id: "nietos", label: "¿Cuántos nietos tiene?", relevance: "neutro", result: "“Cinco.” Sonríe, pero no aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "medicacion", line: say("sofia", "¿Le preguntaste qué remedios cambió? Casi siempre hay un desencadenante.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m121-congestion"], mandatory: ["m121-congestion"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué de las almohadas", ladders: ["m121-p1-ortopnea"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿neumonía?", debate: "m121-d1-neumonia" },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los signos", speaker: "nico", intro: "Izquierda, derecha y desencadenantes.", items: ["m121-r1-signos", "m121-r1-desencadenantes"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "El examen y los estudios",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué examinás?",
          actions: [
            { id: "vitales", label: "Signos vitales", relevance: "clave", result: "150/90, 104, 26 por minuto, 89 %, afebril.", reveals: "f-ex-general" },
            { id: "cuello", label: "Yugulares, reflujo hepatoyugular e hígado", relevance: "clave", result: "Yugulares ingurgitadas a 45°, reflujo positivo, hígado palpable y doloroso.", reveals: "f-ex-cuello" },
            { id: "cardiopulmonar", label: "Auscultación cardíaca y pulmonar", relevance: "clave", result: "Tercer ruido. Crepitantes hasta la mitad de ambos campos.", reveals: "f-ex-cardiopulmonar" },
            { id: "piernas", label: "Edemas", relevance: "util", result: "Godet hasta las rodillas, bilateral.", reveals: "f-ex-piernas" },
            { id: "pupilas", label: "Reflejo pupilar", relevance: "neutro", result: "Normal. No aporta a este cuadro." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m121-estudios", "m121-bnp"], mandatory: ["m121-estudios", "m121-bnp"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "Los resultados",
          lines: [say("enfermeria", "Llegaron el ECG, la placa y el laboratorio de Ramón."), say("vega", "Troponina negativa, NT-proBNP por las nubes. Miren las Q de V1 a V4.")],
          reveals: ["f-estudios"],
        },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y la placa", speaker: "sofia", intro: "Radiografía y tercer ruido.", items: ["m121-r2-rx", "m121-r2-r3"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "El tratamiento agudo",
      scenes: [
        { id: "e6-desafio", kind: "desafio", title: "Las primeras horas", items: ["m121-agudo", "m121-controles"], mandatory: ["m121-agudo", "m121-controles"] },
        { id: "e6-porques", kind: "porque", title: "Escalera del porqué del ibuprofeno", ladders: ["m121-p2-ibuprofeno"] },
        {
          id: "e7-giro",
          kind: "giro",
          title: "A las 48 horas",
          lines: [say("enfermeria", "Ramón orinó mucho y bajó 3 kilos. Ya duerme con una almohada.")],
          reveals: ["f-respuesta"],
        },
        { id: "e7-ronda", kind: "ronda", title: "Nico y los diuréticos", speaker: "nico", intro: "Furosemida y edema agudo.", items: ["m121-r3-furosemida", "m121-r3-edema-agudo"] },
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
          lines: [say("vega", "Si el corazón bombea poco, ¿por qué el cuerpo retiene más agua?"), say("sofia", "Fisiología de segundo: Starling, renina y aldosterona.")],
        },
        { id: "e8-desafio", kind: "desafio", title: "La activación neurohormonal", items: ["m121-cadena-neurohormonal"], mandatory: ["m121-cadena-neurohormonal"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y las causas", speaker: "sofia", intro: "Starling y causas.", items: ["m121-r4-starling", "m121-r4-causas"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "El ecocardiograma y los pilares",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "El ecocardiograma",
          lines: [say("enfermeria", "Volvió del eco."), say("vega", "Ventrículo dilatado, hipoquinesia anterior, fracción de eyección 30 %.")],
          reveals: ["f-eco"],
        },
        { id: "e10-desafio", kind: "desafio", title: "Clasificar y tratar", items: ["m121-fey", "m121-pilares"], mandatory: ["m121-fey", "m121-pilares"] },
        { id: "e10-debate", kind: "debate", title: "Debate con Nico: ¿la furosemida lo hace vivir más?", debate: "m121-d3-furosemida" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y los efectos adversos", speaker: "nico", intro: "Tos y potasio.", items: ["m121-r5-tos", "m121-r5-potasio"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "El betabloqueante",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "La hija",
          lines: [say("familiar", "Doctor, leí el prospecto: ¿por qué le dan un remedio que le baja las pulsaciones si el corazón ya está débil?")],
          reveals: ["f-alta"],
        },
        { id: "e12-desafio", kind: "desafio", title: "La pregunta de la hija", items: ["m121-bb"], mandatory: ["m121-bb"] },
        { id: "e12-debate", kind: "debate", title: "Debate con Sofía: ¿dosis plena hoy?", debate: "m121-d2-bb" },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y la titulación", speaker: "sofia", intro: "Cómo y cuáles.", items: ["m121-r6-titulacion", "m121-r6-cuales"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El alta",
      scenes: [
        { id: "e14-desafio", kind: "desafio", title: "Lo que se lleva a casa", items: ["m121-educacion"], mandatory: ["m121-educacion"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Sofía: ¿ibuprofeno para la rodilla?", debate: "m121-d4-ibuprofeno" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y lo que falta", speaker: "nico", intro: "Analgesia y Chagas.", items: ["m121-r7-paracetamol", "m121-r7-chagas"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Raúl y con Roberto.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m121-o-fisiopato", "m121-o-clinica", "m121-o-aguda", "m121-o-cronico", "m121-o-educacion", "m121-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
