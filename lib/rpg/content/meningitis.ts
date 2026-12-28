import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de meningitis bacteriana y meningoencefalitis. Esquemas, dosis, quimioprofilaxis y vacunas en "verificar".
 */

export const FARMACOS_MENINGITIS: Record<string, Farmaco> = {
  vancomicina: {
    id: "vancomicina",
    nombre: "Vancomicina",
    grupo: "Glucopéptidos",
    diana: "Extremo D-alanil-D-alanina de los precursores de la pared bacteriana de las bacterias grampositivas.",
    mecanismo: "Se une al extremo D-alanil-D-alanina de los precursores del peptidoglucano e impide que se incorporen a la pared: la bacteria grampositiva no puede construir su pared. Es una molécula grande que no atraviesa la membrana externa de los gramnegativos.",
    efectos: "Bactericida lenta frente a grampositivos, incluidos Staphylococcus aureus resistente a meticilina y neumococo resistente a cefalosporinas. Llega al líquido cefalorraquídeo cuando las meninges están inflamadas.",
    indicaciones: "Tratamiento empírico de la meningitis bacteriana junto con una cefalosporina de tercera generación, donde hay neumococo con sensibilidad disminuida; infecciones por Staphylococcus aureus resistente a meticilina; colitis por Clostridioides difficile por vía oral.",
    contraindicaciones: "Alergia a la vancomicina. Precaución en insuficiencia renal y con otros nefrotóxicos u ototóxicos.",
    adversos: "Reacción por infusión rápida con rubor y prurito (por liberación de histamina, no es alergia verdadera), nefrotoxicidad, ototoxicidad, flebitis, neutropenia con uso prolongado.",
    interacciones: "Aminoglucósidos, piperacilina-tazobactam, contraste iodado, antiinflamatorios y diuréticos de asa suman nefrotoxicidad u ototoxicidad.",
    eleccion: "Se agrega en la meningitis empírica para cubrir neumococo resistente a cefalosporinas; se ajusta con niveles en sangre y se suspende si el germen es sensible.",
    fuentes: ["goodman-men", "sadi-men", "mandell-men"],
    verificar: ["Dosis, monitoreo de niveles y criterios para suspenderla según la guía vigente."],
  },
  dexametasona: {
    id: "dexametasona",
    nombre: "Dexametasona",
    grupo: "Glucocorticoides de acción prolongada",
    diana: "Receptor de glucocorticoides de las células inflamatorias y del endotelio.",
    mecanismo: "Apaga la transcripción de citoquinas inflamatorias como el factor de necrosis tumoral y la interleuquina 1. En la meningitis bacteriana, al darse antes o junto con el antibiótico, reduce la inflamación que provoca la lisis bacteriana, y con eso el edema cerebral y el daño del oído interno.",
    efectos: "En la meningitis neumocócica del adulto reduce la mortalidad y las secuelas neurológicas; en la meningitis por Haemophilus influenzae del niño reduce la sordera.",
    indicaciones: "Meningitis bacteriana sospechada en adultos y niños, antes o junto con la primera dosis de antibiótico, en los contextos que indique la guía. Edema cerebral por tumores, crisis de asma y otras enfermedades inflamatorias.",
    contraindicaciones: "Si el antibiótico ya se dio hace horas pierde el beneficio. Precaución en shock séptico, diabetes descompensada e infecciones micóticas.",
    adversos: "Hiperglucemia, sangrado digestivo, insomnio, agitación. Puede reducir la llegada de la vancomicina al líquido cefalorraquídeo al bajar la inflamación de las meninges.",
    interacciones: "Inductores enzimáticos como la rifampicina y la fenitoína reducen su efecto. Con antiinflamatorios aumenta el riesgo de úlcera.",
    eleccion: "Se elige por su efecto sobre la inflamación que causa el daño; el momento importa: tiene que darse antes o con el antibiótico, no horas después.",
    fuentes: ["goodman-men", "sadi-men", "mandell-men"],
    verificar: ["Dosis, duración y cuándo suspenderla según el germen en la guía vigente."],
  },
  aciclovir: {
    id: "aciclovir",
    nombre: "Aciclovir",
    grupo: "Antivirales: análogos de nucleósidos",
    diana: "ADN polimerasa de los virus herpes simple y varicela zóster.",
    mecanismo: "La timidina quinasa viral lo fosforila solo en las células infectadas, y después las enzimas celulares lo convierten en trifosfato. El trifosfato inhibe la ADN polimerasa viral y termina la cadena de ADN. Por eso actúa sobre todo en las células infectadas.",
    efectos: "Frena la replicación del virus herpes simple y varicela zóster. En la encefalitis herpética reduce mucho la mortalidad y las secuelas si se da temprano.",
    indicaciones: "Sospecha de encefalitis herpética (fiebre, confusión, alteración de la conducta, convulsiones o lesión temporal), herpes neonatal, varicela grave o en inmunosuprimidos, herpes zóster.",
    contraindicaciones: "Alergia al fármaco. Ajuste en insuficiencia renal.",
    adversos: "Nefrotoxicidad por cristales en el túbulo si el paciente está deshidratado o la infusión es rápida, neurotoxicidad con confusión y temblor en insuficiencia renal, flebitis.",
    interacciones: "Otros nefrotóxicos suman daño renal. Se hidrata al paciente durante la infusión.",
    eleccion: "Se empieza empíricamente ante la sospecha de encefalitis, sin esperar la PCR del líquido cefalorraquídeo, porque la demora empeora el pronóstico.",
    fuentes: ["goodman-men", "mandell-men"],
    verificar: ["Dosis, ajuste renal y duración según la guía vigente."],
  },
};

export const MENINGITIS_ORAL: PreguntaOral[] = [
  oral("rmen-or-sind", 1, "manifestaciones", "¿Cómo reconoce una meningitis bacteriana?",
    "Por la combinación de fiebre, cefalea intensa, rigidez de nuca y alteración del estado mental; no siempre están las cuatro, pero casi todos tienen al menos dos. Busco los signos meníngeos de Kernig y Brudzinski, y la púrpura o petequias que sugieren meningococo. En el lactante la presentación es inespecífica: fiebre, irritabilidad, rechazo del alimento, fontanela abombada, convulsiones.",
    "rmen-or-fp",
    "Fiebre, cefalea, rigidez de nuca y alteración mental|fiebre;rigidez de nuca;estado mental|¿Qué buscás?|Fiebre, cefalea, rigidez de nuca y alteración del estado mental.",
    "Kernig, Brudzinski y púrpura|kernig;brudzinski;purpura|¿Qué signos al examen?|Signos de Kernig y Brudzinski, y la púrpura que sugiere meningococo.",
    "En el lactante es inespecífica|lactante;fontanela|¿Y en el lactante?|Inespecífica: fiebre, irritabilidad, rechazo del alimento, fontanela abombada."),
  oral("rmen-or-fp", 2, "fp-molecular", "¿Cómo daña el cerebro una meningitis bacteriana?",
    "La bacteria coloniza la nasofaringe, invade la sangre y atraviesa la barrera hematoencefálica. En el líquido cefalorraquídeo hay pocas defensas y se multiplica. El daño lo hace sobre todo la respuesta inflamatoria: los componentes de la pared liberados, más aún cuando el antibiótico lisa la bacteria, activan citoquinas que aumentan la permeabilidad de la barrera, producen edema cerebral, vasculitis e hipertensión endocraneana. Por eso se usa dexametasona antes o con el antibiótico.",
    "rmen-or-empirico",
    "Colonización, bacteriemia y paso de la barrera|nasofaringe;barrera hematoencefalica|¿Cómo llega la bacteria?|Coloniza la nasofaringe, pasa a la sangre y atraviesa la barrera hematoencefálica.",
    "El daño es por la inflamación|inflamatoria;citoquinas|¿Qué produce el daño?|La respuesta inflamatoria con citoquinas, más que la bacteria misma.",
    "Edema cerebral e hipertensión endocraneana|edema cerebral;hipertension endocraneana|¿Qué consecuencias tiene?|Edema cerebral, vasculitis e hipertensión endocraneana.",
    "Dexametasona antes o con el antibiótico|dexametasona|¿Cómo se frena esa inflamación?|Con dexametasona antes o junto con la primera dosis de antibiótico."),
  oral("rmen-or-empirico", 1, "tto-farmacologico", "¿Cuál es el tratamiento empírico de una meningitis bacteriana en un adulto?",
    "Es una emergencia: el antibiótico va en la primera hora. Tomo hemocultivos y, si no hay que demorarla, la punción lumbar; pero si hace falta una tomografía antes, no espero: doy el antibiótico primero. En el adulto uso una cefalosporina de tercera generación como ceftriaxona más vancomicina, y agrego ampicilina si es mayor, inmunosuprimido o embarazada, por Listeria. La dexametasona va antes o con la primera dosis.",
    "rmen-or-tc",
    "Antibiótico en la primera hora|primera hora;antibiotico|¿Cuándo das el antibiótico?|En la primera hora, sin esperar estudios que demoren.",
    "Ceftriaxona más vancomicina|ceftriaxona;vancomicina|¿Qué esquema?|Ceftriaxona más vancomicina en el adulto.",
    "Ampicilina por Listeria en mayores o inmunosuprimidos|ampicilina;listeria|¿Cuándo agregás ampicilina?|En mayores, inmunosuprimidos o embarazadas, por Listeria.",
    "Dexametasona con la primera dosis|dexametasona|¿Qué agregás con el antibiótico?|Dexametasona antes o con la primera dosis."),
  oral("rmen-or-tc", 2, "imagenes", "¿Cuándo pide una tomografía antes de la punción lumbar?",
    "Cuando hay riesgo de que la punción produzca una herniación por una masa o edema: déficit neurológico focal, convulsiones recientes, edema de papila, deterioro importante de la conciencia o inmunosupresión. En esos casos tomo hemocultivos, doy dexametasona y antibiótico primero, y hago la tomografía después. Sin esos datos, punzo directamente.",
    null,
    "Déficit focal, convulsiones o edema de papila|deficit neurologico focal;convulsiones;edema de papila|¿Qué datos te hacen pedir tomografía?|Déficit focal, convulsiones recientes, edema de papila o coma.",
    "Riesgo de herniación|herniacion|¿Por qué la pedís antes?|Por el riesgo de herniación si hay una masa o edema.",
    "Antibiótico antes de la tomografía|antibiotico primero|¿Esperás la tomografía para tratar?|No: hemocultivos, dexametasona y antibiótico primero."),
  oral("rmen-or-lcr", 2, "laboratorio", "¿Cómo diferencia en el líquido cefalorraquídeo una meningitis bacteriana de una viral?",
    "En la bacteriana el líquido es turbio, con presión alta, muchos neutrófilos, proteínas muy altas y glucosa baja, con una relación entre glucosa del líquido y de la sangre disminuida, y el Gram puede mostrar el germen. En la viral el líquido es claro, con linfocitos, proteínas normales o algo altas y glucosa normal. La tuberculosa y la micótica dan linfocitos con glucosa baja y proteínas muy altas.",
    null,
    "Bacteriana: neutrófilos, proteínas altas y glucosa baja|neutrofilos;glucosa baja|¿Cómo es la bacteriana?|Turbia, con neutrófilos, proteínas altas y glucosa baja.",
    "Viral: linfocitos y glucosa normal|linfocitos;glucosa normal|¿Y la viral?|Clara, con linfocitos, proteínas casi normales y glucosa normal.",
    "Tuberculosa: linfocitos con glucosa baja|tuberculosa|¿Cuál confunde?|La tuberculosa y la micótica: linfocitos con glucosa baja."),
  oral("rmen-or-meningo", 2, "comp-agudas", "¿Qué tiene de particular la enfermedad meningocócica?",
    "Neisseria meningitidis puede dar meningitis y también sepsis fulminante con púrpura que progresa en horas, coagulación intravascular diseminada y shock, a veces con hemorragia suprarrenal, que es el síndrome de Waterhouse-Friderichsen. Ante fiebre con petequias que no desaparecen a la presión doy antibiótico de inmediato. Es de notificación obligatoria y los contactos cercanos reciben quimioprofilaxis.",
    "rmen-or-contactos",
    "Sepsis fulminante con púrpura|sepsis;purpura|¿Qué cuadro grave da?|Sepsis fulminante con púrpura que progresa en horas.",
    "Coagulación intravascular y hemorragia suprarrenal|coagulacion intravascular;suprarrenal|¿Qué complicaciones?|Coagulación intravascular diseminada y hemorragia suprarrenal.",
    "Antibiótico inmediato ante petequias con fiebre|petequias;inmediato|¿Qué hacés ante fiebre con petequias?|Doy antibiótico de inmediato, sin esperar estudios."),
  oral("rmen-or-contactos", 2, "comunitaria", "¿Qué hace con los contactos de un caso de meningitis meningocócica?",
    "La notifico de inmediato a epidemiología, porque es de notificación obligatoria. Indico quimioprofilaxis a los contactos cercanos, como los convivientes, quienes compartieron dormitorio y quienes estuvieron expuestos a secreciones respiratorias sin protección, idealmente en las primeras 24 horas, con rifampicina, ceftriaxona o ciprofloxacina según el caso. No se indica a todo el hospital ni a contactos casuales. Reviso además la vacunación.",
    null,
    "Notificación obligatoria|notific|¿Qué hacés primero?|Notificar a epidemiología, porque es de notificación obligatoria.",
    "Quimioprofilaxis a contactos cercanos|quimioprofilaxis;contactos cercanos|¿A quién das profilaxis?|A los contactos cercanos, como convivientes y expuestos a secreciones.",
    "No a contactos casuales|casuales|¿A todo el hospital?|No: a los contactos casuales no se les indica."),
  oral("rmen-or-hsv", 3, "diferenciales", "¿Cuándo sospecha una encefalitis herpética y qué hace?",
    "La sospecho ante fiebre con alteración de la conducta o de la conciencia, confusión, convulsiones o signos focales, sobre todo del lóbulo temporal. El líquido cefalorraquídeo suele tener linfocitos con glóbulos rojos y glucosa normal, y la resonancia muestra lesión temporal. Empiezo aciclovir endovenoso de inmediato ante la sospecha, sin esperar la PCR del virus herpes simple en el líquido, que confirma.",
    null,
    "Fiebre con alteración de la conducta y convulsiones|conducta;convulsiones|¿Qué clínica la sugiere?|Fiebre con alteración de la conducta, confusión o convulsiones.",
    "Lesión temporal en la resonancia|temporal;resonancia|¿Qué muestra la imagen?|Una lesión del lóbulo temporal en la resonancia.",
    "Aciclovir inmediato sin esperar la PCR|aciclovir;pcr|¿Cuándo empezás el tratamiento?|Aciclovir endovenoso apenas se sospecha, sin esperar la PCR."),
];

export const MENINGITIS_EXPEDIENTE: ExpedienteManual = {
  id: "meningitis",
  campaign: "meningitis",
  resumen:
    "Inflamación de las meninges, la bacteriana es una emergencia: fiebre, cefalea, rigidez de nuca y alteración mental. El antibiótico va en la primera hora, con dexametasona antes o junto con la primera dosis. La tomografía no debe demorarlo. El líquido cefalorraquídeo orienta la causa. El meningococo obliga a notificar y a dar quimioprofilaxis a los contactos cercanos.",
  relacionados: ["sepsis", "vih", "tbc", "epilepsia", "traumatismo-craneo"],
  oral: MENINGITIS_ORAL,
  secciones: {
    definicion: s("mandell-men harrison-men", [
      t("A", "La meningitis es la inflamación de las leptomeninges (aracnoides y piamadre) y del líquido cefalorraquídeo del espacio subaracnoideo. Puede ser bacteriana, viral (la más frecuente y en general benigna), tuberculosa, micótica o no infecciosa. La encefalitis es la inflamación del parénquima cerebral, con alteración de la conducta, la conciencia o signos focales; cuando se combinan se habla de meningoencefalitis."),
      q("A", "rmen-def-1", "conocimiento", 1, "¿Qué diferencia a la encefalitis de la meningitis?", "En la encefalitis se inflama el parénquima cerebral: hay alteración de la conducta, la conciencia, convulsiones o signos focales.",
        "+En la encefalitis se afecta el parénquima, con alteración de conducta o signos focales|La meningitis afecta las meninges.",
        "-La encefalitis nunca da fiebre|Suele dar fiebre.",
        "-La meningitis siempre es viral|Puede ser bacteriana.",
        "-Son lo mismo|Afectan estructuras distintas."),
    ]),

    clasificacion: s("mandell-men", [
      tab("A", "Tipos de meningitis", "Tipo|Causas|Evolución", [
        "Bacteriana aguda|Neumococo, meningococo, Haemophilus, Listeria, estreptococo del grupo B|Horas; emergencia",
        "Viral (aséptica)|Enterovirus, herpes, arbovirus, VIH agudo|Benigna en general",
        "Tuberculosa|Mycobacterium tuberculosis|Subaguda, semanas; base del cráneo",
        "Micótica|Criptococo en inmunosuprimidos|Subaguda, con hipertensión endocraneana",
        "No infecciosa|Fármacos, cáncer, enfermedades autoinmunes|Variable",
      ]),
      q("B", "rmen-cla-1", "diferencial", 2, "Paciente con VIH avanzado, cefalea de semanas y presión de apertura muy alta. ¿Qué meningitis sospechás?", "Meningitis criptocócica: se busca el antígeno de criptococo y se trata la hipertensión endocraneana.",
        "+Meningitis criptocócica|Típica del VIH avanzado.",
        "-Meningitis viral benigna|No explica el cuadro subagudo con presión alta.",
        "-Migraña|Hay que descartar la infección.",
        "-Meningitis meningocócica|Es aguda, de horas."),
    ]),

    epidemiologia: s("msal-men mandell-men", [
      t("A", "La meningitis bacteriana es menos frecuente desde la vacunación contra Haemophilus influenzae tipo b, neumococo y meningococo, pero sigue siendo grave. Es más frecuente en los menores de un año, los adolescentes (meningococo) y los mayores. La viral es la más frecuente en general. En la Argentina las meningoencefalitis son de notificación obligatoria."),
      q("A", "rmen-epi-1", "integracion", 1, "¿Qué medida redujo mucho la meningitis por Haemophilus influenzae tipo b?", "La vacunación incluida en el calendario infantil.",
        "+La vacuna en el calendario infantil|Casi eliminó la enfermedad en los vacunados.",
        "-Los antibióticos profilácticos a todos los niños|No es la medida.",
        "-El lavado nasal|No previene la meningitis.",
        "-Ninguna|La vacunación fue clave."),
    ]),

    etiologia: s("mandell-men nelson-men sadi-men", [
      tab("A", "Gérmenes según la edad (orientativo)", "Grupo|Gérmenes más frecuentes", [
        "Recién nacido|Estreptococo del grupo B, Escherichia coli, Listeria",
        "Lactante y niño|Neumococo, meningococo, Haemophilus influenzae tipo b si no está vacunado",
        "Adolescente y adulto joven|Meningococo, neumococo",
        "Adulto|Neumococo, meningococo",
        "Mayor, inmunosuprimido o embarazada|Neumococo, Listeria, bacilos gramnegativos",
        "Neurocirugía, derivación o trauma penetrante|Estafilococos, bacilos gramnegativos",
      ]),
      q("A", "rmen-eti-1", "conocimiento", 1, "¿Cuál es la causa más frecuente de meningitis bacteriana en el adulto?", "El neumococo, Streptococcus pneumoniae.",
        "+El neumococo|Es la causa más frecuente en el adulto.",
        "-Listeria en todos los adultos jóvenes|Es más propia de mayores e inmunosuprimidos.",
        "-Escherichia coli|Es más propia del recién nacido.",
        "-El estreptococo del grupo B|Es más propio del recién nacido."),
    ]),

    factores: s("mandell-men harrison-men", [
      t("A", "Edad extrema, falta de vacunación, asplenia (neumococo, meningococo), déficit del complemento (meningococo recurrente), inmunosupresión, alcoholismo, diabetes, otitis media o sinusitis, fístula de líquido cefalorraquídeo por fractura de la base del cráneo, implante coclear, neurocirugía o derivaciones, convivencia en lugares cerrados (residencias, cuarteles)."),
      q("B", "rmen-fac-1", "integracion", 2, "Un paciente tiene meningitis neumocócica recurrente después de un traumatismo de cráneo. ¿Qué buscás?", "Una fístula de líquido cefalorraquídeo por fractura de la base del cráneo, que comunica las meninges con la nariz.",
        "+Una fístula de líquido cefalorraquídeo|Comunica las meninges con la vía aérea superior.",
        "-Una migraña con aura|No explica la infección.",
        "-Una alergia al antibiótico|No explica la recurrencia.",
        "-Una sinusitis viral simple|No es la causa de la recurrencia."),
    ]),

    anatomia: s("latarjet-men", [
      t("A", "Las meninges son la duramadre (externa, fibrosa), la aracnoides y la piamadre (adherida al cerebro). El líquido cefalorraquídeo circula por el espacio subaracnoideo. La punción lumbar se hace por debajo del final de la médula espinal (en el adulto termina alrededor de L1 y L2), entre L3 y L4 o L4 y L5, a la altura de la línea que une las crestas ilíacas."),
      corr("B", "Espacio subaracnoideo", "Contiene el líquido cefalorraquídeo que baña cerebro y médula", "Infección del líquido cefalorraquídeo", "La inflamación se extiende por todo el espacio y explica la rigidez de nuca y los signos meníngeos"),
      q("A", "rmen-ana-1", "conocimiento", 1, "¿A qué altura se hace la punción lumbar en el adulto y por qué?", "Entre L3 y L4 o L4 y L5, por debajo del final de la médula, para no lesionarla.",
        "+Entre L3-L4 o L4-L5, por debajo del final de la médula|Evita lesionar la médula.",
        "-A nivel cervical|Es peligroso y no es la técnica habitual.",
        "-Entre T6 y T7|La médula está ahí.",
        "-En cualquier nivel|Hay un nivel seguro."),
    ]),

    histologia: s("robbins-men", [
      t("A", "En la meningitis bacteriana el espacio subaracnoideo se llena de exudado purulento con neutrófilos y fibrina, más en la convexidad (neumococo). Puede haber vasculitis con trombosis e infartos corticales. En la tuberculosa, el exudado gelatinoso con granulomas predomina en la base del cráneo y atrapa los pares craneales. En la encefalitis herpética hay necrosis hemorrágica de los lóbulos temporales."),
      q("C", "rmen-his-1", "integracion", 3, "¿Por qué la meningitis tuberculosa afecta con frecuencia los pares craneales?", "Porque su exudado espeso se acumula en la base del cráneo, por donde salen los pares craneales.",
        "+Porque el exudado se acumula en la base del cráneo|Atrapa los pares craneales.",
        "-Porque afecta solo la convexidad|Es la base.",
        "-Porque destruye los ojos|No es el mecanismo.",
        "-No los afecta|Es característico que los afecte."),
    ]),

    fisiologia: s("guyton-acv harrison-men", [
      t("A", "El líquido cefalorraquídeo se produce en los plexos coroideos, circula por los ventrículos y el espacio subaracnoideo y se reabsorbe en las granulaciones aracnoideas. Normalmente es claro, con muy pocas células, proteínas bajas y glucosa de alrededor de dos tercios de la glucemia. La barrera hematoencefálica limita el paso de células, proteínas y muchos fármacos."),
      q("B", "rmen-fis-1", "fisiopatologia", 2, "¿Por qué baja la glucosa del líquido cefalorraquídeo en la meningitis bacteriana?", "Porque se altera su transporte a través de la barrera y la consumen los neutrófilos, las bacterias y el cerebro inflamado.",
        "+Por alteración del transporte y el consumo por neutrófilos y bacterias|Es un dato de meningitis bacteriana.",
        "-Porque el paciente está en ayunas|No explica la diferencia con la glucemia.",
        "-Porque los virus la producen|Los virus no la bajan habitualmente.",
        "-No baja|Suele bajar."),
    ]),

    bioquimica: s("goodman-men mandell-men", [
      t("A", "Los antibióticos llegan al líquido cefalorraquídeo según su tamaño, liposolubilidad y unión a proteínas, y mucho mejor cuando las meninges están inflamadas. Por eso se usan dosis altas y fármacos con buena llegada (ceftriaxona, cefotaxima, ampicilina, vancomicina, meropenem). Los betalactámicos tienen actividad dependiente del tiempo sobre la concentración inhibitoria."),
      q("B", "rmen-bio-1", "terapeutica", 2, "¿Por qué la meningitis se trata con dosis de antibiótico más altas que otras infecciones?", "Porque la barrera hematoencefálica limita la llegada del fármaco al líquido cefalorraquídeo, y hace falta superar la concentración inhibitoria en ese sitio.",
        "+Porque la barrera limita la llegada al líquido cefalorraquídeo|Hace falta superar la concentración inhibitoria.",
        "-Porque las bacterias son más grandes|No es el motivo.",
        "-Por costumbre|Tiene un fundamento farmacológico.",
        "-No se usan dosis más altas|Se usan dosis altas."),
    ]),

    "fp-molecular": s("mandell-men robbins-men", [
      cad("A", "De la nasofaringe a la meninge", "Colonización|La bacteria coloniza la nasofaringe|La cápsula la protege.", "Invasión|Atraviesa la mucosa y pasa a la sangre|La cápsula evita la fagocitosis.", "Barrera|Cruza la barrera hematoencefálica|Entra al líquido cefalorraquídeo.", "Multiplicación|Pocas defensas en el líquido|Pocos anticuerpos y complemento.", "Inflamación|Citoquinas, neutrófilos y aumento de la permeabilidad|Edema, vasculitis, hipertensión endocraneana."),
      q("B", "rmen-fpm-1", "fisiopatologia", 2, "¿Por qué los pacientes sin bazo tienen más riesgo de infecciones por neumococo y meningococo?", "Porque el bazo elimina las bacterias encapsuladas recubiertas de anticuerpos; sin él la cápsula las protege de la fagocitosis.",
        "+Porque el bazo elimina bacterias encapsuladas|Sin bazo la cápsula las protege.",
        "-Porque el bazo produce antibióticos|No los produce.",
        "-Porque el bazo produce el líquido cefalorraquídeo|No lo produce.",
        "-No tienen más riesgo|Tienen más riesgo."),
    ]),

    "fp-sistemica": s("mandell-men harrison-men", [
      cad("A", "De la inflamación a las secuelas", "Edema|Vasogénico, citotóxico e intersticial|Sube la presión intracraneal.", "Perfusión|La presión intracraneal alta reduce la perfusión cerebral|Isquemia.", "Vasculitis|Arterias y venas inflamadas con trombosis|Infartos corticales.", "Oído interno|La inflamación llega a la cóclea|Sordera.", "Secuelas|Déficit motor, convulsiones, sordera, alteración cognitiva|Más con neumococo y demora."),
      q("A", "rmen-fps-1", "clinica", 1, "¿Qué secuela de la meningitis bacteriana se busca sistemáticamente en los niños?", "La sordera, con una evaluación de la audición al alta.",
        "+La sordera|Se evalúa la audición al alta.",
        "-La diabetes|No es una secuela típica.",
        "-La insuficiencia renal crónica|No es una secuela típica.",
        "-La miopía|No es una secuela típica."),
    ]),

    "anatomia-patologica": s("robbins-men", [
      t("A", "Meningitis bacteriana: meninges congestivas con exudado purulento amarillo-verdoso. Meningococemia: púrpura cutánea por vasculitis y trombosis, hemorragia suprarrenal bilateral en el síndrome de Waterhouse-Friderichsen. Meningitis tuberculosa: exudado basal con granulomas y arteritis. Encefalitis herpética: necrosis hemorrágica temporal y frontal inferior con inclusiones virales."),
      q("B", "rmen-ap-1", "integracion", 2, "¿Qué es el síndrome de Waterhouse-Friderichsen?", "La hemorragia suprarrenal bilateral con insuficiencia suprarrenal aguda en la sepsis meningocócica fulminante.",
        "+Hemorragia suprarrenal bilateral en la sepsis meningocócica|Produce insuficiencia suprarrenal aguda.",
        "-Una encefalitis viral|No es su definición.",
        "-Un tumor de las meninges|No es su definición.",
        "-Una secuela de la meningitis tuberculosa|No es su definición."),
    ]),

    manifestaciones: s("argente-men harrison-men", [
      t("A", "Fiebre, cefalea intensa, rigidez de nuca, náuseas y vómitos, fotofobia, alteración del estado mental (de la confusión al coma), convulsiones. En la meningocócica, petequias y púrpura que no desaparecen a la presión. En los mayores puede predominar la confusión con poca fiebre. En los lactantes: fiebre, irritabilidad, llanto al moverlos, rechazo del alimento, fontanela abombada."),
      perla("B", "Fiebre con petequias que no desaparecen a la presión es una emergencia: antibiótico antes de cualquier estudio."),
      q("A", "rmen-man-1", "clinica", 1, "¿Qué hallazgo en la piel obliga a pensar en meningococo?", "Petequias o púrpura que no desaparecen a la presión, en un paciente con fiebre.",
        "+Petequias o púrpura que no desaparecen a la presión|Es una emergencia.",
        "-Un eritema que desaparece a la presión|No es lo típico del meningococo.",
        "-Vesículas en racimo|Orientan a herpes.",
        "-Ictericia|No orienta a meningococo."),
    ]),

    semiologia: s("argente-men", [
      t("A", "Rigidez de nuca (resistencia a la flexión pasiva del cuello). Signo de Kernig: con la cadera flexionada, dolor y resistencia al extender la rodilla. Signo de Brudzinski: al flexionar el cuello se flexionan las caderas y las rodillas. Fondo de ojo para edema de papila, examen de pares craneales y signos focales, búsqueda de petequias en piel y mucosas, otoscopía y senos paranasales como foco."),
      q("B", "rmen-sem-1", "diagnostico", 2, "Paciente con fiebre y confusión sin rigidez de nuca. ¿Descartás la meningitis?", "No: los signos meníngeos pueden faltar, sobre todo en mayores, lactantes y pacientes en coma; si la sospecha es razonable se estudia.",
        "+No, porque los signos meníngeos pueden faltar|Sobre todo en mayores, lactantes y en coma.",
        "-Sí, sin rigidez de nuca no hay meningitis|Puede faltar.",
        "-Sí, es una migraña|La fiebre y la confusión obligan a estudiar.",
        "-Sí, solo hay que dar paracetamol|Hay que estudiar."),
    ]),

    diagnostico: s("sadi-men mandell-men", [
      cad("A", "Sospecha de meningitis bacteriana", "Hemocultivos|Antes del antibiótico|No demoran.", "¿Tomografía antes?|Solo si hay déficit focal, convulsiones, edema de papila, coma o inmunosupresión|Si hace falta, antibiótico primero.", "Punción lumbar|Presión, citoquímico, Gram, cultivo, PCR|Ideal antes del antibiótico si no demora.", "Antibiótico|En la primera hora con dexametasona|No esperar resultados.", "Notificar|Meningoencefalitis de notificación obligatoria|Quimioprofilaxis si corresponde."),
      q("A", "rmen-dx-1", "terapeutica", 1, "La tomografía va a demorar dos horas en un paciente con sospecha de meningitis y edema de papila. ¿Qué hacés?", "Tomo hemocultivos y doy dexametasona y antibiótico de inmediato; la tomografía y la punción vienen después.",
        "+Hemocultivos, dexametasona y antibiótico ya; la tomografía después|La demora del antibiótico empeora el pronóstico.",
        "-Espero la tomografía para dar el antibiótico|La demora aumenta la mortalidad.",
        "-Punzo sin tomografía|Con edema de papila hay riesgo de herniación.",
        "-Lo mando a la casa|Es una emergencia."),
    ]),

    criterios: s("mandell-men sadi-men", [
      tab("A", "Líquido cefalorraquídeo (orientativo)", "Dato|Bacteriana|Viral|Tuberculosa o micótica", [
        "Aspecto|Turbio|Claro|Claro u opalescente",
        "Células|Muchas, neutrófilos|Pocas a moderadas, linfocitos|Moderadas, linfocitos",
        "Proteínas|Muy altas|Normales o algo altas|Muy altas",
        "Glucosa|Baja|Normal|Baja",
        "Gram o pruebas|Gram y cultivo, antígenos, PCR|PCR viral|Tinciones especiales, cultivo, antígeno de criptococo",
      ], "En las primeras horas de una viral puede haber neutrófilos; y una bacteriana tratada antes de la punción puede tener cultivo negativo."),
      q("B", "rmen-cri-1", "diagnostico", 2, "Líquido turbio con muchos neutrófilos, proteínas altas y glucosa muy baja. ¿Qué pensás?", "Meningitis bacteriana: se continúa el tratamiento empírico y se ajusta con el Gram y el cultivo.",
        "+Meningitis bacteriana|Se ajusta con el Gram y el cultivo.",
        "-Meningitis viral|La viral tiene linfocitos y glucosa normal.",
        "-Líquido normal|Está muy alterado.",
        "-Migraña|No altera el líquido."),
    ], ["Valores de referencia de células, proteínas y glucosa según la edad y la guía vigente."]),

    laboratorio: s("mandell-men sadi-men", [
      t("A", "Hemocultivos, hemograma, función renal y hepática, coagulograma (coagulación intravascular en la meningococemia), glucemia para comparar con la del líquido, procalcitonina y proteína C reactiva como apoyo. En el líquido: presión de apertura, citoquímico, Gram, cultivo, antígenos y paneles de PCR. En inmunosuprimidos: antígeno de criptococo y estudio de tuberculosis. Serología de VIH."),
      q("B", "rmen-lab-1", "diagnostico", 2, "¿Por qué se mide la glucemia al mismo tiempo que se hace la punción lumbar?", "Para comparar la glucosa del líquido con la de la sangre: la relación baja orienta a meningitis bacteriana.",
        "+Para comparar la glucosa del líquido con la de la sangre|La relación baja orienta a bacteriana.",
        "-Para diagnosticar diabetes|No es el objetivo.",
        "-Para calcular el antibiótico|No se usa para eso.",
        "-No hace falta|Es necesaria para interpretar el líquido."),
    ]),

    imagenes: s("mandell-men harrison-men", [
      t("A", "La tomografía de cerebro se hace antes de la punción solo si hay riesgo de herniación (déficit focal, convulsiones recientes, edema de papila, coma, inmunosupresión, antecedente de lesión del sistema nervioso). La resonancia muestra mejor la encefalitis (lesión temporal en la herpética), los abscesos, el empiema y las complicaciones vasculares. Las imágenes no deben demorar el antibiótico."),
      q("B", "rmen-img-1", "diagnostico", 2, "Paciente con fiebre, cambios de conducta y convulsiones. ¿Qué imagen ayuda a orientar una encefalitis herpética?", "La resonancia de cerebro, que muestra la lesión de los lóbulos temporales.",
        "+Resonancia con lesión temporal|Es típica de la encefalitis herpética.",
        "-Radiografía de cráneo|No muestra el parénquima inflamado.",
        "-Ecografía abdominal|No responde la pregunta.",
        "-Ninguna|La resonancia es muy útil."),
    ]),

    diferenciales: s("harrison-men mandell-men", [
      t("A", "Hemorragia subaracnoidea (cefalea súbita, la peor de la vida, rigidez de nuca), encefalitis herpética, absceso cerebral, migraña con fiebre por otra causa, sepsis con encefalopatía, malaria cerebral en viajeros, síndrome neuroléptico maligno, meningitis química por fármacos, carcinomatosis meníngea."),
      q("B", "rmen-dif-1", "diferencial", 2, "Paciente con cefalea súbita, la peor de su vida, y rigidez de nuca, sin fiebre. ¿Qué pensás primero?", "Una hemorragia subaracnoidea: se pide tomografía de cerebro urgente.",
        "+Hemorragia subaracnoidea|Tomografía urgente.",
        "-Meningitis viral|El comienzo súbito orienta a hemorragia.",
        "-Migraña simple|Es una cefalea de alarma.",
        "-Sinusitis|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("mandell-men", [
      t("A", "Medidas de soporte: vía aérea si hay deterioro de la conciencia, reanimación con fluidos en la sepsis evitando la sobrecarga, cabecera elevada, control de la fiebre y de la glucemia, tratamiento de las convulsiones, manejo de la hipertensión endocraneana, aislamiento respiratorio por gotas durante las primeras 24 horas de tratamiento si se sospecha meningococo."),
      q("A", "rmen-tnf-1", "integracion", 1, "¿Qué aislamiento necesita un paciente con sospecha de meningitis meningocócica?", "Aislamiento respiratorio por gotas durante las primeras 24 horas de antibiótico eficaz.",
        "+Aislamiento por gotas durante las primeras 24 horas de antibiótico|Reduce la transmisión.",
        "-Ninguno|Se transmite por secreciones respiratorias.",
        "-Aislamiento por contacto de por vida|No corresponde.",
        "-Aislamiento por aerosoles por meses|No corresponde."),
    ]),

    "tto-farmacologico": s("sadi-men mandell-men goodman-men", [
      tab("A", "Tratamiento empírico (orientativo)", "Grupo|Esquema habitual|Notas", [
        "Recién nacido|Ampicilina más cefotaxima o un aminoglucósido|Cubre estreptococo del grupo B, Escherichia coli y Listeria",
        "Niño y adulto|Ceftriaxona o cefotaxima más vancomicina|Donde hay neumococo resistente",
        "Mayor de 50 años, inmunosuprimido o embarazada|Agregar ampicilina|Por Listeria",
        "Neurocirugía o derivación|Vancomicina más betalactámico antipseudomónico|Gérmenes intrahospitalarios",
        "Sospecha de encefalitis|Agregar aciclovir|Sin esperar la PCR",
      ], "La dexametasona va antes o con la primera dosis; se ajusta con el Gram y el cultivo."),
      far("A", "ceftriaxona"),
      far("A", "vancomicina"),
      far("A", "dexametasona"),
      far("B", "aciclovir"),
      q("A", "rmen-tf-1", "terapeutica", 1, "¿Cuándo das la dexametasona en la meningitis bacteriana?", "Antes o junto con la primera dosis de antibiótico, para reducir la inflamación de la lisis bacteriana.",
        "+Antes o con la primera dosis de antibiótico|Después pierde el beneficio.",
        "-Una semana después|No tiene beneficio a esa altura.",
        "-Solo si el paciente queda sordo|Se da para prevenir.",
        "-Nunca|Está indicada en muchos casos."),
      q("B", "rmen-tf-2", "terapeutica", 2, "¿Por qué se agrega ampicilina en un paciente de 70 años con meningitis?", "Para cubrir Listeria monocytogenes, que es más frecuente en mayores e inmunosuprimidos y es resistente a las cefalosporinas.",
        "+Para cubrir Listeria, resistente a las cefalosporinas|Es más frecuente en mayores.",
        "-Para cubrir virus|La ampicilina no actúa sobre virus.",
        "-Porque potencia la dexametasona|No es el motivo.",
        "-No se agrega nunca|Se agrega en mayores."),
      q("B", "rmen-tf-3", "terapeutica", 2, "¿Por qué se agrega vancomicina al esquema empírico del adulto?", "Para cubrir neumococo con sensibilidad disminuida a las cefalosporinas hasta tener el antibiograma.",
        "+Para cubrir neumococo resistente a cefalosporinas|Se suspende si el germen es sensible.",
        "-Para cubrir Listeria|La vancomicina no es la elección para Listeria.",
        "-Para cubrir virus herpes|No actúa sobre virus.",
        "-Porque reemplaza a la ceftriaxona|Se usa junto con ella."),
    ], ["Esquemas por edad, dosis, duración y uso de dexametasona según la guía vigente y la epidemiología local."]),

    mecanismos: s("goodman-men", [
      t("A", "Las cefalosporinas de tercera generación inhiben la síntesis de la pared bacteriana uniéndose a las proteínas fijadoras de penicilina. La vancomicina bloquea la incorporación de precursores de la pared en los grampositivos. La ampicilina es un betalactámico activo contra Listeria. El aciclovir inhibe la ADN polimerasa de los herpes. La dexametasona apaga la transcripción de citoquinas."),
      q("B", "rmen-mec-1", "terapeutica", 2, "¿Por qué Listeria no responde a las cefalosporinas?", "Porque sus proteínas fijadoras de penicilina tienen baja afinidad por las cefalosporinas: se trata con ampicilina.",
        "+Porque sus proteínas fijadoras tienen baja afinidad por las cefalosporinas|Se usa ampicilina.",
        "-Porque es un virus|Es una bacteria grampositiva.",
        "-Porque no tiene pared|Tiene pared.",
        "-Sí responde siempre|Es resistente intrínsecamente."),
    ]),

    indicaciones: s("sadi-men goodman-men", [
      t("A", "Ceftriaxona: meningitis empírica y dirigida por neumococo sensible, meningococo y Haemophilus; quimioprofilaxis en algunos casos. Vancomicina: empírica en adultos y niños donde hay neumococo resistente. Ampicilina: recién nacidos, mayores, inmunosuprimidos, embarazadas. Aciclovir: sospecha de encefalitis herpética. Rifampicina, ciprofloxacina o ceftriaxona: quimioprofilaxis de contactos de meningococo."),
      q("B", "rmen-ind-1", "terapeutica", 2, "¿Qué antibiótico de quimioprofilaxis elegís para una embarazada contacto cercano de un caso de meningococo?", "Ceftriaxona en una dosis intramuscular, porque la rifampicina y la ciprofloxacina se evitan en el embarazo.",
        "+Ceftriaxona en una dosis|Es segura en el embarazo.",
        "-Ciprofloxacina|Se evita en el embarazo.",
        "-Rifampicina|Se evita en el embarazo.",
        "-Ninguno|Necesita quimioprofilaxis."),
    ], ["Fármacos y dosis de quimioprofilaxis según la norma nacional vigente."]),

    adversos: s("goodman-men", [
      t("A", "Ceftriaxona: alergia, barro biliar, precipitación con calcio en recién nacidos. Vancomicina: nefrotoxicidad, reacción por infusión rápida. Aciclovir: nefrotoxicidad por cristales, neurotoxicidad. Dexametasona: hiperglucemia, sangrado digestivo. Rifampicina: orina y lágrimas anaranjadas, interacción con anticonceptivos."),
      q("B", "rmen-adv-1", "terapeutica", 2, "Una mujer que toma anticonceptivos orales recibe rifampicina como quimioprofilaxis. ¿Qué le advertís?", "Que la rifampicina reduce la eficacia de los anticonceptivos hormonales y debe usar un método de barrera, además de que tiñe la orina y las lágrimas.",
        "+Que reduce la eficacia del anticonceptivo y tiñe la orina|Debe usar un método de barrera.",
        "-Que no tiene interacciones|Tiene muchas.",
        "-Que debe suspender el anticonceptivo para siempre|No hace falta.",
        "-Que aumenta la eficacia del anticonceptivo|La reduce por inducción enzimática."),
    ]),

    "comp-agudas": s("mandell-men harrison-men", [
      t("A", "Shock séptico y coagulación intravascular diseminada (meningococo), edema cerebral con herniación, convulsiones, infartos cerebrales por vasculitis, trombosis de senos venosos, hidrocefalia, empiema subdural (sobre todo en niños), absceso cerebral, secreción inadecuada de hormona antidiurética con hiponatremia."),
      q("B", "rmen-ca-1", "clinica", 2, "Un niño con meningitis tiene sodio de 125 mEq/L. ¿Qué causa sospechás?", "Secreción inadecuada de hormona antidiurética: se ajustan los líquidos y se controla el sodio para evitar empeorar el edema cerebral.",
        "+Secreción inadecuada de hormona antidiurética|Se ajustan los líquidos y se controla el sodio.",
        "-Diabetes insípida siempre|Daría sodio alto.",
        "-Error de laboratorio sin importancia|Hay que actuar.",
        "-Deshidratación por diarrea|No es lo más probable en este contexto."),
    ]),

    "comp-cronicas": s("mandell-men nelson-men", [
      t("A", "Sordera neurosensorial (la secuela más frecuente, sobre todo con neumococo), epilepsia, déficit motor, alteraciones cognitivas y del aprendizaje, hidrocefalia, amputaciones y cicatrices después de la meningococemia con púrpura fulminante."),
      q("A", "rmen-cc-1", "clinica", 1, "¿Cuál es la secuela más frecuente de la meningitis bacteriana?", "La sordera neurosensorial, más frecuente con neumococo.",
        "+La sordera neurosensorial|Se evalúa la audición.",
        "-La ceguera total|Es poco frecuente.",
        "-La diabetes|No es una secuela.",
        "-La hipertensión arterial|No es una secuela típica."),
    ]),

    pronostico: s("mandell-men", [
      t("A", "La meningitis bacteriana tiene mortalidad relevante y secuelas frecuentes, mayores con neumococo, Listeria, edad extrema, coma al ingreso, convulsiones, shock y demora del antibiótico. La viral suele resolverse sin secuelas. La encefalitis herpética no tratada tiene alta mortalidad; tratada a tiempo mejora mucho."),
      q("A", "rmen-pro-1", "terapeutica", 1, "¿Qué factor que depende del equipo médico empeora el pronóstico de la meningitis bacteriana?", "La demora en el antibiótico: cada hora sin tratamiento empeora la evolución.",
        "+La demora en el antibiótico|Cada hora cuenta.",
        "-Tomar hemocultivos antes|No demora y ayuda.",
        "-Dar dexametasona con el antibiótico|Mejora la evolución.",
        "-Notificar el caso|No empeora el pronóstico."),
    ]),

    prevencion: s("msal-men", [
      t("A", "Vacunación del calendario nacional contra Haemophilus influenzae tipo b, neumococo y meningococo, y vacunas adicionales en grupos de riesgo (asplenia, déficit de complemento, implante coclear, fístula de líquido cefalorraquídeo). Quimioprofilaxis a los contactos cercanos de meningococo y de Haemophilus tipo b según la norma. Profilaxis intraparto del estreptococo del grupo B para la meningitis neonatal."),
      q("A", "rmen-pre-1", "integracion", 1, "¿Qué medida previene la meningitis neonatal por estreptococo del grupo B?", "El rastreo en el embarazo y la profilaxis antibiótica intraparto a las portadoras.",
        "+Rastreo en el embarazo y profilaxis intraparto|Reduce la infección neonatal temprana.",
        "-Vacunar al recién nacido contra la gripe|No previene esta infección.",
        "-Antibióticos al recién nacido sano de rutina|No es la medida.",
        "-Cesárea a todas las embarazadas|No es la medida."),
    ]),

    seguimiento: s("nelson-men mandell-men", [
      t("A", "Evaluación de la audición antes del alta o poco después en todos los niños, seguimiento del neurodesarrollo y del rendimiento escolar, control de las convulsiones, vacunas pendientes. En la meningitis recurrente se buscan fístulas, déficit de complemento o inmunodeficiencias."),
      q("B", "rmen-seg-1", "integracion", 2, "Un adolescente tuvo dos episodios de enfermedad meningocócica. ¿Qué estudiás?", "Un déficit del complemento terminal, que predispone a infecciones por Neisseria recurrentes.",
        "+Un déficit del complemento|Predispone a Neisseria recurrente.",
        "-Una diabetes|No es la causa típica.",
        "-Una alergia alimentaria|No tiene relación.",
        "-Nada: es mala suerte|La recurrencia obliga a estudiar."),
    ]),

    comunitaria: s("msal-men", [
      t("A", "Las meningoencefalitis son eventos de notificación obligatoria: la notificación inmediata permite identificar brotes y dar quimioprofilaxis a tiempo. La vacunación con altas coberturas protege también a los no vacunados. La información clara evita el pánico y la profilaxis innecesaria a contactos casuales."),
      q("A", "rmen-com-1", "integracion", 1, "¿Por qué no se da quimioprofilaxis a todos los compañeros de la facultad de un caso de meningococo?", "Porque solo los contactos cercanos tienen riesgo aumentado; dar profilaxis masiva genera efectos adversos y resistencia sin beneficio.",
        "+Porque solo los contactos cercanos tienen riesgo aumentado|La profilaxis masiva no tiene beneficio.",
        "-Porque el meningococo no se contagia|Se contagia por secreciones.",
        "-Porque no existe la quimioprofilaxis|Existe para los contactos cercanos.",
        "-Porque la vacuna lo cura|La vacuna previene."),
    ]),

    integracion: s("mandell-men harrison-men", [
      tab("A", "Meningitis en otras áreas", "Área|Qué hay que saber", [
        "Pediatría|Presentación inespecífica en lactantes; secuelas auditivas",
        "Obstetricia|Estreptococo del grupo B y Listeria",
        "Infectología|VIH: criptococo y tuberculosis",
        "Neurocirugía|Infección de derivaciones",
        "Traumatología|Fístula de líquido cefalorraquídeo",
        "Salud pública|Notificación, quimioprofilaxis y vacunas",
      ]),
      q("B", "rmen-int-1", "integracion", 2, "¿Por qué la embarazada tiene más riesgo de meningitis por Listeria?", "Por la inmunidad celular modulada en el embarazo; además Listeria se transmite por alimentos como lácteos no pasteurizados y fiambres.",
        "+Por la inmunidad celular modulada y la transmisión alimentaria|Se evitan lácteos no pasteurizados.",
        "-Porque el embarazo produce bacterias|No es el mecanismo.",
        "-Porque usa más antibióticos|No es el motivo.",
        "-No tiene más riesgo|Tiene más riesgo."),
    ]),

    casos: s("sadi-men mandell-men", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Tomás, 19 años, fiebre, cefalea, vómitos y petequias en las piernas. ¿Qué hacés?", "Sospecha de enfermedad meningocócica: hemocultivos, dexametasona y ceftriaxona de inmediato, soporte de la sepsis, aislamiento por gotas, punción cuando sea seguro, notificación y quimioprofilaxis a los contactos cercanos."),
      trib("B", "Caso 2 (ficticio). Ana, 72 años, fiebre, confusión y rigidez de nuca, sin signos focales. ¿Qué hacés?", "Hemocultivos y punción lumbar sin demora, dexametasona y antibiótico empírico con ceftriaxona, vancomicina y ampicilina por Listeria; ajusto con el Gram y el cultivo."),
      trib("C", "Caso 3 (ficticio). Diego, 35 años, fiebre, conducta extraña y una convulsión; líquido con linfocitos y glucosa normal. ¿Qué hacés?", "Sospecha de encefalitis herpética: aciclovir endovenoso de inmediato, PCR de herpes en el líquido, resonancia de cerebro, control de las convulsiones e hidratación para proteger el riñón."),
    ]),

    preguntas: s("mandell-men robbins-men", [
      trib("B", "¿Por qué la dexametasona va antes o con el antibiótico?", "Porque el antibiótico lisa las bacterias y libera componentes de la pared que disparan la inflamación: la dexametasona tiene que estar presente en ese momento para frenarla."),
      trib("B", "¿Por qué la tomografía no debe demorar el antibiótico?", "Porque la mortalidad aumenta con cada hora sin antibiótico, y los hemocultivos tomados antes permiten igual identificar el germen."),
      trib("C", "¿Por qué los pacientes sin bazo tienen meningitis más graves?", "Porque el bazo elimina las bacterias encapsuladas como el neumococo y el meningococo; sin él se multiplican en la sangre."),
      trib("C", "¿Por qué la glucosa del líquido baja en la meningitis bacteriana?", "Porque se altera su transporte por la barrera y la consumen los neutrófilos, las bacterias y el cerebro inflamado."),
    ]),

    bibliografia: s("msal-men sadi-men sap-men mandell-men harrison-men robbins-men goodman-men latarjet-men argente-men nelson-men", [
      t("A", "El manejo sigue la norma nacional de vigilancia de meningoencefalitis, las recomendaciones de la Sociedad Argentina de Infectología y de la Sociedad Argentina de Pediatría, y los tratados de infectología, medicina interna, patología, farmacología, anatomía, semiología y pediatría. Los esquemas se cotejan con la edición vigente."),
    ]),
  },
};
