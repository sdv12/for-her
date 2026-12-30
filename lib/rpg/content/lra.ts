import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de lesión renal aguda. Umbrales de diálisis, dosis y criterios KDIGO en "verificar".
 */

export const FARMACOS_LRA: Record<string, Farmaco> = {
  "gluconato-calcio": {
    id: "gluconato-calcio",
    nombre: "Gluconato de calcio",
    grupo: "Sales de calcio; estabilizadores de membrana",
    diana: "Membrana de las células del miocardio y umbral de excitabilidad.",
    mecanismo: "El calcio eleva el umbral de despolarización de las células cardíacas y contrarresta el efecto de la hiperpotasemia sobre la membrana. No baja el potasio en sangre: solo protege al corazón mientras otras medidas lo desplazan a las células o lo eliminan.",
    efectos: "Estabiliza la membrana del miocardio en minutos y revierte los cambios del electrocardiograma por hiperpotasemia; el efecto dura poco tiempo.",
    indicaciones: "Hiperpotasemia con cambios en el electrocardiograma o potasio muy alto; hipocalcemia sintomática; intoxicación por bloqueantes cálcicos.",
    contraindicaciones: "Precaución en la intoxicación digitálica; no mezclar con bicarbonato en la misma vía porque precipita.",
    adversos: "Irritación venosa y necrosis si se extravasa, bradicardia si se infunde rápido, hipercalcemia con dosis repetidas.",
    interacciones: "Con digoxina puede favorecer arritmias; precipita con bicarbonato y fosfatos en la misma vía.",
    eleccion: "Se elige primero en la hiperpotasemia con electrocardiograma alterado porque protege al corazón en minutos mientras se baja el potasio.",
    fuentes: ["goodman-lr", "kdigo-lr"],
    verificar: ["Dosis, ritmo de infusión y repetición según la guía vigente."],
  },
};

export const LRA_ORAL: PreguntaOral[] = [
  oral("rlra-or-def", 1, "definicion", "¿Cómo define y clasifica la lesión renal aguda?",
    "Es la caída rápida del filtrado glomerular, en horas o días, que se detecta por el aumento de la creatinina o la disminución de la diuresis. Se clasifica en tres estadios según cuánto sube la creatinina respecto de la basal o cuánto y por cuánto tiempo baja la diuresis. Por la causa se divide en prerrenal, renal o parenquimatosa y posrenal u obstructiva.",
    "rlra-or-causas",
    "Caída rápida del filtrado|caida rapida del filtrado|¿Qué es la lesión renal aguda?|Es la caída rápida del filtrado glomerular en horas o días.",
    "Creatinina o diuresis|creatinina;diuresis|¿Cómo se detecta?|Por el aumento de la creatinina o la disminución de la diuresis.",
    "Tres estadios|tres estadios|¿Cómo se clasifica la gravedad?|En tres estadios según la creatinina y la diuresis.",
    "Prerrenal, renal y posrenal|prerrenal;posrenal|¿Cómo se clasifica por la causa?|En prerrenal, renal o parenquimatosa y posrenal."),
  oral("rlra-or-causas", 2, "etiologia", "¿Cuáles son las causas según el mecanismo?",
    "Prerrenales: hipovolemia por vómitos, diarrea o sangrado, shock, insuficiencia cardíaca, cirrosis, y fármacos como antiinflamatorios, IECA y diuréticos. Renales: necrosis tubular aguda por isquemia sostenida o tóxicos como contraste, aminoglucósidos y rabdomiólisis; nefritis intersticial por fármacos; glomerulonefritis; vasculares. Posrenales: obstrucción de la vía urinaria, como la hiperplasia de próstata, los cálculos o los tumores.",
    null,
    "Prerrenal por hipovolemia y fármacos|hipovolemia;antiinflamatorios|¿Qué causas prerrenales hay?|Hipovolemia, shock, insuficiencia cardíaca y fármacos como antiinflamatorios.",
    "Necrosis tubular aguda|necrosis tubular aguda|¿Cuál es la causa renal más frecuente?|La necrosis tubular aguda por isquemia o tóxicos.",
    "Nefritis intersticial por fármacos|nefritis intersticial|¿Qué otra causa renal se asocia a fármacos?|La nefritis intersticial aguda por fármacos.",
    "Obstrucción de la vía urinaria|obstruccion;prostata|¿Qué es la causa posrenal?|La obstrucción de la vía urinaria, como la próstata o cálculos."),
  oral("rlra-or-potasio", 2, "comp-agudas", "¿Cómo trata una hiperpotasemia grave en la lesión renal aguda?",
    "Hago un electrocardiograma. Si hay cambios, doy gluconato de calcio para estabilizar el miocardio. Después desplazo el potasio a las células con insulina y glucosa y salbutamol nebulizado. Luego lo elimino con diuréticos de asa si hay diuresis, resinas o diálisis si no responde. Suspendo los fármacos que suben el potasio y controlo la glucemia y el potasio de forma seriada.",
    null,
    "Electrocardiograma primero|electrocardiograma|¿Qué hacés primero?|Un electrocardiograma para ver si el corazón está afectado.",
    "Gluconato de calcio|gluconato de calcio|¿Qué das si hay cambios?|Gluconato de calcio para estabilizar el miocardio.",
    "Insulina con glucosa y salbutamol|insulina y glucosa;salbutamol|¿Cómo lo desplazás a las células?|Con insulina y glucosa y salbutamol nebulizado.",
    "Diálisis si no responde|dialisis|¿Qué hacés si no responde?|Indico diálisis si las medidas no alcanzan."),
  oral("rlra-or-dialisis", 3, "indicaciones", "¿Cuándo indica diálisis de urgencia?",
    "Ante complicaciones que no responden al tratamiento médico: hiperpotasemia grave, acidosis metabólica grave, sobrecarga de volumen con edema de pulmón que no responde a diuréticos, uremia con encefalopatía, pericarditis o sangrado, y algunas intoxicaciones dializables como el litio, el metanol o el etilenglicol. Una regla para recordar son las vocales: ácido, electrolitos, intoxicaciones, sobrecarga y uremia.",
    null,
    "Hiperpotasemia refractaria|hiperpotasemia grave|¿Qué alteración electrolítica?|La hiperpotasemia grave que no responde.",
    "Acidosis grave|acidosis metabolica grave|¿Qué alteración ácido-base?|La acidosis metabólica grave que no responde.",
    "Sobrecarga con edema de pulmón|edema de pulmon|¿Qué pasa con el volumen?|La sobrecarga con edema de pulmón refractario.",
    "Uremia con encefalopatía o pericarditis|uremia;pericarditis|¿Qué complicaciones urémicas?|La encefalopatía, la pericarditis o el sangrado urémico."),
  oral("rlra-or-prerrenal", 2, "diagnostico", "¿Cómo diferencia una lesión prerrenal de una necrosis tubular?",
    "En la prerrenal el túbulo funciona y retiene sodio: el sodio urinario es bajo, la fracción excretada de sodio es menor al uno por ciento, la orina está concentrada y el sedimento es normal; mejora rápido con volumen. En la necrosis tubular el túbulo no retiene sodio: el sodio urinario es alto, la fracción excretada mayor al dos por ciento, la orina es isostenúrica y hay cilindros granulosos. Los diuréticos alteran estos índices.",
    null,
    "Prerrenal: sodio urinario bajo|sodio urinario es bajo|¿Qué pasa con el sodio en la prerrenal?|El túbulo retiene sodio y el sodio urinario es bajo.",
    "Mejora con volumen|mejora rapido con volumen|¿Cómo responde la prerrenal?|Mejora rápido al reponer volumen.",
    "Necrosis tubular: cilindros granulosos|cilindros granulosos|¿Qué muestra el sedimento en la necrosis tubular?|Muestra cilindros granulosos de color pardo.",
    "Los diuréticos alteran los índices|diureticos alteran|¿Qué limita la interpretación?|Los diuréticos alteran los índices urinarios."),
  oral("rlra-or-obstruccion", 1, "imagenes", "¿Por qué hay que descartar siempre la obstrucción?",
    "Porque es una causa reversible y fácil de tratar. Pido una ecografía renal y vesical para buscar hidronefrosis y globo vesical. Si hay retención urinaria, coloco una sonda vesical, y si la obstrucción es más alta, se drena con catéter o nefrostomía. Después de liberar la obstrucción vigilo la poliuria posobstructiva y los electrolitos.",
    null,
    "Causa reversible|reversible|¿Por qué la buscás siempre?|Porque es reversible y fácil de tratar.",
    "Ecografía renal y vesical|ecografia renal;hidronefrosis|¿Con qué la buscás?|Con una ecografía renal y vesical que muestra hidronefrosis.",
    "Sonda vesical si hay retención|sonda vesical|¿Qué hacés si hay retención?|Coloco una sonda vesical para drenar la vejiga.",
    "Vigilar la poliuria posobstructiva|poliuria posobstructiva|¿Qué vigilás después?|La poliuria posobstructiva y los electrolitos."),
];

export const LRA_EXPEDIENTE: ExpedienteManual = {
  id: "lesion-renal-aguda",
  campaign: "lesion-renal-aguda",
  resumen:
    "Caída rápida del filtrado glomerular, detectada por el aumento de la creatinina o la caída de la diuresis, clasificada en tres estadios. Las causas se dividen en prerrenales (hipovolemia, shock, fármacos), renales (necrosis tubular aguda, nefritis intersticial, glomerulonefritis) y posrenales (obstrucción). El manejo es tratar la causa, optimizar el volumen, suspender nefrotóxicos, ajustar dosis, tratar la hiperpotasemia, la acidosis y la sobrecarga, e indicar diálisis ante complicaciones refractarias.",
  relacionados: ["erc", "sepsis", "ic", "cirrosis", "diarrea"],
  oral: LRA_ORAL,
  secciones: {
    definicion: s("kdigo-lr harrison-lr", [
      t("A", "La lesión renal aguda es la disminución brusca de la función renal, en horas o días, con acumulación de productos nitrogenados y alteración del agua, los electrolitos y el equilibrio ácido-base. Se define por el aumento de la creatinina respecto de la basal o por la caída de la diuresis durante un tiempo determinado. Reemplazó al término insuficiencia renal aguda para incluir los grados leves."),
      q("A", "rlra-def-1", "conocimiento", 1, "¿Con qué dos parámetros se define la lesión renal aguda?", "Con el aumento de la creatinina en sangre y la disminución de la diuresis.",
        "+Con la creatinina y la diuresis|Son los dos criterios de la definición.",
        "-Con el hemograma y la glucemia|No definen la función renal.",
        "-Solo con una ecografía|La imagen no define la lesión renal.",
        "-Con la presión arterial|No define la función renal."),
    ], ["Umbrales de creatinina y diuresis según la guía vigente."]),

    clasificacion: s("kdigo-lr", [
      tab("A", "Clasificación por mecanismo", "Tipo|Mecanismo|Ejemplos", [
        "Prerrenal|Menor perfusión renal|Hipovolemia, shock, insuficiencia cardíaca, antiinflamatorios",
        "Renal|Daño del parénquima|Necrosis tubular, nefritis intersticial, glomerulonefritis",
        "Posrenal|Obstrucción urinaria|Próstata, cálculos, tumores, sonda tapada",
      ]),
      q("B", "rlra-cla-1", "clinica", 2, "Un paciente con hiperplasia prostática y anuria brusca. ¿Qué tipo de lesión renal pensás primero?", "Una posrenal por retención urinaria, que se confirma con globo vesical o ecografía.",
        "+Posrenal por retención urinaria|Se confirma con ecografía o globo vesical.",
        "-Prerrenal por deshidratación|La anuria brusca con próstata sugiere obstrucción.",
        "-Una glomerulonefritis|No es lo primero a pensar.",
        "-Ninguna, es normal|La anuria nunca es normal."),
    ]),

    epidemiologia: s("harrison-lr", [
      t("A", "La lesión renal aguda es frecuente en los pacientes internados y muy frecuente en terapia intensiva, sobre todo con sepsis, cirugía mayor o shock. En la comunidad se asocia a deshidratación por diarrea o vómitos, al uso de antiinflamatorios y a la obstrucción. Aumenta la mortalidad, la estadía y el riesgo de enfermedad renal crónica."),
      q("A", "rlra-epi-1", "integracion", 1, "¿Cuál es la causa más frecuente de lesión renal aguda en terapia intensiva?", "La sepsis, que produce hipoperfusión e inflamación del riñón.",
        "+La sepsis|Produce hipoperfusión e inflamación renal.",
        "-La litiasis renal|Es más rara en terapia intensiva.",
        "-La glomerulonefritis|Es mucho menos frecuente.",
        "-El tumor de vejiga|No es la causa principal."),
    ]),

    etiologia: s("harrison-lr robbins-lr", [
      t("A", "Prerrenal: vómitos, diarrea, hemorragia, quemaduras, diuréticos, shock, insuficiencia cardíaca, cirrosis con síndrome hepatorrenal, antiinflamatorios, IECA o ARA2. Renal: necrosis tubular aguda por isquemia o tóxicos (contraste, aminoglucósidos, vancomicina, rabdomiólisis, hemólisis), nefritis intersticial (betalactámicos, inhibidores de la bomba de protones, antiinflamatorios), glomerulonefritis rápidamente progresiva, microangiopatía trombótica. Posrenal: obstrucción."),
      q("B", "rlra-eti-1", "diferencial", 2, "Un hombre con aplastamiento de una pierna tiene orina oscura sin glóbulos rojos en el sedimento. ¿Qué pensás?", "Una rabdomiólisis con mioglobinuria que puede producir necrosis tubular.",
        "+Una rabdomiólisis con mioglobinuria|Puede producir necrosis tubular aguda.",
        "-Una infección urinaria|No explica el cuadro.",
        "-Una hepatitis|No explica la mioglobinuria.",
        "-Una deshidratación leve|No explica la orina oscura sin hematíes."),
    ]),

    factores: s("kdigo-lr", [
      t("A", "Edad avanzada, enfermedad renal crónica, diabetes, insuficiencia cardíaca, cirrosis, sepsis, cirugía mayor (sobre todo cardíaca), hipovolemia, uso de nefrotóxicos y de combinaciones como antiinflamatorio, IECA y diurético, contraste endovenoso en pacientes de riesgo."),
      perla("B", "La combinación de antiinflamatorio, IECA o ARA2 y diurético daña al riñón por tres vías a la vez: evitala, sobre todo en adultos mayores."),
      q("B", "rlra-fac-1", "terapeutica", 2, "¿Qué combinación de fármacos aumenta mucho el riesgo de lesión renal aguda?", "Un antiinflamatorio con un IECA o ARA2 y un diurético, porque comprometen la perfusión glomerular por tres vías.",
        "+Antiinflamatorio, IECA o ARA2 y diurético|Comprometen la perfusión por tres vías.",
        "-Paracetamol y agua|No dañan el riñón en dosis habituales.",
        "-Vitamina C y hierro|No es una combinación nefrotóxica típica.",
        "-Ninguna combinación|Hay combinaciones peligrosas."),
    ]),

    anatomia: s("guyton-lr", [
      t("A", "La nefrona tiene un glomérulo, que filtra, y un túbulo, que reabsorbe y secreta. La médula renal recibe poco oxígeno y el segmento grueso ascendente y el túbulo proximal consumen mucha energía, por eso son los más vulnerables a la isquemia. La arteriola aferente y la eferente regulan la presión de filtración."),
      corr("B", "Túbulo proximal y médula", "Alto consumo de energía con poco oxígeno", "Necrosis de las células tubulares por isquemia o tóxicos", "Caída del filtrado con cilindros granulosos"),
      q("C", "rlra-ana-1", "fisiopatologia", 3, "¿Por qué el túbulo proximal es tan vulnerable a la isquemia?", "Porque consume mucha energía para reabsorber y tiene poca reserva frente a la falta de oxígeno.",
        "+Porque consume mucha energía con poca reserva|Se daña rápido sin oxígeno.",
        "-Porque no tiene células|Tiene un epitelio muy activo.",
        "-Porque no recibe sangre|Recibe sangre, pero con poca reserva.",
        "-No es vulnerable|Es de los segmentos más vulnerables."),
    ]),

    histologia: s("robbins-lr", [
      t("A", "En la necrosis tubular aguda se ven células tubulares aplanadas, pérdida del ribete en cepillo, necrosis focal y cilindros en la luz; la membrana basal suele quedar, lo que permite la regeneración. En la nefritis intersticial hay infiltrado inflamatorio con eosinófilos. En la glomerulonefritis rápidamente progresiva hay semilunas en los glomérulos."),
      q("B", "rlra-his-1", "integracion", 2, "¿Qué hallazgo histológico define a la glomerulonefritis rápidamente progresiva?", "La presencia de semilunas en la mayoría de los glomérulos.",
        "+Semilunas en los glomérulos|Definen la forma rápidamente progresiva.",
        "-Cálculos en la pelvis renal|No es una lesión glomerular.",
        "-Riñón sin cambios|Hay lesión glomerular grave.",
        "-Quistes múltiples|Son de otra enfermedad."),
    ]),

    fisiologia: s("guyton-lr", [
      t("A", "El riñón autorregula su flujo y su filtrado dentro de un rango de presiones: dilata la arteriola aferente con prostaglandinas y contrae la eferente con angiotensina II. Cuando la perfusión cae, estos mecanismos mantienen el filtrado. Los antiinflamatorios bloquean la dilatación aferente y los IECA o ARA2 impiden la contracción eferente, por eso empeoran la lesión prerrenal."),
      q("C", "rlra-fis-1", "fisiopatologia", 3, "¿Por qué los antiinflamatorios dañan el riñón en un paciente deshidratado?", "Porque bloquean las prostaglandinas que dilatan la arteriola aferente y mantienen el filtrado cuando baja la perfusión.",
        "+Bloquean las prostaglandinas que dilatan la aferente|Cae el filtrado con poca perfusión.",
        "-Porque aumentan la presión de filtración|La disminuyen.",
        "-Porque son diuréticos potentes|No es su mecanismo.",
        "-No lo dañan|Sí lo dañan en ese contexto."),
    ]),

    bioquimica: s("guyton-lr harrison-lr", [
      t("A", "La creatinina proviene del músculo y se filtra en el glomérulo; sube con retraso respecto de la caída del filtrado y depende de la masa muscular. La urea sube también con el sangrado digestivo, los corticoides y el catabolismo. El potasio sube por menor excreción y por salida de las células en la acidosis y la lisis celular. La acidosis metabólica se debe a la retención de ácidos."),
      q("B", "rlra-bio-1", "diagnostico", 2, "¿Por qué la creatinina puede subestimar una lesión renal aguda al comienzo?", "Porque sube con retraso respecto de la caída del filtrado y depende de la masa muscular.",
        "+Porque sube con retraso y depende de la masa muscular|Al principio subestima la lesión.",
        "-Porque baja cuando cae el filtrado|Sube, no baja.",
        "-Porque no se filtra en el riñón|Se filtra en el glomérulo.",
        "-Porque es exacta desde el minuto uno|No refleja la lesión en tiempo real."),
    ]),

    "fp-molecular": s("robbins-lr", [
      cad("A", "Necrosis tubular aguda isquémica", "Isquemia|Falta de oxígeno en el túbulo|Cae el ATP.", "Daño celular|Pérdida de polaridad y del citoesqueleto|Las células se desprenden.", "Obstrucción|Cilindros en la luz|Sube la presión tubular.", "Retrofiltración|El filtrado vuelve al intersticio|Cae el filtrado efectivo.", "Reparación|Regeneración del epitelio|Recuperación en días o semanas."),
      q("C", "rlra-fpm-1", "fisiopatologia", 3, "¿Por qué la necrosis tubular aguda suele recuperarse?", "Porque la membrana basal queda intacta y el epitelio tubular puede regenerarse.",
        "+Porque la membrana basal queda y el epitelio se regenera|La recuperación lleva días o semanas.",
        "-Porque el glomérulo reemplaza al túbulo|Cada segmento tiene su función propia.",
        "-No se recupera nunca|Suele recuperarse.",
        "-Porque desaparecen los túbulos|Los túbulos se regeneran."),
    ]),

    "fp-sistemica": s("harrison-lr", [
      cad("A", "Consecuencias de la lesión renal aguda", "Retención de agua y sodio|Edema y sobrecarga|Edema de pulmón.", "Retención de potasio|Hiperpotasemia|Arritmias.", "Retención de ácidos|Acidosis metabólica|Compromiso cardiovascular.", "Uremia|Toxinas urémicas|Encefalopatía, pericarditis, sangrado.", "Fármacos|Acumulación|Toxicidad si no se ajusta la dosis."),
      q("B", "rlra-fps-1", "terapeutica", 2, "¿Por qué hay que ajustar las dosis de los fármacos en la lesión renal aguda?", "Porque los fármacos de eliminación renal se acumulan y pueden producir toxicidad.",
        "+Porque se acumulan y producen toxicidad|Los de eliminación renal en especial.",
        "-Porque el riñón los elimina más rápido|Los elimina más lento.",
        "-No hace falta ajustarlos|Hay que ajustar muchos fármacos.",
        "-Porque dejan de funcionar todos|No es el motivo."),
    ]),

    "anatomia-patologica": s("robbins-lr", [
      t("A", "Riñón aumentado de tamaño y pálido en la necrosis tubular aguda, con cilindros pigmentados en la rabdomiólisis. Nefritis intersticial con edema e infiltrado con eosinófilos. Necrosis cortical en casos graves de shock obstétrico o coagulación intravascular. Hidronefrosis con dilatación de la pelvis en la obstrucción."),
      q("B", "rlra-ap-1", "integracion", 2, "¿Qué se ve en la ecografía de un riñón con obstrucción de la vía urinaria?", "Una hidronefrosis, con dilatación de la pelvis y los cálices.",
        "+Hidronefrosis con pelvis y cálices dilatados|Es el signo de obstrucción.",
        "-Un riñón pequeño y atrófico siempre|Sugiere enfermedad crónica.",
        "-Quistes múltiples bilaterales|Sugieren poliquistosis.",
        "-Nada, la ecografía es normal|La obstrucción da hidronefrosis."),
    ]),

    manifestaciones: s("harrison-lr", [
      t("A", "A menudo asintomática y descubierta por laboratorio. Oliguria o anuria, aunque puede haber diuresis conservada. Edemas, disnea por sobrecarga, náuseas, vómitos, confusión, prurito, roce pericárdico en la uremia. Síntomas de la causa: deshidratación, fiebre y rash en la nefritis intersticial, hematuria y edemas en la glomerulonefritis, dolor lumbar o globo vesical en la obstrucción."),
      q("A", "rlra-man-1", "clinica", 1, "¿Puede haber lesión renal aguda con diuresis conservada?", "Sí: hay formas no oligúricas, por eso se miden también la creatinina y otros datos.",
        "+Sí, hay formas no oligúricas|Por eso se mide la creatinina.",
        "-No, siempre hay anuria|Hay formas no oligúricas.",
        "-Solo en los niños|También en los adultos.",
        "-Solo si toma agua|No depende de eso."),
    ]),

    semiologia: s("harrison-lr", [
      t("A", "Evaluación del volumen: presión arterial, frecuencia cardíaca, ortostatismo, mucosas, relleno capilar, ingurgitación yugular, edemas, crepitantes. Palpación de globo vesical y tacto rectal para la próstata. Piel: rash, livedo, púrpura. Revisión exhaustiva de la medicación, del contraste reciente y del balance de ingresos y egresos."),
      q("A", "rlra-sem-1", "clinica", 1, "¿Qué examen físico simple ayuda a descartar una causa posrenal?", "Palpar el globo vesical en el hipogastrio, que sugiere retención urinaria.",
        "+Palpar el globo vesical|Sugiere retención urinaria.",
        "-Medir la agudeza visual|No evalúa la vía urinaria.",
        "-Auscultar el abdomen|No descarta la retención.",
        "-Medir la temperatura|No descarta una obstrucción."),
    ]),

    diagnostico: s("kdigo-lr", [
      cad("A", "Ante una lesión renal aguda", "Confirmar|Creatinina basal, diuresis|Estadio de gravedad.", "Urgencias|Potasio, pH, volumen, electrocardiograma|Tratar lo que amenaza la vida.", "Posrenal|Ecografía, globo vesical|Descomprimir.", "Prerrenal|Volumen, fármacos, índices urinarios|Reponer y suspender.", "Renal|Sedimento, proteinuria, serologías|Buscar causas específicas."),
      q("B", "rlra-dx-1", "diagnostico", 2, "¿Qué estudio simple orienta mucho la causa renal de una lesión renal aguda?", "El sedimento urinario: cilindros granulosos en la necrosis tubular, hematíes dismórficos y cilindros hemáticos en la glomerulonefritis, leucocitos y cilindros leucocitarios en la nefritis intersticial.",
        "+El sedimento urinario|Muestra cilindros y células orientadoras.",
        "-La radiografía de tórax|No orienta la causa renal.",
        "-El hemograma solo|No orienta la causa renal.",
        "-El electrocardiograma|Evalúa el potasio, no la causa."),
    ]),

    criterios: s("kdigo-lr", [
      t("A", "Los criterios KDIGO definen la lesión renal aguda por un aumento de la creatinina en 48 horas, un aumento respecto de la basal en siete días o una diuresis baja durante seis horas. El estadio 1, 2 o 3 se asigna según la magnitud del aumento de la creatinina o la duración y gravedad de la oliguria; el inicio de diálisis es estadio 3."),
      q("B", "rlra-cri-1", "diagnostico", 2, "¿Qué estadio KDIGO corresponde a un paciente que inicia diálisis?", "El estadio 3, el de mayor gravedad.",
        "+El estadio 3|Es el de mayor gravedad.",
        "-El estadio 1|Es el más leve.",
        "-No tiene estadio|Se clasifica como estadio 3.",
        "-El estadio 0|No existe en la clasificación."),
    ], ["Valores exactos de creatinina y diuresis según la guía KDIGO vigente."]),

    laboratorio: s("kdigo-lr", [
      t("A", "Creatinina y urea seriadas, ionograma con potasio, estado ácido-base, calcio, fósforo, hemograma, CPK si se sospecha rabdomiólisis. Orina: sedimento, proteinuria, sodio urinario y fracción excretada de sodio (o de urea si recibió diuréticos), densidad. Según el caso: complemento, ANCA, anticuerpos antimembrana basal, frotis y LDH para microangiopatía."),
      q("B", "rlra-lab-1", "diagnostico", 2, "¿Qué índice urinario conviene usar si el paciente recibió diuréticos?", "La fracción excretada de urea, porque el diurético altera la excreción de sodio.",
        "+La fracción excretada de urea|El diurético altera la de sodio.",
        "-La fracción excretada de sodio siempre|Los diuréticos la alteran.",
        "-La glucosuria|No orienta en este caso.",
        "-Ninguno|Hay un índice útil."),
    ]),

    imagenes: s("harrison-lr", [
      t("A", "La ecografía renal y vesical es el estudio inicial: busca hidronefrosis, tamaño renal (riñones pequeños sugieren enfermedad crónica previa), ecogenicidad y residuo vesical. El Doppler evalúa las arterias y venas renales. Se evita el contraste endovenoso innecesario y, si se usa, se hidrata al paciente de riesgo. La biopsia renal se reserva para causas parenquimatosas no aclaradas."),
      q("B", "rlra-img-1", "diagnostico", 2, "¿Qué sugieren unos riñones pequeños en la ecografía de un paciente con creatinina alta?", "Una enfermedad renal crónica previa, más que una lesión aguda pura.",
        "+Una enfermedad renal crónica previa|Más que una lesión aguda pura.",
        "-Una obstrucción aguda|Da hidronefrosis, no riñones pequeños.",
        "-Un riñón normal|No es lo esperable.",
        "-Una deshidratación leve|No achica los riñones."),
    ]),

    diferenciales: s("harrison-lr", [
      t("A", "Enfermedad renal crónica no conocida (riñones pequeños, anemia, hiperparatiroidismo), aumento de la creatinina sin caída del filtrado (trimetoprima, cimetidina, creatina), aumento de la urea por sangrado digestivo o corticoides, síndrome hepatorrenal, síndrome cardiorrenal, microangiopatía trombótica."),
      q("B", "rlra-dif-1", "diferencial", 2, "¿Por qué la trimetoprima puede subir la creatinina sin dañar el riñón?", "Porque bloquea la secreción tubular de creatinina sin cambiar el filtrado glomerular.",
        "+Porque bloquea la secreción tubular de creatinina|El filtrado no cambia.",
        "-Porque daña siempre el glomérulo|No es el mecanismo habitual.",
        "-Porque aumenta la masa muscular|No es el mecanismo.",
        "-No la sube|Sí la sube por ese mecanismo."),
    ]),

    "tto-no-farmacologico": s("kdigo-lr", [
      t("A", "Tratar la causa, optimizar la volemia con evaluación dinámica, evitar la sobrecarga, suspender nefrotóxicos, ajustar las dosis al filtrado, evitar el contraste innecesario, controlar la diuresis y el balance diario, aporte nutricional adecuado, liberar la obstrucción con sonda o nefrostomía, y diálisis ante complicaciones refractarias."),
      q("A", "rlra-tnf-1", "terapeutica", 1, "¿Qué es lo primero que tenés que revisar en la medicación de un paciente con lesión renal aguda?", "Suspender los nefrotóxicos y ajustar las dosis de los fármacos de eliminación renal.",
        "+Suspender nefrotóxicos y ajustar dosis|Evita empeorar la lesión.",
        "-Agregar más antiinflamatorios|Empeoran la lesión renal.",
        "-Duplicar todas las dosis|Aumenta la toxicidad.",
        "-Nada, no influye|La medicación influye mucho."),
    ]),

    "tto-farmacologico": s("kdigo-lr goodman-lr", [
      tab("A", "Tratamiento de las complicaciones (orientativo)", "Problema|Opción|Notas", [
        "Hipovolemia|Cristaloides balanceados|Evaluar respuesta y evitar sobrecarga",
        "Sobrecarga de volumen|Diurético de asa|No mejora el pronóstico renal",
        "Hiperpotasemia con ECG alterado|Gluconato de calcio|Luego insulina, glucosa y salbutamol",
        "Acidosis metabólica grave|Bicarbonato o diálisis|Según el caso",
        "Complicación refractaria|Diálisis|Según criterios",
      ]),
      far("A", "gluconato-calcio"),
      far("A", "cristaloides"),
      far("B", "furosemida"),
      far("C", "insulina"),
      far("C", "salbutamol"),
      q("A", "rlra-tf-1", "terapeutica", 1, "¿Qué das primero en una hiperpotasemia con cambios en el electrocardiograma?", "Gluconato de calcio, para estabilizar el miocardio mientras bajás el potasio.",
        "+Gluconato de calcio|Estabiliza el miocardio en minutos.",
        "-Solo una dieta sin potasio|No alcanza en la urgencia.",
        "-Cloruro de potasio|Empeora la hiperpotasemia.",
        "-Nada, esperar el control|Es una urgencia."),
      q("B", "rlra-tf-2", "terapeutica", 2, "¿La furosemida mejora la recuperación renal en la necrosis tubular aguda?", "No: solo sirve para tratar la sobrecarga de volumen; no cambia el pronóstico renal.",
        "+No, solo trata la sobrecarga|No cambia el pronóstico renal.",
        "-Sí, siempre la cura|No mejora la recuperación.",
        "-Sí, convierte la lesión en prerrenal|No tiene ese efecto.",
        "-Está contraindicada siempre|Sirve en la sobrecarga."),
      q("C", "rlra-tf-3", "terapeutica", 3, "¿Por qué el gluconato de calcio no alcanza solo en la hiperpotasemia?", "Porque protege el miocardio pero no baja el potasio; hay que desplazarlo y eliminarlo.",
        "+Porque no baja el potasio|Solo protege el corazón por un tiempo.",
        "-Porque sube el potasio|No lo sube.",
        "-Porque es un diurético|No es un diurético.",
        "-Sí alcanza solo|Hay que bajar el potasio."),
    ], ["Dosis de calcio, insulina, salbutamol y criterios de diálisis según la guía vigente."]),

    mecanismos: s("goodman-lr", [
      t("A", "Gluconato de calcio: estabiliza la membrana del miocardio. Insulina con glucosa y salbutamol: activan la bomba sodio-potasio y desplazan el potasio a las células. Diuréticos de asa: aumentan la excreción de sodio, agua y potasio. Resinas de intercambio: eliminan potasio por el intestino. Bicarbonato: corrige la acidosis y desplaza potasio. Diálisis: elimina potasio, ácidos, toxinas y agua."),
      q("B", "rlra-mec-1", "terapeutica", 2, "¿Cómo baja el potasio la insulina?", "Activando la bomba sodio-potasio que lo mete dentro de las células.",
        "+Activando la bomba sodio-potasio|Mete el potasio en las células.",
        "-Eliminándolo por la orina|No es su mecanismo.",
        "-Uniéndolo en el intestino|Ese es el mecanismo de las resinas.",
        "-No lo baja|Sí lo baja."),
    ]),

    indicaciones: s("kdigo-lr", [
      t("A", "Diálisis de urgencia: hiperpotasemia grave refractaria, acidosis metabólica grave, sobrecarga con edema de pulmón refractario, complicaciones urémicas (encefalopatía, pericarditis, sangrado) e intoxicaciones dializables. Cristaloides: hipovolemia. Diurético de asa: sobrecarga con diuresis conservada. Sonda vesical: retención urinaria."),
      q("A", "rlra-ind-1", "terapeutica", 1, "¿La pericarditis urémica es una indicación de diálisis urgente?", "Sí: es una complicación urémica grave que indica diálisis.",
        "+Sí, es una indicación de diálisis urgente|Es una complicación urémica grave.",
        "-No, se trata con antibióticos|No es infecciosa.",
        "-No, se espera la resolución|Es una urgencia.",
        "-Solo si hay fiebre|Indica diálisis igualmente."),
    ], ["Criterios de inicio de diálisis según la guía vigente."]),

    adversos: s("goodman-lr", [
      t("A", "Gluconato de calcio: necrosis por extravasación, bradicardia. Insulina: hipoglucemia, por eso se da con glucosa y se controla. Salbutamol: taquicardia, temblor. Furosemida: ototoxicidad en dosis altas, hipovolemia. Bicarbonato: sobrecarga de sodio, hipocalcemia. Diálisis: hipotensión, infecciones del catéter, sangrado."),
      q("B", "rlra-adv-1", "terapeutica", 2, "¿Qué complicación hay que vigilar después de dar insulina para la hiperpotasemia?", "La hipoglucemia, por eso se da con glucosa y se controla la glucemia.",
        "+La hipoglucemia|Se da con glucosa y se controla.",
        "-La hiperglucemia grave|El riesgo es la hipoglucemia.",
        "-La hiperpotasemia de rebote inmediata|No es lo principal a vigilar.",
        "-Ninguna|La hipoglucemia es frecuente."),
    ]),

    "comp-agudas": s("harrison-lr", [
      t("A", "Hiperpotasemia con arritmias, acidosis metabólica, edema de pulmón por sobrecarga, hiponatremia, hiperfosfatemia e hipocalcemia, encefalopatía urémica, pericarditis, sangrado por disfunción plaquetaria, infecciones, toxicidad por fármacos acumulados, poliuria en la fase de recuperación."),
      q("C", "rlra-ca-1", "clinica", 3, "¿Qué complicación aparece en la fase de recuperación de una necrosis tubular o después de liberar una obstrucción?", "La poliuria con pérdida de agua y electrolitos, que puede dar hipovolemia e hipopotasemia.",
        "+La poliuria con pérdida de agua y electrolitos|Puede dar hipovolemia e hipopotasemia.",
        "-La anuria definitiva|No es lo esperable en la recuperación.",
        "-La hiperpotasemia siempre|En la poliuria tiende a bajar el potasio.",
        "-Ninguna|La poliuria es frecuente."),
    ]),

    "comp-cronicas": s("kdigo-lr", [
      t("A", "La lesión renal aguda aumenta el riesgo de enfermedad renal crónica, de nuevos episodios, de enfermedad cardiovascular y de muerte a largo plazo, sobre todo si fue grave, prolongada o repetida, o si ya había enfermedad renal. Algunos pacientes quedan dependientes de diálisis."),
      q("B", "rlra-cc-1", "integracion", 2, "¿Por qué hay que seguir a un paciente después de una lesión renal aguda aunque la creatinina se normalice?", "Porque aumenta el riesgo de enfermedad renal crónica y de nuevos episodios.",
        "+Por el riesgo de enfermedad renal crónica|Y de nuevos episodios.",
        "-Porque siempre necesitará diálisis|La mayoría no la necesita.",
        "-No hace falta|Hay riesgo a largo plazo.",
        "-Porque la creatinina normal es un error|Puede haber daño residual."),
    ]),

    pronostico: s("harrison-lr", [
      t("A", "La prerrenal tratada a tiempo suele recuperarse por completo. La necrosis tubular se recupera en días o semanas en la mayoría. El pronóstico empeora con la edad, la sepsis, la falla de otros órganos, la necesidad de diálisis y la enfermedad renal previa. La mortalidad en terapia intensiva con diálisis es alta."),
      q("A", "rlra-pro-1", "clinica", 1, "¿Cuál es el pronóstico de una lesión renal prerrenal tratada a tiempo?", "Suele recuperarse por completo al corregir la perfusión.",
        "+Suele recuperarse por completo|Al corregir la perfusión renal.",
        "-Siempre lleva a diálisis|No es lo habitual.",
        "-Es siempre mortal|Suele recuperarse.",
        "-Nunca se recupera|Se recupera en la mayoría."),
    ]),

    prevencion: s("kdigo-lr", [
      t("A", "Hidratación adecuada en vómitos y diarrea, evitar antiinflamatorios en personas de riesgo, revisar y ajustar fármacos, suspender transitoriamente IECA, ARA2, diuréticos y metformina cuando hay deshidratación, hidratar antes del contraste en pacientes de riesgo, monitorear la función renal con aminoglucósidos y vancomicina, tratar rápido el shock y la sepsis."),
      q("A", "rlra-pre-1", "terapeutica", 1, "¿Qué consejo das a un paciente con IECA y diurético que tiene diarrea intensa?", "Que suspenda transitoriamente esos fármacos y se hidrate, y que consulte si no mejora.",
        "+Suspender transitoriamente los fármacos e hidratarse|Y consultar si no mejora.",
        "-Duplicar el diurético|Empeora la deshidratación.",
        "-Agregar un antiinflamatorio|Empeora la lesión renal.",
        "-No tomar agua|Empeora la deshidratación."),
    ]),

    seguimiento: s("kdigo-lr", [
      t("A", "Durante la internación: creatinina, electrolitos y balance diario, peso, diuresis. Al alta: control de la creatinina y la proteinuria en semanas o meses, revisión de la medicación y de las dosis, control de la presión arterial, evaluación del riesgo de enfermedad renal crónica, educación sobre nefrotóxicos."),
      q("B", "rlra-seg-1", "clinica", 2, "¿Qué controlás después del alta de una lesión renal aguda grave?", "La creatinina y la proteinuria, la presión arterial y la medicación, para detectar enfermedad renal crónica.",
        "+Creatinina, proteinuria, presión y medicación|Para detectar enfermedad renal crónica.",
        "-Nada, ya se curó|Hay riesgo a largo plazo.",
        "-Solo una radiografía|No evalúa la función renal.",
        "-Solo el peso|No alcanza."),
    ]),

    comunitaria: s("msal-lr", [
      t("A", "La automedicación con antiinflamatorios es frecuente y es una causa evitable de lesión renal. La deshidratación por diarrea en niños y adultos mayores es otra causa prevenible con sales de rehidratación. El acceso a la diálisis aguda y el seguimiento posterior son desafíos del sistema de salud."),
      q("A", "rlra-com-1", "integracion", 1, "¿Qué medida comunitaria ayuda a prevenir la lesión renal aguda?", "Educar sobre el riesgo de la automedicación con antiinflamatorios y promover la rehidratación oral en la diarrea.",
        "+Educar sobre antiinflamatorios y rehidratación oral|Son causas evitables frecuentes.",
        "-Promover el uso libre de antiinflamatorios|Aumenta el riesgo renal.",
        "-Evitar tomar agua en la diarrea|Empeora la deshidratación.",
        "-Nada|Hay medidas eficaces."),
    ]),

    integracion: s("harrison-lr nelson-lr schwartz-lr", [
      tab("A", "Lesión renal aguda en otras áreas", "Área|Qué hay que saber", [
        "Pediatría|Deshidratación por diarrea; síndrome urémico hemolítico",
        "Cirugía|Hipovolemia, rabdomiólisis, obstrucción",
        "Cardiología|Síndrome cardiorrenal, contraste",
        "Hepatología|Síndrome hepatorrenal",
        "Infectología|Sepsis y antibióticos nefrotóxicos",
      ]),
      q("B", "rlra-int-1", "integracion", 2, "¿Qué causa de lesión renal aguda es típica en niños argentinos después de una diarrea con sangre?", "El síndrome urémico hemolítico, con anemia hemolítica, plaquetas bajas y lesión renal.",
        "+El síndrome urémico hemolítico|Con anemia hemolítica y plaquetas bajas.",
        "-La litiasis renal|No es la causa típica.",
        "-La hiperplasia de próstata|No ocurre en niños.",
        "-La glomerulonefritis membranosa|No es lo típico tras una diarrea."),
    ]),

    casos: s("kdigo-lr harrison-lr", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Rosa, 78 años, con enalapril y diurético, toma ibuprofeno por dolor de rodilla y tiene diarrea. Creatinina el doble de la basal. ¿Qué hacés?", "Suspendo el ibuprofeno, el enalapril y el diurético, evalúo el volumen y repongo con cristaloides, controlo potasio, ácido-base y diuresis, hago ecografía para descartar obstrucción y ajusto las dosis."),
      trib("B", "Caso 2 (ficticio). Hernán, 65 años, potasio muy alto con ondas T picudas. ¿Qué hacés?", "Monitoreo, gluconato de calcio, insulina con glucosa y salbutamol nebulizado, suspendo los fármacos que suben el potasio, busco la causa y considero diálisis si no responde."),
      trib("C", "Caso 3 (ficticio). Lucas, 6 años, diarrea con sangre hace una semana, ahora pálido, con petequias y orina poca. ¿Qué pensás y qué hacés?", "Pienso en síndrome urémico hemolítico: hemograma con frotis, plaquetas, LDH y función renal; manejo cuidadoso del volumen, evito antibióticos y antiperistálticos, controlo electrolitos y derivo para eventual diálisis."),
    ]),

    preguntas: s("robbins-lr goodman-lr", [
      trib("B", "¿Por qué el sodio urinario es bajo en la lesión prerrenal?", "Porque el túbulo está sano y retiene sodio para preservar el volumen."),
      trib("B", "¿Por qué no se usa la creatinina sola para estimar el filtrado en la lesión aguda?", "Porque no está en equilibrio: sube con retraso y las fórmulas suponen estabilidad."),
      trib("C", "¿Por qué la rabdomiólisis daña el riñón?", "Porque la mioglobina precipita en los túbulos, es tóxica para el epitelio y produce vasoconstricción."),
      trib("C", "¿Por qué la acidosis empeora la hiperpotasemia?", "Porque el potasio sale de las células a cambio de hidrogeniones."),
    ]),

    bibliografia: s("kdigo-lr msal-lr harrison-lr robbins-lr guyton-lr goodman-lr schwartz-lr nelson-lr", [
      t("A", "El manejo sigue la guía KDIGO de lesión renal aguda, los documentos del Ministerio de Salud y los tratados de medicina interna, patología, fisiología, farmacología, cirugía y pediatría. Los umbrales y dosis se cotejan con la edición vigente."),
    ]),
  },
};
