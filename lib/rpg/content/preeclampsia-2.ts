import type { ExpedienteManual } from "../types";
import { cad, far, perla, q, s, t, tab, trib } from "./kit";

/* Preeclampsia, segunda parte: tratamiento, evolución e integración. */
export const PREECLAMPSIA_2: ExpedienteManual["secciones"] = {
  "tto-no-farmacologico": s("rpg-msal-the williams", [
    t("A", "El tratamiento definitivo es terminar el embarazo, porque la enfermedad depende de la placenta. El momento se decide balanceando el riesgo materno con la madurez fetal: sin criterios de gravedad se espera hasta el término con vigilancia; con criterios de gravedad cerca del término se termina; lejos del término y con la madre estable puede intentarse una conducta expectante en un centro de complejidad, con maduración pulmonar fetal. La vía del parto se decide por criterios obstétricos: la preeclampsia no obliga a cesárea."),
    t("B", "Se interna a toda mujer con criterios de gravedad. La vigilancia incluye presión, diuresis, síntomas, laboratorio seriado y control fetal. Los líquidos se restringen a lo necesario por el riesgo de edema de pulmón. No se indica reposo absoluto ni dieta hiposódica estricta.", "Internación y vigilancia"),
    q("A", "pe-tnf-1", "terapeutica", 1, "¿Cuál es el tratamiento definitivo de la preeclampsia?", "Terminar el embarazo con el alumbramiento de la placenta, que es el órgano de origen.",
      "+Terminar el embarazo|La placenta es el origen de la enfermedad.",
      "-Bajar la presión a valores normales|Controla el riesgo pero no cura.",
      "-Reposo absoluto|No cambia la evolución.",
      "-Dieta sin sal|No trata la enfermedad."),
    q("B", "pe-tnf-2", "terapeutica", 2, "¿Una preeclampsia grave obliga a cesárea?", "No: la vía se decide por criterios obstétricos; con la madre estabilizada puede inducirse el parto vaginal.",
      "+No, la vía se decide por criterios obstétricos|Se estabiliza y se elige la vía.",
      "-Sí, siempre cesárea inmediata|No es obligatoria.",
      "-Sí, aunque la madre esté convulsionando|Primero se estabiliza a la madre.",
      "-No, porque está prohibido operar a preeclámpticas|Se opera si hay indicación obstétrica."),
  ], ["Semanas para terminar el embarazo según la gravedad y criterios de conducta expectante según la guía vigente."]),

  "tto-farmacologico": s("rpg-msal-the rpg-oms-pe goodman-emb", [
    cad("A", "Los tres pilares del tratamiento farmacológico", "Presión grave|Antihipertensivo rápido si 160/110 o más|Labetalol o hidralazina endovenosos, o nifedipina oral, para prevenir el ACV.", "Convulsiones|Sulfato de magnesio|Previene y trata la eclampsia en la preeclampsia con criterios de gravedad.", "Feto prematuro|Corticoides para maduración pulmonar|Si el nacimiento se anticipa antes del término."),
    t("B", "La meta no es normalizar la presión sino sacarla del rango grave: un descenso brusco reduce la perfusión placentaria y produce sufrimiento fetal. Para la hipertensión no grave se usan alfametildopa, labetalol o nifedipina por vía oral. Los IECA y los ARA II están contraindicados por fetotoxicidad, y los diuréticos se evitan porque reducen un volumen intravascular ya contraído.", "Cuánto bajar y qué no usar"),
    far("A", "sulfato-magnesio"),
    far("A", "labetalol"),
    far("B", "alfametildopa"),
    q("A", "pe-tf-1", "terapeutica", 1, "¿Qué fármaco previene la eclampsia?", "El sulfato de magnesio: es más eficaz que los anticonvulsivantes clásicos para prevenir y tratar las convulsiones de la eclampsia.",
      "+Sulfato de magnesio|Es el de elección en la preeclampsia grave y la eclampsia.",
      "-Diazepam|Es inferior al magnesio para la eclampsia.",
      "-Fenitoína|Es inferior al magnesio.",
      "-Furosemida|No previene convulsiones."),
    q("B", "pe-tf-2", "terapeutica", 2, "Preeclámptica con TA 170/115. ¿Cuál es la meta inicial?", "Sacarla del rango grave con un antihipertensivo rápido, sin bajarla de golpe a valores normales, para no comprometer la perfusión placentaria.",
      "+Bajarla por debajo del rango grave sin descensos bruscos|Un descenso brusco compromete al feto.",
      "-Llevarla a 110/70 en minutos|Compromete la perfusión placentaria.",
      "-No tratarla hasta el parto|El riesgo de ACV materno es alto.",
      "-Tratarla solo con reposo|No es suficiente."),
    q("B", "pe-tf-3", "terapeutica", 2, "Una hipertensa que toma enalapril queda embarazada. ¿Qué hacés?", "Cambio el enalapril por un antihipertensivo seguro en el embarazo (alfametildopa, labetalol o nifedipina): los IECA son fetotóxicos.",
      "+Cambio a alfametildopa, labetalol o nifedipina|Los IECA son fetotóxicos.",
      "-Sigo igual porque la controla bien|El riesgo fetal obliga a cambiar.",
      "-Suspendo todo y no trato la hipertensión|La hipertensión debe tratarse.",
      "-Agrego un ARA II|También está contraindicado."),
  ], ["Dosis de labetalol, hidralazina, nifedipina y alfametildopa, y metas de presión según la guía vigente."]),

  mecanismos: s("goodman-emb", [
    t("A", "El sulfato de magnesio actúa como anticonvulsivante probablemente por antagonismo del receptor NMDA y bloqueo de los canales de calcio, con vasodilatación cerebral; no es un antihipertensivo eficaz. El labetalol bloquea receptores beta y alfa-1: baja la resistencia sin taquicardia refleja. La alfametildopa es un agonista alfa-2 central que reduce el tono simpático. La nifedipina bloquea los canales de calcio tipo L del músculo liso vascular. La hidralazina es un vasodilatador arteriolar directo."),
    q("B", "pe-mec-1", "terapeutica", 2, "¿Por qué el sulfato de magnesio no alcanza para controlar la presión grave?", "Porque es un anticonvulsivante, no un antihipertensivo eficaz: la presión grave necesita labetalol, hidralazina o nifedipina.",
      "+Porque es anticonvulsivante y no un antihipertensivo eficaz|Se asocia a un antihipertensivo.",
      "-Porque sube la presión|No la sube.",
      "-Porque no atraviesa la placenta|No es el motivo.",
      "-Porque es igual al diazepam|Es distinto y superior para la eclampsia."),
  ]),

  indicaciones: s("rpg-msal-the goodman-emb", [
    t("A", "Sulfato de magnesio: preeclampsia con criterios de gravedad, eclampsia y HELLP, durante el trabajo de parto y en las primeras horas del puerperio. Labetalol: hipertensión grave (endovenoso) y crónica (oral); se evita en el asma. Nifedipina: hipertensión grave por vía oral y crónica. Alfametildopa: hipertensión no grave, con larga experiencia de seguridad fetal. Aspirina en baja dosis: prevención en mujeres de riesgo."),
    q("B", "pe-ind-1", "terapeutica", 2, "Una preeclámptica asmática tiene presión grave. ¿Qué antihipertensivo evitás?", "El labetalol, por su bloqueo beta, puede desencadenar broncoespasmo; se usa hidralazina o nifedipina.",
      "+El labetalol, por el bloqueo beta|Se elige hidralazina o nifedipina.",
      "-La nifedipina|Es una alternativa adecuada.",
      "-La hidralazina|Es una alternativa adecuada.",
      "-El sulfato de magnesio|No está contraindicado por el asma."),
  ]),

  adversos: s("goodman-emb rpg-msal-the", [
    t("A", "La intoxicación por magnesio sigue un orden: primero se abolen los reflejos rotulianos, después aparece depresión respiratoria y, con niveles más altos, paro cardíaco. Por eso se controlan reflejos, frecuencia respiratoria y diuresis (se elimina por riñón). El antídoto es el gluconato de calcio endovenoso. La nifedipina puede dar cefalea, rubor y taquicardia; el labetalol, bradicardia e hipotensión; la hidralazina, taquicardia y cefalea."),
    q("A", "pe-adv-1", "terapeutica", 1, "Una mujer con sulfato de magnesio tiene reflejos rotulianos abolidos y 10 respiraciones por minuto. ¿Qué hacés?", "Es una intoxicación por magnesio: suspendo la infusión, doy gluconato de calcio y sostengo la ventilación.",
      "+Suspendo el magnesio y doy gluconato de calcio|Es el antídoto.",
      "-Aumento la dosis porque no hace efecto|Agravaría la intoxicación.",
      "-Doy diazepam|No corrige la intoxicación.",
      "-Sigo igual: es esperable|Es una intoxicación peligrosa."),
    q("B", "pe-adv-2", "terapeutica", 2, "¿Por qué hay que controlar la diuresis durante el sulfato de magnesio?", "Porque el magnesio se elimina por el riñón: con oliguria se acumula y aparece toxicidad.",
      "+Porque se elimina por el riñón y con oliguria se acumula|La oliguria obliga a ajustar.",
      "-Porque el magnesio produce poliuria peligrosa|No es el riesgo principal.",
      "-Por costumbre, sin motivo|Tiene un motivo farmacológico.",
      "-Porque el magnesio se elimina por el hígado|Se elimina por el riñón."),
  ], ["Esquema de carga y mantenimiento del sulfato de magnesio y control de la magnesemia según la guía vigente."]),

  "comp-agudas": s("williams rpg-msal-the", [
    t("A", "Maternas: eclampsia, ACV hemorrágico (principal causa de muerte), HELLP, hematoma subcapsular y rotura hepática, desprendimiento de placenta normoinserta, coagulación intravascular diseminada, edema de pulmón, lesión renal aguda, encefalopatía posterior reversible. Fetales: restricción del crecimiento, oligoamnios, sufrimiento fetal, muerte fetal y prematurez indicada."),
    cad("B", "Ante una eclampsia", "Proteger|Posición lateral, vía aérea, oxígeno|Evitar lesiones y aspiración.", "Detener la convulsión|Sulfato de magnesio|Dosis de carga y mantenimiento.", "Controlar la presión|Antihipertensivo si está en rango grave|Para prevenir el ACV.", "Estabilizar y terminar|Terminar el embarazo con la madre estabilizada|No durante la convulsión."),
    q("B", "pe-ca-1", "terapeutica", 2, "Una embarazada convulsiona en la guardia. ¿Qué no hacés?", "No se hace una cesárea durante la convulsión: primero se protege la vía aérea, se da sulfato de magnesio y se controla la presión.",
      "+Cesárea inmediata mientras convulsiona|Primero se estabiliza a la madre.",
      "-Ponerla de costado y proteger la vía aérea|Es lo primero.",
      "-Dar sulfato de magnesio|Es el tratamiento de la convulsión.",
      "-Controlar la presión si está en rango grave|Previene el ACV."),
  ]),

  "comp-cronicas": s("williams harrison", [
    t("A", "Las mujeres que tuvieron preeclampsia tienen más riesgo a largo plazo de hipertensión crónica, enfermedad coronaria, ACV, insuficiencia cardíaca y enfermedad renal. La preeclampsia funciona como una prueba de esfuerzo cardiovascular que la mujer no pasó: debe quedar registrada en su historia clínica."),
    q("B", "pe-cc-1", "integracion", 2, "¿Qué le decís a una mujer que tuvo preeclampsia y ya está normotensa?", "Que tiene más riesgo cardiovascular a largo plazo: necesita controles de presión, de factores de riesgo y hábitos saludables, y que el antecedente cambia el próximo embarazo.",
      "+Que tiene más riesgo cardiovascular y necesita controles de por vida|Es una señal de alerta de su sistema cardiovascular.",
      "-Que ya está curada y no necesita nada|El riesgo persiste a largo plazo.",
      "-Que no puede volver a embarazarse|Puede, con prevención y control.",
      "-Que solo importa para el bebé|Importa para su propia salud."),
  ]),

  pronostico: s("williams rpg-oms-pe", [
    t("A", "Con diagnóstico y tratamiento oportunos la mayoría evoluciona bien, y la enfermedad se resuelve en días o semanas después del parto. El pronóstico empeora con la aparición temprana, los criterios de gravedad, la eclampsia y el HELLP. El riesgo de repetir en otro embarazo es mayor cuanto más temprana y grave fue."),
    q("A", "pe-pro-1", "integracion", 1, "¿Qué preeclampsia tiene peor pronóstico?", "La de aparición temprana, antes de las 34 semanas, y la que tiene criterios de gravedad, eclampsia o HELLP.",
      "+La temprana y con criterios de gravedad|Se asocia a peor evolución materna y fetal.",
      "-La que aparece a término sin gravedad|Es la de mejor pronóstico.",
      "-La que tiene edemas leves|El edema no define el pronóstico.",
      "-Todas tienen igual pronóstico|Depende de la gravedad y del momento."),
  ]),

  prevencion: s("rpg-oms-pe msal-prenatal", [
    t("A", "Aspirina en baja dosis desde antes de la semana 16 hasta cerca del término en mujeres con factores de riesgo altos o varios moderados: reduce la preeclampsia, sobre todo la temprana. Suplemento de calcio en poblaciones con baja ingesta. Control prenatal temprano con presión en cada consulta, y planificación del embarazo en mujeres hipertensas, con cambio de los fármacos contraindicados."),
    q("A", "pe-pre-1", "terapeutica", 1, "¿Qué indicás para prevenir la preeclampsia en una embarazada de 11 semanas con preeclampsia previa?", "Aspirina en baja dosis, empezando antes de la semana 16; y calcio si la ingesta es baja.",
      "+Aspirina en baja dosis desde antes de la semana 16|Reduce la preeclampsia en mujeres de riesgo.",
      "-Enalapril preventivo|Está contraindicado en el embarazo.",
      "-Reposo absoluto|No previene la preeclampsia.",
      "-Dieta sin sal estricta|No la previene."),
    q("B", "pe-pre-2", "fisiopatologia", 2, "¿Por qué la aspirina preventiva se empieza antes de la semana 16?", "Porque la placentación ocurre en el primer trimestre y el inicio del segundo: la aspirina actúa mejor mientras se remodelan las arterias espirales.",
      "+Porque actúa mientras ocurre la placentación|Después, el remodelado ya está definido.",
      "-Porque después de la 16 es tóxica para el feto|No es el motivo.",
      "-Porque antes no atraviesa la placenta|No es la explicación.",
      "-Da igual cuándo se empiece|Empezar tarde reduce el beneficio."),
  ], ["Dosis de aspirina y de calcio, y semanas de inicio y fin según la guía vigente."]),

  seguimiento: s("rpg-msal-the williams", [
    t("A", "La preeclampsia puede aparecer o agravarse en el puerperio, hasta varias semanas después del parto: se controla la presión en los primeros días y se dan pautas de alarma (cefalea, visión borrosa, dolor epigástrico, disnea). Se ajustan los antihipertensivos (en la lactancia se pueden usar enalapril, nifedipina o labetalol). Después, control anual de presión y de riesgo cardiovascular, y consulta preconcepcional antes del próximo embarazo."),
    q("B", "pe-seg-1", "clinica", 2, "Una mujer consulta 6 días después del parto con cefalea intensa y TA 165/110. ¿Qué pensás?", "Preeclampsia posparto: puede aparecer o agravarse en el puerperio; se trata como una preeclampsia grave, con antihipertensivo y sulfato de magnesio.",
      "+Preeclampsia posparto con criterios de gravedad|Puede aparecer hasta semanas después del parto.",
      "-Imposible: la preeclampsia termina con el parto|Puede aparecer o empeorar en el puerperio.",
      "-Cefalea por la anestesia peridural sin evaluar la presión|La presión en rango grave obliga a pensar en preeclampsia.",
      "-Ansiedad puerperal|No explica la hipertensión grave."),
  ]),

  comunitaria: s("msal-prenatal rpg-oms-pe", [
    t("A", "La herramienta más poderosa es simple: medir bien la presión en cada control prenatal y saber qué hacer con el resultado. El control temprano permite indicar aspirina a tiempo, y la red de derivación oportuna a centros con capacidad para atender a la madre y al recién nacido prematuro reduce muertes. Las demoras (en consultar, en derivar, en tratar) explican buena parte de la mortalidad materna evitable."),
    q("A", "pe-com-1", "integracion", 1, "¿Qué medida del primer nivel detecta la mayoría de las preeclampsias?", "Medir bien la presión arterial en cada control prenatal.",
      "+Medir la presión en cada control prenatal|Muchas son asintomáticas.",
      "-Pedir una tomografía a cada embarazada|No es útil para la detección.",
      "-Esperar a que tenga síntomas|Muchas no tienen síntomas hasta que es grave.",
      "-Pesar a la embarazada solamente|El edema no es criterio."),
  ]),

  integracion: s("williams harrison goodman-emb", [
    tab("A", "Preeclampsia en otras áreas", "Área|Qué hay que saber", [
      "Cardiología|Mayor riesgo cardiovascular futuro; registrar el antecedente",
      "Nefrología|Endoteliosis glomerular y lesión renal aguda; la creatinina normal del embarazo es más baja",
      "Neurología|Eclampsia, encefalopatía posterior reversible y ACV hemorrágico",
      "Hematología|HELLP y coagulación intravascular; diferencial con púrpura trombótica",
      "Neonatología|Prematurez indicada, restricción del crecimiento; el magnesio protege el cerebro del prematuro",
      "Farmacología|IECA y ARA II fetotóxicos; antihipertensivos seguros en el embarazo",
    ]),
    perla("B", "El sulfato de magnesio antes de un parto muy prematuro tiene además un efecto neuroprotector fetal: reduce la parálisis cerebral."),
    q("C", "pe-int-1", "integracion", 3, "¿Qué relación hay entre la hipertensión arterial del adulto y la preeclampsia?", "La hipertensión crónica es factor de riesgo alto de preeclampsia, y la preeclampsia aumenta el riesgo de hipertensión y enfermedad cardiovascular futura.",
      "+Van en las dos direcciones: la hipertensión predispone y la preeclampsia aumenta el riesgo futuro|Por eso se registra y se sigue.",
      "-Ninguna: son enfermedades independientes|Están relacionadas.",
      "-La preeclampsia protege del riesgo cardiovascular|Lo aumenta.",
      "-Solo se relacionan si hay diabetes|La relación es independiente."),
  ]),

  casos: s("rpg-msal-the williams", [
    t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
    trib("A", "Caso 1 (ficticio). Laura, 28 años, primer embarazo, 37 semanas, TA 148/94, proteinuria positiva, sin síntomas y laboratorio normal. ¿Qué hacés?", "Preeclampsia sin criterios de gravedad a término: internación para evaluar a la madre y al feto, control de la presión y terminación del embarazo, con inducción si las condiciones obstétricas lo permiten."),
    trib("B", "Caso 2 (ficticio). Valeria, 33 semanas, dolor en epigastrio, plaquetas de 70 000, transaminasas altas y LDH elevada, TA 155/100. ¿Qué es y qué hacés?", "Síndrome HELLP. Internación en un centro de complejidad, sulfato de magnesio, antihipertensivo si la presión llega al rango grave, corticoides para maduración fetal si los tiempos lo permiten y terminación del embarazo con la madre estabilizada. Ecografía hepática si el dolor es intenso o hay signos de hematoma."),
    trib("C", "Caso 3 (ficticio). Rosa, 36 semanas, convulsión tónico-clónica en la sala de espera, TA 172/112. ¿Qué hacés?", "Eclampsia. Posición lateral, vía aérea y oxígeno; sulfato de magnesio con dosis de carga y mantenimiento; antihipertensivo rápido; una vez estabilizada, terminar el embarazo. Controlar reflejos, respiración y diuresis por la toxicidad del magnesio."),
  ]),

  preguntas: s("williams goodman-emb", [
    trib("B", "¿Por qué la preeclampsia se cura con el parto?", "Porque el origen es la placenta mal implantada que libera factores antiangiogénicos; al salir la placenta, el estímulo cesa y el endotelio se recupera, aunque puede empeorar en los primeros días del puerperio."),
    trib("B", "¿Por qué no se usan diuréticos en la preeclampsia?", "Porque la preeclámptica tiene el volumen intravascular contraído por la fuga capilar: el diurético lo reduce más y empeora la perfusión placentaria. Se reservan para el edema de pulmón."),
    trib("C", "¿Por qué no se baja la presión a valores normales?", "Porque la placenta no autorregula su flujo: depende de la presión materna. Un descenso brusco reduce la perfusión placentaria y produce sufrimiento fetal; la meta es salir del rango grave."),
    trib("C", "¿Cómo controla la toxicidad del sulfato de magnesio?", "Con los reflejos rotulianos (se abolen primero), la frecuencia respiratoria y la diuresis, porque se elimina por riñón. Ante toxicidad, suspendo y doy gluconato de calcio."),
  ]),

  bibliografia: s("rpg-msal-the rpg-oms-pe williams schwarcz msal-prenatal guyton-emb goodman-emb robbins harrison", [
    t("A", "La clasificación y la conducta siguen la guía del Ministerio de Salud de la Nación y las recomendaciones de la OMS; las bases, los tratados de obstetricia. Los umbrales, semanas y dosis se cotejan con la edición vigente."),
  ]),
};
