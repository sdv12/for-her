import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 9.1: "Agustina, 22 años: manchas en las manos". Sífilis secundaria y abordaje de las ITS. Completa: ocho actos. */

export const M91_DEBATES: DebateNode[] = [
  {
    id: "m91-d1-alergia",
    speaker: "nico",
    claim: "Son manchas en las manos: debe ser una alergia. Antihistamínico y a casa.",
    truth: "falsa",
    assesses: [{ concept: "its-etapas", level: 4 }],
    rubric: rubric(
      [
        pt("palmas", "El exantema palmoplantar con adenopatías obliga a pensar en sífilis secundaria.", "palmas", "plantas", "secundaria", "sifilis"),
        pt("antecedente", "Tuvo una úlcera genital indolora hace un mes.", "llaga", "ulcera", "chancro"),
      ],
      [pt("vdrl", "Pedir VDRL.", "vdrl", "serologia")],
      [],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: palmas y plantas, ganglios y una llaga que no dolía. Pido VDRL."), say("vega", "La sífilis es la gran imitadora: siempre en el diferencial de un exantema.")],
      askWhy: [say("nico", "¿Por qué no una alergia? Pica un poco.")],
      challenge: [say("sofia", "¿Qué exantema toma palmas y plantas? ¿Le preguntaste si tuvo alguna lesión genital?")],
      explain: [say("vega", "Un exantema que toma palmas y plantas, con adenopatías y malestar, en una persona sexualmente activa, es sífilis secundaria hasta que se demuestre lo contrario. Se pide VDRL y prueba treponémica.")],
    },
    citations: [ref("fitzpatrick"), ref("msal-sifilis")],
  },
  {
    id: "m91-d2-azitro",
    speaker: "sofia",
    claim: "Para no pincharla, le damos azitromicina por boca, que es más cómodo.",
    truth: "falsa",
    assesses: [{ concept: "its-tratamiento-sifilis", level: 5 }],
    rubric: rubric(
      [
        pt("resistencia", "Treponema tiene resistencia a macrólidos.", "resisten", "macrolidos"),
        pt("penicilina", "La penicilina benzatínica es el tratamiento de elección.", "penicilina", "benzatinica"),
      ],
      [pt("dosis-unica", "Es una sola dosis.", "una sola", "dosis unica")],
      [pen("azitro", "Acepta azitromicina.", { keywords: ["azitromicina (esta bien|sirve)"], misconception: "its-azitro-sifilis" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: es una sola inyección y la azitromicina puede fallar por resistencia."), say("vega", "Comodidad no es eficacia.")],
      askWhy: [say("sofia", "¿Por qué no? La azitro sirve para muchas ITS.")],
      challenge: [say("nico", "¿Hay resistencia del treponema a los macrólidos? ¿Cuántas inyecciones necesita una sífilis temprana?")],
      explain: [say("vega", "La sífilis se trata con penicilina benzatínica: una dosis en la temprana. Treponema pallidum tiene resistencia a los macrólidos, por eso la azitromicina no es una alternativa confiable.")],
    },
    citations: [ref("msal-sifilis"), ref("cdc-its")],
  },
  {
    id: "m91-d3-pareja",
    speaker: "nico",
    claim: "El novio no tiene síntomas: que no se trate, para qué darle una inyección.",
    truth: "falsa",
    assesses: [{ concept: "its-parejas", level: 5 }],
    rubric: rubric(
      [
        pt("asintomatico", "Puede estar infectado sin síntomas.", "sin sintomas", "asintomatic"),
        pt("reinfeccion", "Si no se trata, ella se reinfecta y la cadena sigue.", "reinfec", "vuelve a infectar", "cadena", "transmision"),
      ],
      [],
      [pen("no", "Acepta no tratarlo.", { keywords: ["que no se trate"], misconception: "its-pareja-sin-sintomas" })],
    ),
    replies: {
      concede: [say("nico", "Ok: si él la tiene y no se trata, Agustina vuelve a infectarse. Testeo y tratamiento para los dos."), say("vega", "Tratar a la pareja es parte del tratamiento.")],
      askWhy: [say("nico", "¿Para qué si no tiene nada?")],
      challenge: [say("sofia", "¿Agustina tenía síntomas cuando se le fue la llaga? ¿Cómo sabés que él no está en la misma?")],
      explain: [say("vega", "Las parejas se testean y se tratan aunque no tengan síntomas: muchas infecciones son asintomáticas y, si no se tratan, se produce la reinfección y la transmisión continúa.")],
    },
    citations: [ref("msal-sifilis")],
  },
  {
    id: "m91-d4-fracaso",
    speaker: "sofia",
    claim: "A los 12 meses la VDRL sigue reactiva 1/2: el tratamiento fracasó, hay que repetirlo.",
    truth: "falsa",
    assesses: [{ concept: "its-seguimiento", level: 5 }],
    rubric: rubric(
      [
        pt("descenso", "Lo que importa es el descenso de cuatro veces, y bajó mucho más.", "cuatro veces", "dos diluciones", "descenso", "bajo"),
        pt("serofast", "Algunas personas quedan con títulos bajos persistentes.", "titulos bajos", "persistente", "puede quedar"),
      ],
      [pt("reinfeccion", "Si el título sube, pensar en reinfección.", "sube", "reinfec")],
      [],
    ),
    replies: {
      concede: [say("sofia", "Ok: de 1/64 a 1/2 es una respuesta excelente. Si volviera a subir, ahí pensaría en reinfección."), say("vega", "Se miran las diluciones, no si es «positiva».")],
      askWhy: [say("sofia", "¿No debería negativizarse?")],
      challenge: [say("nico", "¿Cuántas diluciones bajó desde 1/64? ¿Qué se considera respuesta adecuada?")],
      explain: [say("vega", "La respuesta se mide por el descenso de al menos cuatro veces (dos diluciones) de la VDRL. Muchas personas tratadas quedan con títulos bajos persistentes sin que sea un fracaso; lo preocupante sería que el título suba.")],
    },
    citations: [ref("msal-sifilis")],
  },
];

export const M91_LADDERS: WhyLadder[] = [
  { id: "m91-p1-llaga", fact: "f-curso", question: "¿Por qué importa la llaga que «se curó sola»?", rungs: [{ item: "m91-cadena-chancro", mandatory: true }] },
  { id: "m91-p2-fiebre", fact: "f-post-peni", question: "¿Por qué tuvo fiebre horas después de la penicilina?", rungs: [{ item: "m91-cadena-jarisch", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de consulta", text: "“Me salieron manchas rosadas en el cuerpo y en las palmas de las manos. Me siento cansada.”" },
  { id: "f-curso", section: "enfermedad-actual", label: "Evolución", text: "Hace un mes tuvo una llaga en la vulva que no le dolía y se le fue sola en unas semanas. Hace 10 días aparecieron las manchas, que no pican mucho.", ladder: "m91-p1-llaga" },
  { id: "f-sexual", section: "habitos", label: "Vida sexual", text: "Novio desde hace 6 meses; antes, otra pareja. No usan preservativo. Usa anticonceptivos orales." },
  { id: "f-antecedentes", section: "antecedentes", label: "Antecedentes", text: "Sana. Nunca se testeó para VIH ni sífilis. No sabe si tiene la vacuna del VPH." },
  { id: "f-alergias", section: "antecedentes", label: "Alergias", text: "Sin alergias conocidas. Recibió penicilina de chica por una angina." },
  { id: "f-gineco", section: "antecedentes", label: "Ginecológicos", text: "FUM hace 15 días. Último PAP hace dos años, normal." },
  { id: "f-ex-piel", section: "examen", label: "Piel", text: "Exantema maculopapular rosado en tronco, con lesiones descamativas en palmas y plantas." },
  { id: "f-ex-mucosas", section: "examen", label: "Mucosas y genitales", text: "Placas blanquecinas en la mucosa oral. Condilomas planos perianales." },
  { id: "f-ex-ganglios", section: "examen", label: "Ganglios", text: "Adenopatías pequeñas, indoloras, cervicales, axilares e inguinales." },
  { id: "f-ex-neuro", section: "examen", label: "Neurológico y ojos", text: "Sin alteraciones visuales ni auditivas. Examen neurológico normal." },
  { id: "f-labs", section: "estudios", label: "Laboratorio", text: "VDRL reactiva 1/64. Prueba treponémica positiva. VIH negativo. HBsAg negativo, anti-HCV negativo. Test de embarazo negativo." },
  { id: "f-post-peni", section: "enfermedad-actual", label: "Tras la penicilina", text: "A las 6 horas de la penicilina benzatínica: fiebre de 38,4 °C, escalofríos y dolores musculares; el exantema se enrojeció. Al día siguiente estaba bien.", ladder: "m91-p2-fiebre" },
  { id: "f-novio", section: "enfermedad-actual", label: "El novio", text: "El novio consulta: secreción uretral purulenta y ardor al orinar desde hace 4 días. VDRL reactiva 1/16." },
  { id: "f-control", section: "estudios", label: "Controles", text: "VDRL a los 6 meses: 1/8. A los 12 meses: 1/2." },
];

export const M91: Mission = {
  id: "m91-agustina",
  campaign: "its",
  code: "9.1",
  dx: { pattern: "sifilis|lues|treponema|\\bits\\b|transmision sexual", name: "La sífilis secundaria", miss: "Volvé al motivo: exantema que toma las palmas, con una úlcera genital indolora reciente, es sífilis secundaria hasta que se demuestre lo contrario." },
  title: "Agustina, 22 años: manchas en las manos",
  status: "completa",
  patient: { name: "Agustina", age: 22, sex: "F", context: "Estudiante universitaria en Córdoba.", complaint: "Manchas rosadas en el cuerpo y en las palmas, y cansancio.", look: "mujer", avatar: "agustina-22" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "El consultorio",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "Llegada",
          lines: [
            say("vega", "Consultorio de clínica, jueves a la tarde. Entra Agustina mostrando las palmas de las manos."),
            say("paciente", "Me salieron estas manchas y me siento cansada. ¿Será alergia?"),
            say("nico", "Parece una alergia. Un antihistamínico y listo."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué tiene Agustina? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras", items: ["m91-def"], mandatory: ["m91-def"] },
        {
          id: "e2-interrogatorio",
          kind: "historia",
          title: "Interrogatorio",
          prompt: "Preguntá con confianza y sin juzgar. Cada respuesta se suma a la historia clínica.",
          actions: [
            { id: "curso", label: "¿Tuviste alguna lesión genital o en la boca en los últimos meses?", relevance: "clave", result: "“Ahora que lo decís… hace un mes tuve una llaguita abajo que no me dolía. Se fue sola.”", reveals: "f-curso" },
            { id: "sexual", label: "¿Tenés pareja? ¿Usan preservativo? ¿Otras parejas en el último año?", relevance: "clave", result: "“Mi novio, hace 6 meses. Antes, otra pareja. Preservativo no, tomo pastillas.”", reveals: "f-sexual" },
            { id: "antecedentes", label: "¿Te testeaste alguna vez? ¿Vacunas?", relevance: "clave", result: "“Nunca me hice nada. La del VPH no sé.”", reveals: "f-antecedentes" },
            { id: "alergias", label: "¿Alergias a medicamentos? ¿Recibiste penicilina?", relevance: "clave", result: "“Ninguna. De chica me dieron penicilina por una angina.”", reveals: "f-alergias" },
            { id: "gineco", label: "¿Cuándo fue tu última menstruación? ¿PAP?", relevance: "util", result: "“Hace 15 días. El PAP hace dos años.”", reveals: "f-gineco" },
            { id: "mascotas", label: "¿Tenés mascotas?", relevance: "neutro", result: "“Un perro.” No aporta a la historia." },
          ],
          nudges: [{ after: 2, ifMissing: "curso", line: say("sofia", "¿Le preguntaste si tuvo alguna lesión genital? Es la pregunta clave.") }],
        },
        { id: "e2-desafio", kind: "desafio", title: "¿Qué es?", items: ["m91-secundaria"], mandatory: ["m91-secundaria"] },
        { id: "e3-porques", kind: "porque", title: "Escalera del porqué", ladders: ["m91-p1-llaga"] },
        { id: "e3-debate", kind: "debate", title: "Debate con Nico: ¿una alergia?", debate: "m91-d1-alergia" },
        { id: "e3-ronda", kind: "ronda", title: "Nico y las etapas", speaker: "nico", intro: "Etapas y úlceras genitales.", items: ["m91-r1-etapas", "m91-r1-ulceras"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "La consulta",
      scenes: [
        {
          id: "e4-relato",
          kind: "relato",
          title: "Incomodidad",
          lines: [say("paciente", "Me da vergüenza hablar de esto…"), say("vega", "Es el momento más importante de la consulta.")],
        },
        { id: "e4-desafio", kind: "desafio", title: "La consulta y los estudios", items: ["m91-consulta", "m91-pruebas"], mandatory: ["m91-consulta", "m91-pruebas"] },
        { id: "e5-ronda", kind: "ronda", title: "Sofía y las pruebas", speaker: "sofia", intro: "Treponémicas y no treponémicas.", items: ["m91-r2-treponemica", "m91-r2-falso"] },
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
          prompt: "¿Qué examinás?",
          actions: [
            { id: "piel", label: "Piel, palmas y plantas", relevance: "clave", result: "Exantema rosado en tronco, lesiones descamativas en palmas y plantas.", reveals: "f-ex-piel" },
            { id: "mucosas", label: "Boca, genitales y región perianal", relevance: "clave", result: "Placas en la boca y condilomas planos perianales.", reveals: "f-ex-mucosas" },
            { id: "ganglios", label: "Ganglios", relevance: "clave", result: "Adenopatías pequeñas e indoloras generalizadas.", reveals: "f-ex-ganglios" },
            { id: "neuro", label: "Visión, audición y examen neurológico", relevance: "util", result: "Normales.", reveals: "f-ex-neuro" },
            { id: "reflejo", label: "Reflejo rotuliano", relevance: "neutro", result: "Normal. No aporta más que el examen neurológico." },
          ],
        },
        { id: "e6-desafio", kind: "desafio", title: "Las lesiones", items: ["m91-lesiones"], mandatory: ["m91-lesiones"] },
        { id: "e7-ronda", kind: "ronda", title: "Nico y el contagio", speaker: "nico", intro: "Contagio y neurosífilis.", items: ["m91-r3-contagio", "m91-r3-neuro"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "El tratamiento",
      scenes: [
        {
          id: "e8-giro",
          kind: "giro",
          title: "Los resultados",
          lines: [say("enfermeria", "Llegaron los resultados de Agustina."), say("vega", "VDRL 1/64 y treponémica positiva. ¿Qué indicás?")],
          reveals: ["f-labs"],
        },
        { id: "e8-desafio", kind: "desafio", title: "El tratamiento", items: ["m91-tratamiento"], mandatory: ["m91-tratamiento"] },
        { id: "e8-debate", kind: "debate", title: "Debate con Sofía: ¿azitromicina?", debate: "m91-d2-azitro" },
        {
          id: "e9-giro",
          kind: "giro",
          title: "Esa noche",
          lines: [say("paciente", "Me dio fiebre y escalofríos a las pocas horas de la inyección. ¿Soy alérgica?")],
          reveals: ["f-post-peni"],
        },
        { id: "e9-porques", kind: "porque", title: "Escalera del porqué de la fiebre", ladders: ["m91-p2-fiebre"] },
        { id: "e9-ronda", kind: "ronda", title: "Sofía y los esquemas", speaker: "sofia", intro: "Latente tardía y embarazo.", items: ["m91-r4-latente", "m91-r4-embarazo"] },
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
          lines: [say("vega", "Si no se hubiera tratado, ¿qué podía pasarle en veinte años?"), say("nico", "Patología: gomas y aortitis. Nunca lo entendí.")],
        },
        { id: "e10-desafio", kind: "desafio", title: "La sífilis terciaria", items: ["m91-cadena-endarteritis"], mandatory: ["m91-cadena-endarteritis"] },
        { id: "e10-ronda", kind: "ronda", title: "Nico y la historia natural", speaker: "nico", intro: "Historia natural y VIH.", items: ["m91-r5-historia", "m91-r5-vih"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La pareja",
      scenes: [
        { id: "e11-desafio", kind: "desafio", title: "¿Y él?", items: ["m91-pareja"], mandatory: ["m91-pareja"] },
        { id: "e11-debate", kind: "debate", title: "Debate con Nico: ¿tratar al novio?", debate: "m91-d3-pareja" },
        {
          id: "e12-giro",
          kind: "giro",
          title: "Consulta el novio",
          lines: [say("enfermeria", "Vino el novio de Agustina. Tiene secreción y ardor.")],
          reveals: ["f-novio"],
        },
        { id: "e12-desafio", kind: "desafio", title: "La uretritis", items: ["m91-uretritis"], mandatory: ["m91-uretritis"] },
        { id: "e12-ronda", kind: "ronda", title: "Sofía y las otras ITS", speaker: "sofia", intro: "Clamidia y herpes.", items: ["m91-r6-clamidia", "m91-r6-herpes"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "El seguimiento",
      scenes: [
        {
          id: "e13-giro",
          kind: "giro",
          title: "Los controles",
          lines: [say("paciente", "Me hice los controles. ¿Está bien que siga dando positiva?")],
          reveals: ["f-control"],
        },
        { id: "e13-desafio", kind: "desafio", title: "Seguimiento y prevención", items: ["m91-seguimiento", "m91-prevencion"], mandatory: ["m91-seguimiento", "m91-prevencion"] },
        { id: "e13-debate", kind: "debate", title: "Debate con Sofía: ¿fracasó?", debate: "m91-d4-fracaso" },
        { id: "e14-ronda", kind: "ronda", title: "Nico y la salud pública", speaker: "nico", intro: "VPH y notificación.", items: ["m91-r7-vph", "m91-r7-notificacion"] },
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
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Florencia y el control prenatal.")],
        },
        {
          id: "e15-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m91-o-etapas", "m91-o-pruebas", "m91-o-tto", "m91-o-abordaje", "m91-o-congenita", "m91-o-integracion"],
        },
        { id: "e16-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
