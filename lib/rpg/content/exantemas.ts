import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de enfermedades exantemáticas de la infancia. Esquemas de vacunación, dosis y criterios de aislamiento en "verificar".
 */

export const FARMACOS_EXANTEMAS: Record<string, Farmaco> = {
  "vitamina-a": {
    id: "vitamina-a",
    nombre: "Vitamina A (retinol)",
    grupo: "Vitaminas liposolubles",
    diana: "Receptores nucleares de ácido retinoico en los epitelios y en las células inmunes.",
    mecanismo: "El retinol se convierte en ácido retinoico, que se une a receptores nucleares y regula genes de la diferenciación de los epitelios (conjuntiva, córnea, mucosa respiratoria e intestinal) y de la respuesta inmune. El sarampión consume las reservas de vitamina A y su déficit empeora el daño de los epitelios.",
    efectos: "Reduce la mortalidad y las complicaciones del sarampión, sobre todo la neumonía, la diarrea y el daño de la córnea, y protege la integridad de los epitelios.",
    indicaciones: "Todo niño con sarampión, en dos dosis en días consecutivos según la edad, con una tercera si hay signos de déficit; prevención y tratamiento del déficit de vitamina A en poblaciones con riesgo.",
    contraindicaciones: "Hipervitaminosis A; en el embarazo se evitan dosis altas por teratogenicidad.",
    adversos: "En dosis únicas altas puede dar náuseas, vómitos, cefalea y, en lactantes, abombamiento transitorio de la fontanela. El exceso crónico da hepatotoxicidad e hipertensión endocraneana.",
    interacciones: "Se suma a los retinoides orales, como la isotretinoína, con riesgo de toxicidad; no se combinan dosis altas.",
    eleccion: "Se elige en todo niño con sarampión porque la evidencia muestra que reduce la mortalidad y las complicaciones a bajo costo.",
    fuentes: ["oms-exa", "msal-exa"],
    verificar: ["Dosis por edad y esquema según la guía vigente."],
  },
};

export const EXANTEMAS_ORAL: PreguntaOral[] = [
  oral("rexa-or-saramp", 1, "manifestaciones", "¿Cómo se presenta el sarampión?",
    "Empieza con un período prodrómico de fiebre alta, tos, coriza y conjuntivitis, las tres c. Antes del exantema aparecen las manchas de Koplik, puntos blanquecinos en la mucosa yugal. Luego viene un exantema maculopapular que empieza detrás de las orejas y en la cara y baja hacia el tronco y los miembros, con la fiebre en su punto más alto. Se contagia desde unos días antes hasta unos días después del exantema.",
    "rexa-or-sarcomp",
    "Fiebre, tos, coriza y conjuntivitis|tos;coriza;conjuntivitis|¿Cómo es el pródromo?|Fiebre alta con tos, coriza y conjuntivitis.",
    "Manchas de Koplik|koplik|¿Qué signo aparece antes del exantema?|Las manchas de Koplik en la mucosa yugal.",
    "Exantema que baja desde la cara|detras de las orejas;baja|¿Cómo progresa el exantema?|Empieza detrás de las orejas y en la cara y baja.",
    "Contagio antes y después del exantema|contagia|¿Cuándo contagia?|Desde unos días antes hasta unos días después del exantema."),
  oral("rexa-or-sarcomp", 2, "comp-agudas", "¿Qué complicaciones tiene el sarampión y qué hace ante un caso sospechoso?",
    "Las complicaciones son otitis media, neumonía, que es la causa principal de muerte, diarrea, laringitis, encefalitis aguda y, años después, la panencefalitis esclerosante subaguda. Son más graves en desnutridos, lactantes e inmunosuprimidos. Ante un caso sospechoso lo notifico de inmediato, aíslo al paciente, tomo muestras de sangre, orina e hisopado, indico vitamina A y hago el control de foco con vacunación de los contactos.",
    null,
    "Neumonía como causa principal de muerte|neumonia|¿Cuál es la complicación más letal?|La neumonía, causa principal de muerte.",
    "Panencefalitis esclerosante subaguda|panencefalitis|¿Qué complicación tardía hay?|La panencefalitis esclerosante subaguda, años después.",
    "Notificar de inmediato y aislar|notifico;aislo|¿Qué hacés ante un caso sospechoso?|Notifico de inmediato y aíslo al paciente.",
    "Vitamina A y control de foco|vitamina a;control de foco|¿Qué indicás y qué hacés con los contactos?|Vitamina A al paciente y control de foco con vacunación."),
  oral("rexa-or-varic", 1, "manifestaciones", "¿Cómo se reconoce la varicela?",
    "La causa el virus varicela-zóster. Da fiebre moderada y un exantema muy pruriginoso que empieza en el tronco y la cabeza, con lesiones que pasan de mácula a pápula, vesícula y costra. Lo característico es el polimorfismo: lesiones en distintos estadios al mismo tiempo, el cielo estrellado. Afecta también el cuero cabelludo y las mucosas. Contagia hasta que todas las lesiones están en costra.",
    "rexa-or-varcomp",
    "Virus varicela-zóster|varicela-zoster|¿Qué la causa?|El virus varicela-zóster, un herpesvirus.",
    "Mácula, pápula, vesícula y costra|vesicula;costra|¿Cómo evoluciona cada lesión?|De mácula a pápula, vesícula y costra.",
    "Polimorfismo o cielo estrellado|polimorfismo;cielo estrellado|¿Qué la caracteriza?|Lesiones en distintos estadios a la vez.",
    "Contagia hasta la costra|todas las lesiones estan en costra|¿Hasta cuándo contagia?|Hasta que todas las lesiones están en costra."),
  oral("rexa-or-varcomp", 2, "tto-farmacologico", "¿Cómo trata la varicela y cuándo usa aciclovir?",
    "En el niño sano el tratamiento es sintomático: paracetamol para la fiebre, antihistamínicos para el prurito, uñas cortas e higiene para evitar la sobreinfección. Nunca doy aspirina por el riesgo de síndrome de Reye. Indico aciclovir en adolescentes y adultos, en inmunosuprimidos, en enfermedades crónicas de piel o pulmón, en convivientes secundarios y ante complicaciones. La complicación más frecuente es la sobreinfección bacteriana de la piel.",
    null,
    "Sintomático en el niño sano|sintomatico|¿Cómo tratás a un niño sano?|Con tratamiento sintomático, sin antivirales.",
    "Nunca aspirina: síndrome de Reye|aspirina;reye|¿Qué antitérmico prohibís?|La aspirina, por el síndrome de Reye.",
    "Aciclovir en grupos de riesgo|aciclovir;inmunosuprimidos|¿A quién le das aciclovir?|A adolescentes, adultos, inmunosuprimidos y grupos de riesgo.",
    "Sobreinfección bacteriana de la piel|sobreinfeccion bacteriana|¿Cuál es la complicación más frecuente?|La sobreinfección bacteriana de la piel."),
  oral("rexa-or-escarl", 2, "diferenciales", "¿Cómo diferencia la escarlatina de los exantemas virales?",
    "La escarlatina la causa el estreptococo betahemolítico del grupo A con una toxina eritrogénica. Da fiebre, faringitis y un exantema micropapular áspero como papel de lija, más intenso en los pliegues donde forma las líneas de Pastia, con palidez alrededor de la boca y lengua aframbuesada. Después hay descamación de manos y pies. Se confirma con test rápido o cultivo de fauces y se trata con amoxicilina para prevenir la fiebre reumática.",
    null,
    "Estreptococo del grupo A con toxina|estreptococo;toxina|¿Qué la causa?|El estreptococo del grupo A con una toxina eritrogénica.",
    "Exantema áspero como papel de lija|papel de lija;pastia|¿Cómo es el exantema?|Áspero como papel de lija, con líneas de Pastia en los pliegues.",
    "Lengua aframbuesada|aframbuesada|¿Qué ves en la boca?|Lengua aframbuesada con palidez peribucal.",
    "Amoxicilina para prevenir la fiebre reumática|amoxicilina;fiebre reumatica|¿Cómo la tratás?|Con amoxicilina, para prevenir la fiebre reumática."),
  oral("rexa-or-rubeola", 2, "prevencion", "¿Por qué es importante la rubéola en el embarazo y cómo se previene?",
    "La rubéola en el niño es leve: fiebre baja, adenopatías retroauriculares y occipitales y un exantema rosado. Pero si una embarazada se infecta, sobre todo en el primer trimestre, el virus pasa al feto y produce el síndrome de rubéola congénita: cataratas, sordera, cardiopatías y retraso del desarrollo. Se previene con la vacuna triple viral en la infancia y en las mujeres en edad fértil no inmunizadas, que no se aplica en el embarazo.",
    null,
    "Leve en el niño con adenopatías retroauriculares|retroauriculares;leve|¿Cómo es en el niño?|Leve, con adenopatías retroauriculares y exantema rosado.",
    "Síndrome de rubéola congénita|rubeola congenita|¿Qué pasa si se infecta una embarazada?|Puede producir el síndrome de rubéola congénita.",
    "Cataratas, sordera y cardiopatías|cataratas;sordera|¿Qué malformaciones da?|Cataratas, sordera y cardiopatías.",
    "Triple viral, no en el embarazo|triple viral;no se aplica en el embarazo|¿Cómo se previene?|Con la triple viral, que no se aplica en el embarazo."),
  oral("rexa-or-otros", 3, "clasificacion", "¿Qué otros exantemas de la infancia tiene que conocer?",
    "El exantema súbito o roséola, por herpesvirus 6, da tres días de fiebre alta en un lactante y, cuando cae la fiebre, aparece el exantema. El eritema infeccioso o quinta enfermedad, por parvovirus B19, da las mejillas abofeteadas y luego un exantema en encaje en los miembros; en la embarazada puede producir hidropesía fetal. La enfermedad mano-pie-boca, por enterovirus, da vesículas en la boca, las manos y los pies. La enfermedad de Kawasaki no es una infección conocida pero hay que pensarla ante fiebre prolongada.",
    null,
    "Exantema súbito: aparece al caer la fiebre|exantema subito;cae la fiebre|¿Qué tiene de particular la roséola?|El exantema aparece cuando cae la fiebre.",
    "Eritema infeccioso: mejillas abofeteadas|mejillas abofeteadas;parvovirus|¿Cómo es la quinta enfermedad?|Mejillas abofeteadas por parvovirus B19.",
    "Mano-pie-boca por enterovirus|mano-pie-boca;enterovirus|¿Qué enfermedad da vesículas en boca, manos y pies?|La enfermedad mano-pie-boca por enterovirus.",
    "Kawasaki ante fiebre prolongada|kawasaki|¿Qué no hay que olvidar ante fiebre prolongada con exantema?|La enfermedad de Kawasaki, por los aneurismas."),
];

export const EXANTEMAS_EXPEDIENTE: ExpedienteManual = {
  id: "exantemas",
  campaign: "exantemas",
  resumen:
    "Enfermedades con fiebre y exantema, casi siempre infecciosas y propias de la infancia: sarampión, rubéola, varicela, escarlatina, exantema súbito, eritema infeccioso, mano-pie-boca. El diagnóstico se apoya en el pródromo, la morfología y la progresión del exantema y los signos acompañantes. El sarampión y la rubéola se notifican de inmediato. La prevención depende de la vacunación con triple viral y contra la varicela.",
  relacionados: ["ira", "meningitis", "embarazo", "dengue", "anafilaxia"],
  oral: EXANTEMAS_ORAL,
  secciones: {
    definicion: s("nelson-exa sap-exa", [
      t("A", "Un exantema es una erupción cutánea generalizada de aparición aguda, en general acompañada de fiebre. Las enfermedades exantemáticas de la infancia son infecciones, sobre todo virales, cuyo signo principal es el exantema. Un enantema es la lesión equivalente en las mucosas, como las manchas de Koplik del sarampión."),
      q("A", "rexa-def-1", "conocimiento", 1, "¿Qué es un enantema?", "Una erupción en las mucosas, equivalente al exantema de la piel, como las manchas de Koplik.",
        "+Una erupción en las mucosas|Como las manchas de Koplik.",
        "-Una erupción solo en las palmas|No es la definición.",
        "-Una alergia alimentaria|No es la definición.",
        "-Un tipo de fiebre|No es la definición."),
    ]),

    clasificacion: s("nelson-exa argente-exa", [
      tab("A", "Por morfología", "Tipo|Ejemplos|Clave", [
        "Maculopapular morbiliforme|Sarampión, rubéola, exantema súbito, dengue|Manchas y pápulas que pueden confluir",
        "Micropapular escarlatiniforme|Escarlatina|Áspero como papel de lija",
        "Vesicular|Varicela, mano-pie-boca, herpes|Vesículas",
        "Petequial o purpúrico|Meningococcemia, dengue|No se borra al apretar: urgencia",
        "Eritema en encaje|Eritema infeccioso|Mejillas abofeteadas",
      ]),
      perla("A", "Un exantema petequial que no se borra al apretar, con fiebre y mal estado general, es una meningococcemia hasta que se demuestre lo contrario."),
      q("B", "rexa-cla-1", "diferencial", 2, "Un niño con fiebre tiene petequias que no se borran al apretar y está decaído. ¿Qué pensás primero?", "Meningococcemia: es una urgencia que requiere antibiótico inmediato.",
        "+Meningococcemia|Es una urgencia con antibiótico inmediato.",
        "-Una alergia leve|No con fiebre y mal estado.",
        "-Picaduras de mosquito|No explica el cuadro.",
        "-Varicela|Es vesicular."),
    ]),

    epidemiologia: s("msal-exa oms-exa", [
      t("A", "Con la vacunación, el sarampión y la rubéola se eliminaron de la circulación endémica en las Américas, pero hay casos importados y brotes cuando bajan las coberturas. La varicela disminuyó con la vacuna. La escarlatina tiene picos en edad escolar. El exantema súbito afecta casi a todos los lactantes antes de los dos años."),
      q("A", "rexa-epi-1", "integracion", 1, "¿Por qué reaparecen brotes de sarampión en países que lo habían eliminado?", "Por la caída de las coberturas de vacunación y los casos importados.",
        "+Por la caída de las coberturas y los casos importados|El virus es muy contagioso.",
        "-Porque el virus muta y la vacuna deja de servir|La vacuna sigue siendo eficaz.",
        "-Porque se transmite por el agua|Se transmite por el aire.",
        "-No hay brotes nunca|Hay brotes."),
    ]),

    etiologia: s("mandell-exa nelson-exa", [
      tab("A", "Agentes", "Enfermedad|Agente|Transmisión", [
        "Sarampión|Virus del sarampión (paramixovirus)|Aérea, muy contagiosa",
        "Rubéola|Virus de la rubéola|Gotas y transplacentaria",
        "Varicela|Virus varicela-zóster|Aérea y contacto",
        "Escarlatina|Estreptococo del grupo A|Gotas",
        "Exantema súbito|Herpesvirus 6 y 7|Saliva",
        "Eritema infeccioso|Parvovirus B19|Gotas y transplacentaria",
        "Mano-pie-boca|Enterovirus (coxsackie)|Fecal-oral y gotas",
      ]),
      q("B", "rexa-eti-1", "conocimiento", 2, "¿Qué agente causa el eritema infeccioso?", "El parvovirus B19, que causa la quinta enfermedad.",
        "+El parvovirus B19|Causa la quinta enfermedad.",
        "-El estreptococo del grupo A|Causa la escarlatina.",
        "-El herpesvirus 6|Causa el exantema súbito.",
        "-El virus de la rubéola|Causa la rubéola."),
    ]),

    factores: s("msal-exa sap-exa", [
      t("A", "Falta de vacunación o esquemas incompletos, viajes o contacto con viajeros de zonas con brotes, hacinamiento, guarderías y escuelas, desnutrición y déficit de vitamina A (sarampión grave), inmunosupresión (varicela grave), embarazo sin inmunidad para rubéola, varicela o parvovirus."),
      q("B", "rexa-fac-1", "clinica", 2, "¿Qué factor hace más grave el sarampión?", "La desnutrición con déficit de vitamina A, además de la edad muy temprana y la inmunosupresión.",
        "+La desnutrición con déficit de vitamina A|También la edad temprana y la inmunosupresión.",
        "-Tener el pelo largo|No tiene relación.",
        "-Haber recibido la vacuna|La vacuna protege.",
        "-Vivir en un lugar frío|No es el factor principal."),
    ]),

    anatomia: s("robbins-exa", [
      t("A", "La piel tiene epidermis, dermis con capilares y anexos. Los exantemas maculopapulares reflejan vasodilatación e inflamación de la dermis con poco compromiso de la epidermis; las vesículas, daño de los queratinocitos con líquido dentro de la epidermis; las petequias, extravasación de sangre por daño vascular. Por eso la petequia no se borra con la presión."),
      corr("B", "Capilares de la dermis", "Mantienen la sangre dentro del vaso", "Dañados por infección o toxinas (vasculitis, coagulopatía)", "Petequias y púrpura que no se borran al apretar"),
      q("B", "rexa-ana-1", "clinica", 2, "¿Por qué una petequia no se borra al apretarla y un eritema sí?", "Porque en la petequia la sangre salió del vaso a la dermis; en el eritema la sangre está dentro de vasos dilatados y se desplaza al apretar.",
        "+Porque en la petequia la sangre está fuera del vaso|En el eritema está dentro del vaso dilatado.",
        "-Porque la petequia es más superficial|No es la explicación.",
        "-Porque el eritema es una infección y la petequia no|No es la explicación.",
        "-Las dos se borran igual|La petequia no se borra."),
    ]),

    histologia: s("robbins-exa", [
      t("A", "Sarampión: células gigantes multinucleadas de Warthin-Finkeldey en tejidos linfoides y epitelio respiratorio. Varicela y herpes: vesículas intraepidérmicas con células gigantes multinucleadas e inclusiones intranucleares (citodiagnóstico de Tzanck). Parvovirus B19: inclusiones en los precursores eritroides de la médula, a los que infecta."),
      q("B", "rexa-his-1", "fisiopatologia", 2, "¿Por qué el parvovirus B19 puede producir una crisis aplásica en un niño con anemia hemolítica crónica?", "Porque infecta y destruye los precursores eritroides de la médula, y esos niños dependen de una producción muy alta de glóbulos rojos.",
        "+Porque destruye los precursores eritroides|Esos niños dependen de una producción alta.",
        "-Porque destruye las plaquetas|No es su blanco principal.",
        "-Porque produce sangrado digestivo|No es el mecanismo.",
        "-No produce crisis aplásica|La produce."),
    ]),

    fisiologia: s("nelson-exa", [
      t("A", "La inmunidad contra los virus exantemáticos es sobre todo celular y humoral: la primera infección o la vacuna dejan inmunidad duradera, por eso son enfermedades de la infancia. Los anticuerpos maternos protegen al lactante los primeros meses. El virus varicela-zóster queda latente en los ganglios sensitivos y puede reactivarse como herpes zóster."),
      q("B", "rexa-fis-1", "fisiopatologia", 2, "¿Por qué una persona que tuvo varicela puede tener herpes zóster años después?", "Porque el virus queda latente en los ganglios sensitivos y se reactiva cuando baja la inmunidad celular.",
        "+Porque el virus queda latente en los ganglios sensitivos|Se reactiva con menor inmunidad celular.",
        "-Porque se contagia de nuevo de varicela|El zóster es una reactivación.",
        "-Porque el zóster es una bacteria|Es el mismo virus.",
        "-No es posible|Es frecuente."),
    ]),

    bioquimica: s("goodman-den mandell-exa", [
      t("A", "El aciclovir es fosforilado primero por la timidina quinasa viral, por eso actúa sobre todo en las células infectadas por herpesvirus, y luego inhibe la ADN polimerasa viral. La aspirina en niños con infección viral, sobre todo varicela y gripe, se asocia al síndrome de Reye, con daño mitocondrial hepático y cerebral."),
      q("A", "rexa-bio-1", "terapeutica", 1, "¿Por qué no se da aspirina a un niño con varicela?", "Por el riesgo de síndrome de Reye, con daño hepático y encefalopatía.",
        "+Por el riesgo de síndrome de Reye|Daño hepático y encefalopatía.",
        "-Porque baja demasiado la fiebre|No es el motivo.",
        "-Porque produce más ampollas|No es el motivo.",
        "-Sí se puede dar|Está contraindicada."),
    ]),

    "fp-molecular": s("robbins-exa mandell-exa", [
      cad("A", "Sarampión: de la entrada al exantema", "Entrada|Por vía aérea a la mucosa respiratoria|Infecta macrófagos y células dendríticas.", "Viremia|Diseminación por los ganglios|Pródromo con tos, coriza y conjuntivitis.", "Respuesta celular|Linfocitos T contra los capilares de la piel infectados|Aparece el exantema.", "Inmunosupresión|Destrucción de linfocitos de memoria|Amnesia inmune por meses.", "Complicaciones|Neumonía, diarrea, encefalitis|Más graves con déficit de vitamina A."),
      q("C", "rexa-fpm-1", "fisiopatologia", 3, "¿Qué es la amnesia inmune del sarampión?", "La destrucción de linfocitos de memoria por el virus, que deja al niño más vulnerable a otras infecciones durante meses o años.",
        "+La pérdida de linfocitos de memoria por el virus|Aumenta otras infecciones por meses.",
        "-Una pérdida de la memoria de los hechos|No es neurológica.",
        "-Una reacción a la vacuna|Es efecto del virus.",
        "-No existe|Está descrita."),
    ]),

    "fp-sistemica": s("nelson-exa", [
      cad("A", "Lectura de un exantema", "Pródromo|Qué hubo antes|Tos y coriza en el sarampión; faringitis en la escarlatina.", "Relación con la fiebre|Exantema con fiebre o al caer la fiebre|Exantema súbito al caer la fiebre.", "Morfología|Maculopapular, vesicular, petequial|Orienta el grupo.", "Progresión|Dirección y tiempo|Sarampión de arriba hacia abajo.", "Signos asociados|Koplik, adenopatías, lengua aframbuesada|Afinan el diagnóstico."),
      q("B", "rexa-fps-1", "diagnostico", 2, "Un lactante tuvo tres días de fiebre alta y, al bajar la fiebre, aparece un exantema rosado y está bien. ¿Qué es lo más probable?", "Un exantema súbito por herpesvirus 6.",
        "+Exantema súbito por herpesvirus 6|El exantema aparece al caer la fiebre.",
        "-Sarampión|Tiene pródromo con tos y coriza y fiebre con el exantema.",
        "-Escarlatina|Es áspera y con faringitis.",
        "-Meningococcemia|El niño está bien y sin petequias."),
    ]),

    "anatomia-patologica": s("robbins-exa", [
      t("A", "Neumonía de células gigantes en el sarampión de los inmunosuprimidos, encefalitis posinfecciosa con desmielinización, panencefalitis esclerosante subaguda con inclusiones virales en neuronas. Varicela: vesículas intraepidérmicas; neumonía y encefalitis en casos graves. Rubéola congénita: cataratas, conducto arterioso persistente, sordera neurosensorial."),
      q("B", "rexa-ap-1", "integracion", 2, "¿Qué cardiopatía se asocia a la rubéola congénita?", "El conducto arterioso persistente y la estenosis de la arteria pulmonar.",
        "+El conducto arterioso persistente|También la estenosis pulmonar.",
        "-La miocardiopatía hipertrófica del adulto|No se asocia.",
        "-La enfermedad coronaria|No se asocia.",
        "-Ninguna|Se asocia al conducto arterioso."),
    ]),

    manifestaciones: s("nelson-exa argente-exa", [
      tab("A", "Claves clínicas", "Enfermedad|Pródromo y fiebre|Exantema|Signo clave", [
        "Sarampión|Fiebre alta, tos, coriza, conjuntivitis|Maculopapular, de la cara hacia abajo|Manchas de Koplik",
        "Rubéola|Leve|Rosado, rápido|Adenopatías retroauriculares y occipitales",
        "Varicela|Fiebre moderada|Vesicular, polimorfo, pruriginoso|Cielo estrellado",
        "Escarlatina|Fiebre y faringitis|Áspero, en pliegues|Lengua aframbuesada, líneas de Pastia",
        "Exantema súbito|Tres días de fiebre alta|Al caer la fiebre|Lactante en buen estado",
        "Eritema infeccioso|Escasa|En encaje en miembros|Mejillas abofeteadas",
        "Mano-pie-boca|Fiebre leve|Vesículas en manos y pies|Úlceras orales",
      ]),
      q("A", "rexa-man-1", "clinica", 1, "¿Qué signo es patognomónico del sarampión?", "Las manchas de Koplik, puntos blanquecinos en la mucosa yugal antes del exantema.",
        "+Las manchas de Koplik|Aparecen antes del exantema.",
        "-La lengua aframbuesada|Es de la escarlatina.",
        "-Las mejillas abofeteadas|Es del eritema infeccioso.",
        "-Las vesículas en las manos|Son de mano-pie-boca."),
    ]),

    semiologia: s("argente-exa nelson-exa", [
      t("A", "Ver el exantema con buena luz: distribución, morfología, si se borra con la presión (vitropresión), si es áspero o suave. Buscar enantema (Koplik, lengua, faringe, úlceras), adenopatías, conjuntivitis, hepatoesplenomegalia, signos meníngeos y estado general. Preguntar por vacunas, contactos, fármacos recientes y viajes."),
      q("A", "rexa-sem-1", "clinica", 1, "¿Qué maniobra simple distingue un eritema de una petequia?", "La vitropresión: apretar la lesión con un vidrio; el eritema se borra y la petequia no.",
        "+La vitropresión|El eritema se borra y la petequia no.",
        "-La percusión del tórax|No distingue lesiones de piel.",
        "-La prueba de Romberg|Es neurológica.",
        "-Medir la temperatura|No distingue las lesiones."),
    ]),

    diagnostico: s("msal-exa sap-exa", [
      cad("A", "Ante fiebre y exantema", "Gravedad|Estado general, petequias, signos meníngeos|Descartar meningococcemia.", "Lectura clínica|Pródromo, morfología, progresión, signos asociados|Orienta el agente.", "Vacunas y contactos|Esquema, viajes, brotes|Sospecha de sarampión o rubéola.", "Notificación|Caso sospechoso de sarampión o rubéola|Inmediata, con muestras.", "Estudios|Según la sospecha|Test rápido de estreptococo, serologías, PCR."),
      q("B", "rexa-dx-1", "diagnostico", 2, "¿Qué hacés ante un caso sospechoso de sarampión?", "Lo notifico de inmediato, aíslo al paciente, tomo muestras de sangre, orina e hisopado nasofaríngeo y comienzo el control de foco.",
        "+Notifico de inmediato, aíslo y tomo muestras|Y comienzo el control de foco.",
        "-Espero el resultado para notificar|La notificación es inmediata.",
        "-Lo mando a la escuela|Contagia a sus compañeros.",
        "-Indico antibióticos|No es bacteriano."),
    ], ["Definición de caso sospechoso y muestras según el Ministerio de Salud."]),

    criterios: s("msal-exa oms-exa", [
      t("A", "Caso sospechoso de sarampión o rubéola: fiebre y exantema en cualquier persona, o cuando el profesional sospecha la enfermedad. Se confirma por laboratorio (IgM, PCR) o por nexo epidemiológico. La escarlatina se confirma con test rápido o cultivo de fauces. La varicela y el exantema súbito suelen diagnosticarse por la clínica."),
      q("B", "rexa-cri-1", "diagnostico", 2, "¿Cuál es la definición de caso sospechoso de sarampión para la vigilancia?", "Toda persona con fiebre y exantema, o en la que el profesional sospeche sarampión.",
        "+Fiebre y exantema en cualquier persona|O sospecha del profesional.",
        "-Solo los niños vacunados|No es la definición.",
        "-Solo con manchas de Koplik confirmadas|Es más amplia.",
        "-Solo si murió|No es la definición."),
    ]),

    laboratorio: s("msal-exa", [
      t("A", "Sarampión y rubéola: IgM en suero, PCR en hisopado nasofaríngeo y orina, según el algoritmo de vigilancia. Escarlatina: test rápido de antígeno o cultivo de fauces. Varicela: PCR de vesícula en casos dudosos o graves. Parvovirus: IgM, PCR; hemograma con reticulocitos en crisis aplásica. Meningococcemia: hemocultivos, hemograma, coagulograma."),
      q("B", "rexa-lab-1", "diagnostico", 2, "¿Qué estudio confirma la escarlatina?", "El test rápido de antígeno estreptocócico o el cultivo de fauces.",
        "+Test rápido o cultivo de fauces|Confirman el estreptococo.",
        "-Una radiografía de tórax|No confirma.",
        "-Una ecografía abdominal|No confirma.",
        "-La IgM de sarampión|Es para otro agente."),
    ]),

    imagenes: s("nelson-exa", [
      t("A", "Las imágenes no se usan para el diagnóstico de los exantemas. Se piden ante complicaciones: radiografía de tórax en la neumonía del sarampión o la varicela, resonancia en la encefalitis, ecocardiograma en la enfermedad de Kawasaki por los aneurismas coronarios, ecografía fetal en la infección por parvovirus o rubéola en el embarazo."),
      q("B", "rexa-img-1", "integracion", 2, "¿Qué estudio se pide en la enfermedad de Kawasaki?", "Un ecocardiograma, para buscar aneurismas de las arterias coronarias.",
        "+Un ecocardiograma|Busca aneurismas coronarios.",
        "-Una radiografía de cráneo|No es el estudio.",
        "-Una densitometría|No es el estudio.",
        "-Ninguno|Se pide ecocardiograma."),
    ]),

    diferenciales: s("nelson-exa argente-exa", [
      t("A", "Exantemas infecciosos: virales (sarampión, rubéola, dengue, enterovirus, herpesvirus, Epstein-Barr), bacterianos (escarlatina, meningococcemia, síndrome de shock tóxico, sífilis secundaria). No infecciosos: reacciones a fármacos (incluido el rash por amoxicilina en la mononucleosis), urticaria, enfermedad de Kawasaki, síndrome de Stevens-Johnson."),
      q("B", "rexa-dif-1", "diferencial", 2, "Un niño con fiebre de cinco días, conjuntivitis sin secreción, labios rojos, exantema y edema de manos. ¿Qué pensás?", "Enfermedad de Kawasaki: hay que tratarla con inmunoglobulina para prevenir los aneurismas coronarios.",
        "+Enfermedad de Kawasaki|Se trata con inmunoglobulina.",
        "-Varicela|No tiene vesículas.",
        "-Escarlatina simple|No explica la conjuntivitis y el edema de manos.",
        "-Resfrío común|No explica el cuadro."),
      q("B", "rexa-dif-2", "diferencial", 2, "Un adolescente con faringitis recibe amoxicilina y aparece un exantema maculopapular generalizado. ¿Qué sospechás?", "Una mononucleosis por Epstein-Barr, en la que la amoxicilina produce un exantema característico.",
        "+Mononucleosis por Epstein-Barr|La amoxicilina produce un exantema característico.",
        "-Sarampión siempre|Es menos probable.",
        "-Varicela|No es vesicular.",
        "-Una quemadura|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("sap-exa msal-exa", [
      t("A", "Hidratación, antitérmicos físicos y paracetamol, uñas cortas e higiene en la varicela, aislamiento respiratorio en el sarampión y la varicela, no concurrir a la escuela durante el período de contagio, alimentación adecuada, educación sobre los signos de alarma (dificultad para respirar, somnolencia, petequias, convulsiones)."),
      q("A", "rexa-tnf-1", "clinica", 1, "¿Cuándo puede volver a la escuela un niño con varicela?", "Cuando todas las lesiones están en costra.",
        "+Cuando todas las lesiones están en costra|Hasta entonces contagia.",
        "-Al día siguiente del primer granito|Todavía contagia.",
        "-Cuando desaparecen todas las marcas|No hace falta esperar tanto.",
        "-Nunca más|Vuelve cuando deja de contagiar."),
    ], ["Períodos de aislamiento según la guía vigente."]),

    "tto-farmacologico": s("sap-exa mandell-exa", [
      tab("A", "Tratamiento (orientativo)", "Situación|Conducta|Notas", [
        "Sarampión|Vitamina A y sostén|Tratar complicaciones",
        "Varicela en niño sano|Sintomático; sin aspirina|Antihistamínicos para el prurito",
        "Varicela en grupos de riesgo|Aciclovir|Inmunosuprimidos, adolescentes, adultos",
        "Escarlatina|Amoxicilina por diez días|Previene la fiebre reumática",
        "Meningococcemia|Ceftriaxona inmediata|Antes de cualquier estudio",
        "Kawasaki|Inmunoglobulina y aspirina|Excepción a la regla de la aspirina",
      ]),
      far("A", "vitamina-a"),
      far("A", "aciclovir"),
      far("A", "amoxicilina"),
      far("B", "antihistaminicos"),
      far("C", "ceftriaxona"),
      q("A", "rexa-tf-1", "terapeutica", 1, "¿Qué se indica a todo niño con sarampión?", "Vitamina A, porque reduce la mortalidad y las complicaciones.",
        "+Vitamina A|Reduce la mortalidad y las complicaciones.",
        "-Amoxicilina de rutina|No es bacteriano.",
        "-Aspirina|Está contraindicada en niños con virosis.",
        "-Corticoides|No están indicados."),
      q("B", "rexa-tf-2", "terapeutica", 2, "¿Por qué se trata la escarlatina con antibiótico si se cura sola?", "Para prevenir la fiebre reumática y las complicaciones supurativas, y cortar el contagio.",
        "+Para prevenir la fiebre reumática y cortar el contagio|También las complicaciones supurativas.",
        "-Para bajar la fiebre más rápido solamente|No es el motivo principal.",
        "-No se trata|Se trata con amoxicilina.",
        "-Para prevenir la varicela|No tiene relación."),
      q("C", "rexa-tf-3", "terapeutica", 3, "Un niño con leucemia en quimioterapia tiene varicela. ¿Qué hacés?", "Lo interno e indico aciclovir endovenoso, por el riesgo de varicela grave y diseminada.",
        "+Aciclovir endovenoso con internación|Riesgo de varicela grave y diseminada.",
        "-Solo antihistamínicos|No alcanza en un inmunosuprimido.",
        "-Aspirina|Está contraindicada.",
        "-Esperar a que se cure sola|Riesgo de diseminación."),
    ], ["Dosis y duración según la guía vigente."]),

    mecanismos: s("goodman-den mandell-exa", [
      t("A", "Vitamina A: restituye las reservas consumidas por el sarampión y protege los epitelios. Aciclovir: fosforilado por la timidina quinasa viral, inhibe la ADN polimerasa de los herpesvirus. Amoxicilina: betalactámico que inhibe la síntesis de la pared del estreptococo. Inmunoglobulina en el Kawasaki: modula la inflamación y reduce los aneurismas."),
      q("B", "rexa-mec-1", "terapeutica", 2, "¿Por qué el aciclovir actúa sobre todo en las células infectadas?", "Porque necesita ser fosforilado primero por la timidina quinasa del virus.",
        "+Porque lo activa la timidina quinasa viral|Actúa en las células infectadas.",
        "-Porque destruye la membrana de todas las células|No es selectivo así.",
        "-Porque es un antibiótico|Es un antiviral.",
        "-No actúa sobre células infectadas|Actúa sobre ellas."),
    ]),

    indicaciones: s("sap-exa msal-exa", [
      t("A", "Vacuna triple viral en el calendario y en el control de foco; vacuna contra la varicela en el calendario y como profilaxis posexposición en los primeros días; inmunoglobulina específica contra la varicela en inmunosuprimidos, embarazadas sin inmunidad y recién nacidos expuestos; aciclovir en grupos de riesgo; amoxicilina en la escarlatina."),
      q("B", "rexa-ind-1", "terapeutica", 2, "Una embarazada sin inmunidad para varicela tuvo contacto con un caso. ¿Qué le indicás?", "Inmunoglobulina específica contra la varicela, porque la vacuna está contraindicada en el embarazo.",
        "+Inmunoglobulina específica contra la varicela|La vacuna está contraindicada en el embarazo.",
        "-La vacuna contra la varicela|Está contraindicada en el embarazo.",
        "-Nada|Tiene riesgo de varicela grave.",
        "-Aspirina|No previene la varicela."),
    ], ["Plazos e indicaciones según la recomendación vigente."]),

    adversos: s("goodman-den", [
      t("A", "Vitamina A en dosis altas: náuseas, cefalea, fontanela abombada transitoria. Aciclovir: nefrotoxicidad por cristales si no se hidrata, flebitis, neurotoxicidad en dosis altas. Amoxicilina: diarrea, rash (exantema en la mononucleosis), alergia. Vacunas a virus vivos: fiebre y exantema leve días después; contraindicadas en el embarazo y la inmunosupresión grave."),
      q("B", "rexa-adv-1", "terapeutica", 2, "¿Qué precaución se toma al dar aciclovir endovenoso?", "Hidratar bien y ajustar por la función renal, porque puede formar cristales en el riñón.",
        "+Hidratar bien y ajustar por función renal|Puede formar cristales en el riñón.",
        "-Darlo en bolo rápido|Aumenta la toxicidad.",
        "-Restringir los líquidos|Aumenta el riesgo renal.",
        "-Ninguna|Tiene riesgo renal."),
    ]),

    "comp-agudas": s("nelson-exa mandell-exa", [
      t("A", "Sarampión: neumonía, otitis, laringitis, diarrea, encefalitis. Varicela: sobreinfección bacteriana de piel (incluida la fascitis necrotizante por estreptococo), neumonía, ataxia cerebelosa, encefalitis. Escarlatina: absceso periamigdalino, otitis. Parvovirus: crisis aplásica. Kawasaki: aneurismas coronarios. Meningococcemia: shock y coagulación intravascular."),
      q("B", "rexa-ca-1", "clinica", 2, "Un niño con varicela tiene una lesión que se vuelve roja, caliente, dolorosa y se extiende rápido, con fiebre que vuelve. ¿Qué pensás?", "En una sobreinfección bacteriana grave, como celulitis o fascitis necrotizante por estreptococo: requiere antibiótico y evaluación urgente.",
        "+Sobreinfección bacteriana grave|Requiere antibiótico y evaluación urgente.",
        "-Evolución normal de la varicela|No es lo esperable.",
        "-Una alergia al antihistamínico|No explica el cuadro.",
        "-Una nueva varicela|No explica el cuadro."),
    ]),

    "comp-cronicas": s("robbins-exa nelson-exa", [
      t("A", "Panencefalitis esclerosante subaguda años después del sarampión, síndrome de rubéola congénita, varicela congénita con cicatrices y malformaciones de miembros, herpes zóster años después de la varicela, hidropesía fetal por parvovirus, cicatrices de la varicela, cardiopatía reumática después de faringitis estreptocócicas no tratadas."),
      q("B", "rexa-cc-1", "integracion", 2, "¿Qué complicación tardía puede aparecer años después de un sarampión?", "La panencefalitis esclerosante subaguda, una enfermedad neurológica progresiva y fatal.",
        "+La panencefalitis esclerosante subaguda|Es progresiva y fatal.",
        "-La diabetes tipo 1 siempre|No es una complicación típica.",
        "-La miopía|No tiene relación.",
        "-Ninguna|Existe esa complicación."),
    ]),

    pronostico: s("oms-exa nelson-exa", [
      t("A", "La mayoría de los exantemas virales de la infancia se curan sin secuelas. El sarampión tiene mortalidad apreciable en desnutridos y lactantes. La varicela es grave en adultos, embarazadas e inmunosuprimidos. La meningococcemia y el Kawasaki no tratado tienen el peor pronóstico del grupo si se demora el tratamiento."),
      q("A", "rexa-pro-1", "clinica", 1, "¿En quién es más grave la varicela?", "En adultos, embarazadas e inmunosuprimidos.",
        "+En adultos, embarazadas e inmunosuprimidos|Tienen más complicaciones graves.",
        "-En niños sanos de cinco años|Suele ser leve.",
        "-En quienes tuvieron sarampión|No es el factor.",
        "-En todos igual|El riesgo varía."),
    ]),

    prevencion: s("msal-exa oms-exa", [
      t("A", "Vacuna triple viral (sarampión, rubéola, paperas) en el calendario, con refuerzo; vacuna contra la varicela; control de foco con vacunación de contactos ante un caso de sarampión; aislamiento de los casos; verificación del esquema en viajeros; vacunación de mujeres en edad fértil sin inmunidad antes del embarazo; profilaxis de contactos en la meningococcemia."),
      q("A", "rexa-pre-1", "integracion", 1, "¿Qué medida evitó la circulación endémica del sarampión y la rubéola?", "La vacunación con triple viral con coberturas altas.",
        "+La vacunación con triple viral con coberturas altas|Sostiene la eliminación.",
        "-Los antibióticos preventivos|No previenen virus.",
        "-El uso de barbijo todo el año|No es la medida central.",
        "-Lavar la ropa con lavandina|No es la medida central."),
    ], ["Edades y refuerzos del calendario nacional vigente."]),

    seguimiento: s("sap-exa", [
      t("A", "Control según la enfermedad: en el sarampión, vigilancia de complicaciones respiratorias y neurológicas; en la varicela, de la sobreinfección; en la escarlatina, completar el antibiótico; en el Kawasaki, ecocardiogramas seriados. Revisar y completar el calendario de vacunas en cada consulta."),
      q("A", "rexa-seg-1", "integracion", 1, "¿Qué revisás en cada consulta de un niño, aunque consulte por otra cosa?", "El calendario de vacunas, para completarlo.",
        "+El calendario de vacunas|Para completarlo.",
        "-Su talla de calzado|No es prioridad sanitaria.",
        "-Su color favorito|No tiene relación.",
        "-Nada más que el motivo de consulta|Es una oportunidad de prevención."),
    ]),

    comunitaria: s("msal-exa oms-exa", [
      t("A", "El sarampión y la rubéola son enfermedades de notificación inmediata y en eliminación: cada caso sospechoso activa la vigilancia y el control de foco. Las coberturas de vacunación altas protegen a quienes no pueden vacunarse (lactantes, inmunosuprimidos, embarazadas). Las escuelas y los jardines son claves para el control de brotes."),
      q("A", "rexa-com-1", "integracion", 1, "¿Cómo protege la vacunación a los lactantes que todavía no pueden recibir la triple viral?", "Por la inmunidad de rebaño: si casi todos están vacunados, el virus no circula.",
        "+Por la inmunidad de rebaño|Si casi todos están vacunados, el virus no circula.",
        "-Porque la vacuna se contagia|No se contagia.",
        "-No los protege|Los protege de forma indirecta.",
        "-Porque los lactantes no se enferman nunca|Se enferman."),
    ]),

    integracion: s("nelson-exa williams-vih", [
      tab("A", "Exantemas en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Rubéola, varicela y parvovirus en el embarazo",
        "Infectología|Meningococcemia como urgencia; notificación",
        "Cardiología|Kawasaki y aneurismas coronarios; fiebre reumática",
        "Hematología|Crisis aplásica por parvovirus",
        "Dermatología|Reacciones a fármacos y Stevens-Johnson",
      ]),
      q("B", "rexa-int-1", "integracion", 2, "Una embarazada tiene contacto con un niño con eritema infeccioso. ¿Qué riesgo tiene el feto?", "Anemia fetal grave con hidropesía, porque el parvovirus B19 infecta los precursores eritroides; se controla con serología y ecografía.",
        "+Anemia fetal con hidropesía|Se controla con serología y ecografía.",
        "-Ninguno|Puede haber anemia fetal.",
        "-Cataratas siempre|Es de la rubéola.",
        "-Varicela congénita|Es otro virus."),
    ]),

    casos: s("msal-exa sap-exa", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Bautista, 3 años, sin vacunas, volvió de un viaje; tiene fiebre alta, tos, coriza, conjuntivitis y un exantema que empezó en la cara. ¿Qué hacés?", "Sospecho sarampión: notifico de inmediato, aíslo, tomo muestras de sangre, orina e hisopado, indico vitamina A, vigilo complicaciones y se hace control de foco con vacunación de los contactos."),
      trib("B", "Caso 2 (ficticio). Emma, 6 años, fiebre, dolor de garganta, lengua aframbuesada y un exantema áspero en pliegues. ¿Qué hacés?", "Sospecho escarlatina: test rápido o cultivo de fauces y amoxicilina por diez días para prevenir la fiebre reumática; vuelve a la escuela tras 24 horas de tratamiento."),
      trib("C", "Caso 3 (ficticio). Tomás, 14 años, con varicela de dos días. ¿Qué indicás?", "Por ser adolescente le indico aciclovir oral, paracetamol (nunca aspirina), antihistamínicos, uñas cortas, aislamiento hasta la costra y vigilancia de sobreinfección y neumonía."),
    ]),

    preguntas: s("nelson-exa robbins-exa", [
      trib("B", "¿Por qué se da vitamina A en el sarampión?", "Porque el sarampión consume las reservas y su déficit empeora el daño de los epitelios; la suplementación reduce la mortalidad y las complicaciones."),
      trib("B", "¿Por qué la meningococcemia es una urgencia que no espera estudios?", "Porque progresa en horas a shock y coagulación intravascular; el antibiótico inmediato salva vidas."),
      trib("C", "¿Por qué en el Kawasaki sí se usa aspirina en niños?", "Porque el beneficio antiinflamatorio y antiagregante para prevenir la trombosis coronaria supera el riesgo, bajo control médico."),
      trib("C", "¿Por qué el exantema del sarampión aparece con la respuesta inmune?", "Porque lo producen los linfocitos T que atacan las células infectadas de los capilares de la piel."),
    ]),

    bibliografia: s("msal-exa oms-exa sap-exa nelson-exa mandell-exa robbins-exa argente-exa", [
      t("A", "El manejo sigue las normas nacionales de vigilancia y vacunación, las recomendaciones de la OMS sobre sarampión, los consensos de la Sociedad Argentina de Pediatría y los tratados de pediatría, infectología, patología y semiología. Los esquemas y las dosis se cotejan con la edición vigente."),
    ]),
  },
};
