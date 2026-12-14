import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 16.1: "Andrés, 58 años: la creatinina del control". Enfermedad renal crónica G4 A3. Completa: ocho actos. */

export const M161_DEBATES: DebateNode[] = [
  {
    id: "m161-d1-ieca",
    speaker: "nico",
    claim: "Subimos el enalapril y la creatinina pasó de 2,4 a 2,8: lo suspendo ya.",
    truth: "falsa",
    assesses: [{ concept: "erc-nefroproteccion", level: 5 }],
    rubric: rubric(
      [
        pt("30", "Una suba de hasta un 30 % es esperable.", "30", "esperable"),
        pt("hemodinamica", "Es hemodinámica: baja la presión intraglomerular.", "intraglomerular", "hemodinamic", "eferente"),
      ],
      [pt("potasio", "Se controla el potasio.", "potasio")],
      [pen("suspende", "Acepta suspenderlo.", { keywords: ["lo suspendo ya"], misconception: "erc-ieca-creatinina" })],
    ),
    replies: {
      concede: [say("nico", "Ok: es un 17 %, lo dejo y controlo potasio y creatinina en dos semanas."), say("vega", "Esa suba es el IECA haciendo su trabajo.")],
      askWhy: [say("nico", "¿Cómo va a ser bueno que suba la creatinina?")],
      challenge: [say("sofia", "¿Cuánto subió en porcentaje? ¿Qué arteriola dilata el IECA?")],
      explain: [say("vega", "El IECA dilata la arteriola eferente y baja la presión dentro del glomérulo: el filtrado cae un poco y la creatinina sube. Hasta un 30 % es esperable y es la señal de que protege el riñón. Se controla el potasio y la creatinina; se revisa si sube más.")],
    },
    citations: [ref("kdigo-erc")],
  },
  {
    id: "m161-d2-metformina",
    speaker: "sofia",
    claim: "La metformina es la base de la diabetes: que siga con las tres tomas.",
    truth: "falsa",
    assesses: [{ concept: "erc-farmacos", level: 5 }],
    rubric: rubric(
      [
        pt("30", "Con filtrado menor de 30 se suspende.", "30", "suspend"),
        pt("lactica", "Riesgo de acidosis láctica.", "lactica"),
      ],
      [pt("alternativa", "Usar otros fármacos.", "sglt2", "insulina", "alternativ")],
      [pen("sigue", "Acepta que siga igual.", { keywords: ["que siga con las tres tomas"], misconception: "erc-metformina" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: con 29 de filtrado la suspendo y busco otra opción."), say("vega", "La base de un tratamiento cambia cuando cambia el riñón.")],
      askWhy: [say("sofia", "¿Qué tiene que ver el riñón con la metformina?")],
      challenge: [say("nico", "¿Cómo se elimina la metformina? ¿Qué pasa si se acumula?")],
      explain: [say("vega", "La metformina se elimina por el riñón. Con filtrado menor de 30 se acumula y aumenta el riesgo de acidosis láctica: se suspende. Entre 30 y 44 se reduce la dosis.")],
    },
    citations: [ref("goodman-erc")],
  },
  {
    id: "m161-d3-resina",
    speaker: "nico",
    claim: "Potasio 6,4 con T picudas: le doy la resina y lo vemos mañana.",
    truth: "falsa",
    assesses: [{ concept: "erc-hiperkalemia", level: 5 }],
    rubric: rubric(
      [
        pt("calcio", "Primero calcio para proteger el corazón.", "calcio"),
        pt("insulina", "Insulina con glucosa para bajarlo rápido.", "insulina"),
      ],
      [pt("tarda", "La resina tarda horas.", "tarda", "horas", "lenta")],
      [pen("manana", "Acepta solo resina.", { keywords: ["lo vemos manana"], misconception: "erc-hiperk-resina" })],
    ),
    replies: {
      concede: [say("nico", "Ok: calcio ya, insulina con glucosa y monitor. La resina después."), say("vega", "Con cambios en el ECG, el reloj es el corazón.")],
      askWhy: [say("nico", "¿Pero la resina no saca el potasio?")],
      challenge: [say("sofia", "¿Cuánto tarda la resina? ¿Qué le puede pasar al corazón mientras?")],
      explain: [say("vega", "Con cambios en el ECG hay riesgo de arritmia. Primero gluconato de calcio para estabilizar la membrana, después insulina con glucosa y salbutamol para meter el potasio en la célula. La resina lo elimina, pero tarda horas: es complemento, no primera medida.")],
    },
    citations: [ref("harrison-erc")],
  },
  {
    id: "m161-d4-sglt2",
    speaker: "sofia",
    claim: "Con filtrado de 29 la dapagliflozina casi no baja la glucosa: no tiene sentido darla.",
    truth: "falsa",
    assesses: [{ concept: "erc-nefroproteccion", level: 5 }],
    rubric: rubric(
      [
        pt("rinon", "Protege el riñón aunque baje poco la glucemia.", "protege", "nefroprot", "progresion"),
        pt("corazon", "También protege el corazón.", "corazon", "cardiac", "cardiorrenal"),
      ],
      [],
      [pen("sinsentido", "Acepta que no tiene sentido.", { keywords: ["no tiene sentido darla"], misconception: "erc-isglt2-glucemia" })],
    ),
    replies: {
      concede: [say("sofia", "Cierto: no la doy por la glucosa, la doy por el riñón y el corazón."), say("vega", "Un fármaco puede servir para algo distinto de lo que dice su nombre.")],
      askWhy: [say("sofia", "¿Para qué un antidiabético que no baja la glucosa?")],
      challenge: [say("nico", "¿En los estudios de enfermedad renal había pacientes sin diabetes? ¿Qué pasó con el filtrado?")],
      explain: [say("vega", "Los inhibidores de SGLT2 bajan la hiperfiltración por retroalimentación tubuloglomerular: frenan la caída del filtrado, bajan la albuminuria y reducen eventos cardíacos, aun sin diabetes. Con filtrado bajo, el efecto sobre la glucemia es pequeño, pero el beneficio renal persiste.")],
    },
    citations: [ref("kdigo-erc")],
  },
];

export const M161_LADDERS: WhyLadder[] = [
  { id: "m161-p1-nicturia", fact: "f-curso", question: "¿Por qué se levanta a orinar de noche?", rungs: [{ item: "m161-cadena-nicturia", mandatory: true }] },
  { id: "m161-p2-pth", fact: "f-laboratorio", question: "¿Por qué tiene la PTH alta?", rungs: [{ item: "m161-cadena-pth", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Me mandaron por los análisis del control. Me dijeron que el riñón no anda bien.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Cansancio de meses, se levanta tres veces por noche a orinar, picazón en la piel, falta de apetito y tobillos algo hinchados a la tarde.", ladder: "m161-p1-nicturia" },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Diabetes tipo 2 hace 15 años, hipertensión hace 10. Le hicieron láser en un ojo por la diabetes. Una creatinina de 1,9 hace un año que nadie miró." },
  { id: "f-medicacion", section: "medicacion", label: "Medicación", text: "Metformina 850 mg tres veces por día, glibenclamida 5 mg, enalapril 10 mg por día y diclofenac casi todos los días por la espalda." },
  { id: "f-habitos", section: "habitos", label: "Hábitos", text: "Chofer de colectivo. Fuma 10 cigarrillos por día. Come en la calle: sándwiches de fiambre y gaseosa cola." },
  { id: "f-ex-general", section: "examen", label: "Examen", text: "Presión 158/94, frecuencia 80. Pálido. Edema leve con godet en tobillos. Fondo de ojo: retinopatía diabética con marcas de láser." },
  { id: "f-laboratorio", section: "estudios", label: "Laboratorio", text: "Creatinina 2,4 mg/dl, filtrado estimado 29, urea 98. Potasio 5,8, bicarbonato 18. Hemoglobina 10,1 normocítica. Calcio 8,4, fósforo 5,6, PTH 180 pg/ml. Glucosilada 8,1 %. Cociente albúmina/creatinina 650 mg/g.", ladder: "m161-p2-pth" },
  { id: "f-eco", section: "estudios", label: "Ecografía renal", text: "Riñones de 9 cm, con ecogenicidad aumentada y adelgazamiento de la corteza. Sin dilatación de la vía urinaria." },
  { id: "f-potasio", section: "estudios", label: "Control del potasio", text: "A los dos días: potasio 6,4 mEq/l. ECG con ondas T altas y picudas, ritmo sinusal, QRS normal. Andrés se siente bien." },
  { id: "f-control", section: "enfermedad-actual", label: "A los tres meses", text: "Sin metformina ni diclofenac, con dapagliflozina y enalapril a dosis plena. Creatinina 2,8 (subió con la dosis plena), potasio 5,1, cociente albúmina/creatinina 280. Dejó de fumar." },
];

export const M161: Mission = {
  id: "m161-andres",
  campaign: "erc",
  code: "16.1",
  dx: { pattern: "enfermedad renal cronica|\\berc\\b|insuficiencia renal cronica|nefropatia diabetica", name: "La enfermedad renal crónica por nefropatía diabética", miss: "Volvé al motivo: filtrado de 29 con albuminuria en un diabético hipertenso de 15 años es una enfermedad renal crónica hasta que se demuestre lo contrario." },
  title: "Andrés, 58 años: la creatinina del control",
  status: "completa",
  patient: { name: "Andrés", age: 58, sex: "M", context: "Chofer de colectivo, diabético e hipertenso.", complaint: "Lo derivan por una creatinina alta en los análisis de control.", look: "hombre", avatar: "andres-58" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La consulta",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Consultorio de clínica, lunes. Andrés trae una carpeta con análisis de varios años, sin abrir."),
            say("paciente", "Yo me siento más o menos bien, doctor. Un poco cansado nomás."),
            say("nico", "Creatinina 2,4: seguro está deshidratado. Que tome más agua."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Andrés? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m161-def"], mandatory: ["m161-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá a Andrés.",
          actions: [
            { id: "curso", label: "¿Cómo se siente? ¿Se levanta de noche a orinar? ¿Picazón, hinchazón?", relevance: "clave", result: "“Cansado. Me levanto tres veces a la noche. Me pica la piel y a la tarde se me hinchan los tobillos.”", reveals: "f-curso" },
            { id: "antecedentes", label: "¿Desde cuándo diabetes y presión? ¿Le dijeron algo de los ojos o el riñón antes?", relevance: "clave", result: "“Diabetes hace 15 años, presión hace 10. Me hicieron láser en un ojo. El año pasado me dijeron algo del riñón, pero no volví.”", reveals: "f-antecedentes" },
            { id: "medicacion", label: "¿Qué remedios toma, incluidos los de venta libre?", relevance: "clave", result: "“Metformina, la glibenclamida, el enalapril. Y diclofenac casi todos los días por la espalda, de tanto manejar.”", reveals: "f-medicacion" },
            { id: "habitos", label: "¿Fuma? ¿Cómo come?", relevance: "util", result: "“Diez por día. Como en la calle: sándwich y gaseosa.”", reveals: "f-habitos" },
            { id: "linea", label: "¿Qué línea maneja?", relevance: "neutro", result: "“La 18, hace veinte años.” No aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "medicacion", line: say("sofia", "¿Le preguntaste por analgésicos de venta libre? En un renal es lo primero.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m161-sospecha"], mandatory: ["m161-sospecha"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué de la nicturia", ladders: ["m161-p1-nicturia"] },
        { id: "e3-ronda", kind: "ronda", title: "Nico y los estadios", speaker: "nico", intro: "Estadios y causas.", items: ["m161-r1-estadios", "m161-r1-causas"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "Los estudios",
      scenes: [
        {
          id: "e4-examen",
          kind: "historia",
          title: "Examen físico",
          prompt: "¿Qué examinás?",
          actions: [
            { id: "general", label: "Presión, piel, edemas y fondo de ojo", relevance: "clave", result: "158/94, pálido, edema leve, retinopatía con marcas de láser.", reveals: "f-ex-general" },
            { id: "rodilla", label: "Movilidad de la rodilla", relevance: "neutro", result: "Normal. No aporta a este cuadro." },
          ],
        },
        { id: "e4-desafio", kind: "desafio", title: "Qué pedís", items: ["m161-estudios", "m161-tfg"], mandatory: ["m161-estudios", "m161-tfg"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "Los resultados",
          lines: [say("enfermeria", "Llegaron el laboratorio completo y la ecografía de Andrés."), say("vega", "Riñones de 9 centímetros. PTH 180. Esto no empezó la semana pasada.")],
          reveals: ["f-laboratorio", "f-eco"],
        },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y la cronicidad", speaker: "sofia", intro: "Crónica o aguda, y la creatinina que engaña.", items: ["m161-r2-cronicidad", "m161-r2-creatinina"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "El potasio",
      scenes: [
        {
          id: "e6-giro",
          kind: "giro",
          title: "El llamado del laboratorio",
          lines: [say("enfermeria", "Llamó el laboratorio: potasio 6,4. Le hice un ECG."), say("vega", "T picudas. Vamos.")],
          reveals: ["f-potasio"],
        },
        { id: "e6-desafio", kind: "desafio", title: "Qué hacés", items: ["m161-hiperkalemia", "m161-k-mecanismo"], mandatory: ["m161-hiperkalemia", "m161-k-mecanismo"] },
        { id: "e6-debate", kind: "debate", title: "Debate con Nico: ¿solo la resina?", debate: "m161-d3-resina" },
        { id: "e7-ronda", kind: "ronda", title: "Nico y el potasio", speaker: "nico", intro: "Causas y calcio.", items: ["m161-r3-causas-k", "m161-r3-calcio"] },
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
          lines: [say("vega", "Del glomérulo engrosado al hueso que se descalcifica."), say("sofia", "Fisiología renal de segundo e histología de primero.")],
        },
        { id: "e8-porques", kind: "porque", title: "Escalera del porqué de la PTH", ladders: ["m161-p2-pth"] },
        { id: "e8-desafio", kind: "desafio", title: "El patólogo", items: ["m161-histologia"], mandatory: ["m161-histologia"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y las complicaciones", speaker: "sofia", intro: "Progresión y mecanismos.", items: ["m161-r4-progresion", "m161-r4-complicaciones"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Frenar el daño",
      scenes: [
        { id: "e10-desafio", kind: "desafio", title: "Nefroprotección y receta", items: ["m161-nefroproteccion", "m161-medicacion"], mandatory: ["m161-nefroproteccion", "m161-medicacion"] },
        { id: "e10-debate", kind: "debate", title: "Debate con Sofía: ¿sigue la metformina?", debate: "m161-d2-metformina" },
        { id: "e11-ronda", kind: "ronda", title: "Nico y los fármacos nuevos", speaker: "nico", intro: "SGLT2 y proteínas.", items: ["m161-r5-sglt2", "m161-r5-proteinas"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La anemia y el hueso",
      scenes: [
        {
          id: "e12-giro",
          kind: "giro",
          title: "Tres meses después",
          lines: [say("paciente", "Dejé el cigarrillo, doctor. Y ya no tomo el diclofenac."), say("nico", "Pero mirá: la creatinina subió a 2,8 con el enalapril a dosis plena.")],
          reveals: ["f-control"],
        },
        { id: "e12-debate", kind: "debate", title: "Debate con Nico: ¿suspender el enalapril?", debate: "m161-d1-ieca" },
        { id: "e12-desafio", kind: "desafio", title: "La anemia", items: ["m161-anemia"], mandatory: ["m161-anemia"] },
        { id: "e13-ronda", kind: "ronda", title: "Sofía y el hueso", speaker: "sofia", intro: "Fósforo y metas de hemoglobina.", items: ["m161-r6-mineral", "m161-r6-hb"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El futuro",
      scenes: [
        { id: "e14-desafio", kind: "desafio", title: "La pregunta de Andrés", items: ["m161-dialisis"], mandatory: ["m161-dialisis"] },
        { id: "e14-debate", kind: "debate", title: "Debate con Sofía: ¿dapagliflozina con filtrado bajo?", debate: "m161-d4-sglt2" },
        { id: "e15-ronda", kind: "ronda", title: "Nico y las urgencias", speaker: "nico", intro: "Diálisis de urgencia y vacunas.", items: ["m161-r7-urgencias", "m161-r7-hepatitis"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con María, Raúl y Ramón.")],
        },
        {
          id: "e16-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m161-o-definicion", "m161-o-fisiopato", "m161-o-nefroproteccion", "m161-o-hiperkalemia", "m161-o-mineral", "m161-o-integracion"],
        },
        { id: "e17-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
