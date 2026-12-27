import type { ExpedienteManual } from "../types";
import { HTA_2 } from "./hta-2";
import { HTA_ORAL } from "./hta-oral";
import { cad, corr, perla, q, s, t, tab } from "./kit";

/*
 * Expediente de hipertensión arterial. Bases, mecanismo, clínica y diagnóstico acá; tratamiento, evolución e
 * integración en hta-2.ts. Los umbrales y metas dependen de la guía: van en "verificar".
 */
export const HTA_EXPEDIENTE: ExpedienteManual = {
  id: "hta",
  campaign: "hta",
  resumen:
    "Presión arterial elevada de forma sostenida. Casi nunca da síntomas y es el principal factor de riesgo modificable de ACV, infarto, insuficiencia cardíaca y enfermedad renal: se busca, se confirma y se trata por el daño que previene.",
  relacionados: ["coronaria", "ic", "erc", "acv", "diabetes", "preeclampsia"],
  oral: HTA_ORAL,
  secciones: {
    definicion: s("consenso-hta-ar esh msal-hta", [
      t("A", "La hipertensión arterial es la elevación sostenida de la presión arterial por encima de los valores a partir de los cuales el riesgo cardiovascular aumenta y el tratamiento demostró beneficio. En consultorio, la mayoría de las guías usa 140/90 mmHg como umbral; algunas usan 130/80. El diagnóstico exige mediciones repetidas y bien hechas, no un valor aislado."),
      t("B", "El riesgo cardiovascular crece de forma continua con la presión, desde valores incluso menores que el umbral. El corte no separa sanos de enfermos: marca el punto desde el que tratar reduce eventos más de lo que cuesta y daña. Por eso las guías discuten el número, y por eso importa conocer cuál usa la guía nacional.", "Por qué el umbral es una convención"),
      perla("C", "La presión sistólica predice mejor el riesgo que la diastólica después de los 50 años, porque refleja la rigidez de las grandes arterias. Una presión de pulso amplia (sistólica alta con diastólica normal o baja) en una persona mayor es hipertensión, no un hallazgo tranquilizador."),
      q("A", "hta-def-1", "conocimiento", 1, "¿Qué se necesita para diagnosticar hipertensión arterial?", "Un valor aislado puede ser reacción de alarma o mala técnica: se confirma con mediciones repetidas en distintas visitas o con monitoreo fuera del consultorio.",
        "+Presión elevada en mediciones repetidas y bien hechas, o confirmada fuera del consultorio|La presión varía mucho: el diagnóstico es por valores sostenidos.",
        "-Una sola toma elevada en la guardia|Puede ser dolor, ansiedad o mala técnica.",
        "-Síntomas como cefalea o mareos|La mayoría de los hipertensos no tiene síntomas.",
        "-Un electrocardiograma con hipertrofia|Es daño de órgano, no el criterio diagnóstico."),
      q("C", "hta-def-2", "conocimiento", 2, "¿Por qué una persona de 70 años con 168/72 mmHg tiene hipertensión aunque la diastólica sea normal?", "Es hipertensión sistólica aislada: refleja rigidez arterial y es el patrón más frecuente en personas mayores, con alto riesgo de ACV.",
        "+Porque la sistólica sostenida elevada define hipertensión y predice el riesgo en mayores|La diastólica baja con presión de pulso amplia indica rigidez de la aorta.",
        "-No tiene: la diastólica normal la descarta|Basta con que una de las dos esté elevada de forma sostenida.",
        "-Solo si tiene síntomas|El diagnóstico no depende de síntomas.",
        "-Porque la diastólica baja indica insuficiencia cardíaca|No es el mecanismo."),
    ], ["Umbral diagnóstico en consultorio y fuera de él según el consenso argentino y la guía nacional vigentes."]),

    clasificacion: s("consenso-hta-ar esh", [
      t("A", "Se clasifica por su causa y por sus valores. Por la causa, la hipertensión primaria (esencial) explica la gran mayoría de los casos; la secundaria tiene una causa identificable y potencialmente corregible. Por los valores, se habla de presión normal, normal alta y grados de hipertensión."),
      tab("A", "Categorías por valores (consultorio, guías con umbral 140/90)", "Categoría|Sistólica (mmHg)|Diastólica (mmHg)", [
        "Óptima|menos de 120|y menos de 80",
        "Normal|120–129|o 80–84",
        "Normal alta|130–139|o 85–89",
        "Hipertensión grado 1|140–159|o 90–99",
        "Hipertensión grado 2|160–179|o 100–109",
        "Hipertensión grado 3|180 o más|o 110 o más",
        "Sistólica aislada|140 o más|y menos de 90",
      ], "Si sistólica y diastólica caen en categorías distintas, manda la más alta."),
      t("B", "Hay fenotipos que solo se ven midiendo fuera del consultorio. La hipertensión de guardapolvo blanco está alta en el consultorio y normal en el domicilio; la hipertensión enmascarada es al revés, y tiene un riesgo parecido al de la hipertensión sostenida porque pasa desapercibida. La hipertensión resistente no se controla con tres fármacos a dosis adecuadas, uno de ellos diurético.", "Fenotipos"),
      q("B", "hta-cla-1", "diferencial", 2, "Una mujer tiene 128/80 en el consultorio, pero en su casa promedia 142/91. ¿Cómo se llama ese patrón?", "Hipertensión enmascarada: normal en el consultorio y alta fuera. Es peligrosa porque no se trata si solo se mide en la consulta.",
        "+Hipertensión enmascarada|Tiene un riesgo cercano al de la hipertensión sostenida.",
        "-Hipertensión de guardapolvo blanco|Es el patrón inverso: alta en el consultorio, normal afuera.",
        "-Hipertensión resistente|Se define por la falta de control con tres fármacos.",
        "-Presión normal alta|Los valores domiciliarios están en rango hipertensivo."),
      q("A", "hta-cla-2", "conocimiento", 1, "¿Qué proporción de las hipertensiones tiene una causa identificable (secundaria)?", "La gran mayoría es primaria. La secundaria es una minoría, pero se busca porque puede curarse.",
        "+Una minoría; la mayoría es primaria|Se sospecha por la edad de inicio, la gravedad o pistas clínicas.",
        "-La mayoría|Es al revés.",
        "-Ninguna: toda hipertensión es primaria|Existen causas renales, endocrinas, farmacológicas y otras.",
        "-La mitad|La primaria predomina claramente."),
    ], ["Cortes de cada categoría y definición de hipertensión resistente según la guía que adopte la cátedra."]),

    epidemiologia: s("enfr-hta hearts msal-hta", [
      t("A", "La hipertensión es la enfermedad crónica más frecuente en adultos y la principal causa prevenible de muerte cardiovascular. Alrededor de un tercio de los adultos la tiene, y la prevalencia sube con la edad. Una parte grande no lo sabe, y de los que la conocen y se tratan, muchos no están controlados."),
      t("B", "Las encuestas de factores de riesgo muestran la «cascada» del control: de todos los hipertensos, solo una parte está diagnosticada, una parte menor tratada y una menor todavía controlada. La iniciativa HEARTS de la OPS ataca esa cascada con protocolos simples, medicamentos fijos y seguimiento por equipos de atención primaria.", "La cascada del control"),
      q("A", "hta-epi-1", "conocimiento", 1, "¿Por qué la hipertensión se busca en personas sin síntomas?", "Porque es frecuente, casi siempre asintomática y su tratamiento previene eventos graves: cumple las condiciones de una enfermedad que vale la pena rastrear.",
        "+Porque es frecuente, asintomática y tratarla previene eventos|Esperar los síntomas es esperar la complicación.",
        "-Porque siempre da cefalea|La mayoría no tiene síntomas.",
        "-Porque es rara y hay que encontrarla a tiempo|Es muy frecuente.",
        "-Porque el diagnóstico requiere estudios caros|Basta con un tensiómetro y buena técnica."),
    ], ["Prevalencia, conocimiento, tratamiento y control según la última Encuesta Nacional de Factores de Riesgo."]),

    etiologia: s("robbins-hta harrison guyton-hta", [
      t("A", "En la hipertensión primaria no hay una causa única: se combinan una predisposición genética de muchos genes con factores ambientales (sal, exceso de peso, alcohol, sedentarismo, estrés). En la secundaria hay una causa concreta: enfermedad renal, estenosis de arteria renal, hiperaldosteronismo primario, apnea del sueño, feocromocitoma, Cushing, coartación de aorta, fármacos."),
      tab("B", "Causas secundarias y su pista", "Causa|Pista clínica|Estudio inicial", [
        "Enfermedad renal parenquimatosa|Creatinina alta, proteinuria, sedimento alterado|Función renal, orina, ecografía",
        "Hiperaldosteronismo primario|Hipopotasemia (no siempre), hipertensión resistente|Relación aldosterona/renina",
        "Estenosis de arteria renal|Inicio brusco o empeoramiento; soplo abdominal; creatinina que sube con IECA|Eco Doppler renal",
        "Apnea obstructiva del sueño|Ronquidos, somnolencia diurna, obesidad, hipertensión nocturna|Polisomnografía",
        "Feocromocitoma|Crisis de cefalea, sudoración y palpitaciones|Metanefrinas",
        "Coartación de aorta|Joven; pulsos femorales débiles y diferencia de presión entre brazos y piernas|Ecocardiograma",
        "Fármacos y sustancias|AINE, corticoides, anticonceptivos con estrógenos, descongestivos, cocaína, regaliz|Interrogatorio",
      ]),
      q("B", "hta-eti-1", "diagnostico", 2, "Un hombre de 45 años con hipertensión resistente tiene un potasio de 3,1 mEq/L sin tomar diuréticos. ¿Qué pedís primero?", "Hipertensión con hipopotasemia espontánea orienta a hiperaldosteronismo primario: se pide la relación aldosterona/renina.",
        "+Relación aldosterona/renina|La aldosterona alta retiene sodio y pierde potasio, con renina suprimida.",
        "-Metanefrinas en orina|Corresponde si hay crisis adrenérgicas.",
        "-Cortisol libre urinario|Se pide si hay rasgos de Cushing.",
        "-Ninguno: es hipertensión primaria|La hipopotasemia espontánea obliga a buscar una causa."),
    ]),

    factores: s("consenso-hta-ar gapa msal-tabaco", [
      t("A", "Factores no modificables: edad, antecedentes familiares, origen étnico. Modificables: consumo de sal, exceso de peso, sedentarismo, alcohol, bajo consumo de potasio (frutas y verduras), apnea del sueño. El tabaco no causa hipertensión sostenida, pero suma riesgo cardiovascular y sube la presión de forma aguda."),
      t("B", "La sal es el factor ambiental más estudiado: la presión sube con el consumo de sodio, sobre todo en personas mayores, con obesidad, diabetes o enfermedad renal (sensibles a la sal). La mayor parte de la sal que se consume no se agrega en la mesa: viene en los alimentos procesados y el pan.", "La sal"),
      q("A", "hta-fac-1", "conocimiento", 1, "¿De dónde viene la mayor parte de la sal que consume una persona?", "La mayoría viene incorporada en alimentos procesados, panificados y embutidos; por eso no alcanza con no usar el salero.",
        "+De los alimentos procesados y el pan|Por eso las medidas poblacionales (etiquetado, reformulación) pesan tanto.",
        "-Del salero en la mesa|Es una fracción menor.",
        "-Del agua|Su aporte de sodio es mínimo.",
        "-De las frutas y verduras|Son pobres en sodio y ricas en potasio."),
    ]),

    anatomia: s("latarjet ross-hta", [
      t("A", "Los órganos que regulan la presión y los que la hipertensión daña son los mismos: el corazón (bomba), las arterias de resistencia (arteriolas), el riñón (volumen y renina), las suprarrenales (aldosterona y catecolaminas) y el cerebro (centro vasomotor). Los barorreceptores están en el seno carotídeo y el cayado aórtico."),
      corr("B", "Arteriolas", "Músculo liso que regula el calibre y la resistencia periférica", "Engrosamiento de la pared y luz reducida (remodelado)", "Resistencia periférica alta que se autoperpetúa; daño en riñón, retina y cerebro"),
      corr("B", "Ventrículo izquierdo", "Pared de espesor normal que vacía contra la presión aórtica", "Hipertrofia concéntrica por la poscarga alta", "Disfunción diastólica, arritmias, insuficiencia cardíaca, isquemia"),
    ]),

    histologia: s("ross-hta robbins-hta", [
      t("A", "La lesión típica de los vasos chicos en la hipertensión es la arterioloesclerosis hialina: la pared de la arteriola se engrosa con material rosado homogéneo (proteínas plasmáticas que se filtran y matriz). En la hipertensión maligna aparece la arterioloesclerosis hiperplásica, en «capas de cebolla», con necrosis fibrinoide."),
      t("B", "La hialina estrecha la luz y produce isquemia crónica: en el riñón da nefroesclerosis benigna, con riñones chicos y granulares. La hiperplásica se ve en elevaciones bruscas y graves, y se acompaña de microhemorragias e infartos.", "Correlación"),
      q("B", "hta-his-1", "fisiopatologia", 2, "¿Qué lesión arteriolar se asocia a la hipertensión maligna?", "La arterioloesclerosis hiperplásica en capas de cebolla con necrosis fibrinoide es la lesión de las elevaciones graves y bruscas.",
        "+Arterioloesclerosis hiperplásica con necrosis fibrinoide|Engrosamiento concéntrico del músculo liso y de la membrana basal.",
        "-Arterioloesclerosis hialina|Es la de la hipertensión crónica benigna (y de la diabetes).",
        "-Placa de ateroma|Es de arterias grandes y medianas.",
        "-Calcificación de Mönckeberg|Afecta la media de arterias musculares y no estrecha la luz."),
    ]),

    fisiologia: s("guyton-hta ganong", [
      t("A", "La presión arterial es el producto del gasto cardíaco por la resistencia periférica. Se regula en dos tiempos: a corto plazo por los barorreceptores y el sistema nervioso autónomo (segundos a minutos) y a largo plazo por el riñón, que ajusta el volumen eliminando más o menos sodio y agua (natriuresis por presión)."),
      cad("A", "Sistema renina-angiotensina-aldosterona", "Estímulo|Baja la perfusión renal o el sodio en la mácula densa|También lo activa el simpático por receptores beta-1.", "Renina|El aparato yuxtaglomerular libera renina|Corta el angiotensinógeno hepático en angiotensina I.", "ECA|La enzima convertidora (sobre todo en el pulmón) forma angiotensina II|La misma enzima degrada bradicinina.", "Angiotensina II|Vasoconstricción, sed, liberación de aldosterona y de ADH|Además contrae la arteriola eferente y estimula la remodelación.", "Aldosterona|Reabsorbe sodio y elimina potasio en el túbulo colector|Aumenta el volumen y la presión."),
      t("B", "Guyton mostró que, a largo plazo, el riñón manda: si la presión sube, el riñón elimina más sodio y agua hasta que la presión vuelve. En toda hipertensión sostenida hay, por lo tanto, un riñón que necesita una presión más alta para eliminar el sodio que se consume (la curva de natriuresis por presión se desplazó a la derecha).", "Por qué el riñón es el regulador final"),
      q("B", "hta-fis-1", "fisiopatologia", 2, "¿Por qué los barorreceptores no corrigen una hipertensión sostenida?", "Se adaptan en días al nuevo nivel de presión: corrigen cambios bruscos, no la presión a largo plazo, que depende del riñón.",
        "+Porque se reajustan al nuevo nivel en pocos días|Sirven para cambios rápidos, como al pararse.",
        "-Porque se destruyen con la hipertensión|Se reajustan, no se destruyen.",
        "-Porque solo responden a la hipotensión|Responden en ambos sentidos.",
        "-Porque están en el riñón|Están en el seno carotídeo y el cayado aórtico."),
      q("A", "hta-fis-2", "conocimiento", 1, "¿De qué dos factores depende la presión arterial media?", "Presión = gasto cardíaco × resistencia periférica. Todo lo que sube la presión actúa sobre uno de los dos.",
        "+Del gasto cardíaco y de la resistencia periférica|Volumen y frecuencia por un lado; calibre de las arteriolas por el otro.",
        "-Solo de la frecuencia cardíaca|Es parte del gasto cardíaco, no lo único.",
        "-De la viscosidad de la sangre solamente|Influye poco en condiciones normales.",
        "-Del tamaño del corazón|No es un determinante directo."),
    ]),

    bioquimica: s("guyton-hta goodman-hta", [
      t("A", "La angiotensina II actúa sobre receptores AT1 (vasoconstricción, aldosterona, proliferación, fibrosis). La aldosterona entra a la célula del túbulo colector, se une a su receptor y aumenta los canales de sodio (ENaC) y la bomba sodio-potasio. El óxido nítrico del endotelio relaja el músculo liso vía GMP cíclico; en la hipertensión su disponibilidad baja (disfunción endotelial)."),
      t("B", "El sodio intracelular alto en el músculo liso vascular reduce la salida de calcio por el intercambiador sodio-calcio: más calcio intracelular, más tono. Los calcioantagonistas cortan justamente la entrada de calcio por los canales tipo L.", "Calcio y tono vascular"),
      q("C", "hta-bio-1", "fisiopatologia", 3, "¿Por qué los IECA pueden dar tos seca y los ARA II casi no?", "La ECA también degrada bradicinina; al inhibirla, la bradicinina se acumula en la vía aérea. Los ARA II bloquean el receptor AT1 sin tocar la ECA.",
        "+Porque los IECA acumulan bradicinina y los ARA II no inhiben la ECA|La misma enzima forma angiotensina II y degrada bradicinina.",
        "-Porque los ARA II son broncodilatadores|No tienen efecto broncodilatador.",
        "-Porque los IECA bajan más la presión|La tos no depende del efecto hipotensor.",
        "-Porque los IECA producen hiperpotasemia|Ocurre con ambos y no explica la tos."),
    ]),

    "fp-molecular": s("robbins-hta guyton-hta", [
      t("A", "En la hipertensión primaria intervienen la retención renal de sodio, la activación del sistema renina-angiotensina-aldosterona, la hiperactividad simpática y la disfunción endotelial (menos óxido nítrico, más endotelina). La angiotensina II y la aldosterona, además de subir la presión, estimulan la fibrosis y la hipertrofia de vasos y corazón."),
      t("B", "La obesidad sube la presión por varios caminos: activa el simpático (leptina, hiperinsulinemia), activa el sistema renina-angiotensina, comprime el riñón con grasa y se asocia a apnea del sueño. Por eso bajar de peso es uno de los tratamientos no farmacológicos más potentes.", "Obesidad e hipertensión"),
    ]),

    "fp-sistemica": s("robbins-hta guyton-hta harrison", [
      cad("A", "De la presión alta al daño de órgano", "Causa|Presión arterial elevada sostenida|Carga mecánica constante sobre corazón y vasos.", "Mecanismo|Remodelado vascular y disfunción endotelial|Arteriolas más gruesas, arterias grandes más rígidas, aterosclerosis acelerada.", "Alteración funcional|Más poscarga y menos perfusión|El ventrículo izquierdo se hipertrofia; los órganos reciben flujo por vasos estrechos.", "Manifestación|Daño de órgano blanco|Hipertrofia ventricular, albuminuria, retinopatía, lesiones cerebrales silenciosas.", "Complicación|Eventos|ACV, infarto, insuficiencia cardíaca, enfermedad renal crónica, disección aórtica."),
      t("B", "El ventrículo izquierdo hipertrofiado se relaja peor (disfunción diastólica): necesita más presión de llenado, la aurícula izquierda se dilata y aparece la fibrilación auricular. Además, el músculo engrosado necesita más oxígeno y tiene menos capilares por fibra: hay isquemia aunque las coronarias estén sanas.", "El corazón hipertenso"),
      q("B", "hta-fps-1", "fisiopatologia", 2, "¿Por qué la hipertensión de años favorece la fibrilación auricular?", "La hipertrofia ventricular empeora la relajación, sube la presión de llenado, la aurícula izquierda se dilata y se fibrosa: sustrato para la fibrilación.",
        "+Porque la hipertrofia sube la presión de llenado y dilata la aurícula izquierda|La aurícula dilatada y fibrosada sostiene la arritmia.",
        "-Porque la presión alta daña el nódulo sinusal directamente|No es el mecanismo principal.",
        "-Porque los antihipertensivos la producen|No es la explicación.",
        "-Porque baja el potasio siempre|Solo en algunos casos (diuréticos, aldosteronismo)."),
    ]),

    "anatomia-patologica": s("robbins-hta", [
      t("A", "Corazón: hipertrofia concéntrica del ventrículo izquierdo. Riñón: nefroesclerosis benigna (riñones de tamaño reducido, superficie granular, arterioloesclerosis hialina). Cerebro: microinfartos lacunares, microhemorragias, aneurismas de Charcot-Bouchard en arterias perforantes. Aorta: medionecrosis y riesgo de disección."),
      t("B", "Los aneurismas de Charcot-Bouchard explican la localización típica de la hemorragia cerebral hipertensiva: ganglios basales, tálamo, protuberancia y cerebelo, territorios de arterias perforantes finas.", "Hemorragia hipertensiva"),
    ]),

    manifestaciones: s("argente-hta harrison", [
      t("A", "La hipertensión es casi siempre asintomática. La cefalea, los mareos o la epistaxis no son buenos marcadores: aparecen igual en personas normotensas. Los síntomas suelen corresponder al daño de órgano o a una complicación: disnea (insuficiencia cardíaca), dolor de pecho, déficit neurológico, alteraciones visuales."),
      t("B", "Algunas pistas apuntan a causas secundarias: debilidad muscular y calambres (hipopotasemia del aldosteronismo), crisis de palpitaciones, sudoración y cefalea (feocromocitoma), ronquidos y somnolencia (apnea), estrías y obesidad central (Cushing).", "Pistas de hipertensión secundaria"),
      q("A", "hta-man-1", "clinica", 1, "¿Cómo se presenta la mayoría de las personas con hipertensión?", "La mayoría está asintomática: por eso se la llama «asesina silenciosa» y se mide la presión en toda consulta.",
        "+Sin síntomas|Se descubre al medir la presión.",
        "-Con cefalea occipital matinal|Es infrecuente y poco específica.",
        "-Con epistaxis|No es más frecuente que en normotensos.",
        "-Con palpitaciones|Orientan a otras causas."),
    ]),

    semiologia: s("argente-hta consenso-hta-ar", [
      t("A", "La técnica decide el diagnóstico: paciente sentado, 5 minutos de reposo, espalda apoyada, piernas sin cruzar, brazo a la altura del corazón, manguito del tamaño adecuado, sin café ni tabaco en los 30 minutos previos. Se mide en los dos brazos la primera vez (se sigue con el más alto) y se repite la medición."),
      tab("B", "Errores que cambian la presión", "Error|Efecto", [
        "Manguito chico para el brazo|Sobreestima la presión",
        "Brazo colgando por debajo del corazón|Sobreestima",
        "Hablar durante la toma|Sobreestima",
        "Espalda sin apoyo o piernas cruzadas|Sobreestima",
        "Medir una sola vez|Valor poco representativo",
      ]),
      t("B", "El examen busca daño de órgano y causas: fondo de ojo, soplos carotídeos y abdominales, pulsos (incluidos los femorales), signos de insuficiencia cardíaca, índice de masa corporal y perímetro de cintura.", "Examen físico dirigido"),
      q("A", "hta-sem-1", "clinica", 1, "¿Qué pasa con la presión medida si el manguito es chico para el brazo del paciente?", "El manguito chico necesita más presión para ocluir la arteria: sobreestima la presión y puede llevar a diagnosticar o tratar de más.",
        "+Sobreestima la presión|Hay que elegir el manguito según la circunferencia del brazo.",
        "-La subestima|Eso ocurre con un manguito demasiado grande.",
        "-No cambia|Cambia de forma importante.",
        "-Solo cambia la frecuencia cardíaca|Cambia la presión."),
      q("B", "hta-sem-2", "clinica", 2, "Un joven hipertenso tiene pulsos femorales débiles y retrasados respecto del radial. ¿Qué sospechás?", "La diferencia radio-femoral en un joven hipertenso es la pista de una coartación de aorta.",
        "+Coartación de aorta|Presión alta en brazos y baja en piernas.",
        "-Hiperaldosteronismo|No produce diferencia de pulsos.",
        "-Feocromocitoma|Da crisis adrenérgicas.",
        "-Hipertensión primaria|Los pulsos son simétricos."),
    ]),

    diagnostico: s("consenso-hta-ar esh", [
      t("A", "El diagnóstico tiene tres pasos: confirmar la hipertensión (mediciones repetidas o monitoreo fuera del consultorio), evaluar el riesgo cardiovascular global y el daño de órgano, y buscar causas secundarias cuando hay pistas."),
      t("B", "El monitoreo ambulatorio de 24 horas (MAPA) y el monitoreo domiciliario (MDPA) confirman el diagnóstico, detectan guardapolvo blanco y enmascarada, y muestran el patrón nocturno. Una presión que no baja de noche (non-dipper) se asocia a más riesgo y a causas como apnea y enfermedad renal.", "Medir fuera del consultorio"),
      q("B", "hta-dx-1", "diagnostico", 2, "¿Qué estudio detecta la hipertensión de guardapolvo blanco?", "Medir fuera del consultorio (MAPA o monitoreo domiciliario) muestra que la presión es normal en la vida diaria.",
        "+Monitoreo ambulatorio de 24 horas o domiciliario|Compara la presión en la consulta con la de la vida diaria.",
        "-Electrocardiograma|Busca hipertrofia, no el fenotipo.",
        "-Ecocardiograma|Evalúa daño cardíaco.",
        "-Repetir la toma en la misma consulta|Sigue siendo una medición en consultorio."),
    ], ["Umbrales diagnósticos del MAPA (24 h, diurno, nocturno) y del monitoreo domiciliario según la guía vigente."]),

    criterios: s("consenso-hta-ar esh msal-hta", [
      tab("A", "Umbrales de hipertensión según el método (guías con 140/90 en consultorio)", "Método|Umbral (mmHg)", [
        "Consultorio|140/90 o más",
        "MAPA, promedio de 24 horas|130/80 o más",
        "MAPA, promedio diurno|135/85 o más",
        "MAPA, promedio nocturno|120/70 o más",
        "Monitoreo domiciliario|135/85 o más",
      ]),
      t("B", "Con valores muy altos (grado 3) o con daño de órgano evidente, el diagnóstico puede hacerse en una sola visita: no hace falta esperar más mediciones para empezar a tratar.", "Cuándo no esperar"),
      q("B", "hta-cri-1", "diagnostico", 2, "¿Cuál es el umbral del promedio domiciliario a partir del cual se considera hipertensión?", "Fuera del consultorio los umbrales son más bajos: en domicilio, 135/85 mmHg.",
        "+135/85 mmHg|La presión en domicilio es habitualmente menor que en la consulta.",
        "-140/90 mmHg|Es el umbral de consultorio.",
        "-120/80 mmHg|Es un valor normal en consultorio.",
        "-160/100 mmHg|Corresponde a grado 2 en consultorio."),
    ], ["Umbrales según la guía vigente (algunas guías usan 130/80 en consultorio y otros cortes fuera de él)."]),

    laboratorio: s("consenso-hta-ar msal-hta", [
      t("A", "Estudios iniciales de todo hipertenso: creatinina con filtrado estimado, ionograma (sodio y potasio), glucemia, perfil lipídico, ácido úrico, orina completa y relación albúmina/creatinina en orina, hemograma. Buscan daño renal, factores de riesgo asociados y pistas de causas secundarias."),
      t("B", "La albuminuria es un marcador precoz de daño vascular y renal, y cambia la elección del fármaco: con albuminuria se prefieren IECA o ARA II. El potasio bajo antes de tratar orienta a aldosteronismo; durante el tratamiento, a efecto de diuréticos.", "Qué cambia la conducta"),
      q("A", "hta-lab-1", "diagnostico", 1, "¿Para qué se pide la relación albúmina/creatinina en orina en un hipertenso?", "Detecta daño renal y vascular temprano, que aumenta el riesgo y orienta a usar IECA o ARA II.",
        "+Para detectar daño renal temprano y orientar el fármaco|Es daño de órgano blanco.",
        "-Para diagnosticar la hipertensión|El diagnóstico es por la presión.",
        "-Para buscar infección urinaria|No es su función.",
        "-Para medir la hidratación|No sirve para eso."),
    ]),

    imagenes: s("consenso-hta-ar harrison", [
      t("A", "Electrocardiograma en todos: hipertrofia ventricular, fibrilación auricular, isquemia. Ecocardiograma si hay sospecha de daño cardíaco o el ECG es anormal. Fondo de ojo, sobre todo si la hipertensión es grave o hay diabetes. Ecografía renal y Doppler cuando se sospecha enfermedad renal o estenosis de la arteria renal."),
      tab("B", "Retinopatía hipertensiva (clasificación clásica de Keith-Wagener)", "Grado|Hallazgo", [
        "I|Estrechamiento arteriolar",
        "II|Cruces arteriovenosos patológicos",
        "III|Hemorragias en llama y exudados algodonosos",
        "IV|Edema de papila",
      ], "Hemorragias, exudados o edema de papila indican daño grave y, con presión muy alta, una emergencia."),
      q("B", "hta-img-1", "diagnostico", 2, "¿Qué hallazgo del fondo de ojo indica una emergencia hipertensiva en un paciente con 220/130 mmHg?", "Hemorragias, exudados y sobre todo edema de papila indican daño agudo: es una emergencia (hipertensión maligna).",
        "+Edema de papila con hemorragias y exudados|Es daño de órgano agudo.",
        "-Estrechamiento arteriolar leve|Es crónico y no define emergencia.",
        "-Fondo de ojo normal|No indica emergencia.",
        "-Cruces arteriovenosos|Son cambios crónicos."),
    ]),

    diferenciales: s("argente-hta harrison", [
      t("A", "Ante una presión elevada hay que diferenciar: hipertensión sostenida, guardapolvo blanco, error de técnica, elevación reactiva (dolor, ansiedad, retención urinaria, abstinencia) y causas secundarias. En la guardia, separar la urgencia sin daño de órgano de la emergencia con daño agudo."),
      tab("B", "Urgencia o emergencia", "Rasgo|Presión muy elevada sin daño agudo|Emergencia hipertensiva", [
        "Daño de órgano agudo|No|Sí: encefalopatía, ACV, síndrome coronario, edema agudo de pulmón, disección, insuficiencia renal aguda, eclampsia",
        "Dónde se trata|Ambulatorio, con control cercano|Internación, a menudo en terapia intensiva",
        "Cómo se baja|Oral, en horas a días|Intravenoso, con metas según el órgano afectado",
      ]),
      q("B", "hta-dif-1", "diferencial", 2, "Un paciente tiene 200/115 mmHg, está asintomático y el examen no muestra daño agudo. ¿Qué es?", "Sin daño de órgano agudo no es emergencia: se ajusta el tratamiento oral y se controla de cerca, sin bajar la presión de golpe.",
        "+Hipertensión grave sin daño agudo (urgencia)|Se trata por vía oral, bajando en horas a días.",
        "-Emergencia hipertensiva|Requiere daño de órgano agudo.",
        "-Hipertensión de guardapolvo blanco|No se puede afirmar con una toma.",
        "-Crisis que requiere nitroprusiato inmediato|Bajar rápido sin necesidad puede producir isquemia."),
    ]),

    ...HTA_2,
  },
};
