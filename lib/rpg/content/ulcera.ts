import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de úlcera péptica y Helicobacter pylori. Esquemas de erradicación, dosis y puntajes en "verificar".
 */

export const FARMACOS_ULCERA: Record<string, Farmaco> = {
  ibp: {
    id: "ibp",
    nombre: "Inhibidores de la bomba de protones (omeprazol, pantoprazol, esomeprazol)",
    grupo: "Antisecretores gástricos",
    diana: "Bomba de protones (ATPasa de hidrógeno y potasio) de las células parietales del estómago.",
    mecanismo: "Son profármacos que se activan en el medio ácido del canalículo de la célula parietal y se unen de forma irreversible a la bomba de protones, el paso final de la secreción de ácido. Por eso actúan mejor si se toman antes de la primera comida, cuando las bombas se activan, y el efecto dura hasta que la célula fabrica bombas nuevas.",
    efectos: "Suprimen con potencia la secreción de ácido, cicatrizan las úlceras y la esofagitis, y elevan el pH gástrico, lo que estabiliza el coágulo en la hemorragia y mejora la acción de los antibióticos contra Helicobacter pylori.",
    indicaciones: "Úlcera gástrica y duodenal, erradicación de Helicobacter pylori junto con antibióticos, hemorragia digestiva alta por úlcera, enfermedad por reflujo, prevención de úlceras en usuarios de antiinflamatorios con riesgo, síndrome de Zollinger-Ellison.",
    contraindicaciones: "Alergia al fármaco. Su uso sin indicación clara o prolongado sin revisión es el problema más frecuente.",
    adversos: "En general bien tolerados: cefalea, diarrea; con el uso prolongado, mayor riesgo de infección por Clostridioides difficile, déficit de vitamina B12 y de magnesio, fracturas y neumonía según estudios observacionales.",
    interacciones: "Reducen la absorción de fármacos que necesitan ácido, como el ketoconazol y algunas formas de hierro; el omeprazol puede reducir la activación del clopidogrel; aumentan los niveles de metotrexato.",
    eleccion: "Se eligen por ser los antisecretores más potentes y seguros; se usan por el tiempo necesario y se revisa la indicación para no prolongarlos sin motivo.",
    fuentes: ["goodman-ulc", "acg-ulc"],
    verificar: ["Dosis, vía y duración según la indicación y la guía vigente."],
  },
};

export const ULCERA_ORAL: PreguntaOral[] = [
  oral("rulc-or-causas", 1, "etiologia", "¿Cuáles son las dos causas principales de la úlcera péptica?",
    "La infección por Helicobacter pylori y el uso de antiinflamatorios no esteroides, incluida la aspirina. Helicobacter produce inflamación crónica y altera la secreción de ácido; los antiinflamatorios inhiben las prostaglandinas que protegen la mucosa. Otras causas menos frecuentes son el estrés fisiológico grave en pacientes críticos, el síndrome de Zollinger-Ellison y el tabaco como factor agravante. Ante una úlcera siempre busco Helicobacter y pregunto por antiinflamatorios.",
    "rulc-or-hp",
    "Helicobacter pylori|helicobacter pylori|¿Cuál es una causa principal?|La infección por Helicobacter pylori.",
    "Antiinflamatorios no esteroides|antiinflamatorios no esteroides|¿Y la otra causa principal?|El uso de antiinflamatorios no esteroides, incluida la aspirina.",
    "Inhiben las prostaglandinas protectoras|prostaglandinas|¿Cómo dañan los antiinflamatorios?|Inhiben las prostaglandinas que protegen la mucosa.",
    "Buscar Helicobacter siempre|siempre busco helicobacter|¿Qué hacés ante toda úlcera?|Busco Helicobacter y pregunto por antiinflamatorios."),
  oral("rulc-or-hp", 2, "tto-farmacologico", "¿Cómo trata la infección por Helicobacter pylori?",
    "Con un esquema que combina un inhibidor de la bomba de protones con dos o más antibióticos, por ejemplo amoxicilina con claritromicina o con metronidazol, o un esquema cuádruple con bismuto, durante catorce días. La elección depende de la resistencia a la claritromicina en la región y de los tratamientos previos. Después confirmo la erradicación con un test del aire espirado o antígeno en materia fecal, sin inhibidores de la bomba ni antibióticos en las semanas previas.",
    null,
    "Inhibidor de la bomba con dos antibióticos|inhibidor de la bomba;dos o mas antibioticos|¿Cómo es el esquema?|Un inhibidor de la bomba con dos o más antibióticos.",
    "Cuádruple con bismuto|bismuto|¿Qué otro esquema hay?|Un esquema cuádruple con bismuto.",
    "Según la resistencia a la claritromicina|resistencia a la claritromicina|¿De qué depende la elección?|De la resistencia a la claritromicina y los tratamientos previos.",
    "Confirmar la erradicación|confirmo la erradicacion|¿Qué hacés después?|Confirmo la erradicación con aire espirado o antígeno fecal."),
  oral("rulc-or-hda", 3, "comp-agudas", "¿Cómo maneja una hemorragia digestiva alta por úlcera?",
    "Evalúo la estabilidad y reanimo con dos accesos venosos, transfundiendo de forma restrictiva salvo en cardiópatas o sangrado masivo. Estratifico el riesgo con un puntaje como el de Glasgow-Blatchford. Indico un inhibidor de la bomba endovenoso. Hago una endoscopía en las primeras 24 horas, antes si está inestable, y trato las lesiones de alto riesgo con terapia endoscópica. Si falla, embolización o cirugía. Después erradico Helicobacter y reviso los antiinflamatorios y antiagregantes.",
    null,
    "Reanimar con transfusión restrictiva|reanimo;restrictiva|¿Cómo empezás?|Reanimo con dos accesos y transfusión restrictiva.",
    "Estratificar con un puntaje|glasgow-blatchford|¿Cómo estratificás el riesgo?|Con un puntaje como el de Glasgow-Blatchford.",
    "Inhibidor de la bomba endovenoso|endovenoso|¿Qué fármaco indicás?|Un inhibidor de la bomba endovenoso.",
    "Endoscopía en las primeras 24 horas|endoscopia;24 horas|¿Cuándo hacés la endoscopía?|En las primeras 24 horas, antes si está inestable."),
  oral("rulc-or-perf", 2, "manifestaciones", "¿Cómo se presenta una úlcera perforada?",
    "Con dolor epigástrico brusco y muy intenso, en puñalada, que se generaliza rápido, con abdomen en tabla por peritonitis química. Muchas veces hay antecedente de dispepsia o de antiinflamatorios. En la radiografía de tórax de pie o en la tomografía veo neumoperitoneo. Es una urgencia quirúrgica: ayuno, reanimación, inhibidor de la bomba, antibióticos y cirugía para cerrar la perforación.",
    null,
    "Dolor brusco en puñalada|brusco;punalada|¿Cómo es el dolor?|Brusco, muy intenso, en puñalada.",
    "Abdomen en tabla|abdomen en tabla|¿Qué ves en el examen?|Un abdomen en tabla por peritonitis.",
    "Neumoperitoneo|neumoperitoneo|¿Qué muestra la imagen?|Neumoperitoneo, aire libre bajo el diafragma.",
    "Urgencia quirúrgica|urgencia quirurgica|¿Qué conducta tomás?|Es una urgencia quirúrgica para cerrar la perforación."),
  oral("rulc-or-alarma", 2, "diagnostico", "¿Cuándo pide una endoscopía en un paciente con dispepsia?",
    "Ante signos de alarma: edad por encima del umbral de la guía con síntomas nuevos, pérdida de peso, disfagia, vómitos persistentes, sangrado digestivo o anemia ferropénica, masa palpable o antecedentes familiares de cáncer gástrico. Sin alarma, en un paciente joven, la estrategia es buscar y tratar Helicobacter con un test no invasivo. Las úlceras gástricas se biopsian para descartar cáncer.",
    null,
    "Signos de alarma|signos de alarma|¿Qué te hace pedir endoscopía?|Los signos de alarma, que sugieren lesión grave.",
    "Pérdida de peso, disfagia, sangrado o anemia|perdida de peso;disfagia|¿Cuáles son?|Pérdida de peso, disfagia, vómitos, sangrado, anemia o masa.",
    "Sin alarma: buscar y tratar Helicobacter|test no invasivo|¿Y si no hay alarma?|Busco y trato Helicobacter con un test no invasivo.",
    "Biopsiar las úlceras gástricas|biopsian|¿Qué hacés con una úlcera gástrica?|La biopsio para descartar cáncer."),
  oral("rulc-or-aine", 2, "prevencion", "¿Cómo previene la úlcera en un paciente que necesita antiinflamatorios?",
    "Primero evalúo si realmente los necesita y uso la menor dosis el menor tiempo. Estimo el riesgo gastrointestinal: edad avanzada, úlcera previa, anticoagulantes, antiagregantes o corticoides. Si el riesgo es alto, agrego un inhibidor de la bomba o elijo un inhibidor selectivo de la ciclooxigenasa 2 si el riesgo cardiovascular lo permite. Si tuvo una úlcera, busco y erradico Helicobacter antes de empezar.",
    null,
    "Menor dosis el menor tiempo|menor dosis|¿Cómo los indicás?|Con la menor dosis el menor tiempo.",
    "Estimar el riesgo gastrointestinal|riesgo gastrointestinal|¿Qué evaluás?|El riesgo gastrointestinal: edad, úlcera previa, anticoagulantes.",
    "Agregar un inhibidor de la bomba|inhibidor de la bomba|¿Qué agregás si el riesgo es alto?|Un inhibidor de la bomba de protones.",
    "Erradicar Helicobacter antes|erradico helicobacter|¿Qué hacés si tuvo una úlcera?|Busco y erradico Helicobacter antes de empezar."),
];

export const ULCERA_EXPEDIENTE: ExpedienteManual = {
  id: "ulcera",
  campaign: "ulcera",
  resumen:
    "Pérdida de la mucosa del estómago o el duodeno que llega a la submucosa, causada sobre todo por Helicobacter pylori y por antiinflamatorios. Se manifiesta con dispepsia o con complicaciones: hemorragia, perforación u obstrucción. Se diagnostica por endoscopía, y Helicobacter con test invasivos o no invasivos. Se trata con inhibidores de la bomba, erradicación confirmada de Helicobacter y revisión de los antiinflamatorios.",
  relacionados: ["abdomen", "cirrosis", "anemia", "artritis", "consumo-alcohol"],
  oral: ULCERA_ORAL,
  secciones: {
    definicion: s("harrison-ulc robbins-ulc", [
      t("A", "La úlcera péptica es una solución de continuidad de la mucosa del estómago o del duodeno que atraviesa la muscular de la mucosa y llega a la submucosa o más profundo. Se diferencia de la erosión, que es superficial. Se produce cuando los factores agresivos (ácido, pepsina, Helicobacter, antiinflamatorios) superan a los defensivos (moco, bicarbonato, flujo sanguíneo, prostaglandinas)."),
      q("A", "rulc-def-1", "conocimiento", 1, "¿Qué diferencia una úlcera de una erosión?", "La úlcera atraviesa la muscular de la mucosa y llega a la submucosa; la erosión es superficial.",
        "+La profundidad: la úlcera llega a la submucosa|La erosión es superficial.",
        "-El color de la lesión|No define la diferencia.",
        "-La edad del paciente|No define la diferencia.",
        "-Son exactamente lo mismo|Tienen distinta profundidad."),
    ]),

    clasificacion: s("harrison-ulc", [
      tab("A", "Tipos", "Tipo|Características|Claves", [
        "Duodenal|Más frecuente, ligada a Helicobacter y a la hipersecreción|Dolor que mejora con la comida",
        "Gástrica|Ligada a antiinflamatorios y Helicobacter|Biopsia para descartar cáncer",
        "Por estrés|Pacientes críticos|Profilaxis en grupos de riesgo",
        "Zollinger-Ellison|Gastrinoma con hipersecreción|Úlceras múltiples o atípicas",
      ]),
      q("B", "rulc-cla-1", "diagnostico", 2, "¿Por qué se biopsian las úlceras gástricas y no siempre las duodenales?", "Porque una úlcera gástrica puede ser un cáncer, mientras que la duodenal casi nunca es maligna.",
        "+Porque la úlcera gástrica puede ser un cáncer|La duodenal casi nunca es maligna.",
        "-Porque las duodenales sangran menos|No es el motivo.",
        "-Porque las gástricas no se curan|Sí se curan.",
        "-No se biopsian nunca|Las gástricas se biopsian."),
    ]),

    epidemiologia: s("maastricht-ulc harrison-ulc", [
      t("A", "La infección por Helicobacter pylori es muy frecuente, sobre todo en países en desarrollo, y se adquiere en la infancia. Solo una parte de los infectados desarrolla úlcera. La erradicación y el uso de inhibidores de la bomba redujeron las úlceras por Helicobacter, mientras que las asociadas a antiinflamatorios y aspirina siguen siendo importantes, sobre todo en adultos mayores."),
      q("A", "rulc-epi-1", "integracion", 1, "¿Cuándo se adquiere en general la infección por Helicobacter pylori?", "En la infancia, por transmisión dentro de la familia y por condiciones de higiene.",
        "+En la infancia|Por transmisión intrafamiliar e higiene.",
        "-Solo en la vejez|Se adquiere en la infancia.",
        "-Por relaciones sexuales|No es la vía principal.",
        "-Por picaduras de insectos|No es la vía."),
    ]),

    etiologia: s("maastricht-ulc robbins-ulc", [
      t("A", "Helicobacter pylori, antiinflamatorios no esteroides y aspirina, estrés fisiológico grave (quemados, trauma craneal, ventilación mecánica), síndrome de Zollinger-Ellison, fármacos como los bifosfonatos o los corticoides combinados con antiinflamatorios, tabaco como agravante, enfermedad de Crohn, infecciones virales en inmunosuprimidos."),
      q("B", "rulc-eti-1", "diferencial", 2, "¿Qué sospechás ante úlceras múltiples, en lugares atípicos y que recurren pese al tratamiento?", "Un síndrome de Zollinger-Ellison por un gastrinoma que produce hipersecreción de ácido.",
        "+Un síndrome de Zollinger-Ellison|Por un gastrinoma con hipersecreción.",
        "-Una úlcera común sin estudio|El patrón obliga a buscar otra causa.",
        "-Un reflujo leve|No explica el cuadro.",
        "-Una gastritis viral simple|No explica el cuadro."),
    ]),

    factores: s("acg-ulc", [
      t("A", "Para la úlcera por antiinflamatorios: edad avanzada, úlcera o hemorragia previa, dosis altas o combinación de antiinflamatorios, uso simultáneo de anticoagulantes, antiagregantes, corticoides o inhibidores de la recaptación de serotonina, comorbilidades graves. Para la úlcera por Helicobacter: infección con cepas más virulentas, tabaco."),
      q("B", "rulc-fac-1", "terapeutica", 2, "¿Qué combinación de fármacos aumenta mucho el riesgo de hemorragia por úlcera?", "Un antiinflamatorio junto con anticoagulantes, antiagregantes o corticoides.",
        "+Antiinflamatorio con anticoagulantes o antiagregantes|Los riesgos se suman.",
        "-Paracetamol con agua|No aumenta el riesgo de forma importante.",
        "-Vitamina C con naranja|No tiene relación.",
        "-Un inhibidor de la bomba solo|Protege la mucosa."),
    ]),

    anatomia: s("latarjet-ulc", [
      t("A", "El duodeno tiene en su bulbo la localización más frecuente de las úlceras duodenales. Por detrás de la cara posterior del bulbo pasa la arteria gastroduodenal: una úlcera posterior puede erosionarla y producir una hemorragia grave. Las úlceras de la cara anterior tienden más a perforarse a la cavidad peritoneal. La curvatura menor del estómago es asiento frecuente de úlceras gástricas."),
      corr("B", "Arteria gastroduodenal", "Pasa por detrás del bulbo duodenal", "Erosionada por una úlcera de la cara posterior", "Hemorragia digestiva alta grave"),
      q("B", "rulc-ana-1", "integracion", 2, "¿Qué arteria puede sangrar en una úlcera de la cara posterior del bulbo duodenal?", "La arteria gastroduodenal, que pasa por detrás del bulbo.",
        "+La arteria gastroduodenal|Pasa por detrás del bulbo.",
        "-La arteria femoral|No está en esa región.",
        "-La arteria carótida|No está en esa región.",
        "-La arteria renal|No está en esa región."),
    ]),

    histologia: s("ross-ulc robbins-ulc", [
      t("A", "La mucosa gástrica tiene células parietales (ácido y factor intrínseco), principales (pepsinógeno), mucosas (moco y bicarbonato) y endocrinas (gastrina en el antro, histamina en las células parecidas a las enterocromafines). Helicobacter vive bajo el moco, en la superficie epitelial, y produce gastritis crónica activa con neutrófilos y folículos linfoides."),
      q("B", "rulc-his-1", "fisiopatologia", 2, "¿Qué células del estómago producen el ácido?", "Las células parietales, que también producen el factor intrínseco.",
        "+Las células parietales|También producen el factor intrínseco.",
        "-Las células principales|Producen pepsinógeno.",
        "-Las células mucosas|Producen moco y bicarbonato.",
        "-Los linfocitos|No producen ácido."),
    ]),

    fisiologia: s("guyton-ulc", [
      t("A", "La secreción de ácido se estimula por la gastrina, la histamina y la acetilcolina, que actúan sobre la célula parietal; la vía final es la bomba de protones. La somatostatina la frena. La mucosa se protege con una capa de moco y bicarbonato, el recambio epitelial rápido y un buen flujo sanguíneo, mantenidos por las prostaglandinas."),
      q("B", "rulc-fis-1", "fisiopatologia", 2, "¿Por qué los inhibidores de la bomba de protones son más potentes que los antihistamínicos H2?", "Porque bloquean la vía final común de la secreción de ácido, mientras que los H2 bloquean solo uno de los estímulos.",
        "+Porque bloquean la vía final común|Los H2 bloquean solo un estímulo.",
        "-Porque son antibióticos|No son antibióticos.",
        "-Porque neutralizan el ácido ya formado|Esos son los antiácidos.",
        "-No son más potentes|Son los más potentes."),
    ]),

    bioquimica: s("guyton-ulc goodman-ulc", [
      t("A", "La ciclooxigenasa 1 produce prostaglandinas protectoras de la mucosa y tromboxano plaquetario; la ciclooxigenasa 2 se induce en la inflamación. Los antiinflamatorios no selectivos inhiben ambas y dañan la mucosa; los selectivos de la ciclooxigenasa 2 dañan menos el estómago pero pueden aumentar el riesgo cardiovascular. Helicobacter produce ureasa, que convierte la urea en amoníaco y lo protege del ácido."),
      q("B", "rulc-bio-1", "diagnostico", 2, "¿En qué se basa el test del aire espirado para Helicobacter?", "En la ureasa de la bacteria, que desdobla la urea marcada y libera dióxido de carbono marcado que se mide en el aire.",
        "+En la ureasa, que desdobla la urea marcada|Se mide el dióxido de carbono marcado.",
        "-En medir el ácido del estómago|No es el principio.",
        "-En buscar sangre en el aire|No es el principio.",
        "-En una radiografía|No es una imagen."),
    ]),

    "fp-molecular": s("robbins-ulc maastricht-ulc", [
      cad("A", "Helicobacter pylori", "Colonización|Flagelos y ureasa|Sobrevive al ácido bajo el moco.", "Adhesión|Se une al epitelio|Libera toxinas como CagA y VacA.", "Inflamación|Gastritis crónica activa|Daño de la mucosa.", "Secreción|Antro: más gastrina y ácido; cuerpo: atrofia|Úlcera duodenal o gástrica.", "Largo plazo|Atrofia, metaplasia, linfoma MALT|Cáncer gástrico."),
      q("C", "rulc-fpm-1", "integracion", 3, "¿Qué neoplasias se asocian a Helicobacter pylori?", "El adenocarcinoma gástrico y el linfoma gástrico tipo MALT, que puede remitir con la erradicación.",
        "+El adenocarcinoma gástrico y el linfoma MALT|El linfoma puede remitir con la erradicación.",
        "-El cáncer de piel|No se asocia.",
        "-La leucemia infantil|No se asocia.",
        "-El cáncer de próstata|No se asocia."),
    ]),

    "fp-sistemica": s("harrison-ulc", [
      cad("A", "Complicaciones de la úlcera", "Hemorragia|Erosión de un vaso|La complicación más frecuente.", "Perforación|Atraviesa toda la pared|Peritonitis.", "Penetración|Hacia el páncreas u otros órganos|Dolor que irradia a la espalda.", "Obstrucción|Cicatriz o edema del píloro|Vómitos y saciedad.", "Anemia|Sangrado lento crónico|Ferropenia."),
      q("A", "rulc-fps-1", "clinica", 1, "¿Cuál es la complicación más frecuente de la úlcera péptica?", "La hemorragia digestiva alta, por erosión de un vaso.",
        "+La hemorragia digestiva alta|Es la más frecuente.",
        "-La perforación|Es menos frecuente.",
        "-La obstrucción pilórica|Es menos frecuente.",
        "-El cáncer de colon|No es una complicación de la úlcera."),
    ]),

    "anatomia-patologica": s("robbins-ulc", [
      t("A", "La úlcera péptica benigna es redonda, de bordes netos y lisos, con fondo limpio; los pliegues convergen hacia ella. Su fondo tiene capas de necrosis, inflamación, tejido de granulación y fibrosis. La úlcera maligna suele tener bordes elevados e irregulares y pliegues interrumpidos, pero el aspecto no alcanza: hace falta biopsia."),
      q("B", "rulc-ap-1", "diagnostico", 2, "¿Alcanza el aspecto endoscópico para descartar que una úlcera gástrica sea maligna?", "No: hace falta biopsia, porque algunas úlceras malignas parecen benignas.",
        "+No, hace falta biopsia|Algunas malignas parecen benignas.",
        "-Sí, siempre|El aspecto puede engañar.",
        "-Solo en jóvenes|La regla vale para todos.",
        "-No importa si es maligna|Cambia todo el manejo."),
    ]),

    manifestaciones: s("argente-ulc harrison-ulc", [
      t("A", "Dolor o ardor epigástrico, que en la úlcera duodenal suele mejorar con la comida y aparecer de noche, y en la gástrica puede empeorar con la comida. Puede haber náuseas, plenitud, pérdida de peso. Muchas úlceras por antiinflamatorios no dan síntomas hasta la complicación. Hemorragia: hematemesis o melena. Perforación: dolor brusco. Obstrucción: vómitos de alimentos."),
      perla("B", "La melena es materia fecal negra, pegajosa y maloliente: indica sangrado digestivo alto hasta que se demuestre lo contrario."),
      q("A", "rulc-man-1", "clinica", 1, "¿Qué es la melena y qué indica?", "Materia fecal negra, pegajosa y maloliente, que indica en general un sangrado digestivo alto.",
        "+Materia fecal negra que indica sangrado alto|Es pegajosa y maloliente.",
        "-Sangre roja con la materia fecal siempre|Suele ser sangrado bajo.",
        "-Diarrea líquida clara|No es melena.",
        "-Materia fecal blanca|Sugiere colestasis."),
    ]),

    semiologia: s("argente-ulc", [
      t("A", "Anamnesis del dolor y su relación con la comida, consumo de antiinflamatorios, aspirina, anticoagulantes, alcohol y tabaco, signos de alarma. Examen: dolor epigástrico, signos de anemia, tacto rectal en busca de melena en la sospecha de sangrado, signos vitales y perfusión. En la perforación, abdomen en tabla."),
      q("B", "rulc-sem-1", "clinica", 2, "¿Para qué sirve el tacto rectal en un paciente con sospecha de hemorragia digestiva?", "Para ver si hay melena o sangre, que confirma el sangrado y orienta su origen.",
        "+Para ver si hay melena o sangre|Confirma y orienta el origen.",
        "-Para medir la temperatura|No es el objetivo.",
        "-Para buscar una hernia|No es el objetivo.",
        "-No sirve|Aporta información útil."),
    ]),

    diagnostico: s("maastricht-ulc acg-ulc", [
      cad("A", "Diagnóstico", "Sospecha|Dispepsia o complicación|Signos de alarma.", "Endoscopía|Ve la úlcera, toma biopsias|Indicada con alarma o complicación.", "Helicobacter invasivo|Test de ureasa rápido, histología, cultivo|Durante la endoscopía.", "Helicobacter no invasivo|Aire espirado o antígeno en materia fecal|Sin endoscopía.", "Causa|Antiinflamatorios y otras|Revisar fármacos."),
      q("B", "rulc-dx-1", "diagnostico", 2, "¿Qué hay que suspender antes de un test del aire espirado para Helicobacter?", "Los inhibidores de la bomba y los antibióticos durante las semanas previas, porque dan falsos negativos.",
        "+Inhibidores de la bomba y antibióticos|Dan falsos negativos.",
        "-El agua|No hace falta suspenderla.",
        "-Los anteojos|No tiene relación.",
        "-Nada|Hay fármacos que interfieren."),
    ], ["Plazos de suspensión según la guía vigente."]),

    criterios: s("acg-ulc", [
      t("A", "En la hemorragia, la clasificación endoscópica de Forrest describe el riesgo de resangrado: sangrado activo en chorro o en napa y vaso visible tienen riesgo alto y requieren terapia endoscópica; coágulo adherido, riesgo intermedio; mancha plana o fondo limpio, bajo. Los puntajes de Glasgow-Blatchford y Rockall estiman la gravedad y el riesgo."),
      q("C", "rulc-cri-1", "terapeutica", 3, "En la endoscopía de una úlcera sangrante se ve un vaso visible no sangrante. ¿Qué hacés?", "Terapia endoscópica, porque tiene alto riesgo de resangrado, seguida de inhibidor de la bomba endovenoso.",
        "+Terapia endoscópica y luego inhibidor de la bomba|Tiene alto riesgo de resangrado.",
        "-Nada, ya no sangra|Tiene alto riesgo.",
        "-Alta inmediata|Tiene alto riesgo.",
        "-Solo antiácidos|No alcanza."),
    ], ["Clasificación y conducta según la guía vigente."]),

    laboratorio: s("acg-ulc", [
      t("A", "Hemograma (anemia aguda o ferropénica), urea elevada en el sangrado alto por absorción de sangre, coagulograma, grupo y factor, función renal y hepática. Test de Helicobacter. Gastrinemia si se sospecha Zollinger-Ellison, sin inhibidores de la bomba. Ferritina en la anemia crónica."),
      q("B", "rulc-lab-1", "diagnostico", 2, "¿Por qué sube la urea en una hemorragia digestiva alta?", "Porque las proteínas de la sangre se digieren y absorben en el intestino, y además puede haber hipovolemia.",
        "+Por la digestión de la sangre y la hipovolemia|Sube la urea con creatinina normal.",
        "-Porque el riñón falla siempre|No es la causa habitual.",
        "-Porque el paciente comió carne|No es la explicación.",
        "-No sube|Suele subir."),
    ]),

    imagenes: s("schwartz-ulc", [
      t("A", "La endoscopía es el estudio principal. La radiografía de tórax de pie y la tomografía muestran neumoperitoneo en la perforación. La tomografía con contraste ayuda en las complicaciones. La angiografía localiza el sangrado y permite embolizar cuando falla la endoscopía."),
      q("B", "rulc-img-1", "terapeutica", 2, "¿Qué opción hay si la endoscopía no logra detener el sangrado de una úlcera?", "La embolización por angiografía o la cirugía.",
        "+La embolización por angiografía o la cirugía|Cuando falla la endoscopía.",
        "-Esperar a que pare sola|Puede ser mortal.",
        "-Dar antiácidos|No alcanza.",
        "-Una ecografía|No detiene el sangrado."),
    ]),

    diferenciales: s("harrison-ulc", [
      t("A", "Dispepsia funcional, enfermedad por reflujo, cáncer gástrico, cólico biliar, pancreatitis, cardiopatía isquémica de cara inferior, gastritis. En la hemorragia digestiva alta: várices esofágicas, síndrome de Mallory-Weiss, esofagitis, tumores, lesiones vasculares."),
      q("B", "rulc-dif-1", "diferencial", 2, "Un hombre con varios vómitos después de beber alcohol tiene luego hematemesis. ¿Qué pensás además de la úlcera?", "Un síndrome de Mallory-Weiss, un desgarro de la unión esofagogástrica por los vómitos.",
        "+Un síndrome de Mallory-Weiss|Desgarro por los vómitos.",
        "-Una apendicitis|No explica el cuadro.",
        "-Una neumonía|No explica la hematemesis.",
        "-Una otitis|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("acg-ulc", [
      t("A", "Suspender o reducir los antiinflamatorios, dejar de fumar, moderar el alcohol, comidas sin restricciones especiales salvo lo que el paciente no tolere. En las complicaciones: reanimación, terapia endoscópica (inyección, clips, térmica), embolización, cirugía de la perforación o la obstrucción."),
      q("A", "rulc-tnf-1", "terapeutica", 1, "¿Qué medida no farmacológica ayuda a cicatrizar la úlcera?", "Suspender los antiinflamatorios y dejar de fumar.",
        "+Suspender los antiinflamatorios y dejar de fumar|Favorece la cicatrización.",
        "-Tomar leche todo el día|No ayuda y puede aumentar el ácido.",
        "-Una dieta blanda estricta para siempre|No es necesaria.",
        "-Aumentar el alcohol|Empeora la mucosa."),
    ]),

    "tto-farmacologico": s("maastricht-ulc acg-ulc", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Úlcera sin Helicobacter|Inhibidor de la bomba por semanas|Suspender antiinflamatorios",
        "Helicobacter positivo|Inhibidor de la bomba con antibióticos por 14 días|Según resistencia local",
        "Hemorragia|Inhibidor de la bomba endovenoso y endoscopía|Después erradicar",
        "Prevención con antiinflamatorios|Inhibidor de la bomba|En pacientes de riesgo",
        "Fracaso de la erradicación|Esquema de rescate con bismuto o levofloxacina|Según tratamientos previos",
      ]),
      far("A", "ibp"),
      far("A", "amoxicilina"),
      far("B", "macrolidos"),
      far("B", "metronidazol"),
      q("A", "rulc-tf-1", "terapeutica", 1, "¿Cuánto dura en general el tratamiento de erradicación de Helicobacter?", "Catorce días, que mejora la tasa de erradicación frente a los esquemas más cortos.",
        "+Catorce días|Mejora la tasa de erradicación.",
        "-Un solo día|Es insuficiente.",
        "-Un año|No es necesario.",
        "-Hasta que pase el dolor|El dolor no define la duración."),
      q("B", "rulc-tf-2", "terapeutica", 2, "¿Por qué hay que confirmar la erradicación después del tratamiento?", "Porque los esquemas pueden fallar por resistencia o mala adherencia, y la infección persistente sigue causando úlceras y riesgo de cáncer.",
        "+Porque los esquemas pueden fallar|Por resistencia o mala adherencia.",
        "-Porque siempre funcionan|Pueden fallar.",
        "-Para cobrar otra consulta|No es el objetivo.",
        "-No hace falta|Se recomienda confirmar."),
      q("C", "rulc-tf-3", "terapeutica", 3, "Un paciente con stent coronario y aspirina más clopidogrel tuvo una hemorragia por úlcera. ¿Suspendés los antiagregantes para siempre?", "No: se reanudan lo antes posible tras controlar el sangrado, con inhibidor de la bomba, coordinando con cardiología, por el riesgo de trombosis del stent.",
        "+No, se reanudan pronto con inhibidor de la bomba|Por el riesgo de trombosis del stent.",
        "-Sí, nunca más|Riesgo alto de trombosis.",
        "-Se agrega un antiinflamatorio|Aumenta el riesgo.",
        "-Se duplican sin protección|Aumenta el sangrado."),
    ], ["Esquemas de erradicación y de rescate según la resistencia local y la guía vigente."]),

    mecanismos: s("goodman-ulc", [
      t("A", "Inhibidores de la bomba: bloqueo irreversible de la bomba de protones. Antihistamínicos H2: bloquean la histamina en la célula parietal. Antiácidos: neutralizan el ácido formado. Sucralfato: forma una barrera sobre la úlcera. Misoprostol: análogo de prostaglandina protector. Bismuto: antibacteriano y protector. Antibióticos: amoxicilina, claritromicina, metronidazol, tetraciclina, levofloxacina."),
      q("B", "rulc-mec-1", "terapeutica", 2, "¿Cuándo conviene tomar el inhibidor de la bomba?", "Antes del desayuno, porque se activa en el medio ácido cuando las bombas se ponen en marcha con la comida.",
        "+Antes del desayuno|Se activa cuando las bombas se ponen en marcha.",
        "-A la medianoche sin comer después|No es lo óptimo.",
        "-Con un antiácido al mismo tiempo|Reduce su activación.",
        "-En cualquier momento da igual|El horario importa."),
    ]),

    indicaciones: s("maastricht-ulc", [
      t("A", "Erradicación de Helicobacter: toda úlcera péptica con infección, linfoma MALT, dispepsia con test positivo, antecedentes familiares de cáncer gástrico, antes de antiinflamatorios crónicos en pacientes con úlcera previa, anemia ferropénica inexplicada y otras indicaciones de la guía. Inhibidores de la bomba: tratamiento y prevención según el riesgo."),
      q("B", "rulc-ind-1", "terapeutica", 2, "¿Por qué se erradica Helicobacter en el linfoma gástrico MALT de bajo grado?", "Porque la erradicación puede hacer remitir el linfoma, que depende del estímulo inflamatorio de la bacteria.",
        "+Porque la erradicación puede hacer remitir el linfoma|Depende del estímulo de la bacteria.",
        "-Porque el linfoma es una bacteria|Es un tumor.",
        "-No se erradica|Es una indicación clásica.",
        "-Porque reemplaza siempre a la quimioterapia en todos|No en todos los casos."),
    ]),

    adversos: s("goodman-ulc", [
      t("A", "Inhibidores de la bomba: cefalea, diarrea, Clostridioides difficile, déficit de B12 y magnesio con uso prolongado. Claritromicina: sabor metálico, interacciones por el citocromo. Metronidazol: efecto disulfiram. Amoxicilina: diarrea, alergia. Bismuto: heces negras sin sangrado, que conviene advertir para no confundir con melena."),
      q("A", "rulc-adv-1", "terapeutica", 1, "¿Qué le advertís a un paciente que toma bismuto?", "Que puede tener heces negras sin sangrado, para que no lo confunda con melena.",
        "+Que puede tener heces negras sin sangrado|No es melena.",
        "-Que se le va a caer el pelo|No es un efecto típico.",
        "-Que no puede tomar agua|No tiene relación.",
        "-Nada|Conviene advertir las heces negras."),
    ]),

    "comp-agudas": s("acg-ulc schwartz-ulc", [
      t("A", "Hemorragia digestiva alta con shock, perforación con peritonitis, penetración al páncreas con dolor y pancreatitis, obstrucción pilórica con vómitos y alcalosis metabólica hipoclorémica, resangrado después de la terapia endoscópica."),
      q("B", "rulc-ca-1", "clinica", 2, "Un paciente con úlcera antigua tiene vómitos de alimentos ingeridos el día anterior y alcalosis metabólica. ¿Qué pensás?", "Una obstrucción pilórica por cicatriz de la úlcera.",
        "+Una obstrucción pilórica|Por cicatriz de la úlcera.",
        "-Una gastroenteritis viral|No explica los vómitos de comida vieja.",
        "-Una migraña|No explica el cuadro.",
        "-Una apendicitis|No explica el cuadro."),
    ]),

    "comp-cronicas": s("robbins-ulc", [
      t("A", "Úlceras recurrentes si persisten Helicobacter o los antiinflamatorios, anemia ferropénica por sangrado crónico, estenosis pilórica, gastritis atrófica y metaplasia intestinal con riesgo de cáncer gástrico, linfoma MALT."),
      q("B", "rulc-cc-1", "clinica", 2, "¿Por qué recurre la úlcera si no se erradica Helicobacter?", "Porque la bacteria mantiene la inflamación y la alteración de la secreción que producen la úlcera.",
        "+Porque la bacteria mantiene la inflamación|Y la alteración de la secreción.",
        "-Porque el estómago es frágil siempre|No explica la recurrencia.",
        "-No recurre|Recurre con frecuencia.",
        "-Porque los inhibidores de la bomba la causan|No la causan."),
    ]),

    pronostico: s("harrison-ulc", [
      t("A", "La úlcera tratada y con Helicobacter erradicado tiene muy buen pronóstico y baja recurrencia. La hemorragia tiene mayor mortalidad en adultos mayores, con comorbilidades, resangrado o sangrado durante la internación. La perforación tiene peor pronóstico con la demora quirúrgica y la edad avanzada."),
      q("A", "rulc-pro-1", "clinica", 1, "¿Qué medida reduce más la recurrencia de la úlcera por Helicobacter?", "La erradicación confirmada de la bacteria.",
        "+La erradicación confirmada de la bacteria|Reduce mucho la recurrencia.",
        "-Tomar antiácidos de por vida|No trata la causa.",
        "-Evitar el picante para siempre|No trata la causa.",
        "-Dormir más|No trata la causa."),
    ]),

    prevencion: s("acg-ulc maastricht-ulc", [
      t("A", "Uso racional de antiinflamatorios y aspirina, protección con inhibidores de la bomba en pacientes de riesgo, erradicación de Helicobacter en las indicaciones de la guía, cesación tabáquica, profilaxis de úlceras por estrés en pacientes críticos seleccionados."),
      q("B", "rulc-pre-1", "terapeutica", 2, "¿Qué paciente internado necesita profilaxis de úlcera por estrés?", "El crítico con factores de riesgo como ventilación mecánica prolongada o coagulopatía.",
        "+El crítico con ventilación prolongada o coagulopatía|Tiene riesgo de sangrado.",
        "-Todos los internados sin excepción|Se usa en exceso.",
        "-Ninguno|Algunos la necesitan.",
        "-Solo los que tienen hambre|No es un criterio."),
    ]),

    seguimiento: s("maastricht-ulc", [
      t("A", "Confirmar la erradicación de Helicobacter. Las úlceras gástricas se controlan con endoscopía para documentar la cicatrización y descartar cáncer. Revisar periódicamente la necesidad de inhibidores de la bomba y de antiinflamatorios. Tratar la anemia ferropénica."),
      q("B", "rulc-seg-1", "diagnostico", 2, "¿Por qué se repite la endoscopía en una úlcera gástrica?", "Para documentar la cicatrización y descartar un cáncer que pudo pasar inadvertido.",
        "+Para documentar la cicatrización y descartar cáncer|Es parte del seguimiento.",
        "-Por rutina sin motivo|Tiene un motivo concreto.",
        "-Para ver Helicobacter solamente|No es el único objetivo.",
        "-No se repite nunca|En la gástrica se recomienda."),
    ]),

    comunitaria: s("maastricht-ulc", [
      t("A", "El acceso al agua segura y a mejores condiciones de higiene reduce la transmisión de Helicobacter. La venta libre de antiinflamatorios y la automedicación son un problema de salud pública. El uso excesivo de inhibidores de la bomba sin indicación también genera costos y efectos adversos."),
      q("A", "rulc-com-1", "integracion", 1, "¿Por qué la automedicación con antiinflamatorios es un problema de salud pública?", "Porque aumenta las úlceras y las hemorragias digestivas, sobre todo en adultos mayores.",
        "+Porque aumenta úlceras y hemorragias|Sobre todo en adultos mayores.",
        "-Porque cura las úlceras|No las cura.",
        "-No es un problema|Es un problema frecuente.",
        "-Porque produce Helicobacter|No lo produce."),
    ]),

    integracion: s("harrison-ulc acg-ulc", [
      tab("A", "Úlcera en otras áreas", "Área|Qué hay que saber", [
        "Cardiología|Antiagregantes y anticoagulantes; protección gástrica",
        "Reumatología|Antiinflamatorios crónicos y protección",
        "Hematología|Anemia ferropénica por sangrado oculto",
        "Oncología|Cáncer gástrico y linfoma MALT",
        "Cuidados críticos|Úlcera por estrés",
      ]),
      q("B", "rulc-int-1", "integracion", 2, "Un adulto con anemia ferropénica sin causa clara. ¿Qué estudios digestivos considerás?", "Endoscopía alta y colonoscopía para buscar sangrado oculto, incluida una úlcera o un cáncer.",
        "+Endoscopía alta y colonoscopía|Para buscar sangrado oculto.",
        "-Ninguno|La ferropenia en el adulto obliga a buscar la causa.",
        "-Solo una radiografía de tórax|No responde la pregunta.",
        "-Solo darle hierro sin estudiar|Hay que buscar la causa."),
    ]),

    casos: s("maastricht-ulc acg-ulc", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Pablo, 35 años, ardor epigástrico que mejora con la comida, sin signos de alarma. ¿Qué hacés?", "Busco Helicobacter con test del aire espirado o antígeno fecal; si es positivo, erradico con un esquema de 14 días y confirmo la erradicación; reviso antiinflamatorios y tabaco."),
      trib("B", "Caso 2 (ficticio). Norma, 74 años, toma ibuprofeno por artrosis, tiene melena y taquicardia. ¿Qué hacés?", "Reanimo, puntaje de riesgo, inhibidor de la bomba endovenoso, endoscopía en las primeras 24 horas con terapia si hay estigmas de alto riesgo, suspendo el ibuprofeno, busco Helicobacter y planifico analgesia alternativa."),
      trib("C", "Caso 3 (ficticio). Ernesto, 50 años, dolor epigástrico brusco e intenso con abdomen en tabla. ¿Qué hacés?", "Sospecho úlcera perforada: ayuno, reanimación, analgesia, radiografía o tomografía buscando neumoperitoneo, inhibidor de la bomba, antibióticos y cirugía urgente."),
    ]),

    preguntas: s("guyton-ulc robbins-ulc", [
      trib("B", "¿Por qué la úlcera duodenal mejora con la comida?", "Porque el alimento amortigua el ácido; el dolor reaparece horas después cuando el estómago se vacía."),
      trib("B", "¿Por qué los antiinflamatorios causan úlceras aunque se den por vía endovenosa?", "Porque el daño principal es sistémico, por la inhibición de las prostaglandinas protectoras, no solo local."),
      trib("C", "¿Por qué el inhibidor de la bomba ayuda en la hemorragia por úlcera?", "Porque el pH alto estabiliza el coágulo y reduce la disolución por la pepsina."),
      trib("C", "¿Por qué se mide la gastrina sin inhibidores de la bomba?", "Porque estos fármacos aumentan la gastrina y dan falsos positivos para el síndrome de Zollinger-Ellison."),
    ]),

    bibliografia: s("maastricht-ulc acg-ulc harrison-ulc robbins-ulc goodman-ulc guyton-ulc ross-ulc schwartz-ulc latarjet-ulc argente-ulc", [
      t("A", "El manejo sigue el consenso de Maastricht sobre Helicobacter pylori, las guías del Colegio Americano de Gastroenterología y los tratados de medicina interna, patología, farmacología, fisiología, histología, cirugía, anatomía y semiología. Los esquemas se cotejan con la edición vigente y la resistencia local."),
    ]),
  },
};
