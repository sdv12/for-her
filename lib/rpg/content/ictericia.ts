import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de ictericia neonatal. Umbrales de fototerapia y exanguinotransfusión en "verificar" (dependen de la guía y de los nomogramas).
 */

export const FARMACOS_ICTERICIA: Record<string, Farmaco> = {
  "inmunoglobulina-endovenosa": {
    id: "inmunoglobulina-endovenosa",
    nombre: "Inmunoglobulina endovenosa",
    grupo: "Inmunoglobulinas humanas; inmunomoduladores",
    diana: "Receptores Fc de los macrófagos del bazo y anticuerpos maternos unidos a los glóbulos rojos.",
    mecanismo: "Bloquea los receptores Fc de los macrófagos del sistema reticuloendotelial, lo que reduce la destrucción de los glóbulos rojos del recién nacido recubiertos por anticuerpos de la madre. Así disminuye la hemólisis y la producción de bilirrubina en la enfermedad hemolítica por incompatibilidad.",
    efectos: "Reduce la velocidad de aumento de la bilirrubina en la enfermedad hemolítica isoinmune y puede evitar una exanguinotransfusión.",
    indicaciones: "Enfermedad hemolítica del recién nacido por incompatibilidad Rh o ABO cuando la bilirrubina sigue subiendo a pesar de la fototerapia intensiva o se acerca al nivel de exanguinotransfusión, según la guía; también en otras enfermedades inmunes.",
    contraindicaciones: "Déficit de inmunoglobulina A con anticuerpos contra ella; precaución en la sobrecarga de volumen.",
    adversos: "Reacciones a la infusión, sobrecarga de volumen, hemólisis, y se describió un aumento del riesgo de enterocolitis necrotizante en recién nacidos.",
    interacciones: "Puede reducir la respuesta a vacunas a virus vivos administradas después.",
    eleccion: "Se elige como complemento de la fototerapia en la hemólisis isoinmune porque frena la destrucción de glóbulos rojos.",
    fuentes: ["aap-icn", "nelson-icn"],
    verificar: ["Dosis e indicación según la guía y los umbrales vigentes."],
  },
};

export const ICTERICIA_ORAL: PreguntaOral[] = [
  oral("ricn-or-fisio", 1, "fisiologia", "¿Por qué casi todos los recién nacidos tienen algo de ictericia?",
    "Porque producen más bilirrubina, ya que tienen más glóbulos rojos y estos viven menos. Además el hígado del recién nacido tiene poca actividad de la enzima que conjuga la bilirrubina, y hay más reabsorción intestinal de bilirrubina porque el intestino tiene pocas bacterias y el bebé evacua poco al principio. La ictericia fisiológica aparece después de las 24 horas, es leve y cede en la primera o segunda semana.",
    "ricn-or-alarma",
    "Más producción de bilirrubina|mas globulos rojos|¿Por qué producen más bilirrubina?|Tienen más glóbulos rojos y viven menos.",
    "Poca conjugación hepática|conjuga|¿Qué falla en el hígado?|Hay poca actividad de la enzima que conjuga la bilirrubina.",
    "Más reabsorción intestinal|reabsorcion intestinal|¿Qué pasa en el intestino?|Hay más reabsorción intestinal de bilirrubina.",
    "Aparece después de las 24 horas|despues de las 24 horas|¿Cuándo aparece la fisiológica?|Después de las 24 horas de vida y cede en dos semanas."),
  oral("ricn-or-alarma", 2, "manifestaciones", "¿Qué características de la ictericia neonatal son de alarma?",
    "Aparecer en las primeras 24 horas de vida, que suele indicar hemólisis. Aumentar muy rápido o llegar a valores altos para la edad en horas. Durar más de dos semanas en el nacido a término. Tener bilirrubina directa elevada, con orina oscura o materia fecal clara, que sugiere colestasis como la atresia de vías biliares. También preocupan el bebé que come mal, está somnoliento, hipotónico o con fiebre.",
    null,
    "Primeras 24 horas|primeras 24 horas|¿Qué momento de aparición es de alarma?|Aparecer en las primeras 24 horas, que sugiere hemólisis.",
    "Aumento rápido|aumentar muy rapido|¿Qué velocidad preocupa?|Que aumente muy rápido para la edad en horas.",
    "Más de dos semanas|mas de dos semanas|¿Qué duración preocupa?|Durar más de dos semanas en el nacido a término.",
    "Bilirrubina directa y acolia|materia fecal clara|¿Qué sugiere colestasis?|La bilirrubina directa alta con materia fecal clara."),
  oral("ricn-or-fototerapia", 2, "tto-no-farmacologico", "¿Cómo decide e indica la fototerapia?",
    "Mido la bilirrubina total en sangre o transcutánea y la ubico en un nomograma según las horas de vida, la edad gestacional y los factores de riesgo de neurotoxicidad, como la hemólisis, la prematurez, la sepsis o la acidosis. Si supera el umbral indico fototerapia: la luz azul transforma la bilirrubina en isómeros que se eliminan sin conjugar. Expongo la mayor superficie de piel, protejo los ojos, mantengo la lactancia y controlo la bilirrubina.",
    null,
    "Nomograma por horas de vida|nomograma;horas de vida|¿Cómo decidís?|Ubico la bilirrubina en un nomograma según las horas de vida.",
    "Factores de riesgo de neurotoxicidad|neurotoxicidad|¿Qué factores bajan el umbral?|La hemólisis, la prematurez, la sepsis o la acidosis.",
    "Luz azul transforma la bilirrubina|luz azul;isomeros|¿Cómo actúa la fototerapia?|La luz azul transforma la bilirrubina en isómeros eliminables.",
    "Proteger ojos y mantener la lactancia|protejo los ojos;lactancia|¿Qué cuidados tenés?|Protejo los ojos y mantengo la lactancia."),
  oral("ricn-or-kernicterus", 3, "comp-agudas", "¿Qué es la encefalopatía por bilirrubina?",
    "Es el daño del sistema nervioso por la bilirrubina no conjugada libre, que atraviesa la barrera hematoencefálica cuando sus niveles son muy altos, sobre todo con prematurez, acidosis, hipoalbuminemia o sepsis. Al principio el bebé está somnoliento, hipotónico y succiona mal; después aparecen hipertonía, opistótonos, llanto agudo y fiebre. El kernicterus crónico deja parálisis cerebral, sordera y alteraciones de la mirada. Es prevenible con detección y tratamiento a tiempo.",
    null,
    "Bilirrubina no conjugada libre|no conjugada libre|¿Qué la produce?|La bilirrubina no conjugada libre que entra al cerebro.",
    "Somnolencia e hipotonía al principio|hipotonico|¿Cómo empieza?|Con somnolencia, hipotonía y mala succión.",
    "Opistótonos y llanto agudo|opistotonos|¿Qué signos aparecen después?|Hipertonía, opistótonos y llanto agudo.",
    "Parálisis cerebral y sordera|sordera|¿Qué secuelas deja?|Parálisis cerebral, sordera y alteraciones de la mirada."),
  oral("ricn-or-colestasis", 2, "diferenciales", "¿Por qué hay que medir la bilirrubina directa en una ictericia prolongada?",
    "Porque una bilirrubina directa elevada indica colestasis y no se trata con fototerapia. La causa más importante es la atresia de vías biliares, que se sospecha por materia fecal clara y orina oscura, y tiene mejor pronóstico si se opera antes de los dos meses de vida. Otras causas son infecciones, hipotiroidismo, enfermedades metabólicas y genéticas. Por eso toda ictericia de más de dos semanas necesita bilirrubina total y directa.",
    null,
    "La directa alta indica colestasis|colestasis|¿Qué indica la directa elevada?|Indica colestasis, que no se trata con fototerapia.",
    "Atresia de vías biliares|atresia de vias biliares|¿Cuál es la causa más importante?|La atresia de vías biliares, que es urgente.",
    "Operar antes de los dos meses|antes de los dos meses|¿Por qué urge?|Porque tiene mejor pronóstico si se opera antes de los dos meses.",
    "Toda ictericia de más de dos semanas|mas de dos semanas|¿A quién se la medís?|A toda ictericia de más de dos semanas."),
  oral("ricn-or-lactancia", 1, "prevencion", "¿Qué relación tiene la lactancia con la ictericia?",
    "La ictericia por lactancia insuficiente aparece en los primeros días cuando el bebé come poco: hay menos evacuaciones, más reabsorción de bilirrubina y deshidratación. Se previene con lactancia frecuente, de ocho a doce veces por día, y apoyo a la madre. La ictericia por leche materna es más tardía y prolongada, benigna, y no obliga a suspender la lactancia. En ambos casos se controla al bebé y se fomenta la lactancia.",
    null,
    "Lactancia insuficiente en los primeros días|lactancia insuficiente|¿Cuándo aparece la de lactancia insuficiente?|En los primeros días, cuando el bebé come poco.",
    "Lactancia frecuente|ocho a doce veces|¿Cómo se previene?|Con lactancia frecuente, de ocho a doce veces por día.",
    "Por leche materna, tardía y benigna|benigna|¿Cómo es la ictericia por leche materna?|Más tardía y prolongada, pero benigna.",
    "No suspender la lactancia|no obliga a suspender|¿Hay que suspender la lactancia?|No, se fomenta la lactancia y se controla al bebé."),
];

export const ICTERICIA_EXPEDIENTE: ExpedienteManual = {
  id: "ictericia-neonatal",
  campaign: "ictericia-neonatal",
  resumen:
    "La ictericia neonatal es muy frecuente por la mayor producción de bilirrubina, la inmadurez hepática y la reabsorción intestinal. La fisiológica aparece después de las 24 horas y cede en dos semanas. Son alarmas la aparición en las primeras 24 horas (hemólisis), el aumento rápido, la duración mayor a dos semanas y la bilirrubina directa elevada (colestasis, atresia biliar). Se decide la fototerapia con nomogramas por horas de vida y factores de riesgo. La bilirrubina muy alta puede producir kernicterus, prevenible con detección y tratamiento a tiempo.",
  relacionados: ["embarazo", "anemia", "sepsis", "hepatitis", "biliar"],
  oral: ICTERICIA_ORAL,
  secciones: {
    definicion: s("aap-icn nelson-icn", [
      t("A", "La ictericia es la coloración amarilla de la piel y las mucosas por aumento de la bilirrubina. En el recién nacido es muy frecuente y casi siempre por bilirrubina no conjugada (indirecta). La hiperbilirrubinemia se considera significativa cuando supera los umbrales de tratamiento para las horas de vida y los factores de riesgo del bebé."),
      q("A", "ricn-def-1", "conocimiento", 1, "¿Qué tipo de bilirrubina predomina en la ictericia del recién nacido?", "La bilirrubina no conjugada o indirecta, por la inmadurez del hígado y la mayor producción.",
        "+La no conjugada o indirecta|Por la inmadurez hepática y la mayor producción.",
        "-La conjugada siempre|Eso sugiere colestasis.",
        "-Ninguna, es un colorante|Es bilirrubina.",
        "-La de la leche|No es el origen de la bilirrubina."),
    ]),

    clasificacion: s("nelson-icn", [
      tab("A", "Tipos de ictericia neonatal", "Tipo|Características|Conducta", [
        "Fisiológica|Después de 24 horas, leve, cede en dos semanas|Control y lactancia",
        "Por lactancia insuficiente|Primeros días, bebé que come poco|Apoyo a la lactancia",
        "Por leche materna|Tardía y prolongada, benigna|No suspender la lactancia",
        "Patológica|Primeras 24 horas, rápida o alta|Estudiar y tratar",
        "Colestásica|Bilirrubina directa alta, acolia|Estudio urgente",
      ]),
      q("B", "ricn-cla-1", "clinica", 2, "¿Qué sugiere una ictericia que aparece en las primeras 24 horas?", "Una causa patológica, en general hemólisis, que debe estudiarse.",
        "+Una causa patológica, en general hemólisis|Debe estudiarse siempre.",
        "-Una ictericia fisiológica normal|Aparece más tarde.",
        "-Una ictericia por leche materna|Aparece más tarde en la vida.",
        "-Nada, se espera|Es una alarma."),
    ]),

    epidemiologia: s("sap-icn", [
      t("A", "La mayoría de los recién nacidos de término y casi todos los prematuros tienen ictericia visible en la primera semana. Una minoría necesita fototerapia. El kernicterus es raro donde hay detección sistemática, pero sigue ocurriendo por altas tempranas sin control y por falta de seguimiento."),
      q("A", "ricn-epi-1", "integracion", 1, "¿Por qué siguen ocurriendo casos de kernicterus?", "Por altas tempranas sin control de la bilirrubina y falta de seguimiento.",
        "+Por altas tempranas sin control ni seguimiento|Es prevenible.",
        "-Porque no tiene tratamiento|Tiene tratamiento eficaz.",
        "-Porque es contagioso|No es contagioso.",
        "-Por la vacuna de la hepatitis B|No tiene relación."),
    ]),

    etiologia: s("nelson-icn", [
      t("A", "Aumento de la producción: hemólisis por incompatibilidad Rh o ABO, déficit de glucosa-6-fosfato deshidrogenasa, esferocitosis, cefalohematoma, policitemia. Menor conjugación: prematurez, síndrome de Gilbert, Crigler-Najjar, hipotiroidismo. Más reabsorción: lactancia insuficiente, obstrucción intestinal. Colestasis: atresia biliar, infecciones congénitas, enfermedades metabólicas. Sepsis."),
      q("B", "ricn-eti-1", "diferencial", 2, "Una madre O positivo tiene un bebé A positivo con ictericia el primer día. ¿Qué pensás?", "Una enfermedad hemolítica por incompatibilidad ABO.",
        "+Una hemólisis por incompatibilidad ABO|Es frecuente con madre O.",
        "-Una ictericia fisiológica|Aparece más tarde.",
        "-Una atresia biliar|Da bilirrubina directa y es más tardía.",
        "-Una ictericia por leche materna|Es más tardía."),
    ]),

    factores: s("aap-icn", [
      t("A", "Factores de riesgo de hiperbilirrubinemia: prematurez, hemólisis, incompatibilidad de grupo, cefalohematoma o hematomas, lactancia exclusiva con dificultades y pérdida de peso, hermano que necesitó fototerapia, ascendencia del este de Asia, hijo de madre diabética. Factores de riesgo de neurotoxicidad: prematurez, hemólisis, sepsis, acidosis, albúmina baja, inestabilidad clínica."),
      perla("B", "Un hermano que necesitó fototerapia es un factor de riesgo fuerte: anotalo y controlá la bilirrubina antes del alta."),
      q("B", "ricn-fac-1", "fisiopatologia", 2, "¿Por qué la albúmina baja aumenta el riesgo de daño neurológico?", "Porque la albúmina se une a la bilirrubina; si falta, hay más bilirrubina libre que entra al cerebro.",
        "+Hay más bilirrubina libre que entra al cerebro|La albúmina la transporta unida.",
        "-Porque la albúmina es tóxica|La albúmina no es tóxica.",
        "-No influye|Influye mucho.",
        "-Porque baja la producción de bilirrubina|No es el mecanismo."),
    ]),

    anatomia: s("nelson-icn", [
      t("A", "La ictericia avanza en sentido céfalo-caudal: primero en la cara y después en el tronco y las extremidades. Este patrón orienta pero no reemplaza la medición. La vía biliar extrahepática lleva la bilis al duodeno; en la atresia biliar está obliterada. Los ganglios basales y los núcleos del tronco son los más sensibles a la bilirrubina."),
      corr("B", "Ganglios basales", "Núcleos profundos del cerebro", "Depósito de bilirrubina no conjugada libre", "Kernicterus con movimientos anormales y parálisis cerebral"),
      q("B", "ricn-ana-1", "diagnostico", 2, "¿Alcanza con mirar hasta dónde llega la ictericia para decidir el tratamiento?", "No: el patrón céfalo-caudal orienta, pero hay que medir la bilirrubina.",
        "+No, hay que medir la bilirrubina|La inspección es imprecisa.",
        "-Sí, siempre|La inspección es imprecisa.",
        "-Sí, si hay buena luz|Aun así es imprecisa.",
        "-Solo en los prematuros|En todos hay que medir."),
    ]),

    histologia: s("robbins-icn", [
      t("A", "En el kernicterus los núcleos de los ganglios basales, el hipocampo y el tronco aparecen teñidos de amarillo con pérdida neuronal. En la atresia biliar hay proliferación de conductillos, tapones biliares y fibrosis que avanza hacia la cirrosis. En la hepatitis neonatal hay células gigantes multinucleadas."),
      q("B", "ricn-his-1", "integracion", 2, "¿Qué estructuras se tiñen de amarillo en el kernicterus?", "Los ganglios basales y los núcleos del tronco cerebral.",
        "+Los ganglios basales y núcleos del tronco|Con pérdida neuronal.",
        "-La piel solamente|El kernicterus es cerebral.",
        "-Los riñones|No es lo característico.",
        "-Los pulmones|No es lo característico."),
    ]),

    fisiologia: s("guyton-icn", [
      t("A", "La hemoglobina se degrada a biliverdina y luego a bilirrubina no conjugada, que viaja unida a la albúmina al hígado. Allí la enzima glucuroniltransferasa la conjuga, la vuelve soluble y se excreta en la bilis. En el intestino, las bacterias la transforman en urobilinógeno; la betaglucuronidasa intestinal la desconjuga y permite su reabsorción (circulación enterohepática), mayor en el recién nacido."),
      q("C", "ricn-fis-1", "fisiopatologia", 3, "¿Por qué la circulación enterohepática de bilirrubina es mayor en el recién nacido?", "Porque tiene pocas bacterias intestinales, mucha betaglucuronidasa y evacua poco al principio.",
        "+Pocas bacterias, betaglucuronidasa y pocas evacuaciones|Más bilirrubina se reabsorbe.",
        "-Porque no tiene intestino|Sí tiene intestino.",
        "-Porque elimina mucha bilis|No es el motivo.",
        "-No es mayor|Es mayor en el recién nacido."),
    ]),

    bioquimica: s("lehninger-icn", [
      t("A", "La bilirrubina no conjugada es liposoluble: atraviesa membranas y la barrera hematoencefálica, y no se elimina por la orina. La conjugada es hidrosoluble y aparece en la orina dando coluria. La fototerapia la transforma en fotoisómeros y lumirrubina, más solubles, que se eliminan por la bilis y la orina sin conjugar. El déficit de glucosa-6-fosfato deshidrogenasa vuelve frágiles a los glóbulos rojos ante el estrés oxidativo."),
      q("B", "ricn-bio-1", "fisiopatologia", 2, "¿Por qué la bilirrubina no conjugada puede dañar el cerebro?", "Porque es liposoluble y atraviesa la barrera hematoencefálica cuando está libre.",
        "+Es liposoluble y atraviesa la barrera|Cuando está libre.",
        "-Porque es hidrosoluble|Eso es la conjugada.",
        "-Porque se elimina por la orina|No se elimina así.",
        "-No puede dañarlo|Sí puede dañarlo."),
    ]),

    "fp-molecular": s("nelson-icn", [
      cad("A", "Enfermedad hemolítica isoinmune", "Sensibilización|Madre produce anticuerpos contra el grupo del bebé|Rh o ABO.", "Pasaje|Anticuerpos IgG cruzan la placenta|Llegan al feto.", "Hemólisis|Destrucción de glóbulos rojos|Anemia.", "Bilirrubina|Mucha producción|Ictericia temprana.", "Grave|Hidrops fetal en Rh|Prevenible con inmunoglobulina anti-D."),
      q("C", "ricn-fpm-1", "terapeutica", 3, "¿Cómo se previene la enfermedad hemolítica por Rh?", "Dando inmunoglobulina anti-D a la madre Rh negativa no sensibilizada en el embarazo y tras el parto de un bebé Rh positivo.",
        "+Con inmunoglobulina anti-D a la madre Rh negativa|En el embarazo y tras el parto.",
        "-Con antibióticos al bebé|No previenen la hemólisis.",
        "-Con fototerapia en el embarazo|No es la prevención.",
        "-No se puede prevenir|Es prevenible."),
    ], ["Momentos de administración de la inmunoglobulina anti-D según la guía vigente."]),

    "fp-sistemica": s("aap-icn", [
      cad("A", "De la ictericia al daño", "Producción alta|Hemólisis o inmadurez|Sube la bilirrubina.", "Transporte|La albúmina la une|Protección.", "Saturación|Bilirrubina libre|Riesgo.", "Barrera|Más permeable con acidosis y sepsis|Entra al cerebro.", "Daño|Encefalopatía aguda|Kernicterus crónico."),
      q("B", "ricn-fps-1", "clinica", 2, "¿Por qué la sepsis aumenta el riesgo de daño por bilirrubina?", "Porque aumenta la permeabilidad de la barrera hematoencefálica y altera la unión a la albúmina.",
        "+Aumenta la permeabilidad de la barrera|Y altera la unión a la albúmina.",
        "-Porque baja la bilirrubina|La sepsis no la baja.",
        "-No influye|Es un factor de riesgo.",
        "-Porque produce ictericia sin bilirrubina|No es posible."),
    ]),

    "anatomia-patologica": s("robbins-icn", [
      t("A", "Hemólisis isoinmune grave: hepatoesplenomegalia, eritropoyesis extramedular, hidrops con edema generalizado. Atresia biliar: vía biliar extrahepática fibrosada, con progresión a cirrosis biliar si no se opera. Kernicterus: tinción amarilla y necrosis neuronal en ganglios basales."),
      q("B", "ricn-ap-1", "clinica", 2, "¿Qué es el hidrops fetal en la enfermedad por Rh?", "Un edema generalizado del feto por anemia grave e insuficiencia cardíaca.",
        "+Edema generalizado por anemia grave|Con insuficiencia cardíaca fetal.",
        "-Una ictericia leve|Es mucho más grave.",
        "-Una infección de la piel|Es un edema fetal por anemia.",
        "-Un tumor hepático|Es un edema fetal por anemia."),
    ]),

    manifestaciones: s("nelson-icn", [
      t("A", "Coloración amarilla de la piel y las escleras, primero en la cara. En la hemólisis: palidez, hepatoesplenomegalia. En la colestasis: materia fecal clara o blanca, orina oscura, hepatomegalia. Señales de encefalopatía: somnolencia, hipotonía, mala succión, luego hipertonía, opistótonos, llanto agudo. Pérdida de peso excesiva si hay lactancia insuficiente."),
      q("A", "ricn-man-1", "clinica", 1, "¿Qué color de materia fecal en un recién nacido con ictericia es una alarma?", "La materia fecal clara, blanca o color masilla, que sugiere colestasis.",
        "+La clara, blanca o color masilla|Sugiere colestasis.",
        "-La amarilla mostaza|Es normal en la lactancia.",
        "-La verdosa de transición|Es habitual en los primeros días.",
        "-El meconio el primer día|Es normal al nacer."),
    ]),

    semiologia: s("nelson-icn sap-icn", [
      t("A", "Evaluar la ictericia con buena luz natural presionando la piel, el estado general, la hidratación y el peso, la succión y el tono, la hepatoesplenomegalia, los hematomas y el cefalohematoma, el color de la materia fecal y la orina. Revisar el grupo y factor de la madre y del bebé, la edad gestacional y los antecedentes familiares."),
      q("A", "ricn-sem-1", "clinica", 1, "¿Qué dato del bebé tenés que controlar para evaluar la lactancia?", "El peso y su descenso respecto del nacimiento, junto con la diuresis y las deposiciones.",
        "+El peso, la diuresis y las deposiciones|Reflejan si come lo suficiente.",
        "-El perímetro del brazo de la madre|No evalúa la lactancia del bebé.",
        "-El color del pelo|No tiene relación.",
        "-La talla del padre|No tiene relación."),
    ]),

    diagnostico: s("aap-icn", [
      cad("A", "Ante un recién nacido con ictericia", "Medir|Bilirrubina transcutánea o sérica|Siempre.", "Ubicar|Nomograma por horas de vida|Umbral de tratamiento.", "Riesgo|Edad gestacional, hemólisis, sepsis|Ajusta el umbral.", "Causa|Grupo, Coombs, hematocrito, reticulocitos|Hemólisis.", "Directa|Si dura más de dos semanas o hay acolia|Colestasis."),
      q("B", "ricn-dx-1", "diagnostico", 2, "¿Qué estudio confirma una hemólisis isoinmune?", "La prueba de Coombs directa positiva en el bebé, junto con el grupo de la madre y del hijo.",
        "+La prueba de Coombs directa positiva|Con el grupo de madre e hijo.",
        "-La glucemia|No confirma hemólisis.",
        "-La radiografía de tórax|No confirma hemólisis.",
        "-El hisopado nasal|No confirma hemólisis."),
    ]),

    criterios: s("aap-icn", [
      t("A", "Las guías usan curvas de bilirrubina total según las horas de vida y la edad gestacional, con o sin factores de riesgo de neurotoxicidad, para definir los umbrales de fototerapia, de fototerapia intensiva y de exanguinotransfusión. Antes del alta se mide la bilirrubina a todos los recién nacidos y se programa el control según el riesgo."),
      q("B", "ricn-cri-1", "terapeutica", 2, "¿Por qué los umbrales de fototerapia se expresan en horas de vida?", "Porque la bilirrubina normal cambia mucho en los primeros días y un mismo valor tiene distinto significado según la edad.",
        "+Porque el valor normal cambia hora a hora|Un mismo valor significa distinto.",
        "-Porque el bebé no tiene días|No es el motivo.",
        "-Por costumbre sin motivo|Tiene un motivo fisiológico.",
        "-No se expresan así|Se expresan en horas de vida."),
    ], ["Umbrales según las curvas de la guía vigente."]),

    laboratorio: s("aap-icn", [
      t("A", "Bilirrubina total y directa, grupo y factor del bebé y de la madre, prueba de Coombs directa, hematocrito, reticulocitos, frotis, glucosa-6-fosfato deshidrogenasa según el contexto, albúmina. En la colestasis: hepatograma, coagulación, función tiroidea, serologías, cultivos, estudios metabólicos. En la sepsis: hemograma y hemocultivos."),
      q("B", "ricn-lab-1", "diagnostico", 2, "¿Cuándo es significativa la bilirrubina directa en el recién nacido?", "Cuando supera el umbral fijado por la guía o una proporción de la total, lo que indica colestasis.",
        "+Cuando supera el umbral de la guía|Indica colestasis.",
        "-Nunca es significativa|Puede indicar enfermedad grave.",
        "-Solo si el bebé llora|No es el criterio.",
        "-Siempre que haya ictericia|No siempre es directa."),
    ], ["Umbral de bilirrubina directa según la guía vigente."]),

    imagenes: s("nelson-icn", [
      t("A", "La ecografía abdominal en la colestasis evalúa la vesícula y la vía biliar; el signo del cordón triangular sugiere atresia biliar. La gammagrafía hepatobiliar muestra si la bilis llega al intestino. La ecografía cerebral o la resonancia evalúan el daño en el kernicterus. El diagnóstico definitivo de atresia suele requerir colangiografía."),
      q("B", "ricn-img-1", "diagnostico", 2, "¿Qué estudio inicial pedís en un lactante con colestasis?", "Una ecografía abdominal para evaluar la vesícula y la vía biliar.",
        "+Una ecografía abdominal|Evalúa la vesícula y la vía biliar.",
        "-Una radiografía de cráneo|No evalúa la colestasis.",
        "-Una espirometría|No corresponde.",
        "-Un electrocardiograma|No evalúa la colestasis."),
    ]),

    diferenciales: s("nelson-icn", [
      t("A", "Ictericia fisiológica, por lactancia insuficiente o por leche materna; hemólisis isoinmune o por defectos de los glóbulos rojos; cefalohematoma; policitemia; sepsis; hipotiroidismo congénito; atresia biliar; hepatitis neonatal; infecciones congénitas; galactosemia; síndromes de Gilbert y Crigler-Najjar."),
      q("B", "ricn-dif-1", "diferencial", 2, "¿Qué enfermedad endocrina puede causar ictericia prolongada en el recién nacido?", "El hipotiroidismo congénito, que se detecta con la pesquisa neonatal.",
        "+El hipotiroidismo congénito|Se detecta con la pesquisa neonatal.",
        "-La diabetes tipo 2|No es lo típico en el recién nacido.",
        "-El hipertiroidismo del adulto|No es el contexto.",
        "-La gota|No tiene relación."),
    ]),

    "tto-no-farmacologico": s("aap-icn sap-icn", [
      t("A", "Apoyo a la lactancia frecuente, fototerapia según los umbrales con máxima superficie expuesta y ojos protegidos, fototerapia intensiva si la bilirrubina se acerca al nivel de exanguinotransfusión, hidratación si hay deshidratación, exanguinotransfusión en casos graves o con signos de encefalopatía. No se recomienda exponer al bebé al sol ni dar agua o suero glucosado."),
      q("A", "ricn-tnf-1", "terapeutica", 1, "¿Se recomienda poner al bebé al sol para tratar la ictericia?", "No: no es eficaz ni seguro; se usa fototerapia controlada si está indicada.",
        "+No, se usa fototerapia controlada|El sol no es eficaz ni seguro.",
        "-Sí, todo el día|Puede quemar y enfriar al bebé.",
        "-Sí, desnudo en la ventana|No es seguro para el bebé.",
        "-Sí, en lugar de medir|Hay que medir la bilirrubina."),
    ]),

    "tto-farmacologico": s("aap-icn nelson-icn", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Bilirrubina sobre el umbral|Fototerapia|Con lactancia",
        "Cerca del umbral de recambio|Fototerapia intensiva|Controles frecuentes",
        "Hemólisis isoinmune refractaria|Inmunoglobulina endovenosa|Según la guía",
        "Sobre el umbral o con encefalopatía|Exanguinotransfusión|En centro especializado",
        "Prevención de la enfermedad Rh|Inmunoglobulina anti-D a la madre|En el embarazo y posparto",
      ]),
      far("A", "inmunoglobulina-endovenosa"),
      q("A", "ricn-tf-1", "terapeutica", 1, "¿Cuál es el tratamiento principal de la hiperbilirrubinemia no conjugada?", "La fototerapia, indicada según los umbrales por horas de vida.",
        "+La fototerapia|Según los umbrales por horas de vida.",
        "-Los antibióticos siempre|Solo si hay infección.",
        "-El suero glucosado oral|No baja la bilirrubina.",
        "-Suspender la lactancia siempre|No es necesario."),
      q("B", "ricn-tf-2", "terapeutica", 2, "¿Cuándo se indica una exanguinotransfusión?", "Cuando la bilirrubina supera el umbral de recambio a pesar de la fototerapia intensiva, o hay signos de encefalopatía.",
        "+Sobre el umbral o con encefalopatía|A pesar de la fototerapia intensiva.",
        "-En toda ictericia|Es un procedimiento reservado.",
        "-Nunca|Está indicada en casos graves.",
        "-Solo en la colestasis|No es el tratamiento de la colestasis."),
      q("C", "ricn-tf-3", "terapeutica", 3, "¿Por qué la fototerapia no sirve en la colestasis?", "Porque actúa sobre la bilirrubina no conjugada; en la colestasis el problema es la excreción de la conjugada.",
        "+Porque actúa sobre la no conjugada|En la colestasis falla la excreción.",
        "-Porque es demasiado fuerte|No es el motivo.",
        "-Sí sirve igual|No trata la colestasis.",
        "-Porque produce anemia|No es el motivo."),
    ], ["Umbrales, dosis de inmunoglobulina y técnica de exanguinotransfusión según la guía vigente."]),

    mecanismos: s("lehninger-icn nelson-icn", [
      t("A", "Fototerapia: la luz azul verdosa transforma la bilirrubina en fotoisómeros y lumirrubina hidrosolubles. Inmunoglobulina endovenosa: bloquea los receptores Fc y reduce la hemólisis. Exanguinotransfusión: retira bilirrubina y anticuerpos y corrige la anemia. Inmunoglobulina anti-D: elimina los glóbulos rojos Rh positivos fetales en la circulación materna antes de que la madre se sensibilice."),
      q("B", "ricn-mec-1", "terapeutica", 2, "¿Qué color de luz usa la fototerapia?", "Luz azul o azul verdosa, que es la que mejor absorbe la bilirrubina.",
        "+Luz azul o azul verdosa|Es la que mejor absorbe la bilirrubina.",
        "-Luz ultravioleta fuerte|Es dañina y no es la usada.",
        "-Luz infrarroja|No es la usada.",
        "-Cualquier luz de la casa|No tiene la longitud de onda útil."),
    ]),

    indicaciones: s("aap-icn", [
      t("A", "Fototerapia: bilirrubina sobre el umbral para horas de vida y riesgo. Fototerapia intensiva: cerca del umbral de recambio o aumento rápido. Inmunoglobulina: hemólisis isoinmune que no responde. Exanguinotransfusión: sobre el umbral o signos de encefalopatía. Estudio urgente: bilirrubina directa elevada o acolia."),
      q("A", "ricn-ind-1", "terapeutica", 1, "¿Qué hacés con un bebé de tres semanas con ictericia y materia fecal blanca?", "Pido bilirrubina total y directa y lo derivo para estudio urgente de colestasis.",
        "+Bilirrubina directa y estudio urgente|Puede ser una atresia biliar.",
        "-Fototerapia en casa|No trata la colestasis.",
        "-Esperar hasta los seis meses|Es demasiado tarde.",
        "-Darle agua|No es el tratamiento."),
    ]),

    adversos: s("nelson-icn", [
      t("A", "Fototerapia: pérdida de agua, separación de la madre si no se organiza bien, hipertermia, rash, síndrome del bebé bronceado si hay colestasis, daño ocular sin protección. Inmunoglobulina: sobrecarga, reacciones, posible enterocolitis. Exanguinotransfusión: infecciones, trombosis, alteraciones electrolíticas, arritmias, muerte rara."),
      q("B", "ricn-adv-1", "terapeutica", 2, "¿Por qué se protegen los ojos durante la fototerapia?", "Para evitar el daño de la retina por la luz intensa.",
        "+Para evitar el daño de la retina|Por la luz intensa.",
        "-Para que duerma más|No es el motivo principal.",
        "-Para que no vea a la madre|No es el motivo.",
        "-No hace falta|Es necesario proteger los ojos."),
    ]),

    "comp-agudas": s("aap-icn", [
      t("A", "Encefalopatía aguda por bilirrubina, deshidratación y pérdida de peso, anemia grave por hemólisis, sepsis asociada, hidrops fetal en la enfermedad Rh grave, complicaciones de la exanguinotransfusión."),
      q("C", "ricn-ca-1", "clinica", 3, "Un bebé con bilirrubina muy alta está somnoliento, succiona mal y tiene hipotonía. ¿Qué pensás y qué hacés?", "Una encefalopatía aguda por bilirrubina: fototerapia intensiva inmediata y preparar la exanguinotransfusión.",
        "+Encefalopatía aguda: fototerapia y exanguinotransfusión|Es una urgencia.",
        "-Un bebé cansado normal|Son signos de alarma.",
        "-Darle el alta|Es una urgencia.",
        "-Esperar al control de la semana|Es una urgencia."),
    ]),

    "comp-cronicas": s("nelson-icn", [
      t("A", "Kernicterus crónico con parálisis cerebral discinética, sordera neurosensorial, parálisis de la mirada hacia arriba, displasia del esmalte dental, déficit intelectual variable. La atresia biliar no tratada lleva a cirrosis y requiere trasplante. La anemia tardía puede aparecer tras la enfermedad hemolítica."),
      q("B", "ricn-cc-1", "integracion", 2, "¿Qué estudio hay que hacer a un bebé que tuvo bilirrubina muy alta?", "Una evaluación auditiva, porque la bilirrubina puede causar sordera.",
        "+Una evaluación auditiva|Puede causar sordera.",
        "-Una endoscopia|No corresponde.",
        "-Una espirometría|No corresponde.",
        "-Ninguno|Debe evaluarse la audición."),
    ]),

    pronostico: s("nelson-icn", [
      t("A", "La gran mayoría de las ictericias neonatales son benignas y se resuelven sin secuelas. El kernicterus es raro y prevenible. La atresia biliar operada antes de los dos meses tiene mejor pronóstico, aunque muchos necesitan trasplante después. La enfermedad hemolítica bien manejada tiene buen pronóstico."),
      q("A", "ricn-pro-1", "clinica", 1, "¿Cuál es el pronóstico de la mayoría de las ictericias neonatales?", "Muy bueno: son benignas y se resuelven sin secuelas.",
        "+Muy bueno, se resuelven sin secuelas|La mayoría son benignas.",
        "-Siempre dejan secuelas|La mayoría no deja secuelas.",
        "-Siempre requieren trasplante|Solo algunas colestasis lo requieren.",
        "-Siempre son mortales|Casi todas son benignas."),
    ]),

    prevencion: s("aap-icn sap-icn", [
      t("A", "Grupo y factor en el embarazo e inmunoglobulina anti-D a la madre Rh negativa; apoyo a la lactancia frecuente; medición de la bilirrubina antes del alta; control programado a las 24 a 72 horas del alta según el riesgo; educación a los padres sobre los signos de alarma; tarjeta de color de materia fecal para detectar la acolia."),
      q("A", "ricn-pre-1", "integracion", 1, "¿Para qué sirve la tarjeta de colores de materia fecal?", "Para que los padres detecten la materia fecal clara, que sugiere atresia biliar.",
        "+Para detectar la materia fecal clara|Sugiere atresia biliar.",
        "-Para elegir la leche|No es su función.",
        "-Para medir la fiebre|No es su función.",
        "-Para el control del peso|No es su función."),
    ]),

    seguimiento: s("aap-icn", [
      t("A", "Control clínico y de bilirrubina en los días posteriores al alta según el riesgo, control del peso y de la lactancia, bilirrubina directa si persiste más de dos semanas, hemoglobina en semanas si hubo hemólisis, evaluación auditiva y del neurodesarrollo si la bilirrubina fue muy alta."),
      q("B", "ricn-seg-1", "clinica", 2, "¿Cuándo se controla a un recién nacido dado de alta a las 36 horas?", "En los días siguientes, según su riesgo, para medir la bilirrubina y evaluar la lactancia.",
        "+En los días siguientes según el riesgo|La bilirrubina sube después del alta.",
        "-Al mes|Es demasiado tarde.",
        "-No hace falta|La bilirrubina puede subir.",
        "-Al año|Es demasiado tarde."),
    ]),

    comunitaria: s("sap-icn", [
      t("A", "Las altas tempranas exigen un sistema de seguimiento organizado para no perder recién nacidos con bilirrubina en aumento. La educación de las familias, la pesquisa neonatal y el acceso a la fototerapia son claves. La inmunoprofilaxis anti-D redujo mucho la enfermedad hemolítica por Rh."),
      q("A", "ricn-com-1", "integracion", 1, "¿Qué redujo mucho la enfermedad hemolítica por Rh?", "La inmunoprofilaxis con inmunoglobulina anti-D en las madres Rh negativas.",
        "+La inmunoprofilaxis anti-D|En las madres Rh negativas.",
        "-La fototerapia en el embarazo|No es la causa.",
        "-Los antibióticos|No previenen la sensibilización.",
        "-Nada|Hubo una gran reducción."),
    ]),

    integracion: s("nelson-icn", [
      tab("A", "Ictericia neonatal en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Grupo y factor, anti-D",
        "Hematología|Hemólisis, G6PD, esferocitosis",
        "Endocrinología|Hipotiroidismo congénito",
        "Cirugía|Atresia biliar y operación de Kasai",
        "Infectología|Sepsis e infecciones congénitas",
      ]),
      q("B", "ricn-int-1", "integracion", 2, "¿Qué cirugía se hace en la atresia biliar?", "La portoenterostomía de Kasai, idealmente antes de los dos meses.",
        "+La portoenterostomía de Kasai|Idealmente antes de los dos meses.",
        "-Una apendicectomía|No corresponde.",
        "-Una amigdalectomía|No corresponde.",
        "-Ninguna|Requiere cirugía."),
    ]),

    casos: s("aap-icn sap-icn", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Thiago, 18 horas de vida, ya está amarillo. Madre O positivo. ¿Qué hacés?", "Es una alarma: mido bilirrubina, grupo y Coombs, hematocrito y reticulocitos, ubico el valor en el nomograma con riesgo de hemólisis e indico fototerapia según el umbral."),
      trib("B", "Caso 2 (ficticio). Emma, cuatro días, lactancia exclusiva, perdió mucho peso y está amarilla. ¿Qué hacés?", "Mido bilirrubina, evalúo la hidratación y la lactancia, apoyo a la madre con tomas frecuentes, indico fototerapia si corresponde y controlo de cerca."),
      trib("C", "Caso 3 (ficticio). Benjamín, cinco semanas, sigue amarillo y tiene materia fecal blanca. ¿Qué hacés?", "Pido bilirrubina total y directa, hepatograma y ecografía, y derivo con urgencia para descartar atresia biliar, que tiene mejor pronóstico si se opera temprano."),
    ]),

    preguntas: s("guyton-icn lehninger-icn", [
      trib("B", "¿Por qué la ictericia avanza de la cabeza a los pies?", "Por la distribución de la bilirrubina en la piel a medida que sube su nivel."),
      trib("B", "¿Por qué no se da agua o suero glucosado a los bebés con ictericia?", "Porque no bajan la bilirrubina y pueden desplazar la lactancia."),
      trib("C", "¿Por qué la incompatibilidad ABO puede ocurrir en el primer embarazo?", "Porque las madres O tienen anticuerpos naturales IgG contra A y B."),
      trib("C", "¿Por qué el síndrome del bebé bronceado aparece con colestasis?", "Porque los fotoproductos se acumulan cuando la excreción biliar está alterada."),
    ]),

    bibliografia: s("aap-icn sap-icn nelson-icn guyton-icn lehninger-icn robbins-icn", [
      t("A", "El contenido sigue las guías de la Academia Americana de Pediatría y de la Sociedad Argentina de Pediatría sobre hiperbilirrubinemia neonatal y los tratados de pediatría, fisiología, bioquímica y patología. Los umbrales se cotejan con las curvas vigentes."),
    ]),
  },
};
