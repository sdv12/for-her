import { chain, choice, connect, decision, free, hints, opt, order, pen, pt, ref, rubric, tf } from "../../build";
import type { Item } from "../../types";

/* Misión 9.1 (Agustina, 22 años): sífilis secundaria y abordaje de las ITS. */

/* ---------------- Acto I: el consultorio ---------------- */
export const M91_ACTO1: Item[] = [
  free({
    id: "m91-def",
    speaker: "vega",
    prompt: "¿Qué es la sífilis y cómo se transmite?",
    assesses: [{ concept: "its-sifilis", level: 2 }],
    model: "Es una infeccion sistemica por Treponema pallidum. Se transmite por via sexual, por via vertical de la gestante al feto, y raramente por sangre. Evoluciona por etapas: primaria, secundaria, latente y terciaria.",
    rubric: rubric([pt("treponema", "Treponema pallidum.", "treponema"), pt("vias", "Sexual y vertical.", "sexual", "vertical"), pt("etapas", "Por etapas.", "etapas", "primaria")]),
    hints: hints("¿Qué bacteria es?", "Una espiroqueta.", "¿Cómo pasa de persona a persona?", "Sexual y de madre a hijo."),
    explanation: "Una infección sistémica con etapas, no solo una lesión genital.",
    difficulty: 1,
    citations: [ref("msal-sifilis")],
  }),
  free({
    id: "m91-secundaria",
    speaker: "nico",
    prompt: "Agustina tiene manchas rosadas en el tronco y en palmas y plantas, ganglios y malestar. Hace un mes tuvo una llaga que no dolía. ¿Qué pensás?",
    assesses: [{ concept: "its-etapas", level: 4 }],
    model: "Pienso en una sifilis secundaria: el exantema que toma palmas y plantas, con adenopatias y malestar, semanas despues de una ulcera genital indolora que fue el chancro de la sifilis primaria.",
    rubric: rubric([pt("secundaria", "Sífilis secundaria.", "secundaria"), pt("palmas", "Exantema palmoplantar.", "palmas"), pt("chancro", "La llaga fue el chancro.", "chancro", "primaria")]),
    hints: hints("¿Qué exantema toma palmas y plantas?", "El de la sífilis secundaria.", "¿Qué era la llaga indolora?", "El chancro."),
    explanation: "Exantema palmoplantar en una persona sexualmente activa: pedir VDRL.",
    difficulty: 2,
    citations: [ref("fitzpatrick"), ref("mandell-its")],
  }),
  chain({
    id: "m91-cadena-chancro",
    prompt: "La llaga de hace un mes «se curó sola». Armá la cadena hasta el exantema de hoy.",
    assesses: [{ concept: "its-chancro", level: 3 }],
    start: "Contacto sexual con Treponema pallidum",
    end: "Exantema palmoplantar y adenopatías (sífilis secundaria)",
    links: [
      { id: "chancro", label: "En el sitio de entrada aparece el chancro: úlcera indolora" },
      { id: "disemina", label: "El treponema se disemina por la sangre y la linfa aunque el chancro cure" },
      { id: "secundaria", label: "Semanas después aparecen las lesiones de piel y mucosas" },
    ],
    traps: [{ id: "curo", label: "Al curarse la úlcera, la infección terminó", why: "El chancro cura solo; la infección sigue y se disemina.", misconception: "its-chancro-curo" }],
    hints: hints("¿Duele el chancro?", "No, no duele.", "¿Se va sin tratamiento?", "Sí, pero la infección sigue."),
    explanation: "Por eso la sífilis primaria pasa inadvertida tan seguido.",
    difficulty: 2,
    citations: [ref("mandell-its")],
  }),
];

export const M91_RONDA1: Item[] = [
  connect({
    id: "m91-r1-etapas",
    speaker: "nico",
    prompt: "Uní cada etapa con su manifestación.",
    assesses: [{ concept: "its-etapas", level: 2 }],
    left: [
      { id: "primaria", label: "Primaria" },
      { id: "secundaria", label: "Secundaria" },
      { id: "latente", label: "Latente" },
      { id: "terciaria", label: "Terciaria" },
    ],
    right: [
      { id: "chancro", label: "Chancro indoloro" },
      { id: "exantema", label: "Exantema palmoplantar y condilomas planos" },
      { id: "serologia", label: "Sin síntomas, solo serología" },
      { id: "gomas", label: "Gomas, aortitis, neurosífilis" },
    ],
    pairs: [
      ["primaria", "chancro"],
      ["secundaria", "exantema"],
      ["latente", "serologia"],
      ["terciaria", "gomas"],
    ],
    hints: hints("Primero, en el sitio de entrada.", "Después, en la piel.", "Luego, silencio.", "Al final, órganos."),
    explanation: "La etapa define el esquema de tratamiento.",
    difficulty: 1,
    citations: [ref("mandell-its")],
  }),
  choice({
    id: "m91-r1-ulceras",
    speaker: "nico",
    prompt: "¿Qué úlcera genital es dolorosa y múltiple?",
    assesses: [{ concept: "its-herpes", level: 2 }],
    options: [opt("herpes", "El herpes genital", true, "Vesículas agrupadas que dejan úlceras dolorosas."), opt("chancro", "El chancro sifilítico", false, "Es único e indoloro."), opt("vph", "Las verrugas por VPH", false, "No son úlceras.")],
    hints: hints("¿Cuál empieza con vesículas?", "El herpes.", "¿Duele?", "Sí, mucho."),
    explanation: "Dolor y vesículas: herpes. Indolora y única: sífilis.",
    difficulty: 1,
    citations: [ref("fitzpatrick")],
  }),
];

/* ---------------- Acto II: la consulta ---------------- */
export const M91_ACTO2: Item[] = [
  free({
    id: "m91-consulta",
    speaker: "sofia",
    prompt: "Agustina está incómoda y no quiere hablar de su vida sexual. ¿Cómo encarás la consulta?",
    assesses: [{ concept: "its-consulta", level: 4 }],
    model: "Le explico que la consulta es confidencial y que pregunto lo mismo a todas las personas, sin juzgar. Hago preguntas claras sobre parejas, practicas y uso de preservativo, pido su consentimiento para las pruebas y le doy consejeria sobre prevencion y anticoncepcion.",
    rubric: rubric([pt("confidencial", "Confidencial.", "confidencial"), pt("sin-juzgar", "Sin juzgar.", "sin juzgar"), pt("consentimiento", "Consentimiento para las pruebas.", "consentimiento")], [pt("consejeria", "Consejería.", "consejeria")]),
    hints: hints("¿Qué le asegurás primero?", "Confidencialidad.", "¿Cómo preguntás?", "Claro y sin juzgar."),
    explanation: "La calidad de la anamnesis depende de la confianza.",
    difficulty: 2,
    citations: [ref("msal-its")],
  }),
  decision({
    id: "m91-pruebas",
    speaker: "nico",
    prompt: "¿Qué estudios pedís?",
    assesses: [
      { concept: "its-pruebas", level: 3 },
      { concept: "its-tamizaje-asociado", level: 3 },
    ],
    options: [
      { id: "vdrl", label: "VDRL cuantitativa y prueba treponémica", relevance: "clave", why: "Diagnóstico y basal para el seguimiento." },
      { id: "vih", label: "VIH, hepatitis B y C", relevance: "clave", why: "Toda ITS obliga a buscar las otras." },
      { id: "embarazo", label: "Test de embarazo", relevance: "clave", why: "Cambia el seguimiento y el riesgo de sífilis congénita." },
      { id: "biopsia", label: "Biopsia de piel de rutina", relevance: "innecesario", why: "El diagnóstico es serológico." },
    ],
    hints: hints("¿Qué prueba se usa para el seguimiento?", "La VDRL.", "¿Qué otras infecciones buscás?", "VIH y hepatitis."),
    explanation: "Una ITS es una oportunidad para buscar las demás.",
    difficulty: 2,
    citations: [ref("msal-sifilis"), ref("msal-its")],
  }),
];

export const M91_RONDA2: Item[] = [
  tf({
    id: "m91-r2-treponemica",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La prueba treponémica sirve para controlar si el tratamiento funcionó.",
    answer: false,
    assesses: [{ concept: "its-pruebas", level: 3 }],
    model: "Falso. La prueba treponemica queda positiva de por vida aunque la sifilis se trate; el seguimiento se hace con la VDRL cuantitativa, que baja con el tratamiento.",
    rubric: rubric([pt("vida", "Queda positiva de por vida.", "de por vida"), pt("vdrl", "Se sigue con la VDRL.", "vdrl")], [], [pen("sirve", "Dice que sirve para seguimiento.", { keywords: ["treponemica sirve para el seguimiento"], misconception: "its-treponemica-seguimiento" })]),
    hints: hints("¿Qué pasa con la treponémica después de tratar?", "Sigue positiva.", "¿Cuál baja?", "La VDRL."),
    explanation: "No treponémica para seguir; treponémica para confirmar.",
    difficulty: 2,
    citations: [ref("msal-sifilis")],
  }),
  choice({
    id: "m91-r2-falso",
    speaker: "sofia",
    prompt: "¿Por qué una VDRL reactiva se confirma con una prueba treponémica?",
    assesses: [{ concept: "its-pruebas", level: 3 }],
    options: [opt("falsos", "Porque la VDRL puede dar falsos positivos (embarazo, autoinmunes, otras infecciones)", true, "Detecta anticuerpos contra cardiolipina, no contra el treponema."), opt("mas-sensible", "Porque la treponémica es más barata", false, "No es el motivo."), opt("titulo", "Para saber el título", false, "El título lo da la VDRL.")],
    hints: hints("¿Contra qué detecta anticuerpos la VDRL?", "Contra cardiolipina.", "¿Es específica del treponema?", "No, no lo es."),
    explanation: "VDRL: sensible y cuantitativa; treponémica: específica.",
    difficulty: 2,
    citations: [ref("msal-sifilis")],
  }),
];

/* ---------------- Acto III: el examen ---------------- */
export const M91_ACTO3: Item[] = [
  choice({
    id: "m91-lesiones",
    speaker: "vega",
    prompt: "¿Qué otras lesiones buscás en el examen de una sífilis secundaria? Marcá todas.",
    assesses: [{ concept: "its-etapas", level: 3 }],
    multiple: true,
    options: [opt("condilomas", "Condilomas planos en zonas húmedas", true, "Son muy contagiosos."), opt("mucosas", "Placas en la mucosa oral", true, "Lesiones mucosas."), opt("alopecia", "Alopecia en parches", true, "«Apolillada»."), opt("ganglios", "Adenopatías generalizadas", true, "Diseminación."), opt("vesiculas", "Vesículas agrupadas dolorosas", false, "Eso es herpes.")],
    hints: hints("Zonas húmedas.", "La boca.", "Cuero cabelludo.", "Ganglios."),
    explanation: "La secundaria es la etapa más contagiosa y más «visible».",
    difficulty: 2,
    citations: [ref("fitzpatrick")],
  }),
];

export const M91_RONDA3: Item[] = [
  tf({
    id: "m91-r3-contagio",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Las lesiones húmedas de la sífilis secundaria, como los condilomas planos, son muy contagiosas.",
    answer: true,
    assesses: [{ concept: "its-etapas", level: 2 }],
    model: "Verdadero. Tienen muchos treponemas en la superficie y contagian por contacto directo, por eso hasta completar el tratamiento se evitan las relaciones sexuales.",
    rubric: rubric([pt("treponemas", "Muchos treponemas.", "treponemas"), pt("evitar", "Evitar relaciones hasta tratar.", "evitan las relaciones", "evitar")]),
    hints: hints("¿Qué hay en la superficie?", "Treponemas.", "¿Cómo se contagian?", "Por contacto directo."),
    explanation: "La etapa secundaria es la de mayor transmisión.",
    difficulty: 1,
    citations: [ref("mandell-its")],
  }),
  choice({
    id: "m91-r3-neuro",
    speaker: "nico",
    prompt: "¿Qué síntoma te haría pensar en neurosífilis en cualquier etapa?",
    assesses: [{ concept: "its-etapas", level: 3 }],
    options: [opt("ojo", "Alteraciones visuales o auditivas, o síntomas neurológicos", true, "Requieren punción lumbar y penicilina intravenosa."), opt("exantema", "El exantema palmoplantar", false, "Es cutáneo."), opt("ganglios", "Las adenopatías", false, "No son neurológicas.")],
    hints: hints("¿Qué sistema?", "El nervioso.", "¿Y los sentidos?", "Ojo y oído también."),
    explanation: "La neurosífilis y la sífilis ocular cambian el tratamiento.",
    difficulty: 2,
    citations: [ref("cdc-its")],
  }),
];

/* ---------------- Acto IV: el tratamiento ---------------- */
export const M91_ACTO4: Item[] = [
  decision({
    id: "m91-tratamiento",
    speaker: "vega",
    prompt: "VDRL 1/64 y prueba treponémica positiva. VIH negativo, no está embarazada, no es alérgica. ¿Qué indicás?",
    assesses: [{ concept: "its-tratamiento-sifilis", level: 4 }],
    options: [
      { id: "peni", label: "Penicilina G benzatínica intramuscular, dosis única (sífilis temprana)", relevance: "clave", why: "Es el tratamiento de elección." },
      { id: "parejas", label: "Testear y tratar a las parejas de los últimos meses", relevance: "clave", why: "Corta la transmisión y evita la reinfección." },
      { id: "jarisch", label: "Avisarle de la posible reacción febril en las horas siguientes", relevance: "util", why: "Reacción de Jarisch-Herxheimer." },
      { id: "azitro", label: "Azitromicina oral para evitar la inyección", relevance: "riesgoso", why: "Hay resistencia: no es una alternativa confiable." },
    ],
    hints: hints("¿Qué etapa es?", "Temprana: secundaria.", "¿Qué antibiótico?", "Penicilina benzatínica."),
    explanation: "Una sola dosis de penicilina benzatínica cura la sífilis temprana.",
    difficulty: 3,
    citations: [ref("msal-sifilis"), ref("cdc-its")],
    verify: ["Dosis y esquema vigentes."],
  }),
  chain({
    id: "m91-cadena-jarisch",
    prompt: "A las 6 horas de la penicilina Agustina tiene fiebre y escalofríos. Armá la cadena.",
    assesses: [{ concept: "its-jarisch", level: 3 }],
    start: "Penicilina que destruye muchos treponemas a la vez",
    end: "Fiebre, escalofríos y mialgias transitorios",
    links: [
      { id: "lisis", label: "Los treponemas destruidos liberan sus componentes" },
      { id: "citoquinas", label: "Se liberan citoquinas inflamatorias" },
      { id: "fiebre", label: "Aparece una reacción febril autolimitada" },
    ],
    traps: [{ id: "alergia", label: "Es una alergia a la penicilina", why: "No es alergia: es la reacción de Jarisch-Herxheimer y no contraindica la penicilina." }],
    hints: hints("¿Qué le pasa al treponema con la penicilina?", "Se destruye.", "¿Qué libera?", "Componentes que inflaman."),
    explanation: "Reacción autolimitada: antitérmicos y tranquilidad.",
    difficulty: 2,
    citations: [ref("mandell-its")],
  }),
];

export const M91_RONDA4: Item[] = [
  choice({
    id: "m91-r4-latente",
    speaker: "sofia",
    prompt: "¿Cómo se trata una sífilis latente tardía o de duración desconocida?",
    assesses: [{ concept: "its-tratamiento-sifilis", level: 3 }],
    options: [opt("tres", "Tres dosis de penicilina benzatínica, una por semana", true, "Esquema de la latente tardía."), opt("una", "Una sola dosis", false, "Es para la temprana."), opt("oral", "Amoxicilina oral 7 días", false, "No es el esquema.")],
    hints: hints("¿Temprana o tardía?", "Tardía.", "¿Una o varias dosis?", "Tres semanales."),
    explanation: "Si no se sabe cuándo empezó, se trata como tardía.",
    difficulty: 2,
    citations: [ref("msal-sifilis")],
    verify: ["Esquema vigente."],
  }),
  tf({
    id: "m91-r4-embarazo",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Una embarazada con sífilis y alergia a la penicilina se trata con azitromicina.",
    answer: false,
    assesses: [{ concept: "its-congenita", level: 4 }],
    model: "Falso. Solo la penicilina previene la sifilis congenita: a la embarazada alergica se la desensibiliza y se le da penicilina.",
    rubric: rubric([pt("solo", "Solo la penicilina previene la congénita.", "solo la penicilina"), pt("desensibiliza", "Se desensibiliza.", "desensibiliza")], [], [pen("azitro", "Acepta azitromicina.", { keywords: ["se trata con azitromicina"], misconception: "its-azitro-sifilis" })]),
    hints: hints("¿Qué antibiótico atraviesa la placenta y cura al feto?", "La penicilina.", "¿Y si es alérgica?", "Se desensibiliza."),
    explanation: "Acordate de Florencia: el tamizaje de sífilis en el embarazo existe por esto.",
    difficulty: 3,
    citations: [ref("msal-sifilis")],
  }),
];

/* ---------------- Acto V: qué pasa adentro ---------------- */
export const M91_ACTO5: Item[] = [
  chain({
    id: "m91-cadena-endarteritis",
    prompt: "¿Por qué una sífilis no tratada puede dañar la aorta años después? Armá la cadena.",
    assesses: [{ concept: "its-etapas", level: 4 }],
    start: "Treponemas que persisten en la latencia",
    end: "Aneurisma de la aorta ascendente",
    links: [
      { id: "vasa", label: "Se alojan en los vasa vasorum de la aorta" },
      { id: "endarteritis", label: "Producen una endarteritis obliterante" },
      { id: "media", label: "La media pierde irrigación y fibras elásticas: se debilita" },
    ],
    traps: [{ id: "aterosclerosis", label: "Es una aterosclerosis común", why: "La sífilis daña la media por isquemia de los vasa vasorum; la aterosclerosis afecta la íntima." }],
    hints: hints("¿Qué irriga la pared de la aorta?", "Los vasa vasorum.", "¿Qué les hace el treponema?", "Endarteritis obliterante."),
    explanation: "La aortitis sifilítica es una complicación terciaria clásica.",
    difficulty: 4,
    citations: [ref("robbins-its")],
  }),
];

export const M91_RONDA5: Item[] = [
  order({
    id: "m91-r5-historia",
    speaker: "nico",
    prompt: "Ordená la historia natural de la sífilis no tratada.",
    assesses: [{ concept: "its-etapas", level: 2 }],
    steps: [
      { id: "primaria", label: "Chancro" },
      { id: "secundaria", label: "Exantema y lesiones mucosas" },
      { id: "latente", label: "Latencia sin síntomas" },
      { id: "terciaria", label: "Gomas, aortitis o neurosífilis" },
    ],
    hints: hints("Empieza en el sitio de entrada.", "Después, la piel.", "Luego, silencio.", "Al final, órganos."),
    explanation: "No todas las personas sin tratar llegan a la terciaria, pero el riesgo existe.",
    difficulty: 1,
    citations: [ref("mandell-its")],
  }),
  choice({
    id: "m91-r5-vih",
    speaker: "nico",
    prompt: "¿Por qué una úlcera genital aumenta el riesgo de adquirir VIH?",
    assesses: [{ concept: "its-tamizaje-asociado", level: 3 }],
    options: [opt("barrera", "Rompe la barrera de la mucosa y atrae células blanco del VIH", true, "Más puerta de entrada y más linfocitos CD4 en la zona."), opt("mismo", "Porque es el mismo virus", false, "Son agentes distintos."), opt("no", "No lo aumenta", false, "Lo aumenta varias veces.")],
    hints: hints("¿Qué pasa con la mucosa?", "Se rompe.", "¿Qué células llegan?", "Linfocitos CD4."),
    explanation: "Por eso ante cualquier ITS se ofrece la prueba de VIH.",
    difficulty: 2,
    citations: [ref("mandell-its")],
  }),
];

/* ---------------- Acto VI: la pareja y las otras ITS ---------------- */
export const M91_ACTO6: Item[] = [
  free({
    id: "m91-pareja",
    speaker: "vega",
    prompt: "Agustina pregunta: «¿Mi novio también tiene que tratarse si él no tiene nada?».",
    assesses: [{ concept: "its-parejas", level: 4 }],
    model: "Si, tiene que testearse y tratarse aunque no tenga sintomas, porque puede estar infectado sin saberlo; si no se trata, ella se vuelve a infectar. Hasta completar el tratamiento de los dos, sin relaciones o con preservativo.",
    rubric: rubric([pt("tratar", "Se testea y se trata aunque no tenga síntomas.", "aunque no tenga sintomas"), pt("reinfeccion", "Evita la reinfección.", "vuelve a infectar", "reinfec")], [pt("preservativo", "Preservativo o abstinencia hasta tratar.", "preservativo")], [pen("no", "Dice que no hace falta.", { keywords: ["no hace falta tratarlo"], misconception: "its-pareja-sin-sintomas" })]),
    hints: hints("¿Puede tenerla sin síntomas?", "Sí, puede.", "¿Qué pasa si no se trata?", "Ella se reinfecta."),
    explanation: "El tratamiento de las parejas es parte del tratamiento.",
    difficulty: 2,
    citations: [ref("msal-sifilis")],
  }),
  decision({
    id: "m91-uretritis",
    speaker: "nico",
    prompt: "El novio consulta con secreción uretral purulenta y ardor al orinar. ¿Qué hacés?",
    assesses: [{ concept: "its-uretritis", level: 4 }],
    options: [
      { id: "dual", label: "Tratamiento que cubra gonococo y clamidia", relevance: "clave", why: "Suelen coexistir y el gonococo tiene resistencias." },
      { id: "testeo", label: "Testear sífilis, VIH y hepatitis", relevance: "clave", why: "Toda ITS obliga a buscar las demás." },
      { id: "pareja", label: "Tratar también a Agustina para gonococo y clamidia", relevance: "util", why: "Pueden ser asintomáticas en la mujer." },
      { id: "cipro", label: "Ciprofloxacina sola", relevance: "riesgoso", why: "El gonococo es muy resistente a quinolonas." },
    ],
    hints: hints("¿Qué dos gérmenes dan uretritis?", "Gonococo y clamidia.", "¿Se tratan juntos?", "Sí, juntos."),
    explanation: "Uretritis: tratamiento empírico de los dos agentes y de la pareja.",
    difficulty: 3,
    citations: [ref("msal-its"), ref("cdc-its")],
    verify: ["Esquema vigente."],
  }),
];

export const M91_RONDA6: Item[] = [
  tf({
    id: "m91-r6-clamidia",
    speaker: "sofia",
    prompt: "Verdadero o falso, y justificá.",
    statement: "La clamidia en la mujer puede ser asintomática y causar infertilidad.",
    answer: true,
    assesses: [{ concept: "its-uretritis", level: 3 }],
    model: "Verdadero. Muchas veces no da sintomas, asciende al tracto genital superior y produce enfermedad pelviana inflamatoria, que puede dejar obstruccion tubaria, infertilidad y embarazo ectopico.",
    rubric: rubric([pt("asintomatica", "Puede no dar síntomas.", "no da sintomas", "asintomatica"), pt("epi", "Enfermedad pelviana inflamatoria e infertilidad.", "pelviana", "infertilidad")]),
    hints: hints("¿Siempre da síntomas?", "No, no siempre.", "¿Adónde sube?", "A las trompas."),
    explanation: "Por eso se trata a las parejas aunque no tengan síntomas.",
    difficulty: 2,
    citations: [ref("mandell-its")],
  }),
  choice({
    id: "m91-r6-herpes",
    speaker: "sofia",
    prompt: "¿Cómo se trata un herpes genital?",
    assesses: [{ concept: "its-herpes", level: 2 }],
    options: [opt("aciclovir", "Aciclovir o valaciclovir: acortan el episodio pero no lo curan", true, "El virus queda latente en los ganglios."), opt("peni", "Penicilina", false, "Es un virus."), opt("cura", "Aciclovir: lo cura definitivamente", false, "No elimina la latencia.")],
    hints: hints("¿Es bacteria o virus?", "Es un virus.", "¿Se elimina del cuerpo?", "No: queda latente."),
    explanation: "Herpes: tratamiento de episodios y, si son frecuentes, supresión.",
    difficulty: 1,
    citations: [ref("cdc-its")],
  }),
];

/* ---------------- Acto VII: el seguimiento y la prevención ---------------- */
export const M91_ACTO7: Item[] = [
  free({
    id: "m91-seguimiento",
    speaker: "vega",
    prompt: "A los 6 meses la VDRL de Agustina es 1/8 (era 1/64). ¿Respondió al tratamiento?",
    assesses: [{ concept: "its-seguimiento", level: 4 }],
    model: "Si: de 1/64 a 1/8 bajo tres diluciones, es decir ocho veces, mas que el descenso de cuatro veces o dos diluciones que se considera respuesta adecuada. Sigue el control hasta los 12 meses.",
    rubric: rubric([pt("si", "Respondió.", "respuesta adecuada", "respondio", "si"), pt("diluciones", "Bajó más de dos diluciones (cuatro veces).", "dos diluciones", "cuatro veces")], [pt("control", "Sigue el control.", "control")]),
    hints: hints("¿Cuántas diluciones bajó?", "Bajó tres.", "¿Cuánto hace falta?", "Dos diluciones (cuatro veces)."),
    explanation: "El seguimiento se mira en diluciones, no en el valor absoluto.",
    difficulty: 3,
    citations: [ref("msal-sifilis")],
  }),
  choice({
    id: "m91-prevencion",
    speaker: "sofia",
    prompt: "¿Qué le ofrecés a Agustina para prevenir otras ITS? Marcá todas.",
    assesses: [{ concept: "its-prevencion", level: 3 }],
    multiple: true,
    options: [opt("preservativo", "Preservativo en todas las relaciones", true, "Previene la mayoría de las ITS."), opt("vph", "Vacuna contra el VPH si no la tiene", true, "Previene verrugas y cáncer de cuello."), opt("hb", "Vacuna contra la hepatitis B", true, "Está en el calendario."), opt("testeo", "Testeo periódico", true, "Detecta infecciones asintomáticas."), opt("atb", "Antibiótico mensual preventivo", false, "No es una medida de prevención recomendada.")],
    hints: hints("Barrera.", "Dos vacunas.", "Testeo.", "¿Y antibióticos de rutina?"),
    explanation: "Prevención combinada: barrera, vacunas y testeo.",
    difficulty: 1,
    citations: [ref("msal-its"), ref("msal-vacunas-its")],
  }),
];

export const M91_RONDA7: Item[] = [
  tf({
    id: "m91-r7-vph",
    speaker: "nico",
    prompt: "Verdadero o falso, y justificá.",
    statement: "Los tipos 16 y 18 del VPH causan la mayoría de los cánceres de cuello uterino.",
    answer: true,
    assesses: [{ concept: "its-vph", level: 2 }],
    model: "Verdadero. Son tipos de alto riesgo oncogenico; la vacuna los incluye y el tamizaje con PAP o test de VPH detecta las lesiones precursoras.",
    rubric: rubric([pt("alto", "Alto riesgo oncogénico.", "alto riesgo"), pt("vacuna", "La vacuna los incluye.", "vacuna")]),
    hints: hints("¿Qué tipos son de alto riesgo?", "El 16 y el 18.", "¿Cómo se previenen?", "Con la vacuna."),
    explanation: "El VPH une las ITS con la oncología ginecológica.",
    difficulty: 1,
    citations: [ref("msal-vacunas-its")],
  }),
  free({
    id: "m91-r7-notificacion",
    speaker: "nico",
    prompt: "¿Para qué se notifica la sífilis al sistema de vigilancia?",
    assesses: [{ concept: "its-sifilis", level: 3 }],
    model: "Para conocer cuantos casos hay y como evolucionan, detectar aumentos, orientar las campañas de prevencion y asegurar el tratamiento de las parejas, protegiendo siempre la confidencialidad de la persona.",
    rubric: rubric([pt("vigilancia", "Conocer casos y tendencias.", "casos"), pt("prevencion", "Orientar la prevención.", "prevencion")], [pt("confidencialidad", "Con confidencialidad.", "confidencialidad")]),
    hints: hints("¿Qué permite saber?", "Cuántos casos hay.", "¿Para qué sirve eso?", "Para prevenir."),
    explanation: "La sífilis aumentó en los últimos años: la vigilancia guía la respuesta.",
    difficulty: 2,
    citations: [ref("msal-sifilis")],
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

export const M91_MESA: Item[] = [
  mesa("m91-o-etapas", "Contame las etapas de la sífilis.", "its-etapas",
    "La primaria es el chancro, una ulcera unica e indolora en el sitio de entrada, que cura sola. La secundaria aparece semanas despues con exantema que toma palmas y plantas, condilomas planos, lesiones mucosas y adenopatias. La latente no tiene sintomas, solo serologia. La terciaria da gomas, aortitis y neurosifilis, que puede aparecer en cualquier etapa.",
    [pt("primaria", "Chancro.", "chancro"), pt("secundaria", "Exantema palmoplantar.", "palmas"), pt("latente", "Latente.", "latente"), pt("terciaria", "Gomas, aortitis, neurosífilis.", "neurosifilis")], "mandell-its"),
  mesa("m91-o-pruebas", "Explicame las pruebas para sífilis y para qué sirve cada una.", "its-pruebas",
    "Las no treponemicas, como la VDRL, detectan anticuerpos contra cardiolipina, se informan en diluciones y sirven para el tamizaje y para seguir el tratamiento, pero pueden dar falsos positivos. Las treponemicas confirman y quedan positivas de por vida.",
    [pt("vdrl", "VDRL cuantitativa.", "vdrl"), pt("seguimiento", "Seguimiento.", "seguir"), pt("treponemicas", "Treponémicas confirman.", "confirman"), pt("vida", "De por vida.", "de por vida")], "msal-sifilis"),
  mesa("m91-o-tto", "¿Cómo tratás la sífilis y cómo la seguís?", "its-tratamiento-sifilis",
    "Con penicilina G benzatinica intramuscular: una dosis en la sifilis temprana y tres semanales en la latente tardia o de duracion desconocida; la neurosifilis con penicilina intravenosa. Aviso de la reaccion de Jarisch-Herxheimer, trato a las parejas y sigo con VDRL a los 3, 6 y 12 meses, esperando un descenso de cuatro veces.",
    [pt("peni", "Penicilina benzatínica.", "benzatinica"), pt("esquemas", "Una o tres dosis.", "tres semanales"), pt("parejas", "Parejas.", "parejas"), pt("descenso", "Descenso de cuatro veces.", "cuatro veces")], "msal-sifilis"),
  mesa("m91-o-abordaje", "¿Cómo abordás a una persona que consulta por una ITS?", "its-consulta",
    "Con una consulta confidencial y sin juzgar, preguntando sobre parejas y practicas. Trato la ITS, ofrezco pruebas de VIH, sifilis y hepatitis B y C, testeo y trato a las parejas, vacuno contra VPH y hepatitis B, hablo de preservativo, anticoncepcion y PrEP si corresponde, y notifico.",
    [pt("confidencial", "Confidencial y sin juzgar.", "confidencial"), pt("testeo", "Testeo de otras ITS.", "vih"), pt("parejas", "Parejas.", "parejas"), pt("prevencion", "Vacunas y preservativo.", "preservativo")], "msal-its"),
  mesa("m91-o-congenita", "¿Por qué la sífilis congénita es un fracaso del sistema de salud?", "its-congenita",
    "Porque es prevenible: con tamizaje de sifilis en cada trimestre y en el parto, y tratamiento con penicilina de la gestante y su pareja, el recien nacido no se infecta. Cada caso indica una falla en el control prenatal, el diagnostico o el tratamiento.",
    [pt("prevenible", "Es prevenible.", "prevenible"), pt("tamizaje", "Tamizaje en el embarazo.", "tamizaje"), pt("penicilina", "Penicilina a la gestante y pareja.", "penicilina"), pt("falla", "Indica una falla.", "falla")], "msal-sifilis"),
  mesa("m91-o-integracion", "Integrá: ¿qué une a Agustina con Florencia?", "its-congenita",
    "A Florencia le pidieron VDRL en el control prenatal justamente para detectar una sifilis como la de Agustina antes de que llegue al feto. Si Agustina se embarazara, tendria que repetir la VDRL cada trimestre y su pareja tendria que estar tratada; la penicilina es el unico tratamiento que previene la sifilis congenita.",
    [pt("vdrl", "VDRL en el control prenatal.", "vdrl"), pt("trimestre", "Repetir cada trimestre.", "trimestre"), pt("pareja", "Pareja tratada.", "pareja"), pt("penicilina", "Solo la penicilina previene.", "penicilina")], "msal-sifilis"),
];
