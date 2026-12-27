import type { ExpedienteManual } from "../types";
import { SEPSIS_2 } from "./sepsis-2";
import { SEPSIS_ORAL } from "./sepsis-oral";
import { cad, corr, perla, q, s, t, tab } from "./kit";

/*
 * Expediente de sepsis y shock séptico. Definiciones según Sepsis-3; tiempos, volúmenes y metas en "verificar"
 * (dependen de la edición vigente de la Surviving Sepsis Campaign).
 */
export const SEPSIS_EXPEDIENTE: ExpedienteManual = {
  id: "sepsis",
  campaign: "sepsis",
  resumen:
    "Disfunción de órganos que pone en riesgo la vida, causada por una respuesta desregulada del huésped a una infección. Es tiempo-dependiente: reconocerla temprano, cultivar, dar antibiótico, reanimar y controlar el foco cambia la mortalidad.",
  relacionados: ["nac", "urinaria", "meningitis", "abdomen", "lesion-renal-aguda"],
  oral: SEPSIS_ORAL,
  secciones: {
    definicion: s("sepsis-3 ssc", [
      t("A", "Según el consenso Sepsis-3, la sepsis es una disfunción orgánica que amenaza la vida, causada por una respuesta desregulada del huésped a la infección. La disfunción orgánica se mide como un aumento agudo de 2 o más puntos en la escala SOFA. El shock séptico es el subgrupo con alteraciones circulatorias y celulares tan graves que aumentan claramente la mortalidad: necesita vasopresores para mantener la presión arterial media en 65 mmHg o más y tiene lactato mayor de 2 mmol/L a pesar de una reanimación con líquidos adecuada."),
      t("B", "La definición cambió el foco: lo que define la sepsis no es la inflamación (los viejos criterios de SIRS: fiebre, taquicardia, taquipnea, leucocitosis) sino la disfunción de órganos. Una infección con fiebre y taquicardia sin disfunción orgánica no es sepsis; una infección con confusión e hipotensión, sí. Por eso desapareció el término «sepsis grave».", "Por qué se abandonó el SIRS"),
      perla("C", "El SIRS era muy sensible y poco específico: lo cumplen muchos pacientes con infecciones banales y también pacientes sin infección (pancreatitis, trauma, quemaduras). Y había pacientes con disfunción orgánica que no lo cumplían."),
      q("A", "sep-def-1", "conocimiento", 1, "¿Qué define a la sepsis según Sepsis-3?", "La disfunción orgánica que pone en riesgo la vida por una respuesta desregulada a la infección, medida como un aumento de 2 o más puntos en el SOFA.",
        "+Disfunción orgánica por una respuesta desregulada a la infección|Se mide con un aumento agudo de 2 o más puntos de SOFA.",
        "-Infección con dos criterios de SIRS|Era la definición antigua, abandonada.",
        "-Bacteriemia|Puede haber sepsis sin hemocultivos positivos y bacteriemia sin sepsis.",
        "-Fiebre alta con leucocitosis|Es inflamación, no necesariamente disfunción de órganos."),
      q("B", "sep-def-2", "conocimiento", 2, "¿Qué dos condiciones definen el shock séptico?", "Necesidad de vasopresores para mantener una presión media de 65 mmHg o más y lactato mayor de 2 mmol/L pese a líquidos adecuados.",
        "+Vasopresores para una presión media de 65 o más y lactato mayor de 2 pese a líquidos|Ambas condiciones juntas.",
        "-Presión sistólica menor de 90 en una toma|Una toma no define shock.",
        "-Lactato mayor de 4 sin hipotensión|No cumple la definición de shock.",
        "-Hemocultivos positivos con fiebre|No define shock."),
    ], ["Definiciones y escala SOFA de la versión vigente de Sepsis-3 y de la Surviving Sepsis Campaign."]),

    clasificacion: s("sepsis-3 mandell", [
      t("A", "Se clasifica por la gravedad (infección, sepsis, shock séptico), por el foco (respiratorio, urinario, abdominal, piel y partes blandas, sistema nervioso central, catéteres, sin foco evidente) y por el lugar de adquisición (comunitaria o asociada al cuidado de la salud), que cambia los gérmenes probables y el antibiótico empírico."),
      tab("A", "Focos más frecuentes", "Foco|Gérmenes frecuentes|Pista", [
        "Respiratorio|Neumococo, Haemophilus, Staphylococcus aureus, bacilos gramnegativos|Tos, disnea, infiltrado",
        "Urinario|Escherichia coli y otras enterobacterias|Disuria, puño percusión, leucocituria",
        "Abdominal|Enterobacterias, anaerobios, enterococo|Dolor, peritonismo, cirugía reciente",
        "Piel y partes blandas|Estreptococo, Staphylococcus aureus; polimicrobiana en la fascitis|Celulitis, dolor desproporcionado",
        "Catéter|Estafilococos, gramnegativos, Candida|Catéter con flogosis o sin otro foco",
      ]),
      q("B", "sep-cla-1", "conocimiento", 2, "¿Por qué importa si la sepsis es comunitaria o asociada al cuidado de la salud?", "Cambian los gérmenes probables y la resistencia: el antibiótico empírico debe cubrir los patógenos del lugar de adquisición.",
        "+Porque cambian los gérmenes y su resistencia, y con eso el antibiótico empírico|Los intrahospitalarios incluyen más multirresistentes.",
        "-Porque la comunitaria no es grave|Puede ser igual de grave.",
        "-Solo por razones estadísticas|Cambia el tratamiento.",
        "-Porque cambia la definición de sepsis|La definición es la misma."),
    ]),

    epidemiologia: s("ssc harrison", [
      t("A", "La sepsis es una de las principales causas de muerte en el mundo y la primera causa de muerte en las terapias intensivas no coronarias. La mortalidad del shock séptico es alta. Son más vulnerables los extremos de la vida, los inmunosuprimidos, las personas con enfermedades crónicas y los internados con dispositivos invasivos."),
      t("B", "Muchos sobrevivientes no vuelven al estado previo: quedan con debilidad, deterioro cognitivo, problemas de salud mental y más reinternaciones (síndrome post-sepsis).", "Después de la sepsis"),
      q("A", "sep-epi-1", "conocimiento", 1, "¿Quiénes tienen más riesgo de sepsis?", "Edades extremas, inmunosupresión, enfermedades crónicas y dispositivos invasivos.",
        "+Edades extremas, inmunosuprimidos, enfermos crónicos e internados con dispositivos|Son los grupos de mayor riesgo.",
        "-Solo los internados en terapia intensiva|La mayoría empieza en la comunidad.",
        "-Solo los jóvenes deportistas|No son un grupo de riesgo.",
        "-Solo quienes tienen VIH|Es uno de varios grupos."),
    ], ["Cifras de incidencia y mortalidad según los datos vigentes."]),

    etiologia: s("mandell harrison", [
      t("A", "Cualquier infección puede causar sepsis: bacterias (las más frecuentes, gramnegativas y grampositivas), hongos (Candida en internados), virus (influenza, dengue, SARS-CoV-2) y parásitos (malaria). En una proporción importante no se identifica el germen."),
      q("A", "sep-eti-1", "conocimiento", 1, "¿Hace falta un hemocultivo positivo para diagnosticar sepsis?", "No: en buena parte de las sepsis los cultivos son negativos. El diagnóstico es clínico, por infección sospechada o confirmada con disfunción orgánica.",
        "+No: el diagnóstico es infección sospechada más disfunción orgánica|Los cultivos se toman pero no son requisito.",
        "-Sí, siempre|Muchas sepsis tienen cultivos negativos.",
        "-Solo en niños|Tampoco en niños.",
        "-Solo si hay fiebre|La fiebre no es requisito."),
    ]),

    factores: s("mandell ssc", [
      t("A", "Factores del huésped: edad, diabetes, enfermedad renal o hepática crónica, cáncer, quimioterapia, corticoides, asplenia, alcoholismo, desnutrición. Factores de la atención: catéteres, sondas, ventilación mecánica, cirugía. Factores del germen: virulencia y resistencia."),
      t("B", "La asplenia (anatómica o funcional, como en la drepanocitosis) predispone a sepsis fulminante por bacterias encapsuladas: neumococo, meningococo y Haemophilus. Por eso esas personas reciben vacunas específicas.", "Asplenia"),
      q("B", "sep-fac-1", "integracion", 2, "Un paciente esplenectomizado hace 5 años tiene fiebre y se deteriora en pocas horas. ¿Qué gérmenes temés?", "Sin bazo se pierde la defensa contra bacterias encapsuladas: neumococo, meningococo y Haemophilus influenzae.",
        "+Bacterias encapsuladas: neumococo, meningococo, Haemophilus|La sepsis post-esplenectomía puede ser fulminante.",
        "-Micobacterias|No es el riesgo característico.",
        "-Virus respiratorios|No explican la sepsis fulminante típica.",
        "-Parásitos intestinales|No son el riesgo de la asplenia."),
    ]),

    anatomia: s("latarjet-sepsis", [
      t("A", "La anatomía importa para el foco y su control: vía urinaria (obstrucción por litiasis con pielonefritis), vía biliar (colangitis), peritoneo (perforación), espacios profundos de cuello y pelvis, fascias (fascitis necrotizante). El control del foco es muchas veces anatómico: drenar, desobstruir, desbridar o retirar un dispositivo."),
      corr("B", "Vía urinaria superior", "Orina que drena libre del riñón a la vejiga", "Obstrucción (litiasis) con orina infectada a presión", "Pielonefritis obstructiva con sepsis: necesita desobstrucción urgente además del antibiótico"),
    ]),

    histologia: s("robbins-sepsis abbas", [
      t("A", "El endotelio es el órgano central de la sepsis: se activa, expresa moléculas de adhesión, pierde el glicocálix y se vuelve permeable. El resultado es edema intersticial, mala microcirculación y coagulación activada en los microvasos."),
      q("B", "sep-his-1", "fisiopatologia", 2, "¿Por qué el paciente séptico se edematiza después de recibir líquidos?", "El endotelio activado y sin glicocálix se vuelve permeable: parte del líquido pasa al intersticio.",
        "+Porque el endotelio dañado pierde la barrera y el líquido sale al intersticio|Fuga capilar por pérdida del glicocálix.",
        "-Porque el riñón retiene todo el líquido|No es la causa principal.",
        "-Porque los antibióticos producen edema|No es la explicación.",
        "-Porque aumenta la albúmina|La albúmina suele bajar."),
    ]),

    fisiologia: s("guyton-sepsis abbas", [
      t("A", "Normalmente la respuesta inmune innata reconoce al germen por patrones moleculares (PAMP) mediante receptores como los tipo Toll, libera citocinas, recluta neutrófilos y contiene la infección en el lugar. La entrega de oxígeno a los tejidos depende del gasto cardíaco, la hemoglobina y la saturación."),
      t("B", "La respuesta normal es local y proporcional. En la sepsis se vuelve sistémica y desregulada: la inflamación, la coagulación y la inmunosupresión ocurren a la vez y dañan al propio huésped.", "Qué falla"),
      q("A", "sep-fis-1", "fisiopatologia", 1, "¿De qué depende la entrega de oxígeno a los tejidos?", "Del gasto cardíaco y del contenido arterial de oxígeno (hemoglobina y saturación).",
        "+Del gasto cardíaco, la hemoglobina y la saturación|Son los componentes de la entrega de oxígeno.",
        "-Solo de la presión arterial|La presión es necesaria pero no suficiente.",
        "-Solo de la frecuencia respiratoria|No determina la entrega directamente.",
        "-De la temperatura|No es un determinante directo."),
    ]),

    bioquimica: s("guyton-sepsis harrison", [
      t("A", "El lactato se forma cuando el piruvato no entra al ciclo de Krebs. En la sepsis sube por hipoperfusión (metabolismo anaerobio), pero también por estímulo adrenérgico de la glucólisis en el músculo y por menor eliminación hepática. Por eso el lactato alto es un marcador de gravedad, aunque no siempre signifique falta de oxígeno."),
      q("B", "sep-bio-1", "fisiopatologia", 2, "¿Por qué el lactato sube en la sepsis aunque la entrega de oxígeno sea normal?", "Además de la hipoperfusión, las catecolaminas aceleran la glucólisis y el hígado lo elimina peor: el lactato es marcador de gravedad, no solo de hipoxia.",
        "+Por glucólisis aumentada por catecolaminas y menor depuración hepática|No todo lactato alto es hipoxia tisular.",
        "-Porque los antibióticos lo producen|No es la causa.",
        "-Porque los riñones lo fabrican|El riñón no es la fuente principal.",
        "-No sube si la entrega es normal|Puede subir igual."),
    ]),

    "fp-molecular": s("abbas robbins-sepsis", [
      cad("A", "De la infección a la respuesta desregulada", "Reconocimiento|PAMP y DAMP activan receptores tipo Toll|Productos del germen (como la endotoxina) y del tejido dañado.", "Señal|Citocinas proinflamatorias|TNF, IL-1, IL-6 se liberan en exceso.", "Efectos|Activación del endotelio y de la coagulación|Más permeabilidad, vasodilatación por óxido nítrico, trombosis en microvasos.", "Contrarregulación|Inmunosupresión|Apoptosis de linfocitos y anergia: aparecen infecciones secundarias.", "Resultado|Disfunción de órganos|Mala perfusión y daño celular directo."),
      t("B", "La coagulación activada por el factor tisular, con anticoagulantes naturales consumidos (proteína C, antitrombina) y fibrinólisis inhibida, lleva a microtrombosis y, en su extremo, a coagulación intravascular diseminada: trombosis y sangrado a la vez.", "Coagulación"),
    ]),

    "fp-sistemica": s("guyton-sepsis harrison", [
      cad("A", "Fisiopatología del shock séptico", "Causa|Respuesta desregulada a la infección|Citocinas y óxido nítrico en exceso.", "Mecanismo|Vasodilatación y fuga capilar|Baja la resistencia vascular y el volumen efectivo.", "Alteración funcional|Shock distributivo|Hipotensión con gasto cardíaco inicialmente normal o alto; además puede haber depresión miocárdica.", "Manifestación|Hipoperfusión|Piel moteada, oliguria, confusión, lactato alto.", "Complicación|Disfunción multiorgánica|Riñón, pulmón (distrés), hígado, coagulación, cerebro."),
      t("B", "El shock séptico temprano suele ser «caliente»: extremidades tibias, pulso amplio, gasto alto con resistencia baja. Si avanza o se agrega disfunción miocárdica, se enfría. Un paciente frío y moteado tiene peor pronóstico.", "Shock caliente y frío"),
      q("B", "sep-fps-1", "fisiopatologia", 2, "¿Qué tipo de shock es el shock séptico y por qué?", "Es distributivo: la vasodilatación por óxido nítrico y la fuga capilar bajan la resistencia y el volumen efectivo, con gasto cardíaco inicialmente normal o alto.",
        "+Distributivo, por vasodilatación y fuga capilar|La resistencia vascular sistémica cae.",
        "-Cardiogénico, por infarto|Puede haber depresión miocárdica, pero el mecanismo principal es distributivo.",
        "-Obstructivo, por embolia|No es el mecanismo.",
        "-Hipovolémico puro, por hemorragia|No hay pérdida de sangre."),
    ]),

    "anatomia-patologica": s("robbins-sepsis", [
      t("A", "Hallazgos: necrosis tubular aguda en el riñón, daño alveolar difuso en el pulmón (distrés), necrosis centrolobulillar en el hígado, microtrombos en múltiples órganos en la coagulación intravascular, hemorragia suprarrenal bilateral en la meningococcemia (síndrome de Waterhouse-Friderichsen)."),
      q("C", "sep-ap-1", "integracion", 3, "Una adolescente con meningococcemia fulminante y púrpura queda en shock refractario. ¿Qué hallazgo de autopsia es característico?", "La hemorragia suprarrenal bilateral (Waterhouse-Friderichsen) se asocia a la meningococcemia y contribuye al shock por insuficiencia suprarrenal.",
        "+Hemorragia suprarrenal bilateral|Síndrome de Waterhouse-Friderichsen.",
        "-Infarto de miocardio|No es el característico.",
        "-Cirrosis|Es crónica y no se relaciona.",
        "-Glomerulonefritis membranosa|No se asocia."),
    ]),

    manifestaciones: s("argente-sepsis harrison", [
      t("A", "Signos de infección (fiebre o hipotermia, foco) más signos de disfunción orgánica: confusión o somnolencia, taquipnea, hipotensión, oliguria, piel moteada con relleno capilar lento, ictericia, sangrados o petequias. En personas mayores o inmunosuprimidas la fiebre puede faltar y la confusión ser el único signo."),
      q("A", "sep-man-1", "clinica", 1, "¿Cuál puede ser el único signo de sepsis en una persona mayor?", "En personas mayores la fiebre puede faltar: la confusión aguda o el deterioro funcional pueden ser la primera señal.",
        "+Confusión aguda o deterioro del estado general|La presentación atípica es frecuente.",
        "-Fiebre muy alta siempre|Puede no tener fiebre o tener hipotermia.",
        "-Bradicardia|Lo habitual es taquicardia.",
        "-Hipertensión|Tiende a la hipotensión."),
    ]),

    semiologia: s("argente-sepsis ssc", [
      t("A", "El examen busca dos cosas: el foco (pulmón, abdomen, orina, piel, catéteres, meninges) y la perfusión (presión, frecuencia, estado mental, diuresis, relleno capilar, piel moteada). El relleno capilar prolongado y el moteado de rodillas son signos simples de hipoperfusión que se pueden seguir en la cama."),
      tab("B", "qSOFA (pantalla rápida fuera de la terapia intensiva)", "Criterio|Valor", [
        "Frecuencia respiratoria|22 por minuto o más",
        "Estado mental|Alterado",
        "Presión sistólica|100 mmHg o menos",
      ], "Dos o más predicen peor evolución; no se recomienda usarlo solo para descartar sepsis."),
      q("B", "sep-sem-1", "clinica", 2, "¿Para qué sirve el qSOFA?", "Identifica pacientes con infección y mayor riesgo de mala evolución; no es un criterio diagnóstico ni alcanza solo para descartar sepsis.",
        "+Para identificar riesgo de mala evolución en pacientes con infección|No reemplaza al SOFA ni descarta sepsis.",
        "-Para diagnosticar sepsis|El diagnóstico es por aumento del SOFA.",
        "-Para elegir el antibiótico|No guía el antibiótico.",
        "-Para decidir el alta|No es su función."),
    ], ["Lugar del qSOFA y de otras herramientas de pantalla según la Surviving Sepsis Campaign vigente."]),

    diagnostico: s("sepsis-3 ssc", [
      t("A", "Sepsis = infección sospechada o confirmada + disfunción orgánica (aumento del SOFA de 2 o más). En la práctica: reconocer temprano al paciente con infección y signos de alarma, medir lactato, tomar hemocultivos y buscar el foco, sin demorar el tratamiento."),
      q("A", "sep-dx-1", "diagnostico", 1, "¿Qué se necesita para diagnosticar sepsis?", "Infección sospechada o confirmada con disfunción orgánica.",
        "+Infección sospechada o confirmada más disfunción orgánica|Es la definición operativa.",
        "-Fiebre y leucocitosis|Son signos de inflamación.",
        "-Procalcitonina alta|Es un marcador, no el criterio.",
        "-Hemocultivo positivo|No es requisito."),
    ]),

    criterios: s("sepsis-3", [
      tab("A", "Qué evalúa el SOFA", "Sistema|Variable", [
        "Respiratorio|PaO2/FiO2",
        "Coagulación|Plaquetas",
        "Hígado|Bilirrubina",
        "Cardiovascular|Presión arterial media y vasopresores",
        "Sistema nervioso|Escala de Glasgow",
        "Riñón|Creatinina o diuresis",
      ], "Cada sistema suma de 0 a 4. Se asume SOFA basal 0 si no hay disfunción previa conocida."),
      q("B", "sep-cri-1", "diagnostico", 2, "¿Qué sistemas evalúa el SOFA?", "Respiratorio, coagulación, hígado, cardiovascular, sistema nervioso y riñón.",
        "+Respiratorio, coagulación, hígado, cardiovascular, neurológico y renal|Seis sistemas de 0 a 4 puntos.",
        "-Temperatura, frecuencia cardíaca, frecuencia respiratoria y leucocitos|Son los criterios de SIRS.",
        "-Solo presión y lactato|Son parte de la definición de shock.",
        "-Edad y comorbilidades|No forman parte del SOFA."),
    ], ["Puntos de corte de cada variable del SOFA."]),

    laboratorio: s("ssc harrison", [
      t("A", "Lactato (marcador de gravedad y guía de reanimación), hemocultivos (dos pares antes del antibiótico, sin demorarlo), cultivos del foco, hemograma, función renal, hepatograma, coagulograma, gases, glucemia. La procalcitonina puede ayudar a decidir cuándo suspender el antibiótico."),
      q("A", "sep-lab-1", "diagnostico", 1, "¿Cuándo se toman los hemocultivos en la sospecha de sepsis?", "Antes del antibiótico, siempre que no lo demore: el antibiótico negativiza los cultivos, pero la demora del antibiótico aumenta la mortalidad.",
        "+Antes del antibiótico, sin demorarlo|Dos pares de sitios distintos.",
        "-Después de 48 horas de antibiótico|Ya estarían negativizados.",
        "-Solo si el paciente tiene más de 39 °C|La fiebre no es requisito.",
        "-No hacen falta|Permiten ajustar el tratamiento."),
      q("B", "sep-lab-2", "diagnostico", 2, "¿Qué indica un lactato que no baja a las horas de la reanimación?", "Persistencia de hipoperfusión o de la causa: obliga a reevaluar volumen, vasopresores, foco y antibiótico.",
        "+Que la hipoperfusión o la causa persisten y hay que reevaluar|La depuración del lactato se asocia a mejor evolución.",
        "-Que el paciente está curado|Es lo contrario.",
        "-Que hay que suspender los líquidos siempre|Depende de la evaluación de volumen.",
        "-Nada: el lactato no tiene valor|Es un marcador pronóstico importante."),
    ]),

    imagenes: s("ssc mandell", [
      t("A", "Las imágenes buscan el foco y si es drenable: radiografía de tórax, ecografía (vía urinaria obstruida, vesícula y vía biliar, colecciones abdominales, derrames), tomografía cuando el foco no aparece o se sospecha una colección. La ecografía a la cabecera también ayuda a evaluar la función cardíaca y el volumen."),
      q("B", "sep-img-1", "diagnostico", 2, "Una mujer con pielonefritis y shock séptico no mejora en horas. ¿Qué imagen pedís y para qué?", "Ecografía renal para buscar obstrucción o absceso: una vía urinaria obstruida infectada necesita desobstrucción urgente.",
        "+Ecografía renal para buscar obstrucción o absceso|El control del foco cambia la evolución.",
        "-Resonancia de cerebro|No responde la pregunta.",
        "-Ninguna: solo cambiar el antibiótico|Sin control del foco no mejora.",
        "-Densitometría ósea|No tiene relación."),
    ]),

    diferenciales: s("harrison argente-sepsis", [
      t("A", "Otras causas de shock e inflamación sistémica: shock hipovolémico (hemorragia, deshidratación), cardiogénico (infarto), obstructivo (tromboembolismo pulmonar, taponamiento), anafilaxia, insuficiencia suprarrenal, pancreatitis, reacciones a fármacos, golpe de calor, tormenta tiroidea."),
      tab("B", "Shocks según el perfil hemodinámico", "Tipo|Gasto cardíaco|Resistencia vascular|Presión venosa central", [
        "Distributivo (séptico, anafiláctico)|Normal o alto|Baja|Baja o normal",
        "Hipovolémico|Bajo|Alta|Baja",
        "Cardiogénico|Bajo|Alta|Alta",
        "Obstructivo|Bajo|Alta|Alta",
      ]),
      q("B", "sep-dif-1", "diferencial", 2, "Hipotensión con extremidades calientes, pulso amplio y resistencia vascular baja. ¿Qué tipo de shock sugiere?", "El perfil de gasto alto con resistencia baja es el del shock distributivo, como el séptico o el anafiláctico.",
        "+Distributivo|Vasodilatación con gasto alto.",
        "-Cardiogénico|Tendría gasto bajo y extremidades frías.",
        "-Hipovolémico|Resistencia alta y extremidades frías.",
        "-Obstructivo|Gasto bajo y presión venosa alta."),
      q("C", "sep-dif-2", "diferencial", 3, "Paciente que toma corticoides crónicos, en shock que no responde a líquidos ni a vasopresores, con hiponatremia e hiperpotasemia. ¿Qué agregás a la sospecha?", "Insuficiencia suprarrenal (crisis addisoniana): se trata con hidrocortisona; en la sepsis es otra razón para considerarla.",
        "+Insuficiencia suprarrenal aguda|La suspensión o el estrés con eje suprimido producen crisis.",
        "-Hipotiroidismo|No produce este cuadro agudo típico.",
        "-Feocromocitoma|Da hipertensión.",
        "-Sobrecarga de líquidos|No explica la hiperpotasemia y la hiponatremia con shock refractario."),
    ]),

    ...SEPSIS_2,
  },
};
