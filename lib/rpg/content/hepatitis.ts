import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de hepatitis virales y tóxicas. Esquemas antivirales, dosis y umbrales de tratamiento en "verificar".
 */

export const FARMACOS_HEPATITIS: Record<string, Farmaco> = {
  "n-acetilcisteina": {
    id: "n-acetilcisteina",
    nombre: "N-acetilcisteína",
    grupo: "Antídotos; precursores del glutatión",
    diana: "Reservas hepáticas de glutatión y metabolito tóxico del paracetamol.",
    mecanismo: "Aporta cisteína para regenerar el glutatión del hígado. El glutatión se une al metabolito tóxico del paracetamol, la N-acetil-p-benzoquinona imina, y lo neutraliza antes de que dañe a los hepatocitos. También mejora la perfusión y la oxigenación de los tejidos.",
    efectos: "Previene la necrosis hepática por intoxicación con paracetamol si se da temprano, y reduce el daño aun cuando se da tarde.",
    indicaciones: "Intoxicación por paracetamol según el nomograma o la dosis ingerida, insuficiencia hepática aguda por paracetamol, y en algunas insuficiencias hepáticas agudas de otra causa según la guía.",
    contraindicaciones: "No tiene contraindicaciones absolutas en la intoxicación grave; precaución en el asma.",
    adversos: "Náuseas y vómitos por vía oral; por vía endovenosa, reacciones anafilactoides con rash, broncoespasmo o hipotensión, sobre todo durante la carga.",
    interacciones: "El carbón activado puede reducir la absorción de la forma oral si se dan juntos.",
    eleccion: "Se elige porque es el antídoto eficaz del paracetamol: dada en las primeras horas casi evita por completo el daño hepático.",
    fuentes: ["goodman-hep", "aasld-hep"],
    verificar: ["Dosis, vía y uso del nomograma según la guía vigente."],
  },
  "antivirales-hepatitis": {
    id: "antivirales-hepatitis",
    nombre: "Antivirales para hepatitis B y C (tenofovir, entecavir; antivirales de acción directa)",
    grupo: "Antivirales: análogos de nucleósidos y nucleótidos; inhibidores de proteínas del virus C",
    diana: "Polimerasa del virus B; proteasa NS3/4A, proteína NS5A y polimerasa NS5B del virus C.",
    mecanismo: "Para la hepatitis B, el tenofovir y el entecavir son análogos que inhiben la polimerasa y la transcripción inversa del virus y suprimen su replicación, aunque no eliminan el ADN viral que persiste en el núcleo. Para la hepatitis C, los antivirales de acción directa bloquean proteínas esenciales para la replicación del virus, que no tiene una forma latente, por eso la infección se cura.",
    efectos: "En la hepatitis B suprimen la carga viral, frenan la fibrosis y reducen la cirrosis y el cáncer, con tratamiento prolongado. En la hepatitis C curan la infección en la gran mayoría de los casos en pocas semanas.",
    indicaciones: "Hepatitis C crónica: todas las personas infectadas. Hepatitis B: según la carga viral, las transaminasas, la fibrosis y situaciones especiales como el embarazo con carga alta, la inmunosupresión o la cirrosis.",
    contraindicaciones: "Interacciones relevantes con otros fármacos; algunos inhibidores de proteasa del virus C no se usan en la cirrosis descompensada.",
    adversos: "En general bien tolerados: cefalea, cansancio. El tenofovir disoproxil puede dañar el riñón y el hueso. En la coinfección B y C, al tratar la C puede reactivarse la B.",
    interacciones: "Los antivirales de acción directa interactúan con la amiodarona (bradicardia grave), los inductores enzimáticos, algunos antirretrovirales y los inhibidores de la bomba de protones.",
    eleccion: "Se eligen porque transforman el pronóstico: curan la hepatitis C y controlan la B a largo plazo con buena tolerancia.",
    fuentes: ["goodman-hep", "msal-hep"],
    verificar: ["Esquemas, duración, criterios de tratamiento de la hepatitis B e interacciones según la guía vigente."],
  },
};

export const HEPATITIS_ORAL: PreguntaOral[] = [
  oral("rhep-or-virus", 1, "clasificacion", "¿Cómo diferencia las hepatitis virales por su transmisión y su evolución?",
    "Las hepatitis A y E se transmiten por vía fecal-oral, dan cuadros agudos y no se cronifican, salvo la E en inmunosuprimidos. La B se transmite por sangre, sexual y de madre a hijo; se cronifica poco en el adulto pero mucho en el recién nacido. La C se transmite sobre todo por sangre y se cronifica con frecuencia. La D solo infecta a quienes tienen la B. Las crónicas B y C llevan a cirrosis y carcinoma.",
    "rhep-or-serologia",
    "A y E fecal-oral sin cronicidad|fecal-oral;no se cronifican|¿Cómo se transmiten la A y la E?|Por vía fecal-oral, y no se cronifican.",
    "B por sangre, sexual y vertical|sexual;madre a hijo|¿Cómo se transmite la B?|Por sangre, sexual y de madre a hijo.",
    "C por sangre y cronicidad frecuente|se cronifica con frecuencia|¿Qué tiene la C?|Se transmite por sangre y se cronifica con frecuencia.",
    "D solo con la B|solo infecta|¿Qué tiene de particular la D?|Solo infecta a quienes tienen la B."),
  oral("rhep-or-serologia", 2, "laboratorio", "¿Cómo interpreta la serología de la hepatitis B?",
    "El antígeno de superficie indica infección actual. El anticuerpo anticore IgM indica infección aguda; el anticore total indica contacto con el virus, actual o pasado. El anticuerpo contra el antígeno de superficie indica inmunidad: si está solo, es por vacuna; si está con el anticore, es por infección resuelta. Si el antígeno de superficie persiste más de seis meses, la infección es crónica, y la carga viral orienta el tratamiento.",
    null,
    "Antígeno de superficie: infección actual|antigeno de superficie;infeccion actual|¿Qué indica el antígeno de superficie?|Indica que hay infección actual por el virus B.",
    "Anticore IgM: infección aguda|anticore igm|¿Qué indica el anticore IgM?|Indica una infección aguda por el virus B.",
    "Anti superficie solo: vacuna|vacuna|¿Qué indica el anticuerpo de superficie solo?|Indica inmunidad adquirida por la vacuna.",
    "Más de seis meses: crónica|seis meses;cronica|¿Cuándo es crónica?|Cuando el antígeno de superficie persiste más de seis meses."),
  oral("rhep-or-c", 1, "tto-farmacologico", "¿Cómo se diagnostica y trata la hepatitis C?",
    "Se tamiza con anticuerpos y, si son positivos, se confirma la infección activa con la carga viral, porque una parte elimina el virus sola. Evalúo la fibrosis con elastografía o puntajes. La trato con antivirales de acción directa durante pocas semanas, con curación en la gran mayoría. La curación se confirma con carga viral indetectable semanas después de terminar. Si había cirrosis, sigo rastreando el carcinoma.",
    null,
    "Anticuerpos y luego carga viral|carga viral|¿Cómo confirmás la infección activa?|Con la carga viral, porque los anticuerpos solos no la confirman.",
    "Evaluar la fibrosis|fibrosis;elastografia|¿Qué evaluás antes de tratar?|La fibrosis con elastografía o puntajes.",
    "Antivirales de acción directa|antivirales de accion directa|¿Con qué la tratás?|Con antivirales de acción directa durante pocas semanas.",
    "Rastrear el carcinoma si había cirrosis|carcinoma|¿Qué hacés si había cirrosis?|Sigo rastreando el carcinoma aunque se cure."),
  oral("rhep-or-paracetamol", 2, "comp-agudas", "¿Cómo maneja una intoxicación por paracetamol?",
    "Pregunto la dosis y la hora exacta de la ingesta. Mido el paracetamol en sangre a partir de las cuatro horas y lo ubico en el nomograma para decidir el tratamiento. Si la dosis es tóxica o hay dudas sobre el horario, empiezo N-acetilcisteína sin esperar, porque es mucho más eficaz en las primeras horas. Controlo transaminasas, RIN, función renal, glucemia y ácido láctico, y consulto con un centro de trasplante si aparece insuficiencia hepática.",
    null,
    "Dosis y hora de la ingesta|dosis;hora|¿Qué preguntás primero?|La dosis y la hora exacta de la ingesta.",
    "Nomograma desde las cuatro horas|nomograma|¿Cómo decidís el tratamiento?|Con el paracetamol en sangre en el nomograma.",
    "N-acetilcisteína sin esperar|n-acetilcisteina|¿Qué das si hay dudas?|Doy N-acetilcisteína sin esperar el resultado.",
    "Centro de trasplante si hay insuficiencia|trasplante|¿Qué hacés si aparece insuficiencia hepática?|Consulto con un centro de trasplante."),
  oral("rhep-or-ifh", 3, "criterios", "¿Qué es la insuficiencia hepática aguda?",
    "Es la pérdida rápida de la función del hígado en una persona sin enfermedad hepática previa, con coagulopatía (RIN prolongado) y encefalopatía. Las causas principales son el paracetamol, otros fármacos, las hepatitis virales, la autoinmune y las causas vasculares. Es una emergencia: se interna en cuidados intensivos, se trata la causa, se vigila el edema cerebral, la hipoglucemia y las infecciones, y se contacta temprano un centro de trasplante.",
    null,
    "Pérdida rápida sin enfermedad previa|sin enfermedad hepatica previa|¿Cómo la definís?|Pérdida rápida de la función sin enfermedad hepática previa.",
    "Coagulopatía y encefalopatía|coagulopatia;encefalopatia|¿Qué dos elementos la definen?|Coagulopatía con RIN prolongado y encefalopatía.",
    "Paracetamol y virus|paracetamol;hepatitis virales|¿Cuáles son las causas principales?|El paracetamol, otros fármacos y las hepatitis virales.",
    "Contactar temprano un centro de trasplante|centro de trasplante|¿Qué hacés pronto?|Contacto temprano un centro de trasplante."),
  oral("rhep-or-vertical", 2, "prevencion", "¿Cómo previene la transmisión vertical de la hepatitis B?",
    "Pido el antígeno de superficie a toda embarazada. Si es positivo, mido la carga viral: si es alta, indico tenofovir en el tercer trimestre. Al recién nacido le doy la vacuna contra la hepatitis B en las primeras 12 horas y gammaglobulina específica. Después completo el esquema de vacunación y controlo la serología del bebé. La lactancia materna no está contraindicada.",
    null,
    "Antígeno de superficie a toda embarazada|toda embarazada|¿Qué pedís en el embarazo?|El antígeno de superficie a toda embarazada.",
    "Tenofovir si la carga es alta|tenofovir|¿Qué hacés si la carga viral es alta?|Indico tenofovir en el tercer trimestre.",
    "Vacuna y gammaglobulina en 12 horas|12 horas;gammaglobulina|¿Qué recibe el recién nacido?|Vacuna y gammaglobulina en las primeras 12 horas.",
    "La lactancia no está contraindicada|lactancia|¿Puede amamantar?|Sí, la lactancia no está contraindicada."),
];

export const HEPATITIS_EXPEDIENTE: ExpedienteManual = {
  id: "hepatitis",
  campaign: "hepatitis",
  resumen:
    "Inflamación del hígado por virus (A, B, C, D, E), fármacos y tóxicos (sobre todo el paracetamol), alcohol o autoinmunidad. Las agudas pueden curar o progresar a insuficiencia hepática aguda. Las crónicas B y C llevan a cirrosis y carcinoma. La B se previene con vacuna y se controla con antivirales; la C se cura con antivirales de acción directa. La intoxicación por paracetamol se trata con N-acetilcisteína temprana.",
  relacionados: ["cirrosis", "vih", "its", "embarazo", "consumo-alcohol"],
  oral: HEPATITIS_ORAL,
  secciones: {
    definicion: s("harrison-hep msal-hep", [
      t("A", "La hepatitis es la inflamación del hígado con daño de los hepatocitos. Se llama aguda si dura menos de seis meses y crónica si persiste más. Las causas más importantes son los virus hepatotropos, los fármacos y tóxicos, el alcohol, la autoinmunidad y las enfermedades metabólicas. Muchas cursan sin síntomas y se descubren por laboratorio."),
      q("A", "rhep-def-1", "conocimiento", 1, "¿Cuándo se considera crónica una hepatitis?", "Cuando la inflamación o la infección persiste más de seis meses.",
        "+Cuando persiste más de seis meses|Es el criterio habitual.",
        "-Cuando dura dos días|Eso es una hepatitis aguda.",
        "-Cuando da fiebre|La fiebre no define la cronicidad.",
        "-Cuando el paciente es mayor|La edad no la define."),
    ]),

    clasificacion: s("harrison-hep", [
      tab("A", "Virus de la hepatitis", "Virus|Transmisión|Cronicidad|Prevención", [
        "A|Fecal-oral|No|Vacuna, agua segura",
        "B|Sangre, sexual, vertical|Sí, más en recién nacidos|Vacuna",
        "C|Sangre|Frecuente|Sin vacuna; prevención parenteral",
        "D|Sangre, solo con B|Sí|Vacuna contra la B",
        "E|Fecal-oral|Rara, en inmunosuprimidos|Agua segura",
      ]),
      q("B", "rhep-cla-1", "integracion", 2, "¿Por qué la vacuna contra la hepatitis B también previene la D?", "Porque el virus D necesita al virus B para infectar.",
        "+Porque la D necesita a la B para infectar|Sin B no hay D.",
        "-Porque son el mismo virus|Son virus distintos.",
        "-No la previene|Sí la previene.",
        "-Porque la D se transmite por agua|Se transmite por sangre."),
    ]),

    epidemiologia: s("msal-hep", [
      t("A", "Las hepatitis B y C crónicas afectan a millones de personas en el mundo y muchas no lo saben. En la Argentina la vacunación universal contra la hepatitis A en niños redujo mucho la insuficiencia hepática aguda infantil. La vacuna contra la hepatitis B está en el calendario desde el nacimiento. La hepatitis C se diagnostica tarde, muchas veces ya con cirrosis."),
      q("A", "rhep-epi-1", "integracion", 1, "¿Qué logró la vacunación universal contra la hepatitis A en la Argentina?", "Reducir mucho los casos y la insuficiencia hepática aguda en los niños.",
        "+Reducir la insuficiencia hepática aguda en niños|Fue un gran logro sanitario.",
        "-Aumentar los casos|Los redujo de forma marcada.",
        "-Nada|Tuvo un impacto muy grande.",
        "-Eliminar la hepatitis C|Es otro virus."),
    ]),

    etiologia: s("harrison-hep robbins-hep", [
      t("A", "Virales: A, B, C, D y E; otros virus como citomegalovirus, Epstein-Barr y herpes. Fármacos y tóxicos: paracetamol, isoniazida, amoxicilina-clavulánico, antiinflamatorios, antiepilépticos, hierbas y suplementos, hongos (Amanita). Alcohol. Autoinmune. Metabólicas: Wilson, hemocromatosis, hígado graso. Vasculares: hepatitis isquémica en el shock."),
      q("B", "rhep-eti-1", "diferencial", 2, "Un paciente en shock tiene transaminasas muy altas que bajan rápido en pocos días. ¿Qué pensás?", "Una hepatitis isquémica por hipoperfusión, que mejora al corregir el shock.",
        "+Una hepatitis isquémica por hipoperfusión|Mejora al corregir el shock.",
        "-Una hepatitis C crónica|No sube y baja así.",
        "-Una enfermedad de Wilson|No es lo típico.",
        "-Una hepatitis A siempre|El contexto sugiere isquemia."),
    ]),

    factores: s("msal-hep", [
      t("A", "Hepatitis A y E: agua y alimentos contaminados, falta de saneamiento, viajes. Hepatitis B: relaciones sin preservativo, madre con hepatitis B, compartir material de inyección, exposición ocupacional. Hepatitis C: drogas inyectables, transfusiones anteriores a los controles, procedimientos sin bioseguridad, tatuajes sin material estéril, VIH. Tóxicas: dosis altas de paracetamol, alcohol, ayuno."),
      q("B", "rhep-fac-1", "terapeutica", 2, "¿Por qué el alcohol crónico y el ayuno aumentan la toxicidad del paracetamol?", "Porque inducen la enzima que forma el metabolito tóxico y agotan el glutatión que lo neutraliza.",
        "+Porque aumentan el metabolito tóxico y agotan el glutatión|El hígado queda sin defensa.",
        "-Porque el alcohol neutraliza el paracetamol|Al contrario, aumenta su toxicidad.",
        "-No la aumentan|Sí la aumentan.",
        "-Porque el ayuno sube el glutatión|El ayuno agota el glutatión."),
    ]),

    anatomia: s("guyton-hep", [
      t("A", "El lobulillo hepático tiene una zona periportal (zona 1), bien oxigenada, y una zona centrolobulillar (zona 3), alrededor de la vena central, con menos oxígeno y más enzimas del citocromo P450. Por eso la zona 3 se daña primero en la isquemia y en la intoxicación por paracetamol, cuyo metabolito tóxico se forma ahí."),
      corr("B", "Zona centrolobulillar", "Menos oxígeno y más citocromo P450", "Formación del metabolito tóxico del paracetamol", "Necrosis centrolobulillar con transaminasas muy altas"),
      q("C", "rhep-ana-1", "fisiopatologia", 3, "¿Por qué el paracetamol daña sobre todo la zona centrolobulillar?", "Porque ahí hay más citocromo P450, que forma el metabolito tóxico, y menos oxígeno.",
        "+Porque ahí hay más citocromo P450|Que forma el metabolito tóxico.",
        "-Porque ahí llega más bilis|No es el mecanismo.",
        "-Porque ahí no hay células|Hay hepatocitos.",
        "-Daña por igual todo el hígado|Predomina en la zona 3."),
    ]),

    histologia: s("robbins-hep", [
      t("A", "Hepatitis aguda viral: degeneración balonizante de hepatocitos, cuerpos apoptóticos, infiltrado linfocitario lobulillar. Crónica: infiltrado portal, hepatitis de interfase, fibrosis progresiva. Hepatitis B: hepatocitos en vidrio esmerilado por el antígeno de superficie. Hepatitis C: agregados linfoides y esteatosis. Alcohólica: cuerpos de Mallory, neutrófilos y esteatosis."),
      q("B", "rhep-his-1", "integracion", 2, "¿Qué hallazgo histológico es típico de la hepatitis alcohólica?", "Los cuerpos de Mallory con infiltrado de neutrófilos y esteatosis.",
        "+Cuerpos de Mallory con neutrófilos|Junto con esteatosis.",
        "-Hepatocitos en vidrio esmerilado|Es típico de la hepatitis B.",
        "-Granulomas caseosos|Sugieren tuberculosis.",
        "-Hígado sin cambios|Hay cambios típicos."),
    ]),

    fisiologia: s("guyton-hep", [
      t("A", "El hígado metaboliza fármacos en dos fases: la fase 1 (citocromo P450) transforma el fármaco, a veces en metabolitos reactivos; la fase 2 los conjuga con glucurónido, sulfato o glutatión para eliminarlos. Además sintetiza proteínas y factores de coagulación, regula la glucemia y excreta la bilirrubina. En la insuficiencia hepática aguda fallan la síntesis, la glucemia y la eliminación del amoníaco."),
      q("B", "rhep-fis-1", "clinica", 2, "¿Por qué hay que controlar la glucemia en la insuficiencia hepática aguda?", "Porque el hígado no puede mantener la glucemia y aparece hipoglucemia grave.",
        "+Porque aparece hipoglucemia grave|El hígado no mantiene la glucemia.",
        "-Porque sube siempre mucho|Tiende a bajar.",
        "-No hace falta|La hipoglucemia es frecuente.",
        "-Por rutina sin motivo|Tiene un motivo concreto."),
    ]),

    bioquimica: s("goodman-hep guyton-hep", [
      t("A", "El paracetamol se conjuga en su mayor parte con glucurónido y sulfato; una pequeña fracción se oxida por el citocromo P450 a la N-acetil-p-benzoquinona imina, que el glutatión neutraliza. En la sobredosis las vías de conjugación se saturan, se forma mucho metabolito tóxico, se agota el glutatión y el metabolito se une a proteínas de los hepatocitos y los necrosa."),
      q("B", "rhep-bio-1", "terapeutica", 2, "¿Cómo actúa la N-acetilcisteína en la intoxicación por paracetamol?", "Regenera el glutatión, que neutraliza el metabolito tóxico antes de que dañe a los hepatocitos.",
        "+Regenera el glutatión que neutraliza el metabolito|Protege a los hepatocitos.",
        "-Elimina el paracetamol por la orina de golpe|No es el mecanismo.",
        "-Es un antibiótico|Es un antídoto, no un antibiótico.",
        "-Bloquea los receptores opioides|Ese es la naloxona."),
    ]),

    "fp-molecular": s("robbins-hep mandell-hep", [
      cad("A", "Daño hepático viral", "Infección|El virus entra al hepatocito|La mayoría no lo destruye directamente.", "Respuesta inmune|Linfocitos T citotóxicos atacan los hepatocitos infectados|Hepatitis.", "Resolución|Respuesta fuerte elimina el virus|Hepatitis aguda que cura.", "Cronicidad|Respuesta débil o tolerancia|Inflamación persistente.", "Progresión|Fibrosis, cirrosis|Carcinoma hepatocelular."),
      q("C", "rhep-fpm-1", "fisiopatologia", 3, "¿Por qué la hepatitis B se cronifica mucho más en los recién nacidos que en los adultos?", "Porque el sistema inmune del recién nacido tolera el virus y no lo elimina, mientras que el adulto suele montar una respuesta eficaz.",
        "+Porque el sistema inmune del recién nacido tolera el virus|El adulto suele eliminarlo.",
        "-Porque el virus es distinto en los bebés|Es el mismo virus.",
        "-Porque los bebés no tienen hígado|El hígado existe desde la vida fetal.",
        "-No se cronifica más|Se cronifica mucho más."),
    ]),

    "fp-sistemica": s("harrison-hep", [
      cad("A", "Evolución de la hepatitis B crónica", "Inmunotolerancia|Carga viral alta, transaminasas normales|Poco daño.", "Inmunoactividad|Carga viral y transaminasas altas|Inflamación y fibrosis.", "Portador inactivo|Carga viral baja, transaminasas normales|Riesgo bajo.", "Reactivación|Sube la carga viral|Nueva inflamación.", "Complicaciones|Cirrosis y carcinoma|Aun sin cirrosis puede haber carcinoma."),
      q("B", "rhep-fps-1", "terapeutica", 2, "¿Por qué hay que dar profilaxis antiviral a un portador de hepatitis B que va a recibir quimioterapia o rituximab?", "Porque la inmunosupresión puede reactivar el virus y producir una hepatitis grave.",
        "+Porque la inmunosupresión puede reactivar el virus|Puede dar una hepatitis grave.",
        "-Porque la quimioterapia cura la hepatitis|No la cura.",
        "-No hace falta|La reactivación es un riesgo real.",
        "-Porque el rituximab es un antiviral|Es un anticuerpo inmunosupresor."),
    ]),

    "anatomia-patologica": s("robbins-hep", [
      t("A", "Aguda grave: necrosis masiva o submasiva con colapso del lobulillo. Crónica: fibrosis portal, puentes de fibrosis y cirrosis. Tóxica: necrosis centrolobulillar (paracetamol) o colestasis (algunos antibióticos). Autoinmune: hepatitis de interfase con células plasmáticas. Carcinoma hepatocelular sobre cirrosis o, en la hepatitis B, aun sin cirrosis."),
      q("B", "rhep-ap-1", "integracion", 2, "¿Qué virus de hepatitis puede causar carcinoma hepatocelular aun sin cirrosis?", "El virus de la hepatitis B, porque integra su ADN en el genoma del hepatocito.",
        "+El virus B, por integrar su ADN|Puede causar carcinoma sin cirrosis.",
        "-El virus A|No causa cáncer.",
        "-El virus E siempre|No es lo típico.",
        "-Ninguno|El B puede hacerlo."),
    ]),

    manifestaciones: s("argente-hep harrison-hep", [
      t("A", "Aguda: pródromo con cansancio, náuseas, anorexia, dolor en hipocondrio derecho, febrícula; luego ictericia, coluria y acolia. Muchas son asintomáticas, sobre todo la A en niños y la C. Crónica: pocos síntomas hasta la cirrosis. Alarmas de insuficiencia hepática aguda: confusión, somnolencia, sangrados, RIN prolongado, hipoglucemia."),
      perla("B", "En una hepatitis aguda, la confusión o un RIN prolongado indican insuficiencia hepática aguda: hay que internar y contactar a un centro de trasplante."),
      q("A", "rhep-man-1", "clinica", 1, "¿Qué es la coluria?", "La orina oscura por bilirrubina conjugada, típica de las hepatitis y la colestasis.",
        "+Orina oscura por bilirrubina conjugada|Típica de la hepatitis y la colestasis.",
        "-Orina con sangre siempre|No es la coluria.",
        "-Orina muy clara|No es la coluria.",
        "-Falta de orina|Es la anuria."),
    ]),

    semiologia: s("argente-hep", [
      t("A", "Ictericia de piel y escleras, hepatomegalia dolorosa, esplenomegalia, signos de hepatopatía crónica, asterixis y estado mental, signos de sangrado. Anamnesis: fármacos, hierbas y suplementos, alcohol, viajes, conducta sexual, inyecciones, transfusiones, tatuajes, contactos con hepatitis, ingesta de hongos."),
      q("A", "rhep-sem-1", "clinica", 1, "¿Qué tenés que preguntar siempre ante una hepatitis aguda?", "Por todos los fármacos, hierbas y suplementos, el paracetamol y el alcohol, además de los factores de riesgo de virus.",
        "+Fármacos, hierbas, paracetamol y alcohol|Además de los riesgos virales.",
        "-Solo el grupo sanguíneo|No orienta la causa.",
        "-Su comida favorita|No orienta.",
        "-Nada, alcanza con el laboratorio|La anamnesis es clave."),
    ]),

    diagnostico: s("msal-hep aasld-hep", [
      cad("A", "Ante una hepatitis aguda", "Gravedad|RIN, encefalopatía, glucemia|Insuficiencia hepática aguda.", "Virus|IgM anti-A, antígeno de superficie y anticore IgM, anticuerpos y carga del C, anti-E|Según el riesgo.", "Tóxicos|Paracetamol en sangre, anamnesis de fármacos|N-acetilcisteína si corresponde.", "Otras|Autoinmunidad, ceruloplasmina, Doppler|Según el contexto.", "Seguimiento|Transaminasas y RIN|Hasta la resolución."),
      q("B", "rhep-dx-1", "diagnostico", 2, "¿Qué estudios pedís para buscar una causa viral en una hepatitis aguda?", "IgM contra hepatitis A, antígeno de superficie y anticore IgM de la B, anticuerpos con carga viral de la C y, según el contexto, anti-E.",
        "+IgM anti-A, antígeno y anticore IgM de B, y C|Y anti-E según el contexto.",
        "-Solo un hemograma|No identifica el virus.",
        "-Solo una ecografía|No identifica el virus.",
        "-Ninguno|Hay que buscar la causa."),
    ]),

    criterios: s("aasld-hep", [
      t("A", "Insuficiencia hepática aguda: RIN prolongado y encefalopatía en una persona sin hepatopatía previa, dentro de cierto plazo desde el inicio. Se usan criterios pronósticos, como los del King's College, para decidir el trasplante. Hepatitis C crónica: carga viral detectable. Hepatitis B crónica: antígeno de superficie por más de seis meses, con fases definidas por carga viral y transaminasas."),
      q("C", "rhep-cri-1", "terapeutica", 3, "¿Para qué sirven los criterios del King's College?", "Para identificar a los pacientes con insuficiencia hepática aguda que probablemente necesitan un trasplante.",
        "+Para identificar quiénes necesitan trasplante|En la insuficiencia hepática aguda.",
        "-Para diagnosticar la hepatitis A|No es su función.",
        "-Para calcular la dosis de paracetamol|No es su función.",
        "-Para vacunar|No es su función."),
    ], ["Criterios y plazos según la guía vigente."]),

    laboratorio: s("aasld-hep", [
      t("A", "Transaminasas (muy altas en virus, tóxicos e isquemia; en el alcohol la AST suele duplicar a la ALT), bilirrubina, fosfatasa alcalina, albúmina, RIN (mejor marcador de función en lo agudo), glucemia, amoníaco, función renal, lactato. Serologías y cargas virales. Paracetamol en sangre. Autoanticuerpos e inmunoglobulinas en la sospecha autoinmune."),
      q("B", "rhep-lab-1", "diagnostico", 2, "¿Qué estudio refleja mejor la gravedad de una hepatitis aguda?", "El RIN, porque refleja la capacidad de síntesis del hígado; las transaminasas no predicen la gravedad.",
        "+El RIN|Refleja la función de síntesis.",
        "-El nivel de transaminasas|No predice la gravedad.",
        "-El colesterol|No refleja la gravedad aguda.",
        "-El hemograma|No es el mejor marcador."),
    ]),

    imagenes: s("aasld-hep", [
      t("A", "La ecografía con Doppler descarta obstrucción biliar, trombosis de las venas hepáticas (Budd-Chiari) o portal, y muestra signos de hepatopatía crónica. La elastografía mide la fibrosis en las hepatitis crónicas. La tomografía o resonancia caracterizan nódulos. La biopsia se reserva para dudas diagnósticas."),
      q("B", "rhep-img-1", "diagnostico", 2, "¿Qué estudio descarta una obstrucción biliar en un paciente con ictericia?", "La ecografía abdominal, que muestra si la vía biliar está dilatada.",
        "+La ecografía abdominal|Muestra si la vía biliar está dilatada.",
        "-La radiografía de tórax|No evalúa la vía biliar.",
        "-El electrocardiograma|No evalúa la vía biliar.",
        "-La espirometría|No evalúa la vía biliar."),
    ]),

    diferenciales: s("harrison-hep", [
      t("A", "Obstrucción biliar (coledocolitiasis, tumores), colangitis, hepatitis alcohólica, hepatitis autoinmune, enfermedad de Wilson en jóvenes, hemólisis (bilirrubina no conjugada), hepatitis isquémica, síndrome de Gilbert (bilirrubina no conjugada leve), hígado graso, preeclampsia y síndrome HELLP en el embarazo."),
      q("B", "rhep-dif-1", "diferencial", 2, "Un joven con hepatitis, anemia hemolítica y alteraciones neurológicas. ¿Qué tenés que descartar?", "Una enfermedad de Wilson, con ceruloplasmina, cobre en orina y examen de los ojos.",
        "+Una enfermedad de Wilson|Con ceruloplasmina y cobre en orina.",
        "-Una hepatitis A simple|No explica todo el cuadro.",
        "-Una gripe|No explica el cuadro.",
        "-Un asma|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("msal-hep", [
      t("A", "En la hepatitis aguda: reposo relativo, hidratación, alimentación según tolerancia, evitar el alcohol y los fármacos hepatotóxicos, suspender el fármaco sospechoso. Medidas para evitar la transmisión según el virus. En la crónica: abstinencia de alcohol, control del peso, vacunas contra A y B si no es inmune, estudio de los contactos."),
      q("A", "rhep-tnf-1", "integracion", 1, "¿Qué tenés que hacer con los convivientes de una persona con hepatitis B?", "Estudiarlos y vacunar a los que no sean inmunes.",
        "+Estudiarlos y vacunar a los no inmunes|Corta la transmisión.",
        "-Aislar a la persona para siempre|No es necesario.",
        "-Nada|Deben estudiarse.",
        "-Darles antibióticos|No previenen la hepatitis B."),
    ]),

    "tto-farmacologico": s("msal-hep aasld-hep", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Hepatitis A o E aguda|Sostén|Vigilar la insuficiencia hepática",
        "Hepatitis B aguda grave|Antiviral|En insuficiencia o curso prolongado",
        "Hepatitis B crónica|Tenofovir o entecavir|Según criterios de la guía",
        "Hepatitis C|Antivirales de acción directa|Curación en la mayoría",
        "Intoxicación por paracetamol|N-acetilcisteína|Cuanto antes",
        "Hepatitis autoinmune|Corticoides e inmunosupresores|Según la guía",
      ]),
      far("A", "antivirales-hepatitis"),
      far("A", "n-acetilcisteina"),
      far("C", "paracetamol"),
      q("A", "rhep-tf-1", "terapeutica", 1, "¿Se puede curar la hepatitis C?", "Sí: los antivirales de acción directa la curan en la gran mayoría de los casos en pocas semanas.",
        "+Sí, con antivirales de acción directa|En la gran mayoría de los casos.",
        "-No, nunca|Se cura con antivirales.",
        "-Solo con trasplante|No hace falta en la mayoría.",
        "-Con antibióticos|No es una bacteria."),
      q("B", "rhep-tf-2", "terapeutica", 2, "¿Por qué el tratamiento de la hepatitis B crónica suele ser prolongado?", "Porque el ADN del virus persiste en el núcleo del hepatocito y los antivirales suprimen la replicación sin eliminarlo.",
        "+Porque el ADN viral persiste en el núcleo|Los antivirales suprimen sin eliminar.",
        "-Porque los antivirales son débiles|Son muy potentes.",
        "-Porque la B es una bacteria|Es un virus.",
        "-No es prolongado|Suele serlo."),
      q("C", "rhep-tf-3", "terapeutica", 3, "Un paciente con hepatitis C toma amiodarona. ¿Qué precaución tenés con algunos antivirales de acción directa?", "Que la combinación con sofosbuvir puede producir bradicardia grave: hay que revisar las interacciones antes de tratar.",
        "+Riesgo de bradicardia grave|Hay que revisar las interacciones.",
        "-Ninguna|Hay una interacción conocida.",
        "-Que la amiodarona cura la hepatitis|No la cura.",
        "-Que se duplica la dosis de amiodarona|No es la conducta."),
    ], ["Esquemas, duración y criterios de tratamiento según la guía vigente."]),

    mecanismos: s("goodman-hep", [
      t("A", "Tenofovir y entecavir: inhiben la polimerasa del virus B. Antivirales de acción directa: inhibidores de la proteasa NS3/4A, de la proteína NS5A y de la polimerasa NS5B del virus C. N-acetilcisteína: regenera el glutatión. Corticoides y azatioprina: inmunosupresión en la hepatitis autoinmune. Interferón: inmunomodulador, hoy de uso limitado."),
      q("B", "rhep-mec-1", "terapeutica", 2, "¿Por qué los antivirales curan la C pero no eliminan la B?", "Porque el virus C no tiene una forma latente en el núcleo, mientras que el B deja ADN circular en el núcleo del hepatocito.",
        "+Porque la C no tiene forma latente y la B sí|El ADN de la B persiste en el núcleo.",
        "-Porque la C es una bacteria|Es un virus.",
        "-Porque los fármacos de la B son placebos|Son eficaces.",
        "-Porque la B no tiene tratamiento|Sí tiene tratamiento."),
    ]),

    indicaciones: s("msal-hep", [
      t("A", "Hepatitis C: tratar a todas las personas con infección activa. Hepatitis B: tratar según carga viral, transaminasas, fibrosis, cirrosis, embarazo con carga alta e inmunosupresión. N-acetilcisteína: intoxicación por paracetamol según la dosis o el nomograma. Trasplante: insuficiencia hepática aguda con criterios de mal pronóstico, cirrosis descompensada."),
      q("A", "rhep-ind-1", "terapeutica", 1, "¿A quién se trata con antivirales por hepatitis C?", "A todas las personas con infección activa confirmada por carga viral.",
        "+A todas con infección activa|Confirmada por carga viral.",
        "-Solo a los que tienen cirrosis|Se trata a todos.",
        "-Solo a los menores de 20 años|Se trata a todos.",
        "-A nadie|El tratamiento cura."),
    ]),

    adversos: s("goodman-hep", [
      t("A", "Antivirales de acción directa: cefalea, cansancio, interacciones, reactivación de la B en coinfectados. Tenofovir disoproxil: daño renal y óseo. Entecavir: bien tolerado, resistencia en quienes usaron lamivudina. N-acetilcisteína endovenosa: reacciones anafilactoides. Corticoides: hiperglucemia, infecciones, osteoporosis."),
      q("B", "rhep-adv-1", "terapeutica", 2, "¿Qué hay que buscar antes de tratar la hepatitis C?", "La coinfección con hepatitis B, porque puede reactivarse al eliminar el virus C.",
        "+La coinfección con hepatitis B|Puede reactivarse al tratar la C.",
        "-El grupo sanguíneo|No es lo relevante.",
        "-La agudeza visual|No es lo relevante.",
        "-Nada|Hay que buscar la B."),
    ]),

    "comp-agudas": s("aasld-hep harrison-hep", [
      t("A", "Insuficiencia hepática aguda con encefalopatía y edema cerebral, coagulopatía y sangrados, hipoglucemia, infecciones, insuficiencia renal, hepatitis colestásica prolongada, reactivación de la B con inmunosupresión, hepatitis fulminante por la D sobre la B."),
      q("C", "rhep-ca-1", "clinica", 3, "¿Qué complicación neurológica puede matar en la insuficiencia hepática aguda?", "El edema cerebral con hipertensión endocraneana.",
        "+El edema cerebral con hipertensión endocraneana|Puede producir herniación.",
        "-La migraña|No es la complicación grave.",
        "-El vértigo benigno|No es la complicación grave.",
        "-La neuralgia del trigémino|No tiene relación."),
    ]),

    "comp-cronicas": s("robbins-hep msal-hep", [
      t("A", "Cirrosis, carcinoma hepatocelular, manifestaciones extrahepáticas (glomerulonefritis y poliarteritis en la B; crioglobulinemia, linfoma y resistencia a la insulina en la C), transmisión a otros. El carcinoma puede aparecer aun después de curar la C si había cirrosis."),
      q("B", "rhep-cc-1", "integracion", 2, "¿Qué manifestación extrahepática se asocia a la hepatitis C?", "La crioglobulinemia mixta, con vasculitis, púrpura y daño renal.",
        "+La crioglobulinemia mixta|Con vasculitis y daño renal.",
        "-La varicela|No tiene relación.",
        "-La miopía|No tiene relación.",
        "-La gota|No tiene relación."),
    ]),

    pronostico: s("harrison-hep", [
      t("A", "La hepatitis A y la mayoría de las agudas curan sin secuelas. La insuficiencia hepática aguda tiene mortalidad alta sin trasplante. La hepatitis C curada tiene muy buen pronóstico si no había cirrosis. La B controlada con antivirales reduce mucho la cirrosis y el carcinoma."),
      q("A", "rhep-pro-1", "clinica", 1, "¿Cuál es el pronóstico de la hepatitis A en un niño?", "Muy bueno: suele curar sin secuelas, aunque raramente puede ser grave.",
        "+Muy bueno, suele curar sin secuelas|Raramente puede ser grave.",
        "-Siempre se cronifica|No se cronifica.",
        "-Siempre lleva a cirrosis|La hepatitis A no se cronifica.",
        "-Es mortal en todos los casos|Suele curar."),
    ]),

    prevencion: s("msal-hep", [
      t("A", "Vacunas contra A y B en el calendario y en grupos de riesgo, agua segura y saneamiento, preservativo, no compartir material de inyección, bioseguridad en procedimientos, tamizaje en bancos de sangre, tamizaje de la B en embarazadas y profilaxis del recién nacido, tamizaje de la C en grupos de riesgo, uso responsable del paracetamol."),
      q("A", "rhep-pre-1", "integracion", 1, "¿Cuándo se aplica la primera dosis de vacuna contra la hepatitis B?", "En las primeras 12 horas de vida, según el calendario nacional.",
        "+En las primeras 12 horas de vida|Según el calendario nacional.",
        "-A los 18 años|Es demasiado tarde.",
        "-Solo en adultos con riesgo|Se da al nacer.",
        "-Nunca|Está en el calendario."),
    ], ["Esquemas del calendario nacional vigente."]),

    seguimiento: s("aasld-hep", [
      t("A", "Hepatitis aguda: transaminasas y RIN hasta la normalización; serología para ver si se cronifica. Hepatitis B crónica: carga viral y transaminasas periódicas, elastografía, ecografía para carcinoma en grupos de riesgo, función renal con tenofovir. Hepatitis C curada: rastreo del carcinoma si había cirrosis avanzada."),
      q("B", "rhep-seg-1", "clinica", 2, "¿Qué seguimiento necesita un paciente curado de hepatitis C con cirrosis?", "Ecografía periódica para el carcinoma hepatocelular, porque el riesgo persiste aunque se haya curado.",
        "+Ecografía periódica para el carcinoma|El riesgo persiste.",
        "-Ninguno, ya está curado|El riesgo de carcinoma persiste.",
        "-Solo una radiografía de tórax|No alcanza.",
        "-Repetir el tratamiento cada año|No es necesario."),
    ]),

    comunitaria: s("msal-hep", [
      t("A", "La ley de respuesta integral al VIH, hepatitis virales, otras ITS y tuberculosis garantiza la prevención, el diagnóstico y el tratamiento gratuitos. El objetivo de eliminar las hepatitis virales como problema de salud pública depende del tamizaje, la vacunación y el acceso a los antivirales. La reducción de daños en personas que se inyectan drogas es clave."),
      q("A", "rhep-com-1", "integracion", 1, "¿Qué estrategia es clave para eliminar la hepatitis C como problema de salud pública?", "Tamizar a los grupos de riesgo y tratar a todas las personas infectadas.",
        "+Tamizar y tratar a todas las personas infectadas|La C se cura.",
        "-Vacunar contra la hepatitis C|No hay vacuna.",
        "-Esperar a que aparezca la cirrosis|Esperar llega tarde al daño.",
        "-Nada|Hay estrategias eficaces."),
    ]),

    integracion: s("harrison-hep mandell-hep", [
      tab("A", "Hepatitis en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Tamizaje de la B; profilaxis del recién nacido; HELLP",
        "Infectología|Coinfección con VIH",
        "Toxicología|Paracetamol y hongos",
        "Oncología|Reactivación de la B con quimioterapia",
        "Reumatología|Vasculitis y crioglobulinemia",
      ]),
      q("B", "rhep-int-1", "integracion", 2, "¿Por qué se busca la hepatitis B antes de una quimioterapia?", "Porque la inmunosupresión puede reactivar una infección oculta y producir una hepatitis grave; se da profilaxis si corresponde.",
        "+Por el riesgo de reactivación con la inmunosupresión|Se da profilaxis si corresponde.",
        "-Porque la quimioterapia contagia la B|No la contagia.",
        "-No hace falta|Es una recomendación clave.",
        "-Porque cura la B|No la cura."),
    ]),

    casos: s("msal-hep aasld-hep", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Martina, 19 años, tomó una cantidad grande de paracetamol hace cinco horas. ¿Qué hacés?", "Mido el paracetamol en sangre y lo ubico en el nomograma, inicio N-acetilcisteína si la dosis es tóxica o hay dudas, controlo transaminasas, RIN, glucemia y función renal, evalúo el riesgo suicida y consulto con salud mental."),
      trib("B", "Caso 2 (ficticio). Gustavo, 50 años, anticuerpos contra hepatitis C positivos en un control. ¿Qué hacés?", "Pido carga viral para confirmar infección activa, evalúo la fibrosis, busco hepatitis B y VIH, reviso interacciones, indico antivirales de acción directa y confirmo la curación; si había cirrosis, rastreo el carcinoma."),
      trib("C", "Caso 3 (ficticio). Jimena, 27 años, embarazada, con antígeno de superficie de hepatitis B positivo. ¿Qué hacés?", "Mido la carga viral y transaminasas, indico tenofovir en el tercer trimestre si la carga es alta, planifico vacuna y gammaglobulina para el bebé en las primeras 12 horas, estudio y vacuno a los convivientes y la sigo después del parto."),
    ]),

    preguntas: s("robbins-hep goodman-hep", [
      trib("B", "¿Por qué la vacuna contra la B previene el cáncer?", "Porque evita la infección crónica que lleva a cirrosis y carcinoma hepatocelular."),
      trib("B", "¿Por qué el RIN es mejor marcador de gravedad que las transaminasas?", "Porque refleja la función de síntesis; las transaminasas muestran daño pero no la función que queda."),
      trib("C", "¿Por qué se da N-acetilcisteína aunque la hora de la ingesta sea dudosa?", "Porque el nomograma no sirve sin hora exacta y el beneficio es mayor cuanto antes se da."),
      trib("C", "¿Por qué la hepatitis E es peligrosa en el embarazo?", "Porque en algunas regiones y genotipos se asocia a insuficiencia hepática grave en embarazadas."),
    ]),

    bibliografia: s("msal-hep aasld-hep mandell-hep harrison-hep robbins-hep goodman-hep guyton-hep argente-hep", [
      t("A", "El manejo sigue las guías del Ministerio de Salud sobre hepatitis virales, las recomendaciones de la Asociación Americana para el Estudio de las Enfermedades del Hígado y los tratados de infectología, medicina interna, patología, farmacología, fisiología y semiología. Los esquemas se cotejan con la edición vigente."),
    ]),
  },
};
