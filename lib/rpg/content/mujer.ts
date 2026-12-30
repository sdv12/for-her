import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de cánceres de la mujer: mama, cuello uterino, endometrio y ovario. Edades e intervalos de tamizaje en "verificar".
 */

export const FARMACOS_MUJER: Record<string, Farmaco> = {
  tamoxifeno: {
    id: "tamoxifeno",
    nombre: "Tamoxifeno (y los inhibidores de la aromatasa como alternativa)",
    grupo: "Hormonoterapia; moduladores selectivos del receptor de estrógeno",
    diana: "Receptor de estrógeno de las células del cáncer de mama.",
    mecanismo: "Compite con el estrógeno por su receptor en la mama y bloquea la señal que estimula el crecimiento de las células tumorales con receptores hormonales positivos. En el endometrio y el hueso actúa en cambio como un estrógeno débil. Los inhibidores de la aromatasa, usados después de la menopausia, impiden la formación de estrógeno en los tejidos periféricos.",
    efectos: "Reduce la recaída y la mortalidad del cáncer de mama con receptores hormonales positivos y el riesgo de cáncer en la otra mama.",
    indicaciones: "Tratamiento adyuvante del cáncer de mama con receptores hormonales positivos, durante varios años; prevención en mujeres de riesgo muy alto según la guía.",
    contraindicaciones: "Antecedente de trombosis venosa o tromboembolismo, embarazo; precaución con fármacos que inhiben su activación.",
    adversos: "Sofocos, sequedad vaginal, trombosis venosa, cáncer de endometrio por su efecto estrogénico en el útero, cataratas. Los inhibidores de la aromatasa producen dolores articulares y pérdida ósea.",
    interacciones: "Los inhibidores potentes de la enzima CYP2D6, como la paroxetina y la fluoxetina, reducen su activación y su eficacia.",
    eleccion: "Se elige porque reduce la recaída de forma demostrada en tumores con receptores positivos, es oral y accesible, y sirve antes y después de la menopausia.",
    fuentes: ["goodman-mujer", "harrison-mujer"],
    verificar: ["Duración, elección frente a los inhibidores de la aromatasa y controles según la guía vigente."],
  },
  "vacuna-vph": {
    id: "vacuna-vph",
    nombre: "Vacuna contra el virus del papiloma humano",
    grupo: "Vacunas recombinantes de partículas similares al virus",
    diana: "Proteína L1 de la cápside de los tipos de alto riesgo del virus del papiloma humano.",
    mecanismo: "Contiene partículas similares al virus, formadas por la proteína de la cápside sin material genético, que inducen anticuerpos neutralizantes muy altos. Estos impiden que el virus infecte las células del epitelio del cuello uterino y de otras zonas.",
    efectos: "Previene la infección persistente por los tipos incluidos, las lesiones precancerosas y el cáncer de cuello uterino, y otros cánceres asociados al virus.",
    indicaciones: "Niñas y niños en la edad del calendario nacional antes del inicio de las relaciones sexuales, y grupos especiales como personas con VIH o trasplantadas según la guía.",
    contraindicaciones: "Alergia grave a una dosis previa o a sus componentes; se posterga en el embarazo.",
    adversos: "Dolor e hinchazón en el sitio de inyección, cefalea, desmayo por reacción vasovagal en adolescentes; es muy segura.",
    interacciones: "Puede darse junto con otras vacunas del calendario.",
    eleccion: "Se elige porque es la forma más eficaz de prevenir el cáncer de cuello uterino desde el origen, con gran seguridad.",
    fuentes: ["goodman-mujer", "williams-mujer"],
    verificar: ["Edades, número de dosis y grupos según el calendario nacional vigente."],
  },
};

export const MUJER_ORAL: PreguntaOral[] = [
  oral("rmuj-or-cuello", 1, "prevencion", "¿Cómo se previene el cáncer de cuello uterino?",
    "Con prevención primaria y secundaria. La primaria es la vacuna contra el virus del papiloma humano en niñas y niños según el calendario, junto con el uso del preservativo. La secundaria es el tamizaje para detectar lesiones precancerosas: la prueba del virus del papiloma humano, que en la Argentina se usa a partir de la edad que fija la guía, y la citología de Papanicolaou. Si el resultado es positivo se hace colposcopia y se tratan las lesiones antes de que se vuelvan cáncer.",
    "rmuj-or-vph",
    "Vacuna contra el papiloma|vacuna|¿Cuál es la prevención primaria?|La vacuna contra el virus del papiloma humano.",
    "Prueba del virus como tamizaje|prueba del virus del papiloma|¿Qué prueba de tamizaje se usa?|La prueba del virus del papiloma humano y la citología.",
    "Colposcopia si es positiva|colposcopia|¿Qué hacés si es positiva?|Una colposcopia para buscar y biopsiar lesiones.",
    "Tratar lesiones precancerosas|precancerosas|¿Qué se busca evitar?|Tratar las lesiones precancerosas antes del cáncer."),
  oral("rmuj-or-vph", 2, "fp-molecular", "¿Cómo produce cáncer el virus del papiloma humano?",
    "Los tipos de alto riesgo, como el 16 y el 18, infectan las células del epitelio del cuello uterino. La mayoría de las infecciones se eliminan solas; el riesgo está en la infección persistente. El virus produce dos proteínas, E6 y E7, que inactivan los genes supresores p53 y retinoblastoma, lo que permite que las células proliferen sin control y acumulen mutaciones. Así se pasa de lesiones intraepiteliales de bajo y alto grado al carcinoma invasor en años.",
    null,
    "Tipos de alto riesgo 16 y 18|16 y el 18|¿Qué tipos son de alto riesgo?|Los tipos 16 y 18 son los principales.",
    "La infección persistente|infeccion persistente|¿Dónde está el riesgo?|En la infección persistente, porque la mayoría se elimina sola.",
    "E6 y E7 inactivan p53 y retinoblastoma|e6 y e7|¿Qué proteínas virales actúan?|E6 y E7, que inactivan p53 y retinoblastoma.",
    "De lesión intraepitelial a invasor|lesiones intraepiteliales|¿Cómo progresa?|De lesiones intraepiteliales al carcinoma invasor en años."),
  oral("rmuj-or-mama", 1, "diagnostico", "¿Cómo estudia a una mujer con un nódulo mamario?",
    "Hago una anamnesis con edad, antecedentes familiares y cambios del nódulo, y un examen de ambas mamas y axilas. Pido imágenes según la edad: en general mamografía con ecografía en mujeres mayores, y ecografía como primer estudio en las jóvenes. Si la imagen es sospechosa, hago una biopsia con aguja gruesa guiada por imágenes, que confirma el diagnóstico y permite estudiar los receptores hormonales y HER2. Un nódulo duro, fijo, irregular o con retracción es sospechoso.",
    null,
    "Examen de mamas y axilas|axilas|¿Qué examinás?|Ambas mamas, las axilas y las regiones supraclaviculares.",
    "Mamografía y ecografía según la edad|mamografia;ecografia|¿Qué imágenes pedís?|Mamografía con ecografía, o ecografía en jóvenes.",
    "Biopsia con aguja gruesa|biopsia con aguja gruesa|¿Cómo confirmás?|Con biopsia con aguja gruesa guiada por imágenes.",
    "Receptores hormonales y HER2|receptores hormonales;her2|¿Qué se estudia en la biopsia?|Se estudian los receptores hormonales y HER2."),
  oral("rmuj-or-subtipos", 3, "clasificacion", "¿Por qué importan los subtipos del cáncer de mama?",
    "Porque definen el pronóstico y el tratamiento. Los tumores con receptores hormonales positivos se tratan con hormonoterapia, como el tamoxifeno o los inhibidores de la aromatasa. Los que tienen HER2 positivo reciben anticuerpos dirigidos contra HER2, como el trastuzumab, junto con quimioterapia. Los triple negativos, sin receptores ni HER2, son más agresivos y se tratan con quimioterapia e inmunoterapia en algunos casos. El estadio y el subtipo guían también la cirugía y la radioterapia.",
    null,
    "Definen pronóstico y tratamiento|pronostico y el tratamiento|¿Por qué importan?|Porque definen el pronóstico y el tratamiento.",
    "Receptores positivos: hormonoterapia|hormonoterapia|¿Cómo se tratan los de receptores positivos?|Con hormonoterapia, como el tamoxifeno.",
    "HER2 positivo: trastuzumab|trastuzumab|¿Qué reciben los HER2 positivos?|Anticuerpos contra HER2, como el trastuzumab.",
    "Triple negativo más agresivo|triple negativos|¿Cómo es el triple negativo?|Es más agresivo y se trata con quimioterapia."),
  oral("rmuj-or-endometrio", 2, "manifestaciones", "¿Qué hace ante un sangrado vaginal en una mujer posmenopáusica?",
    "Todo sangrado después de la menopausia debe estudiarse porque puede ser un cáncer de endometrio. Pido una ecografía transvaginal para medir el grosor del endometrio y, si está engrosado o el sangrado persiste, una biopsia de endometrio o una histeroscopia. Los factores de riesgo son la obesidad, la diabetes, el estrógeno sin progestágeno, el tamoxifeno, la nuliparidad y el síndrome de Lynch. Suele diagnosticarse temprano por este síntoma.",
    null,
    "Todo sangrado posmenopáusico se estudia|debe estudiarse|¿Qué hacés con el sangrado?|Todo sangrado posmenopáusico debe estudiarse.",
    "Ecografía transvaginal|ecografia transvaginal|¿Qué estudio pedís primero?|Una ecografía transvaginal para medir el endometrio.",
    "Biopsia de endometrio|biopsia de endometrio|¿Qué hacés si está engrosado?|Una biopsia de endometrio o una histeroscopia.",
    "Obesidad y estrógeno sin oposición|obesidad|¿Qué factores de riesgo conocés?|La obesidad, la diabetes y el estrógeno sin progestágeno."),
  oral("rmuj-or-ovario", 2, "comp-cronicas", "¿Por qué el cáncer de ovario se diagnostica tarde?",
    "Porque da síntomas inespecíficos y tardíos, como distensión abdominal, sensación de saciedad, dolor pélvico y cambios urinarios, que se confunden con problemas digestivos. No hay un tamizaje eficaz para la población general: ni la ecografía ni el marcador CA-125 reducen la mortalidad. Las portadoras de mutaciones de BRCA tienen riesgo alto y se les ofrece asesoramiento genético y cirugía de reducción de riesgo. Ante síntomas persistentes se pide ecografía y CA-125.",
    null,
    "Síntomas inespecíficos y tardíos|inespecificos|¿Cómo son los síntomas?|Inespecíficos y tardíos, como distensión y saciedad.",
    "Sin tamizaje eficaz|no hay un tamizaje eficaz|¿Hay tamizaje?|No hay un tamizaje eficaz para la población general.",
    "Mutaciones de BRCA|brca|¿Quiénes tienen riesgo alto?|Las portadoras de mutaciones de BRCA.",
    "Ecografía y CA-125 ante síntomas|ca-125|¿Qué pedís con síntomas persistentes?|Una ecografía y el marcador CA-125."),
];

export const MUJER_EXPEDIENTE: ExpedienteManual = {
  id: "mujer",
  campaign: "mujer",
  resumen:
    "Los cánceres de mama, cuello uterino, endometrio y ovario son causas importantes de muerte en mujeres. El de mama se detecta con mamografía y se trata según el estadio y el subtipo (receptores hormonales, HER2, triple negativo). El de cuello uterino es casi siempre causado por el virus del papiloma humano y se previene con vacuna y tamizaje con prueba de virus o citología. El de endometrio se sospecha ante el sangrado posmenopáusico. El de ovario no tiene tamizaje eficaz y se diagnostica tarde; las mutaciones de BRCA aumentan el riesgo.",
  relacionados: ["onco", "its", "anticoncepcion", "embarazo", "cancer-colorrectal"],
  oral: MUJER_ORAL,
  secciones: {
    definicion: s("harrison-mujer williams-mujer", [
      t("A", "Bajo el nombre de cánceres de la mujer se agrupan los tumores malignos de la mama y del aparato genital femenino: cuello uterino, endometrio, ovario, vulva y vagina. Comparten la influencia hormonal o viral, la posibilidad de prevención o detección temprana en varios casos y la necesidad de un abordaje con perspectiva de género y de derechos."),
      q("A", "rmuj-def-1", "conocimiento", 1, "¿Cuál de estos cánceres de la mujer se puede prevenir con una vacuna?", "El cáncer de cuello uterino, con la vacuna contra el virus del papiloma humano.",
        "+El de cuello uterino, con la vacuna contra el VPH|El virus causa casi todos los casos.",
        "-El de ovario|No hay una vacuna para el ovario.",
        "-El de mama|No hay una vacuna para la mama.",
        "-El de endometrio|No hay una vacuna para el endometrio."),
    ]),

    clasificacion: s("robbins-mujer", [
      tab("A", "Principales tumores", "Órgano|Tipo más frecuente|Factor clave", [
        "Mama|Carcinoma ductal invasor|Hormonas y genética",
        "Cuello uterino|Carcinoma escamoso|Virus del papiloma humano",
        "Endometrio|Adenocarcinoma endometrioide|Estrógeno sin oposición",
        "Ovario|Carcinoma seroso de alto grado|BRCA, origen en la trompa",
      ]),
      q("B", "rmuj-cla-1", "integracion", 2, "¿Qué tipo histológico es el más frecuente en el cáncer de cuello uterino?", "El carcinoma escamoso, causado por el virus del papiloma humano.",
        "+El carcinoma escamoso|Causado por el virus del papiloma humano.",
        "-El linfoma|No es el más frecuente.",
        "-El sarcoma|No es el más frecuente.",
        "-El melanoma|No es el más frecuente."),
    ]),

    epidemiologia: s("harrison-mujer", [
      t("A", "El cáncer de mama es el más frecuente en las mujeres de la Argentina y la primera causa de muerte por cáncer en ellas. El cáncer de cuello uterino afecta sobre todo a mujeres jóvenes de bajos recursos, con más mortalidad en el norte del país, y es casi totalmente prevenible. El de endometrio aumenta con la obesidad. El de ovario es menos frecuente pero muy letal."),
      q("A", "rmuj-epi-1", "integracion", 1, "¿Cuál es el cáncer más frecuente en las mujeres en la Argentina?", "El cáncer de mama, que es también la primera causa de muerte por cáncer en mujeres.",
        "+El cáncer de mama|Es también la primera causa de muerte por cáncer en mujeres.",
        "-El cáncer de ovario|Es menos frecuente.",
        "-El cáncer de vulva|Es poco frecuente.",
        "-El cáncer de hueso|Es poco frecuente."),
    ]),

    etiologia: s("robbins-mujer", [
      t("A", "Mama: exposición prolongada a estrógenos, mutaciones de BRCA1 y BRCA2, radiación torácica en la juventud. Cuello uterino: infección persistente por tipos de alto riesgo del virus del papiloma humano, favorecida por el tabaco y la inmunosupresión. Endometrio: estrógeno sin progestágeno (obesidad, anovulación, terapia hormonal sin progestágeno, tamoxifeno), síndrome de Lynch. Ovario: BRCA, Lynch, endometriosis."),
      q("B", "rmuj-eti-1", "fisiopatologia", 2, "¿Por qué la obesidad aumenta el riesgo de cáncer de endometrio?", "Porque el tejido graso produce estrógeno que estimula el endometrio sin la oposición de la progesterona.",
        "+El tejido graso produce estrógeno sin oposición|Estimula el endometrio.",
        "-Porque la grasa contagia el cáncer|No es el mecanismo.",
        "-No lo aumenta|Sí lo aumenta.",
        "-Porque baja el estrógeno|La obesidad lo aumenta."),
    ]),

    factores: s("harrison-mujer", [
      t("A", "Mama: edad, antecedentes familiares, BRCA, menarca temprana, menopausia tardía, primer embarazo tardío o ninguno, no amamantar, obesidad posmenopáusica, alcohol, terapia hormonal combinada. Protectores: lactancia, actividad física. Cuello uterino: inicio temprano de relaciones, múltiples parejas, tabaco, VIH, falta de tamizaje. Ovario: BRCA, edad, nuliparidad; protegen los anticonceptivos orales y la lactancia."),
      perla("B", "Varias familiares con cáncer de mama u ovario, o un cáncer de mama a edad joven o en un varón, sugieren BRCA: ofrecé asesoramiento genético."),
      q("B", "rmuj-fac-1", "integracion", 2, "¿Qué factor reduce el riesgo de cáncer de mama?", "La lactancia materna, además de la actividad física.",
        "+La lactancia materna|Junto con la actividad física.",
        "-El consumo de alcohol|Aumenta el riesgo.",
        "-La obesidad posmenopáusica|Aumenta el riesgo.",
        "-La menopausia tardía|Aumenta el riesgo."),
    ]),

    anatomia: s("williams-mujer", [
      t("A", "La mama tiene lóbulos y conductos sobre la pared torácica, con drenaje linfático principal a la axila; el ganglio centinela es el primero en recibir la linfa. El cuello uterino tiene una zona de transformación entre el epitelio escamoso y el glandular, donde se originan casi todos los cánceres. El ovario y la trompa están en la pelvis; muchos carcinomas serosos se originan en la trompa."),
      corr("B", "Zona de transformación", "Unión del epitelio escamoso y glandular del cuello", "Infección persistente por el virus del papiloma", "Lesiones intraepiteliales y cáncer de cuello"),
      q("B", "rmuj-ana-1", "terapeutica", 2, "¿Qué es el ganglio centinela?", "El primer ganglio axilar que recibe la linfa del tumor; si está libre, se evita vaciar toda la axila.",
        "+El primer ganglio que recibe la linfa del tumor|Si está libre, se evita el vaciamiento.",
        "-Un ganglio del cuello sin relación|Es un ganglio axilar.",
        "-Un tumor benigno|Es un ganglio linfático normal.",
        "-Un vaso sanguíneo|Es un ganglio linfático."),
    ]),

    histologia: s("robbins-mujer", [
      t("A", "Mama: carcinoma ductal in situ (sin invasión), carcinoma ductal invasor y carcinoma lobulillar invasor. Cuello: lesiones intraepiteliales escamosas de bajo y alto grado, carcinoma escamoso y adenocarcinoma. Endometrio: hiperplasia atípica que precede al adenocarcinoma endometrioide; el seroso es más agresivo. Ovario: tumores epiteliales, germinales y de los cordones sexuales."),
      q("B", "rmuj-his-1", "integracion", 2, "¿Qué lesión precede al adenocarcinoma de endometrio?", "La hiperplasia endometrial con atipia.",
        "+La hiperplasia endometrial con atipia|Es la lesión precursora.",
        "-El pólipo de colon|No es una lesión del endometrio.",
        "-La lesión escamosa del cuello|Precede al cáncer de cuello.",
        "-Ninguna|Hay una lesión precursora."),
    ]),

    fisiologia: s("williams-mujer", [
      t("A", "El estrógeno estimula la proliferación del epitelio mamario y del endometrio; la progesterona diferencia el endometrio y lo descama. La ovulación repetida produce microlesiones en la superficie del ovario y la trompa. Después de la menopausia el estrógeno proviene de la aromatización periférica de andrógenos en el tejido graso, blanco de los inhibidores de la aromatasa."),
      q("C", "rmuj-fis-1", "fisiopatologia", 3, "¿Por qué los anticonceptivos orales reducen el cáncer de ovario?", "Porque suprimen la ovulación y reducen las microlesiones repetidas del epitelio.",
        "+Suprimen la ovulación y las microlesiones|Reducen el riesgo de forma duradera.",
        "-Porque destruyen el ovario|No lo destruyen.",
        "-No lo reducen|Sí lo reducen.",
        "-Porque aumentan la ovulación|Al contrario, la suprimen."),
    ]),

    bioquimica: s("harrison-mujer", [
      t("A", "Los receptores de estrógeno y progesterona se miden por inmunohistoquímica. HER2 es un receptor de factor de crecimiento amplificado en una parte de los cánceres de mama. El Ki-67 refleja la proliferación. El CA-125 es una glucoproteína que sube en el cáncer de ovario pero también en la endometriosis, los miomas, el embarazo y la peritonitis."),
      q("B", "rmuj-bio-1", "diagnostico", 2, "¿Por qué el CA-125 no sirve para el tamizaje del cáncer de ovario?", "Porque sube en muchas condiciones benignas y no está elevado en todos los cánceres iniciales.",
        "+Sube en condiciones benignas y falla en lo inicial|No reduce la mortalidad como tamizaje.",
        "-Porque es demasiado caro siempre|No es el motivo principal.",
        "-Porque es perfecto|Tiene muchas limitaciones.",
        "-Porque no se mide en sangre|Sí se mide en sangre."),
    ]),

    "fp-molecular": s("robbins-mujer", [
      cad("A", "Del virus al cáncer de cuello", "Infección|Tipos de alto riesgo|Zona de transformación.", "Persistencia|El sistema inmune no lo elimina|Riesgo real.", "Oncoproteínas|E6 inactiva p53, E7 inactiva retinoblastoma|Proliferación.", "Lesión de alto grado|Displasia en todo el espesor|Precursora.", "Invasión|Rompe la membrana basal|Carcinoma."),
      q("C", "rmuj-fpm-1", "fisiopatologia", 3, "¿Qué gen supresor inactiva la proteína E6 del virus del papiloma humano?", "El gen p53, lo que impide la reparación y la apoptosis de las células dañadas.",
        "+El gen p53|Impide la reparación y la apoptosis.",
        "-El gen de la insulina|No tiene relación.",
        "-El gen HER2|No es el blanco de E6.",
        "-Ninguno|E6 inactiva p53."),
    ]),

    "fp-sistemica": s("harrison-mujer", [
      cad("A", "Diseminación del cáncer de mama", "Local|Crece en la mama|Nódulo y retracción.", "Ganglios|Axila|Estadio regional.", "Hueso|Metástasis óseas|Dolor y fracturas.", "Pulmón e hígado|Metástasis viscerales|Peor pronóstico.", "Cerebro|Más en HER2 y triple negativo|Síntomas neurológicos."),
      q("B", "rmuj-fps-1", "clinica", 2, "¿Qué síntoma óseo debe hacer pensar en metástasis en una mujer con antecedente de cáncer de mama?", "Un dolor óseo persistente, sobre todo nocturno o en la columna.",
        "+Un dolor óseo persistente, sobre todo nocturno|Puede indicar metástasis.",
        "-Un dolor de garganta|No es un síntoma óseo.",
        "-Una caries|No tiene relación.",
        "-La caspa|No tiene relación."),
    ]),

    "anatomia-patologica": s("robbins-mujer", [
      t("A", "El cáncer de mama se informa con tipo histológico, grado, tamaño, márgenes, ganglios, receptores hormonales, HER2 y Ki-67. El de cuello uterino se clasifica según la profundidad de invasión y la extensión. El de endometrio, por tipo y grado e invasión del miometrio. El de ovario, por tipo histológico y extensión peritoneal."),
      q("B", "rmuj-ap-1", "terapeutica", 2, "¿Qué datos del informe patológico definen el tratamiento sistémico del cáncer de mama?", "Los receptores hormonales, el HER2, el grado y los ganglios.",
        "+Receptores hormonales, HER2, grado y ganglios|Definen el tratamiento sistémico.",
        "-El color del tumor|No define el tratamiento.",
        "-El peso de la paciente solamente|No define el tratamiento.",
        "-Nada del informe|El informe es clave."),
    ]),

    manifestaciones: s("harrison-mujer", [
      t("A", "Mama: nódulo duro e indoloro, retracción del pezón o de la piel, piel de naranja, secreción sanguinolenta, ganglio axilar. Cuello: sangrado después de las relaciones o entre períodos, flujo, dolor pélvico en estadios avanzados. Endometrio: sangrado posmenopáusico o irregular. Ovario: distensión, saciedad temprana, dolor pélvico, ascitis."),
      q("A", "rmuj-man-1", "clinica", 1, "¿Qué síntoma sugiere cáncer de cuello uterino?", "El sangrado después de las relaciones sexuales o entre períodos.",
        "+El sangrado después de las relaciones|O entre períodos.",
        "-La tos seca|No es un síntoma ginecológico.",
        "-La cefalea leve|No es lo típico.",
        "-El dolor de rodilla|No tiene relación."),
    ]),

    semiologia: s("williams-mujer", [
      t("A", "Examen mamario de pie y acostada, en cuadrantes, con axilas y regiones supraclaviculares. Especuloscopia del cuello y tacto vaginal y rectal bimanual para evaluar el útero, los anexos y los parametrios. Palpación abdominal para masas y ascitis. Ganglios inguinales en los tumores de vulva."),
      q("A", "rmuj-sem-1", "clinica", 1, "¿Qué zonas examinás además de la mama en una sospecha de cáncer de mama?", "Las axilas y las regiones supraclaviculares.",
        "+Las axilas y las regiones supraclaviculares|Para buscar ganglios.",
        "-Solo la mama|Hay que buscar ganglios.",
        "-Los pies|No es lo indicado.",
        "-Las rodillas|No es lo indicado."),
    ]),

    diagnostico: s("harrison-mujer", [
      cad("A", "Diagnóstico", "Detección|Tamizaje o síntoma|Mamografía, prueba de virus, sangrado.", "Imagen|Mamografía, ecografía, resonancia|Según el órgano.", "Biopsia|Aguja gruesa, colposcopia, endometrial|Confirma.", "Perfil|Receptores, HER2, estudios genéticos|Define el tratamiento.", "Estadio|Imágenes de extensión|TNM o clasificación ginecológica."),
      q("B", "rmuj-dx-1", "diagnostico", 2, "¿Qué estudio confirma un cáncer de cuello uterino?", "La biopsia dirigida por colposcopia.",
        "+La biopsia dirigida por colposcopia|Confirma el diagnóstico.",
        "-La prueba del virus sola|Es una prueba de tamizaje.",
        "-Una ecografía de mama|No evalúa el cuello.",
        "-Un hemograma|No confirma el cáncer."),
    ]),

    criterios: s("williams-mujer harrison-mujer", [
      t("A", "La mamografía se informa con el sistema BI-RADS, del 0 al 6: las categorías 4 y 5 indican biopsia. La citología se informa con el sistema Bethesda. Los cánceres ginecológicos se estadifican con la clasificación de la Federación Internacional de Ginecología y Obstetricia; el de mama con el TNM, sumando los receptores y HER2."),
      q("B", "rmuj-cri-1", "diagnostico", 2, "¿Qué conducta indica una mamografía BI-RADS 5?", "Una biopsia, porque la lesión es altamente sospechosa de malignidad.",
        "+Una biopsia|La lesión es altamente sospechosa.",
        "-Control en cinco años|Es una conducta inadecuada.",
        "-Nada|Requiere biopsia.",
        "-Solo una dieta|No es la conducta."),
    ], ["Categorías y conductas según la edición vigente."]),

    laboratorio: s("harrison-mujer", [
      t("A", "Prueba del virus del papiloma humano y citología; biopsias con inmunohistoquímica; marcadores como el CA-125 en el ovario y el CA 15-3 en el seguimiento de la mama avanzada; estudios genéticos de BRCA y Lynch cuando corresponde; hemograma, función renal y hepática antes del tratamiento."),
      q("B", "rmuj-lab-1", "diagnostico", 2, "¿Qué ventaja tiene la prueba del virus del papiloma humano frente a la citología sola?", "Es más sensible para detectar lesiones de alto grado y permite intervalos más largos si es negativa.",
        "+Es más sensible y permite intervalos más largos|Si es negativa.",
        "-Es menos sensible|Es más sensible.",
        "-Diagnostica el cáncer de mama|No evalúa la mama.",
        "-No tiene ventajas|Tiene ventajas claras."),
    ], ["Edades e intervalos según la guía nacional vigente."]),

    imagenes: s("harrison-mujer", [
      t("A", "Mamografía para tamizaje y diagnóstico; ecografía mamaria en mamas densas y en jóvenes; resonancia en portadoras de BRCA y en la estadificación seleccionada. Ecografía transvaginal para el endometrio y los anexos. Tomografía o resonancia para estadificar los tumores ginecológicos. Centellograma o tomografía para metástasis."),
      q("B", "rmuj-img-1", "diagnostico", 2, "¿Qué estudio complementa la mamografía en portadoras de mutaciones de BRCA?", "La resonancia magnética mamaria, más sensible en ese grupo de riesgo.",
        "+La resonancia magnética mamaria|Es más sensible en ese grupo.",
        "-La radiografía de tórax|No evalúa la mama.",
        "-El electrocardiograma|No evalúa la mama.",
        "-Ninguno|Se recomienda la resonancia."),
    ]),

    diferenciales: s("williams-mujer", [
      t("A", "Nódulo mamario: fibroadenoma, quiste, cambios fibroquísticos, mastitis, necrosis grasa. Sangrado genital: pólipos, miomas, atrofia, infecciones, alteraciones hormonales, embarazo. Masa anexial: quiste funcional, endometrioma, embarazo ectópico, absceso tuboovárico, mioma pediculado."),
      q("B", "rmuj-dif-1", "diferencial", 2, "¿Qué es lo más frecuente ante un nódulo mamario móvil y elástico en una mujer de 22 años?", "Un fibroadenoma, que es un tumor benigno frecuente en mujeres jóvenes.",
        "+Un fibroadenoma|Es un tumor benigno frecuente en jóvenes.",
        "-Un cáncer metastásico siempre|No es lo más frecuente.",
        "-Un linfoma|No es lo más frecuente.",
        "-Una fractura de costilla|No es un nódulo mamario."),
    ]),

    "tto-no-farmacologico": s("harrison-mujer", [
      t("A", "Cirugía: conservadora de la mama con radioterapia o mastectomía, con ganglio centinela o vaciamiento axilar; conización o histerectomía en el cuello según el estadio; histerectomía con anexos en el endometrio; cirugía de citorreducción en el ovario. Radioterapia y quimiorradioterapia en el cuello avanzado. Reconstrucción mamaria, rehabilitación, apoyo psicológico y cuidados paliativos."),
      q("A", "rmuj-tnf-1", "terapeutica", 1, "¿Qué se agrega después de una cirugía conservadora de mama?", "La radioterapia, que reduce la recaída local.",
        "+La radioterapia|Reduce la recaída local.",
        "-Nada|Se agrega radioterapia.",
        "-Una dieta sola|No reemplaza la radioterapia.",
        "-Antibióticos por un año|No corresponde."),
    ]),

    "tto-farmacologico": s("harrison-mujer goodman-mujer", [
      tab("A", "Tratamiento sistémico (orientativo)", "Situación|Opción", [
        "Mama con receptores positivos|Tamoxifeno o inhibidores de la aromatasa",
        "Mama HER2 positiva|Trastuzumab con quimioterapia",
        "Mama triple negativa|Quimioterapia; inmunoterapia en casos seleccionados",
        "Cuello localmente avanzado|Quimiorradioterapia con cisplatino",
        "Ovario|Carboplatino y paclitaxel; inhibidores de PARP con BRCA",
      ]),
      far("A", "tamoxifeno"),
      far("A", "vacuna-vph"),
      q("A", "rmuj-tf-1", "terapeutica", 1, "¿Qué tratamiento recibe un cáncer de mama con receptores hormonales positivos?", "Hormonoterapia, como el tamoxifeno o los inhibidores de la aromatasa.",
        "+Hormonoterapia|Tamoxifeno o inhibidores de la aromatasa.",
        "-Solo antibióticos|No tratan el cáncer.",
        "-Estrógenos en dosis altas|Estimulan el tumor.",
        "-Ningún tratamiento|Se trata con hormonoterapia."),
      q("B", "rmuj-tf-2", "terapeutica", 2, "¿Por qué el tamoxifeno puede producir cáncer de endometrio?", "Porque en el endometrio actúa como un estrógeno débil y lo estimula.",
        "+Porque estimula el endometrio como un estrógeno|Hay que estudiar los sangrados.",
        "-Porque destruye el ovario|No es el mecanismo.",
        "-No lo produce nunca|Aumenta el riesgo.",
        "-Porque es un virus|Es un fármaco."),
      q("C", "rmuj-tf-3", "terapeutica", 3, "¿Por qué los inhibidores de PARP sirven en el cáncer de ovario con mutación de BRCA?", "Porque las células sin BRCA dependen de PARP para reparar el ADN; bloquearla las lleva a la muerte.",
        "+Las células sin BRCA dependen de PARP|Bloquearla las lleva a la muerte.",
        "-Porque son antibióticos|No son antibióticos.",
        "-Porque reparan el BRCA|No lo reparan.",
        "-No sirven|Son eficaces en ese grupo."),
    ], ["Esquemas e indicaciones según la guía vigente."]),

    mecanismos: s("goodman-mujer", [
      t("A", "Tamoxifeno: modulador del receptor de estrógeno. Inhibidores de la aromatasa: impiden la síntesis periférica de estrógeno. Trastuzumab: anticuerpo contra HER2. Cisplatino y carboplatino: forman puentes en el ADN. Paclitaxel: estabiliza los microtúbulos. Inhibidores de PARP: letalidad sintética en células sin BRCA. Vacuna: anticuerpos contra la cápside del virus."),
      q("B", "rmuj-mec-1", "terapeutica", 2, "¿Por qué los inhibidores de la aromatasa se usan sobre todo después de la menopausia?", "Porque en esa etapa el estrógeno viene de la aromatización periférica, que ellos bloquean.",
        "+Porque el estrógeno viene de la aromatización periférica|Que ellos bloquean.",
        "-Porque antes no hay estrógeno|Antes lo produce el ovario.",
        "-Porque aumentan el estrógeno|Al contrario, lo reducen.",
        "-No hay diferencia|Cambia el origen del estrógeno."),
    ]),

    indicaciones: s("harrison-mujer", [
      t("A", "Mamografía de tamizaje en la edad y con el intervalo que fija la guía. Prueba del virus o citología según la edad. Vacuna contra el virus del papiloma humano en el calendario. Asesoramiento genético con antecedentes familiares sugestivos. Biopsia ante BI-RADS 4 o 5. Estudio del endometrio ante sangrado posmenopáusico."),
      q("A", "rmuj-ind-1", "integracion", 1, "¿Qué ofrecés a una mujer cuya madre y hermana tuvieron cáncer de mama joven?", "Asesoramiento genético para evaluar BRCA y un plan de control más intenso.",
        "+Asesoramiento genético y control intenso|Para evaluar BRCA.",
        "-Nada distinto|Su riesgo es mayor.",
        "-Una mastectomía inmediata sin estudiar|Primero se evalúa.",
        "-Solo vitaminas|No es suficiente."),
    ], ["Edades e intervalos según la guía nacional vigente."]),

    adversos: s("goodman-mujer", [
      t("A", "Cirugía mamaria: linfedema del brazo tras el vaciamiento axilar. Radioterapia: fibrosis, daño cutáneo. Tamoxifeno: trombosis, cáncer de endometrio. Inhibidores de la aromatasa: artralgias y osteoporosis. Trastuzumab: toxicidad cardíaca. Quimioterapia: náuseas, alopecia, neutropenia, neuropatía. Histerectomía con anexos: menopausia quirúrgica."),
      q("B", "rmuj-adv-1", "terapeutica", 2, "¿Qué control cardíaco requiere el trastuzumab?", "Ecocardiograma periódico para vigilar la fracción de eyección.",
        "+Ecocardiograma periódico|Puede reducir la fracción de eyección.",
        "-Ninguno|Requiere control cardíaco.",
        "-Una espirometría|No es el control indicado.",
        "-Una endoscopia|No es el control indicado."),
    ]),

    "comp-agudas": s("harrison-mujer", [
      t("A", "Neutropenia febril durante la quimioterapia, hipercalcemia por metástasis óseas, compresión medular, obstrucción intestinal en el cáncer de ovario, hemorragia en el cáncer de cuello, insuficiencia renal por obstrucción ureteral, derrame pleural maligno, trombosis venosa."),
      q("C", "rmuj-ca-1", "clinica", 3, "¿Qué complicación urológica es típica del cáncer de cuello avanzado?", "La obstrucción de los uréteres con hidronefrosis e insuficiencia renal.",
        "+La obstrucción ureteral con insuficiencia renal|Por invasión de los parametrios.",
        "-La litiasis por exceso de agua|No es lo típico.",
        "-La infección por varicela|No tiene relación.",
        "-Ninguna|Es una complicación conocida."),
    ]),

    "comp-cronicas": s("harrison-mujer", [
      t("A", "Linfedema, dolor crónico, menopausia precoz y sus consecuencias, infertilidad, osteoporosis por hormonoterapia, cardiotoxicidad, secuelas de la radioterapia pélvica, segundos tumores, impacto emocional y en la sexualidad."),
      q("B", "rmuj-cc-1", "integracion", 2, "¿Qué opción ofrecer antes del tratamiento a una mujer joven que quiere tener hijos?", "La preservación de la fertilidad, como la criopreservación de óvulos o embriones.",
        "+La preservación de la fertilidad|Como la criopreservación de óvulos.",
        "-Nada|Se debe ofrecer.",
        "-Suspender el tratamiento siempre|No es la conducta.",
        "-Un embarazo inmediato|No es lo indicado."),
    ]),

    pronostico: s("harrison-mujer", [
      t("A", "El cáncer de mama detectado temprano tiene supervivencia muy alta; el pronóstico depende del estadio y del subtipo. El cáncer de cuello inicial se cura en la mayoría. El de endometrio suele diagnosticarse temprano y tiene buen pronóstico. El de ovario, diagnosticado tarde, tiene peor pronóstico, aunque mejoró con los nuevos tratamientos."),
      q("A", "rmuj-pro-1", "clinica", 1, "¿Cuál de estos cánceres tiene peor pronóstico por diagnosticarse tarde?", "El cáncer de ovario, porque suele diagnosticarse en estadios avanzados.",
        "+El cáncer de ovario|Porque se diagnostica en estadios avanzados.",
        "-El de endometrio inicial|Suele tener buen pronóstico.",
        "-El de mama inicial|Tiene supervivencia muy alta.",
        "-El de cuello inicial|Se cura en la mayoría."),
    ]),

    prevencion: s("williams-mujer harrison-mujer", [
      t("A", "Vacuna contra el virus del papiloma humano, tamizaje del cuello con prueba de virus o citología, mamografía según la guía, control del peso, actividad física, lactancia, moderar el alcohol, no fumar, progestágeno junto con estrógeno en la terapia hormonal si hay útero, asesoramiento genético y cirugías de reducción de riesgo en portadoras de BRCA."),
      q("A", "rmuj-pre-1", "integracion", 1, "¿A qué edad se aplica la vacuna contra el virus del papiloma humano según el calendario?", "En la preadolescencia, en la edad que fija el calendario nacional, antes del inicio de las relaciones.",
        "+En la preadolescencia según el calendario|Antes del inicio de las relaciones.",
        "-A los 70 años|No es la edad del calendario.",
        "-Al nacer|No es la edad del calendario.",
        "-Nunca|Está en el calendario."),
    ], ["Edad y dosis según el calendario nacional vigente."]),

    seguimiento: s("harrison-mujer", [
      t("A", "Después del cáncer de mama: consultas periódicas, mamografía anual, control de la adherencia a la hormonoterapia, densitometría con inhibidores de la aromatasa, control ginecológico con tamoxifeno, atención de la salud mental. Después de los cánceres ginecológicos: examen clínico periódico, imágenes según los síntomas y el riesgo."),
      q("B", "rmuj-seg-1", "clinica", 2, "¿Qué hacés si una mujer que toma tamoxifeno tiene sangrado vaginal?", "Estudio el endometrio, porque el tamoxifeno aumenta el riesgo de cáncer de endometrio.",
        "+Estudio el endometrio|El tamoxifeno aumenta su riesgo.",
        "-Nada, es normal|Debe estudiarse.",
        "-Duplico la dosis|No es la conducta.",
        "-Lo atribuyo a la edad|Debe estudiarse."),
    ]),

    comunitaria: s("harrison-mujer", [
      t("A", "El Programa Nacional de Prevención de Cáncer Cervicouterino incorporó la prueba del virus del papiloma humano y la autotoma, que mejora el acceso. La vacunación escolar aumenta la cobertura. El acceso a la mamografía y a los tratamientos es desigual entre regiones. La perspectiva de género y la eliminación de barreras son claves."),
      q("A", "rmuj-com-1", "integracion", 1, "¿Qué es la autotoma de la prueba del virus del papiloma humano?", "Una muestra vaginal que la propia mujer toma, que mejora el acceso al tamizaje.",
        "+Una muestra que toma la propia mujer|Mejora el acceso al tamizaje.",
        "-Una vacuna oral|Es una forma de tomar la muestra.",
        "-Una mamografía casera|Es una forma de tomar la muestra.",
        "-Un análisis de orina|Es una muestra vaginal."),
    ]),

    integracion: s("harrison-mujer williams-mujer", [
      tab("A", "Cánceres de la mujer en otras áreas", "Área|Qué hay que saber", [
        "Infectología|Virus del papiloma humano y VIH",
        "Genética|BRCA y Lynch",
        "Endocrinología|Obesidad, terapia hormonal",
        "Obstetricia|Cáncer durante el embarazo y fertilidad",
        "Oncología|Subtipos y tratamientos dirigidos",
      ]),
      q("B", "rmuj-int-1", "integracion", 2, "¿Por qué las mujeres con VIH necesitan un tamizaje de cuello más frecuente?", "Porque la inmunosupresión favorece la persistencia del virus del papiloma y la progresión de las lesiones.",
        "+La inmunosupresión favorece la persistencia viral|Y la progresión de las lesiones.",
        "-Porque el VIH protege el cuello|No lo protege.",
        "-No lo necesitan|Lo necesitan por su riesgo.",
        "-Porque el VIH es el papiloma|Son virus distintos."),
    ], ["Intervalos de tamizaje en VIH según la guía vigente."]),

    casos: s("harrison-mujer williams-mujer", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Laura, 52 años, se palpa un nódulo duro en la mama izquierda. ¿Qué hacés?", "Examen de ambas mamas y axilas, mamografía con ecografía, biopsia con aguja gruesa si es sospechoso con receptores y HER2, estadificación y comité de tumores."),
      trib("B", "Caso 2 (ficticio). Rocío, 35 años, prueba del virus del papiloma positiva para el tipo 16. ¿Qué hacés?", "Indico colposcopia con biopsia de las zonas anormales, trato las lesiones de alto grado y le explico el seguimiento."),
      trib("C", "Caso 3 (ficticio). Marta, 61 años, obesa y diabética, con sangrado vaginal hace un mes. ¿Qué hacés?", "Es un sangrado posmenopáusico: ecografía transvaginal y biopsia de endometrio, porque es la forma típica de presentación del cáncer de endometrio."),
    ]),

    preguntas: s("robbins-mujer goodman-mujer", [
      trib("B", "¿Por qué casi todos los cánceres de cuello se originan en la zona de transformación?", "Porque allí las células son más vulnerables a la infección persistente por el virus."),
      trib("B", "¿Por qué el tamoxifeno se evita con paroxetina?", "Porque la paroxetina inhibe la enzima que lo activa y reduce su eficacia."),
      trib("C", "¿Por qué los inhibidores de la aromatasa producen osteoporosis?", "Porque reducen mucho el estrógeno, que protege el hueso."),
      trib("C", "¿Por qué la cirugía de reducción de riesgo en BRCA incluye las trompas?", "Porque muchos carcinomas serosos de ovario se originan en la trompa."),
    ]),

    bibliografia: s("williams-mujer robbins-mujer goodman-mujer harrison-mujer", [
      t("A", "El contenido sigue los tratados de ginecología, patología, farmacología y medicina interna, junto con los programas nacionales de prevención del cáncer. Edades, intervalos y esquemas se cotejan con la edición vigente."),
    ]),
  },
};
