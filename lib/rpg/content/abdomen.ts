import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de abdomen agudo. Puntajes, esquemas antibióticos y tiempos quirúrgicos en "verificar".
 */

export const FARMACOS_ABDOMEN: Record<string, Farmaco> = {
  metronidazol: {
    id: "metronidazol",
    nombre: "Metronidazol",
    grupo: "Antimicrobianos: nitroimidazoles",
    diana: "ADN de bacterias anaerobias y de algunos protozoos, como Giardia, Entamoeba y Trichomonas.",
    mecanismo: "Entra a la célula y es reducido por proteínas de transporte de electrones propias de los anaerobios. Los metabolitos reducidos dañan el ADN y lo fragmentan, lo que mata al microorganismo. Por eso casi no actúa sobre bacterias aerobias.",
    efectos: "Bactericida sobre anaerobios como Bacteroides fragilis y Clostridioides difficile, y activo contra protozoos intestinales y genitales.",
    indicaciones: "Infecciones intraabdominales combinado con un antibiótico contra gramnegativos (por ejemplo ceftriaxona), absceso hepático amebiano, giardiasis, tricomoniasis, vaginosis bacteriana, colitis por Clostridioides difficile según la guía.",
    contraindicaciones: "Primer trimestre del embarazo según el balance, consumo de alcohol durante el tratamiento, alergia al fármaco; se ajusta en la insuficiencia hepática grave.",
    adversos: "Sabor metálico, náuseas, cefalea, orina oscura; neuropatía periférica y raramente encefalopatía en tratamientos prolongados.",
    interacciones: "Con alcohol produce una reacción parecida al disulfiram; potencia a la warfarina; aumenta los niveles de litio.",
    eleccion: "Se elige para cubrir anaerobios en la infección intraabdominal cuando el otro antibiótico no los cubre, por su eficacia y bajo costo.",
    fuentes: ["goodman", "sis-iai"],
    verificar: ["Esquemas combinados y duración según la guía vigente."],
  },
  morfina: {
    id: "morfina",
    nombre: "Morfina y otros opioides",
    grupo: "Analgésicos opioides agonistas",
    diana: "Receptores opioides mu del sistema nervioso central y periférico.",
    mecanismo: "Se une a los receptores mu, que están acoplados a proteínas G inhibitorias: cierra canales de calcio presinápticos, abre canales de potasio postsinápticos y reduce la liberación de neurotransmisores del dolor en la médula y el encéfalo.",
    efectos: "Analgesia potente, sedación, depresión respiratoria, miosis, constipación, náuseas y liberación de histamina.",
    indicaciones: "Dolor agudo intenso, como el del abdomen agudo, el trauma o el infarto; dolor oncológico; disnea en cuidados paliativos.",
    contraindicaciones: "Depresión respiratoria grave, íleo paralítico establecido, hipersensibilidad; precaución en insuficiencia renal, adultos mayores y asma grave.",
    adversos: "Depresión respiratoria, sedación, náuseas y vómitos, constipación, retención urinaria, prurito, hipotensión; tolerancia y dependencia en el uso prolongado.",
    interacciones: "Las benzodiacepinas, el alcohol y otros depresores aumentan el riesgo de depresión respiratoria; la naloxona revierte su efecto.",
    eleccion: "Se elige para el dolor intenso del abdomen agudo: la evidencia muestra que no enmascara el diagnóstico y no hay motivo para dejar al paciente con dolor.",
    fuentes: ["goodman", "sabiston"],
    verificar: ["Dosis y titulación según la edad y la función renal."],
  },
};

export const ABDOMEN_ORAL: PreguntaOral[] = [
  oral("rabd-or-def", 1, "definicion", "¿Qué es un abdomen agudo y cómo lo encara?",
    "Es un dolor abdominal de comienzo reciente, en general de menos de una semana, que puede requerir una conducta urgente, a menudo quirúrgica. Primero evalúo la estabilidad hemodinámica y si hay peritonitis o shock. Después hago una buena anamnesis del dolor, examino el abdomen y pido estudios según la sospecha. No retraso la analgesia ni la consulta con cirugía cuando hay signos de gravedad.",
    "rabd-or-dolor",
    "Dolor de comienzo reciente con conducta urgente|comienzo reciente;urgente|¿Cómo lo definís?|Un dolor abdominal reciente que puede requerir una conducta urgente.",
    "Primero la estabilidad hemodinámica|estabilidad hemodinamica|¿Qué evaluás primero?|La estabilidad hemodinámica y si hay peritonitis o shock.",
    "Anamnesis del dolor y examen|anamnesis;examino|¿Cómo seguís?|Con la anamnesis del dolor, el examen y estudios según la sospecha.",
    "No retrasar la analgesia ni la cirugía|analgesia;cirugia|¿Qué no tenés que retrasar?|La analgesia y la consulta con cirugía cuando hay gravedad."),
  oral("rabd-or-dolor", 2, "fp-sistemica", "¿Por qué el dolor de la apendicitis empieza en el epigastrio y migra a la fosa ilíaca derecha?",
    "Al principio la distensión del apéndice estimula fibras viscerales, que entran a la médula en los segmentos del intestino medio, alrededor de T10: el dolor es sordo, mal localizado, periumbilical o epigástrico. Cuando la inflamación llega al peritoneo parietal, que tiene inervación somática, el dolor se vuelve intenso y localizado en la fosa ilíaca derecha. Es el paso del dolor visceral al dolor somático.",
    null,
    "Dolor visceral mal localizado|visceral;periumbilical|¿Cómo es el dolor al principio?|Visceral, sordo y mal localizado, periumbilical o epigástrico.",
    "Peritoneo parietal con inervación somática|peritoneo parietal;somatica|¿Por qué después se localiza?|Porque se inflama el peritoneo parietal, con inervación somática.",
    "Del dolor visceral al somático|dolor somatico|¿Cómo se llama ese cambio?|El paso del dolor visceral al somático."),
  oral("rabd-or-perit", 2, "semiologia", "¿Cómo reconoce una peritonitis en el examen?",
    "El paciente está quieto porque moverse le duele, con defensa muscular involuntaria y, en la peritonitis generalizada, abdomen en tabla. El signo de rebote, o de Blumberg, es dolor al soltar bruscamente la presión. También duele la percusión y la tos. Puede haber ruidos disminuidos por íleo, fiebre, taquicardia y signos de sepsis. La peritonitis generalizada es una indicación quirúrgica urgente.",
    null,
    "Paciente quieto y defensa muscular|quieto;defensa muscular|¿Cómo está el paciente?|Quieto, con defensa muscular involuntaria.",
    "Rebote o signo de Blumberg|blumberg;rebote|¿Qué signo buscás?|El rebote o signo de Blumberg, dolor al soltar.",
    "Abdomen en tabla en la generalizada|abdomen en tabla|¿Qué ves en la peritonitis generalizada?|El abdomen en tabla, rígido e involuntario.",
    "Indicación quirúrgica urgente|quirurgica urgente|¿Qué hacés?|La peritonitis generalizada es una indicación quirúrgica urgente."),
  oral("rabd-or-mujer", 2, "diferenciales", "¿Qué tiene que descartar siempre en una mujer en edad fértil con dolor abdominal?",
    "Un embarazo ectópico, pidiendo una prueba de embarazo a toda mujer en edad fértil, porque si se rompe da hemoperitoneo y shock. También pienso en torsión de ovario, quiste ovárico roto, enfermedad pelviana inflamatoria e infección urinaria. La ecografía transvaginal ayuda a diferenciarlos. Con prueba positiva y útero vacío en la ecografía, sospecho ectópico hasta demostrar lo contrario.",
    null,
    "Prueba de embarazo a toda mujer en edad fértil|prueba de embarazo|¿Qué pedís siempre?|Una prueba de embarazo a toda mujer en edad fértil.",
    "Ectópico roto con hemoperitoneo y shock|ectopico;hemoperitoneo|¿Por qué es tan importante?|Porque el ectópico roto da hemoperitoneo y shock.",
    "Torsión de ovario y enfermedad pelviana|torsion de ovario;enfermedad pelviana|¿Qué otros diferenciales?|Torsión de ovario, quiste roto y enfermedad pelviana inflamatoria.",
    "Ecografía transvaginal|ecografia transvaginal|¿Qué estudio ayuda?|La ecografía transvaginal, que mira útero y anexos."),
  oral("rabd-or-obst", 2, "manifestaciones", "¿Cómo se presenta una obstrucción intestinal?",
    "Con dolor cólico, vómitos, distensión abdominal y falta de eliminación de gases y materia fecal. Si la obstrucción es alta predominan los vómitos tempranos; si es baja, la distensión. Las causas más frecuentes son las bridas por cirugías previas, las hernias y los tumores de colon. En la radiografía veo niveles hidroaéreos y asas dilatadas. Busco signos de estrangulación: dolor continuo, fiebre, taquicardia, peritonitis y lactato alto, que obligan a operar.",
    null,
    "Dolor cólico, vómitos, distensión y falta de gases|dolor colico;distension|¿Cuál es la tétrada?|Dolor cólico, vómitos, distensión y falta de gases y materia fecal.",
    "Bridas, hernias y tumores|bridas;hernias|¿Cuáles son las causas más frecuentes?|Las bridas, las hernias y los tumores de colon.",
    "Niveles hidroaéreos|niveles hidroaereos|¿Qué ves en la radiografía?|Niveles hidroaéreos y asas dilatadas.",
    "Signos de estrangulación obligan a operar|estrangulacion|¿Qué te hace operar?|Los signos de estrangulación, que indican isquemia."),
  oral("rabd-or-vasc", 3, "comp-agudas", "¿Cuándo sospecha una isquemia mesentérica aguda?",
    "En un paciente mayor, con fibrilación auricular, insuficiencia cardíaca o ateroesclerosis, que tiene un dolor abdominal muy intenso y desproporcionado para un examen casi normal al principio. El lactato puede subir y la angiotomografía confirma. Es una urgencia vascular con mortalidad alta: necesita anticoagulación, revascularización y resección del intestino necrótico. Tardar en pensarla es la causa principal de muerte.",
    null,
    "Paciente mayor con fibrilación auricular|fibrilacion auricular|¿En quién la pensás?|En un paciente mayor con fibrilación auricular o ateroesclerosis.",
    "Dolor desproporcionado al examen|desproporcionado|¿Qué es lo típico del dolor?|Que es desproporcionado para un examen casi normal.",
    "Angiotomografía confirma|angiotomografia|¿Qué estudio pedís?|La angiotomografía, que confirma el diagnóstico.",
    "Anticoagulación y revascularización|anticoagulacion;revascularizacion|¿Cómo se trata?|Anticoagulación, revascularización y resección del intestino necrótico."),
  oral("rabd-or-ancianos", 3, "integracion", "¿Por qué el abdomen agudo es más difícil en los adultos mayores?",
    "Porque tienen menos fiebre, menos leucocitosis y menos defensa muscular, y a veces consultan tarde o con confusión. Los fármacos como los corticoides, los betabloqueantes y los analgésicos enmascaran los signos. Las causas graves son más frecuentes: isquemia mesentérica, aneurisma de aorta roto, perforaciones, diverticulitis y cáncer. Por eso tengo un umbral bajo para pedir tomografía y consultar con cirugía.",
    null,
    "Menos fiebre, leucocitosis y defensa|menos fiebre;menos leucocitosis|¿Qué cambia en la clínica?|Tienen menos fiebre, menos leucocitosis y menos defensa.",
    "Fármacos que enmascaran|enmascaran|¿Qué más confunde?|Los fármacos que enmascaran los signos.",
    "Causas graves más frecuentes|aneurisma de aorta;isquemia mesenterica|¿Qué causas son más frecuentes?|Isquemia mesentérica, aneurisma roto, perforaciones y cáncer.",
    "Umbral bajo para tomografía|umbral bajo;tomografia|¿Qué hacés distinto?|Tengo un umbral bajo para pedir tomografía y consultar con cirugía."),
];

export const ABDOMEN_EXPEDIENTE: ExpedienteManual = {
  id: "abdomen",
  campaign: "abdomen",
  resumen:
    "Dolor abdominal de comienzo reciente que puede necesitar una conducta urgente, muchas veces quirúrgica. Primero se evalúa la estabilidad y si hay peritonitis o shock; después se ordena por localización y mecanismo (inflamatorio, obstructivo, perforativo, vascular, hemorrágico). Las causas más frecuentes son la apendicitis, la colecistitis, la obstrucción y la diverticulitis. En las mujeres en edad fértil se descarta el embarazo ectópico, y en los adultos mayores las causas vasculares.",
  relacionados: ["biliar", "ulcera", "sepsis", "embarazo", "trauma"],
  oral: ABDOMEN_ORAL,
  secciones: {
    definicion: s("michans sabiston", [
      t("A", "El abdomen agudo es un cuadro de dolor abdominal de comienzo reciente, en general de menos de una semana, que puede poner en riesgo la vida y requerir una conducta urgente. No es un diagnóstico sino un síndrome: obliga a buscar la causa y a decidir rápido si el paciente necesita cirugía, otro procedimiento o tratamiento médico."),
      q("A", "rabd-def-1", "conocimiento", 1, "¿El abdomen agudo es un diagnóstico?", "No: es un síndrome de dolor abdominal reciente que obliga a buscar la causa y decidir si hay que operar.",
        "+No, es un síndrome que obliga a buscar la causa|Puede tener causas quirúrgicas y médicas.",
        "-Sí, es una enfermedad única|Tiene muchas causas distintas.",
        "-Es sinónimo de apendicitis|La apendicitis es una de sus causas.",
        "-Es un dolor crónico de años|Es de comienzo reciente."),
    ]),

    clasificacion: s("michans sabiston", [
      tab("A", "Por mecanismo", "Tipo|Ejemplos|Clave", [
        "Inflamatorio|Apendicitis, colecistitis, diverticulitis, pancreatitis|Fiebre y dolor que se localiza",
        "Obstructivo|Bridas, hernias, tumores, vólvulo|Dolor cólico, vómitos y distensión",
        "Perforativo|Úlcera perforada, perforación de colon|Dolor brusco y peritonitis",
        "Vascular|Isquemia mesentérica, aneurisma de aorta roto|Dolor desproporcionado y shock",
        "Hemorrágico|Embarazo ectópico roto, rotura de bazo|Shock con abdomen doloroso",
      ]),
      q("B", "rabd-cla-1", "clinica", 2, "Un dolor brusco, intenso, en puñalada, con abdomen en tabla, ¿qué mecanismo sugiere?", "Un abdomen agudo perforativo, como una úlcera perforada.",
        "+Perforativo, como una úlcera perforada|El comienzo brusco con peritonitis lo sugiere.",
        "-Obstructivo|El dolor sería cólico con distensión.",
        "-Inflamatorio de evolución lenta|El comienzo sería progresivo.",
        "-Funcional sin gravedad|El abdomen en tabla indica peritonitis."),
    ]),

    epidemiologia: s("sabiston michans", [
      t("A", "El dolor abdominal es uno de los motivos de consulta más frecuentes en las guardias. La apendicitis es la cirugía abdominal de urgencia más frecuente, sobre todo en niños y adultos jóvenes. En los adultos mayores aumentan las causas graves: obstrucción por tumores, diverticulitis complicada, isquemia mesentérica y aneurisma de aorta. Una parte importante de los dolores abdominales en la guardia queda sin diagnóstico específico."),
      q("A", "rabd-epi-1", "conocimiento", 1, "¿Cuál es la cirugía abdominal de urgencia más frecuente?", "La apendicectomía por apendicitis aguda.",
        "+La apendicectomía por apendicitis aguda|Es la causa quirúrgica más frecuente.",
        "-La resección de aneurisma de aorta|Es mucho menos frecuente.",
        "-La cirugía de la isquemia mesentérica|Es mucho menos frecuente.",
        "-La esplenectomía electiva|No es una cirugía de urgencia habitual."),
    ]),

    etiologia: s("michans sabiston", [
      tab("A", "Por localización", "Zona|Causas frecuentes|No olvidar", [
        "Hipocondrio derecho|Colecistitis, cólico biliar, colangitis|Neumonía basal, hepatitis",
        "Epigastrio|Úlcera, pancreatitis|Infarto de cara inferior",
        "Fosa ilíaca derecha|Apendicitis|Ectópico, ovario, enfermedad de Crohn",
        "Fosa ilíaca izquierda|Diverticulitis|Ectópico, ovario, colitis",
        "Difuso|Obstrucción, peritonitis, isquemia|Cetoacidosis, aneurisma de aorta",
      ]),
      q("B", "rabd-eti-1", "diferencial", 2, "¿Qué causa no abdominal tenés que descartar ante un dolor epigástrico en un adulto con factores de riesgo cardiovascular?", "Un infarto de miocardio de cara inferior, con un electrocardiograma.",
        "+Un infarto de cara inferior|Se descarta con un electrocardiograma.",
        "-Una fractura de tibia|No da dolor epigástrico.",
        "-Una otitis|No da dolor epigástrico.",
        "-Un esguince de tobillo|No da dolor epigástrico."),
    ]),

    factores: s("sabiston argente-abd", [
      t("A", "Cirugías abdominales previas (bridas), hernias de la pared, litiasis biliar, consumo de antiinflamatorios (úlcera perforada), alcohol (pancreatitis), fibrilación auricular y ateroesclerosis (isquemia mesentérica), edad avanzada y constipación (vólvulo, diverticulitis), enfermedad pelviana inflamatoria o fertilización asistida (ectópico), anticoagulación (hematomas)."),
      q("B", "rabd-fac-1", "integracion", 2, "Un paciente operado de colon hace años tiene dolor cólico, vómitos y distensión. ¿Qué causa pensás primero?", "Una obstrucción intestinal por bridas, la causa más frecuente en operados previos.",
        "+Obstrucción por bridas|Es la causa más frecuente en operados.",
        "-Una apendicitis en todos los casos|No explica el antecedente ni el cuadro obstructivo.",
        "-Un cólico renal siempre|No explica la distensión.",
        "-Una gastritis leve|No explica la distensión ni los vómitos."),
    ]),

    anatomia: s("latarjet-abd michans", [
      t("A", "El peritoneo visceral recubre los órganos y tiene inervación autonómica: su dolor es sordo y mal localizado según el origen embrionario (intestino anterior al epigastrio, medio a la región periumbilical, posterior al hipogastrio). El peritoneo parietal tiene inervación somática y su dolor es intenso y localizado. El apéndice suele estar en la fosa ilíaca derecha, pero su posición varía (retrocecal, pelviana), lo que cambia la clínica."),
      corr("B", "Peritoneo parietal", "Inervación somática, sin dolor en reposo", "Irritado por pus, sangre o contenido intestinal", "Dolor localizado, defensa muscular y rebote"),
      q("B", "rabd-ana-1", "fisiopatologia", 2, "¿Por qué una apendicitis retrocecal puede tener poco dolor a la palpación anterior?", "Porque el apéndice está detrás del ciego y no irrita el peritoneo parietal anterior; puede doler en el flanco o con la maniobra del psoas.",
        "+Porque no irrita el peritoneo parietal anterior|Puede doler en el flanco o con el psoas.",
        "-Porque no está inflamado|Sí está inflamado.",
        "-Porque el ciego anestesia la zona|No es el mecanismo.",
        "-Siempre duele igual|La posición cambia la clínica."),
    ]),

    histologia: s("robbins-abd", [
      t("A", "En la apendicitis aguda hay infiltrado de neutrófilos en la capa muscular, con edema, y luego necrosis y perforación (apendicitis gangrenosa). En la colecistitis aguda, edema e inflamación de la pared vesicular. En la isquemia mesentérica, necrosis de la mucosa que progresa a toda la pared. La peritonitis muestra exudado fibrinopurulento sobre la serosa."),
      q("C", "rabd-his-1", "fisiopatologia", 3, "¿Qué capa del intestino se necrosa primero en la isquemia mesentérica y por qué?", "La mucosa, porque es la capa con mayor demanda metabólica y la más alejada del aporte vascular; por eso el dolor precede a la peritonitis.",
        "+La mucosa, por su alta demanda metabólica|Por eso el dolor precede a la peritonitis.",
        "-La serosa, por estar más expuesta|Se afecta más tarde.",
        "-La muscular siempre primero|La mucosa es la más sensible.",
        "-Todas a la vez sin orden|La necrosis progresa desde la mucosa."),
    ]),

    fisiologia: s("guyton-abd", [
      t("A", "El intestino obstruido se distiende por acumulación de gas y líquido; la presión en la pared reduce el retorno venoso y luego el flujo arterial, lo que lleva a isquemia (estrangulación). Además se secreta y se pierde líquido en la luz y por vómitos, con deshidratación y alteraciones electrolíticas. La flora bacteriana prolifera y puede atravesar una pared isquémica."),
      q("B", "rabd-fis-1", "fisiopatologia", 2, "¿Por qué la obstrucción intestinal produce deshidratación?", "Porque se secuestra líquido en la luz intestinal distendida, se pierde por vómitos y disminuye la absorción.",
        "+Por el secuestro de líquido en la luz y los vómitos|Disminuye además la absorción.",
        "-Porque el paciente transpira mucho|No es el mecanismo principal.",
        "-Porque el riñón pierde agua sin motivo|No es el mecanismo.",
        "-No produce deshidratación|La produce con frecuencia."),
    ]),

    bioquimica: s("guyton-abd robbins-abd", [
      t("A", "El lactato sube cuando los tejidos pasan a metabolismo anaerobio por isquemia o shock; su aumento en un dolor abdominal sugiere isquemia o sepsis, aunque un valor normal no descarta isquemia temprana. La amilasa y la lipasa suben en la pancreatitis. Los vómitos prolongados producen alcalosis metabólica con hipopotasemia e hipocloremia."),
      q("B", "rabd-bio-1", "diagnostico", 2, "¿Qué alteración acido-base producen los vómitos prolongados por obstrucción alta?", "Una alcalosis metabólica hipoclorémica con hipopotasemia, por la pérdida de ácido clorhídrico.",
        "+Alcalosis metabólica hipoclorémica con hipopotasemia|Por la pérdida de ácido clorhídrico.",
        "-Acidosis respiratoria|No es el mecanismo de los vómitos.",
        "-Acidosis metabólica con cloro alto|Es la de la diarrea.",
        "-Ninguna alteración|Es frecuente que la haya."),
    ]),

    "fp-molecular": s("robbins-abd sis-iai", [
      cad("A", "De la obstrucción de la luz a la perforación", "Obstrucción|Fecalito o hiperplasia linfoide en el apéndice|Aumenta la presión en la luz.", "Distensión|Moco y bacterias se acumulan|Dolor visceral periumbilical.", "Isquemia|Cae el flujo venoso y arterial de la pared|Invasión bacteriana.", "Inflamación|Neutrófilos y peritoneo parietal irritado|Dolor localizado y fiebre.", "Perforación|Necrosis de la pared|Absceso o peritonitis."),
      q("B", "rabd-fpm-1", "fisiopatologia", 2, "¿Qué inicia en la mayoría de los casos la apendicitis aguda?", "La obstrucción de la luz del apéndice, por un fecalito o por hiperplasia linfoide.",
        "+La obstrucción de la luz del apéndice|Por fecalito o hiperplasia linfoide.",
        "-Un virus de la piel|No es el mecanismo.",
        "-La falta de fibra en un día|No es el mecanismo inmediato.",
        "-Un golpe en el abdomen siempre|No es la causa habitual."),
    ]),

    "fp-sistemica": s("sis-iai wses", [
      cad("A", "De la perforación a la sepsis", "Contaminación|Contenido intestinal en el peritoneo|Peritonitis química y bacteriana.", "Inflamación|Exudado y secuestro de líquido|Hipovolemia.", "Íleo|El intestino deja de moverse|Distensión y vómitos.", "Sepsis|Bacterias y mediadores en la sangre|Taquicardia, fiebre, hipotensión.", "Disfunción de órganos|Riñón, pulmón, coagulación|Shock séptico."),
      q("B", "rabd-fps-1", "terapeutica", 2, "¿Qué dos pilares tiene el tratamiento de una peritonitis secundaria?", "El control del foco (cirugía o drenaje) y los antibióticos, con reanimación si hay sepsis.",
        "+Control del foco y antibióticos|Con reanimación si hay sepsis.",
        "-Solo antibióticos por boca|No controla el foco.",
        "-Solo analgesia|No trata la causa.",
        "-Esperar a que se resuelva sola|Progresa a sepsis."),
    ]),

    "anatomia-patologica": s("robbins-abd", [
      t("A", "Apendicitis: aguda supurada, gangrenosa o perforada, con absceso periapendicular o peritonitis. Úlcera perforada: defecto transmural con contenido gástrico libre. Diverticulitis: microperforación con absceso pericólico. Obstrucción estrangulada: asa violácea, necrótica. Isquemia mesentérica: intestino necrótico de extensión variable según el vaso afectado."),
      q("B", "rabd-ap-1", "integracion", 2, "¿Qué hallazgo cambia la conducta en una diverticulitis aguda?", "La presencia de complicaciones como absceso, perforación libre u obstrucción, que pueden requerir drenaje o cirugía.",
        "+Complicaciones como absceso o perforación|Pueden requerir drenaje o cirugía.",
        "-El color de la materia fecal|No define la conducta.",
        "-La edad sola|Influye pero no define.",
        "-Nada la cambia|Las complicaciones la cambian."),
    ]),

    manifestaciones: s("michans argente-abd", [
      t("A", "Apendicitis: dolor periumbilical que migra a la fosa ilíaca derecha, anorexia, náuseas, fiebre baja. Colecistitis: dolor en hipocondrio derecho tras comidas, fiebre, signo de Murphy. Obstrucción: dolor cólico, vómitos, distensión, falta de gases. Úlcera perforada: dolor brusco y peritonitis. Diverticulitis: dolor en fosa ilíaca izquierda y fiebre en adultos mayores. Isquemia mesentérica: dolor intenso desproporcionado."),
      perla("B", "La anorexia es casi constante en la apendicitis: un paciente con hambre y dolor en fosa ilíaca derecha hace dudar del diagnóstico."),
      q("A", "rabd-man-1", "clinica", 1, "¿Cómo es la secuencia típica de síntomas en la apendicitis?", "Dolor periumbilical, luego anorexia y náuseas, y después dolor localizado en la fosa ilíaca derecha con fiebre baja.",
        "+Dolor periumbilical, náuseas y luego dolor en fosa ilíaca derecha|Con fiebre baja.",
        "-Fiebre muy alta de entrada sin dolor|No es la secuencia típica.",
        "-Diarrea con sangre y luego dolor|No es la secuencia típica.",
        "-Dolor en fosa ilíaca izquierda desde el inicio|Sugiere diverticulitis."),
    ]),

    semiologia: s("argente-abd michans", [
      t("A", "Inspección (distensión, cicatrices, hernias), auscultación (ruidos aumentados metálicos en la obstrucción, ausentes en el íleo), percusión (timpanismo, matidez), palpación suave desde la zona sin dolor. Signos: McBurney, Blumberg, Rovsing, psoas y obturador en la apendicitis; Murphy en la colecistitis. Siempre examinar los orificios herniarios, y tacto rectal o examen ginecológico según el caso."),
      q("A", "rabd-sem-1", "clinica", 1, "¿Qué es el signo de Murphy?", "La detención de la inspiración profunda por dolor al palpar el hipocondrio derecho, típica de la colecistitis.",
        "+La detención de la inspiración por dolor en el hipocondrio derecho|Típica de la colecistitis.",
        "-Dolor en fosa ilíaca derecha al soltar|Es el rebote.",
        "-Dolor al flexionar la cadera|Es el signo del psoas.",
        "-Un soplo en el abdomen|No es el signo de Murphy."),
      q("B", "rabd-sem-2", "clinica", 2, "¿Por qué hay que revisar siempre los orificios herniarios en un cuadro obstructivo?", "Porque una hernia atascada o estrangulada es una causa frecuente de obstrucción y se diagnostica con el examen.",
        "+Porque una hernia estrangulada es una causa frecuente|Se diagnostica con el examen.",
        "-Porque las hernias nunca obstruyen|Son una causa frecuente.",
        "-Por rutina sin motivo|Tiene un motivo concreto.",
        "-Solo en los niños|También en los adultos."),
    ]),

    diagnostico: s("wses michans", [
      cad("A", "Ante un abdomen agudo", "Estabilidad|Signos vitales, perfusión, shock|Reanimar primero.", "Anamnesis|Inicio, localización, migración, irradiación, síntomas asociados|Antecedentes y fármacos.", "Examen|Peritonitis, hernias, masas|Tacto rectal y ginecológico según el caso.", "Laboratorio|Hemograma, PCR, lipasa, función renal, lactato, prueba de embarazo|Orientan.", "Imágenes|Ecografía o tomografía según la sospecha|Decisión quirúrgica con cirugía."),
      q("A", "rabd-dx-1", "diagnostico", 1, "¿Qué estudio pedís siempre en una mujer en edad fértil con dolor abdominal?", "Una prueba de embarazo, para descartar un embarazo ectópico.",
        "+Una prueba de embarazo|Para descartar un ectópico.",
        "-Una mamografía|No responde la pregunta.",
        "-Una densitometría|No responde la pregunta.",
        "-Ninguno|La prueba de embarazo es obligatoria."),
    ]),

    criterios: s("wses michans", [
      t("A", "Para la apendicitis se usan puntajes clínicos como el de Alvarado, que combina síntomas, signos y laboratorio para estimar la probabilidad y decidir entre alta con control, imágenes o cirugía. La sepsis se reconoce con la evaluación de disfunción de órganos. La peritonitis generalizada y la inestabilidad por una causa abdominal son indicaciones quirúrgicas urgentes."),
      q("B", "rabd-cri-1", "diagnostico", 2, "¿Para qué sirve el puntaje de Alvarado?", "Para estimar la probabilidad de apendicitis y decidir entre alta con control, imágenes o cirugía.",
        "+Para estimar la probabilidad de apendicitis|Orienta la conducta.",
        "-Para medir el dolor|No es una escala de dolor.",
        "-Para calcular la dosis de antibiótico|No tiene esa función.",
        "-Para diagnosticar pancreatitis|Es para apendicitis."),
    ], ["Componentes y puntos de corte del puntaje según la fuente vigente."]),

    laboratorio: s("wses argente-abd", [
      t("A", "Hemograma (leucocitosis con neutrofilia en procesos inflamatorios), proteína C reactiva, lipasa (pancreatitis), función hepática y bilirrubina (patología biliar), función renal y electrolitos, gases y lactato (isquemia, sepsis), prueba de embarazo, sedimento urinario (infección o litiasis), coagulograma y grupo sanguíneo si se va a operar."),
      q("B", "rabd-lab-1", "diagnostico", 2, "Un lactato normal ¿descarta una isquemia mesentérica?", "No: puede ser normal en las fases tempranas; si la sospecha clínica es alta se pide angiotomografía.",
        "+No, puede ser normal al principio|Con sospecha alta se pide angiotomografía.",
        "-Sí, siempre la descarta|Puede ser normal en fases tempranas.",
        "-Solo si la amilasa es normal|No es la regla.",
        "-El lactato no tiene relación|Sube con la isquemia avanzada."),
    ]),

    imagenes: s("wses michans", [
      t("A", "Ecografía: primera elección en sospecha biliar, en niños, embarazadas y patología ginecológica. Tomografía con contraste: el estudio más útil en adultos con dolor abdominal dudoso, obstrucción, diverticulitis, perforación o isquemia (angiotomografía). Radiografía: neumoperitoneo bajo el diafragma en la perforación y niveles hidroaéreos en la obstrucción."),
      q("B", "rabd-img-1", "diagnostico", 2, "¿Qué muestra una radiografía de tórax de pie en una úlcera perforada?", "Neumoperitoneo: aire libre debajo del diafragma.",
        "+Neumoperitoneo bajo el diafragma|Indica perforación de víscera hueca.",
        "-Derrame pleural bilateral|No es lo típico.",
        "-Cardiomegalia|No tiene relación.",
        "-Fractura costal|No es lo típico."),
    ]),

    diferenciales: s("michans argente-abd", [
      t("A", "Causas extraabdominales que simulan un abdomen agudo: infarto de cara inferior, neumonía basal, cetoacidosis diabética, cólico renal, pielonefritis, porfiria, herpes zóster antes del rash, crisis drepanocítica, intoxicaciones. Causas ginecológicas: ectópico, torsión, quiste roto, enfermedad pelviana inflamatoria."),
      q("B", "rabd-dif-1", "diferencial", 2, "Un joven diabético tiene dolor abdominal, vómitos y respiración profunda. ¿Qué tenés que descartar antes de pensar en cirugía?", "Una cetoacidosis diabética, que da dolor abdominal y mejora con su tratamiento.",
        "+Una cetoacidosis diabética|Da dolor abdominal y mejora al tratarla.",
        "-Una fractura de cadera|No explica el cuadro.",
        "-Una conjuntivitis|No explica el cuadro.",
        "-Una caries|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("sabiston wses", [
      t("A", "Ayuno, accesos venosos, hidratación endovenosa, sonda nasogástrica en la obstrucción con vómitos, sonda vesical para medir diuresis si hay sepsis, corrección electrolítica, control del foco por cirugía, laparoscopia o drenaje percutáneo. Algunas obstrucciones por bridas sin estrangulación se manejan con descompresión y observación."),
      q("B", "rabd-tnf-1", "terapeutica", 2, "¿Para qué se coloca una sonda nasogástrica en una obstrucción intestinal con vómitos?", "Para descomprimir el estómago y el intestino, aliviar los vómitos y reducir el riesgo de aspiración.",
        "+Para descomprimir y reducir el riesgo de aspiración|Alivia los vómitos.",
        "-Para alimentar al paciente|No es el objetivo en la obstrucción.",
        "-Para medir la diuresis|Eso es la sonda vesical.",
        "-Para diagnosticar la causa|No diagnostica."),
    ]),

    "tto-farmacologico": s("sis-iai wses", [
      tab("A", "Tratamiento (orientativo)", "Situación|Conducta|Notas", [
        "Dolor intenso|Analgesia, incluidos opioides|No enmascara el diagnóstico",
        "Infección intraabdominal leve o moderada|Ceftriaxona con metronidazol|Ajustar a la guía local",
        "Infección grave o nosocomial|Piperacilina-tazobactam u otro de amplio espectro|Según riesgo de resistencia",
        "Sepsis|Antibiótico temprano y reanimación|Control del foco",
        "Vómitos|Antieméticos|Tratar la causa",
      ]),
      far("A", "morfina"),
      far("A", "metronidazol"),
      far("B", "ceftriaxona"),
      far("C", "piperacilina-tazobactam"),
      q("A", "rabd-tf-1", "terapeutica", 1, "¿Se debe dar analgesia a un paciente con abdomen agudo antes de que lo vea el cirujano?", "Sí: la analgesia, incluidos los opioides, no enmascara el diagnóstico y no hay motivo para dejarlo con dolor.",
        "+Sí, la analgesia no enmascara el diagnóstico|No hay motivo para dejarlo con dolor.",
        "-No, nunca hasta operar|Es una creencia sin evidencia.",
        "-Solo si es un niño|Vale para todos.",
        "-Solo antiespasmódicos sin analgesia|El dolor intenso necesita analgesia."),
      q("B", "rabd-tf-2", "terapeutica", 2, "¿Por qué se agrega metronidazol a la ceftriaxona en la infección intraabdominal?", "Porque la ceftriaxona cubre gramnegativos pero no los anaerobios como Bacteroides, que cubre el metronidazol.",
        "+Para cubrir los anaerobios|La ceftriaxona no cubre Bacteroides.",
        "-Para cubrir hongos|No es antifúngico.",
        "-Para bajar la fiebre|No es su función.",
        "-No hace falta|La flora intestinal tiene anaerobios."),
    ], ["Esquemas, dosis y duración según la guía vigente."]),

    mecanismos: s("goodman", [
      t("A", "Opioides: agonistas mu que reducen la transmisión del dolor. Metronidazol: daña el ADN de los anaerobios tras ser reducido. Cefalosporinas de tercera generación: inhiben la síntesis de pared de gramnegativos. Piperacilina-tazobactam: betalactámico con inhibidor de betalactamasas, cubre gramnegativos, anaerobios y Pseudomonas. Antieméticos como la metoclopramida y el ondansetrón bloquean receptores dopaminérgicos o serotoninérgicos."),
      q("B", "rabd-mec-1", "terapeutica", 2, "¿Por qué no conviene la metoclopramida en una obstrucción intestinal mecánica?", "Porque es procinética: aumenta la motilidad contra una obstrucción y puede empeorar el dolor o favorecer la perforación.",
        "+Porque es procinética y empuja contra la obstrucción|Puede empeorar el cuadro.",
        "-Porque no tiene efecto antiemético|Sí es antiemético.",
        "-Porque es un antibiótico|Es un antiemético procinético.",
        "-Está indicada siempre|Se evita en la obstrucción mecánica."),
    ]),

    indicaciones: s("wses sabiston", [
      t("A", "Cirugía urgente: peritonitis generalizada, perforación libre, obstrucción con signos de estrangulación, isquemia mesentérica, hemoperitoneo con inestabilidad, apendicitis en la mayoría de los casos. Drenaje percutáneo: abscesos accesibles. Tratamiento médico con observación: diverticulitis no complicada, algunas obstrucciones por bridas, pancreatitis."),
      q("A", "rabd-ind-1", "terapeutica", 1, "¿Qué hallazgo en una obstrucción intestinal obliga a operar de urgencia?", "Los signos de estrangulación: dolor continuo, fiebre, taquicardia, peritonitis o lactato alto.",
        "+Los signos de estrangulación|Indican sufrimiento del intestino.",
        "-La presencia de gases en la radiografía|No es una indicación por sí sola.",
        "-La edad del paciente sola|No define la cirugía.",
        "-La sed|No es un criterio."),
    ]),

    adversos: s("goodman", [
      t("A", "Opioides: depresión respiratoria, náuseas, constipación, retención urinaria. Metronidazol: sabor metálico, efecto disulfiram con alcohol, neuropatía. Cefalosporinas: alergia, diarrea por Clostridioides difficile. Contraste de la tomografía: alergia y nefropatía en pacientes de riesgo, que no debe demorar un estudio necesario."),
      q("B", "rabd-adv-1", "terapeutica", 2, "¿Qué le advertís a un paciente que toma metronidazol?", "Que no tome alcohol, porque produce una reacción parecida al disulfiram con náuseas, rubor y taquicardia.",
        "+Que no tome alcohol|Produce una reacción tipo disulfiram.",
        "-Que no tome agua|No tiene relación.",
        "-Que no camine|No tiene relación.",
        "-Ninguna advertencia|La del alcohol es clave."),
    ]),

    "comp-agudas": s("wses sis-iai", [
      t("A", "Perforación y peritonitis, absceso intraabdominal, sepsis y shock séptico, isquemia y necrosis intestinal, hemorragia, síndrome compartimental abdominal, aspiración por vómitos, insuficiencia renal por hipovolemia y contraste. En el posoperatorio: infección de herida, dehiscencia de anastomosis, íleo prolongado."),
      q("C", "rabd-ca-1", "clinica", 3, "Un paciente operado de apendicitis perforada vuelve con fiebre y dolor al quinto día. ¿Qué buscás?", "Un absceso intraabdominal, con tomografía; si es accesible se drena por vía percutánea.",
        "+Un absceso intraabdominal con tomografía|Se drena si es accesible.",
        "-Una gripe y nada más|La fiebre posoperatoria en este contexto sugiere absceso.",
        "-Una apendicitis nueva|Ya se le sacó el apéndice.",
        "-Un esguince|No explica el cuadro."),
    ]),

    "comp-cronicas": s("sabiston", [
      t("A", "Bridas y obstrucciones recurrentes después de cirugías abdominales, hernias incisionales, síndrome de intestino corto tras resecciones extensas, infertilidad por enfermedad pelviana inflamatoria o ectópicos, dolor crónico posoperatorio, ostomías."),
      q("B", "rabd-cc-1", "integracion", 2, "¿Qué complicación crónica deja una resección extensa de intestino delgado por isquemia?", "El síndrome de intestino corto, con malabsorción y necesidad de soporte nutricional.",
        "+El síndrome de intestino corto|Con malabsorción y soporte nutricional.",
        "-Hipertensión arterial|No es la complicación típica.",
        "-Asma|No tiene relación.",
        "-Cataratas|No tiene relación."),
    ]),

    pronostico: s("wses sabiston", [
      t("A", "La apendicitis operada a tiempo tiene muy buen pronóstico; la perforación aumenta las complicaciones. La isquemia mesentérica y el aneurisma de aorta roto tienen mortalidad muy alta, que depende de la rapidez del diagnóstico. La edad avanzada, la sepsis, la demora y las comorbilidades empeoran el pronóstico."),
      q("A", "rabd-pro-1", "clinica", 1, "¿Qué factor empeora más el pronóstico de la isquemia mesentérica?", "La demora en el diagnóstico, que permite la necrosis del intestino.",
        "+La demora en el diagnóstico|Permite la necrosis del intestino.",
        "-La analgesia temprana|No empeora el pronóstico.",
        "-Pedir una angiotomografía|Ayuda al diagnóstico.",
        "-El ayuno|No es el factor principal."),
    ]),

    prevencion: s("msal-isq sabiston", [
      t("A", "Uso racional de antiinflamatorios y protección gástrica en pacientes de riesgo, tratamiento de la litiasis biliar sintomática, reparación programada de hernias sintomáticas, anticoagulación en la fibrilación auricular, cesación tabáquica, rastreo del aneurisma de aorta en grupos de riesgo según la guía, prevención de infecciones de transmisión sexual. En cirugía, la lista de verificación de cirugía segura reduce errores."),
      q("B", "rabd-pre-1", "integracion", 2, "¿Qué medida reduce el riesgo de isquemia mesentérica embólica en un paciente con fibrilación auricular?", "La anticoagulación según su riesgo de embolia.",
        "+La anticoagulación según el riesgo|Previene embolias.",
        "-Una dieta sin sal|No previene la embolia.",
        "-Antibióticos preventivos|No previenen la embolia.",
        "-Nada la reduce|La anticoagulación la reduce."),
    ]),

    seguimiento: s("wses", [
      t("A", "Pacientes dados de alta con dolor sin diagnóstico: pautas de alarma claras (dolor que aumenta o se localiza, fiebre, vómitos, distensión) y control en 12 a 24 horas. Operados: control de la herida, de la tolerancia oral, de la fiebre y retiro de puntos. Diverticulitis: colonoscopía diferida según la guía para descartar un cáncer."),
      q("B", "rabd-seg-1", "clinica", 2, "Le das el alta a un paciente con dolor abdominal leve sin diagnóstico. ¿Qué le indicás?", "Pautas de alarma claras (dolor que aumenta o se localiza, fiebre, vómitos) y un control en 12 a 24 horas.",
        "+Pautas de alarma y control en 12 a 24 horas|Muchos cuadros evolucionan.",
        "-Que no vuelva nunca|Puede evolucionar.",
        "-Antibióticos por las dudas|No están indicados sin diagnóstico.",
        "-Opioides por un mes|No corresponde."),
    ]),

    comunitaria: s("msal-isq michans", [
      t("A", "El acceso oportuno a la guardia y a un cirujano reduce las perforaciones y las muertes. Las demoras en consultar, frecuentes en zonas rurales y en adultos mayores, empeoran el pronóstico. La automedicación con analgésicos y antiespasmódicos puede retrasar la consulta. Los programas de cirugía segura y la derivación oportuna son parte de la respuesta."),
      q("A", "rabd-com-1", "integracion", 1, "¿Por qué la automedicación puede ser peligrosa en el dolor abdominal?", "Porque puede retrasar la consulta y el diagnóstico de una causa quirúrgica.",
        "+Porque retrasa la consulta y el diagnóstico|Aumenta las complicaciones.",
        "-Porque cura todas las causas|No las cura.",
        "-No tiene riesgos|Puede retrasar el diagnóstico.",
        "-Porque produce apendicitis|No la produce."),
    ]),

    integracion: s("michans sabiston", [
      tab("A", "Abdomen agudo en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Ectópico; apendicitis en el embarazo con ubicación cambiada",
        "Pediatría|Invaginación, malrotación, apendicitis con perforación más frecuente",
        "Cardiología|Infarto inferior y aneurisma de aorta",
        "Endocrinología|Cetoacidosis con dolor abdominal",
        "Geriatría|Presentaciones atípicas y causas vasculares",
      ]),
      q("B", "rabd-int-1", "integracion", 2, "¿Por qué la apendicitis en el embarazo puede doler más arriba?", "Porque el útero agrandado desplaza el apéndice hacia arriba a medida que avanza el embarazo.",
        "+Porque el útero desplaza el apéndice hacia arriba|Cambia la ubicación del dolor.",
        "-Porque el embarazo protege del dolor|El embarazo no quita el dolor.",
        "-Porque el apéndice desaparece|No desaparece.",
        "-Siempre duele igual|La ubicación cambia."),
    ]),

    casos: s("michans wses", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Lucas, 19 años, dolor periumbilical desde ayer que ahora está en la fosa ilíaca derecha, anorexia, fiebre de 37,8 °C y rebote positivo. ¿Qué hacés?", "Sospecho apendicitis: ayuno, hidratación, analgesia, laboratorio, ecografía o tomografía según disponibilidad y consulta con cirugía para apendicectomía, con antibiótico profiláctico o terapéutico según el hallazgo."),
      trib("B", "Caso 2 (ficticio). Ana, 27 años, dolor en hipogastrio brusco, mareos, taquicardia y prueba de embarazo positiva. ¿Qué hacés?", "Sospecho embarazo ectópico roto: dos accesos venosos, reanimación, grupo y factor, ecografía transvaginal y cirugía urgente con ginecología."),
      trib("C", "Caso 3 (ficticio). Raúl, 78 años, fibrilación auricular sin anticoagulación, dolor abdominal intenso con abdomen blando y lactato alto. ¿Qué hacés?", "Sospecho isquemia mesentérica aguda: reanimación, analgesia, anticoagulación, angiotomografía urgente y consulta con cirugía y hemodinamia para revascularización y resección del intestino necrótico."),
    ]),

    preguntas: s("michans robbins-abd", [
      trib("B", "¿Por qué el dolor visceral es mal localizado?", "Porque las fibras viscerales entran a la médula en varios segmentos bilaterales y se proyectan según el origen embrionario del órgano."),
      trib("B", "¿Por qué el paciente con peritonitis está quieto y el del cólico se mueve?", "Porque en la peritonitis el movimiento irrita el peritoneo parietal; en el cólico el dolor es visceral y el paciente busca posición."),
      trib("C", "¿Por qué la tomografía es tan útil en el adulto con dolor dudoso?", "Porque identifica la causa en muchos casos, detecta complicaciones y cambia la decisión quirúrgica."),
      trib("C", "¿Por qué un abdomen blando no descarta una isquemia mesentérica?", "Porque al principio la isquemia afecta la mucosa sin irritar el peritoneo; los signos peritoneales aparecen cuando ya hay necrosis."),
    ]),

    bibliografia: s("michans sabiston wses sis-iai msal-isq latarjet-abd guyton-abd argente-abd robbins-abd", [
      t("A", "El manejo sigue los tratados de cirugía, las guías de la World Society of Emergency Surgery y de la Surgical Infection Society para la infección intraabdominal, las recomendaciones del Ministerio de Salud sobre cirugía segura y los tratados de anatomía, fisiología, semiología y patología. Los esquemas se cotejan con la edición vigente."),
    ]),
  },
};
