import { pen, pt, ref, rubric, say } from "../../build";
import type { DebateNode, Fact, Mission, WhyLadder } from "../../types";

/* Misión 11.1: "Facundo, 28 años: la moto". Politraumatismo: neumotórax a tensión y shock hemorrágico por lesión de bazo. Completa: ocho actos. */

export const M111_DEBATES: DebateNode[] = [
  {
    id: "m111-d1-tac",
    speaker: "nico",
    claim: "Habla bien, así que está todo bien. Mandémoslo ya a la tomografía de cuerpo entero.",
    truth: "falsa",
    assesses: [{ concept: "trauma-abcde", level: 4 }],
    rubric: rubric(
      [
        pt("solo-a", "Que hable asegura solo la vía aérea en este momento.", "via aerea", "solo la a"),
        pt("primaria", "Primero la revisión primaria completa: B y C.", "revision primaria", "respiracion", "circulacion", "la b"),
      ],
      [pt("inestable", "El inestable no va al tomógrafo.", "inestable", "no va")],
      [pen("tac", "Acepta mandarlo a la tomografía.", { keywords: ["vamos a la tomografia"], misconception: "trauma-tac-primero" })],
    ),
    replies: {
      concede: [say("nico", "Tenés razón: habla, pero respira a 34 y satura 86. Sigo con la B."), say("vega", "La A se aprueba con la voz; la B y la C se aprueban con las manos y el estetoscopio.")],
      askWhy: [say("nico", "¿Por qué no? Si habla, respira.")],
      challenge: [say("sofia", "¿Le contaste la frecuencia respiratoria? ¿Auscultaste los dos lados? ¿Cómo está la presión?")],
      explain: [say("vega", "Que hable con voz clara asegura la vía aérea en ese momento, nada más. La revisión primaria sigue con la respiración y la circulación, y el paciente inestable no va al tomógrafo.")],
    },
    citations: [ref("atls")],
  },
  {
    id: "m111-d2-rx",
    speaker: "sofia",
    claim: "Antes de pinchar el tórax pidamos una radiografía para estar seguros.",
    truth: "falsa",
    assesses: [{ concept: "trauma-neumotorax-tension", level: 5 }],
    rubric: rubric(
      [
        pt("clinico", "El neumotórax a tensión es un diagnóstico clínico.", "clinico"),
        pt("inmediato", "Se descomprime de inmediato porque puede llevar al paro.", "inmediat", "paro", "ya"),
      ],
      [pt("signos", "Tiene los signos: tráquea, yugulares, timpanismo, hipotensión.", "traquea", "yugulares", "timpanismo")],
      [pen("rx", "Acepta esperar la radiografía.", { keywords: ["esperemos la radiografia"], misconception: "trauma-esperar-rx" })],
    ),
    replies: {
      concede: [say("sofia", "Ok: tráquea corrida, yugulares llenas, timpanismo e hipotensión. Descomprimo ya."), say("vega", "La radiografía de un neumotórax a tensión es la radiografía que no debió hacerse.")],
      askWhy: [say("sofia", "¿Y si no es un neumotórax?")],
      challenge: [say("nico", "¿Qué signos tiene ya? ¿Cuánto tarda la radiografía y cuánto aguanta con 86 de saturación y 86 de máxima?")],
      explain: [say("vega", "El neumotórax a tensión se diagnostica con la clínica y se trata en el momento con descompresión. Esperar la radiografía puede costar un paro cardíaco por shock obstructivo.")],
    },
    citations: [ref("atls")],
  },
  {
    id: "m111-d3-litros",
    speaker: "nico",
    claim: "Tiene 88 de máxima: pasemos cuatro litros de solución fisiológica hasta que tenga 120.",
    truth: "falsa",
    assesses: [{ concept: "trauma-reanimacion", level: 5 }],
    rubric: rubric(
      [
        pt("diluye", "El exceso de cristaloides diluye, enfría y empeora la coagulopatía.", "diluye", "dilucion", "coagulopatia", "enfria"),
        pt("sangre", "Necesita sangre temprano y control de la fuente.", "sangre", "fuente", "quirofano"),
      ],
      [pt("permisiva", "Hipotensión permisiva hasta controlar el sangrado.", "permisiva")],
      [pen("litros", "Acepta los cuatro litros.", { keywords: ["cuatro litros esta bien"], misconception: "trauma-litros-cristaloides" })],
    ),
    replies: {
      concede: [say("nico", "Ok: un litro tibio, sangre ya y que avisen al quirófano."), say("vega", "Al que sangra se le da sangre y se le cierra la canilla.")],
      askWhy: [say("nico", "¿No hay que subirle la presión?")],
      challenge: [say("sofia", "¿Qué le pasa a la coagulación con cuatro litros fríos? ¿La solución fisiológica transporta oxígeno?")],
      explain: [say("vega", "Grandes volúmenes de cristaloides diluyen los factores, enfrían y acidifican: alimentan la tríada letal y pueden aumentar el sangrado. Se usa un volumen limitado, sangre temprano, hipotensión permisiva y control de la fuente.")],
    },
    citations: [ref("atls")],
  },
  {
    id: "m111-d4-bazo",
    speaker: "sofia",
    claim: "Ya lo operaron y le sacaron el bazo. Problema resuelto, no hace falta nada más.",
    truth: "falsa",
    assesses: [{ concept: "trauma-asplenia", level: 5 }],
    rubric: rubric(
      [
        pt("encapsuladas", "Queda con riesgo de infecciones graves por encapsuladas.", "encapsulad", "neumococo", "meningococo"),
        pt("vacunas", "Hay que vacunarlo.", "vacun"),
      ],
      [pt("fiebre", "La fiebre es una urgencia.", "fiebre")],
      [pen("nada", "Acepta no hacer nada.", { keywords: ["no hace falta nada"], misconception: "trauma-sin-bazo-nada" })],
    ),
    replies: {
      concede: [say("sofia", "Tenés razón: neumococo, meningococo y Haemophilus. Lo vacunamos y le explicamos lo de la fiebre."), say("vega", "La cirugía terminó; el cuidado del paciente sin bazo recién empieza.")],
      askWhy: [say("sofia", "¿Para qué, si ya está bien?")],
      challenge: [say("nico", "¿Qué bacterias filtra el bazo? ¿Qué pasa si tiene fiebre dentro de un año?")],
      explain: [say("vega", "La asplenia deja un riesgo de por vida de infecciones fulminantes por bacterias encapsuladas. Se vacuna contra neumococo, meningococo y Haemophilus influenzae b y se enseña que la fiebre es una urgencia.")],
    },
    citations: [ref("msal-vacunas-asplenia")],
  },
];

export const M111_LADDERS: WhyLadder[] = [
  { id: "m111-p1-yugulares", fact: "f-torax", question: "¿Por qué tiene las yugulares hinchadas y la presión baja?", rungs: [{ item: "m111-cadena-tension", mandatory: true }] },
  { id: "m111-p2-frio", fact: "f-circ", question: "¿Por qué está frío y taquicárdico?", rungs: [{ item: "m111-cadena-compensa", mandatory: true }] },
];

const FACTS: Fact[] = [
  { id: "f-motivo", section: "motivo", label: "Motivo de ingreso", text: "Motociclista de 28 años que chocó contra un auto. Lo trae la ambulancia con collar cervical y tabla." },
  { id: "f-escena", section: "enfermedad-actual", label: "La escena", text: "Iba a unos 60 km/h con casco y fue despedido varios metros. En la escena estaba despierto, con dolor en el costado izquierdo y falta de aire." },
  { id: "f-via", section: "examen", label: "Vía aérea", text: "Habla con frases cortas y voz clara. Sin sangre ni cuerpos extraños en la boca." },
  { id: "f-torax", section: "examen", label: "Respiración", text: "Frecuencia respiratoria 34, saturación 86 %. Tráquea desviada a la derecha, yugulares ingurgitadas, hemitórax izquierdo sin murmullo y timpánico. Presión 86/58.", ladder: "m111-p1-yugulares" },
  { id: "f-post-tubo", section: "estudios", label: "Tras la descompresión", text: "Salió aire a presión. Tubo de tórax izquierdo: drenó 400 ml de sangre. Saturación 95 %, frecuencia respiratoria 24." },
  { id: "f-circ", section: "examen", label: "Circulación", text: "Frecuencia cardíaca 128, presión 88/60, piel fría y pálida, relleno capilar de 4 segundos, ansioso.", ladder: "m111-p2-frio" },
  { id: "f-fast", section: "estudios", label: "FAST y radiografía", text: "FAST: líquido libre en el espacio esplenorrenal y en la pelvis; pericardio sin líquido. Radiografía: fracturas de las costillas 9 y 10 izquierdas." },
  { id: "f-respuesta", section: "enfermedad-actual", label: "Respuesta a la reanimación", text: "Con 1 litro de cristaloide tibio y 2 unidades de glóbulos rojos: frecuencia 110 y presión 100/65 durante 15 minutos; después vuelve a 90/60." },
  { id: "f-neuro", section: "examen", label: "Neurológico", text: "Abre los ojos cuando lo llaman, está confuso y obedece órdenes. Pupilas iguales y reactivas." },
  { id: "f-exposicion", section: "examen", label: "Exposición", text: "Escoriaciones en el flanco izquierdo y deformidad en el antebrazo derecho con pulso radial presente. Pelvis estable a la palpación suave. Temperatura 35,6 °C." },
  { id: "f-ample", section: "antecedentes", label: "Historia breve", text: "Sin alergias ni medicación. Comió hace tres horas. Repartidor; tomó una cerveza en la cena." },
  { id: "f-cirugia", section: "estudios", label: "La cirugía", text: "Laparotomía: bazo estallado con sangrado activo. Esplenectomía. Pasa estable a terapia intensiva." },
  { id: "f-alta", section: "enfermedad-actual", label: "Antes del alta", text: "Evolución favorable. La madre pregunta si Facundo tiene que cuidarse de algo por no tener bazo." },
];

export const M111: Mission = {
  id: "m111-facundo",
  campaign: "trauma",
  code: "11.1",
  dx: { pattern: "politrauma|neumotorax|hemotorax|shock|bazo|esplen|hemorragi|trauma", name: "El politraumatismo con neumotórax a tensión y shock hemorrágico", miss: "Volvé al mecanismo: un motociclista despedido, con dificultad respiratoria y dolor en el costado, es un politraumatizado; la revisión primaria encuentra el neumotórax a tensión y el shock hemorrágico." },
  title: "Facundo, 28 años: la moto",
  status: "completa",
  patient: { name: "Facundo", age: 28, sex: "M", context: "Repartidor en moto.", complaint: "Chocó con la moto contra un auto: dolor en el costado izquierdo y falta de aire.", look: "hombre", avatar: "facundo-28" },
  prereqs: [],
  facts: FACTS,
  acts: [
    {
      id: "acto-1",
      n: 1,
      title: "La llegada",
      scenes: [
        {
          id: "e1-llegada",
          kind: "relato",
          title: "El shock room",
          lines: [
            say("enfermeria", "Ingresa politraumatizado: motociclista, 28 años, con collar y tabla."),
            say("paciente", "Me falta el aire… me duele acá, al costado."),
            say("nico", "Habla bien. Vamos directo a la tomografía."),
          ],
        },
        { id: "e1-hipotesis", kind: "hipotesis", title: "Hipótesis iniciales", prompt: "¿Qué puede tener Facundo? Escribí hasta tres hipótesis.", max: 3 },
        { id: "e1-palabras", kind: "desafio", title: "Las palabras y el orden", items: ["m111-def", "m111-orden"], mandatory: ["m111-def", "m111-orden"] },
        {
          id: "e2-primaria",
          kind: "historia",
          title: "A y B",
          prompt: "Empezá la revisión primaria. Cada hallazgo se suma a la historia clínica.",
          actions: [
            { id: "escena", label: "Preguntar a la ambulancia el mecanismo", relevance: "clave", result: "“Iba a 60, con casco, salió despedido varios metros.”", reveals: "f-escena" },
            { id: "via", label: "A: hablarle y mirar la boca, sin mover el cuello", relevance: "clave", result: "Habla con frases cortas y voz clara. Boca limpia.", reveals: "f-via" },
            { id: "torax", label: "B: frecuencia respiratoria, saturación, tráquea, yugulares, auscultación y percusión", relevance: "clave", result: "34 por minuto, 86 %. Tráquea a la derecha, yugulares llenas, izquierda sin murmullo y timpánica.", reveals: "f-torax" },
            { id: "pie", label: "Revisar los reflejos del pie", relevance: "neutro", result: "No es el momento: la revisión primaria sigue un orden." },
          ],
          nudges: [{ after: 2, ifMissing: "torax", line: say("sofia", "Que hable no alcanza: ¿cómo respira? Contá la frecuencia y auscultá.") }],
        },
        { id: "e2-debate", kind: "debate", title: "Debate con Nico: ¿directo a la tomografía?", debate: "m111-d1-tac" },
        { id: "e3-ronda", kind: "ronda", title: "Nico y la A", speaker: "nico", intro: "Vía aérea y columna.", items: ["m111-r1-habla", "m111-r1-cervical"] },
        { id: "a1-cierre", kind: "cierre", title: "Cierre del acto I" },
      ],
    },
    {
      id: "acto-2",
      n: 2,
      title: "La B",
      scenes: [
        { id: "e4-desafio", kind: "desafio", title: "¿Qué tiene?", items: ["m111-neumotorax"], mandatory: ["m111-neumotorax"] },
        { id: "e4-porques", kind: "porque", title: "Escalera del porqué de las yugulares", ladders: ["m111-p1-yugulares"] },
        { id: "e4-debate", kind: "debate", title: "Debate con Sofía: ¿esperar la radiografía?", debate: "m111-d2-rx" },
        { id: "e5-desafio", kind: "desafio", title: "Resolver la B", items: ["m111-descompresion"], mandatory: ["m111-descompresion"] },
        {
          id: "e5-giro",
          kind: "giro",
          title: "Sale el aire",
          lines: [say("enfermeria", "¡Salió aire a presión! Ahora el tubo drenó 400 ml de sangre."), say("vega", "Satura 95. La B está resuelta por ahora. Seguimos.")],
          reveals: ["f-post-tubo"],
        },
        { id: "e6-ronda", kind: "ronda", title: "Sofía y el tórax", speaker: "sofia", intro: "Anatomía del drenaje y hemotórax.", items: ["m111-r2-borde", "m111-r2-hemotorax"] },
        { id: "a2-cierre", kind: "cierre", title: "Cierre del acto II" },
      ],
    },
    {
      id: "acto-3",
      n: 3,
      title: "La C",
      scenes: [
        {
          id: "e7-circ",
          kind: "historia",
          title: "Circulación",
          prompt: "Evaluá la circulación.",
          actions: [
            { id: "circ", label: "Pulso, presión, piel, relleno capilar y estado mental", relevance: "clave", result: "128 por minuto, 88/60, piel fría y pálida, relleno de 4 segundos, ansioso.", reveals: "f-circ" },
            { id: "externa", label: "Buscar sangrados externos", relevance: "util", result: "Sin hemorragias externas activas." },
            { id: "temperatura-oido", label: "Medir la temperatura en el oído antes de seguir", relevance: "neutro", result: "Se hará en la E. Ahora importa cuánto sangra." },
          ],
        },
        { id: "e7-desafio", kind: "desafio", title: "El shock", items: ["m111-shock"], mandatory: ["m111-shock"] },
        { id: "e7-porques", kind: "porque", title: "Escalera del porqué del frío", ladders: ["m111-p2-frio"] },
        { id: "e8-desafio", kind: "desafio", title: "Reanimar", items: ["m111-reanimacion"], mandatory: ["m111-reanimacion"] },
        { id: "e8-debate", kind: "debate", title: "Debate con Nico: ¿cuatro litros?", debate: "m111-d3-litros" },
        { id: "e9-ronda", kind: "ronda", title: "Nico y las clases", speaker: "nico", intro: "Clases de shock y respuesta.", items: ["m111-r3-clases", "m111-r3-respuesta"] },
        { id: "a3-cierre", kind: "cierre", title: "Cierre del acto III" },
      ],
    },
    {
      id: "acto-4",
      n: 4,
      title: "El FAST",
      scenes: [
        {
          id: "e10-giro",
          kind: "giro",
          title: "La ecografía y la respuesta",
          lines: [say("enfermeria", "Mejoró un rato con la sangre y volvió a caer."), say("vega", "FAST: líquido en el espacio esplenorrenal y en la pelvis. Y miren las costillas en la placa.")],
          reveals: ["f-respuesta", "f-fast"],
        },
        { id: "e10-desafio", kind: "desafio", title: "¿Adónde va?", items: ["m111-fast"], mandatory: ["m111-fast"] },
        { id: "e11-ronda", kind: "ronda", title: "Sofía y la ecografía", speaker: "sofia", intro: "Ventanas y el paciente estable.", items: ["m111-r4-ventanas", "m111-r4-estable"] },
        { id: "a4-cierre", kind: "cierre", title: "Cierre del acto IV" },
      ],
    },
    {
      id: "acto-5",
      n: 5,
      title: "Qué pasa adentro",
      scenes: [
        {
          id: "e12-relato",
          kind: "relato",
          title: "Mientras preparan el quirófano",
          lines: [say("vega", "Tiene 35,6 °C. ¿Por qué un traumatizado frío sangra más?"), say("nico", "Fisiología de segundo: enzimas, temperatura y pH.")],
        },
        { id: "e12-desafio", kind: "desafio", title: "La tríada letal", items: ["m111-cadena-triada"], mandatory: ["m111-cadena-triada"] },
        { id: "e13-ronda", kind: "ronda", title: "Nico y la temperatura", speaker: "nico", intro: "Presión y calor.", items: ["m111-r5-permisiva", "m111-r5-calor"] },
        { id: "a5-cierre", kind: "cierre", title: "Cierre del acto V" },
      ],
    },
    {
      id: "acto-6",
      n: 6,
      title: "La D, la E y la revisión secundaria",
      scenes: [
        {
          id: "e14-de",
          kind: "historia",
          title: "D y E",
          prompt: "Terminá la revisión primaria y empezá la secundaria.",
          actions: [
            { id: "neuro", label: "D: Glasgow y pupilas", relevance: "clave", result: "Abre los ojos al llamado, confuso, obedece. Pupilas iguales y reactivas.", reveals: "f-neuro" },
            { id: "exposicion", label: "E: desvestir, examinar de frente y de espalda, y cubrir", relevance: "clave", result: "Escoriaciones en el flanco izquierdo, antebrazo derecho deformado con pulso, pelvis estable. 35,6 °C.", reveals: "f-exposicion" },
            { id: "ample", label: "Historia breve: alergias, medicación, antecedentes, última comida, qué pasó", relevance: "util", result: "Sin alergias ni medicación. Comió hace tres horas. Una cerveza en la cena.", reveals: "f-ample" },
            { id: "tatuajes", label: "Preguntar por sus tatuajes", relevance: "neutro", result: "Le gusta contarlos, pero no cambia nada ahora." },
          ],
        },
        { id: "e14-desafio", kind: "desafio", title: "Glasgow y revisión secundaria", items: ["m111-glasgow", "m111-secundaria"], mandatory: ["m111-glasgow", "m111-secundaria"] },
        { id: "e15-ronda", kind: "ronda", title: "Sofía y lo que no hay que perder", speaker: "sofia", intro: "Pelvis y tórax inestable.", items: ["m111-r6-pelvis", "m111-r6-volet"] },
        { id: "a6-cierre", kind: "cierre", title: "Cierre del acto VI" },
      ],
    },
    {
      id: "acto-7",
      n: 7,
      title: "Después",
      scenes: [
        {
          id: "e16-giro",
          kind: "giro",
          title: "El quirófano y la sala",
          lines: [say("vega", "Bazo estallado, esplenectomía. Pasó estable a terapia."), say("familiar", "Soy la mamá de Facundo. ¿Tiene que cuidarse de algo ahora?")],
          reveals: ["f-cirugia", "f-alta"],
        },
        { id: "e16-desafio", kind: "desafio", title: "Vivir sin bazo y prevenir", items: ["m111-asplenia", "m111-prevencion"], mandatory: ["m111-asplenia", "m111-prevencion"] },
        { id: "e16-debate", kind: "debate", title: "Debate con Sofía: ¿problema resuelto?", debate: "m111-d4-bazo" },
        { id: "e17-ronda", kind: "ronda", title: "Nico y el bazo", speaker: "nico", intro: "Inmunología y el tomógrafo.", items: ["m111-r7-encapsulados", "m111-r7-tac"] },
        { id: "a7-cierre", kind: "cierre", title: "Cierre del acto VII" },
      ],
    },
    {
      id: "acto-8",
      n: 8,
      title: "La mesa",
      scenes: [
        {
          id: "e18-relato",
          kind: "relato",
          title: "La mesa",
          lines: [say("vega", "Último acto: soy la mesa. Sin pistas."), say("sofia", "La última cruza con Elsa y con Tomás.")],
        },
        {
          id: "e18-oral",
          kind: "ronda",
          title: "Oral con el Dr. Vega",
          speaker: "vega",
          intro: "Seis temas. Te escucho.",
          exam: true,
          items: ["m111-o-abcde", "m111-o-tension", "m111-o-shock", "m111-o-reanimacion", "m111-o-abdomen", "m111-o-integracion"],
        },
        { id: "e19-cierre", kind: "cierre", title: "Cierre de la misión" },
      ],
    },
  ],
  pendingActs: [],
};
