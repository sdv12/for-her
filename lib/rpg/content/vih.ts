import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de infección por VIH. Esquemas, umbrales de CD4 para profilaxis, algoritmos diagnósticos y dosis en "verificar".
 */

export const FARMACOS_VIH: Record<string, Farmaco> = {
  antirretrovirales: {
    id: "antirretrovirales",
    nombre: "Tratamiento antirretroviral (por ejemplo, dolutegravir con tenofovir y lamivudina o emtricitabina)",
    grupo: "Antirretrovirales: inhibidores de la integrasa e inhibidores nucleósidos de la transcriptasa inversa",
    diana: "Transcriptasa inversa e integrasa del VIH.",
    mecanismo: "Los inhibidores nucleósidos o nucleótidos de la transcriptasa inversa, como tenofovir, lamivudina y emtricitabina, se incorporan a la cadena de ADN viral y la terminan. Los inhibidores de la integrasa, como el dolutegravir, impiden que el ADN viral se integre en el genoma de la célula. Combinar fármacos de distintas clases suprime la replicación y evita la resistencia.",
    efectos: "Llevan la carga viral a niveles indetectables, permiten que se recuperen los linfocitos CD4, evitan las infecciones oportunistas y el sida, y con carga indetectable sostenida el virus no se transmite por vía sexual.",
    indicaciones: "Toda persona con VIH, lo antes posible después del diagnóstico, cualquiera sea el recuento de CD4. Prevención de la transmisión vertical. Profilaxis posexposición. Profilaxis preexposición con tenofovir y emtricitabina en personas con riesgo alto.",
    contraindicaciones: "Dependen del fármaco: el tenofovir disoproxil se ajusta o evita con filtrado bajo; algunos fármacos tienen interacciones que obligan a cambiar el esquema.",
    adversos: "Tenofovir disoproxil: daño renal tubular y pérdida de densidad ósea. Dolutegravir: insomnio, cefalea, aumento de peso, leve aumento de la creatinina sin daño renal real. Abacavir: hipersensibilidad grave en portadores de HLA-B*57:01.",
    interacciones: "La rifampicina baja los niveles de dolutegravir (se ajusta la dosis). Los antiácidos con magnesio, aluminio, calcio o hierro reducen la absorción de los inhibidores de la integrasa: se separan las tomas. Los inhibidores de proteasa potenciados interactúan con muchos fármacos.",
    eleccion: "Se elige un esquema de alta barrera a la resistencia, una vez al día, con pocas interacciones; la adherencia sostenida es la clave del éxito.",
    fuentes: ["goodman-vih", "msal-vih", "oms-vih"],
    verificar: ["Esquemas preferidos, ajustes por embarazo, función renal e interacciones según la guía nacional vigente."],
  },
  "trimetoprima-sulfametoxazol": {
    id: "trimetoprima-sulfametoxazol",
    nombre: "Trimetoprima-sulfametoxazol (cotrimoxazol)",
    grupo: "Antimicrobianos: inhibidores de la síntesis de folato",
    diana: "Dihidropteroato sintetasa (sulfametoxazol) y dihidrofolato reductasa (trimetoprima) de bacterias y algunos parásitos y hongos.",
    mecanismo: "Bloquea dos pasos sucesivos de la síntesis de folato en el microorganismo: el sulfametoxazol compite con el ácido paraaminobenzoico y la trimetoprima inhibe la dihidrofolato reductasa. Sin folato, el microorganismo no fabrica ADN. Los seres humanos toman el folato de la dieta.",
    efectos: "Activo contra Pneumocystis jirovecii, Toxoplasma gondii, muchas enterobacterias, Staphylococcus aureus y otros.",
    indicaciones: "Profilaxis primaria y secundaria de la neumonía por Pneumocystis y de la toxoplasmosis en personas con VIH con CD4 bajos; tratamiento de la neumonía por Pneumocystis; algunas infecciones urinarias y de piel según sensibilidad.",
    contraindicaciones: "Alergia a las sulfas, anemia megaloblástica por déficit de folato, último trimestre del embarazo según el balance, insuficiencia renal o hepática grave, déficit de glucosa-6-fosfato deshidrogenasa con precaución.",
    adversos: "Rash, que es más frecuente en personas con VIH, y raramente reacciones graves como el síndrome de Stevens-Johnson; citopenias, hiperpotasemia (la trimetoprima actúa como un diurético ahorrador de potasio), aumento de la creatinina, hepatitis.",
    interacciones: "Aumenta el efecto de la warfarina y de la fenitoína; con IECA, ARA2 o espironolactona sube el potasio; con metotrexato aumenta la toxicidad medular.",
    eleccion: "Se elige como profilaxis por su eficacia frente a Pneumocystis y Toxoplasma a la vez y su bajo costo; se suspende cuando los CD4 se recuperan de forma sostenida con el tratamiento antirretroviral.",
    fuentes: ["goodman-vih", "msal-vih"],
    verificar: ["Umbrales de CD4 para iniciar y suspender la profilaxis, y dosis según la guía vigente."],
  },
};

export const VIH_ORAL: PreguntaOral[] = [
  oral("rvih-or-fp", 1, "fp-molecular", "¿Cómo produce el VIH la inmunodeficiencia?",
    "El VIH es un retrovirus que entra a los linfocitos T CD4 uniéndose al receptor CD4 y a un correceptor, CCR5 o CXCR4. Con la transcriptasa inversa copia su ARN a ADN, que la integrasa inserta en el genoma de la célula, y la proteasa madura las partículas nuevas. La replicación continua destruye linfocitos CD4, sobre todo los del intestino desde el inicio, y genera una activación inmune crónica. Cuando los CD4 caen mucho aparecen las infecciones oportunistas: es el sida.",
    "rvih-or-agudo",
    "Entrada por CD4 y correceptor|cd4;ccr5|¿Cómo entra el virus?|Se une al receptor CD4 y a un correceptor como CCR5 o CXCR4.",
    "Transcriptasa inversa e integrasa|transcriptasa inversa;integrasa|¿Cómo se integra al genoma?|La transcriptasa inversa lo copia a ADN y la integrasa lo inserta.",
    "Caída de CD4 e infecciones oportunistas|oportunistas;sida|¿Qué pasa cuando caen los CD4?|Aparecen infecciones oportunistas: es el sida."),
  oral("rvih-or-agudo", 2, "manifestaciones", "¿Cómo se presenta la infección aguda por VIH?",
    "Entre dos y cuatro semanas después de la exposición puede aparecer un síndrome retroviral agudo, parecido a una mononucleosis: fiebre, faringitis, adenopatías, rash, mialgias, úlceras orales o genitales, a veces meningitis aséptica. En ese momento la carga viral es muy alta y el riesgo de transmisión es máximo. Las pruebas de anticuerpos pueden ser negativas en el período de ventana, por eso se usan pruebas de cuarta generación con antígeno p24 o la carga viral.",
    null,
    "Síndrome parecido a mononucleosis|mononucleosis;fiebre|¿Cómo se ve?|Como una mononucleosis: fiebre, faringitis, adenopatías y rash.",
    "Carga viral muy alta y máxima transmisión|carga viral es muy alta;transmision|¿Por qué importa reconocerla?|Porque la carga viral es muy alta y la transmisión es máxima.",
    "Período de ventana: cuarta generación o carga viral|ventana;p24|¿Qué prueba usás?|Una de cuarta generación con antígeno p24 o la carga viral."),
  oral("rvih-or-dx", 1, "diagnostico", "¿Cómo diagnostica la infección por VIH?",
    "Ofrezco la prueba con asesoramiento y consentimiento, a toda persona que la pida o tenga riesgo y en el control del embarazo. Uso una prueba de tamizaje de cuarta generación, que detecta anticuerpos y antígeno p24, o una prueba rápida. Si es reactiva, la confirmo según el algoritmo nacional, con otra prueba o con carga viral. Con el diagnóstico confirmado, pido CD4, carga viral y estudios basales, y vinculo a la persona con el tratamiento.",
    null,
    "Ofrecer la prueba con consentimiento|consentimiento;ofrezco|¿Cómo la ofrecés?|Con asesoramiento y consentimiento, a quien la pida o tenga riesgo y en el embarazo.",
    "Tamizaje de cuarta generación o prueba rápida|cuarta generacion;prueba rapida|¿Qué prueba usás?|Una de cuarta generación o una prueba rápida.",
    "Confirmar según el algoritmo|confirmo;algoritmo|¿Y si es reactiva?|La confirmo según el algoritmo nacional, con otra prueba o carga viral.",
    "CD4, carga viral y vinculación|cd4;vinculo|¿Qué hacés con el diagnóstico confirmado?|Pido CD4 y carga viral y vinculo con el tratamiento."),
  oral("rvih-or-tar", 1, "tto-farmacologico", "¿Cuándo y con qué empieza el tratamiento antirretroviral?",
    "Lo empiezo en toda persona con VIH, lo antes posible después del diagnóstico, independientemente de los CD4, incluso el mismo día si está preparada, salvo en algunas infecciones como la meningitis criptocócica o tuberculosa, donde se espera unas semanas. Uso un esquema de tres fármacos o un esquema de dos con alta barrera, por ejemplo un inhibidor de la integrasa como dolutegravir con dos inhibidores nucleósidos. El objetivo es la carga viral indetectable.",
    "rvih-or-iei",
    "Para todos, lo antes posible|lo antes posible;independientemente|¿A quién y cuándo?|A toda persona con VIH, lo antes posible, cualquiera sea el CD4.",
    "Excepción: meningitis criptocócica o tuberculosa|meningitis criptococica;tuberculosa|¿Cuándo esperás unas semanas?|En la meningitis criptocócica o tuberculosa.",
    "Inhibidor de la integrasa más dos nucleósidos|dolutegravir;integrasa|¿Qué esquema?|Por ejemplo dolutegravir con dos inhibidores nucleósidos.",
    "Objetivo: carga viral indetectable|indetectable|¿Cuál es el objetivo?|Llegar a la carga viral indetectable y sostenerla."),
  oral("rvih-or-iei", 2, "comunitaria", "¿Qué significa indetectable igual a intransmisible?",
    "Que una persona con VIH en tratamiento con carga viral indetectable sostenida durante al menos seis meses no transmite el virus por vía sexual. Es un mensaje basado en evidencia sólida que ayuda a reducir el estigma, motiva la adherencia y es una herramienta de prevención. Se sigue recomendando el preservativo para prevenir otras infecciones de transmisión sexual.",
    null,
    "Carga indetectable sostenida no transmite por vía sexual|no transmite;via sexual|¿Qué afirma?|Que con carga indetectable sostenida no se transmite el virus por vía sexual.",
    "Reduce el estigma y motiva la adherencia|estigma;adherencia|¿Para qué sirve el mensaje?|Para reducir el estigma y motivar la adherencia.",
    "Preservativo para otras infecciones|preservativo|¿Se deja el preservativo?|No: sigue recomendado para otras infecciones de transmisión sexual."),
  oral("rvih-or-oport", 2, "comp-agudas", "¿Qué infecciones oportunistas busca según el recuento de CD4?",
    "Con CD4 moderadamente bajos aparecen la tuberculosis, que puede darse con cualquier recuento, la candidiasis oral y el zóster. Con CD4 más bajos aparece la neumonía por Pneumocystis, y con recuentos muy bajos la toxoplasmosis cerebral, la meningitis criptocócica, la infección por citomegalovirus y el complejo Mycobacterium avium. Indico profilaxis con trimetoprima-sulfametoxazol por debajo del umbral, y siempre busco tuberculosis.",
    null,
    "Tuberculosis con cualquier recuento|tuberculosis|¿Qué infección aparece con cualquier CD4?|La tuberculosis, que aparece con cualquier recuento.",
    "Pneumocystis con CD4 bajos|pneumocystis|¿Qué neumonía aparece con CD4 bajos?|La neumonía por Pneumocystis jirovecii.",
    "Toxoplasmosis y criptococo con CD4 muy bajos|toxoplasmosis;criptococica|¿Y con CD4 muy bajos?|Toxoplasmosis cerebral, meningitis criptocócica y citomegalovirus.",
    "Profilaxis con trimetoprima-sulfametoxazol|trimetoprima-sulfametoxazol|¿Qué profilaxis indicás?|Trimetoprima-sulfametoxazol por debajo del umbral de CD4."),
  oral("rvih-or-vertical", 2, "prevencion", "¿Cómo previene la transmisión vertical del VIH?",
    "Ofreciendo la prueba de VIH en el control prenatal, en cada trimestre según la guía y en el parto si no hay resultado. La embarazada con VIH recibe tratamiento antirretroviral lo antes posible para llegar al parto con carga viral indetectable. Según la carga viral cerca del parto se decide la vía de parto y el uso de zidovudina intraparto. El recién nacido recibe profilaxis antirretroviral, y en la Argentina se recomienda reemplazar la lactancia materna con fórmula.",
    null,
    "Prueba de VIH en el embarazo|prueba de vih;prenatal|¿Cuándo la buscás?|En el control prenatal y en el parto si no hay resultado.",
    "Tratamiento para llegar indetectable al parto|indetectable;parto|¿Qué buscás con el tratamiento?|Llegar al parto con carga viral indetectable.",
    "Profilaxis del recién nacido|recien nacido;profilaxis|¿Qué recibe el bebé?|Recibe profilaxis antirretroviral desde el nacimiento.",
    "Reemplazo de la lactancia|lactancia|¿Y la lactancia?|En la Argentina se recomienda reemplazarla con fórmula."),
];

export const VIH_EXPEDIENTE: ExpedienteManual = {
  id: "vih",
  campaign: "vih",
  resumen:
    "Retrovirus que infecta los linfocitos CD4 y, sin tratamiento, lleva a la inmunodeficiencia y al sida. Se diagnostica con pruebas de cuarta generación o rápidas, confirmadas según el algoritmo. Toda persona con VIH empieza el tratamiento antirretroviral lo antes posible. El objetivo es la carga viral indetectable, que además impide la transmisión sexual. Con CD4 bajos se indican profilaxis y se busca tuberculosis.",
  relacionados: ["tbc", "its", "embarazo", "meningitis", "nac"],
  oral: VIH_ORAL,
  secciones: {
    definicion: s("msal-vih oms-vih", [
      t("A", "La infección por el virus de la inmunodeficiencia humana es una infección crónica que, sin tratamiento, destruye progresivamente los linfocitos T CD4 y produce inmunodeficiencia. El sida es la etapa avanzada, definida por la aparición de enfermedades marcadoras (infecciones oportunistas, algunos tumores) o por un recuento de CD4 muy bajo. Con tratamiento, la expectativa de vida se acerca a la de la población general."),
      q("A", "rvih-def-1", "conocimiento", 1, "¿Es lo mismo VIH que sida?", "No: el VIH es la infección; el sida es la etapa avanzada con inmunodeficiencia grave, que el tratamiento evita.",
        "+No, el sida es la etapa avanzada de la infección|El tratamiento la evita.",
        "-Sí, son sinónimos|El sida es una etapa.",
        "-El sida es otra enfermedad sin relación|Es la etapa avanzada del VIH.",
        "-El VIH es la etapa final del sida|Es al revés."),
    ]),

    clasificacion: s("msal-vih oms-vih", [
      tab("A", "Etapas (orientativas)", "Etapa|Qué pasa|Clínica", [
        "Infección aguda|Replicación masiva, carga viral muy alta|Síndrome retroviral agudo o sin síntomas",
        "Crónica asintomática|Caída lenta de CD4 durante años|Pocos síntomas; adenopatías",
        "Sintomática|CD4 más bajos|Candidiasis, zóster, pérdida de peso, diarrea",
        "Sida|CD4 muy bajos o enfermedad marcadora|Infecciones oportunistas, tumores",
      ]),
      q("B", "rvih-cla-1", "clinica", 2, "¿Qué hallazgo define el sida aunque el recuento de CD4 no se conozca?", "Una enfermedad marcadora, como la neumonía por Pneumocystis, la toxoplasmosis cerebral o el sarcoma de Kaposi.",
        "+Una enfermedad marcadora de sida|Por ejemplo, Pneumocystis o toxoplasmosis.",
        "-Un resfrío común|No es una enfermedad marcadora.",
        "-Una prueba rápida reactiva sola|Indica infección, no sida.",
        "-La fiebre aislada|No define el sida."),
    ], ["Criterios de etapa y enfermedades marcadoras según la guía vigente."]),

    epidemiologia: s("oms-vih msal-vih", [
      t("A", "Millones de personas viven con VIH en el mundo. En la Argentina, una parte de las personas con VIH no conoce su diagnóstico y muchos diagnósticos son tardíos. La vía de transmisión más frecuente es la sexual. El diagnóstico temprano y el tratamiento eficaz cambiaron la enfermedad de mortal a crónica controlable."),
      q("A", "rvih-epi-1", "conocimiento", 1, "¿Cuál es la vía de transmisión más frecuente del VIH?", "La vía sexual sin preservativo.",
        "+La vía sexual sin preservativo|Es la más frecuente.",
        "-Compartir vasos o cubiertos|No transmite el VIH.",
        "-Picaduras de mosquitos|No transmiten el VIH.",
        "-Darse la mano|No transmite el VIH."),
    ]),

    etiologia: s("mandell-vih robbins-vih", [
      t("A", "El VIH es un retrovirus del género lentivirus. El VIH-1 causa la gran mayoría de las infecciones en el mundo; el VIH-2 es menos frecuente y menos virulento. Se transmite por relaciones sexuales, por sangre (compartir material de inyección, transfusiones no controladas, accidentes con agujas) y de la madre al hijo en el embarazo, el parto y la lactancia."),
      q("A", "rvih-eti-1", "integracion", 1, "¿Qué fluidos transmiten el VIH?", "La sangre, el semen, el fluido vaginal y la leche materna; no la saliva, el sudor ni las lágrimas.",
        "+Sangre, semen, fluido vaginal y leche materna|No la saliva, el sudor ni las lágrimas.",
        "-La saliva por compartir el mate|No transmite el VIH.",
        "-El sudor en un abrazo|No transmite el VIH.",
        "-Las lágrimas|No transmiten el VIH."),
    ]),

    factores: s("msal-vih oms-vih", [
      t("A", "Relaciones sexuales sin preservativo, muchas parejas, otras infecciones de transmisión sexual (sobre todo las ulcerativas como la sífilis y el herpes), compartir material de inyección, exposición ocupacional a sangre, falta de acceso a la prueba y al tratamiento, estigma y discriminación que alejan de los servicios. La carga viral alta de la pareja aumenta mucho el riesgo; la indetectable lo anula por vía sexual."),
      q("B", "rvih-fac-1", "integracion", 2, "¿Por qué una sífilis aumenta el riesgo de adquirir el VIH?", "Porque las úlceras genitales rompen la barrera de la mucosa y concentran células inflamatorias con receptores para el virus.",
        "+Porque las úlceras rompen la mucosa y atraen células blanco|Facilitan la entrada del virus.",
        "-Porque la sífilis es el mismo virus|Es una bacteria distinta.",
        "-No lo aumenta|Lo aumenta.",
        "-Porque produce inmunidad contra el VIH|No da inmunidad contra el virus."),
    ]),

    anatomia: s("robbins-vih", [
      t("A", "Las mucosas genital y rectal tienen células dendríticas y linfocitos CD4 que son las primeras células infectadas. El tejido linfoide asociado al intestino concentra una gran proporción de los linfocitos CD4 del cuerpo y es devastado en la infección aguda. Los ganglios linfáticos son reservorio y sitio de replicación. El sistema nervioso central y otros reservorios dificultan la erradicación."),
      corr("B", "Tejido linfoide del intestino", "Concentra muchos linfocitos CD4 de memoria", "Depleción en la infección aguda", "Pérdida de la barrera intestinal, translocación bacteriana y activación inmune crónica"),
      q("C", "rvih-ana-1", "fisiopatologia", 3, "¿Por qué la infección por VIH produce activación inmune crónica?", "Porque destruye los CD4 del intestino, se daña la barrera mucosa y pasan productos bacterianos a la sangre, además de la replicación viral persistente.",
        "+Por el daño intestinal con translocación bacteriana y la replicación persistente|Mantiene la inflamación.",
        "-Porque el virus estimula la producción de anticuerpos protectores|No explica la activación crónica.",
        "-Porque el virus vive solo en la piel|Infecta tejidos linfoides.",
        "-No produce activación inmune|La produce."),
    ]),

    histologia: s("robbins-vih", [
      t("A", "En los ganglios hay al principio hiperplasia folicular y luego involución con depleción linfoide. Las infecciones oportunistas dejan sus marcas: quistes de Pneumocystis en los alvéolos con exudado espumoso, inclusiones en ojo de búho del citomegalovirus, levaduras capsuladas del criptococo. El sarcoma de Kaposi muestra células fusiformes con espacios vasculares, asociado al herpesvirus 8."),
      q("B", "rvih-his-1", "integracion", 2, "¿Qué virus se asocia al sarcoma de Kaposi?", "El herpesvirus humano 8, que se asocia al sarcoma de Kaposi.",
        "+El herpesvirus humano 8|Se asocia al sarcoma de Kaposi.",
        "-El virus de la hepatitis A|No se asocia.",
        "-El rinovirus|No se asocia.",
        "-El virus de la gripe|No se asocia."),
    ]),

    fisiologia: s("robbins-vih", [
      t("A", "Los linfocitos T CD4 coordinan la respuesta inmune: activan a los macrófagos, ayudan a los linfocitos B a producir anticuerpos y a los CD8 a matar células infectadas. Su pérdida compromete sobre todo la inmunidad celular: por eso las infecciones oportunistas son intracelulares (micobacterias, hongos, parásitos, virus herpes) y aparecen tumores asociados a virus."),
      q("B", "rvih-fis-1", "fisiopatologia", 2, "¿Por qué la caída de CD4 favorece la tuberculosis?", "Porque los CD4 producen el interferón gamma que activa a los macrófagos para controlar al bacilo y mantener los granulomas.",
        "+Porque los CD4 activan a los macrófagos que controlan al bacilo|Sin ellos se reactiva.",
        "-Porque los CD4 producen el bacilo|No lo producen.",
        "-Porque baja la producción de glóbulos rojos|No es el mecanismo.",
        "-No la favorece|La favorece."),
    ]),

    bioquimica: s("goodman-vih", [
      t("A", "El ciclo del VIH tiene blancos para cada clase de antirretrovirales: entrada (antagonistas de CCR5, inhibidores de la fusión), transcripción inversa (inhibidores nucleósidos y no nucleósidos), integración (inhibidores de la integrasa) y maduración (inhibidores de la proteasa). La transcriptasa inversa comete muchos errores: genera variantes y resistencia si la supresión no es completa."),
      q("B", "rvih-bio-1", "terapeutica", 2, "¿Por qué la mala adherencia genera resistencia en el VIH?", "Porque la transcriptasa inversa comete muchos errores y, con niveles de fármaco insuficientes, se seleccionan las variantes resistentes que siguen replicando.",
        "+Porque con niveles insuficientes se seleccionan variantes resistentes|La transcriptasa comete muchos errores.",
        "-Porque el virus aprende a esconderse|No es la explicación.",
        "-No genera resistencia|Sí la genera si falla la adherencia.",
        "-Porque los fármacos se vencen en el cuerpo|No es el mecanismo."),
    ]),

    "fp-molecular": s("robbins-vih mandell-vih", [
      cad("A", "Ciclo del VIH", "Unión|Gp120 al CD4 y al correceptor|CCR5 o CXCR4.", "Fusión|La gp41 fusiona la envoltura con la membrana|Entra el material viral.", "Transcripción inversa|ARN viral a ADN|Muchos errores: variabilidad.", "Integración|La integrasa inserta el ADN en el genoma|Reservorio latente de por vida.", "Maduración|La proteasa corta las proteínas|Partículas infecciosas nuevas."),
      q("B", "rvih-fpm-1", "terapeutica", 2, "¿Por qué el tratamiento antirretroviral no cura la infección?", "Porque el ADN viral integrado en células de memoria en reposo forma un reservorio latente que los fármacos no eliminan: si se suspende el tratamiento, el virus vuelve.",
        "+Por el reservorio latente de ADN integrado|Si se suspende, el virus vuelve.",
        "-Porque los fármacos no actúan sobre el virus|Suprimen la replicación.",
        "-Porque el virus es una bacteria|Es un virus.",
        "-Sí lo cura|No lo cura, lo controla."),
    ]),

    "fp-sistemica": s("mandell-vih harrison-vih", [
      cad("A", "De la infección al sida", "Aguda|Carga viral muy alta y caída transitoria de CD4|Síndrome retroviral agudo.", "Punto de equilibrio|Carga viral estable|Predice la velocidad de progresión.", "Crónica|Pérdida lenta de CD4 y activación inmune|Años casi sin síntomas.", "Avanzada|CD4 bajos|Infecciones y tumores oportunistas.", "Tratamiento|Supresión viral|Recuperación inmune y vida casi normal."),
      q("A", "rvih-fps-1", "clinica", 1, "¿Por qué una persona puede tener VIH durante años sin síntomas?", "Porque en la fase crónica los CD4 caen lentamente y la inmunidad se mantiene suficiente durante un tiempo: por eso hay que hacer la prueba.",
        "+Porque los CD4 caen lentamente durante años|Por eso hay que hacer la prueba.",
        "-Porque el virus desaparece solo|No desaparece.",
        "-Porque el virus no se replica en esa fase|Se replica.",
        "-No es posible|Es frecuente."),
    ]),

    "anatomia-patologica": s("robbins-vih", [
      t("A", "En el sida: neumonía por Pneumocystis con exudado alveolar espumoso, toxoplasmosis cerebral con abscesos múltiples, criptococosis meníngea, retinitis y colitis por citomegalovirus, micobacteriosis diseminadas, linfomas (sobre todo del sistema nervioso central asociados a Epstein-Barr), sarcoma de Kaposi, carcinoma de cuello uterino y de ano asociados al virus del papiloma, encefalopatía por VIH."),
      q("B", "rvih-ap-1", "integracion", 2, "¿Qué rastreo oncológico se refuerza en las mujeres con VIH?", "El rastreo de cáncer de cuello uterino, por la mayor persistencia del virus del papiloma humano.",
        "+El rastreo de cáncer de cuello uterino|Por la mayor persistencia del virus del papiloma.",
        "-Ningún rastreo|Se refuerza el cervical.",
        "-Solo el de piel|No es el principal.",
        "-El de tiroides siempre|No es el principal."),
    ]),

    manifestaciones: s("mandell-vih harrison-vih", [
      t("A", "Aguda: fiebre, faringitis, adenopatías, rash, úlceras mucosas. Crónica: adenopatías generalizadas, a veces sin síntomas. Avanzada: pérdida de peso, fiebre prolongada, diarrea crónica, candidiasis oral o esofágica, leucoplasia vellosa oral, zóster, dermatitis seborreica, infecciones oportunistas y tumores. Señales de alarma para ofrecer la prueba: tuberculosis, infecciones de transmisión sexual, zóster en jóvenes, candidiasis oral, neumonías repetidas, citopenias inexplicadas."),
      perla("B", "Toda persona con tuberculosis o con una infección de transmisión sexual tiene que recibir la oferta de la prueba de VIH."),
      q("A", "rvih-man-1", "diagnostico", 1, "Un joven tiene candidiasis oral sin causa aparente. ¿Qué le ofrecés?", "La prueba de VIH, porque la candidiasis oral sin causa es una señal de inmunodeficiencia.",
        "+La prueba de VIH|Es una señal de inmunodeficiencia.",
        "-Solo un enjuague bucal sin más|Hay que buscar la causa.",
        "-Una radiografía de cráneo|No responde la pregunta.",
        "-Nada|Es una señal de alarma."),
    ]),

    semiologia: s("harrison-vih", [
      t("A", "Peso, adenopatías, examen de la boca (candidiasis, leucoplasia vellosa, úlceras), piel (sarcoma de Kaposi, zóster, molusco contagioso, dermatitis seborreica), fondo de ojo si los CD4 son muy bajos (retinitis por citomegalovirus), examen neurológico y cognitivo, examen genital y anal en busca de otras infecciones de transmisión sexual, hepatoesplenomegalia."),
      q("B", "rvih-sem-1", "clinica", 2, "¿Por qué se hace fondo de ojo a una persona con VIH y CD4 muy bajos?", "Para buscar retinitis por citomegalovirus, que puede llevar a la ceguera y a veces empieza sin síntomas.",
        "+Para buscar retinitis por citomegalovirus|Puede dejar ceguera.",
        "-Para medir la presión arterial|No es su objetivo.",
        "-Por rutina sin motivo|Tiene un motivo concreto.",
        "-No se hace|Se recomienda con CD4 muy bajos."),
    ]),

    diagnostico: s("msal-vih", [
      cad("A", "Diagnóstico", "Oferta|Prueba con asesoramiento y consentimiento|A quien la pida, con riesgo y en el embarazo.", "Tamizaje|Cuarta generación o prueba rápida|Anticuerpos y antígeno p24.", "Confirmación|Según el algoritmo nacional|Otra prueba o carga viral.", "Evaluación inicial|CD4, carga viral, serologías, laboratorio general|Tuberculosis y otras infecciones.", "Vinculación|Inicio del tratamiento lo antes posible|Apoyo y seguimiento."),
      q("A", "rvih-dx-1", "diagnostico", 1, "¿Qué hacés si una prueba rápida de VIH es reactiva?", "La confirmo según el algoritmo nacional antes de dar el diagnóstico definitivo, y acompaño a la persona.",
        "+La confirmo según el algoritmo y acompaño|No se da el diagnóstico con una sola prueba.",
        "-Doy el diagnóstico definitivo sin confirmar|Hay que confirmar.",
        "-Repito la misma prueba hasta que dé negativa|No es el algoritmo.",
        "-No hago nada|Hay que confirmar y vincular."),
    ], ["Algoritmo diagnóstico vigente del Ministerio de Salud."]),

    criterios: s("msal-vih oms-vih", [
      t("A", "El diagnóstico se basa en el algoritmo nacional con pruebas de tamizaje y confirmatorias o carga viral. El período de ventana es el tiempo desde la infección hasta que las pruebas detectan el virus: más corto con las de cuarta generación y con la carga viral. El éxito del tratamiento se define por la carga viral indetectable; el fracaso virológico, por la carga detectable persistente después del tiempo esperado."),
      q("B", "rvih-cri-1", "diagnostico", 2, "Una persona con una exposición de riesgo hace cinco días tiene una prueba negativa. ¿Descartás la infección?", "No: puede estar en el período de ventana; se evalúa profilaxis posexposición y se repite la prueba según el algoritmo.",
        "+No, puede estar en el período de ventana|Se evalúa profilaxis y se repite la prueba.",
        "-Sí, la descarta para siempre|Puede ser muy temprana.",
        "-Sí, si se siente bien|Los síntomas no descartan.",
        "-No hace falta repetir nunca|Hay que repetir."),
    ], ["Duración del período de ventana y momentos de repetición según la guía vigente."]),

    laboratorio: s("msal-vih", [
      t("A", "Recuento de CD4 (estado inmune y necesidad de profilaxis), carga viral (respuesta al tratamiento), test de resistencia según la situación, hemograma, función renal y hepática, glucemia y lípidos, serologías de hepatitis A, B y C, sífilis, toxoplasmosis, citomegalovirus y Chagas según la región, cribado de tuberculosis, antígeno de criptococo con CD4 muy bajos, prueba de embarazo, HLA-B*57:01 si se considera abacavir."),
      q("B", "rvih-lab-1", "diagnostico", 2, "¿Qué dos estudios guían el seguimiento de una persona con VIH?", "El recuento de CD4, que muestra el estado inmune, y la carga viral, que muestra la respuesta al tratamiento.",
        "+CD4 y carga viral|Estado inmune y respuesta al tratamiento.",
        "-Solo la glucemia|No alcanza.",
        "-La eritrosedimentación|No guía el seguimiento.",
        "-La radiografía de tórax mensual|No es el seguimiento estándar."),
    ]),

    imagenes: s("harrison-vih mandell-vih", [
      t("A", "Radiografía de tórax: infiltrados intersticiales bilaterales en la neumonía por Pneumocystis, cavidades o patrón miliar en la tuberculosis. Tomografía o resonancia de cerebro: lesiones con refuerzo en anillo en la toxoplasmosis y el linfoma, lesiones de la sustancia blanca en la leucoencefalopatía multifocal progresiva. Se piden según los síntomas y los CD4."),
      q("B", "rvih-img-1", "diagnostico", 2, "Persona con VIH y CD4 muy bajos, cefalea, fiebre y hemiparesia; la tomografía muestra lesiones múltiples con refuerzo en anillo. ¿Qué pensás primero?", "Toxoplasmosis cerebral: se inicia tratamiento empírico y se evalúa la respuesta; el linfoma es el diferencial principal.",
        "+Toxoplasmosis cerebral|El linfoma es el diferencial principal.",
        "-Migraña|Hay lesiones estructurales.",
        "-ACV hipertensivo típico|No es lo más probable en este contexto.",
        "-Meningitis viral benigna|No explica las lesiones."),
    ]),

    diferenciales: s("mandell-vih harrison-vih", [
      t("A", "La infección aguda se confunde con mononucleosis, gripe, faringitis estreptocócica o sífilis secundaria. La pérdida de peso y la fiebre prolongada, con tuberculosis, linfoma u otras infecciones. Las adenopatías generalizadas, con linfomas y otras infecciones. Ante una mononucleosis con prueba de Epstein-Barr negativa conviene pensar en VIH agudo."),
      q("B", "rvih-dif-1", "diferencial", 2, "Un joven tiene un cuadro de mononucleosis con prueba de Epstein-Barr negativa y una relación sexual de riesgo reciente. ¿Qué pedís?", "Una prueba de VIH de cuarta generación o carga viral, por sospecha de infección aguda.",
        "+Prueba de cuarta generación o carga viral|Por sospecha de infección aguda.",
        "-Nada, es un resfrío|Hay riesgo de VIH agudo.",
        "-Solo antibióticos|No corresponde.",
        "-Una endoscopía|No responde la pregunta."),
    ]),

    "tto-no-farmacologico": s("msal-vih oms-vih", [
      t("A", "Acompañamiento y apoyo para la adherencia, salud mental, abordaje del consumo de sustancias, alimentación adecuada, actividad física, cesación tabáquica (el riesgo cardiovascular es mayor), vacunación según el calendario para personas con VIH, preservativo para otras infecciones, confidencialidad y derechos, apoyo social y laboral."),
      q("A", "rvih-tnf-1", "integracion", 1, "¿Qué aspecto no farmacológico es clave para el éxito del tratamiento?", "El apoyo a la adherencia, con acompañamiento, abordaje de la salud mental y del consumo de sustancias.",
        "+El apoyo a la adherencia|Sostiene la carga viral indetectable.",
        "-Ocultar el diagnóstico al paciente|Es inaceptable.",
        "-Suspender las vacunas|Las vacunas están indicadas.",
        "-Prohibir la actividad física|Es beneficiosa."),
    ]),

    "tto-farmacologico": s("msal-vih goodman-vih", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Inicio|Inhibidor de la integrasa más dos nucleósidos, o esquemas de dos fármacos seleccionados|Lo antes posible",
        "Embarazo|Esquemas seguros en el embarazo|Llegar indetectable al parto",
        "Con tuberculosis|Ajustar el esquema por la rifampicina|Iniciar en semanas",
        "Profilaxis de Pneumocystis y toxoplasmosis|Trimetoprima-sulfametoxazol|Por debajo del umbral de CD4",
        "Profilaxis posexposición|Tres fármacos durante cuatro semanas|Empezar en las primeras horas",
        "Profilaxis preexposición|Tenofovir con emtricitabina|Personas con riesgo alto",
      ]),
      far("A", "antirretrovirales"),
      far("A", "trimetoprima-sulfametoxazol"),
      far("C", "isoniazida"),
      q("A", "rvih-tf-1", "terapeutica", 1, "¿A quién se le indica tratamiento antirretroviral?", "A toda persona con VIH, lo antes posible y cualquiera sea su recuento de CD4.",
        "+A toda persona con VIH, lo antes posible|Cualquiera sea el CD4.",
        "-Solo a quienes tienen sida|Se trata a todos.",
        "-Solo si tiene síntomas|Se trata a todos.",
        "-A nadie hasta que tenga una infección oportunista|Esperar empeora el pronóstico."),
      q("B", "rvih-tf-2", "terapeutica", 2, "¿Cuándo hay que empezar la profilaxis posexposición después de un pinchazo con una aguja de un paciente con VIH?", "Lo antes posible, idealmente en las primeras horas y dentro del plazo máximo que fija la guía, durante cuatro semanas.",
        "+Lo antes posible, en las primeras horas|Pierde eficacia con la demora.",
        "-A las dos semanas, si da positivo|Pierde la ventana de eficacia.",
        "-Nunca, el riesgo es nulo|Hay riesgo y profilaxis eficaz.",
        "-Solo si el paciente fuente tiene sida|Depende de la exposición y la carga viral."),
      q("B", "rvih-tf-3", "terapeutica", 2, "Una persona con VIH y meningitis criptocócica recién diagnosticada. ¿Empezás el tratamiento antirretroviral de inmediato?", "No: se trata primero la meningitis y se espera unas semanas para iniciar los antirretrovirales, por el riesgo de reconstitución inmune grave.",
        "+No, se espera unas semanas tratando la meningitis|Por el riesgo de reconstitución inmune grave.",
        "-Sí, siempre el mismo día|En esta infección se espera.",
        "-Nunca se inicia|Se inicia después de unas semanas.",
        "-Solo si los CD4 suben solos|No suben sin tratamiento."),
    ], ["Esquemas preferidos, tiempos de inicio en oportunistas y profilaxis según la guía nacional vigente."]),

    mecanismos: s("goodman-vih", [
      t("A", "Inhibidores nucleósidos y nucleótidos de la transcriptasa inversa: terminan la cadena de ADN viral. No nucleósidos: se unen a un bolsillo de la enzima y la inactivan. Inhibidores de la integrasa: bloquean la inserción del ADN viral. Inhibidores de la proteasa: impiden la maduración; se potencian con ritonavir o cobicistat. Antagonistas de CCR5: bloquean la entrada de virus con ese tropismo. Trimetoprima-sulfametoxazol: bloquea la síntesis de folato del microorganismo."),
      q("B", "rvih-mec-1", "terapeutica", 2, "¿Por qué se combina el ritonavir en dosis bajas con algunos inhibidores de la proteasa?", "Porque inhibe el citocromo P450 3A4 y aumenta los niveles del otro fármaco (lo potencia), aunque genera muchas interacciones.",
        "+Porque inhibe el citocromo P450 3A4 y potencia al otro fármaco|Genera muchas interacciones.",
        "-Porque es un antibiótico|Es un potenciador farmacológico.",
        "-Porque elimina el reservorio|No lo elimina.",
        "-Porque reduce los efectos adversos a cero|Suma interacciones y adversos."),
    ]),

    indicaciones: s("msal-vih oms-vih", [
      t("A", "Tratamiento antirretroviral: toda persona con VIH. Profilaxis con trimetoprima-sulfametoxazol: CD4 bajos o enfermedades indicadoras. Tratamiento de la tuberculosis latente: personas con VIH sin tuberculosis activa. Profilaxis posexposición: exposición de riesgo reciente. Profilaxis preexposición: personas sin VIH con riesgo sostenido."),
      q("B", "rvih-ind-1", "terapeutica", 2, "¿A quién se ofrece profilaxis preexposición?", "A personas sin VIH con riesgo alto y sostenido de adquirirlo, con controles periódicos de VIH, función renal e infecciones de transmisión sexual.",
        "+A personas sin VIH con riesgo alto y sostenido|Con controles periódicos.",
        "-A personas con VIH|Ellas reciben tratamiento.",
        "-A toda la población sin evaluar|Se ofrece según el riesgo.",
        "-A nadie|Es una estrategia de prevención eficaz."),
    ]),

    adversos: s("goodman-vih", [
      t("A", "Tenofovir disoproxil: daño tubular renal, pérdida ósea. Abacavir: hipersensibilidad en portadores de HLA-B*57:01. Efavirenz: sueños vívidos, mareos, síntomas psiquiátricos. Inhibidores de la integrasa: aumento de peso, insomnio. Inhibidores de la proteasa: dislipemia, interacciones. Trimetoprima-sulfametoxazol: rash, citopenias, hiperpotasemia."),
      q("B", "rvih-adv-1", "terapeutica", 2, "¿Qué estudio genético se hace antes de indicar abacavir?", "El HLA-B*57:01, porque sus portadores tienen riesgo de una reacción de hipersensibilidad grave.",
        "+El HLA-B*57:01|Predice la hipersensibilidad grave.",
        "-El grupo sanguíneo|No tiene relación.",
        "-El cariotipo|No tiene relación.",
        "-Ninguno|Se recomienda el HLA-B*57:01."),
    ]),

    "comp-agudas": s("mandell-vih harrison-vih", [
      t("A", "Infecciones oportunistas (neumonía por Pneumocystis con hipoxemia, toxoplasmosis cerebral, meningitis criptocócica con hipertensión endocraneana, tuberculosis diseminada), sepsis, síndrome inflamatorio de reconstitución inmune al iniciar el tratamiento, reacciones adversas graves a fármacos, infección aguda con meningitis aséptica."),
      q("C", "rvih-ca-1", "terapeutica", 3, "Una persona con VIH tiene neumonía por Pneumocystis con hipoxemia moderada a grave. ¿Qué agregás a la trimetoprima-sulfametoxazol?", "Corticoides, que reducen la mortalidad en la neumonía por Pneumocystis con hipoxemia significativa.",
        "+Corticoides|Reducen la mortalidad con hipoxemia significativa.",
        "-Un antiviral contra la gripe|No es el tratamiento.",
        "-Nada|Los corticoides tienen beneficio en ese grupo.",
        "-Antifúngicos azólicos|No son el tratamiento de Pneumocystis."),
    ], ["Umbral de hipoxemia para indicar corticoides según la guía vigente."]),

    "comp-cronicas": s("harrison-vih msal-vih", [
      t("A", "Con tratamiento: enfermedad cardiovascular (mayor riesgo), enfermedad renal y ósea, trastornos neurocognitivos, cánceres asociados y no asociados a sida, coinfección con hepatitis B o C, envejecimiento acelerado. Sin tratamiento: infecciones oportunistas, desgaste y muerte. El estigma y la discriminación afectan la salud mental y la adherencia."),
      q("A", "rvih-cc-1", "integracion", 1, "¿Qué riesgo de salud aumenta en las personas con VIH en tratamiento a largo plazo?", "El riesgo cardiovascular, por la inflamación crónica, algunos fármacos y factores de riesgo asociados.",
        "+El riesgo cardiovascular|Por inflamación, fármacos y factores asociados.",
        "-Ninguno|Hay riesgos a largo plazo.",
        "-Solo el de resfríos|No es el principal.",
        "-El de daltonismo|No tiene relación."),
    ]),

    pronostico: s("oms-vih msal-vih", [
      t("A", "Con diagnóstico temprano, tratamiento y adherencia, la expectativa de vida se acerca a la de la población general. El pronóstico empeora con el diagnóstico tardío (CD4 bajos al inicio), la mala adherencia, la resistencia, las coinfecciones y las comorbilidades no controladas."),
      q("A", "rvih-pro-1", "clinica", 1, "¿Qué factor empeora más el pronóstico de la infección por VIH?", "El diagnóstico tardío, con CD4 muy bajos al iniciar el tratamiento.",
        "+El diagnóstico tardío con CD4 muy bajos|Por eso se promueve la prueba.",
        "-Empezar el tratamiento temprano|Mejora el pronóstico.",
        "-La carga viral indetectable|Indica buen control.",
        "-La adherencia|Mejora el pronóstico."),
    ]),

    prevencion: s("msal-vih oms-vih", [
      t("A", "Prevención combinada: preservativo, prueba y tratamiento (indetectable igual a intransmisible), profilaxis preexposición y posexposición, material de inyección estéril, control de la sangre transfundida, prevención de la transmisión vertical (prueba en el embarazo, tratamiento, profilaxis del recién nacido, reemplazo de la lactancia), bioseguridad en el trabajo de salud."),
      q("A", "rvih-pre-1", "integracion", 1, "¿Qué significa prevención combinada en VIH?", "Usar varias estrategias juntas: preservativo, prueba y tratamiento, profilaxis pre y posexposición, y prevención de la transmisión vertical.",
        "+Usar varias estrategias de prevención juntas|Preservativo, prueba, tratamiento y profilaxis.",
        "-Usar dos preservativos a la vez|Aumenta la rotura.",
        "-Tomar antibióticos preventivos|No previenen el VIH.",
        "-Evitar a las personas con VIH|Es discriminatorio y no previene."),
    ]),

    seguimiento: s("msal-vih", [
      t("A", "Carga viral a las semanas del inicio y luego periódicamente hasta y después de llegar a indetectable; CD4 hasta su recuperación; función renal, hepática, lípidos y glucemia según el esquema; rastreo de infecciones de transmisión sexual, tuberculosis y cánceres; salud mental y adherencia en cada consulta; vacunas. Ante carga viral detectable: revisar adherencia, interacciones y pedir test de resistencia."),
      q("B", "rvih-seg-1", "terapeutica", 2, "La carga viral vuelve a ser detectable en una persona que estaba indetectable. ¿Qué revisás?", "La adherencia, las interacciones con otros fármacos o suplementos, y pido un test de resistencia si se confirma.",
        "+Adherencia, interacciones y test de resistencia|Antes de cambiar el esquema.",
        "-Nada, es normal|Hay que buscar la causa.",
        "-Suspendo el tratamiento|Aumenta la replicación y la resistencia.",
        "-Agrego un solo fármaco nuevo|Puede generar más resistencia."),
    ]),

    comunitaria: s("ley-27675 msal-vih", [
      t("A", "La ley nacional de respuesta integral al VIH, hepatitis virales, otras infecciones de transmisión sexual y tuberculosis garantiza el acceso gratuito a la prevención, el diagnóstico y el tratamiento, la confidencialidad, y prohíbe la discriminación y el pedido de la prueba como requisito laboral. La reducción del estigma y la oferta amplia de la prueba son pilares de la respuesta."),
      q("A", "rvih-com-1", "integracion", 1, "¿Puede un empleador exigir la prueba de VIH para contratar a alguien en la Argentina?", "No: la ley lo prohíbe y protege la confidencialidad y la no discriminación.",
        "+No, la ley lo prohíbe|Protege la confidencialidad y la no discriminación.",
        "-Sí, siempre|La ley lo prohíbe.",
        "-Solo en empresas grandes|Está prohibido igual.",
        "-Solo si el empleado es joven|Está prohibido igual."),
    ]),

    integracion: s("mandell-vih williams-vih", [
      tab("A", "VIH en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Prueba en el embarazo; prevención de la transmisión vertical",
        "Neumonología|Tuberculosis y Pneumocystis",
        "Neurología|Toxoplasmosis, criptococo, linfoma, leucoencefalopatía",
        "Ginecología|Rastreo reforzado de cáncer de cuello uterino",
        "Cardiología|Mayor riesgo cardiovascular; interacciones con estatinas",
        "Salud mental|Depresión, consumo de sustancias, estigma",
      ]),
      q("B", "rvih-int-1", "integracion", 2, "¿Por qué hay que revisar las interacciones antes de indicar una estatina a una persona en tratamiento antirretroviral?", "Porque algunos antirretrovirales potenciados inhiben el citocromo P450 3A4 y suben los niveles de ciertas estatinas, con riesgo de miopatía.",
        "+Porque algunos antirretrovirales suben los niveles de estatinas|Riesgo de miopatía.",
        "-Porque las estatinas curan el VIH|No lo curan.",
        "-No hay interacciones posibles|Hay interacciones conocidas.",
        "-Porque las estatinas suben la carga viral|No es el problema."),
    ]),

    casos: s("msal-vih oms-vih", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Nicolás, 24 años, pide la prueba después de una relación sin preservativo hace cuatro meses. La prueba rápida es reactiva. ¿Qué hacés?", "Confirmo según el algoritmo, acompaño y doy información, pido CD4, carga viral y estudios basales, inicio el tratamiento antirretroviral lo antes posible, ofrezco prueba a sus parejas, rastreo otras infecciones de transmisión sexual y explico indetectable igual a intransmisible."),
      trib("B", "Caso 2 (ficticio). Valeria, 29 años, embarazada de 14 semanas, con prueba de VIH confirmada. ¿Qué hacés?", "Inicio tratamiento antirretroviral seguro en el embarazo cuanto antes, controlo la carga viral para llegar indetectable al parto, planifico la vía de parto según la carga viral, profilaxis del recién nacido y reemplazo de la lactancia."),
      trib("C", "Caso 3 (ficticio). Hugo, 45 años, VIH sin tratamiento, fiebre, tos seca, disnea progresiva e hipoxemia; CD4 muy bajos. ¿Qué hacés?", "Sospecho neumonía por Pneumocystis: trimetoprima-sulfametoxazol, corticoides por la hipoxemia, oxígeno, busco tuberculosis, e inicio antirretrovirales en las semanas siguientes con profilaxis posterior."),
    ]),

    preguntas: s("robbins-vih goodman-vih", [
      trib("B", "¿Por qué el VIH ataca sobre todo a los linfocitos CD4?", "Porque usa la molécula CD4 como receptor, junto con los correceptores CCR5 o CXCR4, para entrar a la célula."),
      trib("B", "¿Por qué se usan combinaciones de antirretrovirales?", "Porque el virus muta mucho: atacar varios pasos a la vez suprime la replicación y hace muy difícil que surjan resistencias."),
      trib("C", "¿Por qué indetectable es intransmisible por vía sexual?", "Porque con supresión viral sostenida no hay suficiente virus en los fluidos genitales para infectar a la pareja, como mostraron grandes estudios."),
      trib("C", "¿Por qué se espera unas semanas para iniciar antirretrovirales en la meningitis criptocócica?", "Porque la recuperación inmune rápida puede desencadenar una inflamación grave en las meninges y aumentar la mortalidad."),
    ]),

    bibliografia: s("msal-vih ley-27675 oms-vih mandell-vih harrison-vih robbins-vih goodman-vih williams-vih", [
      t("A", "El manejo sigue las recomendaciones nacionales para el diagnóstico y tratamiento del VIH, la ley de respuesta integral, las guías consolidadas de la OMS y los tratados de infectología, medicina interna, patología, farmacología y obstetricia. Los esquemas y los umbrales se cotejan con la edición vigente."),
    ]),
  },
};
