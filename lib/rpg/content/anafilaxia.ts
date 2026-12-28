import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de anafilaxia. Dosis de adrenalina por peso, autoinyectores y tiempos de observación en "verificar".
 */

export const FARMACOS_ANAFILAXIA: Record<string, Farmaco> = {
  adrenalina: {
    id: "adrenalina",
    nombre: "Adrenalina (epinefrina)",
    grupo: "Catecolaminas: agonista alfa y beta adrenérgico",
    diana: "Receptores alfa 1, beta 1 y beta 2 adrenérgicos.",
    mecanismo: "Por alfa 1 contrae los vasos, sube la presión y reduce el edema de la mucosa y de la vía aérea superior. Por beta 1 aumenta la frecuencia y la fuerza del corazón. Por beta 2 dilata los bronquios y estabiliza a los mastocitos, frenando la liberación de más mediadores. Es el único fármaco que actúa sobre todos los mecanismos que matan en la anafilaxia.",
    efectos: "En minutos revierte la hipotensión, el edema laríngeo y el broncoespasmo; reduce la mortalidad si se da temprano.",
    indicaciones: "Primera línea en toda anafilaxia, por vía intramuscular en la cara anterolateral del muslo; endovenosa en infusión en el shock refractario con monitoreo; paro cardíaco; autoinyector para pacientes con riesgo.",
    contraindicaciones: "En la anafilaxia no tiene contraindicaciones absolutas: el riesgo de no darla es mayor, también en mayores y cardiópatas.",
    adversos: "Palidez, temblor, ansiedad, palpitaciones, cefalea, que son esperables. Por vía endovenosa en bolo o en dosis altas: arritmias, crisis hipertensiva, isquemia miocárdica; por eso la endovenosa se usa solo con monitoreo.",
    interacciones: "Los betabloqueantes reducen su efecto y pueden causar anafilaxia refractaria (se usa glucagón). Los antidepresivos tricíclicos y los inhibidores de la monoaminooxidasa aumentan su efecto.",
    eleccion: "Se elige siempre primero, sin esperar: los antihistamínicos y los corticoides no reemplazan a la adrenalina y no revierten la obstrucción ni el shock.",
    fuentes: ["goodman-ana", "wao-ana", "resus-ana"],
    verificar: ["Dosis por peso, intervalo de repetición y dosis del autoinyector según la guía vigente."],
  },
  antihistaminicos: {
    id: "antihistaminicos",
    nombre: "Antihistamínicos H1 (cetirizina, loratadina, difenhidramina)",
    grupo: "Antagonistas del receptor H1 de la histamina",
    diana: "Receptor H1 de la histamina en vasos, músculo liso y terminaciones nerviosas de la piel.",
    mecanismo: "Son agonistas inversos del receptor H1: lo estabilizan en su forma inactiva y bloquean los efectos de la histamina, como la vasodilatación, el aumento de la permeabilidad y el prurito. Los de primera generación atraviesan la barrera hematoencefálica y dan sueño; los de segunda casi no.",
    efectos: "Alivian el prurito, la urticaria, la rinorrea y el angioedema leve. No revierten la hipotensión ni el broncoespasmo, porque en la anafilaxia intervienen muchos otros mediadores.",
    indicaciones: "Tratamiento sintomático de la urticaria y las reacciones alérgicas leves, rinitis alérgica, y como complemento de la piel en la anafilaxia después de la adrenalina.",
    contraindicaciones: "Los de primera generación se evitan en mayores, glaucoma de ángulo estrecho, retención urinaria y cuando hay que conducir.",
    adversos: "Primera generación: somnolencia, efectos anticolinérgicos, confusión en mayores, puede enmascarar el deterioro del nivel de conciencia. Segunda generación: pocos.",
    interacciones: "Los de primera generación suman sedación con alcohol, benzodiacepinas y opioides.",
    eleccion: "Se usan solo para los síntomas de la piel después de la adrenalina; nunca en su lugar, porque retrasar la adrenalina aumenta la mortalidad.",
    fuentes: ["goodman-ana", "wao-ana"],
    verificar: ["Fármacos y dosis según la edad en la guía vigente."],
  },
};

export const ANAFILAXIA_ORAL: PreguntaOral[] = [
  oral("rana-or-def", 1, "criterios", "¿Qué es la anafilaxia y cómo la reconoce?",
    "Es una reacción de hipersensibilidad sistémica, grave, de inicio rápido y potencialmente mortal. La reconozco cuando, en minutos a horas, aparece compromiso de la piel o las mucosas, como urticaria o angioedema, junto con compromiso respiratorio o hipotensión, o síntomas de varios sistemas después de exponerse a un alérgeno probable. También es anafilaxia la hipotensión o el broncoespasmo aislados después de un alérgeno conocido. La piel puede faltar.",
    "rana-or-fp",
    "Reacción sistémica grave de inicio rápido|sistemica;inicio rapido|¿Cómo la definís?|Una reacción de hipersensibilidad sistémica, grave y de inicio rápido.",
    "Piel más respiratorio o hipotensión|urticaria;hipotension;respiratorio|¿Qué combinación la indica?|Piel o mucosas con compromiso respiratorio o hipotensión.",
    "La piel puede faltar|la piel puede faltar|¿Siempre hay ronchas?|No: la piel puede faltar, sobre todo en el shock."),
  oral("rana-or-fp", 2, "fp-molecular", "¿Cuál es el mecanismo de la anafilaxia mediada por IgE?",
    "En una primera exposición la persona se sensibiliza: produce IgE específica contra el alérgeno, que se fija en los receptores de alta afinidad de los mastocitos y basófilos. En la reexposición, el alérgeno une dos IgE vecinas y activa la célula, que libera en segundos mediadores preformados como la histamina y la triptasa, y luego fabrica leucotrienos, prostaglandinas y factor activador de plaquetas. Esto produce vasodilatación, aumento de la permeabilidad, broncoespasmo y edema.",
    "rana-or-adr",
    "Sensibilización con IgE|sensibiliza;ige|¿Qué pasa en la primera exposición?|Se produce IgE que se fija en mastocitos y basófilos.",
    "Degranulación del mastocito|mastocitos;histamina;triptasa|¿Qué pasa al reexponerse?|El mastocito se degranula y libera histamina y triptasa.",
    "Vasodilatación, permeabilidad y broncoespasmo|vasodilatacion;permeabilidad;broncoespasmo|¿Qué efectos producen los mediadores?|Vasodilatación, aumento de la permeabilidad, broncoespasmo y edema."),
  oral("rana-or-adr", 1, "tto-farmacologico", "¿Cómo trata una anafilaxia?",
    "Lo primero es adrenalina intramuscular en la cara anterolateral del muslo, sin demora, y la repito si no hay respuesta. Retiro el desencadenante si es posible, pido ayuda, acuesto al paciente con las piernas elevadas, o sentado si le falta el aire, y doy oxígeno. Pongo una vía y doy cristaloides en bolo si hay hipotensión. Los antihistamínicos y los corticoides son complementarios y nunca reemplazan a la adrenalina.",
    "rana-or-refrac",
    "Adrenalina intramuscular en el muslo|adrenalina intramuscular;muslo|¿Qué das primero?|Adrenalina intramuscular en la cara anterolateral del muslo.",
    "Posición y oxígeno|piernas elevadas;oxigeno|¿Cómo lo posicionás?|Acostado con piernas elevadas, o sentado si le falta el aire, con oxígeno.",
    "Cristaloides si hay hipotensión|cristaloides|¿Qué hacés con la presión baja?|Cristaloides en bolo por vía venosa.",
    "Antihistamínicos y corticoides no la reemplazan|nunca reemplazan|¿Y los antihistamínicos?|Son complementarios y nunca reemplazan a la adrenalina."),
  oral("rana-or-refrac", 3, "comp-agudas", "¿Qué hace si la anafilaxia no responde a dos dosis de adrenalina intramuscular?",
    "Es una anafilaxia refractaria. Llamo a terapia intensiva, aseguro la vía aérea porque el edema puede obligar a intubar, doy cristaloides en bolos generosos y empiezo una infusión de adrenalina endovenosa con monitoreo. Si el paciente toma betabloqueantes, agrego glucagón, que sube la contractilidad por una vía independiente del receptor beta. Si el broncoespasmo persiste, sumo broncodilatadores.",
    null,
    "Adrenalina endovenosa en infusión con monitoreo|infusion;monitoreo|¿Cómo das la adrenalina ahora?|En infusión endovenosa con monitoreo.",
    "Vía aérea y cristaloides|via aerea;cristaloides|¿Qué más asegurás?|La vía aérea y bolos generosos de cristaloides.",
    "Glucagón si toma betabloqueantes|glucagon;betabloqueantes|¿Qué agregás si toma betabloqueantes?|Glucagón, que actúa por fuera del receptor beta."),
  oral("rana-or-bifa", 2, "seguimiento", "¿Qué hace antes de dar el alta a un paciente que tuvo una anafilaxia?",
    "Lo observo varias horas por el riesgo de una reacción bifásica, más tiempo si fue grave o necesitó más de una dosis. Le indico un autoinyector de adrenalina y le enseño a usarlo, le doy un plan de acción escrito, le explico qué evitar según el desencadenante y lo derivo a alergia para confirmar la causa. Si fue un medicamento, lo dejo registrado en la historia clínica.",
    null,
    "Observación por reacción bifásica|bifasica;observo|¿Por qué no se va enseguida?|Por el riesgo de una reacción bifásica: se observa varias horas.",
    "Autoinyector y plan de acción|autoinyector;plan de accion|¿Qué le das para la casa?|Un autoinyector de adrenalina y un plan de acción escrito.",
    "Derivación a alergia|alergia|¿A dónde lo derivás?|A alergia, para confirmar el desencadenante."),
  oral("rana-or-dif", 2, "diferenciales", "¿Con qué diferencia la anafilaxia?",
    "Con el síncope vasovagal, que tiene bradicardia, palidez y sudoración sin urticaria ni broncoespasmo, y mejora al acostarse. Con la crisis de asma aislada sin otros sistemas, el ataque de pánico, la urticaria aguda sin compromiso sistémico, el angioedema hereditario o por IECA, que no responde a adrenalina porque es por bradicinina, y el shock séptico o cardiogénico.",
    null,
    "Síncope vasovagal con bradicardia|vasovagal;bradicardia|¿Cuál es el diferencial más común?|El síncope vasovagal, con bradicardia y sin urticaria.",
    "Angioedema por bradicinina|bradicinina;ieca|¿Qué angioedema no responde igual?|El hereditario o por IECA, mediado por bradicinina.",
    "Asma o urticaria aislada|asma;urticaria aguda|¿Qué otros cuadros considerás?|La crisis de asma aislada y la urticaria sin compromiso sistémico."),
  oral("rana-or-triptasa", 2, "laboratorio", "¿Para qué sirve la triptasa en la anafilaxia?",
    "La triptasa es una enzima de los mastocitos que sube en sangre en la primera hora a pocas horas de la reacción. Una muestra tomada en ese período, comparada con un valor basal después, apoya el diagnóstico, sobre todo si hubo dudas. No se espera el resultado para tratar. Un valor basal alto obliga a pensar en mastocitosis, que se asocia a anafilaxias graves.",
    null,
    "Enzima del mastocito|mastocitos|¿Qué es la triptasa?|Una enzima de los mastocitos que sube en la reacción.",
    "Muestra temprana comparada con la basal|basal;primera hora|¿Cuándo la medís?|En la primera hora a pocas horas, comparada con una basal.",
    "No se espera para tratar|no se espera|¿Esperás el resultado?|No: el tratamiento no se demora."),
];

export const ANAFILAXIA_EXPEDIENTE: ExpedienteManual = {
  id: "anafilaxia",
  campaign: "anafilaxia",
  resumen:
    "Reacción de hipersensibilidad sistémica grave, de inicio rápido y potencialmente mortal, casi siempre por alimentos, fármacos o picaduras. El diagnóstico es clínico: piel más compromiso respiratorio o hipotensión, aunque la piel puede faltar. La adrenalina intramuscular en el muslo va primero y sin demora. Al alta: observación, autoinyector, plan de acción y derivación a alergia.",
  relacionados: ["asma", "sepsis", "exantemas", "ira", "coronaria"],
  oral: ANAFILAXIA_ORAL,
  secciones: {
    definicion: s("wao-ana eaaci-ana", [
      t("A", "La anafilaxia es una reacción de hipersensibilidad sistémica grave, de inicio rápido, potencialmente mortal, que compromete la vía aérea, la respiración o la circulación, con o sin manifestaciones cutáneas. Puede ser alérgica (mediada por IgE u otros mecanismos inmunes) o no alérgica (activación directa del mastocito por fármacos como opioides o contrastes)."),
      q("A", "rana-def-1", "conocimiento", 1, "¿Hace falta que haya urticaria para diagnosticar una anafilaxia?", "No: la piel puede faltar, sobre todo cuando predomina el shock.",
        "+No, la piel puede faltar|Sobre todo cuando predomina el shock.",
        "-Sí, siempre tiene que haber ronchas|La piel puede faltar.",
        "-Sí, y además fiebre|La fiebre no es un criterio.",
        "-Solo en los niños|También falta en adultos."),
    ]),

    clasificacion: s("wao-ana resus-ana", [
      tab("A", "Mecanismos", "Tipo|Mecanismo|Ejemplos", [
        "Alérgica mediada por IgE|IgE en mastocitos y basófilos|Alimentos, veneno de himenópteros, betalactámicos, látex",
        "Alérgica no mediada por IgE|Complemento, IgG u otros|Algunos fármacos biológicos, dextranos",
        "No alérgica|Activación directa del mastocito|Opioides, contrastes, vancomicina",
        "Idiopática|Sin causa identificada|Estudiar mastocitosis",
        "Inducida por ejercicio|Ejercicio, a veces después de comer un alimento|Ejercicio dependiente de alimento",
      ]),
      q("B", "rana-cla-1", "integracion", 2, "Un paciente tiene una anafilaxia la primera vez que recibe un contraste iodado. ¿Cómo es posible sin sensibilización previa?", "Porque muchas reacciones a contrastes son no alérgicas: activan directamente al mastocito sin necesidad de IgE.",
        "+Porque activan directamente al mastocito sin IgE|No necesita sensibilización previa.",
        "-Porque siempre hubo una exposición previa oculta|No es necesaria.",
        "-No es posible|Sí es posible en las no alérgicas.",
        "-Porque el iodo es un alimento|No es la explicación."),
    ]),

    epidemiologia: s("wao-ana eaaci-ana", [
      t("A", "Su frecuencia viene en aumento, sobre todo la causada por alimentos en niños. Los desencadenantes más frecuentes son los alimentos en niños (maní, frutos secos, leche, huevo, pescados, mariscos) y los fármacos y picaduras en adultos. La mortalidad es baja, pero las muertes ocurren en minutos y se asocian a demora o ausencia de adrenalina."),
      q("A", "rana-epi-1", "conocimiento", 1, "¿Cuál es el desencadenante más frecuente de anafilaxia en los niños?", "Los alimentos, como el maní, los frutos secos, la leche y el huevo.",
        "+Los alimentos|Maní, frutos secos, leche, huevo, pescados.",
        "-Los contrastes iodados|Son más frecuentes en adultos.",
        "-La anestesia general|No es lo más frecuente en niños.",
        "-El frío|No es lo más frecuente."),
    ]),

    etiologia: s("wao-ana eaaci-ana", [
      t("A", "Alimentos (maní, frutos secos, mariscos, pescado, leche, huevo, sésamo), fármacos (betalactámicos, antiinflamatorios, relajantes musculares de la anestesia, quimioterápicos, biológicos), veneno de abejas, avispas y hormigas, látex, contrastes, ejercicio, causas idiopáticas. Los cofactores (ejercicio, alcohol, antiinflamatorios, infecciones, menstruación) pueden facilitar la reacción."),
      q("B", "rana-eti-1", "integracion", 2, "Una persona tolera el trigo, pero hace una anafilaxia cuando corre después de comer pan. ¿Qué pensás?", "Anafilaxia inducida por ejercicio dependiente de alimento: el ejercicio actúa como cofactor.",
        "+Anafilaxia por ejercicio dependiente de alimento|El ejercicio es cofactor.",
        "-Intolerancia a la lactosa|No produce anafilaxia.",
        "-Asma inducida por ejercicio solamente|No explica el cuadro sistémico.",
        "-Una crisis de pánico|Hay hallazgos objetivos."),
    ]),

    factores: s("wao-ana eaaci-ana", [
      t("A", "Factores de gravedad o muerte: asma mal controlada (sobre todo en adolescentes con alergia alimentaria), enfermedad cardiovascular, edad avanzada, mastocitosis, uso de betabloqueantes o IECA, demora en la adrenalina, posición de pie durante la reacción. Los adolescentes y adultos jóvenes con alergia alimentaria y asma son un grupo de alto riesgo."),
      q("A", "rana-fac-1", "clinica", 1, "¿Qué comorbilidad aumenta el riesgo de muerte en la anafilaxia por alimentos?", "El asma mal controlada, que predispone a broncoespasmo grave.",
        "+El asma mal controlada|Predispone a broncoespasmo grave.",
        "-La miopía|No tiene relación.",
        "-La hipertensión controlada con dieta|No es el principal.",
        "-La dermatitis del pañal|No tiene relación."),
    ]),

    anatomia: s("abbas-ana guyton-ana", [
      t("A", "Los mastocitos abundan en la piel, la mucosa respiratoria y digestiva y alrededor de los vasos: por eso la anafilaxia compromete esos órganos. La vía aérea superior (laringe, epiglotis, lengua) puede edematizarse y obstruirse. La cara anterolateral del muslo (vasto lateral) tiene buena irrigación y permite una absorción rápida de la adrenalina intramuscular."),
      corr("B", "Laringe", "Vía de paso del aire con mucosa laxa", "Edema laríngeo", "Estridor, disfonía, dificultad para tragar y riesgo de obstrucción completa"),
      q("A", "rana-ana-1", "terapeutica", 1, "¿Por qué se inyecta la adrenalina en el muslo y no en el brazo?", "Porque el vasto lateral está bien irrigado y la absorción intramuscular es más rápida y previsible que en el deltoides o el tejido subcutáneo.",
        "+Porque la absorción en el vasto lateral es más rápida|Llega antes a la circulación.",
        "-Porque duele menos|No es el motivo principal.",
        "-Porque el brazo no tiene músculo|Lo tiene, pero la absorción es menor.",
        "-Da igual el sitio|El muslo es el sitio recomendado."),
    ]),

    histologia: s("abbas-ana", [
      t("A", "Los mastocitos tienen gránulos con histamina, triptasa, heparina y otras proteasas; tienen receptores de alta afinidad para la IgE (FcεRI). Los basófilos circulantes tienen funciones parecidas. En la reacción se ven mastocitos degranulados, edema de la dermis y de la submucosa y vasodilatación. En la mastocitosis hay acumulación anormal de mastocitos."),
      q("C", "rana-his-1", "integracion", 3, "¿Por qué la mastocitosis predispone a anafilaxias graves?", "Porque hay una mayor cantidad de mastocitos, a menudo hiperreactivos, que liberan muchos mediadores ante estímulos.",
        "+Porque hay más mastocitos hiperreactivos|Liberan muchos mediadores.",
        "-Porque faltan mastocitos|Es al revés.",
        "-Porque no hay IgE|No es el mecanismo.",
        "-No predispone|Es un factor de riesgo conocido."),
    ]),

    fisiologia: s("guyton-ana", [
      t("A", "La vasodilatación y el aumento de la permeabilidad hacen que una gran parte del volumen plasmático salga al intersticio en minutos: es un shock distributivo con hipovolemia relativa. La caída de la precarga reduce el gasto. La contracción del músculo liso bronquial y el edema de la mucosa producen obstrucción. La posición de pie empeora el retorno venoso."),
      q("B", "rana-fis-1", "fisiopatologia", 2, "¿Por qué no hay que poner de pie a un paciente en anafilaxia?", "Porque la vasodilatación y la pérdida de volumen dejan muy poco retorno venoso: al pararse cae la precarga y puede tener un paro (síndrome del ventrículo vacío).",
        "+Porque cae el retorno venoso y puede hacer un paro|Se lo acuesta con las piernas elevadas.",
        "-Porque se marea solamente|El riesgo es mucho mayor.",
        "-Porque mejora la presión|La empeora.",
        "-Da igual la posición|La posición importa."),
    ]),

    bioquimica: s("abbas-ana goodman-ana", [
      t("A", "Mediadores preformados: histamina (vasodilatación, permeabilidad, prurito, broncoespasmo), triptasa, quimasa. Mediadores de síntesis: leucotrienos (broncoespasmo potente y prolongado), prostaglandina D2, factor activador de plaquetas (relacionado con la gravedad). La histamina tiene vida corta; la triptasa permanece algunas horas en sangre, lo que permite medirla."),
      q("B", "rana-bio-1", "terapeutica", 2, "¿Por qué los antihistamínicos no alcanzan para tratar una anafilaxia?", "Porque la histamina es solo uno de los mediadores: leucotrienos, prostaglandinas y factor activador de plaquetas siguen actuando, y los antihistamínicos no revierten el shock ni el broncoespasmo.",
        "+Porque hay muchos otros mediadores además de la histamina|No revierten shock ni broncoespasmo.",
        "-Porque son muy tóxicos|No es el motivo.",
        "-Porque no actúan en humanos|Sí actúan, pero sobre un mediador.",
        "-Sí alcanzan|No alcanzan."),
    ]),

    "fp-molecular": s("abbas-ana", [
      cad("A", "Del alérgeno al shock", "Sensibilización|Producción de IgE específica|Primera exposición sin síntomas.", "Fijación|La IgE se une al receptor del mastocito|La célula queda armada.", "Reexposición|El alérgeno une dos IgE vecinas|Activación de la célula.", "Liberación|Histamina, triptasa, leucotrienos, factor activador de plaquetas|En segundos a minutos.", "Efectos|Vasodilatación, permeabilidad, broncoespasmo, edema|Shock y obstrucción de la vía aérea."),
      q("A", "rana-fpm-1", "fisiopatologia", 1, "¿Por qué la primera exposición a un alérgeno no suele dar anafilaxia?", "Porque en la primera exposición la persona se sensibiliza: produce la IgE, y la reacción aparece en una exposición posterior.",
        "+Porque primero se produce la IgE y la reacción ocurre después|Es la fase de sensibilización.",
        "-Porque el alérgeno no entra al cuerpo|Sí entra, pero todavía no hay IgE.",
        "-Porque los mastocitos todavía no existen|Existen desde siempre.",
        "-Siempre da anafilaxia la primera vez|No en las mediadas por IgE."),
    ]),

    "fp-sistemica": s("guyton-ana wao-ana", [
      cad("A", "Sistemas comprometidos", "Piel y mucosas|Urticaria, eritema, prurito, angioedema|La más frecuente, pero puede faltar.", "Respiratorio|Edema laríngeo, broncoespasmo|Estridor, disfonía, sibilancias, hipoxemia.", "Cardiovascular|Shock distributivo|Hipotensión, síncope, arritmias, paro.", "Digestivo|Contracción del músculo liso intestinal|Dolor cólico, vómitos, diarrea.", "Neurológico|Hipoperfusión|Sensación de muerte inminente, confusión."),
      q("B", "rana-fps-1", "clinica", 2, "¿Qué síntomas digestivos sugieren gravedad en una reacción alérgica a una picadura?", "Los vómitos y el dolor abdominal cólico, que indican compromiso sistémico.",
        "+Vómitos y dolor cólico, que indican compromiso sistémico|Cuentan como otro sistema afectado.",
        "-Ninguno, el digestivo no importa|Indica compromiso sistémico.",
        "-Solo la constipación|No es lo característico.",
        "-El hambre|No es un síntoma de gravedad."),
    ]),

    "anatomia-patologica": s("abbas-ana", [
      t("A", "En las muertes por anafilaxia se encuentran edema laríngeo y de la epiglotis, hiperinsuflación pulmonar con tapones de moco, edema pulmonar, congestión visceral y a veces isquemia miocárdica. Los hallazgos son inespecíficos: la triptasa post mortem y la historia ayudan al diagnóstico."),
      q("B", "rana-ap-1", "clinica", 2, "¿Qué hallazgo en la vía aérea puede causar muerte por asfixia en la anafilaxia?", "El edema de la laringe y la epiglotis, que obstruye la vía aérea superior.",
        "+El edema de laringe y epiglotis|Obstruye la vía aérea superior.",
        "-Un neumotórax espontáneo siempre|No es lo típico.",
        "-Una fractura de costilla|No tiene relación.",
        "-Un cuerpo extraño|No es el mecanismo de la anafilaxia."),
    ]),

    manifestaciones: s("wao-ana resus-ana", [
      t("A", "Inicio en minutos (inyectables, picaduras) a pocas horas (alimentos). Urticaria, prurito, eritema, angioedema de labios y párpados; estridor, disfonía, sensación de cierre de la garganta, tos, sibilancias, disnea; mareo, síncope, hipotensión, taquicardia (a veces bradicardia); náuseas, vómitos, dolor cólico, diarrea; sensación de muerte inminente. En los lactantes: irritabilidad, somnolencia, vómitos."),
      perla("B", "Cuanto más rápido empieza la reacción después del contacto, más grave suele ser."),
      q("A", "rana-man-1", "clinica", 1, "¿Qué síntoma de la vía aérea superior indica riesgo de obstrucción en una anafilaxia?", "El estridor o la disfonía, que sugieren edema laríngeo.",
        "+Estridor o disfonía|Sugieren edema laríngeo.",
        "-Estornudos aislados|No indican obstrucción.",
        "-Picazón en la nariz|No indica obstrucción.",
        "-Lagrimeo|No indica obstrucción."),
    ]),

    semiologia: s("resus-ana", [
      t("A", "Evaluación ABCDE: vía aérea (estridor, voz, edema de lengua y labios), respiración (frecuencia, sibilancias, saturación), circulación (presión, pulso, relleno capilar, piel), estado neurológico y examen de la piel completa (urticaria, angioedema). Se reevalúa cada pocos minutos porque la reacción progresa rápido."),
      q("B", "rana-sem-1", "clinica", 2, "¿Qué enfoque usás para evaluar a un paciente con sospecha de anafilaxia?", "La evaluación ABCDE, que prioriza vía aérea, respiración y circulación, con reevaluación frecuente.",
        "+Evaluación ABCDE con reevaluación frecuente|Prioriza lo que mata primero.",
        "-Historia clínica completa antes de tratar|Demora el tratamiento.",
        "-Esperar los análisis|Demora el tratamiento.",
        "-Solo mirar la piel|La piel puede faltar."),
    ]),

    diagnostico: s("wao-ana eaaci-ana", [
      cad("A", "Diagnóstico clínico", "Sospecha|Síntomas de inicio rápido después de un posible desencadenante|Minutos a horas.", "Criterio 1|Piel o mucosas más compromiso respiratorio, hipotensión o daño de órgano|Aunque no se conozca el alérgeno.", "Criterio 2|Hipotensión, broncoespasmo o compromiso laríngeo tras un alérgeno conocido|Aunque no haya piel.", "Tratar|Adrenalina sin esperar estudios|El diagnóstico es clínico.", "Confirmar|Triptasa en las primeras horas|Apoya el diagnóstico."),
      q("A", "rana-dx-1", "diagnostico", 1, "¿Cómo se diagnostica la anafilaxia en la guardia?", "Clínicamente, con los criterios de inicio rápido y compromiso de sistemas; no se esperan análisis para tratar.",
        "+Clínicamente, sin esperar análisis|El tratamiento no se demora.",
        "-Solo con la triptasa elevada|No se espera el resultado.",
        "-Con una prueba cutánea en la guardia|Se hace después, en alergia.",
        "-Con una radiografía de tórax|No diagnostica la anafilaxia."),
    ]),

    criterios: s("wao-ana", [
      t("A", "Los criterios internacionales consideran anafilaxia muy probable ante: 1) inicio agudo con compromiso de piel o mucosas y al menos compromiso respiratorio, hipotensión o síntomas digestivos graves; o 2) hipotensión, broncoespasmo o compromiso laríngeo agudos después de la exposición a un alérgeno conocido o muy probable para ese paciente, aun sin piel. Los umbrales de hipotensión cambian en los niños según la edad."),
      q("B", "rana-cri-1", "diagnostico", 2, "Un paciente alérgico conocido al maní lo come por error y a los 10 minutos tiene hipotensión sin ronchas. ¿Es anafilaxia?", "Sí: hipotensión después de un alérgeno conocido es anafilaxia aunque no haya compromiso de la piel.",
        "+Sí, la hipotensión tras su alérgeno alcanza|No hace falta la piel.",
        "-No, sin ronchas no es anafilaxia|La piel puede faltar.",
        "-No, es un síncope vasovagal seguro|El contexto indica anafilaxia.",
        "-Solo si tiene fiebre|La fiebre no es un criterio."),
    ], ["Criterios diagnósticos y umbrales de presión por edad según la guía vigente."]),

    laboratorio: s("wao-ana eaaci-ana", [
      t("A", "Triptasa sérica idealmente entre la primera hora y unas pocas horas del inicio, con un valor basal tomado días después para comparar; un aumento sobre el basal apoya el diagnóstico. Un basal persistentemente alto orienta a mastocitosis. Después, en alergia: IgE específica y pruebas cutáneas, y en casos seleccionados pruebas de provocación controladas."),
      q("B", "rana-lab-1", "diagnostico", 2, "¿Qué sugiere una triptasa basal alta en un paciente con anafilaxias graves repetidas?", "Una mastocitosis o un trastorno de activación mastocitaria, que se estudia en hematología.",
        "+Una mastocitosis|Se estudia en hematología.",
        "-Una infección viral|No es la explicación.",
        "-Una anemia|No tiene relación.",
        "-Un error siempre|Puede ser real."),
    ], ["Momentos de extracción e interpretación de la triptasa según la guía vigente."]),

    imagenes: s("resus-ana", [
      t("A", "No se necesitan imágenes para diagnosticar la anafilaxia. Se piden según las complicaciones: radiografía de tórax si hay sospecha de edema pulmonar, aspiración o neumotórax; electrocardiograma y troponina si hay dolor torácico o el paciente es coronario (la anafilaxia puede producir isquemia, síndrome de Kounis)."),
      q("C", "rana-img-1", "integracion", 3, "Un paciente tiene dolor torácico y cambios del ST durante una anafilaxia. ¿Qué pensás?", "Un síndrome de Kounis: isquemia o infarto coronario desencadenado por los mediadores del mastocito, además del efecto del shock.",
        "+Síndrome de Kounis: isquemia por mediadores del mastocito|Se trata la anafilaxia y la isquemia.",
        "-Ansiedad|Hay cambios objetivos.",
        "-Un efecto de los antihistamínicos|No es el mecanismo.",
        "-Una pericarditis viral|No es lo más probable en este contexto."),
    ]),

    diferenciales: s("wao-ana resus-ana", [
      tab("A", "Diferenciales", "Cuadro|Datos que orientan", [
        "Síncope vasovagal|Bradicardia, palidez, sudoración, sin urticaria, mejora acostado",
        "Crisis de asma|Sin piel ni hipotensión ni otros sistemas",
        "Ataque de pánico|Hiperventilación, parestesias, sin signos objetivos",
        "Angioedema por bradicinina|Sin urticaria; hereditario o por IECA; no responde a adrenalina",
        "Urticaria aguda|Solo piel, sin otros sistemas",
        "Otros shocks|Séptico, cardiogénico, hipovolémico",
      ]),
      q("B", "rana-dif-1", "diferencial", 2, "Un paciente que toma enalapril tiene edema de labios y lengua sin urticaria. ¿Qué sospechás?", "Angioedema por IECA, mediado por bradicinina: se suspende el IECA y se protege la vía aérea; responde mal a la adrenalina y los antihistamínicos.",
        "+Angioedema por IECA, mediado por bradicinina|Se suspende el IECA y se protege la vía aérea.",
        "-Urticaria alimentaria simple|No hay urticaria.",
        "-Picadura de insecto|No es lo más probable.",
        "-Efecto normal del enalapril|Es un efecto adverso grave."),
    ]),

    "tto-no-farmacologico": s("resus-ana wao-ana", [
      t("A", "Retirar el desencadenante (suspender la infusión, quitar el aguijón), pedir ayuda, posición acostada con piernas elevadas (sentado si hay dificultad respiratoria, de costado si está embarazada), no ponerlo de pie, oxígeno de alto flujo, acceso venoso, vía aérea avanzada si hay obstrucción, monitoreo. Al alta: plan de acción, identificación (placa o pulsera) y educación."),
      q("A", "rana-tnf-1", "terapeutica", 1, "¿En qué posición colocás a una embarazada en anafilaxia?", "Acostada sobre el lado izquierdo, para evitar la compresión de la vena cava por el útero.",
        "+Acostada sobre el lado izquierdo|Evita la compresión de la vena cava.",
        "-Sentada derecha siempre|Empeora el retorno venoso si hay hipotensión.",
        "-De pie|Empeora el retorno venoso.",
        "-Boca abajo|No es la posición indicada."),
    ]),

    "tto-farmacologico": s("resus-ana wao-ana goodman-ana", [
      tab("A", "Tratamiento (orientativo)", "Paso|Qué|Notas", [
        "1|Adrenalina intramuscular en el muslo|Repetir a los pocos minutos si no responde",
        "2|Oxígeno y cristaloides en bolo|Si hay hipotensión",
        "3|Broncodilatador inhalado|Si persiste el broncoespasmo, siempre después de la adrenalina",
        "4|Adrenalina endovenosa en infusión|Anafilaxia refractaria, con monitoreo",
        "5|Glucagón|Si toma betabloqueantes y no responde",
        "Complementarios|Antihistamínicos para la piel; corticoides sin beneficio demostrado en la fase aguda|Nunca en lugar de la adrenalina",
      ]),
      far("A", "adrenalina"),
      far("B", "antihistaminicos"),
      far("B", "salbutamol"),
      far("C", "corticoides-sistemicos"),
      q("A", "rana-tf-1", "terapeutica", 1, "¿Cuál es el primer fármaco en una anafilaxia?", "La adrenalina intramuscular en la cara anterolateral del muslo, sin demora.",
        "+Adrenalina intramuscular en el muslo|Reduce la mortalidad si se da temprano.",
        "-Un antihistamínico endovenoso|No revierte el shock ni la obstrucción.",
        "-Un corticoide endovenoso|Tarda horas y no revierte el cuadro.",
        "-Paracetamol|No tiene ningún efecto en la anafilaxia."),
      q("B", "rana-tf-2", "terapeutica", 2, "¿Por qué la adrenalina intramuscular es más segura que la endovenosa en bolo?", "Porque la absorción intramuscular es gradual; el bolo endovenoso produce picos que pueden dar arritmias e isquemia.",
        "+Porque se absorbe de forma gradual y evita picos peligrosos|El bolo endovenoso da arritmias.",
        "-Porque la endovenosa no hace efecto|Hace efecto, pero con más riesgo.",
        "-Porque la intramuscular es otra sustancia|Es la misma sustancia.",
        "-No hay diferencia de seguridad|La endovenosa en bolo es más riesgosa."),
      q("B", "rana-tf-3", "terapeutica", 2, "Un paciente que toma propranolol no responde a varias dosis de adrenalina. ¿Qué agregás?", "Glucagón endovenoso, que aumenta la contractilidad por una vía independiente del receptor beta.",
        "+Glucagón endovenoso|Actúa por fuera del receptor beta.",
        "-Más propranolol|Empeora el cuadro.",
        "-Insulina|No es el tratamiento.",
        "-Un diurético|Empeora la hipotensión."),
    ], ["Dosis, intervalos y vías según la edad y el peso en la guía vigente."]),

    mecanismos: s("goodman-ana", [
      t("A", "Adrenalina: alfa 1 (vasoconstricción, menos edema), beta 1 (frecuencia y contractilidad), beta 2 (broncodilatación, estabilización del mastocito). Antihistamínicos H1: bloquean la histamina en la piel. Salbutamol: beta 2 en el bronquio. Glucagón: activa la adenilato ciclasa por su propio receptor, sin pasar por el receptor beta. Corticoides: reducen la síntesis de mediadores en horas."),
      q("B", "rana-mec-1", "fisiopatologia", 2, "¿Por qué la adrenalina frena la progresión de la reacción y no solo sus síntomas?", "Porque por el receptor beta 2 sube el AMP cíclico de los mastocitos y los estabiliza, reduciendo la liberación de más mediadores.",
        "+Porque estabiliza a los mastocitos por beta 2|Frena la liberación de más mediadores.",
        "-Porque destruye la IgE|No la destruye.",
        "-Porque es un antihistamínico|Es una catecolamina adrenérgica.",
        "-No frena la progresión|Sí la frena."),
    ]),

    indicaciones: s("wao-ana eaaci-ana", [
      t("A", "Autoinyector de adrenalina: anafilaxia previa, alergia alimentaria con asma, alergia a frutos secos o maní, alergia a himenópteros con reacción sistémica, mastocitosis. Inmunoterapia con veneno: reacciones sistémicas por picaduras de himenópteros. Desensibilización a fármacos: cuando el fármaco es imprescindible y no hay alternativa."),
      q("B", "rana-ind-1", "terapeutica", 2, "¿Qué tratamiento reduce el riesgo de nuevas anafilaxias por picadura de abeja?", "La inmunoterapia con veneno de himenópteros, indicada por alergia.",
        "+La inmunoterapia con veneno|Reduce mucho el riesgo de reacciones sistémicas.",
        "-Tomar antihistamínicos todos los días de por vida|No previene la anafilaxia.",
        "-Evitar los días de sol|No es una medida eficaz.",
        "-No existe tratamiento preventivo|Existe la inmunoterapia."),
    ]),

    adversos: s("goodman-ana", [
      t("A", "Adrenalina intramuscular: palidez, temblor, palpitaciones, ansiedad, transitorios. Endovenosa: arritmias, isquemia, hipertensión. Antihistamínicos de primera generación: sedación que puede confundirse con deterioro de la conciencia. Corticoides: hiperglucemia. El error más grave es no dar adrenalina o darla tarde."),
      q("A", "rana-adv-1", "terapeutica", 1, "¿Cuál es el error más peligroso en el tratamiento de la anafilaxia?", "No dar adrenalina o darla tarde, por miedo a sus efectos adversos o por confiar en antihistamínicos.",
        "+No dar adrenalina o darla tarde|Aumenta la mortalidad.",
        "-Dar oxígeno|Es una medida indicada.",
        "-Acostar al paciente|Es una medida indicada.",
        "-Pedir ayuda|Es una medida indicada."),
    ]),

    "comp-agudas": s("wao-ana resus-ana", [
      t("A", "Obstrucción de la vía aérea superior, broncoespasmo grave, shock refractario, paro cardiorrespiratorio, isquemia miocárdica (síndrome de Kounis), reacción bifásica (reaparición de síntomas horas después sin nueva exposición), aspiración, complicaciones de la vía aérea avanzada."),
      q("B", "rana-ca-1", "clinica", 2, "Un paciente tratado por anafilaxia vuelve a tener síntomas seis horas después sin nueva exposición. ¿Qué es?", "Una reacción bifásica: se trata igual, con adrenalina, y justifica la observación después del episodio.",
        "+Una reacción bifásica|Se trata igual, con adrenalina.",
        "-Una nueva alergia distinta|No hubo nueva exposición.",
        "-Un efecto de la adrenalina|No es el mecanismo.",
        "-Ansiedad|Es una reacción real."),
    ], ["Tiempo de observación recomendado según la gravedad en la guía vigente."]),

    "comp-cronicas": s("wao-ana eaaci-ana", [
      t("A", "Ansiedad, miedo a comer o a salir, restricciones alimentarias que afectan la calidad de vida y la nutrición, especialmente en niños. Recurrencias si no se identifica el desencadenante o no se tiene el autoinyector. Pérdida de opciones terapéuticas si la alergia es a fármacos importantes."),
      q("A", "rana-cc-1", "integracion", 1, "¿Qué consecuencia psicológica es frecuente en familias de niños con anafilaxia alimentaria?", "La ansiedad y el miedo a comer fuera de casa, que afectan la calidad de vida.",
        "+Ansiedad y miedo a comer fuera de casa|Se aborda con educación y apoyo.",
        "-Ninguna consecuencia|Es frecuente que haya.",
        "-Mayor apetito|No es la consecuencia típica.",
        "-Desaparición de la alergia por el miedo|El miedo no cura la alergia."),
    ]),

    pronostico: s("wao-ana", [
      t("A", "Con adrenalina temprana la mayoría se recupera por completo. El riesgo de muerte aumenta con la demora en la adrenalina, el asma mal controlada, la enfermedad cardiovascular, los betabloqueantes y la posición de pie. Algunas alergias alimentarias de la infancia (leche, huevo) se superan con el tiempo; las de maní, frutos secos y mariscos suelen persistir."),
      q("A", "rana-pro-1", "clinica", 1, "¿Qué alergias alimentarias de la infancia suelen persistir en la adultez?", "Las de maní, frutos secos y mariscos.",
        "+Maní, frutos secos y mariscos|Suelen persistir.",
        "-Leche y huevo siempre|Muchas veces se superan.",
        "-Todas desaparecen|Las de maní y mariscos suelen persistir.",
        "-Ninguna persiste|Algunas persisten."),
    ]),

    prevencion: s("wao-ana sap-ana", [
      t("A", "Identificar y evitar el desencadenante, leer las etiquetas de los alimentos, registrar las alergias a fármacos en la historia clínica, preguntar siempre por alergias antes de indicar un fármaco, autoinyector disponible y educación para usarlo, plan de acción escrito en la escuela, inmunoterapia con veneno, desensibilización a fármacos imprescindibles, control del asma."),
      q("A", "rana-pre-1", "integracion", 1, "¿Qué medida evita anafilaxias por medicamentos en el hospital?", "Preguntar siempre por alergias y registrarlas claramente en la historia clínica antes de indicar un fármaco.",
        "+Preguntar y registrar las alergias antes de indicar|Evita reexposiciones.",
        "-Dar antihistamínicos a todos los internados|No previene la anafilaxia.",
        "-Usar solo fármacos caros|No tiene relación.",
        "-No preguntar para no asustar|Es peligroso."),
    ]),

    seguimiento: s("wao-ana eaaci-ana", [
      t("A", "Observación después del episodio, más prolongada si fue grave, refractaria o hubo asma. Al alta: autoinyector (dos si es posible), entrenamiento, plan de acción, evitar el desencadenante y derivación a alergia para estudio (IgE específica, pruebas cutáneas, provocación controlada). Control del asma. Revisión periódica de la técnica del autoinyector y su vencimiento."),
      q("B", "rana-seg-1", "terapeutica", 2, "¿Qué le indicás a un adolescente con anafilaxia por maní al alta?", "Autoinyector de adrenalina con entrenamiento, plan de acción escrito, evitar el maní y leer etiquetas, control del asma y derivación a alergia.",
        "+Autoinyector, plan de acción, evitar el maní y alergia|Reduce el riesgo de muerte.",
        "-Solo antihistamínicos para la casa|No previenen la muerte.",
        "-Que coma maní de a poco sin control|Es peligroso fuera de un protocolo médico.",
        "-Nada: no se repite|Puede repetirse."),
    ]),

    comunitaria: s("sap-ana wao-ana", [
      t("A", "Escuelas y lugares públicos preparados (personal entrenado, planes de acción, autoinyectores disponibles), etiquetado claro de alérgenos en los alimentos, acceso a autoinyectores, educación de la población para reconocer la anafilaxia y no demorar la adrenalina."),
      q("A", "rana-com-1", "integracion", 1, "¿Qué medida en las escuelas reduce el riesgo de muerte por anafilaxia?", "Personal entrenado para reconocerla, planes de acción y autoinyectores disponibles.",
        "+Personal entrenado, planes y autoinyectores|Permiten actuar sin demora.",
        "-Prohibir que los alérgicos vayan a la escuela|No es una medida adecuada.",
        "-Esperar siempre a la ambulancia sin hacer nada|Se pierde tiempo.",
        "-Dar antihistamínicos a todos los alumnos|No tiene sentido."),
    ]),

    integracion: s("wao-ana abbas-ana", [
      tab("A", "Anafilaxia en otras áreas", "Área|Qué hay que saber", [
        "Anestesia|Relajantes musculares, antibióticos, látex",
        "Imágenes|Contrastes iodados",
        "Oncología|Quimioterápicos y biológicos",
        "Pediatría|Alergia alimentaria",
        "Neumonología|El asma aumenta el riesgo de muerte",
        "Cardiología|Betabloqueantes y anafilaxia refractaria; síndrome de Kounis",
      ]),
      q("B", "rana-int-1", "integracion", 2, "¿Por qué un paciente con betabloqueantes tiene anafilaxias más graves?", "Porque el betabloqueante reduce la respuesta a la adrenalina propia y a la administrada, y puede dar shock y broncoespasmo refractarios.",
        "+Porque reduce la respuesta a la adrenalina|Puede dar shock refractario.",
        "-Porque aumenta la IgE|No es el mecanismo.",
        "-Porque produce urticaria|No es el mecanismo.",
        "-No tiene anafilaxias más graves|Las tiene más graves y refractarias."),
    ]),

    casos: s("wao-ana resus-ana", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Martina, 16 años, asmática, come una galleta con maní y a los 10 minutos tiene urticaria, disfonía y sibilancias. ¿Qué hacés?", "Anafilaxia: adrenalina intramuscular en el muslo de inmediato, posición sentada por la dificultad respiratoria, oxígeno, acceso venoso, repetir la adrenalina si no mejora, broncodilatador inhalado, observación, autoinyector, plan de acción y derivación a alergia."),
      trib("B", "Caso 2 (ficticio). Raúl, 55 años, recibe cefazolina en el quirófano y hace hipotensión grave con broncoespasmo. ¿Qué hacés?", "Anafilaxia perioperatoria: suspender el fármaco, adrenalina, cristaloides en bolo, oxígeno, infusión de adrenalina si es refractaria, triptasa en las primeras horas, registro en la historia clínica y estudio en alergia."),
      trib("C", "Caso 3 (ficticio). Ana, 70 años, toma atenolol, picadura de avispa, hipotensión que no responde a dos dosis de adrenalina. ¿Qué hacés?", "Anafilaxia refractaria con betabloqueante: terapia intensiva, vía aérea, cristaloides generosos, infusión de adrenalina con monitoreo y glucagón endovenoso. Después: autoinyector, plan y evaluación para inmunoterapia con veneno."),
    ]),

    preguntas: s("guyton-ana abbas-ana", [
      trib("B", "¿Por qué la anafilaxia produce shock?", "Por vasodilatación y aumento de la permeabilidad, que sacan gran parte del volumen plasmático al intersticio en minutos: es un shock distributivo."),
      trib("B", "¿Por qué la adrenalina es el fármaco de elección?", "Porque es el único que actúa a la vez sobre la vasodilatación, el edema, el broncoespasmo y la liberación de mediadores."),
      trib("C", "¿Por qué no se pone de pie a un paciente en anafilaxia?", "Porque el retorno venoso ya está muy reducido: al pararse cae la precarga y puede hacer un paro."),
      trib("C", "¿Por qué la triptasa sirve y la histamina no para confirmar?", "Porque la histamina dura minutos en sangre y la triptasa permanece horas, lo que permite medirla."),
    ]),

    bibliografia: s("wao-ana eaaci-ana resus-ana sap-ana goodman-ana abbas-ana guyton-ana mandell-ana", [
      t("A", "El manejo sigue las guías de la Organización Mundial de Alergia, la Academia Europea de Alergia e Inmunología Clínica, el Resuscitation Council UK y los documentos de la Sociedad Argentina de Pediatría, además de los tratados de farmacología, inmunología y fisiología. Las dosis se cotejan con la edición vigente."),
    ]),
  },
};
