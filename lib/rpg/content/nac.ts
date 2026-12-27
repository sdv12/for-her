import type { ExpedienteManual } from "../types";
import { NAC_2 } from "./nac-2";
import { NAC_ORAL } from "./nac-oral";
import { cad, corr, perla, q, s, t, tab } from "./kit";

/*
 * Expediente de neumonía adquirida en la comunidad del adulto. Puntos de corte de los scores, esquemas y duraciones
 * en "verificar" (dependen de la guía vigente y de la resistencia local).
 */
export const NAC_EXPEDIENTE: ExpedienteManual = {
  id: "nac",
  campaign: "nac",
  resumen:
    "Infección aguda del parénquima pulmonar adquirida fuera del hospital. Se diagnostica con clínica compatible más un infiltrado nuevo en la imagen; la gravedad (CURB-65 y criterios de neumonía grave) decide dónde se trata y con qué antibiótico.",
  relacionados: ["sepsis", "epoc", "asma", "tbc", "vih", "ira"],
  oral: NAC_ORAL,
  secciones: {
    definicion: s("sadi-nac ats-idsa", [
      t("A", "La neumonía adquirida en la comunidad (NAC) es una infección aguda del parénquima pulmonar en una persona que no estuvo internada en los días previos ni vive en una institución con riesgo de gérmenes hospitalarios. Se define por síntomas respiratorios agudos (tos, expectoración, disnea, dolor pleurítico), signos sistémicos (fiebre, taquicardia) y un infiltrado pulmonar nuevo en la imagen."),
      t("B", "Sin imagen no hay diagnóstico firme de neumonía: la bronquitis aguda da tos y fiebre pero el parénquima está sano. La radiografía separa la infección de la vía aérea de la del alvéolo, y eso cambia si se da antibiótico.", "Por qué hace falta la imagen"),
      q("A", "nac-def-1", "conocimiento", 1, "¿Qué se necesita para diagnosticar neumonía adquirida en la comunidad?", "Clínica respiratoria aguda compatible más un infiltrado pulmonar nuevo en la imagen, en alguien que no estuvo internado recientemente.",
        "+Clínica respiratoria aguda más un infiltrado nuevo en la imagen|Sin imagen el diagnóstico es solo presuntivo.",
        "-Fiebre y tos de cualquier duración|También las tiene la bronquitis aguda.",
        "-Esputo con bacterias en el gram|El gram no es requisito y muchas veces no se obtiene.",
        "-Leucocitosis mayor de 15 000|Es inespecífica y puede faltar."),
      q("B", "nac-def-2", "conocimiento", 2, "Un paciente desarrolla neumonía a los cuatro días de internado por una fractura. ¿Es una NAC?", "No: la que aparece 48 horas o más después del ingreso es intrahospitalaria, con otros gérmenes probables y otro antibiótico empírico.",
        "+No, es intrahospitalaria porque apareció después de 48 horas de internación|Cambian los gérmenes y la resistencia.",
        "-Sí, porque vino de su casa|Lo que cuenta es cuándo empezó la neumonía.",
        "-Sí, si no está en terapia intensiva|El lugar de internación no la define.",
        "-Depende solo de la edad|La edad no define el tipo de neumonía."),
    ], ["Límites temporales de neumonía intrahospitalaria y asociada al cuidado de la salud según la guía vigente."]),

    clasificacion: s("sadi-nac bts-curb", [
      t("A", "Se clasifica por la gravedad y el lugar de tratamiento (ambulatoria, sala general, terapia intensiva), por el patrón radiológico (lobar o alveolar, bronconeumonía, intersticial) y por la presentación clínica (típica o atípica). La clasificación por gravedad es la que decide la conducta."),
      tab("A", "Presentaciones clásicas", "Presentación|Clínica|Gérmenes que la sugieren", [
        "Típica|Comienzo brusco, fiebre alta con escalofrío, tos productiva, dolor pleurítico, consolidación lobar|Neumococo, Haemophilus",
        "Atípica|Comienzo gradual, tos seca, cefalea y mialgias, poca semiología pulmonar, imagen más extensa que el examen|Mycoplasma, Chlamydophila, virus",
        "Grave con compromiso sistémico|Hipotensión, confusión, insuficiencia respiratoria|Neumococo, Legionella, Staphylococcus aureus",
      ], "La presentación orienta pero no permite asegurar el germen: el antibiótico empírico cubre los dos grupos cuando hace falta."),
      q("B", "nac-cla-1", "conocimiento", 2, "¿Qué sugiere una neumonía de comienzo gradual, tos seca, cefalea y una imagen más extensa que lo que se ausculta?", "Es la presentación atípica: Mycoplasma, Chlamydophila o virus. Orienta, pero no excluye neumococo.",
        "+Una presentación atípica, como Mycoplasma o Chlamydophila|La disociación clínico-radiológica es típica de los atípicos.",
        "-Neumonía neumocócica clásica|El neumococo suele dar comienzo brusco y consolidación lobar.",
        "-Tuberculosis siempre|La tuberculosis tiene otra evolución y otros hallazgos.",
        "-Un error de la radiografía|La disociación es un dato clínico real."),
    ]),

    epidemiologia: s("sadi-nac harrison", [
      t("A", "La NAC es una de las infecciones más frecuentes y una causa principal de muerte por infección en el mundo, junto con la gripe. La incidencia y la mortalidad crecen con la edad: los mayores de 65 años, las personas con enfermedades crónicas y las que viven en situación de vulnerabilidad cargan con la mayor parte. Tiene picos en invierno, ligados a los virus respiratorios."),
      q("A", "nac-epi-1", "conocimiento", 1, "¿En qué grupo es mayor la mortalidad por neumonía?", "En los mayores de 65 años y las personas con comorbilidades; por eso son el blanco de la vacunación.",
        "+Mayores de 65 años y personas con enfermedades crónicas|Son los grupos con más mortalidad.",
        "-Adultos jóvenes sanos|Tienen neumonías, pero con baja mortalidad.",
        "-Adolescentes deportistas|No son un grupo de riesgo.",
        "-Embarazadas en el primer trimestre exclusivamente|No es el grupo de mayor mortalidad."),
    ], ["Cifras de incidencia y mortalidad según los datos nacionales vigentes."]),

    etiologia: s("mandell-nac sadi-nac", [
      t("A", "El germen más frecuente es Streptococcus pneumoniae (neumococo). Siguen Haemophilus influenzae, los atípicos (Mycoplasma pneumoniae, Chlamydophila pneumoniae, Legionella) y los virus respiratorios (influenza, virus sincicial respiratorio, SARS-CoV-2). Staphylococcus aureus aparece sobre todo después de la gripe; los bacilos gramnegativos y Pseudomonas, en personas con enfermedad pulmonar estructural o antibióticos recientes. En muchos casos no se identifica el germen."),
      tab("B", "Pistas que orientan el germen", "Situación|Germen a considerar", [
        "Después de una gripe|Staphylococcus aureus, neumococo",
        "Alcoholismo, aspiración, mala dentadura|Anaerobios, Klebsiella",
        "Bronquiectasias o fibrosis quística|Pseudomonas aeruginosa",
        "Torres de enfriamiento, hiponatremia, diarrea|Legionella",
        "Contacto con aves|Chlamydophila psittaci",
        "EPOC|Haemophilus influenzae, Moraxella catarrhalis",
      ]),
      q("A", "nac-eti-1", "conocimiento", 1, "¿Cuál es el germen más frecuente de la neumonía adquirida en la comunidad?", "El neumococo: por eso todo esquema empírico lo cubre.",
        "+Streptococcus pneumoniae|Es el más frecuente en todas las gravedades.",
        "-Pseudomonas aeruginosa|Solo en personas con factores de riesgo.",
        "-Escherichia coli|No es un germen habitual de NAC.",
        "-Mycobacterium tuberculosis|Es otra enfermedad, con otra evolución."),
      q("B", "nac-eti-2", "integracion", 2, "Un hombre con alcoholismo y mala dentadura tiene una neumonía en el segmento posterior del lóbulo superior derecho con cavitación. ¿Qué pensás?", "Neumonía aspirativa con absceso: anaerobios de la boca. El segmento posterior derecho es declive en decúbito.",
        "+Aspiración con anaerobios y posible absceso|La alteración de la conciencia y la boca séptica favorecen la aspiración.",
        "-Neumonía viral|No suele cavitarse.",
        "-Legionella en todos los casos|No es la asociación característica.",
        "-Una neumonía atípica por Mycoplasma|No da cavitación."),
    ]),

    factores: s("sadi-nac harrison", [
      t("A", "Del huésped: edad avanzada, tabaquismo, EPOC y asma, insuficiencia cardíaca, diabetes, enfermedad renal o hepática crónica, alcoholismo, desnutrición, inmunosupresión (VIH, corticoides, quimioterapia), asplenia. Trastornos que favorecen la aspiración: ACV, demencia, convulsiones, sedantes, disfagia. Ambientales: hacinamiento, falta de vacunación, gripe reciente."),
      t("B", "El tabaco paraliza los cilios y altera los macrófagos alveolares; el alcohol deprime la tos y la conciencia, favorece la aspiración y altera los neutrófilos.", "Tabaco y alcohol"),
      q("B", "nac-fac-1", "fisiopatologia", 2, "¿Por qué una persona que tuvo un ACV con disfagia tiene más riesgo de neumonía?", "Porque aspira contenido de la boca y del estómago a la vía aérea: la disfagia y la tos deficiente fallan como barreras.",
        "+Porque aspira secreciones por disfagia y tos deficiente|La aspiración lleva gérmenes al pulmón.",
        "-Porque el ACV inmunosuprime de forma directa a todos los pacientes|El mecanismo principal es la aspiración.",
        "-Porque recibe antiagregantes|No aumentan el riesgo de neumonía.",
        "-Porque se deshidrata|No es la causa principal."),
    ]),

    anatomia: s("latarjet-nac argente-nac", [
      t("A", "El pulmón derecho tiene tres lóbulos y el izquierdo dos, con la língula como equivalente del lóbulo medio. El bronquio principal derecho es más corto, ancho y vertical: lo aspirado va con más frecuencia al pulmón derecho. En decúbito, los segmentos declives son el posterior del lóbulo superior y el superior del lóbulo inferior; de pie, las bases."),
      corr("B", "Lóbulo medio y língula", "Contactan con el borde cardíaco en la radiografía de frente", "Consolidación del lóbulo medio o la língula", "Se borra la silueta cardíaca derecha o izquierda (signo de la silueta)"),
      corr("B", "Lóbulos inferiores", "Contactan con el diafragma", "Consolidación basal", "Se borra el contorno del hemidiafragma; el dolor puede referirse al abdomen"),
      q("B", "nac-ana-1", "integracion", 2, "En la radiografía de frente se borra el borde derecho del corazón. ¿Qué lóbulo está consolidado?", "El lóbulo medio, que contacta con el borde cardíaco derecho: es el signo de la silueta.",
        "+El lóbulo medio|Contacta con la aurícula derecha.",
        "-El lóbulo superior derecho|No contacta con el borde cardíaco.",
        "-El lóbulo inferior izquierdo|Borraría el hemidiafragma izquierdo.",
        "-Ninguno: es una variante normal|El borramiento indica una alteración."),
    ]),

    histologia: s("robbins-nac", [
      t("A", "La vía aérea se defiende con el epitelio ciliado y el moco (aparato mucociliar), y el alvéolo con los macrófagos alveolares y el surfactante. La pared alveolar es muy fina (neumocitos tipo I para el intercambio, tipo II que fabrican surfactante y regeneran el epitelio)."),
      q("A", "nac-his-1", "fisiopatologia", 1, "¿Qué células son la primera defensa dentro del alvéolo?", "Los macrófagos alveolares, que fagocitan lo que supera las barreras de la vía aérea y reclutan neutrófilos.",
        "+Los macrófagos alveolares|Fagocitan y reclutan neutrófilos.",
        "-Los neumocitos tipo I|Son células de intercambio gaseoso.",
        "-Los eritrocitos|No tienen función defensiva.",
        "-Los fibroblastos|No son la primera defensa."),
    ]),

    fisiologia: s("guyton-nac", [
      t("A", "El intercambio gaseoso necesita que el aire llegue al alvéolo (ventilación) y que la sangre pase por él (perfusión). Si los alvéolos se llenan de exudado pero siguen perfundidos, la sangre pasa sin oxigenarse: es un cortocircuito o shunt. La vasoconstricción hipóxica desvía parte del flujo a zonas ventiladas y limita el daño."),
      q("B", "nac-fis-1", "fisiopatologia", 2, "¿Por qué la hipoxemia de una neumonía lobar extensa responde poco al oxígeno?", "Porque el mecanismo es un cortocircuito: la sangre pasa por alvéolos llenos de exudado y no entra en contacto con el oxígeno, por más que se aumente la FiO2.",
        "+Porque hay cortocircuito: la sangre pasa por alvéolos llenos sin ventilar|El oxígeno no llega a esos alvéolos.",
        "-Porque hay hipoventilación central|El paciente con neumonía suele hiperventilar.",
        "-Porque la hemoglobina no puede unirse al oxígeno|La hemoglobina es normal.",
        "-Porque el oxígeno empeora la neumonía|El oxígeno no empeora la neumonía."),
    ]),

    bioquimica: s("guyton-nac abbas", [
      t("A", "La hipoxemia estimula la ventilación: al principio hay alcalosis respiratoria con PaCO2 baja. Una PaCO2 normal o alta en un paciente taquipneico indica fatiga muscular e inminente falla ventilatoria. Los reactantes de fase aguda (proteína C reactiva, procalcitonina) suben por la IL-6 y otras citocinas; la procalcitonina sube más en las infecciones bacterianas que en las virales."),
      q("B", "nac-bio-1", "diagnostico", 2, "Paciente con neumonía, frecuencia respiratoria de 36 y PaCO2 de 44 mmHg. ¿Cómo lo interpretás?", "Con esa taquipnea la PaCO2 debería estar baja: una PaCO2 normal indica fatiga y riesgo de falla ventilatoria.",
        "+Es una señal de fatiga respiratoria: la PaCO2 debería estar baja|Riesgo de falla ventilatoria inminente.",
        "-Es normal y tranquiliza|Con esa frecuencia no es esperable.",
        "-Indica alcalosis respiratoria|La alcalosis tendría PaCO2 baja.",
        "-Sugiere que la neumonía curó|No tiene relación."),
    ]),

    "fp-molecular": s("robbins-nac abbas", [
      cad("A", "Del germen al alvéolo inflamado", "Llegada|Microaspiración de gérmenes de la orofaringe|Es la vía principal; menos frecuente, la inhalación o la vía hematógena.", "Falla de defensas|Superan el aparato mucociliar y los macrófagos|Por cantidad, virulencia o defensas deprimidas.", "Inflamación|Los macrófagos liberan IL-1, TNF e IL-8|Llegan neutrófilos y sale líquido rico en proteínas al alvéolo.", "Exudado|Los alvéolos se llenan de neutrófilos, fibrina y hematíes|Es la consolidación que se ve en la imagen y se ausculta."),
      t("B", "El neumococo resiste la fagocitosis por su cápsula polisacárida: los anticuerpos contra la cápsula (opsonización) y el bazo son la defensa clave. Por eso la vacuna se dirige a los polisacáridos capsulares y los asplénicos tienen neumococcias fulminantes.", "La cápsula del neumococo"),
      q("C", "nac-fpm-1", "fisiopatologia", 3, "¿Por qué las vacunas antineumocócicas se dirigen a la cápsula?", "La cápsula polisacárida es el principal factor de virulencia: impide la fagocitosis. Los anticuerpos contra ella opsonizan al neumococo y permiten eliminarlo.",
        "+Porque la cápsula impide la fagocitosis y los anticuerpos la neutralizan opsonizando|La inmunidad es específica de serotipo capsular.",
        "-Porque la cápsula produce la toxina principal|La cápsula no es una toxina.",
        "-Porque es la única parte que tiene ADN|No tiene relación.",
        "-Porque la cápsula da resistencia a la penicilina|La resistencia depende de las proteínas fijadoras de penicilina."),
    ]),

    "fp-sistemica": s("guyton-nac robbins-nac", [
      cad("A", "Fisiopatología de la neumonía", "Causa|Infección del parénquima|Gérmenes que superan las defensas.", "Mecanismo|Alvéolos llenos de exudado|Inflamación con neutrófilos y fibrina.", "Alteración funcional|Cortocircuito y alteración ventilación-perfusión|La sangre pasa sin oxigenarse.", "Manifestación|Hipoxemia, taquipnea, crepitantes, soplo tubario|Más fiebre y taquicardia por las citocinas.", "Complicación|Sepsis, insuficiencia respiratoria, derrame y empiema|La infección se extiende o se generaliza."),
      t("B", "La neumonía descompensa lo que el paciente traía: la taquicardia y la hipoxemia pueden precipitar isquemia miocárdica, arritmias o insuficiencia cardíaca, sobre todo en los primeros días. Los eventos cardiovasculares son una causa importante de muerte asociada a la neumonía.", "El corazón en la neumonía"),
      q("B", "nac-fps-1", "fisiopatologia", 2, "¿Por qué un adulto mayor con neumonía puede hacer un infarto en los primeros días?", "La hipoxemia, la taquicardia y la inflamación sistémica aumentan la demanda de oxígeno del miocardio y desestabilizan placas: los eventos cardíacos son frecuentes tras la neumonía.",
        "+Por hipoxemia, taquicardia e inflamación que aumentan la demanda y desestabilizan placas|Los eventos cardiovasculares son frecuentes en la neumonía.",
        "-Porque el neumococo infecta las coronarias|No es el mecanismo.",
        "-Solo por los antibióticos|No es la explicación habitual.",
        "-Es una coincidencia sin relación|La asociación está bien documentada."),
    ]),

    "anatomia-patologica": s("robbins-nac", [
      t("A", "La neumonía lobar neumocócica clásica pasa por cuatro fases: congestión (vasos dilatados y edema con bacterias), hepatización roja (exudado con neutrófilos, hematíes y fibrina, el lóbulo parece hígado), hepatización gris (degradación de los hematíes, persiste la fibrina) y resolución (el exudado se digiere y reabsorbe). La bronconeumonía, en cambio, son focos parcheados alrededor de los bronquiolos."),
      q("B", "nac-ap-1", "fisiopatologia", 2, "¿Qué fase de la neumonía lobar se caracteriza por exudado con neutrófilos, hematíes y fibrina que da al lóbulo aspecto de hígado?", "Es la hepatización roja; le sigue la gris, cuando los hematíes se degradan.",
        "+Hepatización roja|Exudado rico en hematíes, neutrófilos y fibrina.",
        "-Congestión|Predominan el edema y los vasos dilatados.",
        "-Resolución|El exudado ya se está reabsorbiendo.",
        "-Fibrosis|No es una fase de la neumonía lobar habitual."),
    ]),

    manifestaciones: s("argente-nac harrison", [
      t("A", "Tos (seca o productiva, a veces herrumbrosa en la neumocócica), fiebre con escalofríos, disnea, dolor pleurítico (en puntada, que aumenta con la inspiración y la tos), malestar general. En los adultos mayores puede faltar la fiebre y la presentación ser confusión, caídas, descompensación de una enfermedad previa o solo taquipnea."),
      perla("B", "La taquipnea es uno de los signos más sensibles y menos buscados: una frecuencia respiratoria contada durante un minuto entero vale más que muchas preguntas."),
      q("A", "nac-man-1", "clinica", 1, "Una mujer de 84 años tiene confusión de un día, sin fiebre, con frecuencia respiratoria de 28. ¿Qué no te podés olvidar de descartar?", "Neumonía: en los mayores la presentación atípica (confusión, sin fiebre, con taquipnea) es frecuente.",
        "+Neumonía, aunque no tenga fiebre ni tos|La taquipnea y la confusión pueden ser los únicos signos.",
        "-Solo demencia de base|El cuadro es agudo y hay taquipnea.",
        "-Nada: sin fiebre no hay infección|Los mayores pueden no tener fiebre.",
        "-Un ataque de pánico|No explica la confusión ni el contexto."),
    ]),

    semiologia: s("argente-nac", [
      tab("A", "Síndromes pleuropulmonares de la neumonía y del derrame", "Hallazgo|Consolidación (neumonía)|Derrame pleural", [
        "Inspección|Menor expansión del lado afectado|Menor expansión del lado afectado",
        "Vibraciones vocales|Aumentadas|Disminuidas o abolidas",
        "Percusión|Matidez|Matidez desplazable en la base",
        "Auscultación|Crepitantes, soplo tubario, broncofonía|Murmullo abolido; soplo pleurítico en el límite superior",
      ]),
      t("B", "La clave para separar consolidación de derrame son las vibraciones vocales: el tejido consolidado transmite mejor el sonido; el líquido lo aísla. Un empiema da el síndrome del derrame en un paciente con neumonía que no mejora.", "Consolidación o derrame"),
      q("A", "nac-sem-1", "clinica", 1, "Base derecha mate, vibraciones vocales aumentadas, crepitantes y soplo tubario. ¿Qué síndrome es?", "Es el síndrome de condensación (consolidación) típico de la neumonía.",
        "+Síndrome de condensación (consolidación)|Las vibraciones aumentadas lo distinguen del derrame.",
        "-Síndrome de derrame pleural|En el derrame las vibraciones disminuyen.",
        "-Neumotórax|Daría hipersonoridad.",
        "-Enfisema|Daría hipersonoridad y vibraciones disminuidas."),
      q("B", "nac-sem-2", "clinica", 2, "Al quinto día de tratamiento persiste la fiebre y en la base aparecen matidez y vibraciones abolidas. ¿Qué sospechás?", "Derrame paraneumónico complicado o empiema: hay que hacer imagen y punción pleural.",
        "+Derrame paraneumónico o empiema|Las vibraciones abolidas indican líquido.",
        "-Curación de la neumonía|La fiebre persistente lo contradice.",
        "-Neumotórax|Sería hipersonoro.",
        "-Atelectasia sin importancia|No explica la fiebre persistente con derrame."),
    ]),

    diagnostico: s("sadi-nac ats-idsa", [
      cad("A", "Enfoque ante la sospecha de neumonía", "Sospechar|Clínica respiratoria aguda con fiebre o taquipnea|Contar la frecuencia respiratoria y medir saturación.", "Confirmar|Radiografía de tórax|Infiltrado nuevo; también muestra derrame, cavitación y extensión.", "Estratificar|CURB-65 o equivalentes, saturación, comorbilidades y contexto social|Decide si se trata en casa, en sala o en terapia.", "Estudiar el germen|Según la gravedad|Ambulatorios: en general no hace falta; internados: hemocultivos, esputo, antígenos urinarios, virus respiratorios.", "Tratar|Antibiótico empírico sin demoras|Según gravedad y factores de riesgo."),
      q("A", "nac-dx-1", "diagnostico", 1, "Un hombre de 35 años sano con NAC leve, saturación de 97 %, se va a tratar en casa. ¿Pedís cultivos?", "En la neumonía leve ambulatoria no suelen hacer falta: el resultado rara vez cambia la conducta y el tratamiento empírico es eficaz.",
        "+No suelen hacer falta en la neumonía leve ambulatoria|El rendimiento es bajo y no cambia la conducta.",
        "-Sí, siempre hemocultivos y broncoscopía|Es excesivo para una neumonía leve.",
        "-Sí, y hay que esperar el resultado para tratar|Nunca se demora el antibiótico.",
        "-Solo un urocultivo|No es el estudio pertinente."),
    ]),

    criterios: s("bts-curb sadi-nac ats-idsa", [
      tab("A", "CURB-65", "Letra|Criterio", [
        "C|Confusión nueva",
        "U|Urea elevada",
        "R|Frecuencia respiratoria de 30 o más",
        "B|Presión arterial baja (sistólica menor de 90 o diastólica de 60 o menos)",
        "65|Edad de 65 años o más",
      ], "Un punto cada uno. 0–1: bajo riesgo, en general ambulatorio; 2: considerar internación; 3 o más: grave, evaluar terapia intensiva. CRB-65 es la versión sin laboratorio, útil en el primer nivel."),
      t("B", "El CURB-65 se complementa con el juicio clínico: la saturación baja, las comorbilidades descompensadas, la imposibilidad de tomar la medicación por boca o la falta de red de cuidado justifican internar con puntaje bajo. Para la terapia intensiva se usan los criterios de neumonía grave: los mayores son la necesidad de ventilación mecánica y el shock séptico con vasopresores.", "Más allá del puntaje"),
      q("A", "nac-cri-1", "diagnostico", 1, "¿Qué evalúa el CURB-65?", "Confusión, urea, frecuencia respiratoria, presión arterial y edad de 65 o más: estima la mortalidad y ayuda a decidir el lugar de tratamiento.",
        "+Confusión, urea, frecuencia respiratoria, presión y edad|Estima la mortalidad a 30 días.",
        "-Fiebre, tos, esputo y leucocitos|No son sus componentes.",
        "-Solo la radiografía|No incluye la imagen.",
        "-La procalcitonina y la proteína C reactiva|No forman parte del puntaje."),
      q("B", "nac-cri-2", "terapeutica", 2, "Una mujer de 70 años con NAC, lúcida, urea normal, FR 22, TA 125/80 y saturación de 86 % aire ambiente. CURB-65 de 1. ¿Se va a casa?", "No: la hipoxemia justifica la internación aunque el puntaje sea bajo. El puntaje no reemplaza el juicio clínico.",
        "+No: la hipoxemia obliga a internar aunque el puntaje sea bajo|La saturación no está en el CURB-65.",
        "-Sí, porque el puntaje es 1|El puntaje no mide la oxigenación.",
        "-Sí, con oxígeno domiciliario sin control|Necesita evaluación y tratamiento internada.",
        "-Directo a terapia intensiva sin evaluar|Primero se evalúa la gravedad completa."),
    ], ["Puntos de corte del CURB-65 y criterios menores de neumonía grave según la guía vigente."]),

    laboratorio: s("sadi-nac ats-idsa", [
      t("A", "En internados: hemograma, función renal (la urea entra en el CURB-65), ionograma (la hiponatremia orienta a Legionella), glucemia, hepatograma, gases arteriales si la saturación es baja, lactato si hay sospecha de sepsis. Microbiología: dos hemocultivos y esputo antes del antibiótico sin demorarlo, antígeno urinario de neumococo y de Legionella, búsqueda de virus respiratorios en temporada. Serología para VIH con consentimiento."),
      t("B", "La procalcitonina orienta hacia infección bacteriana y ayuda a decidir la suspensión del antibiótico, pero no se usa sola para no tratar una neumonía con imagen y clínica compatibles.", "Procalcitonina"),
      q("B", "nac-lab-1", "diagnostico", 2, "Neumonía grave con diarrea, confusión y sodio de 126. ¿Qué estudio pedís para el germen?", "La combinación orienta a Legionella: se pide el antígeno urinario, y el esquema empírico debe cubrir atípicos.",
        "+Antígeno urinario de Legionella|La hiponatremia y la diarrea la sugieren.",
        "-Coprocultivo solamente|La diarrea es parte del cuadro, no el foco principal.",
        "-Baciloscopía y nada más|No es lo que sugiere el cuadro.",
        "-Ninguno: no cambia nada|Confirma el germen y la cobertura."),
    ], ["Estudios microbiológicos recomendados según la gravedad en la guía vigente."]),

    imagenes: s("sadi-nac argente-nac", [
      t("A", "La radiografía de tórax de frente y perfil confirma el diagnóstico y muestra la extensión, el derrame y la cavitación. Puede ser normal muy al principio o en deshidratados. La ecografía pulmonar a la cabecera detecta consolidación y derrame y guía la punción. La tomografía se reserva para dudas diagnósticas, complicaciones o falta de respuesta. La radiografía mejora más lento que el paciente: no se repite si la evolución es buena."),
      q("B", "nac-img-1", "diagnostico", 2, "Un paciente con neumonía mejora clínicamente al tercer día, pero la radiografía sigue igual. ¿Qué hacés?", "Nada distinto: la imagen tarda semanas en resolverse. Se controla la radiografía más adelante en los mayores o fumadores para descartar una lesión subyacente.",
        "+Sigo igual: la imagen se resuelve semanas después que la clínica|En fumadores y mayores se controla a distancia.",
        "-Cambio el antibiótico|La clínica manda; la imagen siempre va más lenta.",
        "-Pido tomografía urgente|No está indicada si mejora.",
        "-Le hago una broncoscopía|No está indicada."),
    ]),

    diferenciales: s("harrison argente-nac", [
      t("A", "Lo que puede parecer neumonía: insuficiencia cardíaca con edema pulmonar, tromboembolismo pulmonar con infarto pulmonar, exacerbación de EPOC o asma, bronquitis aguda, tuberculosis, cáncer de pulmón con neumonía obstructiva, neumonitis por fármacos o por aspiración química, vasculitis y hemorragia alveolar, neumonía organizada."),
      tab("B", "Diferenciales que no hay que pasar por alto", "Diagnóstico|Pista que lo sugiere", [
        "Insuficiencia cardíaca|Ortopnea, edemas, infiltrado bilateral perihiliar, cardiomegalia, sin fiebre",
        "Tromboembolismo pulmonar|Disnea brusca, factores de riesgo, dolor pleurítico, imagen poco llamativa",
        "Tuberculosis|Evolución de semanas, pérdida de peso, sudoración nocturna, infiltrado apical o cavitado",
        "Cáncer con neumonía obstructiva|Fumador, neumonía que recurre en el mismo lugar o no se resuelve",
      ]),
      q("B", "nac-dif-1", "diferencial", 2, "Un fumador de 60 años tiene su segunda neumonía en el mismo lóbulo en cuatro meses. ¿Qué tenés que descartar?", "Una obstrucción bronquial, sobre todo un cáncer de pulmón: la neumonía que recurre en el mismo lugar obliga a estudiarlo.",
        "+Una obstrucción bronquial por cáncer|La recurrencia en el mismo lugar es una señal de alarma.",
        "-Mala suerte, sin estudiar más|La recurrencia localizada no es casual.",
        "-Una alergia al antibiótico|No explica la recurrencia.",
        "-Insuficiencia cardíaca|No da neumonías en el mismo lóbulo."),
      q("C", "nac-dif-2", "diferencial", 3, "Tos de seis semanas, febrícula vespertina, sudoración nocturna, pérdida de peso e infiltrado apical cavitado. ¿Por qué no lo tratás como una NAC común?", "El cuadro subagudo con cavitación apical sugiere tuberculosis: se piden baciloscopías y se aísla; las fluoroquinolonas pueden enmascararla.",
        "+Porque sugiere tuberculosis y hay que pedir baciloscopías antes de tratar|Las quinolonas la enmascaran y seleccionan resistencia.",
        "-Porque es una neumonía viral|La evolución y la cavitación no lo apoyan.",
        "-Porque es una bronquitis|Hay infiltrado y cavitación.",
        "-Porque la cavitación siempre es cáncer|También la producen la tuberculosis y los abscesos."),
    ]),

    ...NAC_2,
  },
};
