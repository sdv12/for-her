import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de infecciones de transmisión sexual y sífilis. Esquemas, dosis y algoritmos serológicos en "verificar".
 */

export const FARMACOS_ITS: Record<string, Farmaco> = {
  "penicilina-benzatinica": {
    id: "penicilina-benzatinica",
    nombre: "Penicilina G benzatínica",
    grupo: "Antimicrobianos betalactámicos: penicilinas de depósito",
    diana: "Proteínas fijadoras de penicilina de la pared de Treponema pallidum y de estreptococos.",
    mecanismo: "Inhibe las enzimas que forman los enlaces cruzados del peptidoglucano de la pared bacteriana. La sal benzatínica se libera muy lentamente desde el músculo y mantiene niveles bajos pero sostenidos durante semanas, que es lo que necesita un microorganismo de división lenta como el treponema.",
    efectos: "Cura la sífilis en todos sus estadios no neurológicos y es el único tratamiento que previene de forma segura la sífilis congénita cuando se da a la embarazada a tiempo.",
    indicaciones: "Sífilis primaria, secundaria y latente (una dosis o tres dosis semanales según el estadio), sífilis en el embarazo, contactos sexuales, profilaxis secundaria de la fiebre reumática.",
    contraindicaciones: "Alergia grave a la penicilina; en la embarazada alérgica se recomienda desensibilizar porque no hay alternativa igual de eficaz. No sirve para la neurosífilis, que requiere penicilina cristalina endovenosa.",
    adversos: "Dolor en el sitio de inyección, reacciones alérgicas hasta anafilaxia (raras), reacción de Jarisch-Herxheimer con fiebre, cefalea y mialgias en las primeras horas por la liberación de antígenos del treponema.",
    interacciones: "Pocas interacciones relevantes; el probenecid prolonga sus niveles.",
    eleccion: "Se elige porque es eficaz, barata, se da en una o pocas aplicaciones y no hay resistencia del treponema a la penicilina.",
    fuentes: ["goodman-its", "msal-sifilis"],
    verificar: ["Número de dosis por estadio, manejo de la alergia y desensibilización según la guía vigente."],
  },
  doxiciclina: {
    id: "doxiciclina",
    nombre: "Doxiciclina",
    grupo: "Antimicrobianos: tetraciclinas",
    diana: "Subunidad 30S del ribosoma bacteriano.",
    mecanismo: "Se une a la subunidad 30S e impide que el ARN de transferencia se fije al ribosoma, con lo que bloquea la síntesis de proteínas. Es bacteriostática y entra bien a las células, por eso actúa sobre bacterias intracelulares como Chlamydia.",
    efectos: "Activa contra Chlamydia trachomatis, Mycoplasma, Treponema pallidum, rickettsias, leptospiras y varias bacterias respiratorias.",
    indicaciones: "Uretritis y cervicitis por clamidia, enfermedad pelviana inflamatoria combinada, linfogranuloma venéreo, sífilis en alérgicos a la penicilina fuera del embarazo, leptospirosis, profilaxis posexposición de ITS bacterianas según la guía.",
    contraindicaciones: "Embarazo y niños pequeños, por el depósito en dientes y huesos; alergia a las tetraciclinas.",
    adversos: "Molestias digestivas, esofagitis si se toma acostado o con poca agua, fotosensibilidad, candidiasis vaginal.",
    interacciones: "Los antiácidos, el calcio, el hierro y el magnesio reducen mucho su absorción; se separan las tomas. Puede potenciar a la warfarina.",
    eleccion: "Se elige para la clamidia por su eficacia, su costo bajo y su buena llegada a las células infectadas.",
    fuentes: ["goodman-its", "cdc-its"],
    verificar: ["Dosis, duración e indicaciones de la profilaxis posexposición según la guía vigente."],
  },
};

export const ITS_ORAL: PreguntaOral[] = [
  oral("rits-or-estadios", 1, "clasificacion", "¿Cuáles son los estadios de la sífilis?",
    "La sífilis primaria da el chancro: una úlcera única, indolora, de base limpia e indurada, con adenopatía regional, que cura sola en semanas. La secundaria aparece semanas después con un exantema que toma palmas y plantas, condilomas planos, placas en mucosas y adenopatías. Después viene la latencia, sin síntomas pero con serología positiva, temprana o tardía según el tiempo. La sífilis terciaria aparece años después: gomas, afectación cardiovascular y neurosífilis, que puede darse en cualquier estadio.",
    "rits-or-dx",
    "Chancro indoloro en la primaria|chancro;indolora|¿Cómo es la lesión primaria?|Un chancro: úlcera única, indolora e indurada.",
    "Exantema en palmas y plantas en la secundaria|palmas y plantas|¿Qué caracteriza a la secundaria?|Un exantema que toma palmas y plantas.",
    "Latencia con serología positiva|latencia;serologia positiva|¿Qué es la sífilis latente?|Una etapa sin síntomas con serología positiva.",
    "Terciaria y neurosífilis|terciaria;neurosifilis|¿Qué aparece años después?|La sífilis terciaria, con gomas y afectación cardiovascular; la neurosífilis puede darse en cualquier estadio."),
  oral("rits-or-dx", 2, "diagnostico", "¿Cómo se diagnostica la sífilis?",
    "Con dos tipos de pruebas. Las no treponémicas, como la VDRL, miden anticuerpos contra lípidos, se informan en diluciones y sirven para seguir el tratamiento. Las treponémicas, como la FTA-abs o las pruebas rápidas, detectan anticuerpos contra el treponema y suelen quedar positivas de por vida. Se necesitan ambas para el diagnóstico, en el orden que indique el algoritmo. Las pruebas rápidas permiten diagnosticar y tratar en la misma consulta.",
    null,
    "No treponémicas como la VDRL|no treponemicas;vdrl|¿Qué miden las no treponémicas?|Anticuerpos contra lípidos, en diluciones, útiles para el seguimiento.",
    "Treponémicas positivas de por vida|treponemicas;de por vida|¿Y las treponémicas?|Detectan anticuerpos contra el treponema y suelen quedar positivas de por vida.",
    "Se necesitan ambas|ambas|¿Alcanza con una?|No: se necesitan ambas, según el algoritmo.",
    "Pruebas rápidas en la misma consulta|pruebas rapidas;misma consulta|¿Qué ventaja tienen las pruebas rápidas?|Permiten diagnosticar y tratar en la misma consulta."),
  oral("rits-or-cong", 1, "prevencion", "¿Cómo se previene la sífilis congénita?",
    "Con el tamizaje de sífilis en cada trimestre del embarazo y en el parto, y el tratamiento inmediato de la embarazada con penicilina benzatínica, idealmente en la misma consulta con prueba rápida. Hay que tratar también a sus parejas sexuales para evitar la reinfección. El tratamiento tiene que terminar al menos 30 días antes del parto para considerarse adecuado. Al recién nacido se lo evalúa según el tratamiento materno.",
    null,
    "Tamizaje en cada trimestre y en el parto|cada trimestre;parto|¿Cuándo hacés el tamizaje?|En cada trimestre del embarazo y en el parto.",
    "Penicilina benzatínica inmediata|penicilina benzatinica|¿Con qué tratás?|Con penicilina benzatínica, de inmediato.",
    "Tratar a las parejas|parejas sexuales|¿A quién más tratás?|A sus parejas sexuales, para evitar la reinfección.",
    "Terminar 30 días antes del parto|30 dias antes del parto|¿Cuándo es adecuado el tratamiento?|Cuando termina al menos 30 días antes del parto."),
  oral("rits-or-uretritis", 2, "tto-farmacologico", "¿Cómo trata una uretritis con secreción?",
    "Las causas principales son la gonorrea y la clamidia, que muchas veces coexisten. Hago tratamiento sindrómico, sin esperar el cultivo: ceftriaxona intramuscular para el gonococo y doxiciclina para la clamidia, según la guía vigente. Tomo muestras si es posible, ofrezco pruebas de VIH, sífilis y hepatitis B, trato a las parejas, indico abstinencia o preservativo hasta terminar, y notifico.",
    null,
    "Gonorrea y clamidia, que coexisten|gonorrea;clamidia|¿Qué gérmenes causan la uretritis?|La gonorrea y la clamidia, que a menudo coexisten.",
    "Tratamiento sindrómico sin esperar el cultivo|sindromico|¿Esperás el resultado?|No: hago tratamiento sindrómico.",
    "Ceftriaxona y doxiciclina|ceftriaxona;doxiciclina|¿Con qué tratás?|Con ceftriaxona para el gonococo y doxiciclina para la clamidia.",
    "Pruebas de VIH y sífilis y tratar parejas|pruebas de vih;parejas|¿Qué más hacés?|Ofrezco pruebas de VIH, sífilis y hepatitis B y trato a las parejas."),
  oral("rits-or-ulcera", 2, "diferenciales", "¿Cómo diferencia las úlceras genitales?",
    "El chancro sifilítico es único, indoloro, indurado y de base limpia. El herpes genital da vesículas agrupadas que se rompen y dejan úlceras múltiples, dolorosas, con recurrencias. El chancroide da úlceras dolorosas de bordes irregulares con adenopatía supurada. El linfogranuloma venéreo da una lesión pequeña y luego grandes adenopatías inguinales. Ante cualquier úlcera genital pido serología de sífilis y VIH.",
    null,
    "Chancro único e indoloro|unico;indoloro|¿Cómo es el chancro?|Único, indoloro, indurado y de base limpia.",
    "Herpes con vesículas dolorosas y recurrencias|vesiculas;recurrencias|¿Cómo es el herpes genital?|Vesículas agrupadas que dejan úlceras dolorosas y recurren.",
    "Linfogranuloma con grandes adenopatías|linfogranuloma;adenopatias|¿Qué caracteriza al linfogranuloma?|Una lesión pequeña seguida de grandes adenopatías inguinales.",
    "Serología de sífilis y VIH siempre|serologia de sifilis;vih|¿Qué pedís siempre?|Serología de sífilis y VIH ante toda úlcera."),
  oral("rits-or-epi", 2, "fp-sistemica", "¿Qué es la enfermedad pelviana inflamatoria y por qué importa?",
    "Es la infección ascendente del tracto genital superior en la mujer, desde el cuello hacia el útero, las trompas y el peritoneo, causada sobre todo por clamidia y gonococo, a menudo con flora mixta. Da dolor pelviano, dolor a la movilización del cuello y fiebre. Importa por sus secuelas: infertilidad tubaria, embarazo ectópico y dolor pelviano crónico. Se trata con antibióticos que cubran clamidia, gonococo y anaerobios, y se trata a la pareja.",
    null,
    "Infección ascendente del tracto superior|ascendente;trompas|¿Qué es esta enfermedad?|Una infección ascendente que llega al útero, las trompas y el peritoneo.",
    "Dolor a la movilización del cuello|movilizacion del cuello|¿Qué signo buscás?|Dolor a la movilización del cuello uterino.",
    "Infertilidad y embarazo ectópico|infertilidad;embarazo ectopico|¿Qué secuelas deja?|Infertilidad tubaria, embarazo ectópico y dolor crónico.",
    "Antibióticos contra clamidia, gonococo y anaerobios|anaerobios|¿Cómo se trata?|Con antibióticos que cubran clamidia, gonococo y anaerobios."),
  oral("rits-or-prev", 1, "comunitaria", "¿Qué estrategias de prevención de ITS conoce?",
    "El preservativo usado de forma correcta y constante, la vacunación contra el virus del papiloma humano y la hepatitis B, el testeo periódico de VIH, sífilis y hepatitis según el riesgo, el tratamiento de las parejas, la profilaxis preexposición del VIH y la educación sexual integral. La atención tiene que ser confidencial, sin juicios y accesible, porque el estigma aleja a las personas de los servicios.",
    null,
    "Preservativo correcto y constante|preservativo|¿Cuál es la medida de barrera?|El preservativo usado de forma correcta y constante.",
    "Vacunas contra papiloma y hepatitis B|papiloma humano;hepatitis b|¿Qué vacunas previenen ITS?|Las vacunas contra el virus del papiloma humano y la hepatitis B.",
    "Testeo y tratamiento de parejas|testeo;tratamiento de las parejas|¿Qué más incluye?|El testeo periódico y el tratamiento de las parejas.",
    "Atención confidencial sin estigma|confidencial;estigma|¿Cómo tiene que ser la atención?|Confidencial, sin juicios y accesible, porque el estigma aleja."),
];

export const ITS_EXPEDIENTE: ExpedienteManual = {
  id: "its",
  campaign: "its",
  resumen:
    "Infecciones que se transmiten sobre todo por vía sexual: sífilis, gonorrea, clamidia, herpes genital, virus del papiloma humano, tricomoniasis, VIH y hepatitis B. La sífilis tiene estadios primario, secundario, latente y terciario. Se diagnostica con pruebas no treponémicas y treponémicas y se trata con penicilina benzatínica. La sífilis congénita se previene con tamizaje y tratamiento en el embarazo. Las uretritis y cervicitis se tratan por síndrome, junto con las parejas.",
  relacionados: ["vih", "embarazo", "exantemas", "anticoncepcion", "artritis"],
  oral: ITS_ORAL,
  secciones: {
    definicion: s("msal-its cdc-its", [
      t("A", "Las infecciones de transmisión sexual son infecciones causadas por bacterias, virus o parásitos que se transmiten principalmente por contacto sexual, vaginal, anal u oral. Algunas también se transmiten por sangre o de la madre al hijo. Muchas no dan síntomas, por eso el testeo es clave. La sífilis es una infección sistémica por Treponema pallidum con evolución por estadios."),
      q("A", "rits-def-1", "conocimiento", 1, "¿Por qué el testeo es clave en las infecciones de transmisión sexual?", "Porque muchas no dan síntomas y se siguen transmitiendo o dejan secuelas si no se diagnostican.",
        "+Porque muchas no dan síntomas|Se transmiten y dejan secuelas sin diagnóstico.",
        "-Porque todas dan síntomas muy claros|Muchas son asintomáticas.",
        "-Porque no tienen tratamiento|La mayoría se trata o controla.",
        "-Porque solo afectan a personas mayores|Afectan a todas las edades."),
    ]),

    clasificacion: s("msal-its cdc-its", [
      tab("A", "Por síndrome", "Síndrome|Causas principales|Conducta", [
        "Secreción uretral|Gonococo, clamidia|Tratamiento sindrómico de ambas",
        "Secreción vaginal|Vaginosis, candidiasis, tricomoniasis; cervicitis por gonococo y clamidia|Según el examen y el riesgo",
        "Úlcera genital|Sífilis, herpes, chancroide, linfogranuloma|Serología y tratamiento según la sospecha",
        "Dolor pelviano|Enfermedad pelviana inflamatoria|Antibióticos de amplio espectro",
        "Verrugas|Virus del papiloma humano|Tratamiento local y vacunación",
      ]),
      q("B", "rits-cla-1", "clinica", 2, "¿Qué ventaja tiene el abordaje sindrómico de las ITS?", "Permite tratar en la misma consulta sin esperar estudios, cubriendo las causas más probables y cortando la transmisión.",
        "+Permite tratar en la misma consulta|Corta la transmisión sin esperar estudios.",
        "-Evita tener que tratar a las parejas|Las parejas igual se tratan.",
        "-Reemplaza el testeo de VIH|El testeo se ofrece igual.",
        "-Solo sirve para el herpes|Sirve para varios síndromes."),
    ]),

    epidemiologia: s("msal-sifilis msal-its", [
      t("A", "En la Argentina los casos de sífilis aumentaron mucho en los últimos años, incluida la sífilis en embarazadas y la congénita. La clamidia y la gonorrea son muy frecuentes en jóvenes. El virus del papiloma humano es la ITS más frecuente; la mayoría de las infecciones se eliminan solas, pero las persistentes causan cáncer de cuello uterino y otros cánceres."),
      q("A", "rits-epi-1", "integracion", 1, "¿Qué infección de transmisión sexual es la más frecuente y se relaciona con el cáncer de cuello uterino?", "El virus del papiloma humano, cuyas infecciones persistentes por tipos de alto riesgo causan el cáncer.",
        "+El virus del papiloma humano|Los tipos de alto riesgo causan el cáncer.",
        "-La sífilis|No causa cáncer de cuello.",
        "-La tricomoniasis|No es la causa del cáncer de cuello.",
        "-La candidiasis|No es una ITS clásica ni causa cáncer."),
    ]),

    etiologia: s("mandell-its robbins-its", [
      t("A", "Treponema pallidum (sífilis), Neisseria gonorrhoeae (gonorrea), Chlamydia trachomatis (uretritis, cervicitis y linfogranuloma), Mycoplasma genitalium, Trichomonas vaginalis, virus herpes simple 1 y 2, virus del papiloma humano, VIH, hepatitis B, Haemophilus ducreyi (chancroide). La transmisión aumenta con las úlceras genitales, que facilitan la entrada de otras infecciones como el VIH."),
      q("B", "rits-eti-1", "conocimiento", 2, "¿Qué agente causa la sífilis?", "El Treponema pallidum, una espiroqueta que no se cultiva en medios habituales.",
        "+El Treponema pallidum|Es una espiroqueta.",
        "-La Neisseria gonorrhoeae|Causa la gonorrea.",
        "-La Chlamydia trachomatis|Causa uretritis y cervicitis.",
        "-El virus herpes simple|Causa el herpes genital."),
    ]),

    factores: s("msal-its cdc-its", [
      t("A", "Relaciones sin preservativo, múltiples parejas o parejas nuevas, otra ITS previa o actual, consumo de alcohol y drogas, trabajo sexual sin protección, edad joven, falta de acceso a la educación sexual y a los servicios de salud, estigma, violencia sexual."),
      q("A", "rits-fac-1", "integracion", 1, "Una persona tiene una gonorrea. ¿Qué otras pruebas le ofrecés?", "VIH, sífilis y hepatitis B, porque comparten las vías de transmisión y pueden coexistir.",
        "+VIH, sífilis y hepatitis B|Comparten vías de transmisión.",
        "-Ninguna, ya tiene diagnóstico|Puede tener otras ITS.",
        "-Solo un hemograma|No alcanza.",
        "-Una radiografía de tórax|No responde la pregunta."),
    ]),

    anatomia: s("robbins-its", [
      t("A", "El epitelio cilíndrico del cuello uterino (zona de transformación) y de la uretra es el blanco del gonococo y la clamidia; el epitelio escamoso de la vagina es más resistente. En las adolescentes la zona de transformación está más expuesta, lo que aumenta la susceptibilidad. Los ganglios inguinales drenan los genitales externos y se agrandan en las ITS ulcerativas."),
      corr("B", "Zona de transformación del cuello", "Epitelio cilíndrico que pasa a escamoso", "Infectada por clamidia, gonococo y virus del papiloma", "Cervicitis, enfermedad pelviana y lesiones precancerosas"),
      q("B", "rits-ana-1", "fisiopatologia", 2, "¿Por qué las adolescentes son más susceptibles a la clamidia?", "Porque la zona de transformación del cuello, con epitelio cilíndrico, está más expuesta hacia la vagina.",
        "+Porque la zona de transformación está más expuesta|Su epitelio cilíndrico es el blanco.",
        "-Porque tienen más anticuerpos|No explica la susceptibilidad.",
        "-Porque la vagina no tiene epitelio|Sí tiene epitelio escamoso.",
        "-No son más susceptibles|Lo son por la anatomía del cuello."),
    ]),

    histologia: s("robbins-its", [
      t("A", "La lesión básica de la sífilis es una endarteritis obliterante con infiltrado de células plasmáticas alrededor de los vasos. El goma es una necrosis granulomatosa. En el herpes se ven células gigantes multinucleadas con inclusiones intranucleares. En la infección por virus del papiloma, coilocitos (células escamosas con halo perinuclear)."),
      q("C", "rits-his-1", "fisiopatologia", 3, "¿Qué lesión vascular explica muchas manifestaciones de la sífilis terciaria?", "La endarteritis obliterante de los vasos pequeños, como los vasa vasorum de la aorta, que lleva a aortitis y aneurismas.",
        "+La endarteritis obliterante|Lleva a aortitis y aneurismas.",
        "-La placa de ateroma común|No es la lesión sifilítica.",
        "-La trombosis venosa profunda|No es la lesión típica.",
        "-La calcificación de válvulas aisladas|No es la lesión básica."),
    ]),

    fisiologia: s("mandell-its", [
      t("A", "La respuesta inmune controla parcialmente al treponema: las lesiones primaria y secundaria curan solas pero la infección persiste. El VIH aumenta el riesgo de neurosífilis y de evolución acelerada. El herpes queda latente en los ganglios sensitivos sacros y se reactiva. El virus del papiloma humano persiste en algunas personas y altera el ciclo celular del epitelio."),
      q("B", "rits-fis-1", "clinica", 2, "¿Por qué el chancro cura solo aunque no se trate?", "Porque la respuesta inmune controla la lesión local, pero el treponema se disemina y la infección sigue: por eso hay que tratar.",
        "+Porque la inmunidad controla la lesión local pero la infección sigue|Por eso hay que tratar.",
        "-Porque el treponema muere solo|Persiste en el cuerpo.",
        "-Porque no era sífilis|Puede ser sífilis igual.",
        "-No cura solo nunca|Cura solo en semanas."),
    ]),

    bioquimica: s("goodman-its", [
      t("A", "Las penicilinas inhiben la síntesis de la pared bacteriana; el treponema se divide lentamente, por eso necesita niveles sostenidos (penicilina de depósito). El gonococo desarrolló resistencia a penicilinas, tetraciclinas y quinolonas, por eso se usa ceftriaxona. La clamidia es intracelular obligada y no tiene pared de peptidoglucano típica: se trata con tetraciclinas o macrólidos."),
      q("B", "rits-bio-1", "terapeutica", 2, "¿Por qué no se trata la clamidia con penicilina?", "Porque es intracelular y no tiene una pared de peptidoglucano típica; se usan fármacos que entran a la célula, como la doxiciclina.",
        "+Porque es intracelular sin pared típica|Se usan doxiciclina o macrólidos.",
        "-Porque es un virus|Es una bacteria.",
        "-Porque la penicilina es cara|No es el motivo.",
        "-Sí se trata con penicilina|No es eficaz."),
    ]),

    "fp-molecular": s("robbins-its mandell-its", [
      cad("A", "Historia natural de la sífilis", "Inoculación|El treponema atraviesa la mucosa o la piel lesionada|Se disemina en horas.", "Primaria|Chancro en el sitio de entrada|Cura sola.", "Secundaria|Diseminación con lesiones en piel y mucosas|Muy contagiosa.", "Latencia|Sin síntomas, serología positiva|Puede reactivarse.", "Terciaria|Endarteritis, gomas, neurosífilis|Años después."),
      q("B", "rits-fpm-1", "clinica", 2, "¿En qué estadio la sífilis es más contagiosa?", "En la primaria y la secundaria, por las lesiones con muchos treponemas en piel y mucosas.",
        "+En la primaria y la secundaria|Las lesiones tienen muchos treponemas.",
        "-En la terciaria|Es poco contagiosa.",
        "-En la latente tardía|Es poco contagiosa por vía sexual.",
        "-Nunca es contagiosa|Es contagiosa."),
    ]),

    "fp-sistemica": s("mandell-its msal-sifilis", [
      cad("A", "Sífilis congénita", "Infección materna|Sin tratamiento o tratada tarde|Treponemas en la sangre.", "Placenta|El treponema atraviesa en cualquier momento del embarazo|Más riesgo en sífilis reciente.", "Feto|Infección multiorgánica|Aborto, muerte fetal, prematurez.", "Temprana|Rinitis, lesiones de piel, hepatoesplenomegalia, alteraciones óseas|Primeros dos años.", "Tardía|Dientes de Hutchinson, sordera, queratitis|Años después."),
      q("A", "rits-fps-1", "clinica", 1, "¿Qué puede producir la sífilis no tratada en el embarazo?", "Aborto, muerte fetal, prematurez y sífilis congénita en el recién nacido.",
        "+Aborto, muerte fetal y sífilis congénita|Por el paso del treponema por la placenta.",
        "-Nada, el bebé está protegido|El treponema atraviesa la placenta.",
        "-Solo un resfrío leve|Las consecuencias son graves.",
        "-Solo afecta a la madre|Afecta al feto."),
    ]),

    "anatomia-patologica": s("robbins-its", [
      t("A", "Chancro: úlcera con infiltrado plasmocitario y endarteritis. Sífilis secundaria: lesiones maculopapulosas y condilomas planos con muchos treponemas. Terciaria: gomas, aortitis con aneurisma de aorta ascendente, tabes dorsal. Enfermedad pelviana: salpingitis, absceso tuboovárico, adherencias. Virus del papiloma: condilomas acuminados y lesiones intraepiteliales escamosas."),
      q("B", "rits-ap-1", "integracion", 2, "¿Qué parte de la aorta afecta típicamente la sífilis terciaria?", "La aorta ascendente, con aortitis que puede producir aneurisma e insuficiencia aórtica.",
        "+La aorta ascendente|Puede dar aneurisma e insuficiencia aórtica.",
        "-La aorta abdominal infrarrenal|Es la del aneurisma ateroesclerótico.",
        "-Las arterias de las piernas|No es lo típico.",
        "-Las venas del cuello|No es lo típico."),
    ]),

    manifestaciones: s("msal-sifilis fitzpatrick", [
      t("A", "Sífilis: chancro, exantema en palmas y plantas, alopecia en parches, condilomas planos, placas mucosas, adenopatías; neurosífilis con meningitis, ACV, alteraciones pupilares, demencia o tabes. Gonorrea y clamidia: secreción uretral, disuria, cervicitis, a menudo sin síntomas en mujeres. Herpes: vesículas dolorosas recurrentes. Virus del papiloma: verrugas genitales."),
      perla("B", "Un exantema que toma palmas y plantas en un adulto joven obliga a pedir serología de sífilis."),
      q("A", "rits-man-1", "diagnostico", 1, "Un joven tiene un exantema rosado que toma palmas y plantas. ¿Qué pedís?", "Serología de sífilis, porque es típico de la sífilis secundaria; además VIH.",
        "+Serología de sífilis y VIH|Es típico de la sífilis secundaria.",
        "-Una prueba de alergia alimentaria|No es lo primero.",
        "-Nada, es una dermatitis|Hay que descartar sífilis.",
        "-Una radiografía de manos|No responde la pregunta."),
    ]),

    semiologia: s("fitzpatrick msal-its", [
      t("A", "Anamnesis sexual sin juicios, con consentimiento: parejas, prácticas, uso de preservativo, ITS previas, embarazo. Examen de genitales, región perianal, boca, piel (palmas y plantas), ganglios inguinales. En la mujer, especuloscopía con cuello y secreción, y tacto bimanual con movilización del cuello. Examen neurológico y de pupilas si se sospecha neurosífilis."),
      q("B", "rits-sem-1", "clinica", 2, "¿Cómo tiene que ser la anamnesis sexual?", "Confidencial, sin juicios, con lenguaje claro y con consentimiento, preguntando por parejas, prácticas y protección.",
        "+Confidencial, sin juicios y con consentimiento|Genera confianza para hablar.",
        "-Rápida y con reproches|Aleja al paciente.",
        "-Solo si el paciente es joven|Se hace en todas las edades.",
        "-Con la familia presente siempre|Tiene que ser confidencial."),
    ]),

    diagnostico: s("msal-sifilis msal-its", [
      cad("A", "Diagnóstico de sífilis", "Tamizaje|Prueba rápida treponémica o VDRL según el algoritmo|Embarazo, ITS, VIH, riesgo.", "Confirmación|Prueba del otro tipo|Treponémica más no treponémica.", "Estadio|Clínica y tiempo de evolución|Define el tratamiento.", "Neurosífilis|Punción lumbar si hay síntomas neurológicos, oculares o auditivos|VDRL en líquido.", "Seguimiento|VDRL cuantitativa|Buscar caída de diluciones."),
      q("B", "rits-dx-1", "diagnostico", 2, "¿Qué prueba usás para seguir la respuesta al tratamiento de la sífilis?", "La VDRL cuantitativa, porque sus diluciones bajan con el tratamiento eficaz.",
        "+La VDRL cuantitativa|Sus diluciones bajan con el tratamiento.",
        "-La prueba treponémica|Queda positiva de por vida.",
        "-El hemograma|No refleja la respuesta.",
        "-La radiografía de tórax|No refleja la respuesta."),
    ], ["Algoritmo diagnóstico vigente del Ministerio de Salud."]),

    criterios: s("msal-sifilis cdc-its", [
      t("A", "Respuesta adecuada al tratamiento de la sífilis: caída de al menos cuatro veces (dos diluciones) de la VDRL en el tiempo esperado. Reinfección o fracaso: aumento de cuatro veces o más. Tratamiento adecuado en el embarazo: penicilina benzatínica completa según estadio, terminada al menos 30 días antes del parto. Enfermedad pelviana: dolor pelviano con dolor a la movilización del cuello o anexial."),
      q("B", "rits-cri-1", "diagnostico", 2, "¿Qué indica un aumento de cuatro veces en la VDRL después del tratamiento?", "Una reinfección o un fracaso del tratamiento: hay que reevaluar y volver a tratar, y estudiar a las parejas.",
        "+Una reinfección o un fracaso|Hay que reevaluar y volver a tratar.",
        "-Una curación completa|La curación baja las diluciones.",
        "-Un error sin importancia|Es un dato relevante.",
        "-Que el paciente tiene VIH seguro|No lo confirma."),
    ], ["Plazos de seguimiento serológico según la guía vigente."]),

    laboratorio: s("msal-its cdc-its", [
      t("A", "Sífilis: pruebas treponémicas (rápidas, FTA-abs, TPHA) y no treponémicas (VDRL, RPR). Gonorrea y clamidia: amplificación de ácidos nucleicos en orina o hisopado, cultivo de gonococo con antibiograma. Herpes: PCR de la lesión. Tricomoniasis: examen en fresco o PCR. Siempre: VIH, hepatitis B y C. Prueba de embarazo en mujeres en edad fértil."),
      q("B", "rits-lab-1", "diagnostico", 2, "¿Por qué conviene el cultivo del gonococo con antibiograma cuando es posible?", "Porque el gonococo desarrolla resistencias y el antibiograma vigila la sensibilidad a la ceftriaxona.",
        "+Porque el gonococo desarrolla resistencias|El antibiograma vigila la sensibilidad.",
        "-Porque no se puede tratar sin cultivo|Se trata de forma sindrómica.",
        "-Porque el gonococo es un virus|Es una bacteria.",
        "-No sirve nunca|Sirve para vigilar resistencias."),
    ]),

    imagenes: s("mandell-its", [
      t("A", "La ecografía transvaginal muestra abscesos tuboováricos en la enfermedad pelviana complicada. La resonancia de cerebro puede mostrar lesiones en la neurosífilis meningovascular. La radiografía de huesos largos muestra alteraciones en la sífilis congénita. El ecocardiograma o la tomografía evalúan el aneurisma de aorta sifilítico."),
      q("B", "rits-img-1", "diagnostico", 2, "Una mujer con enfermedad pelviana no mejora con antibióticos. ¿Qué estudio pedís?", "Una ecografía transvaginal para buscar un absceso tuboovárico.",
        "+Ecografía transvaginal|Busca un absceso tuboovárico.",
        "-Radiografía de tórax|No responde la pregunta.",
        "-Electrocardiograma|No responde la pregunta.",
        "-Densitometría|No responde la pregunta."),
    ]),

    diferenciales: s("fitzpatrick mandell-its", [
      t("A", "El exantema de la sífilis secundaria se confunde con pitiriasis rosada, reacciones a fármacos, exantemas virales y psoriasis. El chancro, con herpes, chancroide, aftas, traumatismos y erupción fija por fármacos. La enfermedad pelviana, con apendicitis, embarazo ectópico, torsión de ovario e infección urinaria. La sífilis es la gran simuladora."),
      q("B", "rits-dif-1", "diferencial", 2, "Una mujer con dolor pelviano y fiebre. ¿Qué tenés que descartar antes de tratar como enfermedad pelviana?", "Un embarazo ectópico con prueba de embarazo, y una apendicitis.",
        "+Un embarazo ectópico y una apendicitis|Se pide prueba de embarazo.",
        "-Una gripe|No explica el dolor pelviano.",
        "-Un esguince|No explica el cuadro.",
        "-Nada|Hay diferenciales graves."),
    ]),

    "tto-no-farmacologico": s("msal-its", [
      t("A", "Consejería sobre la infección y cómo se transmite, preservativo, abstinencia hasta terminar el tratamiento y hasta que la pareja también esté tratada, notificación y tratamiento de las parejas, testeo de otras ITS, vacunación contra hepatitis B y virus del papiloma, confidencialidad, abordaje de la violencia sexual si la hubo."),
      q("A", "rits-tnf-1", "integracion", 1, "¿Por qué hay que tratar a las parejas sexuales?", "Para evitar la reinfección del paciente y cortar la cadena de transmisión.",
        "+Para evitar la reinfección y cortar la transmisión|Es parte del tratamiento.",
        "-No hace falta|Sin tratar a la pareja hay reinfección.",
        "-Solo si tienen síntomas|Muchas infecciones son asintomáticas.",
        "-Para cumplir un trámite|Tiene un objetivo sanitario."),
    ]),

    "tto-farmacologico": s("msal-sifilis cdc-its", [
      tab("A", "Tratamiento (orientativo)", "Infección|Opción|Notas", [
        "Sífilis temprana|Penicilina benzatínica dosis única|Primaria, secundaria, latente temprana",
        "Sífilis tardía o de duración desconocida|Penicilina benzatínica tres dosis semanales|Completar el esquema",
        "Neurosífilis|Penicilina cristalina endovenosa|La benzatínica no alcanza",
        "Gonorrea|Ceftriaxona intramuscular|Más tratamiento de clamidia si no se descartó",
        "Clamidia|Doxiciclina|Azitromicina en el embarazo",
        "Herpes genital|Aciclovir|Primer episodio y recurrencias",
        "Tricomoniasis y vaginosis|Metronidazol|Evitar el alcohol",
      ]),
      far("A", "penicilina-benzatinica"),
      far("A", "doxiciclina"),
      far("B", "ceftriaxona"),
      far("B", "aciclovir"),
      far("C", "metronidazol"),
      q("A", "rits-tf-1", "terapeutica", 1, "¿Con qué se trata la sífilis en el embarazo?", "Con penicilina benzatínica; si hay alergia, se desensibiliza porque no hay alternativa igual de eficaz para el feto.",
        "+Con penicilina benzatínica|Si hay alergia, se desensibiliza.",
        "-Con doxiciclina|Está contraindicada en el embarazo.",
        "-Con amoxicilina por boca|No es el tratamiento de la sífilis.",
        "-No se trata en el embarazo|Hay que tratar de inmediato."),
      q("B", "rits-tf-2", "terapeutica", 2, "Horas después de la penicilina benzatínica un paciente tiene fiebre, cefalea y mialgias. ¿Qué es?", "Una reacción de Jarisch-Herxheimer por la liberación de antígenos del treponema; se maneja con antitérmicos y no es alergia.",
        "+Una reacción de Jarisch-Herxheimer|Se maneja con antitérmicos; no es alergia.",
        "-Una alergia grave a la penicilina siempre|No es una reacción alérgica.",
        "-Una nueva infección|Es una reacción al tratamiento.",
        "-Una neurosífilis|No es el cuadro."),
      q("C", "rits-tf-3", "terapeutica", 3, "¿Por qué la neurosífilis no se trata con penicilina benzatínica?", "Porque la benzatínica no alcanza niveles suficientes en el líquido cefalorraquídeo; se usa penicilina cristalina endovenosa.",
        "+Porque no alcanza niveles en el líquido cefalorraquídeo|Se usa penicilina cristalina endovenosa.",
        "-Porque es demasiado fuerte|No es el motivo.",
        "-Porque el treponema es resistente|No hay resistencia a la penicilina.",
        "-Sí se trata con benzatínica|No alcanza el sistema nervioso."),
    ], ["Esquemas, dosis y alternativas según la guía vigente."]),

    mecanismos: s("goodman-its", [
      t("A", "Penicilina benzatínica: betalactámico de liberación lenta. Ceftriaxona: cefalosporina de tercera generación con alta actividad contra el gonococo. Doxiciclina: inhibe la subunidad 30S del ribosoma. Azitromicina: macrólido que inhibe la subunidad 50S. Aciclovir: análogo de nucleósido activado por la timidina quinasa viral. Metronidazol: daña el ADN de anaerobios y protozoos."),
      q("B", "rits-mec-1", "terapeutica", 2, "¿Por qué se usa una penicilina de depósito para la sífilis?", "Porque el treponema se divide muy lentamente y necesita niveles de penicilina sostenidos durante semanas.",
        "+Porque el treponema se divide lentamente|Necesita niveles sostenidos.",
        "-Porque duele menos|No es el motivo.",
        "-Porque es un antiviral|Es un antibiótico.",
        "-Porque actúa en el cerebro|No alcanza el líquido cefalorraquídeo."),
    ]),

    indicaciones: s("msal-sifilis msal-its", [
      t("A", "Tratamiento de la sífilis: casos confirmados, embarazadas con prueba reactiva (en la misma consulta), parejas expuestas aunque tengan serología negativa. Tratamiento sindrómico: uretritis, cervicitis, enfermedad pelviana. Vacunación contra el virus del papiloma según el calendario y en grupos de riesgo. Profilaxis posexposición en violencia sexual."),
      q("B", "rits-ind-1", "terapeutica", 2, "Una embarazada tiene una prueba rápida de sífilis reactiva en el control. ¿Cuándo la tratás?", "En la misma consulta, sin esperar la confirmación, porque el riesgo para el feto es muy alto.",
        "+En la misma consulta|El riesgo para el feto es muy alto.",
        "-Después del parto|Es demasiado tarde para el feto.",
        "-Cuando llegue la confirmación en un mes|La demora es peligrosa.",
        "-Nunca en el embarazo|Hay que tratar de inmediato."),
    ]),

    adversos: s("goodman-its", [
      t("A", "Penicilina: alergia, anafilaxia rara, dolor local, Jarisch-Herxheimer. Ceftriaxona: alergia, diarrea. Doxiciclina: esofagitis, fotosensibilidad, contraindicada en embarazo. Metronidazol: sabor metálico, efecto disulfiram. Aciclovir: cefalea, molestias digestivas, nefrotoxicidad endovenosa."),
      q("B", "rits-adv-1", "terapeutica", 2, "¿Qué consejo das al indicar doxiciclina?", "Tomarla con mucha agua y sin acostarse enseguida para evitar la esofagitis, y protegerse del sol.",
        "+Tomarla con mucha agua y sin acostarse|Evita la esofagitis.",
        "-Tomarla con leche siempre|El calcio reduce su absorción.",
        "-Tomarla acostado|Aumenta la esofagitis.",
        "-Tomarla en el embarazo|Está contraindicada."),
    ]),

    "comp-agudas": s("mandell-its", [
      t("A", "Enfermedad pelviana con absceso tuboovárico y peritonitis, perihepatitis (Fitz-Hugh-Curtis), gonococemia diseminada con artritis y lesiones de piel, neurosífilis temprana con meningitis o uveítis, sífilis ocular con pérdida de visión, herpes neonatal grave si la madre tiene herpes genital primario cerca del parto."),
      q("C", "rits-ca-1", "integracion", 3, "Un joven tiene artritis de rodilla, fiebre y pústulas en la piel de las manos. ¿Qué infección de transmisión sexual pensás?", "Una gonococemia diseminada: se toman muestras y se trata con ceftriaxona endovenosa.",
        "+Una gonococemia diseminada|Se trata con ceftriaxona endovenosa.",
        "-Una gota|No explica las pústulas y la fiebre.",
        "-Una artrosis|No explica el cuadro agudo.",
        "-Una sífilis terciaria|No es lo típico."),
    ]),

    "comp-cronicas": s("robbins-its mandell-its", [
      t("A", "Infertilidad tubaria y embarazo ectópico por clamidia y gonococo, dolor pelviano crónico, cáncer de cuello uterino, ano y orofaringe por virus del papiloma, recurrencias de herpes, sífilis terciaria cardiovascular y neurológica, sífilis congénita tardía con secuelas."),
      q("A", "rits-cc-1", "clinica", 1, "¿Qué secuela puede dejar una clamidia no tratada en la mujer?", "Infertilidad tubaria y mayor riesgo de embarazo ectópico.",
        "+Infertilidad y embarazo ectópico|Por el daño de las trompas.",
        "-Ninguna|Puede dejar secuelas graves.",
        "-Diabetes|No es una secuela.",
        "-Cataratas|No es una secuela."),
    ]),

    pronostico: s("msal-sifilis", [
      t("A", "Las ITS bacterianas se curan con tratamiento adecuado, aunque puede haber reinfecciones. La sífilis tratada a tiempo se cura sin secuelas; las lesiones terciarias no se revierten del todo. La sífilis congénita es prevenible casi por completo. El herpes y el virus del papiloma no se eliminan, pero se controlan."),
      q("A", "rits-pro-1", "clinica", 1, "¿La sífilis congénita es prevenible?", "Sí, casi por completo, con tamizaje y tratamiento oportuno de la embarazada y su pareja.",
        "+Sí, casi por completo|Con tamizaje y tratamiento oportuno.",
        "-No, es inevitable|Es prevenible.",
        "-Solo con cesárea|No es la medida preventiva.",
        "-Solo con vacuna|No hay vacuna contra la sífilis."),
    ]),

    prevencion: s("msal-its msal-vacunas-its", [
      t("A", "Preservativo, vacunación contra virus del papiloma humano y hepatitis B, testeo periódico, tratamiento de parejas, profilaxis preexposición del VIH, educación sexual integral, tamizaje de sífilis, VIH y hepatitis B en el embarazo, acceso gratuito a preservativos y pruebas, atención amigable para adolescentes."),
      q("A", "rits-pre-1", "integracion", 1, "¿Qué vacuna del calendario previene un cáncer causado por una infección de transmisión sexual?", "La vacuna contra el virus del papiloma humano, que previene el cáncer de cuello uterino y otros.",
        "+La vacuna contra el virus del papiloma humano|Previene el cáncer de cuello y otros.",
        "-La vacuna antigripal|No previene ITS.",
        "-La vacuna BCG|No previene ITS.",
        "-La triple viral|No previene ITS."),
    ], ["Edades y esquemas del calendario nacional vigente."]),

    seguimiento: s("msal-sifilis", [
      t("A", "Sífilis: VDRL cuantitativa periódica hasta ver la caída esperada; en el embarazo, mensual o según la guía. Gonorrea y clamidia: nuevo testeo a los meses por el alto riesgo de reinfección. Recién nacido de madre con sífilis: evaluación clínica, VDRL y estudios según el tratamiento materno."),
      q("B", "rits-seg-1", "clinica", 2, "¿Por qué se recomienda volver a testear clamidia y gonorrea a los meses del tratamiento?", "Porque la reinfección es frecuente, sobre todo si la pareja no se trató.",
        "+Porque la reinfección es frecuente|Sobre todo si la pareja no se trató.",
        "-Porque el tratamiento nunca funciona|Funciona bien.",
        "-Porque se transforma en sífilis|No se transforma.",
        "-No se recomienda|Se recomienda por la reinfección."),
    ]),

    comunitaria: s("msal-its msal-sifilis", [
      t("A", "La sífilis, la sífilis congénita y otras ITS son de notificación obligatoria. El acceso gratuito a preservativos, pruebas rápidas y tratamiento en centros de salud, la educación sexual integral en las escuelas y la atención sin estigma son pilares. La ley de respuesta integral al VIH, hepatitis virales, ITS y tuberculosis protege los derechos de las personas."),
      q("A", "rits-com-1", "integracion", 1, "¿Por qué la prueba rápida de sífilis es tan útil en la atención primaria?", "Porque permite diagnosticar y tratar en la misma consulta, sin perder a la persona en la espera del resultado.",
        "+Permite diagnosticar y tratar en la misma consulta|No se pierde a la persona.",
        "-Porque reemplaza el tratamiento|No lo reemplaza.",
        "-Porque es más cara|No es una ventaja.",
        "-Porque no necesita consentimiento|Se hace con consentimiento."),
    ]),

    integracion: s("msal-its williams-vih", [
      tab("A", "ITS en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Tamizaje de sífilis, VIH y hepatitis B; herpes cerca del parto",
        "Pediatría|Sífilis congénita; sospechar abuso ante ITS en niños",
        "Ginecología|Enfermedad pelviana; rastreo de cáncer de cuello",
        "Infectología|Coinfección con VIH; neurosífilis",
        "Dermatología|Sífilis secundaria como gran simuladora",
      ]),
      q("B", "rits-int-1", "integracion", 2, "¿Qué significa encontrar una ITS en un niño pequeño?", "Que hay que pensar en abuso sexual y activar la protección según el protocolo, además de tratar.",
        "+Que hay que pensar en abuso sexual|Se activa la protección según el protocolo.",
        "-Que se contagió en la pileta|No es una vía de transmisión aceptable sin investigar.",
        "-Nada especial|Obliga a investigar abuso.",
        "-Que es hereditaria siempre|No explica la mayoría de los casos."),
    ]),

    casos: s("msal-sifilis msal-its", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Julieta, 22 años, embarazada de 10 semanas, prueba rápida de sífilis reactiva. ¿Qué hacés?", "La trato en la misma consulta con penicilina benzatínica según el estadio, pido VDRL cuantitativa, VIH y hepatitis B, trato a su pareja, sigo con VDRL y planifico la evaluación del recién nacido."),
      trib("B", "Caso 2 (ficticio). Matías, 25 años, secreción uretral purulenta y disuria. ¿Qué hacés?", "Tratamiento sindrómico con ceftriaxona y doxiciclina, tomo muestras si se puede, ofrezco VIH, sífilis y hepatitis B, trato a las parejas, preservativo y nuevo testeo a los meses."),
      trib("C", "Caso 3 (ficticio). Daniel, 40 años, con VIH, sífilis secundaria y visión borrosa. ¿Qué hacés?", "Sospecho sífilis ocular, equivalente a neurosífilis: evaluación oftalmológica, punción lumbar y penicilina cristalina endovenosa, con control de su tratamiento antirretroviral."),
    ]),

    preguntas: s("robbins-its goodman-its", [
      trib("B", "¿Por qué la prueba treponémica no sirve para el seguimiento?", "Porque queda positiva de por vida aunque la sífilis esté curada; el seguimiento se hace con la VDRL cuantitativa."),
      trib("B", "¿Por qué se trata la clamidia junto con la gonorrea?", "Porque coexisten con frecuencia y la clamidia suele ser asintomática."),
      trib("C", "¿Por qué la sífilis es la gran simuladora?", "Porque sus manifestaciones cutáneas y sistémicas imitan muchas otras enfermedades."),
      trib("C", "¿Por qué hay que tratar a la pareja aunque tenga serología negativa?", "Porque puede estar en el período de incubación, antes de que la serología se positivice."),
    ]),

    bibliografia: s("msal-sifilis msal-its cdc-its msal-vacunas-its mandell-its robbins-its goodman-its fitzpatrick", [
      t("A", "El manejo sigue las guías del Ministerio de Salud sobre sífilis e ITS, las recomendaciones de los CDC, el calendario nacional de vacunación y los tratados de infectología, patología, farmacología y dermatología. Los esquemas y algoritmos se cotejan con la edición vigente."),
    ]),
  },
};
