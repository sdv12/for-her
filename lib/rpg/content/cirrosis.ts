import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de cirrosis. Puntajes, dosis y umbrales de paracentesis y albúmina en "verificar".
 */

export const FARMACOS_CIRROSIS: Record<string, Farmaco> = {
  lactulosa: {
    id: "lactulosa",
    nombre: "Lactulosa",
    grupo: "Disacáridos no absorbibles; laxantes osmóticos",
    diana: "Flora bacteriana del colon y contenido de la luz intestinal.",
    mecanismo: "No se absorbe en el intestino delgado y llega al colon, donde las bacterias la fermentan en ácidos orgánicos. Eso acidifica la luz, convierte el amoníaco en amonio, que no se absorbe, cambia la flora hacia bacterias que producen menos amoníaco y acelera el tránsito por su efecto osmótico.",
    efectos: "Reduce la absorción de amoníaco y mejora la encefalopatía hepática; previene las recurrencias.",
    indicaciones: "Tratamiento y prevención secundaria de la encefalopatía hepática; constipación.",
    contraindicaciones: "Obstrucción intestinal, galactosemia; precaución con la deshidratación y las alteraciones electrolíticas.",
    adversos: "Distensión, flatulencia, cólicos, diarrea; en exceso deshidratación e hipernatremia, que pueden empeorar la encefalopatía.",
    interacciones: "Los antibióticos de amplio espectro pueden reducir su fermentación; se combina con rifaximina en las recurrencias.",
    eleccion: "Se elige como primera línea en la encefalopatía hepática por su eficacia, su bajo costo y su seguridad; se ajusta para lograr dos o tres deposiciones blandas por día.",
    fuentes: ["goodman-cirrosis", "easl-cirrosis"],
    verificar: ["Dosis y objetivo de deposiciones según la guía vigente."],
  },
  "betabloqueantes-no-selectivos": {
    id: "betabloqueantes-no-selectivos",
    nombre: "Betabloqueantes no selectivos (propranolol, carvedilol)",
    grupo: "Antagonistas de receptores beta adrenérgicos no selectivos",
    diana: "Receptores beta 1 del corazón y beta 2 de los vasos esplácnicos.",
    mecanismo: "El bloqueo beta 1 baja el gasto cardíaco. El bloqueo beta 2 deja actuar sin oposición a los receptores alfa de los vasos esplácnicos, que se contraen. Así baja el flujo que entra a la vena porta y cae la presión portal. El carvedilol además tiene efecto alfa bloqueante, que reduce la resistencia intrahepática.",
    efectos: "Reducen la presión portal y el riesgo de primera hemorragia por várices y de resangrado; pueden reducir la descompensación.",
    indicaciones: "Profilaxis primaria en várices de riesgo, profilaxis secundaria después de una hemorragia junto con la ligadura, hipertensión portal clínicamente significativa según la guía.",
    contraindicaciones: "Asma, bloqueos auriculoventriculares, bradicardia grave; se suspenden o reducen en la hipotensión, la ascitis refractaria con hipotensión, la lesión renal aguda o la peritonitis bacteriana con inestabilidad.",
    adversos: "Bradicardia, hipotensión, cansancio, mareos, broncoespasmo.",
    interacciones: "Con verapamilo o diltiazem aumenta el riesgo de bloqueo; enmascaran la hipoglucemia.",
    eleccion: "Se eligen porque bajan la presión portal por vía oral, a bajo costo, y previenen sangrados; se titulan según la frecuencia cardíaca y la presión.",
    fuentes: ["goodman-cirrosis", "easl-cirrosis"],
    verificar: ["Dosis, objetivos de frecuencia y criterios de suspensión según la guía vigente."],
  },
  albumina: {
    id: "albumina",
    nombre: "Albúmina humana endovenosa",
    grupo: "Expansores plasmáticos coloides",
    diana: "Compartimiento intravascular.",
    mecanismo: "Aumenta la presión oncótica del plasma y retiene líquido dentro de los vasos. Además se une a toxinas y mediadores inflamatorios y tiene efectos sobre el endotelio, lo que ayuda en la circulación alterada de la cirrosis.",
    efectos: "Previene la disfunción circulatoria después de una paracentesis de gran volumen, reduce la insuficiencia renal y la mortalidad en la peritonitis bacteriana espontánea y es parte del tratamiento del síndrome hepatorrenal.",
    indicaciones: "Paracentesis de gran volumen, peritonitis bacteriana espontánea, síndrome hepatorrenal junto con vasoconstrictores, lesión renal aguda en la cirrosis como expansión.",
    contraindicaciones: "Sobrecarga de volumen, insuficiencia cardíaca descompensada, anemia grave sin transfusión.",
    adversos: "Sobrecarga de volumen con edema pulmonar, reacciones alérgicas raras.",
    interacciones: "No tiene interacciones farmacológicas relevantes.",
    eleccion: "Se elige en estas situaciones porque mejora la circulación efectiva y los resultados renales y de supervivencia en la cirrosis.",
    fuentes: ["easl-cirrosis", "goodman-cirrosis"],
    verificar: ["Dosis por litro extraído y esquemas según la guía vigente."],
  },
};

export const CIRROSIS_ORAL: PreguntaOral[] = [
  oral("rcir-or-def", 1, "definicion", "¿Qué es la cirrosis y cuáles son sus causas principales?",
    "Es la etapa final de muchas enfermedades crónicas del hígado: fibrosis difusa con nódulos de regeneración que alteran la arquitectura y la circulación del hígado. Las causas principales son el consumo de alcohol, la enfermedad hepática grasa asociada a disfunción metabólica y las hepatitis B y C. Otras son las enfermedades autoinmunes, biliares y metabólicas como la hemocromatosis y la enfermedad de Wilson. Tiene una fase compensada y otra descompensada.",
    "rcir-or-portal",
    "Fibrosis con nódulos de regeneración|fibrosis;nodulos de regeneracion|¿Qué es en lo anatomopatológico?|Fibrosis difusa con nódulos de regeneración.",
    "Alcohol, hígado graso metabólico y hepatitis|alcohol;hepatitis|¿Cuáles son las causas principales?|El alcohol, la enfermedad grasa metabólica y las hepatitis B y C.",
    "Fase compensada y descompensada|compensada;descompensada|¿Qué fases tiene?|Una fase compensada y otra descompensada."),
  oral("rcir-or-portal", 2, "fp-sistemica", "¿Cómo se produce la hipertensión portal y qué consecuencias tiene?",
    "La fibrosis y los nódulos aumentan la resistencia al flujo dentro del hígado, y la vasodilatación esplácnica aumenta el flujo que entra a la porta. Sube la presión portal y se abren colaterales: várices esofágicas y gástricas, que pueden sangrar. La vasodilatación baja el volumen arterial efectivo, se activan el sistema renina-angiotensina y el simpático, se retiene sodio y agua y aparece la ascitis. La esplenomegalia da plaquetas bajas.",
    null,
    "Más resistencia intrahepática y más flujo|resistencia;flujo|¿Por qué sube la presión portal?|Por la mayor resistencia intrahepática y el mayor flujo esplácnico.",
    "Várices esofágicas|varices esofagicas|¿Qué colaterales se abren?|Várices esofágicas y gástricas, que pueden sangrar.",
    "Retención de sodio y ascitis|retiene sodio;ascitis|¿Cómo aparece la ascitis?|Por la retención de sodio y agua tras la vasodilatación.",
    "Esplenomegalia con plaquetas bajas|esplenomegalia;plaquetas bajas|¿Qué hace el bazo?|Se agranda y bajan las plaquetas."),
  oral("rcir-or-hda", 3, "comp-agudas", "¿Cómo maneja una hemorragia por várices esofágicas?",
    "Es una urgencia. Aseguro la vía aérea si hay riesgo de aspiración, coloco dos accesos venosos y transfundo de forma restrictiva, porque reponer de más aumenta la presión portal y el resangrado. Inicio cuanto antes un vasoactivo como la terlipresina o el octreotide, antibiótico profiláctico con ceftriaxona y hago una endoscopía en las primeras horas para ligar las várices. En los casos de alto riesgo se considera la derivación portosistémica intrahepática temprana.",
    null,
    "Vía aérea y transfusión restrictiva|via aerea;restrictiva|¿Cómo reponés?|Con transfusión restrictiva, porque reponer de más aumenta el resangrado.",
    "Vasoactivo temprano|terlipresina;octreotide|¿Qué fármaco iniciás?|Un vasoactivo como la terlipresina o el octreotide.",
    "Antibiótico profiláctico con ceftriaxona|ceftriaxona|¿Qué antibiótico das?|Ceftriaxona profiláctica, que baja la mortalidad.",
    "Endoscopía con ligadura|endoscopia;ligar|¿Qué procedimiento hacés?|Una endoscopía en las primeras horas para ligar las várices."),
  oral("rcir-or-pbe", 2, "diagnostico", "¿Cómo diagnostica y trata una peritonitis bacteriana espontánea?",
    "La sospecho en todo cirrótico con ascitis que se descompensa: fiebre, dolor abdominal, encefalopatía, lesión renal o incluso sin síntomas. Hago una paracentesis diagnóstica: con un recuento de neutrófilos en el líquido por encima del umbral, la diagnostico. La trato con una cefalosporina de tercera generación, como la ceftriaxona, y albúmina para prevenir el síndrome hepatorrenal. Después indico profilaxis secundaria.",
    null,
    "Sospecharla en toda descompensación|descompensa|¿Cuándo la sospechás?|En todo cirrótico con ascitis que se descompensa.",
    "Paracentesis con recuento de neutrófilos|paracentesis;neutrofilos|¿Cómo la diagnosticás?|Con una paracentesis y el recuento de neutrófilos.",
    "Ceftriaxona y albúmina|ceftriaxona;albumina|¿Cómo la tratás?|Con ceftriaxona y albúmina para proteger el riñón.",
    "Profilaxis secundaria|profilaxis secundaria|¿Qué indicás después del episodio?|Indico profilaxis secundaria con antibiótico."),
  oral("rcir-or-encef", 2, "tto-farmacologico", "¿Cómo trata una encefalopatía hepática?",
    "Primero busco y corrijo el desencadenante: hemorragia digestiva, infección, constipación, deshidratación, diuréticos, alteraciones del sodio o el potasio, sedantes. Protejo la vía aérea si el grado es alto. Indico lactulosa para lograr dos o tres deposiciones blandas por día, y agrego rifaximina si recurre. No restrinjo las proteínas: la desnutrición empeora el pronóstico.",
    null,
    "Buscar el desencadenante|desencadenante|¿Qué hacés primero?|Busco y corrijo el desencadenante.",
    "Infección, hemorragia y constipación|infeccion;constipacion|¿Cuáles son los desencadenantes?|Infección, hemorragia, constipación, deshidratación, sedantes.",
    "Lactulosa con dos o tres deposiciones|lactulosa|¿Qué fármaco indicás?|Lactulosa para lograr dos o tres deposiciones blandas por día.",
    "No restringir proteínas|no restrinjo las proteinas|¿Restringís proteínas?|No: la desnutrición empeora el pronóstico."),
  oral("rcir-or-ascitis", 2, "tto-no-farmacologico", "¿Cómo trata la ascitis en la cirrosis?",
    "Con restricción moderada de sodio en la dieta, sin restringir el agua salvo que haya hiponatremia grave. Agrego diuréticos: espironolactona como base, con furosemida en proporción, controlando el peso, la función renal y los electrolitos. En la ascitis a tensión hago paracentesis de gran volumen con albúmina. Si es refractaria, se considera la derivación portosistémica o el trasplante. Evito los antiinflamatorios.",
    null,
    "Restricción moderada de sodio|restriccion moderada de sodio|¿Qué cambio de dieta indicás?|Restricción moderada de sodio, sin restringir el agua.",
    "Espironolactona como base con furosemida|espironolactona;furosemida|¿Qué diuréticos usás?|Espironolactona como base, con furosemida.",
    "Paracentesis de gran volumen con albúmina|paracentesis de gran volumen|¿Qué hacés en la ascitis a tensión?|Paracentesis de gran volumen con albúmina.",
    "Evitar antiinflamatorios|antiinflamatorios|¿Qué fármacos evitás?|Los antiinflamatorios, por el daño renal."),
  oral("rcir-or-hcc", 2, "seguimiento", "¿Qué seguimiento necesita un paciente con cirrosis compensada?",
    "Tratar la causa: abstinencia de alcohol, antivirales para las hepatitis, control metabólico. Rastrear el carcinoma hepatocelular con ecografía cada seis meses, con o sin alfafetoproteína según la guía. Buscar várices con endoscopía o con criterios no invasivos y dar betabloqueantes si corresponde. Vacunar contra hepatitis A y B, neumococo y gripe. Evaluar la nutrición y derivar a trasplante cuando el puntaje lo indique.",
    null,
    "Tratar la causa|tratar la causa;abstinencia|¿Qué hacés con la causa?|La trato: abstinencia, antivirales o control metabólico.",
    "Ecografía cada seis meses|ecografia cada seis meses|¿Cómo rastreás el carcinoma?|Con ecografía cada seis meses según la guía.",
    "Búsqueda de várices|varices;betabloqueantes|¿Qué más buscás?|Las várices, y doy betabloqueantes si corresponde.",
    "Vacunas y derivación a trasplante|vacunar;trasplante|¿Qué más indicás?|Vacunas y derivación a trasplante cuando corresponde."),
];

export const CIRROSIS_EXPEDIENTE: ExpedienteManual = {
  id: "cirrosis",
  campaign: "cirrosis",
  resumen:
    "Etapa final de las enfermedades crónicas del hígado: fibrosis difusa con nódulos de regeneración que producen hipertensión portal e insuficiencia hepática. Las causas principales son el alcohol, el hígado graso metabólico y las hepatitis virales. La descompensación se manifiesta con ascitis, hemorragia por várices, encefalopatía, ictericia o peritonitis bacteriana. El manejo trata la causa, previene las complicaciones, rastrea el carcinoma hepatocelular y deriva a trasplante a tiempo.",
  relacionados: ["consumo-alcohol", "hepatitis", "ulcera", "lesion-renal-aguda", "delirium"],
  oral: CIRROSIS_ORAL,
  secciones: {
    definicion: s("easl-cirrosis harrison-cirrosis", [
      t("A", "La cirrosis es un proceso difuso del hígado caracterizado por fibrosis y nódulos de regeneración que sustituyen la arquitectura normal. Es la vía final común de muchas enfermedades hepáticas crónicas. Se divide en compensada, que puede pasar años sin síntomas, y descompensada, cuando aparecen ascitis, hemorragia variceal, encefalopatía o ictericia, con un pronóstico mucho peor."),
      q("A", "rcir-def-1", "conocimiento", 1, "¿Qué marca el paso de cirrosis compensada a descompensada?", "La aparición de ascitis, hemorragia por várices, encefalopatía o ictericia.",
        "+La aparición de ascitis, hemorragia, encefalopatía o ictericia|Cambia mucho el pronóstico.",
        "-El aumento leve de una enzima hepática|No define la descompensación.",
        "-Tener sobrepeso|No define la descompensación.",
        "-El cansancio leve aislado|No define la descompensación."),
    ]),

    clasificacion: s("easl-cirrosis harrison-cirrosis", [
      tab("A", "Puntajes de gravedad", "Puntaje|Qué mide|Para qué sirve", [
        "Child-Pugh|Bilirrubina, albúmina, tiempo de protrombina, ascitis, encefalopatía|Clasifica la gravedad en A, B y C",
        "MELD|Bilirrubina, creatinina, RIN y sodio|Predice mortalidad y prioriza el trasplante",
      ]),
      q("B", "rcir-cla-1", "clinica", 2, "¿Para qué se usa el puntaje MELD?", "Para estimar la mortalidad a corto plazo y priorizar a los pacientes en la lista de trasplante.",
        "+Para estimar la mortalidad y priorizar el trasplante|Usa bilirrubina, creatinina, RIN y sodio.",
        "-Para diagnosticar hepatitis|No es su función.",
        "-Para medir el alcohol consumido|No es su función.",
        "-Para calcular la dosis de diuréticos|No es su función."),
    ], ["Componentes y versiones de los puntajes según la guía vigente."]),

    epidemiologia: s("easl-cirrosis", [
      t("A", "La cirrosis es una causa importante de muerte en adultos de mediana edad. El alcohol y las hepatitis virales fueron históricamente las causas principales; hoy crece la enfermedad hepática grasa asociada a disfunción metabólica por la obesidad y la diabetes. El tratamiento de la hepatitis C cambió la epidemiología al permitir curar la infección."),
      q("A", "rcir-epi-1", "integracion", 1, "¿Qué causa de cirrosis está en aumento por la obesidad y la diabetes?", "La enfermedad hepática grasa asociada a disfunción metabólica.",
        "+La enfermedad hepática grasa metabólica|Crece con la obesidad y la diabetes.",
        "-La hepatitis A|No causa cirrosis.",
        "-La enfermedad de Wilson|Es una causa rara.",
        "-La litiasis biliar simple|No es la causa en aumento."),
    ]),

    etiologia: s("harrison-cirrosis robbins-cirrosis", [
      tab("A", "Causas", "Grupo|Ejemplos|Estudio", [
        "Tóxica|Alcohol, algunos fármacos|Anamnesis de consumo",
        "Metabólica|Hígado graso metabólico, hemocromatosis, Wilson|Perfil metabólico, ferritina, ceruloplasmina",
        "Viral|Hepatitis B, C y D|Serologías y carga viral",
        "Autoinmune y biliar|Hepatitis autoinmune, colangitis biliar primaria y esclerosante|Autoanticuerpos, imágenes de vía biliar",
        "Vascular|Budd-Chiari, insuficiencia cardíaca derecha crónica|Doppler, ecocardiograma",
      ]),
      q("B", "rcir-eti-1", "diagnostico", 2, "¿Qué estudios pedís para buscar la causa de una cirrosis recién diagnosticada?", "Anamnesis de alcohol, serologías de hepatitis B y C, perfil metabólico, ferritina y saturación de transferrina, autoanticuerpos y, en jóvenes, ceruloplasmina.",
        "+Alcohol, serologías virales, metabólico, hierro y autoinmunidad|Y ceruloplasmina en jóvenes.",
        "-Solo una radiografía de tórax|No busca la causa.",
        "-Ninguno, la causa no importa|La causa cambia el tratamiento.",
        "-Solo el colesterol|No alcanza."),
    ]),

    factores: s("easl-cirrosis", [
      t("A", "Consumo de alcohol sostenido, obesidad, diabetes y síndrome metabólico, hepatitis B o C crónica, consumo de drogas inyectables, transfusiones antiguas, antecedentes familiares de hemocromatosis o Wilson. La combinación de alcohol con obesidad o con hepatitis acelera la progresión."),
      q("B", "rcir-fac-1", "integracion", 2, "¿Qué combinación acelera la progresión a cirrosis?", "El alcohol sumado a la obesidad o a una hepatitis viral crónica.",
        "+El alcohol con obesidad o hepatitis viral|Los daños se suman.",
        "-El ejercicio con dieta sana|No acelera la progresión.",
        "-Tomar agua|No tiene relación.",
        "-La vacuna contra hepatitis B|Previene la hepatitis B."),
    ]),

    anatomia: s("guyton-cirrosis", [
      t("A", "El hígado recibe sangre de la arteria hepática y de la vena porta, que trae la sangre del intestino y el bazo. La sangre pasa por los sinusoides, rodeados por los hepatocitos, y sale por las venas suprahepáticas a la cava. Las conexiones entre la porta y la circulación sistémica (esófago, recto, pared abdominal) se abren como colaterales cuando sube la presión portal."),
      corr("B", "Sistema porta", "Lleva sangre del intestino al hígado con presión baja", "Resistencia aumentada por la fibrosis", "Várices esofágicas, ascitis y esplenomegalia"),
      q("B", "rcir-ana-1", "fisiopatologia", 2, "¿Por qué se forman várices en el esófago en la cirrosis?", "Porque las venas del esófago comunican la porta con la circulación sistémica y se dilatan como colaterales cuando sube la presión portal.",
        "+Porque son colaterales entre la porta y la circulación sistémica|Se dilatan con la hipertensión portal.",
        "-Porque el alcohol dilata directamente el esófago|No es el mecanismo.",
        "-Por reflujo ácido|No es el mecanismo.",
        "-Por una infección del esófago|No es el mecanismo."),
    ]),

    histologia: s("robbins-cirrosis", [
      t("A", "Ante la lesión crónica, las células estrelladas del espacio de Disse se activan, se transforman en miofibroblastos y depositan colágeno. Los sinusoides se capilarizan: pierden sus fenestraciones y se dificulta el intercambio. Los septos fibrosos unen las zonas portales y centrales y rodean nódulos de hepatocitos regenerados, sin la organización normal."),
      q("B", "rcir-his-1", "fisiopatologia", 2, "¿Qué células producen la fibrosis en el hígado?", "Las células estrelladas del espacio de Disse, que se activan y se transforman en miofibroblastos productores de colágeno.",
        "+Las células estrelladas del espacio de Disse|Se transforman en miofibroblastos.",
        "-Los hepatocitos sanos|No son los principales productores.",
        "-Los glóbulos rojos|No producen colágeno.",
        "-Las plaquetas|No son la fuente de la fibrosis."),
    ]),

    fisiologia: s("guyton-cirrosis", [
      t("A", "El hígado sintetiza albúmina y factores de coagulación, conjuga y excreta la bilirrubina, elimina el amoníaco por el ciclo de la urea y metaboliza fármacos y hormonas. Cuando falla, baja la albúmina, se prolonga el tiempo de protrombina, aumenta la bilirrubina, se acumula amoníaco y aumentan los estrógenos (arañas vasculares, ginecomastia, eritema palmar)."),
      q("B", "rcir-fis-1", "fisiopatologia", 2, "¿Por qué un cirrótico tiene el tiempo de protrombina prolongado?", "Porque el hígado sintetiza la mayoría de los factores de coagulación y en la insuficiencia hepática los produce menos.",
        "+Porque el hígado produce menos factores de coagulación|Refleja la insuficiencia hepática.",
        "-Porque toma aspirina siempre|No es la causa principal.",
        "-Porque tiene demasiadas plaquetas|Suelen estar bajas.",
        "-No se prolonga|Se prolonga con frecuencia."),
    ]),

    bioquimica: s("guyton-cirrosis robbins-cirrosis", [
      t("A", "El amoníaco se produce en el intestino por las bacterias y se convierte en urea en el hígado. Con insuficiencia hepática y derivaciones portosistémicas, llega al cerebro, donde los astrocitos lo convierten en glutamina, que se acumula y produce edema y alteración de la neurotransmisión: es la base de la encefalopatía hepática. La hemorragia digestiva aporta proteínas que aumentan su producción."),
      q("B", "rcir-bio-1", "fisiopatologia", 2, "¿Por qué una hemorragia digestiva desencadena encefalopatía en un cirrótico?", "Porque la sangre en el intestino aporta proteínas que las bacterias convierten en amoníaco.",
        "+Porque la sangre aporta proteínas que generan amoníaco|Las bacterias lo producen.",
        "-Porque baja la glucemia siempre|No es el mecanismo principal.",
        "-Porque sube el calcio|No es el mecanismo.",
        "-No la desencadena|Es un desencadenante clásico."),
    ]),

    "fp-molecular": s("easl-cirrosis robbins-cirrosis", [
      cad("A", "De la lesión a la cirrosis", "Lesión crónica|Alcohol, virus, grasa, autoinmunidad|Muerte de hepatocitos.", "Inflamación|Citocinas y macrófagos|Activan células estrelladas.", "Fibrosis|Depósito de colágeno|Capilarización de sinusoides.", "Nódulos|Regeneración desorganizada|Cirrosis.", "Consecuencias|Hipertensión portal e insuficiencia|Descompensación."),
      q("C", "rcir-fpm-1", "terapeutica", 3, "¿Puede regresar la fibrosis si se trata la causa?", "Sí, en parte: al tratar la causa (curar la hepatitis C, dejar el alcohol) la fibrosis puede regresar y bajar el riesgo de descompensación, aunque la cirrosis avanzada no se revierte del todo.",
        "+Sí, en parte, al tratar la causa|La cirrosis avanzada no se revierte del todo.",
        "-Nunca, en ningún caso|Puede regresar en parte.",
        "-Siempre por completo|La avanzada no se revierte del todo.",
        "-Solo con trasplante de otro órgano|No tiene relación."),
    ]),

    "fp-sistemica": s("easl-cirrosis guyton-cirrosis", [
      cad("A", "Circulación en la cirrosis", "Hipertensión portal|Más resistencia y más flujo|Colaterales.", "Vasodilatación esplácnica|Óxido nítrico y otros mediadores|Baja el volumen arterial efectivo.", "Activación neurohormonal|Renina-angiotensina, simpático, vasopresina|Retención de sodio y agua.", "Ascitis e hiponatremia|Líquido en el peritoneo|Sodio bajo por retención de agua.", "Síndrome hepatorrenal|Vasoconstricción renal extrema|Insuficiencia renal funcional."),
      q("B", "rcir-fps-1", "fisiopatologia", 2, "¿Por qué los cirróticos con ascitis tienen hiponatremia?", "Porque la vasopresina aumentada retiene más agua que sodio, diluyendo el sodio del plasma.",
        "+Porque la vasopresina retiene más agua que sodio|Es una hiponatremia dilucional.",
        "-Porque comen demasiada sal|No es el mecanismo.",
        "-Porque pierden sodio por la piel|No es el mecanismo.",
        "-No tienen hiponatremia|Es frecuente."),
    ]),

    "anatomia-patologica": s("robbins-cirrosis", [
      t("A", "Hígado nodular, duro, de tamaño variable (a menudo pequeño en etapas avanzadas). Según el tamaño de los nódulos se habla de cirrosis micronodular (típica del alcohol) o macronodular (típica de las hepatitis virales), aunque se superponen. En la hemocromatosis hay depósito de hierro; en el Wilson, de cobre. El carcinoma hepatocelular aparece sobre todo en hígados cirróticos."),
      q("B", "rcir-ap-1", "integracion", 2, "¿Sobre qué hígado aparece con más frecuencia el carcinoma hepatocelular?", "Sobre un hígado cirrótico, por eso se rastrea con ecografía periódica.",
        "+Sobre un hígado cirrótico|Por eso se rastrea con ecografía.",
        "-Sobre un hígado sano siempre|Es mucho más frecuente en la cirrosis.",
        "-Solo en niños|Es más frecuente en adultos con cirrosis.",
        "-Nunca en la cirrosis|Es una complicación clave."),
    ]),

    manifestaciones: s("argente-cirrosis harrison-cirrosis", [
      t("A", "Compensada: pocos síntomas, cansancio, a veces solo hallazgos de laboratorio o imágenes. Signos de enfermedad crónica: arañas vasculares, eritema palmar, ginecomastia, atrofia testicular, contractura de Dupuytren, hipertrofia parotídea. Descompensada: ascitis, edemas, ictericia, hemorragia digestiva, encefalopatía con asterixis y confusión, desnutrición y sarcopenia."),
      perla("B", "Todo cirrótico que empeora sin causa clara tiene una infección hasta que se demuestre lo contrario: hay que hacer paracentesis si hay ascitis."),
      q("A", "rcir-man-1", "clinica", 1, "¿Qué signo clínico sugiere encefalopatía hepática?", "La asterixis, un temblor en aleteo al extender las manos, junto con confusión o somnolencia.",
        "+La asterixis|Temblor en aleteo con las manos extendidas.",
        "-El signo de Murphy|Es de la colecistitis.",
        "-El signo de Blumberg|Es de la peritonitis.",
        "-La rigidez de nuca|Es de la meningitis."),
    ]),

    semiologia: s("argente-cirrosis", [
      t("A", "Inspección de piel y mucosas (ictericia, arañas vasculares, hematomas), abdomen (circulación colateral, distensión, ombligo evertido), palpación del hígado (duro, borde irregular) y el bazo, percusión de la matidez desplazable para la ascitis, búsqueda de edemas, asterixis, estado nutricional y masa muscular."),
      q("B", "rcir-sem-1", "clinica", 2, "¿Qué maniobra de examen detecta la ascitis?", "La matidez desplazable: la matidez de los flancos cambia de lugar al rotar al paciente de costado.",
        "+La matidez desplazable|Cambia al rotar al paciente.",
        "-El signo de Murphy|No detecta ascitis.",
        "-La prueba de Romberg|Es neurológica.",
        "-El reflejo rotuliano|No tiene relación."),
    ]),

    diagnostico: s("easl-cirrosis", [
      cad("A", "Diagnóstico", "Sospecha|Signos de hepatopatía crónica, plaquetas bajas, alteraciones de laboratorio|Factores de riesgo.", "Laboratorio|Función hepática, plaquetas, albúmina, RIN|Gravedad.", "Imágenes|Ecografía con Doppler|Hígado nodular, esplenomegalia, ascitis.", "Fibrosis no invasiva|Elastografía y puntajes|Evitan la biopsia en muchos casos.", "Causa|Serologías, metabólico, autoinmunidad|Tratamiento específico."),
      q("B", "rcir-dx-1", "diagnostico", 2, "¿Qué estudio no invasivo estima la fibrosis hepática?", "La elastografía, que mide la rigidez del hígado, junto con puntajes de laboratorio.",
        "+La elastografía|Mide la rigidez del hígado.",
        "-La radiografía de abdomen|No mide la fibrosis.",
        "-El electrocardiograma|No mide la fibrosis.",
        "-La espirometría|No mide la fibrosis."),
    ]),

    criterios: s("easl-cirrosis", [
      t("A", "Peritonitis bacteriana espontánea: recuento de neutrófilos en líquido ascítico por encima del umbral, sin foco quirúrgico. Síndrome hepatorrenal: lesión renal en cirrosis con ascitis, sin respuesta a la expansión con albúmina, sin shock, sin nefrotóxicos y sin daño renal estructural. Hipertensión portal clínicamente significativa: medición del gradiente o criterios no invasivos."),
      q("C", "rcir-cri-1", "diagnostico", 3, "¿Qué hay que descartar antes de diagnosticar un síndrome hepatorrenal?", "Hipovolemia (con expansión con albúmina), shock, uso de nefrotóxicos y daño renal estructural.",
        "+Hipovolemia, shock, nefrotóxicos y daño estructural|Es un diagnóstico de exclusión.",
        "-Nada, se diagnostica con la creatinina sola|Es de exclusión.",
        "-Solo una infección urinaria|No alcanza.",
        "-La hipertensión arterial|No es el criterio."),
    ], ["Umbrales de neutrófilos y criterios del síndrome hepatorrenal según la guía vigente."]),

    laboratorio: s("easl-cirrosis harrison-cirrosis", [
      t("A", "Bilirrubina, albúmina, RIN (función de síntesis), transaminasas (pueden ser normales), fosfatasa alcalina, plaquetas bajas por hiperesplenismo, sodio, creatinina, glucemia, alfafetoproteína según la guía. Líquido ascítico: recuento celular, proteínas, gradiente de albúmina suero-ascitis (mayor o igual a 1,1 g/dl sugiere hipertensión portal), cultivo en frascos de hemocultivo."),
      q("B", "rcir-lab-1", "diagnostico", 2, "¿Qué indica un gradiente de albúmina suero-ascitis alto?", "Que la ascitis se debe a hipertensión portal, como en la cirrosis o la insuficiencia cardíaca.",
        "+Que la ascitis se debe a hipertensión portal|Como en la cirrosis.",
        "-Que es una ascitis por cáncer siempre|Suele dar gradiente bajo.",
        "-Que no hay ascitis|No es lo que mide.",
        "-Que hay tuberculosis peritoneal|Suele dar gradiente bajo."),
    ]),

    imagenes: s("easl-cirrosis", [
      t("A", "Ecografía con Doppler: hígado nodular, bazo grande, ascitis, flujo portal, trombosis portal, nódulos sospechosos. Elastografía para la fibrosis. Tomografía o resonancia con contraste para caracterizar nódulos sospechosos de carcinoma. Endoscopía digestiva alta para buscar várices."),
      q("A", "rcir-img-1", "diagnostico", 1, "¿Qué estudio se usa para rastrear el carcinoma hepatocelular en la cirrosis?", "La ecografía abdominal periódica, cada seis meses según la guía.",
        "+La ecografía periódica|Cada seis meses según la guía.",
        "-La radiografía de tórax|No rastrea el carcinoma.",
        "-La colonoscopía|No rastrea el carcinoma.",
        "-Ninguno|El rastreo es recomendado."),
    ]),

    diferenciales: s("harrison-cirrosis", [
      t("A", "Ascitis no cirrótica: insuficiencia cardíaca, carcinomatosis peritoneal, tuberculosis peritoneal, síndrome nefrótico, pancreatitis. Encefalopatía: hipoglucemia, alcohol, abstinencia, hematoma subdural, infección del sistema nervioso, fármacos. Ictericia: obstrucción biliar, hepatitis aguda, hemólisis."),
      q("B", "rcir-dif-1", "diferencial", 2, "Un cirrótico alcohólico confuso que se cayó. ¿Qué tenés que descartar además de la encefalopatía?", "Un hematoma subdural con tomografía, la hipoglucemia y la abstinencia o la intoxicación alcohólica.",
        "+Hematoma subdural, hipoglucemia y abstinencia|La caída obliga a una tomografía.",
        "-Nada, es encefalopatía seguro|Hay diferenciales graves.",
        "-Una conjuntivitis|No explica el cuadro.",
        "-Un esguince|No explica la confusión."),
    ]),

    "tto-no-farmacologico": s("easl-cirrosis", [
      t("A", "Abstinencia total de alcohol, alimentación con aporte adecuado de proteínas y calorías, colación nocturna, restricción moderada de sodio si hay ascitis, actividad física para preservar la masa muscular, evitar antiinflamatorios y sedantes, vacunación, paracentesis de gran volumen, ligadura de várices, derivación portosistémica intrahepática en casos seleccionados, trasplante hepático."),
      q("A", "rcir-tnf-1", "terapeutica", 1, "¿Hay que restringir las proteínas en la dieta de un cirrótico?", "No: necesita un aporte adecuado de proteínas, porque la desnutrición y la sarcopenia empeoran el pronóstico.",
        "+No, necesita proteínas adecuadas|La desnutrición empeora el pronóstico.",
        "-Sí, siempre al mínimo|Empeora la desnutrición.",
        "-Sí, solo carne roja|No es la recomendación.",
        "-Se suspende toda la comida|Es perjudicial."),
    ]),

    "tto-farmacologico": s("easl-cirrosis goodman-cirrosis", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Ascitis|Espironolactona con furosemida|Controlar sodio, potasio y creatinina",
        "Paracentesis de gran volumen|Albúmina|Según litros extraídos",
        "Várices de riesgo|Betabloqueantes no selectivos o ligadura|Profilaxis primaria",
        "Hemorragia variceal|Vasoactivo, ceftriaxona, ligadura|Transfusión restrictiva",
        "Peritonitis bacteriana|Ceftriaxona y albúmina|Profilaxis secundaria después",
        "Encefalopatía|Lactulosa y rifaximina|Buscar el desencadenante",
        "Síndrome hepatorrenal|Terlipresina con albúmina|Evaluar trasplante",
      ]),
      far("A", "espironolactona"),
      far("A", "furosemida"),
      far("A", "lactulosa"),
      far("B", "betabloqueantes-no-selectivos"),
      far("B", "albumina"),
      far("B", "ceftriaxona"),
      q("A", "rcir-tf-1", "terapeutica", 1, "¿Qué diurético es la base del tratamiento de la ascitis cirrótica?", "La espironolactona, porque bloquea la aldosterona aumentada que retiene sodio.",
        "+La espironolactona|Bloquea la aldosterona aumentada.",
        "-La hidroclorotiazida sola|No es la base.",
        "-El manitol|No se usa para la ascitis.",
        "-La acetazolamida|No es la base."),
      q("B", "rcir-tf-2", "terapeutica", 2, "¿Por qué se da albúmina después de una paracentesis de gran volumen?", "Para prevenir la disfunción circulatoria, la lesión renal y la hiponatremia que pueden aparecer tras extraer mucho líquido.",
        "+Para prevenir la disfunción circulatoria y renal|Tras extraer mucho líquido.",
        "-Para nutrir al paciente|No es su función principal.",
        "-Para curar la cirrosis|No la cura.",
        "-No se da nunca|Está indicada en grandes volúmenes."),
      q("C", "rcir-tf-3", "terapeutica", 3, "¿Por qué se da antibiótico a todo cirrótico con hemorragia digestiva?", "Porque reduce las infecciones, el resangrado y la mortalidad; las infecciones son muy frecuentes en ese contexto.",
        "+Porque reduce infecciones, resangrado y mortalidad|Las infecciones son muy frecuentes.",
        "-Porque frena el sangrado directamente|No es su mecanismo.",
        "-Solo si tiene fiebre|Se da a todos.",
        "-No se da|Está indicado."),
    ], ["Dosis, proporciones y esquemas según la guía vigente."]),

    mecanismos: s("goodman-cirrosis", [
      t("A", "Espironolactona: antagonista de la aldosterona en el túbulo colector. Furosemida: inhibe el cotransportador Na-K-2Cl en el asa de Henle. Betabloqueantes no selectivos: bajan el gasto y el flujo esplácnico. Terlipresina y octreotide: vasoconstricción esplácnica que baja la presión portal. Lactulosa: acidifica el colon y reduce la absorción de amoníaco. Rifaximina: antibiótico no absorbible que reduce las bacterias productoras de amoníaco."),
      q("B", "rcir-mec-1", "terapeutica", 2, "¿Por qué la rifaximina se usa en la encefalopatía hepática?", "Porque es un antibiótico que casi no se absorbe y reduce las bacterias intestinales que producen amoníaco.",
        "+Porque reduce las bacterias que producen amoníaco|Casi no se absorbe.",
        "-Porque sube la albúmina|No es su mecanismo.",
        "-Porque es un diurético|Es un antibiótico intestinal.",
        "-Porque baja la presión portal|No es su mecanismo principal."),
    ]),

    indicaciones: s("easl-cirrosis", [
      t("A", "Paracentesis diagnóstica: toda ascitis nueva, todo ingreso por descompensación, sospecha de infección. Paracentesis de gran volumen: ascitis a tensión o refractaria. Endoscopía: búsqueda de várices y hemorragia digestiva. Derivación portosistémica intrahepática: ascitis refractaria y hemorragia de alto riesgo. Trasplante: MELD elevado, descompensaciones o carcinoma dentro de criterios."),
      q("A", "rcir-ind-1", "diagnostico", 1, "¿Cuándo hay que hacer una paracentesis diagnóstica en un cirrótico?", "En toda ascitis nueva, en todo ingreso por descompensación y ante sospecha de infección.",
        "+Ascitis nueva, descompensación o sospecha de infección|Para buscar peritonitis bacteriana.",
        "-Nunca|Es clave para el diagnóstico.",
        "-Solo si tiene fiebre muy alta|Puede no tener fiebre.",
        "-Solo después del alta|Se hace al ingreso."),
    ]),

    adversos: s("goodman-cirrosis", [
      t("A", "Espironolactona: hiperpotasemia, ginecomastia dolorosa. Furosemida: hipopotasemia, hiponatremia, lesión renal. Betabloqueantes: hipotensión, bradicardia. Lactulosa: diarrea y deshidratación en exceso. Terlipresina: isquemia, sobrecarga de volumen. Los antiinflamatorios, los aminoglucósidos y el contraste en exceso dañan el riñón del cirrótico. Los sedantes desencadenan encefalopatía."),
      q("B", "rcir-adv-1", "terapeutica", 2, "¿Qué alteración electrolítica vigilás con espironolactona?", "La hiperpotasemia, sobre todo con insuficiencia renal o con IECA.",
        "+La hiperpotasemia|Sobre todo con insuficiencia renal.",
        "-La hipercalcemia|No es lo típico.",
        "-La hipoglucemia|No es lo típico.",
        "-Ninguna|La hiperpotasemia es un riesgo real."),
    ]),

    "comp-agudas": s("easl-cirrosis harrison-cirrosis", [
      t("A", "Hemorragia por várices, peritonitis bacteriana espontánea y otras infecciones, encefalopatía hepática, síndrome hepatorrenal y lesión renal aguda, hiponatremia grave, falla hepática aguda sobre crónica, trombosis portal, hidrotórax hepático."),
      q("B", "rcir-ca-1", "clinica", 2, "Un cirrótico con ascitis empeora con confusión y creatinina en aumento, sin fiebre. ¿Qué hacés primero?", "Una paracentesis diagnóstica para descartar peritonitis bacteriana, porque puede no dar fiebre.",
        "+Una paracentesis diagnóstica|La peritonitis puede no dar fiebre.",
        "-Aumento los diuréticos|Puede empeorar la función renal.",
        "-Lo mando a su casa|Necesita evaluación.",
        "-Le doy un sedante|Empeora la encefalopatía."),
    ]),

    "comp-cronicas": s("easl-cirrosis", [
      t("A", "Carcinoma hepatocelular, desnutrición y sarcopenia, osteoporosis, ascitis refractaria, encefalopatía recurrente, síndrome hepatopulmonar e hipertensión portopulmonar, diabetes, fragilidad. La calidad de vida se deteriora con las descompensaciones repetidas."),
      q("B", "rcir-cc-1", "integracion", 2, "¿Qué complicación crónica empeora el pronóstico y se trata con nutrición y ejercicio?", "La sarcopenia, la pérdida de masa muscular, frecuente en la cirrosis.",
        "+La sarcopenia|Se trata con nutrición y ejercicio.",
        "-La miopía|No tiene relación.",
        "-La caída del cabello|No es la complicación clave.",
        "-La hipertensión arterial|No es lo típico."),
    ]),

    pronostico: s("easl-cirrosis", [
      t("A", "La cirrosis compensada puede durar muchos años; tras la primera descompensación la supervivencia cae mucho. El MELD y el Child-Pugh estiman el pronóstico. Tratar la causa (abstinencia, curación de la hepatitis C, supresión de la hepatitis B) puede recompensar al paciente. El trasplante cambia el pronóstico en los candidatos."),
      q("A", "rcir-pro-1", "clinica", 1, "¿Qué medida puede hacer que un cirrótico alcohólico descompensado vuelva a compensarse?", "La abstinencia sostenida de alcohol.",
        "+La abstinencia sostenida de alcohol|Puede recompensar al paciente.",
        "-Tomar menos agua|No tiene efecto.",
        "-Aumentar el alcohol de a poco|Empeora el daño.",
        "-Ninguna|La abstinencia puede cambiar mucho la evolución."),
    ]),

    prevencion: s("easl-cirrosis", [
      t("A", "Reducción del consumo de alcohol, vacunación contra hepatitis B, tamizaje y tratamiento de las hepatitis B y C, prevención y tratamiento de la obesidad y la diabetes, evitar la transmisión parenteral de virus. En los cirróticos: vacunación contra hepatitis A y B, neumococo y gripe, profilaxis de sangrados y de infecciones según corresponda."),
      q("A", "rcir-pre-1", "integracion", 1, "¿Qué medida de salud pública previene muchas cirrosis por virus?", "La vacunación contra la hepatitis B y el tamizaje y tratamiento de la hepatitis C.",
        "+Vacunar contra hepatitis B y tratar la hepatitis C|Previenen la cirrosis viral.",
        "-Tomar vitaminas|No previene la cirrosis.",
        "-Evitar el sol|No tiene relación.",
        "-Hacer una radiografía al año|No previene."),
    ]),

    seguimiento: s("easl-cirrosis", [
      t("A", "Control clínico y de laboratorio periódico, ecografía cada seis meses para el carcinoma, búsqueda y seguimiento de várices, ajuste de diuréticos con control de electrolitos y creatinina, evaluación nutricional, salud mental y consumo de alcohol, cálculo del MELD y derivación a trasplante a tiempo."),
      q("B", "rcir-seg-1", "integracion", 2, "¿Cuándo conviene derivar a un cirrótico a evaluación de trasplante?", "Cuando tiene una descompensación, un MELD elevado o un carcinoma hepatocelular dentro de criterios, sin esperar al final.",
        "+Ante descompensación, MELD alto o carcinoma en criterios|Sin esperar al final.",
        "-Solo cuando está en coma|Es demasiado tarde.",
        "-Nunca|El trasplante cambia el pronóstico.",
        "-Solo si es joven siempre|La edad sola no define."),
    ], ["Criterios de derivación a trasplante vigentes."]),

    comunitaria: s("easl-cirrosis", [
      t("A", "Las políticas de alcohol (precio, disponibilidad, publicidad), la vacunación, el acceso a los antivirales para hepatitis y la prevención de la obesidad reducen la carga de cirrosis. El estigma del consumo de alcohol puede retrasar la consulta y el acceso al trasplante; el abordaje debe ser sin juicios y con tratamiento del trastorno por consumo."),
      q("A", "rcir-com-1", "integracion", 1, "¿Por qué el estigma del alcohol perjudica a los pacientes con cirrosis?", "Porque retrasa la consulta, el tratamiento del consumo y el acceso al trasplante.",
        "+Porque retrasa la consulta y el tratamiento|También el acceso al trasplante.",
        "-Porque mejora la adherencia|No la mejora.",
        "-No tiene efecto|Retrasa la atención.",
        "-Porque cura el consumo|No lo cura."),
    ]),

    integracion: s("easl-cirrosis harrison-cirrosis", [
      tab("A", "Cirrosis en otras áreas", "Área|Qué hay que saber", [
        "Nefrología|Síndrome hepatorrenal y nefrotóxicos",
        "Infectología|Peritonitis bacteriana y vacunas",
        "Gastroenterología|Várices y hemorragia",
        "Oncología|Carcinoma hepatocelular",
        "Salud mental|Trastorno por consumo de alcohol",
        "Farmacología|Ajustar dosis; evitar sedantes y antiinflamatorios",
      ]),
      q("B", "rcir-int-1", "integracion", 2, "¿Qué analgésico conviene en un cirrótico con dolor leve?", "El paracetamol en dosis bajas, evitando los antiinflamatorios por el riesgo renal y de sangrado.",
        "+Paracetamol en dosis bajas|Evitando los antiinflamatorios.",
        "-Ibuprofeno en dosis altas|Daña el riñón y favorece el sangrado.",
        "-Diclofenac inyectable|Daña el riñón.",
        "-Benzodiacepinas|No son analgésicos y empeoran la encefalopatía."),
    ]),

    casos: s("easl-cirrosis harrison-cirrosis", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Héctor, 58 años, alcohol diario por años, con ascitis nueva. ¿Qué hacés?", "Paracentesis diagnóstica, laboratorio de función hepática y causa, ecografía con Doppler, restricción moderada de sodio, espironolactona con furosemida, abstinencia con apoyo, endoscopía para várices, vacunas y cálculo del MELD."),
      trib("B", "Caso 2 (ficticio). Graciela, 62 años, cirrosis por hepatitis C, vomita sangre y está taquicárdica. ¿Qué hacés?", "Vía aérea, dos accesos, transfusión restrictiva, vasoactivo, ceftriaxona, endoscopía en las primeras horas con ligadura, y luego profilaxis secundaria con betabloqueantes y ligaduras."),
      trib("C", "Caso 3 (ficticio). Oscar, 55 años, cirrótico, confuso con asterixis y constipado hace cuatro días. ¿Qué hacés?", "Busco desencadenantes (constipación, infección con paracentesis, sangrado, electrolitos, sedantes), indico lactulosa hasta dos o tres deposiciones, protejo la vía aérea si empeora y agrego rifaximina si recurre."),
    ]),

    preguntas: s("robbins-cirrosis guyton-cirrosis", [
      trib("B", "¿Por qué la albúmina baja en la cirrosis?", "Porque el hígado la sintetiza y en la insuficiencia hepática produce menos."),
      trib("B", "¿Por qué las plaquetas bajan en la cirrosis?", "Por el hiperesplenismo y por la menor producción de trombopoyetina en el hígado."),
      trib("C", "¿Por qué se transfunde de forma restrictiva en la hemorragia variceal?", "Porque reponer de más aumenta la presión portal y el riesgo de resangrado."),
      trib("C", "¿Por qué el síndrome hepatorrenal es funcional?", "Porque el riñón es estructuralmente normal: la falla se debe a la vasoconstricción renal extrema por la circulación alterada."),
    ]),

    bibliografia: s("easl-cirrosis harrison-cirrosis robbins-cirrosis guyton-cirrosis goodman-cirrosis argente-cirrosis", [
      t("A", "El manejo sigue las guías de la Asociación Europea para el Estudio del Hígado y los tratados de medicina interna, patología, fisiología, farmacología y semiología. Los puntajes, dosis y criterios se cotejan con la edición vigente."),
    ]),
  },
};
