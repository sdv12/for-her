import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de artritis y dolor articular: artritis reumatoidea, artrosis, gota y artritis séptica. Dosis en "verificar".
 */

export const FARMACOS_ARTRITIS: Record<string, Farmaco> = {
  metotrexato: {
    id: "metotrexato",
    nombre: "Metotrexato",
    grupo: "Fármacos antirreumáticos modificadores de la enfermedad; antimetabolitos",
    diana: "Dihidrofolato reductasa y vías de la adenosina en las células inmunes.",
    mecanismo: "En dosis bajas semanales aumenta la adenosina extracelular, que tiene efecto antiinflamatorio, e inhibe la proliferación de linfocitos al interferir con el metabolismo del ácido fólico. En dosis altas, usadas en oncología, inhibe la síntesis de ADN de forma más marcada.",
    efectos: "Reduce la inflamación articular, frena la erosión del hueso y mejora la función en la artritis reumatoidea; su efecto aparece en semanas.",
    indicaciones: "Primera línea en la artritis reumatoidea y en la artritis psoriásica; también en otras enfermedades inflamatorias según la guía.",
    contraindicaciones: "Embarazo y lactancia (es teratogénico), enfermedad hepática, consumo de alcohol importante, insuficiencia renal grave, citopenias, infecciones activas graves.",
    adversos: "Náuseas, úlceras orales, aumento de transaminasas y fibrosis hepática, citopenias, neumonitis, infecciones; se reducen con ácido fólico.",
    interacciones: "La trimetoprima-sulfametoxazol aumenta mucho su toxicidad sobre la médula; los antiinflamatorios y los inhibidores de la bomba de protones pueden aumentar su nivel.",
    eleccion: "Se elige porque es eficaz, barato, con larga experiencia, y sirve de base para combinar con otros tratamientos.",
    fuentes: ["goodman-art", "acr-art"],
    verificar: ["Dosis semanal, ácido fólico y controles de laboratorio según la guía vigente."],
  },
  aines: {
    id: "aines",
    nombre: "Antiinflamatorios no esteroides (ibuprofeno, naproxeno, diclofenac)",
    grupo: "Antiinflamatorios no esteroides; inhibidores de la ciclooxigenasa",
    diana: "Ciclooxigenasas 1 y 2, enzimas que forman prostaglandinas.",
    mecanismo: "Inhiben la ciclooxigenasa y reducen la síntesis de prostaglandinas que median el dolor, la fiebre y la inflamación. Al bloquear la ciclooxigenasa 1 también reducen las prostaglandinas que protegen la mucosa gástrica y mantienen el flujo renal.",
    efectos: "Alivian el dolor y la inflamación articular y bajan la fiebre; no modifican el curso de la artritis reumatoidea.",
    indicaciones: "Dolor e inflamación en la artrosis, la artritis reumatoidea mientras actúan los modificadores, la crisis de gota y otros dolores musculoesqueléticos, en la menor dosis y el menor tiempo posibles.",
    contraindicaciones: "Úlcera péptica activa o sangrado digestivo, insuficiencia renal, insuficiencia cardíaca, último trimestre del embarazo, alergia o asma por aspirina.",
    adversos: "Úlcera y sangrado digestivo, lesión renal aguda, hiperpotasemia, retención de sodio, aumento de la presión y eventos cardiovasculares.",
    interacciones: "Con anticoagulantes y corticoides aumenta el sangrado digestivo; con IECA, ARA2 y diuréticos aumenta la lesión renal; reducen el efecto de los antihipertensivos.",
    eleccion: "Se eligen por su eficacia rápida sobre el dolor inflamatorio, con protección gástrica en personas de riesgo y evitándolos en enfermedad renal o cardíaca.",
    fuentes: ["goodman-art", "harrison-art"],
    verificar: ["Dosis y gastroprotección según la guía vigente."],
  },
  colchicina: {
    id: "colchicina",
    nombre: "Colchicina",
    grupo: "Antiinflamatorios para la gota; alcaloides",
    diana: "Tubulina de los neutrófilos.",
    mecanismo: "Se une a la tubulina e impide la formación de microtúbulos en los neutrófilos, lo que reduce su migración, la fagocitosis de cristales y la activación del inflamasoma que produce la inflamación de la gota.",
    efectos: "Alivia la crisis de gota si se da temprano y previene nuevas crisis al iniciar el tratamiento que baja el ácido úrico.",
    indicaciones: "Crisis aguda de gota en las primeras horas, profilaxis de crisis al iniciar el alopurinol, pericarditis según la guía.",
    contraindicaciones: "Insuficiencia renal o hepática grave combinada con inhibidores fuertes del citocromo P450 3A4 o de la glicoproteína P.",
    adversos: "Diarrea, náuseas y dolor abdominal; en sobredosis, toxicidad grave con falla de varios órganos; miopatía con uso prolongado y estatinas.",
    interacciones: "Claritromicina, ketoconazol, ciclosporina y verapamilo aumentan mucho su nivel y su toxicidad.",
    eleccion: "Se elige porque en dosis bajas es eficaz en la crisis y en la prevención, y sirve cuando los antiinflamatorios están contraindicados.",
    fuentes: ["goodman-art", "acr-art"],
    verificar: ["Dosis en la crisis y en la profilaxis, y ajuste renal según la guía vigente."],
  },
};

export const ARTRITIS_ORAL: PreguntaOral[] = [
  oral("rart-or-enfoque", 1, "diferenciales", "¿Cómo encara un paciente con dolor articular?",
    "Primero distingo si el dolor es articular o de partes blandas. Después si es inflamatorio, con rigidez matinal prolongada, hinchazón y mejoría con el movimiento, o mecánico, que empeora con el uso y mejora con el reposo. Cuento cuántas articulaciones están afectadas: una, pocas o muchas, y si es agudo o crónico. Una sola articulación caliente y aguda obliga a descartar la artritis séptica con una punción.",
    "rart-or-septica",
    "Articular o de partes blandas|partes blandas|¿Qué distinguís primero?|Si el dolor es articular o de partes blandas.",
    "Inflamatorio o mecánico|inflamatorio;mecanico|¿Qué tipo de dolor buscás?|Si es inflamatorio o mecánico según la rigidez y el reposo.",
    "Cuántas articulaciones|cuantas articulaciones|¿Qué contás?|Cuántas articulaciones están afectadas y desde cuándo.",
    "Monoartritis aguda: punción|artritis septica;puncion|¿Qué hacés ante una monoartritis aguda?|La punciono para descartar una artritis séptica."),
  oral("rart-or-septica", 2, "comp-agudas", "¿Cómo maneja una sospecha de artritis séptica?",
    "Es una urgencia porque destruye el cartílago en pocos días. Hago una punción articular antes del antibiótico y envío el líquido para recuento de células, Gram, cultivo y cristales. Tomo hemocultivos. Inicio antibióticos endovenosos empíricos según la edad y el riesgo, cubriendo el estafilococo y el gonococo en jóvenes con vida sexual activa. Pido drenaje articular, por punciones repetidas o por cirugía.",
    null,
    "Urgencia que destruye el cartílago|destruye el cartilago|¿Por qué es urgente?|Porque destruye el cartílago en pocos días.",
    "Punción antes del antibiótico|puncion articular|¿Qué hacés primero?|Una punción articular antes de dar el antibiótico.",
    "Cubrir estafilococo y gonococo|estafilococo;gonococo|¿Qué gérmenes cubrís?|El estafilococo y, en jóvenes, el gonococo.",
    "Drenaje articular|drenaje articular|¿Qué hacés además del antibiótico?|Indico drenaje articular por punción o cirugía."),
  oral("rart-or-ar", 2, "criterios", "¿Cómo diagnostica la artritis reumatoidea?",
    "Sospecho ante una poliartritis simétrica de pequeñas articulaciones de manos y pies, con rigidez matinal de más de una hora, de más de seis semanas de evolución. Pido factor reumatoideo, anticuerpos anti péptido citrulinado, eritrosedimentación y proteína C reactiva, y radiografías de manos y pies. Uso los criterios de clasificación del Colegio Americano de Reumatología con la Liga Europea, que suman puntos por articulaciones, serología, reactantes y duración.",
    null,
    "Poliartritis simétrica de manos|poliartritis simetrica|¿Cómo se presenta?|Como una poliartritis simétrica de manos y pies.",
    "Rigidez matinal de más de una hora|rigidez matinal|¿Qué síntoma la orienta?|La rigidez matinal de más de una hora.",
    "Anti péptido citrulinado|anti peptido citrulinado|¿Qué anticuerpo es el más específico?|El anticuerpo anti péptido citrulinado.",
    "Criterios que suman puntos|suman puntos|¿Cómo funcionan los criterios?|Suman puntos por articulaciones, serología, reactantes y duración."),
  oral("rart-or-gota", 2, "diagnostico", "¿Cómo diagnostica y trata una crisis de gota?",
    "La sospecho ante una monoartritis aguda muy dolorosa, típicamente en la primera articulación del dedo gordo del pie, que empieza de noche. El diagnóstico se confirma con cristales de urato con forma de aguja y birrefringencia negativa en el líquido articular. Trato la crisis con colchicina en dosis bajas, antiinflamatorios o corticoides. No inicio ni suspendo el alopurinol en plena crisis si ya lo tomaba, y lo indico después si las crisis se repiten.",
    null,
    "Dedo gordo del pie|dedo gordo|¿Dónde es típica?|En la primera articulación del dedo gordo del pie.",
    "Cristales en aguja con birrefringencia negativa|birrefringencia negativa|¿Cómo se confirma?|Con cristales de urato en aguja con birrefringencia negativa.",
    "Colchicina, antiinflamatorios o corticoides|colchicina|¿Cómo tratás la crisis?|Con colchicina en dosis bajas, antiinflamatorios o corticoides.",
    "No suspender el alopurinol|alopurinol|¿Qué hacés con el alopurinol?|No lo suspendo si ya lo tomaba y lo indico si se repiten."),
  oral("rart-or-artrosis", 1, "tto-no-farmacologico", "¿Cómo trata la artrosis de rodilla?",
    "El tratamiento central no es farmacológico: ejercicio de fortalecimiento muscular, bajar de peso si hay sobrepeso, educación y ayudas como el bastón. Para el dolor uso paracetamol o antiinflamatorios tópicos, y antiinflamatorios orales por tiempos cortos si no hay contraindicaciones. Las infiltraciones con corticoides sirven en brotes. Si el dolor y la limitación son graves a pesar del tratamiento, se evalúa el reemplazo articular.",
    null,
    "Ejercicio de fortalecimiento|ejercicio de fortalecimiento|¿Qué es lo central?|El ejercicio de fortalecimiento muscular.",
    "Bajar de peso|bajar de peso|¿Qué más indicás?|Bajar de peso si hay sobrepeso.",
    "Antiinflamatorios tópicos|antiinflamatorios topicos|¿Qué das para el dolor?|Paracetamol o antiinflamatorios tópicos.",
    "Reemplazo articular si es grave|reemplazo articular|¿Qué hacés si no responde?|Evalúo el reemplazo articular con traumatología."),
  oral("rart-or-mtx", 3, "adversos", "¿Qué controles necesita un paciente que toma metotrexato?",
    "Antes de empezar pido hemograma, función hepática y renal, serologías de hepatitis B y C, radiografía de tórax y prueba de embarazo si corresponde. Indico ácido fólico para reducir los efectos adversos. Controlo hemograma y transaminasas periódicamente. Le explico que es una vez por semana, que evite el alcohol y que no use trimetoprima-sulfametoxazol, y que necesita anticoncepción eficaz porque es teratogénico.",
    null,
    "Hemograma y función hepática|hemograma;funcion hepatica|¿Qué pedís antes de empezar?|Hemograma, función hepática y renal y serologías.",
    "Ácido fólico|acido folico|¿Qué agregás?|Ácido fólico para reducir los efectos adversos.",
    "Una vez por semana|una vez por semana|¿Cómo se toma?|Una vez por semana, nunca a diario.",
    "Anticoncepción por teratogenia|teratogenico|¿Qué explicás a una mujer en edad fértil?|Que necesita anticoncepción porque es teratogénico."),
];

export const ARTRITIS_EXPEDIENTE: ExpedienteManual = {
  id: "artritis",
  campaign: "artritis",
  resumen:
    "El dolor articular se ordena en inflamatorio o mecánico, por el número de articulaciones y por la evolución. La artritis séptica es una urgencia que se descarta con punción ante una monoartritis aguda. La artritis reumatoidea es una poliartritis simétrica autoinmune que se trata temprano con metotrexato. La gota se debe a cristales de urato y se trata con colchicina o antiinflamatorios en la crisis y alopurinol para bajar el ácido úrico. La artrosis es degenerativa y se trata sobre todo con ejercicio y control del peso.",
  relacionados: ["ulcera", "its", "erc", "anemia", "fracturas"],
  oral: ARTRITIS_ORAL,
  secciones: {
    definicion: s("harrison-art argente-art", [
      t("A", "La artritis es la inflamación de una articulación, con dolor, hinchazón, calor y limitación del movimiento. La artralgia es el dolor sin signos inflamatorios. La artrosis es una enfermedad degenerativa del cartílago con dolor mecánico. Las enfermedades articulares se clasifican por el número de articulaciones (mono, oligo o poliartritis), el tiempo de evolución y el mecanismo."),
      q("A", "rart-def-1", "conocimiento", 1, "¿Qué diferencia una artritis de una artralgia?", "La artritis tiene signos inflamatorios como hinchazón y calor; la artralgia es solo dolor.",
        "+La artritis tiene hinchazón y calor|La artralgia es solo dolor.",
        "-Son exactamente lo mismo|Tienen diferencias importantes.",
        "-La artralgia siempre es infecciosa|No es así en absoluto.",
        "-La artritis nunca duele|Suele doler mucho."),
    ]),

    clasificacion: s("harrison-art", [
      tab("A", "Clasificación práctica", "Patrón|Ejemplos", [
        "Monoartritis aguda|Artritis séptica, gota, seudogota, trauma",
        "Oligoartritis|Espondiloartritis, artritis reactiva",
        "Poliartritis simétrica crónica|Artritis reumatoidea, lupus",
        "Dolor mecánico|Artrosis",
        "Poliartritis aguda|Virales, fiebre reumática, gonococo diseminado",
      ]),
      q("B", "rart-cla-1", "diferencial", 2, "¿Qué patrón es típico de la artritis reumatoidea?", "Una poliartritis simétrica crónica de pequeñas articulaciones.",
        "+Poliartritis simétrica crónica de pequeñas articulaciones|Es el patrón típico.",
        "-Monoartritis aguda del dedo gordo|Es típica de la gota.",
        "-Dolor mecánico de rodilla|Es típico de la artrosis.",
        "-Dolor lumbar al levantar peso|Es mecánico, no reumatoideo."),
    ]),

    epidemiologia: s("harrison-art", [
      t("A", "La artrosis es la enfermedad articular más frecuente y aumenta con la edad y la obesidad. La artritis reumatoidea afecta a cerca del uno por ciento de la población, más a mujeres entre los 30 y 50 años. La gota es más frecuente en varones adultos y en mujeres después de la menopausia. La artritis séptica es más frecuente en niños, adultos mayores, inmunosuprimidos y personas con prótesis."),
      q("A", "rart-epi-1", "integracion", 1, "¿Cuál es la enfermedad articular más frecuente?", "La artrosis, que aumenta con la edad y la obesidad.",
        "+La artrosis|Aumenta con la edad y la obesidad.",
        "-La artritis séptica|Es menos frecuente.",
        "-El lupus|Es mucho menos frecuente.",
        "-La gota en niños|Es muy rara en niños."),
    ]),

    etiologia: s("harrison-art mandell-art", [
      t("A", "Infecciosas: estafilococo dorado (la más frecuente), estreptococos, gonococo en jóvenes, gramnegativos en adultos mayores, tuberculosis. Por cristales: urato en la gota, pirofosfato de calcio en la seudogota. Autoinmunes: artritis reumatoidea, lupus, espondiloartritis, artritis psoriásica. Reactivas: tras infecciones intestinales o genitales. Degenerativas: artrosis. Traumáticas."),
      q("B", "rart-eti-1", "diferencial", 2, "Un joven con vida sexual activa tiene poliartralgias, tenosinovitis y lesiones pustulosas en la piel. ¿Qué pensás?", "Una infección gonocócica diseminada.",
        "+Una infección gonocócica diseminada|Con tenosinovitis y pústulas.",
        "-Una artrosis precoz|No explica el cuadro.",
        "-Una gota|No explica las pústulas.",
        "-Un esguince|No explica el cuadro."),
    ]),

    factores: s("harrison-art", [
      t("A", "Artrosis: edad, obesidad, trauma previo, sobrecarga, genética. Artritis reumatoidea: sexo femenino, tabaco, genética (HLA-DR4), enfermedad periodontal. Gota: hiperuricemia, alcohol, bebidas azucaradas, carnes y mariscos, diuréticos, obesidad, enfermedad renal. Artritis séptica: prótesis, inmunosupresión, diabetes, inyecciones, artritis previa."),
      perla("B", "Los diuréticos tiazídicos y de asa suben el ácido úrico: pensá en ellos ante una crisis de gota nueva en un hipertenso."),
      q("B", "rart-fac-1", "terapeutica", 2, "¿Qué fármaco antihipertensivo puede precipitar una crisis de gota?", "Los diuréticos tiazídicos, porque aumentan el ácido úrico.",
        "+Los diuréticos tiazídicos|Aumentan el ácido úrico.",
        "-El losartán|Tiene un leve efecto que baja el ácido úrico.",
        "-La amlodipina|No la precipita de forma típica.",
        "-Ninguno|Los diuréticos pueden precipitarla."),
    ]),

    anatomia: s("robbins-art", [
      t("A", "La articulación sinovial tiene cartílago hialino que cubre los extremos óseos, una membrana sinovial que produce líquido lubricante y una cápsula con ligamentos. El cartílago no tiene vasos y se nutre del líquido sinovial. La membrana sinovial es el blanco de la artritis reumatoidea; el cartílago es el que se desgasta en la artrosis."),
      corr("B", "Membrana sinovial", "Capa fina que produce líquido", "Engrosada e inflamada (pannus) en la artritis reumatoidea", "Hinchazón, dolor y erosión del hueso"),
      q("B", "rart-ana-1", "fisiopatologia", 2, "¿Por qué el cartílago se repara poco?", "Porque no tiene vasos y sus células se dividen poco.",
        "+Porque no tiene vasos y se divide poco|Se nutre del líquido sinovial.",
        "-Porque tiene muchos vasos|No tiene vasos.",
        "-Porque es un hueso|Es cartílago, no hueso.",
        "-Se repara muy rápido|Se repara poco."),
    ]),

    histologia: s("robbins-art", [
      t("A", "Artritis reumatoidea: sinovial hiperplásica con linfocitos, células plasmáticas y nuevos vasos que forman el pannus y erosionan el cartílago y el hueso. Artrosis: fisuras del cartílago, pérdida de condrocitos, esclerosis del hueso subcondral y osteofitos. Gota: tofos con cristales de urato rodeados de granulomas. Séptica: infiltrado de neutrófilos."),
      q("B", "rart-his-1", "integracion", 2, "¿Qué es un tofo?", "Un depósito de cristales de urato rodeado de una reacción granulomatosa, típico de la gota crónica.",
        "+Un depósito de urato con granulomas|Típico de la gota crónica.",
        "-Un quiste lleno de pus|Eso describe un absceso.",
        "-Un osteofito|Es típico de la artrosis.",
        "-Un tumor maligno del hueso|Es un depósito benigno de urato."),
    ]),

    fisiologia: s("harrison-art robbins-art", [
      t("A", "El líquido sinovial normal es claro y viscoso, con pocas células. En la inflamación aumenta la cantidad, se vuelve turbio y menos viscoso y aumentan los leucocitos. El ácido úrico es el producto final del metabolismo de las purinas y se elimina sobre todo por el riñón; cuando su concentración supera la solubilidad, precipita como cristales."),
      q("B", "rart-fis-1", "diagnostico", 2, "¿Qué recuento de leucocitos en el líquido sinovial sugiere una artritis séptica?", "Un recuento muy alto, con predominio de neutrófilos.",
        "+Un recuento muy alto con neutrófilos|Sugiere infección.",
        "-Un recuento normal|No sugiere infección.",
        "-Solo linfocitos escasos|No sugiere infección.",
        "-Ausencia de células|No sugiere infección."),
    ], ["Valores de corte del recuento según la guía vigente."]),

    bioquimica: s("harrison-art goodman-art", [
      t("A", "Las purinas se degradan a hipoxantina y xantina, que la xantina oxidasa transforma en ácido úrico. El alopurinol y el febuxostat inhiben esta enzima. Los humanos no tienen uricasa, que en otros animales degrada el ácido úrico. La fructosa y el alcohol aumentan la producción de ácido úrico; la insuficiencia renal y los diuréticos reducen su eliminación."),
      q("B", "rart-bio-1", "terapeutica", 2, "¿Cómo baja el ácido úrico el alopurinol?", "Inhibe la xantina oxidasa, la enzima que produce el ácido úrico.",
        "+Inhibe la xantina oxidasa|Reduce la producción de ácido úrico.",
        "-Aumenta la eliminación por la orina|Ese es el efecto de los uricosúricos.",
        "-Disuelve los cristales en minutos|No actúa así.",
        "-Bloquea la ciclooxigenasa|Ese es el mecanismo de los antiinflamatorios."),
    ]),

    "fp-molecular": s("robbins-art", [
      cad("A", "Artritis reumatoidea", "Predisposición|HLA-DR4 y tabaco|Citrulinación de proteínas.", "Autoinmunidad|Anticuerpos anti péptido citrulinado|Años antes de los síntomas.", "Sinovitis|Linfocitos, macrófagos, citoquinas|Factor de necrosis tumoral, interleuquina 6.", "Pannus|Tejido inflamatorio invasor|Erosiona cartílago y hueso.", "Daño|Deformidad y discapacidad|Si no se trata temprano."),
      q("C", "rart-fpm-1", "fisiopatologia", 3, "¿Por qué los fármacos biológicos contra el factor de necrosis tumoral sirven en la artritis reumatoidea?", "Porque esa citoquina es central en la inflamación sinovial y la destrucción articular.",
        "+Porque esa citoquina es central en la sinovitis|Y en la destrucción articular.",
        "-Porque matan bacterias|No son antibióticos.",
        "-Porque regeneran el cartílago|No regeneran el cartílago.",
        "-No sirven|Son muy eficaces."),
    ]),

    "fp-sistemica": s("harrison-art", [
      cad("A", "Crisis de gota", "Hiperuricemia|Ácido úrico sobre la solubilidad|Cristales en la articulación.", "Fagocitosis|Los macrófagos captan los cristales|Activan el inflamasoma.", "Interleuquina 1|Atrae neutrófilos|Inflamación intensa.", "Crisis|Dolor, calor, rubor|En horas.", "Resolución|Cede en días|Puede repetirse."),
      q("B", "rart-fps-1", "fisiopatologia", 2, "¿Por qué la gota afecta más el dedo gordo del pie?", "Porque es una zona más fría y con microtraumas, donde el urato precipita más fácil.",
        "+Es más fría y con microtraumas|El urato precipita más fácil.",
        "-Porque tiene más sangre|No es el motivo.",
        "-Porque no tiene cartílago|Tiene cartílago.",
        "-Es al azar|Tiene una explicación."),
    ]),

    "anatomia-patologica": s("robbins-art", [
      t("A", "Artritis reumatoidea: erosiones marginales, deformidades en cuello de cisne y ráfaga cubital, nódulos reumatoideos subcutáneos con necrosis central. Artrosis: pérdida de cartílago, osteofitos, nódulos de Heberden y Bouchard en los dedos. Gota crónica: tofos en orejas, codos y dedos. Séptica: destrucción rápida del cartílago."),
      q("B", "rart-ap-1", "diferencial", 2, "¿Qué son los nódulos de Heberden?", "Osteofitos en las articulaciones interfalángicas distales, típicos de la artrosis.",
        "+Osteofitos interfalángicos distales|Típicos de la artrosis.",
        "-Nódulos reumatoideos del codo|No son los de Heberden.",
        "-Tofos de la oreja|Son de la gota.",
        "-Abscesos de la piel|Son infecciones, no osteofitos."),
    ]),

    manifestaciones: s("argente-art harrison-art", [
      t("A", "Artritis reumatoidea: dolor e hinchazón simétrica de manos y pies, rigidez matinal prolongada, cansancio, a veces fiebre baja y manifestaciones extraarticulares. Artrosis: dolor que empeora con el uso, rigidez breve, crepitación, deformidad. Gota: dolor brusco, intenso, con piel roja y brillante. Séptica: una articulación caliente, roja, con fiebre e impotencia funcional."),
      q("A", "rart-man-1", "clinica", 1, "¿Cuánto dura típicamente la rigidez matinal en la artritis reumatoidea?", "Más de una hora, a diferencia de la artrosis en que dura minutos.",
        "+Más de una hora|En la artrosis dura minutos.",
        "-Unos segundos|Es demasiado breve.",
        "-No hay rigidez|Es un síntoma típico.",
        "-Solo a la noche|Es matinal."),
    ]),

    semiologia: s("argente-art", [
      t("A", "Inspección de deformidades, tumefacción, rubor; palpación de calor, derrame y sinovitis; movilidad activa y pasiva; recuento de articulaciones dolorosas y tumefactas. Buscar tofos, nódulos, psoriasis, uretritis, conjuntivitis, lesiones de piel. En la rodilla, el signo del témpano o de la ola indica derrame."),
      q("A", "rart-sem-1", "clinica", 1, "¿Qué indica el signo del témpano en la rodilla?", "La presencia de derrame articular.",
        "+La presencia de derrame articular|Se siente rebotar la rótula.",
        "-Una fractura de tibia|No es lo que indica.",
        "-Una lesión del nervio ciático|No es lo que indica.",
        "-Nada, es normal|Indica derrame."),
    ]),

    diagnostico: s("acr-art harrison-art", [
      cad("A", "Ante una monoartritis aguda", "Sospechar|Séptica hasta demostrar lo contrario|Urgencia.", "Punción|Líquido sinovial|Antes del antibiótico.", "Análisis|Células, Gram, cultivo, cristales|Define la causa.", "Sangre|Hemocultivos, reactantes, ácido úrico|Apoyo.", "Conducta|Antibiótico y drenaje o tratamiento de cristales|Según el resultado."),
      q("B", "rart-dx-1", "diagnostico", 2, "¿El ácido úrico normal en sangre descarta una crisis de gota?", "No: durante la crisis puede estar normal; el diagnóstico lo dan los cristales en el líquido.",
        "+No, puede estar normal en la crisis|El diagnóstico lo dan los cristales.",
        "-Sí, siempre la descarta|Puede estar normal.",
        "-Sí, si está bajo es séptica|El ácido úrico no define infección.",
        "-El ácido úrico no se mide|Sí se mide."),
    ]),

    criterios: s("acr-art", [
      t("A", "Los criterios de clasificación de la artritis reumatoidea del Colegio Americano de Reumatología con la Liga Europea asignan puntos por el número y tamaño de las articulaciones afectadas, la serología (factor reumatoideo y anti péptido citrulinado), los reactantes de fase aguda y la duración de los síntomas mayor a seis semanas. Una suma igual o mayor al umbral clasifica la enfermedad."),
      q("B", "rart-cri-1", "diagnostico", 2, "¿Qué duración de los síntomas suma puntos en los criterios de artritis reumatoidea?", "Más de seis semanas de síntomas suman puntos en los criterios.",
        "+Más de seis semanas|Suma puntos en los criterios.",
        "-Menos de un día|No suma puntos.",
        "-Más de diez años solamente|No es el criterio.",
        "-La duración no importa|Sí importa."),
    ], ["Puntajes y umbral según los criterios vigentes."]),

    laboratorio: s("harrison-art", [
      t("A", "Líquido sinovial: aspecto, recuento y fórmula, Gram, cultivo, cristales con microscopio de luz polarizada. Sangre: hemograma, eritrosedimentación, proteína C reactiva, ácido úrico, factor reumatoideo, anti péptido citrulinado, anticuerpos antinucleares si se sospecha lupus, función renal y hepática, serologías virales. Cultivos de uretra o cuello si se sospecha gonococo."),
      q("B", "rart-lab-1", "diagnostico", 2, "¿Qué cristales se ven en la seudogota?", "Cristales de pirofosfato de calcio, romboidales con birrefringencia positiva débil.",
        "+Pirofosfato de calcio con birrefringencia positiva|Son romboidales.",
        "-Urato en aguja con birrefringencia negativa|Esos son de la gota.",
        "-Colesterol en placas|No es lo típico.",
        "-No se ven cristales|Se ven con luz polarizada."),
    ]),

    imagenes: s("harrison-art", [
      t("A", "Radiografía: artrosis con pinzamiento asimétrico, osteofitos y esclerosis subcondral; artritis reumatoidea con osteopenia periarticular, pinzamiento simétrico y erosiones marginales; gota crónica con erosiones en sacabocado; condrocalcinosis en la seudogota. La ecografía detecta derrame, sinovitis y guía la punción."),
      q("B", "rart-img-1", "diferencial", 2, "¿Qué hallazgo radiológico es típico de la artrosis?", "Los osteofitos con pinzamiento asimétrico del espacio articular.",
        "+Osteofitos con pinzamiento asimétrico|Y esclerosis subcondral.",
        "-Osteopenia periarticular con erosiones|Es típico de la artritis reumatoidea.",
        "-Erosiones en sacabocado|Es típico de la gota.",
        "-Radiografía siempre normal|Suele haber cambios."),
    ]),

    diferenciales: s("harrison-art", [
      t("A", "Monoartritis: séptica, gota, seudogota, trauma, hemartrosis. Poliartritis: artritis reumatoidea, lupus, artritis viral (parvovirus, chikungunya, hepatitis), artritis psoriásica, fiebre reumática. Dolor periarticular: bursitis, tendinitis. Celulitis sobre la articulación, que no debe punzarse a través de piel infectada."),
      q("B", "rart-dif-1", "diferencial", 2, "¿Qué virus transmitido por mosquitos produce poliartritis intensa y prolongada?", "El chikungunya, que da poliartritis intensa que puede durar meses.",
        "+El chikungunya|Da poliartritis intensa y prolongada.",
        "-El virus de la gripe|No es lo típico.",
        "-El virus del herpes simple|No es lo típico.",
        "-El rotavirus|No es lo típico."),
    ]),

    "tto-no-farmacologico": s("acr-art", [
      t("A", "Artrosis: ejercicio, descenso de peso, educación, bastón, plantillas, fisioterapia. Artritis reumatoidea: educación, actividad física, cesación tabáquica, terapia ocupacional. Gota: reducir alcohol, bebidas azucaradas, carnes rojas y mariscos, bajar de peso, revisar fármacos. Séptica: drenaje articular e inmovilización inicial con rehabilitación posterior."),
      q("A", "rart-tnf-1", "terapeutica", 1, "¿Qué medida no farmacológica reduce el dolor de la artrosis de rodilla?", "El ejercicio de fortalecimiento y la pérdida de peso.",
        "+El ejercicio de fortalecimiento y bajar de peso|Son las medidas centrales.",
        "-El reposo absoluto prolongado|Empeora la función.",
        "-Evitar todo movimiento|Empeora la función.",
        "-Ninguna|Hay medidas eficaces."),
    ]),

    "tto-farmacologico": s("acr-art goodman-art", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Artritis séptica|Antibiótico endovenoso y drenaje|Según germen",
        "Artritis reumatoidea|Metotrexato temprano|Corticoides puente; biológicos si no responde",
        "Crisis de gota|Colchicina, antiinflamatorios o corticoides|Lo antes posible",
        "Gota recurrente|Alopurinol|Con profilaxis inicial",
        "Artrosis|Paracetamol, antiinflamatorios tópicos|Orales por tiempo corto",
      ]),
      far("A", "metotrexato"),
      far("A", "aines"),
      far("A", "colchicina"),
      far("B", "corticoides-sistemicos"),
      far("C", "acido-folico"),
      q("A", "rart-tf-1", "terapeutica", 1, "¿Cuál es el fármaco de base para la artritis reumatoidea?", "El metotrexato, iniciado lo antes posible.",
        "+El metotrexato|Iniciado lo antes posible.",
        "-El paracetamol solo|No modifica la enfermedad.",
        "-La colchicina|Es para la gota.",
        "-El alopurinol|Es para la gota."),
      q("B", "rart-tf-2", "terapeutica", 2, "¿Por qué se trata la artritis reumatoidea temprano?", "Porque el daño articular ocurre en los primeros años y el tratamiento temprano lo previene.",
        "+Porque el daño ocurre en los primeros años|El tratamiento temprano lo previene.",
        "-Porque se cura sola si se espera|No se cura sola.",
        "-No importa cuándo|Importa mucho.",
        "-Porque los fármacos vencen|No es el motivo."),
      q("C", "rart-tf-3", "terapeutica", 3, "¿Por qué se da colchicina al iniciar el alopurinol?", "Porque los cambios bruscos del ácido úrico pueden desencadenar crisis, y la colchicina las previene.",
        "+Porque al bajar el ácido úrico puede haber crisis|La colchicina las previene.",
        "-Porque el alopurinol es tóxico sin ella|No es el motivo.",
        "-Porque la colchicina baja el ácido úrico|No lo baja.",
        "-No se da|Se recomienda como profilaxis."),
    ], ["Dosis de metotrexato, colchicina, alopurinol y antibióticos según la guía vigente."]),

    mecanismos: s("goodman-art", [
      t("A", "Metotrexato: aumenta la adenosina antiinflamatoria e inhibe la proliferación linfocitaria. Hidroxicloroquina y sulfasalazina: modificadores convencionales. Biológicos: anticuerpos contra el factor de necrosis tumoral, la interleuquina 6 o los linfocitos B. Inhibidores de JAK: bloquean la señalización de citoquinas. Antiinflamatorios: inhiben la ciclooxigenasa. Colchicina: bloquea los microtúbulos. Alopurinol: inhibe la xantina oxidasa."),
      q("B", "rart-mec-1", "terapeutica", 2, "¿Qué se debe descartar antes de iniciar un biológico contra el factor de necrosis tumoral?", "Una tuberculosis latente, porque puede reactivarse.",
        "+Una tuberculosis latente|Puede reactivarse.",
        "-Una miopía|No tiene relación.",
        "-Una caries|No tiene relación.",
        "-Nada|Hay que descartar tuberculosis."),
    ]),

    indicaciones: s("acr-art", [
      t("A", "Metotrexato: artritis reumatoidea desde el diagnóstico. Corticoides: puente o brote. Biológicos: falla de los convencionales. Alopurinol: crisis recurrentes, tofos, daño articular, litiasis o enfermedad renal. Antibióticos: artritis séptica según el germen probable y el cultivo. Reemplazo articular: artrosis grave refractaria."),
      q("A", "rart-ind-1", "terapeutica", 1, "¿Cuándo está indicado el alopurinol en la gota?", "Ante crisis recurrentes, tofos, daño articular, litiasis o enfermedad renal.",
        "+Ante crisis recurrentes o tofos|También con litiasis o daño renal.",
        "-Siempre en plena primera crisis|No se inicia de rutina en la primera crisis.",
        "-Nunca|Tiene indicaciones claras.",
        "-Solo en niños|Se usa en adultos."),
    ]),

    adversos: s("goodman-art", [
      t("A", "Metotrexato: citopenias, hepatotoxicidad, neumonitis, úlceras orales, teratogenia. Antiinflamatorios: úlcera, sangrado, lesión renal, eventos cardiovasculares. Corticoides: osteoporosis, hiperglucemia, infecciones. Colchicina: diarrea, toxicidad grave en sobredosis. Alopurinol: rash grave (más con el HLA-B*58:01), ajustar dosis al riñón. Biológicos: infecciones, reactivación de tuberculosis."),
      q("B", "rart-adv-1", "terapeutica", 2, "¿Qué combinación aumenta mucho la toxicidad del metotrexato sobre la médula?", "Con trimetoprima-sulfametoxazol, que también interfiere con el folato.",
        "+Con trimetoprima-sulfametoxazol|También interfiere con el folato.",
        "-Con agua|No interactúa.",
        "-Con paracetamol en dosis habituales|No es la interacción relevante.",
        "-Con vitamina D|No es la interacción relevante."),
    ]),

    "comp-agudas": s("harrison-art mandell-art", [
      t("A", "Artritis séptica con destrucción del cartílago, osteomielitis y sepsis; crisis de gota muy dolorosas; brote de artritis reumatoidea; subluxación atlantoaxoidea en la artritis reumatoidea con riesgo en la intubación; infecciones graves por inmunosupresión; sangrado digestivo por antiinflamatorios."),
      q("C", "rart-ca-1", "clinica", 3, "¿Qué riesgo tiene intubar a un paciente con artritis reumatoidea de larga evolución?", "La subluxación atlantoaxoidea, que puede dañar la médula con la hiperextensión del cuello.",
        "+La subluxación atlantoaxoidea|Puede dañar la médula.",
        "-La fractura de cadera|No está relacionada con la intubación.",
        "-Ninguno|Hay un riesgo concreto.",
        "-La pérdida de los dientes|No es el riesgo principal."),
    ]),

    "comp-cronicas": s("harrison-art", [
      t("A", "Artritis reumatoidea: deformidad y discapacidad, enfermedad cardiovascular acelerada, enfermedad pulmonar intersticial, vasculitis, anemia, osteoporosis, linfoma. Gota: tofos, artropatía crónica, litiasis y nefropatía por urato. Artrosis: dolor crónico, pérdida de la movilidad, caídas."),
      q("B", "rart-cc-1", "integracion", 2, "¿Por qué la artritis reumatoidea aumenta el riesgo cardiovascular?", "Porque la inflamación crónica acelera la aterosclerosis.",
        "+Porque la inflamación crónica acelera la aterosclerosis|Por eso se controlan los factores de riesgo.",
        "-Porque la artritis obstruye las arterias|No es el mecanismo directo.",
        "-No aumenta el riesgo|Sí lo aumenta.",
        "-Solo por el reposo|No es el único motivo."),
    ]),

    pronostico: s("harrison-art", [
      t("A", "La artritis reumatoidea tratada temprano y con objetivo de remisión tiene mucho mejor pronóstico funcional. La gota controlada con ácido úrico bajo deja de dar crisis y los tofos se reducen. La artritis séptica tiene buen pronóstico si se drena y trata a tiempo; el retraso deja daño permanente. La artrosis es crónica pero se puede mantener la función."),
      q("A", "rart-pro-1", "terapeutica", 1, "¿Qué mejora el pronóstico de la artritis reumatoidea?", "El tratamiento temprano con el objetivo de lograr la remisión.",
        "+El tratamiento temprano con objetivo de remisión|Previene el daño articular.",
        "-Esperar a que haya deformidades|El daño ya sería irreversible.",
        "-Solo usar analgésicos|No modifica la enfermedad.",
        "-Nada lo mejora|El tratamiento lo mejora."),
    ]),

    prevencion: s("acr-art", [
      t("A", "Mantener el peso y la actividad física previene la artrosis. Dejar de fumar reduce el riesgo y la gravedad de la artritis reumatoidea. Reducir el alcohol y las bebidas azucaradas y mantener el ácido úrico bajo previene las crisis de gota. La técnica estéril en las infiltraciones previene la artritis séptica. Gastroprotección con antiinflamatorios en personas de riesgo."),
      q("A", "rart-pre-1", "integracion", 1, "¿Qué hábito empeora la artritis reumatoidea?", "El tabaco, que aumenta el riesgo y la gravedad.",
        "+El tabaco|Aumenta el riesgo y la gravedad.",
        "-Caminar|Es beneficioso.",
        "-Tomar agua|No la empeora.",
        "-Dormir bien|Es beneficioso."),
    ]),

    seguimiento: s("acr-art", [
      t("A", "Artritis reumatoidea: índices de actividad, controles de laboratorio por los fármacos, vacunas antes de los inmunosupresores, densitometría, riesgo cardiovascular. Gota: ácido úrico hasta el objetivo, función renal. Artrosis: dolor, función, peso. Séptica: respuesta clínica, cultivos y duración del antibiótico."),
      q("B", "rart-seg-1", "clinica", 2, "¿Qué hacés antes de iniciar inmunosupresores en la artritis reumatoidea?", "Actualizo las vacunas y descarto tuberculosis latente y hepatitis.",
        "+Actualizar vacunas y descartar tuberculosis y hepatitis|Por el riesgo de infecciones.",
        "-Nada especial|Hay controles previos.",
        "-Suspender todas las vacunas para siempre|No corresponde.",
        "-Una colonoscopia de rutina|No es lo indicado."),
    ]),

    comunitaria: s("harrison-art", [
      t("A", "La artrosis es una causa principal de discapacidad y de consultas en el primer nivel. La automedicación con antiinflamatorios produce úlceras y lesión renal. La artritis reumatoidea necesita derivación temprana a reumatología. Los brotes de chikungunya dejaron poliartritis crónicas en la región."),
      q("A", "rart-com-1", "integracion", 1, "¿Qué riesgo tiene la automedicación prolongada con antiinflamatorios?", "Úlcera y sangrado digestivo, lesión renal y eventos cardiovasculares.",
        "+Úlcera, sangrado, lesión renal y eventos cardiovasculares|Sobre todo en adultos mayores.",
        "-Ninguno|Tiene riesgos importantes.",
        "-Solo somnolencia leve|Tiene riesgos mayores.",
        "-Cura la artrosis|No la cura."),
    ]),

    integracion: s("harrison-art mandell-art", [
      tab("A", "Artritis en otras áreas", "Área|Qué hay que saber", [
        "Infectología|Séptica, gonococo, tuberculosis, virus",
        "Nefrología|Gota y litiasis; antiinflamatorios y riñón",
        "Gastroenterología|Úlcera por antiinflamatorios; artritis enteropática",
        "Neumonología|Intersticial por artritis reumatoidea o metotrexato",
        "Obstetricia|Metotrexato teratogénico",
      ]),
      q("B", "rart-int-1", "integracion", 2, "¿Qué complicación pulmonar puede dar el metotrexato?", "Una neumonitis por hipersensibilidad.",
        "+Una neumonitis|Se sospecha ante tos y disnea nuevas.",
        "-Un asma de la infancia|No está relacionado.",
        "-Un neumotórax siempre|No es lo típico.",
        "-Ninguna|Puede dar neumonitis."),
    ]),

    casos: s("acr-art harrison-art", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Silvia, 45 años, hace tres meses tiene dolor e hinchazón de las manos con rigidez matinal de dos horas. ¿Qué hacés?", "Sospecho artritis reumatoidea: pido factor reumatoideo, anti péptido citrulinado, reactantes y radiografías, derivo temprano a reumatología e inicio metotrexato con ácido fólico tras los controles."),
      trib("B", "Caso 2 (ficticio). Mario, 58 años, hipertenso con tiazida, despierta con el dedo gordo rojo y muy doloroso. ¿Qué hacés?", "Sospecho gota, idealmente confirmo cristales, trato con colchicina o antiinflamatorio si no hay contraindicación, reviso la tiazida, aconsejo sobre alcohol y dieta, y evalúo alopurinol si se repite."),
      trib("C", "Caso 3 (ficticio). Ernesto, 72 años, diabético, con rodilla caliente, derrame y fiebre de dos días. ¿Qué hacés?", "Pienso en artritis séptica: punción antes del antibiótico con Gram, cultivo y cristales, hemocultivos, antibiótico endovenoso empírico y drenaje articular."),
    ]),

    preguntas: s("robbins-art goodman-art", [
      trib("B", "¿Por qué no se infiltra corticoide si se sospecha una artritis séptica?", "Porque empeora la infección; primero hay que descartarla."),
      trib("B", "¿Por qué el anti péptido citrulinado es útil?", "Porque es muy específico de la artritis reumatoidea y aparece antes de los síntomas."),
      trib("C", "¿Por qué el ácido úrico puede estar normal en la crisis de gota?", "Porque la inflamación aumenta su excreción y parte precipitó en la articulación."),
      trib("C", "¿Por qué se da ácido fólico con el metotrexato?", "Porque reduce los efectos adversos sin quitar eficacia en dosis bajas."),
    ]),

    bibliografia: s("acr-art harrison-art robbins-art goodman-art mandell-art argente-art", [
      t("A", "El contenido sigue las guías del Colegio Americano de Reumatología y los tratados de medicina interna, patología, farmacología, infectología y semiología. Las dosis y criterios se cotejan con la edición vigente."),
    ]),
  },
};
