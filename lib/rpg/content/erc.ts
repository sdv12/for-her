import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de enfermedad renal crónica. Estadios, metas de presión, hemoglobina y fósforo, y dosis en "verificar".
 */

export const FARMACOS_ERC: Record<string, Farmaco> = {
  eritropoyetina: {
    id: "eritropoyetina",
    nombre: "Agentes estimulantes de la eritropoyesis (eritropoyetina recombinante, darbepoetina)",
    grupo: "Factores de crecimiento hematopoyético",
    diana: "Receptor de eritropoyetina de los progenitores eritroides de la médula ósea.",
    mecanismo: "Reemplazan a la eritropoyetina que el riñón enfermo deja de producir. Al unirse a su receptor, evitan la apoptosis de los progenitores eritroides y estimulan su proliferación y maduración, con aumento de los reticulocitos y de la hemoglobina en semanas.",
    efectos: "Suben la hemoglobina, reducen la necesidad de transfusiones y mejoran el cansancio y la tolerancia al ejercicio.",
    indicaciones: "Anemia de la enfermedad renal crónica sintomática, una vez corregido el déficit de hierro y descartadas otras causas. Anemia por quimioterapia en casos seleccionados.",
    contraindicaciones: "Hipertensión no controlada, aplasia pura de serie roja por anticuerpos contra la eritropoyetina. Precaución en cáncer activo y en antecedentes de ACV.",
    adversos: "Hipertensión, trombosis del acceso vascular, cefalea; apuntar a una hemoglobina muy alta aumenta el ACV y los eventos cardiovasculares.",
    interacciones: "La ferropenia, la inflamación, el hiperparatiroidismo y la falta de diálisis adecuada reducen la respuesta.",
    eleccion: "Se indica con depósitos de hierro adecuados, porque sin hierro la médula no responde; la meta es una hemoglobina moderada, no normal.",
    fuentes: ["kdigo-erc", "goodman-erc"],
    verificar: ["Metas de hemoglobina, umbrales para iniciar y dosis según KDIGO vigente."],
  },
  "quelantes-fosforo": {
    id: "quelantes-fosforo",
    nombre: "Quelantes del fósforo (carbonato de calcio, sevelamer, lantano)",
    grupo: "Quelantes intestinales del fosfato",
    diana: "Fosfato de los alimentos en la luz intestinal.",
    mecanismo: "Se toman con las comidas y se unen al fosfato de la dieta en el intestino, formando compuestos que no se absorben y se eliminan con la materia fecal. Así bajan el fósforo que entra a la sangre cuando el riñón ya no puede eliminarlo.",
    efectos: "Bajan el fósforo sérico y con eso el estímulo para la hormona paratiroidea y la calcificación vascular.",
    indicaciones: "Hiperfosfatemia de la enfermedad renal crónica avanzada y en diálisis, junto con la restricción de fósforo de la dieta y la diálisis adecuada.",
    contraindicaciones: "Las sales de calcio se evitan con hipercalcemia o calcificación vascular importante; el sevelamer, con obstrucción intestinal.",
    adversos: "Constipación y molestias digestivas; hipercalcemia con las sales de calcio; acidosis o déficit de vitaminas liposolubles con el sevelamer.",
    interacciones: "Reducen la absorción de otros fármacos tomados al mismo tiempo, como quinolonas, levotiroxina y hierro: se separan las tomas.",
    eleccion: "Se eligen según el calcio y la calcificación vascular; tienen que tomarse con las comidas porque actúan sobre el fósforo de los alimentos.",
    fuentes: ["kdigo-erc", "goodman-erc"],
    verificar: ["Metas de fósforo y calcio y elección del quelante según KDIGO vigente."],
  },
};

export const ERC_ORAL: PreguntaOral[] = [
  oral("rerc-or-def", 1, "definicion", "¿Cómo define y clasifica la enfermedad renal crónica?",
    "Es la alteración de la estructura o la función del riñón que dura más de tres meses y tiene consecuencias para la salud. Se demuestra con un filtrado glomerular bajo o con marcadores de daño, como la albuminuria, el sedimento alterado o las imágenes. Se clasifica por la causa, por el filtrado glomerular en estadios G1 a G5 y por la albuminuria en A1 a A3, lo que define el riesgo.",
    "rerc-or-fp",
    "Alteración renal de más de tres meses|tres meses|¿Cuánto tiene que durar?|Más de tres meses, con consecuencias para la salud.",
    "Filtrado bajo o marcadores de daño como la albuminuria|filtrado glomerular;albuminuria|¿Cómo se demuestra?|Con filtrado bajo o marcadores de daño como la albuminuria.",
    "Clasificación por causa, filtrado y albuminuria|g1;a1;causa|¿Cómo se clasifica?|Por la causa, el filtrado de G1 a G5 y la albuminuria de A1 a A3."),
  oral("rerc-or-fp", 2, "fp-sistemica", "¿Por qué la enfermedad renal crónica progresa aunque la causa se controle?",
    "Porque cuando se pierden nefronas, las que quedan se adaptan con hiperfiltración: aumenta la presión dentro del glomérulo, mediada en parte por la angiotensina II. Esa sobrecarga daña el glomérulo, produce proteinuria, que a su vez daña los túbulos, y lleva a fibrosis y a más pérdida de nefronas. Por eso se usan bloqueantes del sistema renina angiotensina e inhibidores de SGLT2, que bajan la presión glomerular.",
    "rerc-or-nefro",
    "Hiperfiltración de las nefronas restantes|hiperfiltracion|¿Qué hacen las nefronas que quedan?|Hiperfiltran: aumenta la presión dentro del glomérulo.",
    "Proteinuria y fibrosis|proteinuria;fibrosis|¿Cómo se daña más el riñón?|La proteinuria daña los túbulos y lleva a fibrosis.",
    "Bloquear la presión glomerular con IECA e iSGLT2|renina angiotensina;sglt2|¿Cómo lo frenás?|Con bloqueantes del sistema renina angiotensina e inhibidores de SGLT2."),
  oral("rerc-or-nefro", 1, "tto-farmacologico", "¿Qué hace para frenar la progresión de la enfermedad renal crónica?",
    "Controlo la causa, sobre todo la diabetes y la hipertensión. Si hay albuminuria, indico un inhibidor de la enzima convertidora o un antagonista del receptor de angiotensina en la dosis máxima tolerada. Agrego un inhibidor de SGLT2, que reduce la progresión y los eventos cardiovasculares. Controlo la presión arterial, evito los nefrotóxicos como los antiinflamatorios, ajusto las dosis de los fármacos al filtrado y trato la acidosis.",
    null,
    "Controlar diabetes e hipertensión|diabetes;hipertension|¿Qué controlás primero?|La causa, sobre todo la diabetes y la hipertensión.",
    "IECA o ARA2 si hay albuminuria|enzima convertidora;albuminuria|¿Qué indicás con albuminuria?|Un IECA o un ARA2 en la dosis máxima tolerada.",
    "Inhibidor de SGLT2|sglt2|¿Qué fármaco agregás?|Un inhibidor de SGLT2, que frena la progresión.",
    "Evitar nefrotóxicos y ajustar dosis|antiinflamatorios;ajusto|¿Qué cuidados con los fármacos?|Evitar antiinflamatorios y ajustar las dosis al filtrado."),
  oral("rerc-or-potasio", 2, "comp-agudas", "¿Cómo maneja una hiperpotasemia grave en un paciente renal?",
    "Primero hago un electrocardiograma: ondas T picudas, QRS ancho o arritmias indican urgencia. Estabilizo la membrana del corazón con gluconato de calcio endovenoso. Después desplazo el potasio hacia dentro de las células con insulina y glucosa y con salbutamol nebulizado. Luego lo elimino del cuerpo con diuréticos si orina, resinas o diálisis si es refractaria. Suspendo los fármacos que lo suben.",
    null,
    "Electrocardiograma primero|electrocardiograma;t picudas|¿Qué hacés primero?|Un electrocardiograma para ver T picudas, QRS ancho o arritmias.",
    "Gluconato de calcio para estabilizar|gluconato de calcio|¿Qué protege al corazón?|El gluconato de calcio endovenoso estabiliza la membrana.",
    "Insulina con glucosa y salbutamol|insulina;salbutamol|¿Cómo lo mandás adentro de las células?|Con insulina y glucosa y salbutamol nebulizado.",
    "Eliminar con diuréticos, resinas o diálisis|dialisis;resinas|¿Cómo lo sacás del cuerpo?|Con diuréticos, resinas o diálisis si es refractaria."),
  oral("rerc-or-mineral", 3, "bioquimica", "¿Qué es el trastorno mineral y óseo de la enfermedad renal crónica?",
    "Cuando cae el filtrado, el fósforo se retiene y el riñón produce menos calcitriol, la forma activa de la vitamina D. El fósforo alto estimula el FGF23 y, junto con el calcio bajo y el calcitriol bajo, estimula la paratiroides: aparece el hiperparatiroidismo secundario. Esto produce enfermedad ósea y calcificación vascular, que aumenta la mortalidad cardiovascular. Se trata con restricción de fósforo, quelantes, vitamina D activa o calcimiméticos.",
    null,
    "Fósforo alto y calcitriol bajo|fosforo;calcitriol|¿Qué cambia primero?|Se retiene fósforo y cae la producción de calcitriol.",
    "Hiperparatiroidismo secundario|hiperparatiroidismo secundario|¿Qué glándula responde?|La paratiroides: hiperparatiroidismo secundario.",
    "Hueso y calcificación vascular|calcificacion vascular|¿Qué consecuencias tiene?|Enfermedad ósea y calcificación vascular con riesgo cardiovascular."),
  oral("rerc-or-anemia", 2, "fisiologia", "¿Por qué la enfermedad renal crónica produce anemia y cómo la trata?",
    "Porque el riñón produce la eritropoyetina, y al perder masa renal la produce menos. Además contribuyen el déficit de hierro, la inflamación, la menor vida de los glóbulos rojos y las pérdidas. Es una anemia normocítica. Primero corrijo el hierro, que suele faltar, y después indico agentes estimulantes de la eritropoyesis, con una meta de hemoglobina moderada, porque apuntar a valores normales aumenta los eventos cardiovasculares.",
    null,
    "Déficit de eritropoyetina|eritropoyetina|¿Cuál es la causa principal?|El riñón produce menos eritropoyetina.",
    "Corregir el hierro primero|hierro|¿Qué corregís antes?|El déficit de hierro, que es frecuente.",
    "Meta de hemoglobina moderada|meta de hemoglobina moderada;eventos cardiovasculares|¿Qué meta usás?|Una hemoglobina moderada: los valores normales aumentan eventos."),
  oral("rerc-or-dialisis", 2, "indicaciones", "¿Cuándo indica diálisis?",
    "No por un valor aislado de filtrado, sino por síntomas o complicaciones que no responden al tratamiento: síntomas urémicos como náuseas, prurito, alteración del estado mental o pericarditis; hiperpotasemia o acidosis refractarias; sobrecarga de volumen que no cede con diuréticos; y desnutrición progresiva. Antes se planifica el acceso vascular, como la fístula arteriovenosa, y se ofrece también el trasplante y el manejo conservador.",
    null,
    "Síntomas urémicos o pericarditis|uremicos;pericarditis|¿Qué síntomas la indican?|Síntomas urémicos como náuseas, prurito, encefalopatía o pericarditis.",
    "Potasio, acidosis o volumen refractarios|refractarias;sobrecarga de volumen|¿Qué alteraciones?|Hiperpotasemia, acidosis o sobrecarga de volumen refractarias.",
    "Planificar el acceso y el trasplante|fistula;trasplante|¿Qué planificás antes?|La fístula arteriovenosa y la evaluación para trasplante."),
];

export const ERC_EXPEDIENTE: ExpedienteManual = {
  id: "erc",
  campaign: "erc",
  resumen:
    "Alteración renal de más de tres meses, clasificada por la causa, el filtrado y la albuminuria. Las causas principales son la diabetes y la hipertensión. Progresa por la hiperfiltración, que se frena con IECA o ARA2 e inhibidores de SGLT2. Trae anemia, trastorno mineral y óseo, acidosis, hiperpotasemia y mucho riesgo cardiovascular. Al final se llega a diálisis o trasplante.",
  relacionados: ["diabetes", "hta", "ic", "anemia", "coronaria"],
  oral: ERC_ORAL,
  secciones: {
    definicion: s("kdigo-erc harrison-erc", [
      t("A", "La enfermedad renal crónica es la alteración de la estructura o la función renal presente por más de tres meses, con implicancias para la salud. Se demuestra con un filtrado glomerular disminuido o con marcadores de daño: albuminuria, alteraciones del sedimento, alteraciones tubulares, histológicas o de imagen, o antecedente de trasplante renal."),
      q("A", "rerc-def-1", "conocimiento", 1, "¿Cuánto tiempo tiene que durar la alteración renal para hablar de enfermedad renal crónica?", "Más de tres meses: eso la diferencia de la lesión renal aguda.",
        "+Más de tres meses|La diferencia de la lesión renal aguda.",
        "-Más de tres días|Sería una alteración aguda.",
        "-Más de diez años|No es el criterio.",
        "-Una sola medición alterada alcanza|Hay que demostrar la persistencia."),
    ]),

    clasificacion: s("kdigo-erc", [
      tab("A", "Clasificación (orientativa)", "Eje|Categorías|Qué indica", [
        "Causa|Diabetes, hipertensión, glomerular, poliquistosis, otras|Orienta el tratamiento",
        "Filtrado glomerular|G1 a G5, de normal a falla renal|La función que queda",
        "Albuminuria|A1 a A3, de normal a muy aumentada|El daño y el riesgo de progresión",
      ], "La combinación de filtrado y albuminuria define el riesgo de progresión y de eventos cardiovasculares."),
      q("B", "rerc-cla-1", "clinica", 2, "Un paciente tiene filtrado normal pero albuminuria muy aumentada sostenida. ¿Tiene enfermedad renal crónica?", "Sí: la albuminuria sostenida es un marcador de daño, aunque el filtrado sea normal.",
        "+Sí, la albuminuria sostenida es marcador de daño|Se clasifica como G1 con albuminuria alta.",
        "-No, porque el filtrado es normal|El filtrado normal no la descarta.",
        "-Solo si tiene síntomas|La enfermedad suele ser asintomática.",
        "-No, la albuminuria es normal en adultos|No es normal cuando es alta y sostenida."),
    ], ["Puntos de corte de cada categoría de filtrado y albuminuria según KDIGO vigente."]),

    epidemiologia: s("kdigo-erc harrison-erc", [
      t("A", "Afecta a una proporción importante de la población adulta, en su mayoría sin saberlo, porque es asintomática hasta etapas avanzadas. Aumenta con la edad, la diabetes, la hipertensión y la obesidad. La mayoría de los pacientes muere por causas cardiovasculares antes de llegar a la diálisis."),
      q("A", "rerc-epi-1", "integracion", 1, "¿De qué muere la mayoría de los pacientes con enfermedad renal crónica?", "De causas cardiovasculares, muchas veces antes de llegar a la diálisis.",
        "+De causas cardiovasculares|El riesgo cardiovascular aumenta mucho.",
        "-De infecciones urinarias|No es la causa principal.",
        "-De cálculos renales|No es la causa principal.",
        "-De hemorragia digestiva|No es la causa principal."),
    ]),

    etiologia: s("harrison-erc kdigo-erc", [
      t("A", "Las causas más frecuentes son la nefropatía diabética y la nefroesclerosis hipertensiva. Otras: glomerulonefritis, poliquistosis renal autosómica dominante, nefropatía obstructiva, pielonefritis crónica, nefritis intersticial por fármacos, enfermedades sistémicas (lupus, vasculitis), nefropatía por analgésicos, y causas desconocidas cuando llega avanzada."),
      q("A", "rerc-eti-1", "conocimiento", 1, "¿Cuál es la causa más frecuente de enfermedad renal crónica que llega a diálisis?", "La nefropatía diabética, seguida de la nefroesclerosis hipertensiva.",
        "+La nefropatía diabética|Seguida de la hipertensiva.",
        "-La poliquistosis renal en todos los países|Es frecuente, pero no la principal.",
        "-Los cálculos renales|No es la principal.",
        "-La infección urinaria baja|No causa enfermedad renal crónica habitualmente."),
    ]),

    factores: s("kdigo-erc harrison-erc", [
      t("A", "Diabetes, hipertensión, obesidad, edad, enfermedad cardiovascular, antecedentes familiares de enfermedad renal, bajo peso al nacer, lesión renal aguda previa, uso crónico de antiinflamatorios, tabaquismo, enfermedades autoinmunes, infecciones crónicas (VIH, hepatitis). Se rastrea en estos grupos con filtrado y albuminuria."),
      q("A", "rerc-fac-1", "diagnostico", 1, "¿Qué dos estudios se usan para rastrear la enfermedad renal crónica en un diabético?", "El filtrado glomerular estimado con creatinina y el cociente albúmina creatinina en orina.",
        "+Filtrado estimado y cociente albúmina creatinina en orina|Detectan función y daño.",
        "-Una radiografía de abdomen|No detecta la enfermedad renal temprana.",
        "-La urea sola|Es poco sensible y específica.",
        "-La biopsia renal de rutina|No se usa para rastrear."),
    ]),

    anatomia: s("guyton-erc", [
      t("A", "Cada riñón tiene alrededor de un millón de nefronas: glomérulo, túbulo proximal, asa de Henle, túbulo distal y colector. La arteriola aferente lleva sangre al glomérulo y la eferente la saca; el tono de ambas regula la presión intraglomerular. La angiotensina II contrae sobre todo la eferente y aumenta esa presión."),
      corr("B", "Arteriola eferente", "La angiotensina II la contrae y sostiene la presión glomerular", "Hiperfiltración sostenida", "Daño glomerular y proteinuria; los IECA y ARA2 la dilatan y protegen el riñón"),
      q("B", "rerc-ana-1", "fisiopatologia", 2, "¿Por qué al iniciar un IECA la creatinina puede subir un poco?", "Porque dilata la arteriola eferente y baja la presión intraglomerular: el filtrado cae algo, pero se protege el riñón a largo plazo.",
        "+Porque baja la presión intraglomerular al dilatar la eferente|Un aumento leve es esperable.",
        "-Porque el IECA destruye nefronas|No es el mecanismo.",
        "-Porque produce cálculos|No es el mecanismo.",
        "-Nunca sube|Un aumento leve es frecuente."),
    ], ["Magnitud de aumento de creatinina tolerable al iniciar IECA o ARA2 según la guía vigente."]),

    histologia: s("robbins-erc", [
      t("A", "En la enfermedad avanzada se ven glomeruloesclerosis, fibrosis intersticial, atrofia tubular y arterioesclerosis, cualquiera sea la causa inicial. En la nefropatía diabética: engrosamiento de la membrana basal, expansión del mesangio y nódulos de Kimmelstiel-Wilson. En la hipertensiva: arterioloesclerosis hialina."),
      q("C", "rerc-his-1", "integracion", 3, "¿Qué lesión es característica de la nefropatía diabética?", "La glomeruloesclerosis nodular, con nódulos de Kimmelstiel-Wilson.",
        "+Los nódulos de Kimmelstiel-Wilson|Glomeruloesclerosis nodular diabética.",
        "-Las semilunas glomerulares|Son propias de la glomerulonefritis rápidamente progresiva.",
        "-Los quistes múltiples|Son de la poliquistosis.",
        "-Los cilindros leucocitarios|Son de la pielonefritis."),
    ]),

    fisiologia: s("guyton-erc", [
      t("A", "El riñón filtra y regula el agua, el sodio, el potasio, el ácido y el fósforo; produce eritropoyetina, calcitriol y renina; y elimina toxinas. La creatinina depende de la masa muscular y sube tarde: se usa el filtrado estimado por ecuaciones que consideran edad y sexo. Cuando cae el filtrado, el potasio y el ácido se retienen y aparece acidosis metabólica."),
      q("B", "rerc-fis-1", "diagnostico", 2, "¿Por qué una creatinina normal puede esconder una enfermedad renal en una mujer mayor y delgada?", "Porque la creatinina depende de la masa muscular: con poca masa, un valor normal puede corresponder a un filtrado bajo. Por eso se usa el filtrado estimado.",
        "+Porque depende de la masa muscular; se usa el filtrado estimado|Un valor normal puede esconder un filtrado bajo.",
        "-Porque la creatinina no tiene relación con el riñón|Se elimina por el riñón.",
        "-Porque las mujeres no tienen creatinina|La creatinina existe en ambos sexos.",
        "-No puede esconderla|Puede hacerlo."),
    ]),

    bioquimica: s("guyton-erc kdigo-erc", [
      t("A", "Cuando cae el filtrado, se retiene fósforo y cae la hidroxilación renal de la vitamina D a calcitriol; baja la absorción intestinal de calcio. El FGF23 sube para eliminar fósforo y suprime más el calcitriol. La hormona paratiroidea sube: hiperparatiroidismo secundario. La retención de ácido produce acidosis con anión gap normal o aumentado según la etapa."),
      q("B", "rerc-bio-1", "fisiopatologia", 2, "¿Por qué sube la hormona paratiroidea en la enfermedad renal crónica?", "Por el fósforo alto, el calcio bajo y el calcitriol bajo, que estimulan la paratiroides: hiperparatiroidismo secundario.",
        "+Por fósforo alto, calcio bajo y calcitriol bajo|Es un hiperparatiroidismo secundario.",
        "-Por un adenoma de paratiroides siempre|Eso sería primario.",
        "-Por exceso de vitamina D|La vitamina D activa está baja.",
        "-No sube|Sube con la progresión."),
    ]),

    "fp-molecular": s("robbins-erc harrison-erc", [
      cad("A", "De la nefrona perdida a la fibrosis", "Pérdida inicial|Diabetes, hipertensión u otra causa destruye nefronas|Cae la masa renal.", "Adaptación|Las nefronas que quedan hiperfiltran|Mediada por angiotensina II.", "Daño glomerular|Aumenta la presión intraglomerular|Proteinuria.", "Daño tubular|La proteína filtrada activa a las células tubulares|Inflamación.", "Fibrosis|TGF beta y fibroblastos|Más nefronas perdidas: círculo vicioso."),
      q("B", "rerc-fpm-1", "terapeutica", 2, "¿Por qué los inhibidores de SGLT2 protegen el riñón?", "Porque al aumentar el sodio que llega a la mácula densa activan la retroalimentación tubuloglomerular, contraen la aferente y bajan la hiperfiltración.",
        "+Porque bajan la hiperfiltración por retroalimentación tubuloglomerular|Reducen la presión glomerular.",
        "-Porque aumentan la presión glomerular|La reducen.",
        "-Porque son antibióticos|No lo son: son inhibidores de un cotransportador.",
        "-Solo porque bajan la glucemia|El efecto renal es independiente de la glucemia."),
    ]),

    "fp-sistemica": s("harrison-erc guyton-erc", [
      cad("A", "Consecuencias de la pérdida de función", "Volumen|Retención de sodio y agua|Hipertensión y edemas.", "Potasio y ácido|Retención|Hiperpotasemia y acidosis metabólica.", "Eritropoyetina|Menor producción|Anemia normocítica.", "Mineral y hueso|Fósforo alto, calcitriol bajo, paratohormona alta|Osteodistrofia y calcificación vascular.", "Uremia|Toxinas retenidas|Náuseas, prurito, pericarditis, encefalopatía, sangrado por plaquetas disfuncionales."),
      q("A", "rerc-fps-1", "clinica", 1, "¿Qué tipo de anemia produce la enfermedad renal crónica?", "Normocítica normocrómica, sobre todo por déficit de eritropoyetina.",
        "+Normocítica normocrómica por déficit de eritropoyetina|A veces con ferropenia asociada.",
        "-Megaloblástica siempre|No es la típica.",
        "-Hemolítica autoinmune|No es la típica.",
        "-No produce anemia|La anemia es frecuente."),
    ]),

    "anatomia-patologica": s("robbins-erc", [
      t("A", "Riñones pequeños, de superficie granular y corteza adelgazada en la enfermedad terminal de la mayoría de las causas. Excepciones con riñones de tamaño normal o grande: nefropatía diabética, poliquistosis, amiloidosis, VIH, mieloma. En la poliquistosis, múltiples quistes bilaterales que agrandan los riñones."),
      q("B", "rerc-ap-1", "diagnostico", 2, "Un diabético con enfermedad renal avanzada tiene riñones de tamaño normal en la ecografía. ¿Es raro?", "No: la nefropatía diabética es una de las causas de enfermedad renal crónica con riñones de tamaño normal o grande.",
        "+No, es esperable en la diabetes|Es una de las excepciones al riñón pequeño.",
        "-Sí, descarta la enfermedad crónica|No la descarta.",
        "-Sí, siempre indica un tumor|No indica un tumor en este contexto.",
        "-Sí, es una lesión aguda segura|No necesariamente."),
    ]),

    manifestaciones: s("harrison-erc", [
      t("A", "Es asintomática hasta etapas avanzadas. Luego: cansancio por anemia, hipertensión, edemas, nicturia, prurito, calambres, náuseas y vómitos, pérdida del apetito, alteración del gusto, alteraciones del sueño, neuropatía periférica, confusión, sangrados, pericarditis urémica con frote, aliento urémico."),
      perla("B", "Como no da síntomas hasta muy tarde, se busca con laboratorio en diabéticos, hipertensos y otros grupos de riesgo."),
      q("A", "rerc-man-1", "clinica", 1, "¿Cómo se presenta la enfermedad renal crónica en etapas tempranas?", "Suele ser asintomática: por eso se rastrea en grupos de riesgo.",
        "+Suele ser asintomática|Se detecta con laboratorio.",
        "-Con dolor lumbar intenso siempre|No es lo habitual.",
        "-Con fiebre alta|No es lo habitual.",
        "-Con orina roja siempre|No es lo habitual."),
    ]),

    semiologia: s("harrison-erc", [
      t("A", "Presión arterial, peso y edemas (volumen), palidez, signos de sobrecarga (crepitantes, ingurgitación yugular), frote pericárdico en la uremia, asterixis en la encefalopatía urémica, excoriaciones por prurito, riñones palpables en la poliquistosis, fondo de ojo por la hipertensión y la diabetes, examen del acceso vascular en los dializados (frémito)."),
      q("B", "rerc-sem-1", "clinica", 2, "Un paciente con enfermedad renal avanzada tiene dolor torácico y frote pericárdico. ¿Qué pensás?", "Pericarditis urémica: es una indicación de diálisis.",
        "+Pericarditis urémica, indicación de diálisis|Es una complicación de la uremia.",
        "-Infarto de miocardio seguro|El frote orienta a pericarditis.",
        "-Neumonía|No explica el frote.",
        "-Ansiedad|Hay un hallazgo objetivo."),
    ]),

    diagnostico: s("kdigo-erc", [
      cad("A", "Diagnóstico y evaluación", "Detectar|Filtrado estimado y albuminuria|En grupos de riesgo.", "Confirmar|Repetir a los tres meses|Para demostrar la cronicidad.", "Causa|Clínica, sedimento, ecografía, serologías|Biopsia en casos seleccionados.", "Estadificar|Filtrado y albuminuria|Riesgo de progresión.", "Complicaciones|Anemia, potasio, ácido, fósforo, paratohormona|Según el estadio."),
      q("A", "rerc-dx-1", "diagnostico", 1, "¿Qué estudio de imagen se pide de rutina en la evaluación de la enfermedad renal crónica?", "La ecografía renal: tamaño, simetría, quistes, obstrucción.",
        "+La ecografía renal|Tamaño, quistes y obstrucción.",
        "-La resonancia de cerebro|No responde la pregunta.",
        "-La tomografía con contraste de rutina|El contraste puede dañar el riñón.",
        "-El centellograma óseo|No es de rutina."),
    ]),

    criterios: s("kdigo-erc", [
      t("A", "Se diagnostica con filtrado glomerular estimado por debajo de un umbral durante más de tres meses, o con marcadores de daño, como el cociente albúmina creatinina urinario por encima de un umbral. El filtrado se estima con ecuaciones basadas en creatinina y, a veces, cistatina C. La falla renal corresponde al estadio con filtrado muy bajo o a la necesidad de diálisis."),
      q("B", "rerc-cri-1", "diagnostico", 2, "¿Por qué un cociente albúmina creatinina alto aislado no alcanza para diagnosticar enfermedad renal crónica?", "Porque puede subir de forma transitoria con fiebre, ejercicio, infección urinaria o descompensación: hay que confirmarlo y demostrar que persiste más de tres meses.",
        "+Porque puede ser transitorio y hay que confirmar la persistencia|Fiebre, ejercicio o infección lo suben.",
        "-Porque la albúmina no se mide en orina|Sí se mide.",
        "-Porque siempre es un error|No siempre.",
        "-Sí alcanza con un valor|Hay que confirmarlo."),
    ], ["Umbrales de filtrado y albuminuria y ecuaciones recomendadas según KDIGO vigente."]),

    laboratorio: s("kdigo-erc harrison-erc", [
      t("A", "Creatinina con filtrado estimado, cociente albúmina creatinina, sedimento urinario, ionograma (potasio), estado ácido base (bicarbonato), calcio, fósforo, paratohormona, vitamina D, hemograma y estudio del hierro (ferritina, saturación de transferrina), perfil lipídico, glucemia y hemoglobina glicosilada, serologías de hepatitis B y C y VIH antes de la diálisis."),
      q("B", "rerc-lab-1", "terapeutica", 2, "Antes de indicar eritropoyetina a un paciente renal con anemia, ¿qué evaluás?", "El estado del hierro (ferritina y saturación de transferrina), porque sin hierro la médula no responde, y otras causas de anemia.",
        "+El hierro y otras causas de anemia|Sin hierro no responde.",
        "-Solo el color de la orina|No es suficiente.",
        "-La amilasa|No tiene relación.",
        "-Nada: se indica directamente|Primero se corrige el hierro."),
    ]),

    imagenes: s("harrison-erc", [
      t("A", "La ecografía renal muestra el tamaño (riñones pequeños en la crónica), la diferenciación corticomedular, quistes, obstrucción y asimetrías (estenosis de la arteria renal). El Doppler evalúa la arteria renal. Se evita el contraste iodado cuando es posible y el gadolinio en el filtrado muy bajo por el riesgo de fibrosis sistémica nefrogénica."),
      q("B", "rerc-img-1", "diagnostico", 2, "¿Qué sugiere un riñón claramente más pequeño que el otro en un hipertenso?", "Una estenosis de la arteria renal de ese lado: se estudia con Doppler u otras imágenes.",
        "+Una estenosis de la arteria renal|Se estudia con Doppler.",
        "-Una poliquistosis|Agranda ambos riñones.",
        "-Una cistitis|No cambia el tamaño renal.",
        "-Nada: es siempre normal|Una asimetría marcada no lo es."),
    ]),

    diferenciales: s("harrison-erc kdigo-erc", [
      t("A", "Hay que diferenciar la enfermedad crónica de la lesión renal aguda (o la aguda sobre crónica): datos previos de creatinina, riñones pequeños, anemia, hiperfosfatemia e hiperparatiroidismo orientan a crónica. Buscar causas reversibles de empeoramiento: deshidratación, fármacos nefrotóxicos, obstrucción, infección, hipertensión no controlada, insuficiencia cardíaca."),
      q("B", "rerc-dif-1", "diferencial", 2, "Un paciente con enfermedad renal estable empeora la creatinina después de tomar ibuprofeno varios días. ¿Qué pensás?", "Una lesión aguda sobre crónica por el antiinflamatorio: se suspende y se corrige el volumen.",
        "+Lesión aguda sobre crónica por el antiinflamatorio|Se suspende y se corrige el volumen.",
        "-Progresión natural sin causa|Hay una causa reversible.",
        "-Un error de laboratorio seguro|Hay una causa probable.",
        "-Una infección urinaria baja|No es lo más probable."),
    ]),

    "tto-no-farmacologico": s("kdigo-erc", [
      t("A", "Restricción de sodio, aporte proteico adecuado sin excesos, restricción de potasio y fósforo según los niveles en etapas avanzadas, control del peso, actividad física, dejar de fumar, evitar nefrotóxicos (antiinflamatorios, contraste innecesario), vacunación (hepatitis B, gripe, neumococo), educación sobre la enfermedad y las opciones de reemplazo, preservar las venas del brazo para un futuro acceso."),
      q("A", "rerc-tnf-1", "integracion", 1, "¿Por qué se pide no pinchar las venas del brazo no dominante en un paciente renal avanzado?", "Para preservarlas para una futura fístula arteriovenosa de hemodiálisis.",
        "+Para preservarlas para una futura fístula|Es el mejor acceso para hemodiálisis.",
        "-Porque duelen más|No es el motivo.",
        "-Porque esas venas no existen|Sí existen.",
        "-No hay motivo|Hay un motivo importante."),
    ]),

    "tto-farmacologico": s("kdigo-erc goodman-erc", [
      tab("A", "Tratamiento (orientativo)", "Objetivo|Opción|Notas", [
        "Frenar la progresión con albuminuria|IECA o ARA2 a dosis máxima tolerada|Controlar potasio y creatinina",
        "Frenar progresión y eventos|Inhibidor de SGLT2|Con o sin diabetes según el filtrado",
        "Presión arterial|Varios fármacos, diuréticos según el filtrado|Meta según la guía",
        "Riesgo cardiovascular|Estatina|En la mayoría de los adultos",
        "Anemia|Hierro y agentes estimulantes de la eritropoyesis|Meta moderada",
        "Fósforo y paratohormona|Quelantes, vitamina D activa, calcimiméticos|En estadios avanzados",
        "Acidosis|Bicarbonato oral|Si el bicarbonato está bajo",
      ]),
      far("A", "ieca"),
      far("A", "ara2"),
      far("A", "isglt2"),
      far("B", "furosemida"),
      far("B", "eritropoyetina"),
      far("C", "quelantes-fosforo"),
      far("B", "estatinas"),
      q("A", "rerc-tf-1", "terapeutica", 1, "¿Qué fármaco reduce la progresión en un diabético con enfermedad renal y albuminuria?", "Un IECA o un ARA2, junto con un inhibidor de SGLT2.",
        "+IECA o ARA2 más inhibidor de SGLT2|Ambos frenan la progresión.",
        "-Un antiinflamatorio|Empeora la función renal.",
        "-Un aminoglucósido|Es nefrotóxico.",
        "-Ningún fármaco cambia la progresión|Hay fármacos con beneficio demostrado."),
      q("B", "rerc-tf-2", "terapeutica", 2, "¿Por qué no se combinan un IECA y un ARA2 en la enfermedad renal crónica?", "Porque la doble bloqueo aumenta la hiperpotasemia y la lesión renal aguda sin beneficio claro.",
        "+Porque aumenta la hiperpotasemia y la lesión aguda sin beneficio|Se usa uno solo en dosis máxima.",
        "-Porque se anulan entre sí|No es el motivo.",
        "-Porque son el mismo fármaco|Actúan en sitios distintos.",
        "-Sí se combinan siempre|No se recomienda."),
      q("B", "rerc-tf-3", "terapeutica", 2, "¿Qué hacés con la dosis de muchos fármacos en un paciente con filtrado bajo?", "La ajusto al filtrado, porque los que se eliminan por el riñón se acumulan y aumentan la toxicidad.",
        "+La ajusto al filtrado|Los fármacos renales se acumulan.",
        "-La duplico|Aumenta la toxicidad.",
        "-No cambia nada|Muchos fármacos requieren ajuste.",
        "-Suspendo todos los fármacos|No es necesario."),
    ], ["Metas de presión, umbrales de filtrado para cada fármaco y dosis según KDIGO vigente."]),

    mecanismos: s("goodman-erc", [
      t("A", "IECA y ARA2: bloquean la angiotensina II, dilatan la arteriola eferente y bajan la presión intraglomerular y la proteinuria. Inhibidores de SGLT2: reducen la reabsorción de sodio y glucosa en el túbulo proximal, activan la retroalimentación tubuloglomerular y bajan la hiperfiltración. Antagonistas del receptor de mineralocorticoides no esteroideos (finerenona): reducen la inflamación y la fibrosis. Eritropoyetina: estimula la eritropoyesis. Quelantes: atrapan el fósforo en el intestino."),
      q("C", "rerc-mec-1", "fisiopatologia", 3, "¿Cuál es el mecanismo renal común de IECA e inhibidores de SGLT2?", "Ambos bajan la presión intraglomerular: el IECA dilata la eferente y el iSGLT2 contrae la aferente.",
        "+Ambos bajan la presión intraglomerular por vías distintas|Dilatan la eferente o contraen la aferente.",
        "-Ambos aumentan la presión intraglomerular|La disminuyen.",
        "-Ambos son diuréticos de asa|Son de grupos farmacológicos distintos.",
        "-No tienen nada en común|Comparten el efecto hemodinámico."),
    ]),

    indicaciones: s("kdigo-erc goodman-erc", [
      t("A", "IECA o ARA2: hipertensión o albuminuria, sobre todo en diabéticos. Inhibidores de SGLT2: enfermedad renal crónica con o sin diabetes dentro del rango de filtrado indicado. Estatinas: la mayoría de los adultos con enfermedad renal crónica no dializados. Diuréticos de asa: sobrecarga de volumen con filtrado bajo. Bicarbonato: acidosis metabólica. Agentes estimulantes de la eritropoyesis: anemia sintomática con hierro adecuado."),
      q("B", "rerc-ind-1", "terapeutica", 2, "¿Qué diurético usás para la sobrecarga de volumen con filtrado muy bajo?", "Un diurético de asa como la furosemida, porque las tiazidas pierden eficacia con filtrado muy bajo.",
        "+Un diurético de asa|Las tiazidas pierden eficacia.",
        "-Una tiazida sola|Pierde eficacia con filtrado bajo.",
        "-Espironolactona sola en dosis altas|Riesgo de hiperpotasemia.",
        "-Ningún diurético|Pueden ser necesarios."),
    ]),

    adversos: s("goodman-erc", [
      t("A", "IECA y ARA2: hiperpotasemia, aumento de creatinina, tos con IECA, angioedema. Inhibidores de SGLT2: infecciones genitales, depleción de volumen, cetoacidosis euglucémica. Eritropoyetina: hipertensión, trombosis. Quelantes de calcio: hipercalcemia. Antiinflamatorios: lesión renal aguda, hiperpotasemia, retención de sodio: se evitan."),
      q("B", "rerc-adv-1", "terapeutica", 2, "Al mes de iniciar un ARA2, el potasio subió a 5,8 mEq/L. ¿Qué hacés?", "Reviso la dieta y otros fármacos que suben el potasio, ajusto la dosis o agrego medidas para bajarlo; si persiste alto, reduzco o suspendo el ARA2.",
        "+Reviso dieta y fármacos, ajusto o agrego medidas|Si persiste, reduzco o suspendo.",
        "-Agrego espironolactona|Sube más el potasio.",
        "-Agrego un antiinflamatorio|Sube más el potasio.",
        "-No hago nada|Hay que actuar."),
    ], ["Umbrales de potasio y creatinina para ajustar IECA o ARA2 según la guía vigente."]),

    "comp-agudas": s("harrison-erc", [
      t("A", "Hiperpotasemia con arritmias, edema agudo de pulmón por sobrecarga, acidosis grave, pericarditis urémica, encefalopatía urémica, sangrados por disfunción plaquetaria, lesión aguda sobre crónica por fármacos, deshidratación o contraste, infecciones del acceso vascular en dializados."),
      q("A", "rerc-ca-1", "clinica", 1, "Un paciente renal tiene potasio de 7 mEq/L y ondas T picudas. ¿Qué das primero?", "Gluconato de calcio endovenoso para estabilizar la membrana cardíaca.",
        "+Gluconato de calcio endovenoso|Estabiliza la membrana cardíaca.",
        "-Potasio oral|Empeora la hiperpotasemia.",
        "-Un antiinflamatorio|No trata la hiperpotasemia.",
        "-Espera sin tratamiento|Es una emergencia."),
    ]),

    "comp-cronicas": s("harrison-erc kdigo-erc", [
      t("A", "Enfermedad cardiovascular (hipertrofia ventricular, aterosclerosis, calcificación vascular, insuficiencia cardíaca), anemia, trastorno mineral y óseo, desnutrición, neuropatía, depresión, infecciones, progresión a falla renal con necesidad de diálisis o trasplante."),
      q("B", "rerc-cc-1", "integracion", 2, "¿Por qué la calcificación vascular es frecuente en la enfermedad renal avanzada?", "Por el fósforo alto y el desequilibrio de calcio, que transforman a las células musculares de la arteria en células parecidas a las del hueso.",
        "+Por el fósforo alto y el desequilibrio de calcio|Las células vasculares se osifican.",
        "-Por exceso de vitamina C|No es el mecanismo.",
        "-Por la anemia sola|No es el mecanismo principal.",
        "-No es frecuente|Es muy frecuente."),
    ]),

    pronostico: s("kdigo-erc", [
      t("A", "El riesgo de progresión y de eventos cardiovasculares crece con la caída del filtrado y con la albuminuria. La albuminuria es un fuerte predictor. Controlar la presión, la glucemia y usar IECA o ARA2 e inhibidores de SGLT2 cambian el pronóstico. El trasplante ofrece mejor supervivencia y calidad de vida que la diálisis en los candidatos."),
      q("A", "rerc-pro-1", "conocimiento", 1, "¿Qué opción de reemplazo renal ofrece mejor supervivencia en un candidato adecuado?", "El trasplante renal, con mejor supervivencia y calidad de vida.",
        "+El trasplante renal|Mejor supervivencia y calidad de vida en candidatos.",
        "-La hemodiálisis para todos|El trasplante es superior en candidatos.",
        "-Ningún tratamiento|No es mejor.",
        "-Los antibióticos|No reemplazan la función renal."),
    ]),

    prevencion: s("kdigo-erc", [
      t("A", "Control de la diabetes y la hipertensión, rastreo en grupos de riesgo, evitar antiinflamatorios crónicos y contraste innecesario, ajuste de fármacos, alimentación con poco sodio, actividad física, dejar de fumar. En la enfermedad establecida: IECA o ARA2, inhibidores de SGLT2 y control de factores para frenar la progresión."),
      q("A", "rerc-pre-1", "integracion", 1, "¿Qué hábito de automedicación daña el riñón y conviene evitar?", "El uso crónico de antiinflamatorios no esteroideos.",
        "+El uso crónico de antiinflamatorios|Pueden producir daño agudo y crónico.",
        "-Tomar agua|No daña el riñón.",
        "-Caminar|Es beneficioso.",
        "-Comer verduras|No daña el riñón en la población general."),
    ]),

    seguimiento: s("kdigo-erc", [
      t("A", "Filtrado y albuminuria con una frecuencia que depende del estadio y del riesgo; potasio, ácido base, hemoglobina, calcio, fósforo y paratohormona según el estadio; presión arterial en cada consulta. Derivación a nefrología con filtrado bajo, albuminuria muy alta, caída rápida del filtrado, hipertensión refractaria, hematuria con proteinuria o causa no clara. Planificación de la terapia de reemplazo con tiempo."),
      q("B", "rerc-seg-1", "integracion", 2, "¿Cuándo derivás a nefrología a un paciente con enfermedad renal crónica?", "Con filtrado bajo, albuminuria muy alta, caída rápida del filtrado, hipertensión refractaria o causa no clara.",
        "+Con filtrado bajo, albuminuria alta, caída rápida o causa no clara|Para manejo especializado.",
        "-Nunca, se maneja solo en el primer nivel|Hay criterios de derivación.",
        "-Solo cuando necesita diálisis de urgencia|Esperar a la urgencia es llegar tarde.",
        "-Con la primera creatinina normal|No es un criterio."),
    ], ["Criterios de derivación y frecuencia de controles según KDIGO vigente."]),

    comunitaria: s("kdigo-erc harrison-erc", [
      t("A", "La enfermedad renal crónica es un problema de salud pública por su frecuencia y el alto costo de la diálisis. El control de la diabetes y la hipertensión en el primer nivel, el rastreo con filtrado y albuminuria y la promoción de la donación de órganos para trasplante son las estrategias de mayor impacto."),
      q("A", "rerc-com-1", "integracion", 1, "¿Qué estrategia poblacional reduce la llegada a diálisis?", "El control de la diabetes y la hipertensión en el primer nivel y el rastreo en grupos de riesgo.",
        "+Controlar diabetes e hipertensión y rastrear en riesgo|Son las principales causas.",
        "-Hacer diálisis a todos los mayores|No tiene sentido.",
        "-Prohibir el agua|No tiene sentido.",
        "-No hacer nada hasta que aparezcan síntomas|Llega tarde."),
    ]),

    integracion: s("harrison-erc kdigo-erc", [
      tab("A", "Enfermedad renal en otras áreas", "Área|Qué hay que saber", [
        "Farmacología|Ajuste de dosis al filtrado; evitar nefrotóxicos",
        "Cardiología|Riesgo cardiovascular muy alto",
        "Endocrinología|Nefropatía diabética; hiperparatiroidismo secundario",
        "Hematología|Anemia por déficit de eritropoyetina",
        "Imágenes|Cuidado con el contraste iodado y el gadolinio",
        "Infectología|Vacuna de hepatitis B antes de la diálisis",
      ]),
      q("B", "rerc-int-1", "integracion", 2, "¿Por qué se vacuna contra hepatitis B a los pacientes que van a hemodiálisis?", "Porque la hemodiálisis tiene riesgo de transmisión y los pacientes renales responden peor a la vacuna, por lo que conviene vacunar antes.",
        "+Por el riesgo de transmisión y la menor respuesta a la vacuna|Conviene vacunar antes.",
        "-Porque la hepatitis B cura el riñón|No tiene ese efecto.",
        "-No se vacunan|Sí se vacunan.",
        "-Solo por costumbre|Tiene un fundamento."),
    ]),

    casos: s("kdigo-erc harrison-erc", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Andrés, 58 años, diabético e hipertenso, filtrado moderadamente bajo y albuminuria alta en dos controles separados por tres meses. ¿Qué hacés?", "Enfermedad renal crónica diabética: IECA o ARA2 en dosis máxima tolerada, inhibidor de SGLT2, control de presión y glucemia, estatina, evitar antiinflamatorios, ajustar fármacos y controles de potasio y creatinina."),
      trib("B", "Caso 2 (ficticio). Teresa, 70 años, enfermedad renal avanzada, hemoglobina baja, ferritina baja. ¿Qué hacés?", "Anemia de la enfermedad renal con ferropenia: busco pérdidas, repongo hierro (oral o endovenoso) y, si persiste la anemia sintomática, indico agentes estimulantes de la eritropoyesis con meta moderada."),
      trib("C", "Caso 3 (ficticio). Julio, 64 años, filtrado muy bajo, náuseas, prurito, confusión y frote pericárdico. ¿Qué hacés?", "Síndrome urémico con pericarditis: indicación de diálisis urgente; controlo potasio y ácido base, y planifico el acceso definitivo y la evaluación para trasplante."),
    ]),

    preguntas: s("guyton-erc robbins-erc", [
      trib("B", "¿Por qué la enfermedad renal crónica produce acidosis?", "Porque el riñón pierde capacidad de excretar ácido y de producir bicarbonato a través de la amoniogénesis."),
      trib("B", "¿Por qué el paciente renal sangra con más facilidad?", "Porque las toxinas urémicas alteran la función de las plaquetas, aunque su número sea normal."),
      trib("C", "¿Por qué la albuminuria daña el riñón y no solo lo marca?", "Porque la proteína filtrada activa a las células tubulares, que liberan mediadores inflamatorios y fibrosantes."),
      trib("C", "¿Por qué no se busca una hemoglobina normal con eritropoyetina?", "Porque apuntar a valores normales aumentó el ACV y los eventos cardiovasculares en los estudios: se busca una meta moderada."),
    ]),

    bibliografia: s("kdigo-erc harrison-erc guyton-erc robbins-erc goodman-erc", [
      t("A", "El manejo sigue la guía KDIGO de enfermedad renal crónica y los tratados de medicina interna, fisiología, patología y farmacología. Las metas, los umbrales y las dosis se cotejan con la edición vigente."),
    ]),
  },
};
