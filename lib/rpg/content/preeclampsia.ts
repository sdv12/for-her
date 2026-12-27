import type { ExpedienteManual } from "../types";
import { PREECLAMPSIA_2 } from "./preeclampsia-2";
import { PREECLAMPSIA_ORAL } from "./preeclampsia-oral";
import { cad, corr, perla, q, s, t, tab } from "./kit";

/*
 * Expediente de preeclampsia y trastornos hipertensivos del embarazo. Umbrales, criterios de gravedad, semanas de
 * finalización y dosis en "verificar" (dependen de la guía vigente).
 */
export const PREECLAMPSIA_EXPEDIENTE: ExpedienteManual = {
  id: "preeclampsia",
  campaign: "preeclampsia",
  resumen:
    "Trastorno del embarazo que empieza en la placenta y se expresa en el endotelio materno: hipertensión desde la semana 20 con proteinuria o daño de órganos. Puede llegar a eclampsia y síndrome HELLP; el tratamiento definitivo es terminar el embarazo, y el sulfato de magnesio previene las convulsiones.",
  relacionados: ["embarazo", "hta", "lesion-renal-aguda", "acv", "coronaria"],
  oral: PREECLAMPSIA_ORAL,
  secciones: {
    definicion: s("rpg-msal-the williams", [
      t("A", "La preeclampsia es la hipertensión arterial (140/90 mmHg o más en dos tomas) que aparece desde la semana 20 de gestación en una mujer previamente normotensa, acompañada de proteinuria o, en su ausencia, de signos de daño de órganos: plaquetopenia, aumento de transaminasas, aumento de la creatinina, edema de pulmón o síntomas neurológicos y visuales. La eclampsia es la aparición de convulsiones en una mujer con preeclampsia, sin otra causa."),
      t("B", "La definición actual ya no exige proteinuria: una embarazada hipertensa con plaquetas bajas o transaminasas altas tiene preeclampsia aunque la orina sea normal. El edema dejó de ser criterio porque es frecuente en embarazos normales.", "Lo que cambió"),
      q("A", "pe-def-1", "conocimiento", 1, "¿Qué define la preeclampsia?", "Hipertensión desde la semana 20 con proteinuria o con daño de órganos, en una mujer previamente normotensa.",
        "+Hipertensión desde la semana 20 con proteinuria o daño de órganos|La proteinuria ya no es obligatoria si hay daño de órganos.",
        "-Edema de miembros inferiores en el tercer trimestre|Es frecuente en embarazos normales y no es criterio.",
        "-Hipertensión antes de la semana 20|Eso es hipertensión crónica.",
        "-Convulsiones en el embarazo|Las convulsiones en la preeclampsia definen la eclampsia."),
      q("B", "pe-def-2", "conocimiento", 2, "Embarazada de 32 semanas con TA 150/95, proteinuria negativa y plaquetas de 85 000. ¿Tiene preeclampsia?", "Sí: la hipertensión desde la semana 20 con plaquetopenia cumple la definición aunque no haya proteinuria.",
        "+Sí, porque la plaquetopenia es daño de órgano aunque no haya proteinuria|La proteinuria no es imprescindible.",
        "-No, porque no tiene proteinuria|La definición actual acepta el daño de órganos.",
        "-No, es una hipertensión gestacional benigna|La plaquetopenia la excluye.",
        "-Solo si tiene edemas|El edema no es criterio."),
    ], ["Umbrales de presión, proteinuria y daño de órganos según la guía vigente."]),

    clasificacion: s("rpg-msal-the williams", [
      tab("A", "Trastornos hipertensivos del embarazo", "Tipo|Cuándo aparece|Qué lo define", [
        "Hipertensión crónica|Antes del embarazo o antes de la semana 20|Hipertensión previa; persiste después del puerperio",
        "Hipertensión gestacional|Desde la semana 20|Hipertensión sin proteinuria ni daño de órganos",
        "Preeclampsia|Desde la semana 20|Hipertensión con proteinuria o daño de órganos",
        "Preeclampsia sobreimpuesta|En una hipertensa crónica|Aparecen proteinuria nueva, daño de órganos o empeoramiento brusco",
        "Eclampsia|Embarazo, parto o puerperio|Convulsiones en una mujer con preeclampsia",
      ]),
      t("B", "Se habla de preeclampsia con criterios de gravedad cuando hay presión de 160/110 o más, plaquetopenia, transaminasas al doble, creatinina en aumento, edema de pulmón, dolor en epigastrio o hipocondrio derecho, cefalea intensa o alteraciones visuales. El síndrome HELLP (hemólisis, enzimas hepáticas elevadas y plaquetas bajas) es una forma grave. Por el momento de aparición se separa la preeclampsia temprana (antes de las 34 semanas), más grave y ligada a la placenta, de la tardía.", "Gravedad y momento"),
      q("A", "pe-cla-1", "diferencial", 1, "Embarazada de 12 semanas con TA 150/95 en dos controles. ¿Qué tipo de hipertensión es?", "Antes de la semana 20 la hipertensión se considera crónica (previa al embarazo).",
        "+Hipertensión crónica|Aparece antes de la semana 20.",
        "-Preeclampsia|Aparece desde la semana 20.",
        "-Hipertensión gestacional|Aparece desde la semana 20.",
        "-Eclampsia|Requiere convulsiones."),
      q("B", "pe-cla-2", "diferencial", 2, "Embarazada de 36 semanas con TA 145/92, sin proteinuria, laboratorio y síntomas normales. ¿Qué es?", "Hipertensión gestacional: hipertensión desde la semana 20 sin proteinuria ni daño de órganos. Se vigila porque puede evolucionar a preeclampsia.",
        "+Hipertensión gestacional, con vigilancia porque puede progresar|Sin proteinuria ni daño de órganos.",
        "-Preeclampsia grave|No tiene criterios de daño ni de gravedad.",
        "-Hipertensión crónica|Apareció después de la semana 20.",
        "-Normal en el tercer trimestre|La hipertensión nunca es normal en el embarazo."),
    ]),

    epidemiologia: s("rpg-oms-pe msal-prenatal", [
      t("A", "Los trastornos hipertensivos complican una proporción importante de los embarazos y son una de las principales causas de muerte materna en el mundo y en la Argentina, junto con la hemorragia y la infección. Son también causa frecuente de prematurez indicada y de restricción del crecimiento fetal. La mayoría de las muertes son evitables con control prenatal, diagnóstico temprano y tratamiento oportuno."),
      q("A", "pe-epi-1", "conocimiento", 1, "¿Por qué la preeclampsia es un problema de salud pública?", "Es una causa principal de muerte materna y de prematurez, y la mayoría de esas muertes son evitables con control prenatal y tratamiento oportuno.",
        "+Porque es una causa principal de muerte materna evitable y de prematurez|Se previene y se detecta en el control prenatal.",
        "-Porque es muy rara|Es frecuente.",
        "-Porque solo afecta al feto|Afecta a la madre y al feto.",
        "-Porque no tiene tratamiento|Tiene tratamiento y prevención."),
    ], ["Prevalencia y lugar entre las causas de muerte materna según los datos nacionales vigentes."]),

    etiologia: s("williams robbins", [
      t("A", "La causa está en la placenta: la invasión del trofoblasto es insuficiente y las arterias espirales no se remodelan. La placenta queda mal perfundida y libera factores que dañan el endotelio materno. Sin placenta no hay preeclampsia (también ocurre en la mola hidatiforme, sin feto), y la enfermedad empieza a resolverse cuando la placenta sale."),
      q("A", "pe-eti-1", "fisiopatologia", 1, "¿Cuál es el órgano de origen de la preeclampsia?", "La placenta: su mala implantación inicia la enfermedad, y el alumbramiento inicia su resolución.",
        "+La placenta|Por eso el tratamiento definitivo es terminar el embarazo.",
        "-El riñón materno|Es un órgano afectado, no el origen.",
        "-El hígado materno|Es un órgano afectado, no el origen.",
        "-El feto|Puede ocurrir sin feto, como en la mola."),
    ]),

    factores: s("rpg-oms-pe williams", [
      tab("A", "Factores de riesgo", "Riesgo alto|Riesgo moderado", [
        "Preeclampsia en un embarazo previo|Primer embarazo",
        "Hipertensión crónica|Edad materna avanzada",
        "Diabetes previa al embarazo|Obesidad",
        "Enfermedad renal crónica|Antecedente familiar de preeclampsia",
        "Lupus o síndrome antifosfolipídico|Intervalo largo entre embarazos",
        "Embarazo múltiple|Fertilización asistida",
      ], "Los factores de alto riesgo, o varios moderados, indican aspirina preventiva según la guía."),
      q("B", "pe-fac-1", "integracion", 2, "¿Por qué el embarazo múltiple aumenta el riesgo de preeclampsia?", "Hay más masa placentaria, y con ella más factores antiangiogénicos liberados a la circulación materna.",
        "+Por mayor masa placentaria y más factores antiangiogénicos|La enfermedad depende de la placenta.",
        "-Porque las madres de gemelos son mayores|No es la explicación principal.",
        "-Porque los fetos producen angiotensina|No es el mecanismo.",
        "-No lo aumenta|Es un factor de riesgo alto."),
    ], ["Clasificación de factores de riesgo alto y moderado según la guía vigente."]),

    anatomia: s("williams latarjet", [
      t("A", "La sangre llega al útero por las arterias uterinas y sus ramas, que terminan en las arterias espirales de la decidua. En el embarazo normal el trofoblasto invade esas arterias, reemplaza su capa muscular y las convierte en vasos anchos, de baja resistencia y sin capacidad de contraerse, que llenan el espacio intervelloso de la placenta."),
      corr("B", "Arterias espirales", "Remodeladas por el trofoblasto: anchas, de baja resistencia", "Sin remodelar: estrechas, musculares, de alta resistencia", "Placenta mal perfundida; en el doppler, arterias uterinas con resistencia alta y escotadura protodiastólica"),
      q("B", "pe-ana-1", "diagnostico", 2, "¿Qué muestra el doppler de arterias uterinas cuando la invasión trofoblástica falló?", "Resistencia alta, a veces con escotadura protodiastólica: las arterias espirales siguen siendo musculares.",
        "+Resistencia alta con escotadura protodiastólica|Las arterias no se remodelaron.",
        "-Resistencia baja como en el embarazo normal|Es lo esperable cuando la invasión fue correcta.",
        "-Flujo invertido en la vena umbilical|No es el hallazgo de las uterinas.",
        "-Nada: el doppler uterino no evalúa la placentación|Sí la evalúa."),
    ]),

    histologia: s("robbins williams", [
      t("A", "El trofoblasto tiene un citotrofoblasto que prolifera, un sincitiotrofoblasto que cubre las vellosidades y produce hormonas, y un trofoblasto extravelloso que invade la decidua y las arterias espirales. En la preeclampsia esa invasión se queda en la decidua y no alcanza el miometrio. En la placenta se ven infartos, aterosis aguda de las arterias deciduales y vellosidades con signos de isquemia."),
      q("C", "pe-his-1", "fisiopatologia", 3, "¿Qué célula falla en su función invasora en la preeclampsia?", "El trofoblasto extravelloso, que debería invadir y remodelar las arterias espirales hasta el miometrio.",
        "+El trofoblasto extravelloso|Su invasión queda superficial.",
        "-El neumocito tipo II|No tiene relación.",
        "-El hepatocito|Es un órgano blanco, no el origen.",
        "-El linfocito B fetal|No es la célula responsable."),
    ]),

    fisiologia: s("guyton-emb williams", [
      t("A", "En el embarazo normal baja la resistencia vascular, la presión desciende en el segundo trimestre, aumentan el volumen plasmático y el gasto cardíaco, y el filtrado glomerular sube cerca de la mitad, por lo que la creatinina baja. La embarazada normal se vuelve resistente al efecto presor de la angiotensina II."),
      perla("B", "Como el filtrado aumenta, una creatinina «normal» para una no embarazada puede ser alta en el embarazo. Y en la preeclampsia se pierde la resistencia a la angiotensina II: los vasos responden de más."),
      q("B", "pe-fis-1", "fisiopatologia", 2, "¿Por qué una creatinina de 1,1 mg/dL es preocupante en una embarazada?", "Porque en el embarazo el filtrado glomerular aumenta y la creatinina normal es más baja: 1,1 ya indica caída de la función renal.",
        "+Porque el filtrado sube en el embarazo y la creatinina esperada es más baja|Un valor «normal» puede ser patológico.",
        "-No es preocupante|En el embarazo indica disfunción renal.",
        "-Porque el feto produce creatinina|No es la explicación.",
        "-Porque la creatinina siempre es baja en mujeres|El cambio se debe al embarazo."),
    ]),

    bioquimica: s("williams robbins", [
      t("A", "La placenta isquémica libera tirosina cinasa 1 soluble similar a fms (sFlt-1), un receptor soluble que atrapa al factor de crecimiento endotelial vascular (VEGF) y al factor de crecimiento placentario (PlGF), y endoglina soluble, que bloquea al TGF-beta. Sin esas señales el endotelio materno se vuelve disfuncional: produce menos óxido nítrico y prostaciclina y más endotelina y tromboxano. La relación sFlt-1/PlGF en sangre ayuda a predecir la preeclampsia."),
      q("B", "pe-bio-1", "fisiopatologia", 2, "¿Qué hace el sFlt-1 que libera la placenta isquémica?", "Es un receptor soluble que secuestra el VEGF y el PlGF: el endotelio materno pierde esas señales y se vuelve disfuncional.",
        "+Secuestra el VEGF y el PlGF y deja al endotelio sin esas señales|Por eso es un factor antiangiogénico.",
        "-Estimula la formación de vasos nuevos en la madre|Es antiangiogénico.",
        "-Aumenta el óxido nítrico materno|El óxido nítrico disminuye.",
        "-Es una hormona tiroidea placentaria|Es un receptor soluble, no una hormona."),
    ], ["Uso clínico y puntos de corte de la relación sFlt-1/PlGF según la guía vigente."]),

    "fp-molecular": s("williams robbins", [
      cad("A", "De la placenta al endotelio materno", "Placentación|Invasión trofoblástica insuficiente|Las arterias espirales no se remodelan.", "Isquemia|Placenta mal perfundida y con estrés oxidativo|Primera etapa, sin síntomas.", "Mensajeros|Liberación de sFlt-1 y endoglina soluble|Factores antiangiogénicos a la circulación materna.", "Endotelio|Disfunción endotelial sistémica|Menos óxido nítrico y prostaciclina, más endotelina y tromboxano.", "Síndrome materno|Hipertensión y daño de órganos|Segunda etapa: la enfermedad clínica."),
      t("B", "Por eso se describe en dos etapas: una placentaria temprana y silenciosa, y una materna, sistémica, con la clínica. La preeclampsia es una enfermedad del endotelio materno causada por la placenta.", "Dos etapas"),
    ]),

    "fp-sistemica": s("williams guyton-emb", [
      cad("A", "Fisiopatología sistémica", "Causa|Disfunción endotelial difusa|Por los factores antiangiogénicos.", "Mecanismo|Vasoconstricción, fuga capilar y activación plaquetaria|Sube la resistencia vascular y baja el volumen intravascular.", "Alteración funcional|Hipoperfusión de órganos|Riñón, hígado, cerebro, placenta.", "Manifestación|Hipertensión, proteinuria, plaquetopenia, transaminasas altas, cefalea, escotomas|Cada órgano muestra su daño.", "Complicación|Eclampsia, HELLP, desprendimiento de placenta, edema de pulmón, ACV|Y del lado fetal, restricción del crecimiento."),
      t("B", "La preeclámptica está hipertensa pero con el volumen intravascular contraído por la fuga capilar: por eso la reposición agresiva de líquidos puede provocar edema de pulmón, y los diuréticos empeoran la perfusión placentaria.", "Hipertensa pero «seca»"),
      q("B", "pe-fps-1", "fisiopatologia", 2, "¿Por qué la preeclámptica tiene riesgo de edema de pulmón si se le pasan muchos líquidos?", "Porque la fuga capilar por la disfunción endotelial y la presión oncótica baja hacen que el líquido salga al intersticio pulmonar.",
        "+Por fuga capilar y presión oncótica baja|El líquido sale al intersticio.",
        "-Porque el corazón de la embarazada es pequeño|No es la explicación.",
        "-Porque el feto consume el líquido|No es el mecanismo.",
        "-No tiene riesgo|Es una complicación conocida."),
      q("C", "pe-fps-2", "fisiopatologia", 3, "¿Por qué aparece dolor en epigastrio o en el hipocondrio derecho en la preeclampsia grave?", "Por isquemia y edema hepático que distienden la cápsula de Glisson; puede preceder al hematoma subcapsular y a la rotura hepática.",
        "+Por isquemia y edema del hígado que distienden la cápsula de Glisson|Es un signo de gravedad.",
        "-Por gastritis por el hierro|Es un error frecuente que retrasa el diagnóstico.",
        "-Por contracciones uterinas|No se localizan en el epigastrio.",
        "-Por cálculos en la vesícula siempre|No explica el cuadro con hipertensión."),
    ]),

    "anatomia-patologica": s("robbins williams", [
      t("A", "En el riñón la lesión característica es la endoteliosis glomerular: células endoteliales tumefactas que ocluyen la luz de los capilares, lo que explica la proteinuria y la caída del filtrado. En el hígado, necrosis periportal y hemorragias que pueden formar un hematoma subcapsular. En el cerebro, edema vasogénico de predominio posterior (síndrome de encefalopatía posterior reversible) y hemorragias. En la placenta, infartos y aterosis aguda."),
      q("B", "pe-ap-1", "fisiopatologia", 2, "¿Cuál es la lesión renal característica de la preeclampsia?", "La endoteliosis glomerular: el endotelio tumefacto ocluye los capilares y produce proteinuria y caída del filtrado.",
        "+Endoteliosis glomerular|Es reversible después del parto.",
        "-Glomerulonefritis con semilunas|No es la lesión típica.",
        "-Nefropatía diabética nodular|No tiene relación.",
        "-Poliquistosis renal|Es una enfermedad hereditaria distinta."),
    ]),

    manifestaciones: s("williams schwarcz", [
      t("A", "Muchas veces es asintomática y se descubre por la presión en el control prenatal. Los síntomas indican gravedad: cefalea intensa que no cede, alteraciones visuales (escotomas, visión borrosa, fotopsias), dolor en epigastrio o hipocondrio derecho, náuseas y vómitos en el tercer trimestre, disnea por edema de pulmón, disminución de la diuresis. La ganancia brusca de peso por edema puede acompañar."),
      perla("B", "El «dolor de estómago» de una embarazada del tercer trimestre con presión alta no es gastritis hasta que se demuestre lo contrario: puede ser el hígado distendido de una preeclampsia grave o de un HELLP."),
      q("A", "pe-man-1", "clinica", 1, "Embarazada de 34 semanas con cefalea intensa y escotomas. ¿Qué medís primero?", "La presión arterial: los síntomas neurológicos y visuales son signos de gravedad de la preeclampsia y anuncian riesgo de eclampsia.",
        "+La presión arterial, porque son síntomas de gravedad de preeclampsia|Anuncian riesgo de eclampsia.",
        "-La glucemia y nada más|No es lo prioritario.",
        "-Nada: es una migraña del embarazo|No se asume sin descartar preeclampsia.",
        "-La temperatura|No orienta este cuadro."),
    ]),

    semiologia: s("schwarcz msal-prenatal", [
      t("A", "La presión se mide con la mujer sentada, después de unos minutos de reposo, con el brazo a la altura del corazón y manguito adecuado, en dos tomas. Se buscan edemas generalizados (de cara y manos), reflejos osteotendinosos exaltados o clonus, dolor a la palpación en el hipocondrio derecho, signos de edema de pulmón, y se evalúa al feto (altura uterina, latidos, movimientos)."),
      q("B", "pe-sem-1", "clinica", 2, "¿Qué significa encontrar clonus en una preeclámptica?", "Hiperexcitabilidad del sistema nervioso central: indica riesgo de eclampsia y es un dato de gravedad.",
        "+Hiperexcitabilidad neurológica con riesgo de eclampsia|Se toma como signo de gravedad.",
        "-Un hallazgo normal del embarazo|No es normal.",
        "-Intoxicación por magnesio|El magnesio en exceso abole los reflejos.",
        "-Una lesión de médula espinal|No es la explicación en este contexto."),
    ]),

    diagnostico: s("rpg-msal-the williams", [
      cad("A", "Enfoque ante una embarazada hipertensa", "Confirmar|Presión de 140/90 o más bien medida, en dos tomas|Con 160/110 o más no se espera: se trata.", "Ubicar en el tiempo|¿Antes o después de la semana 20?|Separa la crónica de la gestacional y la preeclampsia.", "Buscar daño|Proteinuria, hemograma, transaminasas, LDH, creatinina|Y síntomas neurológicos, visuales y epigástricos.", "Evaluar al feto|Ecografía, crecimiento, líquido, doppler, monitoreo|La placenta enferma también afecta al feto.", "Clasificar la gravedad|Con o sin criterios de gravedad, HELLP, eclampsia|Decide dónde y cuándo terminar el embarazo."),
      q("A", "pe-dx-1", "diagnostico", 1, "Embarazada de 30 semanas con TA 146/94 en el control. ¿Qué hacés después de confirmar la presión?", "Busco proteinuria y daño de órganos (hemograma, transaminasas, LDH, creatinina), pregunto síntomas de gravedad y evalúo al feto.",
        "+Busco proteinuria, daño de órganos y síntomas, y evalúo al feto|Así se clasifica el trastorno.",
        "-Le indico un diurético y control en un mes|Los diuréticos no se usan y el control es inmediato.",
        "-Nada: es normal al final del embarazo|La hipertensión no es normal.",
        "-Le indico enalapril|Está contraindicado en el embarazo."),
    ]),

    criterios: s("rpg-msal-the williams", [
      tab("A", "Criterios de gravedad", "Órgano|Criterio", [
        "Presión|160 de sistólica o 110 de diastólica o más",
        "Sangre|Plaquetas menores de 100 000; hemólisis",
        "Hígado|Transaminasas al doble o más; dolor en epigastrio o hipocondrio derecho",
        "Riñón|Creatinina en aumento u oliguria",
        "Pulmón|Edema de pulmón",
        "Sistema nervioso|Cefalea intensa persistente, alteraciones visuales, convulsiones",
      ]),
      t("B", "HELLP: hemólisis (LDH alta, esquistocitos en el frotis, bilirrubina indirecta alta, haptoglobina baja), enzimas hepáticas elevadas y plaquetas bajas. Puede aparecer con presión solo levemente elevada e incluso en el puerperio.", "HELLP"),
      q("B", "pe-cri-1", "diagnostico", 2, "¿Qué tres alteraciones definen el síndrome HELLP?", "Hemólisis, enzimas hepáticas elevadas y plaquetas bajas.",
        "+Hemólisis, enzimas hepáticas elevadas y plaquetas bajas|Es la sigla en inglés.",
        "-Hipertensión, edema y proteinuria|Es la tríada clásica de la preeclampsia.",
        "-Hiperglucemia, cetonas y acidosis|Es la cetoacidosis.",
        "-Fiebre, ictericia y dolor|Es la tríada de Charcot."),
    ], ["Valores de corte de cada criterio de gravedad y de HELLP según la guía vigente."]),

    laboratorio: s("rpg-msal-the williams", [
      t("A", "Proteinuria (índice proteína/creatinina en una muestra aislada o proteinuria de 24 horas; la tira reactiva solo como pantalla), hemograma con plaquetas, frotis, LDH, bilirrubina, transaminasas, creatinina, ácido úrico, coagulograma si hay plaquetopenia o desprendimiento. Se repiten periódicamente porque la enfermedad progresa. La relación sFlt-1/PlGF ayuda a predecir o descartar la evolución a corto plazo."),
      q("B", "pe-lab-1", "diagnostico", 2, "Preeclámptica con LDH muy alta, esquistocitos y bilirrubina indirecta elevada. ¿Qué indica?", "Hemólisis microangiopática: es parte del síndrome HELLP.",
        "+Hemólisis microangiopática, parte del HELLP|Los esquistocitos son glóbulos fragmentados.",
        "-Anemia ferropénica|No da esquistocitos ni LDH muy alta.",
        "-Error de laboratorio|Es un hallazgo con significado.",
        "-Colestasis del embarazo|Da bilirrubina directa y prurito, no esquistocitos."),
    ], ["Punto de corte del índice proteína/creatinina según la guía vigente."]),

    imagenes: s("williams schwarcz", [
      t("A", "La ecografía obstétrica evalúa el crecimiento fetal (restricción), el líquido amniótico y la placenta. El doppler de la arteria umbilical, la cerebral media y el ductus venoso evalúa el bienestar fetal y ayuda a decidir el momento del nacimiento. El doppler de arterias uterinas en el primer y segundo trimestre identifica mujeres de riesgo. En la madre, ecografía hepática si se sospecha hematoma, e imagen cerebral si hay convulsiones atípicas o déficit focal."),
      q("C", "pe-img-1", "diagnostico", 3, "En una preeclámptica con restricción del crecimiento, el doppler muestra flujo diastólico ausente en la arteria umbilical. ¿Qué significa?", "Resistencia placentaria muy alta con compromiso fetal: indica vigilancia estrecha y suele adelantar el nacimiento según la edad gestacional.",
        "+Resistencia placentaria muy alta con compromiso fetal|Adelanta la decisión del nacimiento.",
        "-Un hallazgo normal del tercer trimestre|El flujo diastólico debe estar presente.",
        "-Que el feto está sobrehidratado|No es el significado.",
        "-Que la madre se curó|Es un dato de gravedad fetal."),
    ]),

    diferenciales: s("williams harrison", [
      tab("A", "Diferenciales", "Diagnóstico|Pista que lo separa", [
        "Hipertensión crónica|Hipertensión antes de la semana 20",
        "Hipertensión gestacional|Sin proteinuria ni daño de órganos",
        "Hígado graso agudo del embarazo|Hipoglucemia, falla hepática, coagulopatía marcada; la hipertensión puede faltar",
        "Púrpura trombótica trombocitopénica y síndrome urémico hemolítico|Plaquetopenia y hemólisis desproporcionadas, fallo renal o neurológico; no mejoran con el parto",
        "Lupus con nefritis|Antecedentes, complemento bajo, sedimento activo",
        "Epilepsia u otra causa de convulsiones|Antecedente, sin hipertensión ni proteinuria",
      ]),
      q("B", "pe-dif-1", "diferencial", 2, "Una convulsión en una embarazada de 35 semanas hipertensa sin antecedentes de epilepsia. ¿Qué es hasta que se demuestre lo contrario?", "Eclampsia: se trata con sulfato de magnesio, se controla la presión y se planifica el nacimiento.",
        "+Eclampsia|Toda convulsión en una preeclámptica se trata como eclampsia.",
        "-Epilepsia de comienzo tardío|Primero se piensa en eclampsia.",
        "-Hipoglucemia|Se descarta, pero no es lo primero.",
        "-Crisis de pánico|No produce convulsiones tónico-clónicas."),
      q("C", "pe-dif-2", "diferencial", 3, "Embarazada de 35 semanas con náuseas, ictericia, glucemia de 45 y coagulopatía grave, con presión casi normal. ¿Qué sospechás además del HELLP?", "Hígado graso agudo del embarazo: la hipoglucemia y la falla hepática con coagulopatía marcada lo distinguen. También se trata terminando el embarazo.",
        "+Hígado graso agudo del embarazo|La hipoglucemia es una pista clave.",
        "-Hepatitis A sin relación con el embarazo|No explica la hipoglucemia y la coagulopatía tan marcadas.",
        "-Colestasis intrahepática del embarazo|Da prurito y ácidos biliares altos, no falla hepática.",
        "-Diabetes gestacional|Da hiperglucemia."),
    ]),

    ...PREECLAMPSIA_2,
  },
};
