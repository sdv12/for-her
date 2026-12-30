import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de cáncer colorrectal. Edades de tamizaje, intervalos y esquemas en "verificar".
 */

export const FARMACOS_COLORRECTAL: Record<string, Farmaco> = {
  fluoropirimidinas: {
    id: "fluoropirimidinas",
    nombre: "Fluoropirimidinas (5-fluorouracilo, capecitabina) en esquemas con oxaliplatino",
    grupo: "Quimioterapia antimetabolito; análogos de pirimidinas",
    diana: "Timidilato sintasa y síntesis de ADN y ARN de las células que se dividen.",
    mecanismo: "El 5-fluorouracilo se transforma en metabolitos que inhiben la timidilato sintasa y se incorporan al ARN y al ADN, lo que impide la división de las células tumorales. La capecitabina es una forma oral que se convierte en 5-fluorouracilo dentro del organismo. El oxaliplatino, con el que se combinan, forma puentes en el ADN y potencia el efecto.",
    efectos: "Reducen la recaída después de la cirugía del cáncer de colon con ganglios positivos y prolongan la vida en la enfermedad avanzada.",
    indicaciones: "Tratamiento adyuvante del cáncer de colon estadio III y algunos estadio II de alto riesgo, quimiorradioterapia del cáncer de recto, enfermedad metastásica, según el comité de tumores.",
    contraindicaciones: "Déficit de la enzima que degrada el 5-fluorouracilo (dihidropirimidina deshidrogenasa), embarazo, citopenias graves, insuficiencia renal grave para la capecitabina.",
    adversos: "Mucositis, diarrea, neutropenia, síndrome mano-pie con la capecitabina, vasoespasmo coronario; el oxaliplatino da neuropatía periférica sensitiva agravada por el frío.",
    interacciones: "Aumentan el efecto de la warfarina, con riesgo de sangrado; requieren control de la coagulación.",
    eleccion: "Se eligen porque son la base de la quimioterapia del cáncer colorrectal y su combinación con oxaliplatino reduce la recaída tras la cirugía.",
    fuentes: ["nccn-ccr", "harrison-ccr"],
    verificar: ["Esquemas, duración y estudio del déficit enzimático según la guía vigente."],
  },
};

export const COLORRECTAL_ORAL: PreguntaOral[] = [
  oral("rccr-or-tamizaje", 1, "prevencion", "¿Cómo se rastrea el cáncer colorrectal en la población de riesgo promedio?",
    "Se ofrece a partir de la edad que fija la guía nacional, en personas sin síntomas ni antecedentes. La prueba inicial más usada en la Argentina es la sangre oculta en materia fecal inmunoquímica, que se repite periódicamente. Si es positiva, se hace una colonoscopia, que permite ver y extirpar los pólipos. La colonoscopia también puede ser la prueba inicial. El rastreo reduce la mortalidad porque detecta y extirpa lesiones antes de que se vuelvan cáncer.",
    "rccr-or-riesgo",
    "Edad que fija la guía|edad que fija la guia|¿Desde cuándo se rastrea?|Desde la edad que fija la guía nacional en personas sin síntomas.",
    "Sangre oculta inmunoquímica|sangre oculta|¿Qué prueba inicial se usa?|La sangre oculta en materia fecal inmunoquímica.",
    "Colonoscopia si es positiva|colonoscopia|¿Qué hacés si es positiva?|Una colonoscopia, que permite ver y extirpar pólipos.",
    "Reduce la mortalidad|reduce la mortalidad|¿Por qué sirve el rastreo?|Reduce la mortalidad al extirpar lesiones previas al cáncer."),
  oral("rccr-or-riesgo", 2, "factores", "¿Quiénes tienen riesgo aumentado y cómo se los controla?",
    "Tienen riesgo aumentado las personas con familiares de primer grado con cáncer colorrectal o pólipos avanzados, las que tienen enfermedad inflamatoria intestinal de larga evolución, antecedentes personales de pólipos o cáncer, y los síndromes hereditarios como el de Lynch o la poliposis adenomatosa familiar. En ellos el control se hace con colonoscopia, empieza antes y se repite con más frecuencia, y en los hereditarios se ofrece asesoramiento genético.",
    null,
    "Familiares de primer grado|primer grado|¿Qué antecedente familiar importa?|Familiares de primer grado con cáncer o pólipos avanzados.",
    "Enfermedad inflamatoria intestinal|enfermedad inflamatoria intestinal|¿Qué enfermedad digestiva aumenta el riesgo?|La enfermedad inflamatoria intestinal de larga evolución.",
    "Síndrome de Lynch y poliposis|lynch|¿Qué síndromes hereditarios conocés?|El síndrome de Lynch y la poliposis adenomatosa familiar.",
    "Colonoscopia más temprana y frecuente|empieza antes|¿Cómo se controlan?|Con colonoscopia que empieza antes y se repite más seguido."),
  oral("rccr-or-alarma", 1, "manifestaciones", "¿Qué síntomas obligan a estudiar el colon?",
    "Sangrado rectal, sobre todo en mayores o con cambios del ritmo intestinal; cambio persistente del hábito evacuatorio; anemia ferropénica sin causa clara, en especial en varones y mujeres posmenopáusicas; pérdida de peso; dolor abdominal persistente; masa abdominal o rectal; tenesmo. El colon derecho suele dar anemia y el izquierdo, cambios del ritmo y obstrucción. Ante estos síntomas no se hace tamizaje sino una colonoscopia diagnóstica.",
    null,
    "Sangrado rectal|sangrado rectal|¿Qué síntoma digestivo es una alarma?|El sangrado rectal, sobre todo con cambios del ritmo.",
    "Anemia ferropénica sin causa|anemia ferropenica|¿Qué hallazgo de laboratorio obliga a estudiar?|La anemia ferropénica sin causa clara.",
    "Colon derecho da anemia|colon derecho|¿Qué da el colon derecho?|Suele dar anemia más que obstrucción.",
    "Colonoscopia diagnóstica|colonoscopia diagnostica|¿Qué estudio pedís con síntomas?|Una colonoscopia diagnóstica, no un tamizaje."),
  oral("rccr-or-estadif", 2, "diagnostico", "¿Cómo estadifica un cáncer colorrectal confirmado?",
    "Con la biopsia confirmada pido tomografía de tórax, abdomen y pelvis para buscar metástasis, sobre todo hepáticas y pulmonares. En el cáncer de recto agrego resonancia de pelvis para ver la profundidad y los ganglios, porque define si hace falta quimiorradioterapia antes de operar. Pido el antígeno carcinoembrionario como valor basal para el seguimiento, y la colonoscopia completa para buscar otras lesiones. Se usa el sistema TNM.",
    null,
    "Tomografía de tórax, abdomen y pelvis|tomografia|¿Qué imagen pedís?|Tomografía de tórax, abdomen y pelvis.",
    "Resonancia en el recto|resonancia de pelvis|¿Qué agregás en el recto?|Resonancia de pelvis para ver profundidad y ganglios.",
    "Antígeno carcinoembrionario basal|antigeno carcinoembrionario|¿Qué marcador pedís?|El antígeno carcinoembrionario como valor basal.",
    "Sistema TNM|tnm|¿Qué sistema de estadificación se usa?|El sistema TNM de tumor, ganglios y metástasis."),
  oral("rccr-or-secuencia", 3, "fp-molecular", "¿Qué es la secuencia adenoma-carcinoma?",
    "Es el proceso por el cual la mucosa normal se transforma en adenoma y luego en carcinoma por la acumulación de mutaciones durante años. Suele empezar con la pérdida del gen APC, sigue con mutaciones de KRAS y termina con la pérdida de p53. Otra vía es la inestabilidad de microsatélites, por fallas en la reparación del ADN, típica del síndrome de Lynch. Como lleva años, extirpar los pólipos en la colonoscopia previene el cáncer.",
    null,
    "Mucosa a adenoma y carcinoma|adenoma;carcinoma|¿Qué describe la secuencia?|El paso de mucosa normal a adenoma y luego a carcinoma.",
    "Empieza con APC|apc|¿Con qué gen suele empezar?|Suele empezar con la pérdida del gen APC.",
    "Inestabilidad de microsatélites|inestabilidad de microsatelites|¿Qué otra vía existe?|La inestabilidad de microsatélites del síndrome de Lynch.",
    "Extirpar pólipos previene|extirpar los polipos|¿Por qué importa para la prevención?|Porque lleva años y extirpar pólipos previene el cáncer."),
  oral("rccr-or-obstruccion", 2, "comp-agudas", "¿Cómo se presenta y maneja un cáncer de colon que obstruye?",
    "Se presenta con dolor cólico, distensión, vómitos y falta de eliminación de gases y materia fecal, más frecuente en el colon izquierdo. Pido tomografía para confirmar la causa y buscar perforación. Hago reposición, sonda nasogástrica y analgesia. La resolución es quirúrgica, con resección y muchas veces colostomía, o con colocación de un stent como puente a la cirugía. Si la válvula ileocecal es competente, el ciego puede dilatarse mucho y perforarse.",
    null,
    "Dolor cólico y distensión|distension|¿Cómo se presenta?|Con dolor cólico, distensión, vómitos y falta de gases.",
    "Tomografía para confirmar|tomografia|¿Qué estudio pedís?|Una tomografía para confirmar la causa y buscar perforación.",
    "Cirugía o stent|stent|¿Cómo se resuelve?|Con cirugía, a veces con colostomía, o con un stent como puente.",
    "Riesgo de perforación del ciego|perforarse|¿Qué complicación temés?|Que el ciego se dilate mucho y se perfore."),
];

export const COLORRECTAL_EXPEDIENTE: ExpedienteManual = {
  id: "cancer-colorrectal",
  campaign: "cancer-colorrectal",
  resumen:
    "Cáncer frecuente que surge en su mayoría de pólipos adenomatosos por acumulación de mutaciones durante años, lo que permite prevenirlo con rastreo. En la población de riesgo promedio se rastrea con sangre oculta inmunoquímica y colonoscopia si es positiva; los grupos de alto riesgo (familiares, enfermedad inflamatoria intestinal, Lynch, poliposis) se controlan con colonoscopia más temprana. El sangrado rectal, el cambio del ritmo y la anemia ferropénica obligan a estudiar. Se estadifica con TNM y se trata con cirugía y quimioterapia según el estadio.",
  relacionados: ["anemia", "abdomen", "onco", "consumo-alcohol", "ulcera"],
  oral: COLORRECTAL_ORAL,
  secciones: {
    definicion: s("harrison-ccr inc-ccr", [
      t("A", "El cáncer colorrectal es el tumor maligno del colon o del recto, en su gran mayoría un adenocarcinoma originado en pólipos adenomatosos. Es uno de los cánceres más frecuentes y de los que más muertes producen, pero también uno de los más prevenibles, porque la lesión previa tarda años en transformarse y puede detectarse y extirparse."),
      q("A", "rccr-def-1", "conocimiento", 1, "¿Por qué el cáncer colorrectal es tan prevenible?", "Porque surge de pólipos que tardan años en transformarse y pueden extirparse en la colonoscopia.",
        "+Porque surge de pólipos que tardan años|Y pueden extirparse a tiempo.",
        "-Porque no existe en adultos|Es muy frecuente en adultos.",
        "-Porque se cura siempre solo|No se cura solo en absoluto.",
        "-Porque es contagioso|No es una enfermedad contagiosa."),
    ]),

    clasificacion: s("robbins-ccr", [
      tab("A", "Pólipos y tumores", "Tipo|Riesgo|Nota", [
        "Pólipo hiperplásico pequeño|Muy bajo|Frecuente en el recto",
        "Adenoma tubular|Bajo a moderado|Según tamaño y displasia",
        "Adenoma velloso|Mayor|Más displasia",
        "Lesión serrada sésil|Moderado|Vía serrada",
        "Adenocarcinoma|Maligno|Se estadifica con TNM",
      ]),
      q("B", "rccr-cla-1", "integracion", 2, "¿Qué tipo de adenoma tiene más riesgo de transformarse?", "El velloso, sobre todo si es grande y con displasia de alto grado.",
        "+El velloso grande con displasia alta|Tiene el mayor riesgo.",
        "-El hiperplásico pequeño del recto|Tiene riesgo muy bajo.",
        "-Todos tienen riesgo nulo|Tienen riesgo variable.",
        "-El tubular de dos milímetros|Tiene riesgo bajo."),
    ]),

    epidemiologia: s("inc-ccr", [
      t("A", "En la Argentina el cáncer colorrectal está entre los más frecuentes en ambos sexos y es una de las principales causas de muerte por cáncer. Su incidencia aumenta con la edad y crece en adultos más jóvenes. El Programa Nacional de Prevención y Detección Temprana del Cáncer Colorrectal promueve el rastreo con sangre oculta inmunoquímica."),
      q("A", "rccr-epi-1", "integracion", 1, "¿Qué programa promueve el rastreo del cáncer colorrectal en la Argentina?", "El Programa Nacional de Prevención y Detección Temprana del Cáncer Colorrectal.",
        "+El programa nacional de prevención colorrectal|Promueve la sangre oculta inmunoquímica.",
        "-Ninguno|Existe un programa nacional.",
        "-Solo programas privados|Hay un programa público.",
        "-El programa de vacunación|No rastrea el cáncer."),
    ]),

    etiologia: s("robbins-ccr", [
      t("A", "La mayoría son esporádicos por acumulación de mutaciones. Una parte se asocia a síndromes hereditarios: síndrome de Lynch (fallas en la reparación del ADN), poliposis adenomatosa familiar (gen APC), poliposis asociada a MUTYH. La enfermedad inflamatoria intestinal de larga evolución aumenta el riesgo por la inflamación crónica."),
      q("B", "rccr-eti-1", "integracion", 2, "¿Qué falla molecular caracteriza al síndrome de Lynch?", "La falla de los genes de reparación de errores del ADN, con inestabilidad de microsatélites.",
        "+Falla de la reparación del ADN|Con inestabilidad de microsatélites.",
        "-Un exceso de vitamina C|No tiene relación.",
        "-Una infección por bacterias|No es la causa.",
        "-Una alergia al gluten|No tiene relación."),
    ]),

    factores: s("harrison-ccr", [
      t("A", "Edad, antecedentes familiares, enfermedad inflamatoria intestinal, pólipos previos, síndromes hereditarios, obesidad, sedentarismo, carnes rojas y procesadas, alcohol, tabaco, diabetes. Protectores: actividad física, fibra, frutas y verduras, y la aspirina en algunos grupos de riesgo según la guía."),
      perla("B", "Un familiar de primer grado con cáncer colorrectal antes de los 60 años cambia todo: colonoscopia más temprana y más seguido."),
      q("B", "rccr-fac-1", "integracion", 2, "¿Qué hábito alimentario se asocia a mayor riesgo de cáncer colorrectal?", "El consumo alto de carnes rojas y procesadas.",
        "+Carnes rojas y procesadas|Se asocian a mayor riesgo.",
        "-Comer frutas y verduras|Es un factor protector.",
        "-Tomar agua|No aumenta el riesgo.",
        "-Comer fibra|La fibra es un factor protector."),
    ]),

    anatomia: s("robbins-ccr", [
      t("A", "El colon se divide en derecho (ciego, ascendente), transverso e izquierdo (descendente, sigmoides), seguido del recto. El colon derecho tiene mayor diámetro y contenido líquido: los tumores crecen sin obstruir y sangran de forma oculta. El izquierdo tiene menor diámetro y contenido sólido: los tumores obstruyen antes. El recto tiene relación con la pelvis y su drenaje linfático cambia la cirugía."),
      corr("B", "Colon izquierdo", "Diámetro menor, materia fecal sólida", "Tumor anular que estrecha la luz", "Cambio del ritmo, heces finas y obstrucción"),
      q("B", "rccr-ana-1", "clinica", 2, "¿Por qué el cáncer del colon derecho suele presentarse con anemia?", "Porque la luz es amplia y el contenido líquido, por lo que crece sin obstruir y sangra de forma oculta.",
        "+Luz amplia y contenido líquido, sangra oculto|Crece sin obstruir.",
        "-Porque siempre obstruye primero|Es más típico del izquierdo.",
        "-Porque no tiene vasos|El colon tiene buena irrigación.",
        "-No da anemia|Es una presentación típica."),
    ]),

    histologia: s("robbins-ccr", [
      t("A", "El adenoma muestra displasia del epitelio con núcleos alargados y estratificados. El adenocarcinoma invade a través de la muscular de la mucosa hacia la submucosa: ese es el límite que define el cáncer invasor. Los tumores mucinosos y en anillo de sello tienen peor pronóstico. La invasión de vasos y nervios y el número de ganglios afectados definen el riesgo."),
      q("C", "rccr-his-1", "fisiopatologia", 3, "¿Qué define a un cáncer colorrectal como invasor?", "Que atraviesa la muscular de la mucosa e invade la submucosa.",
        "+Que invade la submucosa|Atraviesa la muscular de la mucosa.",
        "-Que tiene displasia leve|No define la invasión.",
        "-Que mide más de un milímetro|El tamaño no lo define.",
        "-Que está en el recto|La ubicación no lo define."),
    ]),

    fisiologia: s("harrison-ccr", [
      t("A", "El colon absorbe agua y electrolitos, forma la materia fecal y alberga la microbiota. El epitelio se renueva cada pocos días a partir de células madre en las criptas, lo que lo hace susceptible a acumular mutaciones. La sangre del tumor se degrada en el trayecto: la del colon derecho llega oculta, la del recto es roja."),
      q("B", "rccr-fis-1", "fisiopatologia", 2, "¿Por qué el epitelio del colon es susceptible a acumular mutaciones?", "Porque se renueva muy rápido a partir de células madre de las criptas.",
        "+Porque se renueva muy rápido|A partir de células madre de las criptas.",
        "-Porque no se renueva nunca|Se renueva cada pocos días.",
        "-Porque no tiene células|Tiene un epitelio activo.",
        "-No es susceptible|Acumula mutaciones con los años."),
    ]),

    bioquimica: s("harrison-ccr", [
      t("A", "La sangre oculta inmunoquímica detecta la hemoglobina humana con anticuerpos y no se altera por la dieta, a diferencia del guayaco. El antígeno carcinoembrionario es una glucoproteína que sube en muchos cánceres colorrectales; no sirve para el rastreo pero sí para el seguimiento. La anemia ferropénica refleja pérdida crónica de sangre."),
      q("B", "rccr-bio-1", "diagnostico", 2, "¿Para qué sirve el antígeno carcinoembrionario en el cáncer colorrectal?", "Para el seguimiento después del tratamiento, no para el rastreo.",
        "+Para el seguimiento, no para el rastreo|Su suba puede indicar recaída.",
        "-Para el rastreo de toda la población|No sirve para el rastreo.",
        "-Para diagnosticar sin biopsia|No reemplaza la biopsia.",
        "-No sirve para nada|Sirve en el seguimiento."),
    ]),

    "fp-molecular": s("robbins-ccr", [
      cad("A", "Secuencia adenoma-carcinoma", "APC|Pérdida del gen supresor|Adenoma inicial.", "KRAS|Activación del oncogén|Crecimiento del adenoma.", "Displasia|Más mutaciones|Displasia de alto grado.", "p53|Pérdida del guardián del genoma|Carcinoma.", "Invasión|Metástasis|Hígado y pulmón."),
      q("C", "rccr-fpm-1", "fisiopatologia", 3, "¿Qué gen suele perderse primero en la secuencia adenoma-carcinoma?", "El gen APC, supresor de tumores, suele perderse primero.",
        "+El gen APC|Es el primer paso habitual.",
        "-El gen de la insulina|No tiene relación.",
        "-El gen de la hemoglobina|No tiene relación.",
        "-Ninguno|Hay una secuencia conocida."),
    ]),

    "fp-sistemica": s("harrison-ccr", [
      cad("A", "Diseminación", "Local|Invade la pared|Obstrucción, sangrado, perforación.", "Ganglios|Linfáticos regionales|Estadio III.", "Hígado|Por la vena porta|La metástasis más frecuente.", "Pulmón|Sobre todo desde el recto|Por las venas sistémicas.", "Peritoneo|Siembra|Ascitis."),
      q("B", "rccr-fps-1", "fisiopatologia", 2, "¿Por qué el hígado es el sitio más frecuente de metástasis del cáncer de colon?", "Porque la sangre del colon drena por la vena porta al hígado.",
        "+Por el drenaje de la vena porta|La sangre del colon llega al hígado.",
        "-Porque el hígado está al lado del recto|No es el mecanismo.",
        "-Es al azar|Tiene una explicación anatómica.",
        "-Porque el cáncer prefiere los huesos|El hígado es el más frecuente."),
    ]),

    "anatomia-patologica": s("robbins-ccr", [
      t("A", "Los tumores del colon derecho suelen ser exofíticos o polipoides; los del izquierdo, anulares en servilleta que estrechan la luz. La pieza quirúrgica se evalúa con la profundidad de invasión, los márgenes, el número de ganglios (se requieren varios para estadificar bien), la invasión vascular y perineural, y el estado de los genes de reparación."),
      q("B", "rccr-ap-1", "diagnostico", 2, "¿Por qué se estudian los genes de reparación del ADN en el tumor?", "Para detectar el síndrome de Lynch y orientar el tratamiento, incluida la inmunoterapia.",
        "+Para detectar Lynch y orientar el tratamiento|Incluida la inmunoterapia.",
        "-Para saber el grupo sanguíneo|No tiene relación.",
        "-Para decidir la dieta|No es su función.",
        "-No se estudian|Se recomienda estudiarlos."),
    ]),

    manifestaciones: s("argente-ccr harrison-ccr", [
      t("A", "Muchos son asintomáticos y se detectan por rastreo. Colon derecho: anemia ferropénica, cansancio, masa palpable. Colon izquierdo: cambio del ritmo, heces finas, sangre mezclada, dolor cólico, obstrucción. Recto: sangre roja, tenesmo, pujo, sensación de evacuación incompleta. Avanzado: pérdida de peso, hepatomegalia, ascitis."),
      q("A", "rccr-man-1", "clinica", 1, "¿Qué síntoma rectal sugiere un tumor de recto?", "El tenesmo con sangre roja y sensación de evacuación incompleta.",
        "+Tenesmo con sangre roja|Y evacuación incompleta.",
        "-Una tos seca|No es un síntoma rectal.",
        "-Un dolor de garganta|No es un síntoma rectal.",
        "-Una fiebre aislada|No es lo típico."),
    ]),

    semiologia: s("argente-ccr", [
      t("A", "Anamnesis de síntomas, antecedentes familiares y personales. Examen: palidez, masa abdominal, hepatomegalia, ascitis, ganglio supraclavicular izquierdo. El tacto rectal es obligatorio ante sangrado o síntomas rectales: puede palpar el tumor y no debe atribuirse el sangrado a hemorroides sin evaluar."),
      q("A", "rccr-sem-1", "clinica", 1, "¿Qué examen no podés omitir ante un sangrado rectal?", "El tacto rectal, que puede palpar un tumor del recto.",
        "+El tacto rectal|Puede palpar un tumor.",
        "-La otoscopia|No evalúa el recto.",
        "-El fondo de ojo|No evalúa el recto.",
        "-Ninguno|El tacto es obligatorio."),
    ]),

    diagnostico: s("nccn-ccr", [
      cad("A", "Diagnóstico y estadificación", "Sospecha|Síntomas o rastreo positivo|Colonoscopia.", "Biopsia|Confirma el adenocarcinoma|Estudio molecular.", "Extensión|Tomografía de tórax, abdomen y pelvis|Metástasis.", "Recto|Resonancia de pelvis|Define la neoadyuvancia.", "Comité|Decisión multidisciplinaria|Cirugía, quimio, radio."),
      q("B", "rccr-dx-1", "diagnostico", 2, "¿Qué estudio confirma el diagnóstico de cáncer colorrectal?", "La biopsia obtenida en la colonoscopia.",
        "+La biopsia en la colonoscopia|Confirma el adenocarcinoma.",
        "-La sangre oculta sola|Es una prueba de rastreo.",
        "-El antígeno carcinoembrionario|No confirma el diagnóstico.",
        "-Una radiografía de tórax|No confirma el diagnóstico."),
    ]),

    criterios: s("nccn-ccr", [
      t("A", "El estadio TNM se define por la profundidad del tumor en la pared (T), el compromiso de ganglios regionales (N) y la presencia de metástasis (M). El estadio I y II no tienen ganglios; el III tiene ganglios; el IV tiene metástasis a distancia. El estadio guía el tratamiento y el pronóstico."),
      q("B", "rccr-cri-1", "terapeutica", 2, "¿Qué define un estadio III?", "El compromiso de los ganglios regionales sin metástasis a distancia.",
        "+Ganglios regionales sin metástasis|Indica quimioterapia adyuvante.",
        "-Metástasis hepáticas|Eso es estadio IV.",
        "-Tumor limitado a la mucosa sin ganglios|Es un estadio inicial.",
        "-Cualquier pólipo|No es un estadio de cáncer."),
    ], ["Definiciones TNM según la edición vigente."]),

    laboratorio: s("harrison-ccr", [
      t("A", "Hemograma con ferritina para la anemia ferropénica, función hepática, antígeno carcinoembrionario basal, función renal antes del contraste y la quimioterapia. En el tumor: estado de los genes de reparación o de microsatélites, mutaciones de KRAS, NRAS y BRAF para orientar los tratamientos dirigidos."),
      q("B", "rccr-lab-1", "diagnostico", 2, "Un varón de 62 años tiene anemia ferropénica sin causa aparente. ¿Qué hacés?", "Estudio el tubo digestivo con colonoscopia y endoscopia alta, por el riesgo de cáncer.",
        "+Colonoscopia y endoscopia alta|Por el riesgo de cáncer digestivo.",
        "-Solo hierro sin estudiar|Puede ocultar un cáncer.",
        "-Nada, es normal a esa edad|La anemia nunca es normal por la edad.",
        "-Una transfusión sin estudiar|Primero hay que buscar la causa."),
    ]),

    imagenes: s("nccn-ccr", [
      t("A", "La colonoscopia es diagnóstica y terapéutica. La colonografía por tomografía es una alternativa si la colonoscopia no se completa. La tomografía de tórax, abdomen y pelvis estadifica. La resonancia de pelvis estadifica el recto. La tomografía por emisión de positrones se reserva para casos seleccionados."),
      q("B", "rccr-img-1", "diagnostico", 2, "¿Qué estudio define la estadificación local del cáncer de recto?", "La resonancia de pelvis, que define la profundidad y los ganglios.",
        "+La resonancia de pelvis|Define profundidad y ganglios.",
        "-La radiografía simple|No define la extensión.",
        "-La ecografía de tiroides|No tiene relación.",
        "-El electrocardiograma|No tiene relación."),
    ]),

    diferenciales: s("harrison-ccr", [
      t("A", "Hemorroides y fisura anal (no atribuir el sangrado sin evaluar en mayores), enfermedad diverticular, enfermedad inflamatoria intestinal, colitis isquémica o infecciosa, angiodisplasia, síndrome de intestino irritable (sin alarmas), otras causas de anemia ferropénica como la úlcera o la celiaquía."),
      q("B", "rccr-dif-1", "diferencial", 2, "¿Por qué no se debe atribuir el sangrado rectal a hemorroides sin estudiar en un mayor de 50 años?", "Porque puede coexistir un cáncer colorrectal que se pasaría por alto.",
        "+Porque puede coexistir un cáncer|Que se pasaría por alto.",
        "-Porque las hemorroides no sangran|Sí pueden sangrar.",
        "-Porque siempre es hemorroides|Puede haber un cáncer oculto.",
        "-No importa la edad|La edad aumenta el riesgo."),
    ]),

    "tto-no-farmacologico": s("nccn-ccr", [
      t("A", "La cirugía es el tratamiento curativo: resección del segmento de colon con sus ganglios, con márgenes adecuados; en el recto, escisión total del mesorrecto y a veces amputación con colostomía definitiva. Los pólipos y tumores muy iniciales pueden resecarse por colonoscopia. Se suma apoyo nutricional, manejo de ostomías, rehabilitación y apoyo psicológico."),
      q("A", "rccr-tnf-1", "terapeutica", 1, "¿Cuál es el tratamiento curativo principal del cáncer de colon localizado?", "La cirugía con resección del segmento y sus ganglios.",
        "+La cirugía con resección y ganglios|Es el tratamiento curativo.",
        "-Solo dieta|No cura el cáncer.",
        "-Solo antibióticos|No tratan el cáncer.",
        "-Esperar y ver|Es una conducta inadecuada."),
    ]),

    "tto-farmacologico": s("nccn-ccr", [
      tab("A", "Tratamiento según el estadio (orientativo)", "Estadio|Conducta", [
        "I|Cirugía sola",
        "II|Cirugía; quimioterapia si hay alto riesgo",
        "III|Cirugía y quimioterapia adyuvante con fluoropirimidinas y oxaliplatino",
        "Recto localmente avanzado|Quimiorradioterapia y cirugía",
        "IV|Quimioterapia, dirigidos, inmunoterapia; resección de metástasis si es posible",
      ]),
      far("A", "fluoropirimidinas"),
      q("A", "rccr-tf-1", "terapeutica", 1, "¿Qué estadio de cáncer de colon recibe quimioterapia adyuvante de rutina?", "El estadio III, con ganglios positivos.",
        "+El estadio III|Con ganglios positivos.",
        "-El estadio I|Se trata con cirugía sola.",
        "-Ningún estadio|El III la recibe.",
        "-Solo los pólipos benignos|No reciben quimioterapia."),
      q("B", "rccr-tf-2", "terapeutica", 2, "¿Por qué el cáncer de recto avanzado recibe tratamiento antes de la cirugía?", "Porque la quimiorradioterapia reduce el tumor y la recaída local en la pelvis.",
        "+Reduce el tumor y la recaída local|Facilita la cirugía.",
        "-Porque la cirugía está prohibida|No es el motivo.",
        "-Porque cura sin cirugía siempre|La cirugía sigue siendo central.",
        "-No recibe tratamiento previo|A menudo recibe neoadyuvancia."),
      q("C", "rccr-tf-3", "terapeutica", 3, "¿En qué tumores colorrectales metastásicos la inmunoterapia es muy eficaz?", "En los que tienen inestabilidad de microsatélites o déficit de genes de reparación.",
        "+En los de inestabilidad de microsatélites|Por su carga de mutaciones.",
        "-En todos por igual|No funciona igual en todos.",
        "-En ninguno|Es muy eficaz en un grupo.",
        "-Solo en los pólipos|No se usa en pólipos."),
    ], ["Esquemas, duración e indicaciones según la guía vigente."]),

    mecanismos: s("nccn-ccr", [
      t("A", "Fluoropirimidinas: inhiben la timidilato sintasa. Oxaliplatino e irinotecán: dañan el ADN o inhiben la topoisomerasa. Bevacizumab: anticuerpo contra el factor de crecimiento del endotelio vascular. Cetuximab y panitumumab: anticuerpos contra el receptor de crecimiento epidérmico, solo útiles sin mutaciones de RAS. Inhibidores de puntos de control: liberan la respuesta inmune."),
      q("C", "rccr-mec-1", "terapeutica", 3, "¿Por qué el cetuximab no sirve si el tumor tiene mutación de KRAS?", "Porque la vía queda activada por debajo del receptor y bloquearlo no frena la señal.",
        "+Porque la vía queda activada por debajo|Bloquear el receptor no la frena.",
        "-Porque KRAS destruye el fármaco|No es el mecanismo.",
        "-Sí sirve igual|No sirve con KRAS mutado.",
        "-Porque KRAS es un virus|KRAS es un oncogén humano."),
    ]),

    indicaciones: s("uspstf-ccr inc-ccr", [
      t("A", "Rastreo en riesgo promedio desde la edad fijada por la guía. Colonoscopia directa ante síntomas, sangre oculta positiva, riesgo familiar o enfermedad inflamatoria. Asesoramiento genético ante sospecha de síndrome hereditario. Quimioterapia adyuvante en estadio III. Quimiorradioterapia en recto localmente avanzado."),
      q("A", "rccr-ind-1", "terapeutica", 1, "¿Qué hacés si la sangre oculta inmunoquímica da positiva?", "Indico una colonoscopia para ver y extirpar las lesiones.",
        "+Indico una colonoscopia|Para ver y extirpar lesiones.",
        "-La repito en diez años|Es una conducta inadecuada.",
        "-Nada|Debe estudiarse.",
        "-Una dieta sin carne|No reemplaza la colonoscopia."),
    ], ["Edad de inicio y fin del rastreo según la guía nacional vigente."]),

    adversos: s("nccn-ccr", [
      t("A", "Colonoscopia: perforación y sangrado poco frecuentes. Cirugía: dehiscencia de la anastomosis, infección, íleo, ostomía. Fluoropirimidinas: mucositis, diarrea, neutropenia, síndrome mano-pie, toxicidad grave con déficit de dihidropirimidina deshidrogenasa. Oxaliplatino: neuropatía. Bevacizumab: hipertensión, sangrado, perforación."),
      q("B", "rccr-adv-1", "terapeutica", 2, "¿Qué efecto adverso típico produce el oxaliplatino?", "Una neuropatía periférica sensitiva que empeora con el frío.",
        "+Neuropatía sensitiva que empeora con el frío|Es típica del oxaliplatino.",
        "-Una ceguera inmediata|No es lo típico.",
        "-Crecimiento del cabello|No es lo típico.",
        "-Ninguno|Tiene efectos adversos."),
    ]),

    "comp-agudas": s("harrison-ccr", [
      t("A", "Obstrucción intestinal, perforación con peritonitis, sangrado digestivo, fístulas, dehiscencia de la anastomosis, neutropenia febril durante la quimioterapia, diarrea grave con deshidratación. La endocarditis o la bacteriemia por Streptococcus gallolyticus obligan a estudiar el colon."),
      q("C", "rccr-ca-1", "integracion", 3, "¿Qué bacteriemia obliga a estudiar el colon?", "La bacteriemia o endocarditis por Streptococcus gallolyticus, antes llamado bovis.",
        "+La de Streptococcus gallolyticus|Se asocia a cáncer de colon.",
        "-La de neumococo siempre|No obliga a estudiar el colon.",
        "-Ninguna|Hay una asociación conocida.",
        "-La de estafilococo de piel|No es la asociada."),
    ]),

    "comp-cronicas": s("harrison-ccr", [
      t("A", "Recaída local o a distancia, sobre todo en los primeros años, segundos tumores colorrectales, ostomía definitiva, disfunción sexual y urinaria tras la cirugía de recto, neuropatía crónica por oxaliplatino, síndrome de resección anterior baja con urgencia evacuatoria."),
      q("B", "rccr-cc-1", "clinica", 2, "¿Cuándo es más frecuente la recaída del cáncer colorrectal?", "En los primeros años después del tratamiento, por eso el seguimiento es más intenso entonces.",
        "+En los primeros años|Por eso el seguimiento es más intenso.",
        "-Solo después de 30 años|Es más frecuente antes.",
        "-Nunca recae|Puede recaer en los primeros años.",
        "-Solo el primer día|La recaída lleva meses o años."),
    ]),

    pronostico: s("harrison-ccr", [
      t("A", "El pronóstico depende sobre todo del estadio: los estadios iniciales tienen supervivencia muy alta, el III intermedia con adyuvancia y el IV baja, aunque la resección de metástasis hepáticas limitadas puede curar a algunos pacientes. La inestabilidad de microsatélites tiene mejor pronóstico en estadios iniciales; la mutación BRAF, peor."),
      q("A", "rccr-pro-1", "clinica", 1, "¿Qué factor define más el pronóstico del cáncer colorrectal?", "El estadio al diagnóstico, por eso el rastreo es tan importante.",
        "+El estadio al diagnóstico|Por eso importa el rastreo.",
        "-El color de la materia fecal|No define el pronóstico.",
        "-El grupo sanguíneo|No define el pronóstico.",
        "-La estatura|No define el pronóstico."),
    ]),

    prevencion: s("uspstf-ccr inc-ccr", [
      t("A", "Prevención primaria: actividad física, peso saludable, menos carnes procesadas, más fibra, no fumar, menos alcohol. Prevención secundaria: rastreo con sangre oculta inmunoquímica o colonoscopia y extirpación de pólipos. Vigilancia en grupos de alto riesgo y asesoramiento genético."),
      q("A", "rccr-pre-1", "integracion", 1, "¿Cómo previene el cáncer la colonoscopia?", "Detecta y extirpa los pólipos antes de que se transformen en cáncer.",
        "+Extirpa los pólipos antes de que se transformen|Es prevención secundaria.",
        "-Mata las bacterias del colon|No es su función.",
        "-Cambia la dieta|No es su función.",
        "-No lo previene|Sí lo previene."),
    ]),

    seguimiento: s("nccn-ccr", [
      t("A", "Después del tratamiento curativo: consulta y antígeno carcinoembrionario periódicos, tomografía según el riesgo, colonoscopia al año y luego según hallazgos. Después de extirpar pólipos, el intervalo de la colonoscopia depende del número, tamaño e histología. Atención de las secuelas y de la calidad de vida."),
      q("B", "rccr-seg-1", "clinica", 2, "¿Qué hacés si el antígeno carcinoembrionario sube en el seguimiento?", "Busco una recaída con imágenes, porque su aumento puede preceder a los síntomas.",
        "+Busco una recaída con imágenes|Puede preceder a los síntomas.",
        "-Nada|Debe evaluarse.",
        "-Solo lo repito en cinco años|Es una conducta inadecuada.",
        "-Indico una dieta|No reemplaza el estudio."),
    ], ["Intervalos de seguimiento según la guía vigente."]),

    comunitaria: s("inc-ccr", [
      t("A", "El rastreo poblacional con sangre oculta inmunoquímica es barato y aceptable. Las barreras son el miedo a la colonoscopia, la falta de turnos y la baja percepción de riesgo. La navegación de pacientes y la organización en red mejoran la adherencia y reducen la demora entre la prueba positiva y la colonoscopia."),
      q("A", "rccr-com-1", "integracion", 1, "¿Qué mejora la adherencia al rastreo del cáncer colorrectal?", "La organización en red y la navegación de pacientes, que acompañan desde la prueba hasta la colonoscopia.",
        "+Organización en red y navegación de pacientes|Reduce las demoras.",
        "-Eliminar la colonoscopia|Es necesaria tras una positiva.",
        "-No informar a la población|Empeora la adherencia.",
        "-Nada la mejora|Hay estrategias eficaces."),
    ]),

    integracion: s("harrison-ccr", [
      tab("A", "Cáncer colorrectal en otras áreas", "Área|Qué hay que saber", [
        "Hematología|Anemia ferropénica sin causa",
        "Infectología|Streptococcus gallolyticus",
        "Gastroenterología|Enfermedad inflamatoria intestinal",
        "Genética|Lynch y poliposis",
        "Cirugía|Obstrucción y perforación",
      ]),
      q("B", "rccr-int-1", "integracion", 2, "¿Qué otros cánceres se asocian al síndrome de Lynch?", "Sobre todo el de endometrio, además de ovario, estómago y vías urinarias.",
        "+Sobre todo el de endometrio|Y ovario, estómago y vías urinarias.",
        "-El cáncer de piel por el sol|No es lo característico.",
        "-Ninguno|Se asocia a varios.",
        "-Solo la leucemia|No es lo característico."),
    ]),

    casos: s("inc-ccr nccn-ccr", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Néstor, 55 años, sin síntomas, sin antecedentes. ¿Qué le ofrecés?", "Rastreo con sangre oculta inmunoquímica periódica, colonoscopia si es positiva, y consejos sobre actividad física, peso y alimentación."),
      trib("B", "Caso 2 (ficticio). Elena, 66 años, anemia ferropénica y cansancio. ¿Qué hacés?", "Busco pérdidas digestivas con colonoscopia y endoscopia alta, porque un cáncer de colon derecho puede presentarse así, y trato la anemia."),
      trib("C", "Caso 3 (ficticio). Pablo, 38 años, su padre y su tío tuvieron cáncer de colon antes de los 50. ¿Qué hacés?", "Sospecho un síndrome hereditario, indico colonoscopia temprana, asesoramiento genético y control de otros órganos según el síndrome."),
    ]),

    preguntas: s("robbins-ccr harrison-ccr", [
      trib("B", "¿Por qué la sangre oculta inmunoquímica no requiere dieta?", "Porque detecta la hemoglobina humana con anticuerpos, sin reacción con alimentos."),
      trib("B", "¿Por qué el colon izquierdo obstruye antes?", "Porque su luz es más estrecha y su contenido más sólido."),
      trib("C", "¿Por qué el cáncer de recto da metástasis pulmonares además de hepáticas?", "Porque parte del recto drena a venas sistémicas que llegan al pulmón."),
      trib("C", "¿Por qué se buscan los genes de reparación en todo cáncer colorrectal?", "Para detectar Lynch y elegir la inmunoterapia."),
    ]),

    bibliografia: s("inc-ccr uspstf-ccr nccn-ccr harrison-ccr robbins-ccr argente-ccr", [
      t("A", "El contenido sigue las recomendaciones del Instituto Nacional del Cáncer, del Grupo de Trabajo de Servicios Preventivos de los Estados Unidos y de la Red Nacional Integral del Cáncer, y los tratados de medicina interna, patología y semiología. Edades, intervalos y esquemas se cotejan con la edición vigente."),
    ]),
  },
};
