import type { ExpedienteManual } from "../types";
import { cad, far, perla, q, s, t, tab, trib } from "./kit";

/* Patología biliar, segunda parte: tratamiento, evolución e integración. */
export const BILIAR_2: ExpedienteManual["secciones"] = {
  "tto-no-farmacologico": s("sabiston michans rpg-tokio rpg-atlanta", [
    tab("A", "Tratamiento según el cuadro", "Cuadro|Conducta", [
      "Litiasis asintomática|En general no se opera; excepciones según el riesgo (por ejemplo, vesícula en porcelana)",
      "Cólico biliar|Analgesia y colecistectomía laparoscópica programada",
      "Colecistitis aguda|Ayuno, hidratación, analgesia, antibiótico y colecistectomía temprana si el paciente la tolera; drenaje percutáneo si no",
      "Coledocolitiasis|Extracción de los cálculos (CPRE con esfinterotomía o vía quirúrgica) y colecistectomía",
      "Colangitis|Antibiótico, reanimación y drenaje biliar; urgente si es grave o no responde",
      "Pancreatitis biliar|Hidratación, analgesia, nutrición enteral temprana; CPRE si hay colangitis; colecistectomía antes del alta si fue leve",
    ]),
    t("B", "En la pancreatitis se busca reponer el volumen sin sobrecargar: la hidratación excesiva no mejora y puede causar edema y síndrome compartimental. La nutrición por vía oral o enteral temprana protege la barrera intestinal; el ayuno prolongado no ayuda.", "Pancreatitis: líquidos y nutrición"),
    q("A", "bil-tnf-1", "terapeutica", 1, "¿Cuál es el tratamiento de la litiasis vesicular sintomática?", "La colecistectomía, preferentemente laparoscópica: evita la recurrencia del dolor y las complicaciones.",
      "+Colecistectomía laparoscópica|Es el tratamiento definitivo.",
      "-Antibióticos de por vida|No tratan los cálculos.",
      "-Dieta sin grasas para siempre|No evita las complicaciones.",
      "-Nada: los cálculos se disuelven|Rara vez se disuelven."),
    q("B", "bil-tnf-2", "terapeutica", 2, "Paciente con colangitis con hipotensión y confusión que no responde a antibióticos. ¿Qué hacés?", "Drenaje biliar urgente (habitualmente por CPRE): la vía obstruida infectada necesita descompresión, como todo foco de sepsis.",
      "+Drenaje biliar urgente, habitualmente por CPRE|Es el control del foco.",
      "-Colecistectomía de urgencia sin drenar la vía|No descomprime la vía biliar.",
      "-Esperar una semana más con antibióticos|La demora aumenta la mortalidad.",
      "-Suspender los antibióticos|Son parte del tratamiento."),
    q("B", "bil-tnf-3", "terapeutica", 2, "Una pancreatitis biliar leve se resolvió. ¿Cuándo indicás la colecistectomía?", "En la misma internación, antes del alta: si se posterga, el riesgo de un nuevo episodio biliar es alto.",
      "+En la misma internación, antes del alta|Reduce las recurrencias.",
      "-Nunca: ya pasó|El riesgo de recurrencia es alto.",
      "-Dentro de dos años|Es demasiado tarde.",
      "-Solo si vuelve a tener pancreatitis|Se espera la recurrencia innecesariamente."),
  ], ["Plazos de colecistectomía en colecistitis y pancreatitis, indicaciones de cirugía en litiasis asintomática y volumen de hidratación según las guías vigentes."]),

  "tto-farmacologico": s("sis-iai goodman-cirrosis rpg-tokio", [
    t("A", "Analgesia: antiinflamatorios no esteroideos para el cólico biliar (además pueden reducir la progresión a colecistitis) y opioides si hace falta. Antibióticos: en la colecistitis y la colangitis, cubriendo enterobacterias y anaerobios (por ejemplo, ampicilina-sulbactam, o una cefalosporina con metronidazol), con más espectro en las graves o intrahospitalarias. En la pancreatitis no se dan antibióticos profilácticos: se reservan para la necrosis infectada o una infección documentada."),
    t("B", "El ácido ursodesoxicólico disuelve lentamente cálculos pequeños de colesterol en vesículas que funcionan, con recurrencia alta al suspenderlo; se usa en casos seleccionados y para prevenir cálculos durante el descenso rápido de peso.", "Disolución"),
    far("A", "ampicilina-sulbactam"),
    far("B", "ursodesoxicolico"),
    q("A", "bil-tf-1", "terapeutica", 1, "¿Se dan antibióticos profilácticos en la pancreatitis aguda?", "No: no mejoran la evolución. Se usan solo si hay necrosis infectada u otra infección documentada, como colangitis.",
      "+No, solo si hay necrosis infectada u otra infección|La profilaxis no mejora la evolución.",
      "-Sí, a todos desde el ingreso|No está indicado.",
      "-Sí, solo carbapenémicos a todos|Genera resistencia sin beneficio.",
      "-Sí, por vía oral siempre|No está indicado."),
    q("B", "bil-tf-2", "terapeutica", 2, "¿Qué gérmenes cubrís en una colecistitis aguda comunitaria?", "Enterobacterias (Escherichia coli, Klebsiella) y anaerobios, con un esquema como ampicilina-sulbactam o cefalosporina con metronidazol.",
      "+Enterobacterias y anaerobios|Son los gérmenes de la vía biliar.",
      "-Solo estafilococos|No son los principales.",
      "-Solo virus|La infección es bacteriana.",
      "-Micobacterias|No son los gérmenes de la colecistitis."),
  ], ["Esquemas y duración antibiótica según la gravedad y la epidemiología local, y dosis de ácido ursodesoxicólico."]),

  mecanismos: s("goodman-cirrosis", [
    t("A", "La ampicilina inhibe la síntesis de la pared bacteriana; el sulbactam inhibe betalactamasas y le devuelve actividad frente a enterobacterias y anaerobios productores. El ácido ursodesoxicólico es un ácido biliar hidrofílico que reduce la secreción hepática de colesterol y la absorción intestinal de colesterol, con lo que desatura la bilis. Los antiinflamatorios inhiben la ciclooxigenasa y la síntesis de prostaglandinas, que participan en el dolor y la inflamación vesicular."),
    q("B", "bil-mec-1", "fisiopatologia", 2, "¿Por qué el ácido ursodesoxicólico no disuelve los cálculos pigmentarios?", "Porque actúa desaturando la bilis de colesterol: los cálculos pigmentarios son de bilirrubinato de calcio.",
      "+Porque actúa sobre el colesterol y los pigmentarios son de bilirrubinato|Solo sirve en cálculos de colesterol.",
      "-Porque es un antibiótico|Es un ácido biliar, no un antibiótico.",
      "-Porque no llega a la vesícula|Se excreta en la bilis.",
      "-Sí los disuelve|No actúa sobre ellos."),
  ]),

  indicaciones: s("goodman-cirrosis sis-iai", [
    t("A", "Ampicilina-sulbactam: infecciones biliares e intraabdominales comunitarias leves a moderadas, considerando la resistencia local de Escherichia coli. Ácido ursodesoxicólico: cálculos pequeños de colesterol con vesícula funcionante en quien no puede operarse, prevención en el descenso rápido de peso, colangitis biliar primaria. Antiinflamatorios: cólico biliar, evitando su uso con insuficiencia renal, úlcera o sangrado."),
    q("B", "bil-ind-1", "terapeutica", 2, "¿En quién no usarías antiinflamatorios para un cólico biliar?", "En quien tiene insuficiencia renal, úlcera péptica activa, sangrado o alergia: en esos casos se usan otros analgésicos.",
      "+En insuficiencia renal, úlcera o sangrado activo|Por sus efectos renales y gástricos.",
      "-En nadie: son siempre seguros|Tienen contraindicaciones.",
      "-En todos los menores de 60 años|La edad sola no los contraindica.",
      "-En quien tiene cálculos grandes|No es una contraindicación."),
  ]),

  adversos: s("goodman-cirrosis", [
    t("A", "Ampicilina-sulbactam: alergia, diarrea, colitis por Clostridioides difficile, erupción en la mononucleosis. Ácido ursodesoxicólico: diarrea, en general bien tolerado. Antiinflamatorios: lesión renal, úlcera y sangrado digestivo, retención de sodio. CPRE: pancreatitis poscolangiografía, sangrado, perforación. Colecistectomía: lesión de la vía biliar, fuga biliar, cálculos residuales."),
    q("B", "bil-adv-1", "integracion", 2, "Al día siguiente de una CPRE, el paciente tiene dolor epigástrico intenso y lipasa muy alta. ¿Qué pensás?", "Pancreatitis poscolangiografía, la complicación más frecuente de la CPRE.",
      "+Pancreatitis poscolangiografía|Es la complicación más frecuente de la CPRE.",
      "-Una úlcera de estrés|No explica la lipasa muy alta.",
      "-Una reacción normal sin importancia|Requiere tratamiento.",
      "-Una colecistitis nueva siempre|No es lo más probable."),
  ]),

  "comp-agudas": s("sabiston michans", [
    t("A", "De la colecistitis: gangrena, empiema, perforación con peritonitis o absceso, colecistitis enfisematosa (diabéticos, gérmenes formadores de gas). Síndrome de Mirizzi: un cálculo en la bolsa de Hartmann comprime el conducto hepático común y da ictericia. Íleo biliar: un cálculo grande pasa al intestino por una fístula y obstruye el íleon terminal (obstrucción intestinal con aire en la vía biliar). De la vía biliar: colangitis y sepsis. De la pancreatitis: colecciones, necrosis infectada, seudoquiste, falla de órganos."),
    cad("B", "Íleo biliar", "Inflamación crónica|Fístula entre vesícula y duodeno|Por colecistitis repetidas.", "Migración|Un cálculo grande pasa al intestino|Avanza hasta la zona más estrecha.", "Obstrucción|Se enclava en el íleon terminal|Obstrucción intestinal mecánica.", "Imagen|Aire en la vía biliar, obstrucción y a veces el cálculo|Tríada de Rigler."),
    q("C", "bil-ca-1", "diferencial", 3, "Mujer de 80 años con obstrucción intestinal, sin cirugías previas, y aire en la vía biliar en la radiografía. ¿Qué sospechás?", "Íleo biliar: un cálculo pasó por una fístula colecistoentérica y obstruye el íleon; el aire entra a la vía biliar por la fístula.",
      "+Íleo biliar|El aire en la vía biliar es la pista.",
      "-Vólvulo de sigmoides|No explica el aire en la vía biliar.",
      "-Hernia estrangulada siempre|No explica el aire en la vía biliar.",
      "-Pancreatitis|No da obstrucción con aerobilia."),
  ]),

  "comp-cronicas": s("robbins-abd sabiston", [
    t("A", "Colecistitis crónica con episodios repetidos, vesícula excluida, fístulas, estenosis de la vía biliar (tras lesión quirúrgica o colangitis), pancreatitis recurrente si no se saca la vesícula, y cáncer de vesícula, más frecuente con cálculos grandes y en algunas poblaciones de América Latina."),
    q("B", "bil-cc-1", "integracion", 2, "¿Qué pasa si después de una pancreatitis biliar no se saca la vesícula?", "El riesgo de nuevos episodios (pancreatitis, colecistitis, colangitis) es alto en los meses siguientes.",
      "+Alto riesgo de recurrencia de pancreatitis y otras complicaciones|Por eso se opera en la misma internación.",
      "-Nada: el riesgo desaparece|Persiste mientras haya cálculos.",
      "-Se transforma en cirrosis|No es la evolución.",
      "-Se cura la diabetes|No tiene relación."),
  ]),

  pronostico: s("sabiston rpg-atlanta", [
    t("A", "El cólico y la colecistitis tratados a tiempo tienen muy buen pronóstico. La colangitis grave y la pancreatitis grave tienen mortalidad importante, que depende de la falla de órganos persistente y de la infección de la necrosis. La mayoría de las pancreatitis son leves y se resuelven en días."),
    q("A", "bil-pro-1", "conocimiento", 1, "¿Qué determina principalmente el pronóstico de la pancreatitis aguda?", "La falla de órganos persistente y la infección de la necrosis.",
      "+La falla de órganos persistente y la necrosis infectada|Definen la gravedad.",
      "-El valor de la lipasa|No refleja la gravedad.",
      "-La edad del cálculo|No es un factor.",
      "-El color de la orina|No define el pronóstico."),
  ]),

  prevencion: s("sabiston robbins-abd", [
    t("A", "Mantener un peso saludable con descensos graduales, actividad física, evitar ayunos prolongados. En la cirugía bariátrica o los descensos rápidos, ácido ursodesoxicólico preventivo en casos seleccionados. Después de un episodio biliar complicado, la prevención de las recurrencias es la colecistectomía."),
    q("A", "bil-pre-1", "integracion", 1, "¿Qué medida reduce el riesgo de cálculos en una persona que baja de peso?", "Que el descenso sea gradual; en descensos rápidos o bariátrica, se puede indicar ácido ursodesoxicólico preventivo.",
      "+Descenso de peso gradual|Los descensos rápidos favorecen los cálculos.",
      "-Ayunos prolongados|Favorecen la estasis.",
      "-Dietas sin ninguna grasa|Producen estasis vesicular.",
      "-Tomar estrógenos|Aumentan el riesgo."),
  ]),

  seguimiento: s("sabiston michans", [
    t("A", "Tras el cólico, pautas de alarma (fiebre, ictericia, dolor que no cede) mientras se espera la cirugía programada. Después de la colecistectomía, control de la herida y de síntomas de fuga biliar o cálculo residual (dolor, ictericia, fiebre). Tras la pancreatitis, controlar la diabetes y la insuficiencia exocrina en los graves y buscar la causa si no fue biliar."),
    q("B", "bil-seg-1", "clinica", 2, "Una paciente en lista de espera para colecistectomía consulta con fiebre e ictericia. ¿Qué pensás?", "Una complicación: coledocolitiasis con colangitis o colecistitis; requiere evaluación urgente.",
      "+Una complicación como colangitis: evaluación urgente|Fiebre e ictericia son signos de alarma.",
      "-Que siga esperando la cirugía|Necesita evaluación urgente.",
      "-Que es un cólico más|La fiebre y la ictericia indican complicación.",
      "-Que es una gripe|No explica la ictericia."),
  ]),

  comunitaria: s("sabiston harrison", [
    t("A", "La litiasis biliar es frecuente en la población latinoamericana y su cirugía ocupa buena parte de las listas de espera quirúrgicas. La demora en operar a quien ya tuvo síntomas lleva a complicaciones e internaciones evitables. En el primer nivel se reconocen los signos de alarma y se deriva a tiempo."),
    q("A", "bil-com-1", "integracion", 1, "¿Por qué importa no demorar la colecistectomía en la litiasis sintomática?", "Porque la espera aumenta las complicaciones (colecistitis, colangitis, pancreatitis) y las internaciones evitables.",
      "+Porque la espera aumenta las complicaciones evitables|La cirugía programada es más segura.",
      "-No importa: siempre se puede esperar años|Las complicaciones son más graves.",
      "-Porque los cálculos se vuelven contagiosos|No son contagiosos.",
      "-Porque la cirugía de urgencia es más fácil|Es más riesgosa."),
  ]),

  integracion: s("harrison sabiston", [
    tab("A", "Patología biliar en otras áreas", "Área|Qué hay que saber", [
      "Obstetricia|El embarazo favorece los cálculos; la colecistitis en la embarazada se puede operar",
      "Hematología|Los cálculos pigmentarios en jóvenes obligan a pensar en hemólisis",
      "Terapia intensiva|Colecistitis alitiásica en pacientes críticos, en ayuno y con nutrición parenteral",
      "Infectología|La colangitis es causa frecuente de sepsis por gramnegativos",
      "Endocrinología|La pancreatitis grave puede dejar diabetes",
      "Clínica|El infarto inferior y la neumonía basal simulan dolor biliar",
    ]),
    q("C", "bil-int-1", "integracion", 3, "Un paciente en terapia intensiva desde hace dos semanas, en ayuno con nutrición parenteral, tiene fiebre y vesícula distendida sin cálculos. ¿Qué pensás?", "Colecistitis alitiásica: por estasis e isquemia en el paciente crítico; se trata con antibiótico y drenaje (a menudo percutáneo) o cirugía.",
      "+Colecistitis alitiásica del paciente crítico|La estasis y la isquemia la causan.",
      "-Imposible: sin cálculos no hay colecistitis|Existe la colecistitis sin cálculos.",
      "-Cólico biliar simple|No explica la fiebre ni el contexto.",
      "-Hepatitis viral|No es lo que sugiere el cuadro."),
  ]),

  casos: s("rpg-tokio rpg-atlanta", [
    t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
    trib("A", "Caso 1 (ficticio). Mónica, 44 años, dolor en el hipocondrio derecho de 3 horas después de comer empanadas, que cede con analgesia. Ecografía con cálculos y pared normal. ¿Qué hacés?", "Cólico biliar. Analgesia (antiinflamatorio si no hay contraindicación), pautas de alarma (fiebre, ictericia, dolor que no cede) y colecistectomía laparoscópica programada."),
    trib("B", "Caso 2 (ficticio). Rubén, 70 años, fiebre, ictericia y dolor en el hipocondrio derecho, hipotenso y confuso. Colédoco dilatado. ¿Qué hacés?", "Colangitis aguda grave (péntada de Reynolds). Reanimación, hemocultivos, antibiótico de amplio espectro y drenaje biliar urgente por CPRE. Colecistectomía diferida."),
    trib("C", "Caso 3 (ficticio). Silvia, 52 años, dolor epigástrico en cinturón con vómitos, lipasa al quíntuple, cálculos en la ecografía. ¿Cómo la manejás?", "Pancreatitis aguda biliar. Hidratación con cristaloides sin sobrecargar, analgesia, alimentación oral o enteral temprana, vigilancia de falla de órganos. Sin antibióticos profilácticos. CPRE solo si hay colangitis u obstrucción persistente. Si es leve, colecistectomía antes del alta."),
  ]),

  preguntas: s("guyton-abd robbins-abd sabiston", [
    trib("B", "¿Por qué el dolor biliar aparece después de comer grasas?", "Porque la grasa en el duodeno libera colecistocinina, que contrae la vesícula contra un cístico obstruido por un cálculo."),
    trib("B", "¿Qué diferencia una colangitis de una colecistitis?", "La colecistitis es la inflamación de la vesícula por obstrucción del cístico; la colangitis es la infección de la vía biliar obstruida (colédoco), con ictericia y riesgo alto de sepsis, que necesita drenaje."),
    trib("C", "¿Por qué no se usan antibióticos profilácticos en la pancreatitis?", "Porque la inflamación es química, no infecciosa: la profilaxis no reduce la infección de la necrosis ni la mortalidad, y selecciona resistencia."),
    trib("C", "¿Qué indica una vesícula palpable e indolora con ictericia?", "El signo de Courvoisier-Terrier: obstrucción distal de evolución lenta, típicamente tumoral (cabeza de páncreas, ampolla). En la litiasis la vesícula suele estar fibrosada y no se distiende."),
  ]),

  bibliografia: s("michans sabiston rpg-tokio rpg-atlanta sis-iai latarjet-abd guyton-abd robbins-abd argente-abd goodman-cirrosis harrison", [
    t("A", "La cirugía sigue los tratados de patología quirúrgica; los criterios, las Guías de Tokio para la colecistitis y la colangitis y la clasificación de Atlanta revisada para la pancreatitis. Los esquemas antibióticos y los tiempos se cotejan con la edición vigente y la epidemiología local."),
  ]),
};
