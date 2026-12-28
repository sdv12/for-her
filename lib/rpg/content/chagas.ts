import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de enfermedad de Chagas. Dosis, duración del tratamiento y algoritmos serológicos en "verificar".
 */

export const FARMACOS_CHAGAS: Record<string, Farmaco> = {
  benznidazol: {
    id: "benznidazol",
    nombre: "Benznidazol",
    grupo: "Antiparasitarios: nitroimidazoles",
    diana: "Trypanosoma cruzi, en sus formas circulantes e intracelulares.",
    mecanismo: "Es un profármaco que las nitrorreductasas del parásito reducen a metabolitos reactivos. Estos dañan el ADN, las proteínas y los lípidos del Trypanosoma cruzi y generan estrés oxidativo que el parásito no puede compensar.",
    efectos: "Elimina el parásito con alta eficacia en la fase aguda, en la infección congénita y en niños con infección crónica; en adultos con infección crónica reduce la carga parasitaria y puede evitar la progresión.",
    indicaciones: "Infección aguda, infección congénita, niños y adolescentes con infección crónica, mujeres en edad fértil con infección crónica (para prevenir la transmisión congénita en futuros embarazos), reactivación en inmunosuprimidos, accidentes de laboratorio; adultos con infección crónica sin cardiopatía avanzada según evaluación.",
    contraindicaciones: "Embarazo, insuficiencia hepática o renal grave, cardiopatía chagásica avanzada en la que no hay beneficio demostrado, antecedente de reacción grave al fármaco.",
    adversos: "Dermatitis alérgica, que es el más frecuente y aparece en las primeras semanas; polineuritis periférica, más tardía y dependiente de la dosis; depresión medular, intolerancia digestiva y aumento de transaminasas. Se tolera mejor en los niños que en los adultos.",
    interacciones: "Se evita el alcohol durante el tratamiento por un efecto parecido al disulfiram; se controla con otros fármacos que causen neuropatía o depresión medular.",
    eleccion: "Es el fármaco de primera elección en la Argentina por su eficacia y la experiencia de uso; el nifurtimox es la alternativa.",
    fuentes: ["goodman-cha", "msal-chagas", "sap-cha"],
    verificar: ["Dosis por kilo, duración y controles de laboratorio según la guía nacional vigente."],
  },
  nifurtimox: {
    id: "nifurtimox",
    nombre: "Nifurtimox",
    grupo: "Antiparasitarios: nitrofuranos",
    diana: "Trypanosoma cruzi, en sus formas circulantes e intracelulares.",
    mecanismo: "Se reduce dentro del parásito y genera radicales libres y metabolitos reactivos que dañan sus estructuras, porque el Trypanosoma cruzi tiene defensas antioxidantes débiles.",
    efectos: "Eficacia parecida a la del benznidazol en la fase aguda, en la infección congénita y en niños con infección crónica.",
    indicaciones: "Alternativa al benznidazol cuando no se tolera o no está disponible, en las mismas situaciones.",
    contraindicaciones: "Embarazo, insuficiencia hepática o renal grave, antecedentes psiquiátricos graves o convulsiones con precaución.",
    adversos: "Anorexia y pérdida de peso, náuseas, dolor abdominal, irritabilidad, insomnio, síntomas psiquiátricos, polineuritis periférica, rash.",
    interacciones: "Se evita el alcohol; se vigila con otros fármacos que afecten el sistema nervioso.",
    eleccion: "Se elige si el benznidazol no se tolera o no está disponible; en los niños suele tolerarse bien.",
    fuentes: ["goodman-cha", "msal-chagas"],
    verificar: ["Dosis y duración según la guía nacional vigente."],
  },
};

export const CHAGAS_ORAL: PreguntaOral[] = [
  oral("rcha-or-trans", 1, "etiologia", "¿Cómo se transmite la enfermedad de Chagas?",
    "La causa el Trypanosoma cruzi. La vía vectorial es la clásica: la vinchuca, Triatoma infestans, pica y defeca, y el parásito entra por la herida o las mucosas cuando la persona se rasca. Hoy en la Argentina pesa mucho la vía congénita, de la madre al hijo, porque persiste aunque se controle el vector. También se transmite por transfusiones y trasplantes no controlados, por vía oral con alimentos contaminados y por accidentes de laboratorio.",
    "rcha-or-cong",
    "Vectorial por la vinchuca|vinchuca;triatoma|¿Cómo es la vía clásica?|La vinchuca defeca al picar y el parásito entra por la herida o las mucosas.",
    "Congénita, de la madre al hijo|congenita|¿Qué vía pesa más hoy en la Argentina?|La congénita, que persiste aunque se controle el vector.",
    "Transfusiones, trasplantes y vía oral|transfusiones;trasplantes|¿Qué otras vías hay?|Transfusiones y trasplantes no controlados, vía oral y accidentes."),
  oral("rcha-or-cong", 1, "prevencion", "¿Cómo se maneja el Chagas en el embarazo y en el recién nacido?",
    "Se pide serología para Chagas a toda embarazada; por ley es obligatoria. El tratamiento antiparasitario no se da en el embarazo. Si la madre es positiva, al recién nacido se le busca el parásito en sangre con microhematocrito o PCR en las primeras semanas; si es negativo, se repite la serología después de los diez meses, cuando ya no hay anticuerpos maternos. Si se confirma la infección, se trata, con curación casi siempre. Después del parto se trata a la madre y se estudia a los hermanos.",
    null,
    "Serología obligatoria en el embarazo|serologia;embarazada|¿A quién se la pedís?|A toda embarazada: por ley es obligatoria.",
    "No se trata durante el embarazo|no se da en el embarazo|¿Tratás a la embarazada?|No: el tratamiento no se da en el embarazo.",
    "Microhematocrito y serología a los diez meses|microhematocrito;diez meses|¿Cómo estudiás al bebé?|Parasitológico al nacer y serología después de los diez meses.",
    "Tratar al bebé, a la madre después y estudiar hermanos|hermanos;curacion|¿Qué hacés si se confirma?|Trato al bebé, a la madre después del parto y estudio a los hermanos."),
  oral("rcha-or-fases", 2, "clasificacion", "¿Cuáles son las fases de la enfermedad de Chagas?",
    "La fase aguda dura semanas a pocos meses, con parasitemia alta; suele pasar sin síntomas o con fiebre, adenopatías, hepatoesplenomegalia y signos de puerta de entrada como el chagoma o el signo de Romaña. Luego viene la fase crónica: la mayoría queda en la forma indeterminada, con serología positiva y sin lesiones, de por vida. Una parte desarrolla, después de años, la forma con lesión orgánica: cardiopatía chagásica, la más importante, o formas digestivas como megaesófago y megacolon.",
    null,
    "Fase aguda con parasitemia alta|aguda;parasitemia|¿Cómo es la fase aguda?|Dura semanas, con parasitemia alta; a menudo sin síntomas.",
    "Signo de Romaña y chagoma|romana;chagoma|¿Qué signos de puerta de entrada hay?|El signo de Romaña en el ojo y el chagoma en la piel.",
    "Forma crónica indeterminada|indeterminada|¿Qué pasa con la mayoría?|Quedan en la forma indeterminada, sin lesiones.",
    "Cardiopatía y formas digestivas|cardiopatia;megaesofago|¿Y la forma con lesión?|Cardiopatía chagásica o megaesófago y megacolon."),
  oral("rcha-or-dx", 2, "diagnostico", "¿Cómo diagnostica el Chagas según la fase?",
    "En la fase aguda y en el recién nacido busco el parásito directamente en sangre, porque la parasitemia es alta: microhematocrito, gota fresca o PCR. En la fase crónica la parasitemia es baja y el diagnóstico es serológico: necesito dos pruebas distintas reactivas, por ejemplo ELISA y hemaglutinación indirecta; si discrepan, hago una tercera. Después evalúo el daño con electrocardiograma, radiografía de tórax y ecocardiograma.",
    "rcha-or-cardio",
    "Fase aguda: parásito en sangre|microhematocrito;pcr|¿Qué buscás en la fase aguda?|El parásito en sangre, con microhematocrito o PCR.",
    "Fase crónica: dos serologías distintas|dos pruebas;serologico|¿Y en la fase crónica?|Dos pruebas serológicas distintas reactivas.",
    "Tercera prueba si discrepan|tercera|¿Si no coinciden?|Hago una tercera prueba de otro principio.",
    "Electrocardiograma para evaluar el daño|electrocardiograma|¿Cómo evaluás el daño?|Con electrocardiograma, radiografía de tórax y ecocardiograma."),
  oral("rcha-or-cardio", 3, "comp-cronicas", "¿Cómo se manifiesta la cardiopatía chagásica?",
    "Es una miocardiopatía inflamatoria crónica con fibrosis. Da trastornos de conducción, sobre todo bloqueo de rama derecha con hemibloqueo anterior izquierdo, arritmias ventriculares y bradiarritmias; aneurisma apical del ventrículo izquierdo con trombos y embolias; e insuficiencia cardíaca. La muerte súbita es una causa importante de mortalidad. Se trata como cualquier insuficiencia cardíaca, con antiarrítmicos, marcapasos o cardiodesfibrilador según el caso, y anticoagulación si hay trombos.",
    null,
    "Bloqueo de rama derecha y hemibloqueo anterior|bloqueo de rama derecha;hemibloqueo|¿Qué ves en el electrocardiograma?|Bloqueo de rama derecha con hemibloqueo anterior izquierdo.",
    "Aneurisma apical con trombos|aneurisma apical;trombos|¿Qué alteración estructural es típica?|El aneurisma apical con trombos y embolias.",
    "Muerte súbita por arritmias|muerte subita|¿Qué complicación es grave?|La muerte súbita por arritmias ventriculares.",
    "Marcapasos o cardiodesfibrilador|marcapasos;cardiodesfibrilador|¿Qué dispositivos se usan?|Marcapasos o cardiodesfibrilador según la arritmia."),
  oral("rcha-or-tto", 2, "tto-farmacologico", "¿A quién trata con antiparasitarios?",
    "Trato con benznidazol o nifurtimox la fase aguda, la infección congénita, a los niños y adolescentes con infección crónica, a las mujeres en edad fértil para prevenir la transmisión a futuros hijos, las reactivaciones en inmunosuprimidos y los accidentes de laboratorio. En adultos con infección crónica sin cardiopatía avanzada se ofrece según evaluación. No se trata en el embarazo ni en la cardiopatía avanzada. Controlo los efectos adversos, sobre todo la dermatitis, con laboratorio periódico.",
    null,
    "Aguda, congénita y niños|congenita;ninos|¿En quiénes la indicación es clara?|En la fase aguda, la congénita y los niños.",
    "Mujeres en edad fértil|edad fertil|¿Por qué tratar a las mujeres en edad fértil?|Para prevenir la transmisión a futuros hijos.",
    "No en el embarazo ni en cardiopatía avanzada|no se trata en el embarazo;cardiopatia avanzada|¿Cuándo no tratás?|En el embarazo y en la cardiopatía avanzada.",
    "Controlar la dermatitis y el laboratorio|dermatitis;laboratorio|¿Qué vigilás?|La dermatitis y el laboratorio periódico."),
  oral("rcha-or-ley", 1, "comunitaria", "¿Qué derechos protege la ley de Chagas en la Argentina?",
    "La ley nacional de Chagas declara de interés la prevención y el control, garantiza el diagnóstico y el tratamiento gratuitos, obliga a estudiar a las embarazadas, a los recién nacidos de madres positivas y a los niños, y prohíbe exigir la serología de Chagas en los exámenes preocupacionales. La persona con serología positiva puede trabajar con normalidad; la discriminación laboral es frecuente y se combate con información.",
    null,
    "Diagnóstico y tratamiento gratuitos|gratuitos|¿Qué garantiza?|El diagnóstico y el tratamiento gratuitos.",
    "Estudio de embarazadas y recién nacidos|embarazadas;recien nacidos|¿A quiénes obliga a estudiar?|A embarazadas, recién nacidos de madres positivas y niños.",
    "Prohíbe la serología en el preocupacional|preocupacionales|¿Qué prohíbe?|Exigir la serología de Chagas en el examen preocupacional."),
];

export const CHAGAS_EXPEDIENTE: ExpedienteManual = {
  id: "chagas",
  campaign: "chagas",
  resumen:
    "Infección por Trypanosoma cruzi, transmitida por la vinchuca, de la madre al hijo, por transfusiones y por vía oral. Tiene una fase aguda con parasitemia alta y una fase crónica, casi siempre indeterminada. Una parte desarrolla cardiopatía o formas digestivas. Se diagnostica con el parásito en sangre en la fase aguda y con dos serologías en la crónica. Se trata con benznidazol o nifurtimox, con curación casi segura en niños y en la infección congénita.",
  relacionados: ["ic", "embarazo", "acv", "coronaria", "anemia"],
  oral: CHAGAS_ORAL,
  secciones: {
    definicion: s("msal-chagas harrison-cha", [
      t("A", "La enfermedad de Chagas es una infección crónica por el protozoo Trypanosoma cruzi. Tras una fase aguda, casi siempre inadvertida, la infección persiste de por vida si no se trata. La mayoría de las personas nunca tiene lesiones, pero una parte desarrolla cardiopatía o afectación digestiva después de años. Es una enfermedad desatendida, ligada a la pobreza y a la vivienda precaria."),
      q("A", "rcha-def-1", "conocimiento", 1, "¿Qué organismo causa la enfermedad de Chagas?", "El protozoo Trypanosoma cruzi, transmitido sobre todo por la vinchuca.",
        "+El protozoo Trypanosoma cruzi|Es el agente de la enfermedad de Chagas.",
        "-Una bacteria del género Treponema|Causa la sífilis.",
        "-Un virus transmitido por mosquitos|El vector es la vinchuca.",
        "-Un hongo de la tierra|No es un hongo."),
    ]),

    clasificacion: s("msal-chagas sac-chagas", [
      tab("A", "Fases y formas", "Fase|Qué pasa|Diagnóstico", [
        "Aguda|Parasitemia alta, semanas a meses|Parásito en sangre",
        "Crónica indeterminada|Serología positiva sin lesiones|Dos serologías; estudios normales",
        "Crónica cardíaca|Miocardiopatía con arritmias e insuficiencia cardíaca|Electrocardiograma, ecocardiograma",
        "Crónica digestiva|Megaesófago, megacolon|Estudios contrastados",
        "Reactivación|En inmunosuprimidos|Parásito en sangre o tejidos",
      ]),
      q("B", "rcha-cla-1", "clinica", 2, "¿Qué forma de Chagas crónico es la más frecuente?", "La forma indeterminada: serología positiva sin lesiones cardíacas ni digestivas.",
        "+La forma indeterminada|Serología positiva sin lesiones.",
        "-La forma cardíaca grave en todos|Es una minoría.",
        "-La digestiva en todos los casos|Es una minoría.",
        "-La forma aguda que dura décadas|La aguda dura semanas."),
    ], ["Clasificación de la cardiopatía por estadios según el consenso vigente."]),

    epidemiologia: s("msal-chagas sac-chagas", [
      t("A", "Es endémica en América Latina. En la Argentina, el Gran Chaco tiene la mayor carga vectorial, pero por las migraciones hay personas con Chagas en todo el país y en otros continentes. Muchas no conocen su diagnóstico. Con el control del vector y de la sangre, la vía congénita pasó a ser la principal fuente de casos nuevos."),
      q("A", "rcha-epi-1", "integracion", 1, "¿Por qué hay personas con Chagas en ciudades sin vinchucas?", "Por las migraciones desde zonas endémicas y por la transmisión congénita, que no depende del vector.",
        "+Por las migraciones y la transmisión congénita|No dependen del vector.",
        "-Porque el Chagas se contagia por el aire|No se transmite por el aire.",
        "-No hay casos en las ciudades|Hay muchos casos urbanos.",
        "-Por compartir el mate|No se transmite así."),
    ]),

    etiologia: s("mandell-cha robbins-cha", [
      t("A", "El Trypanosoma cruzi tiene tres formas: el tripomastigote, que circula en sangre y es la forma infectante; el amastigote, que se multiplica dentro de las células, sobre todo del corazón, el músculo liso y el sistema nervioso autónomo; y el epimastigote, que se multiplica en el intestino de la vinchuca. Triatoma infestans es el vector principal en la Argentina y vive en las grietas de los ranchos."),
      q("B", "rcha-eti-1", "fisiopatologia", 2, "¿Qué forma del Trypanosoma cruzi se multiplica dentro de las células del corazón?", "El amastigote, que se multiplica en el interior de las células y forma nidos.",
        "+El amastigote|Se multiplica dentro de las células.",
        "-El epimastigote|Se multiplica en la vinchuca.",
        "-La forma de quiste en el agua|No es el ciclo del Trypanosoma.",
        "-El huevo del parásito|No tiene huevos."),
    ]),

    factores: s("msal-chagas", [
      t("A", "Vivir o haber vivido en zonas endémicas, viviendas con techos de paja o paredes de adobe con grietas, corrales y gallineros cerca de la casa, ser hijo de una madre con Chagas, transfusiones o trasplantes sin control, consumo de alimentos contaminados con heces de vinchuca. La pobreza y la falta de acceso al sistema de salud sostienen la enfermedad."),
      q("A", "rcha-fac-1", "integracion", 1, "¿Qué antecedente obliga a estudiar Chagas en un niño que vive en la ciudad?", "Que su madre tenga Chagas, por el riesgo de transmisión congénita.",
        "+Que su madre tenga Chagas|Riesgo de transmisión congénita.",
        "-Que tenga un perro|No es el antecedente.",
        "-Que haya tenido varicela|No tiene relación.",
        "-Que use anteojos|No tiene relación."),
    ]),

    anatomia: s("robbins-cha", [
      t("A", "El parásito tiene tropismo por el miocardio, el sistema de conducción, el músculo liso y los plexos nerviosos autónomos del tubo digestivo. En el corazón, la fibrosis afecta la rama derecha y el fascículo anterior izquierdo y la punta del ventrículo izquierdo. En el esófago y el colon, la destrucción de los plexos mientéricos produce dilatación."),
      corr("B", "Plexos mientéricos del esófago", "Coordinan la peristalsis y la relajación del esfínter", "Destruidos por el parásito y la inflamación", "Megaesófago con disfagia, parecido a la acalasia"),
      q("B", "rcha-ana-1", "fisiopatologia", 2, "¿Por qué el Chagas puede producir megacolon?", "Porque destruye los plexos nerviosos de la pared del colon, que pierde la motilidad y se dilata.",
        "+Porque destruye los plexos nerviosos del colon|Pierde la motilidad y se dilata.",
        "-Porque produce cáncer de colon|No es el mecanismo.",
        "-Porque obstruye las arterias del colon|No es el mecanismo.",
        "-No produce megacolon|Lo produce en una parte de los casos."),
    ]),

    histologia: s("robbins-cha", [
      t("A", "En la fase aguda: nidos de amastigotes dentro de las fibras miocárdicas con miocarditis intensa. En la fase crónica: miocarditis linfocitaria focal con pocos parásitos visibles, fibrosis extensa, adelgazamiento de la punta del ventrículo, destrucción de neuronas de los plexos. La inflamación persistente depende de la persistencia del parásito y de la respuesta inmune."),
      q("B", "rcha-his-1", "fisiopatologia", 2, "¿Qué lesión histológica predomina en la cardiopatía chagásica crónica?", "Miocarditis linfocitaria focal con fibrosis extensa y pocos parásitos visibles.",
        "+Miocarditis linfocitaria con fibrosis extensa|Hay pocos parásitos visibles.",
        "-Placas de ateroma coronario|No es la lesión del Chagas.",
        "-Calcificación de válvulas aisladas|No es la lesión típica.",
        "-Tejido cardíaco normal|Hay fibrosis e inflamación."),
    ]),

    fisiologia: s("robbins-cha harrison-cha", [
      t("A", "El sistema de conducción lleva el impulso desde el nódulo sinusal a los ventrículos por la rama derecha y los fascículos de la izquierda. La fibrosis chagásica lo interrumpe y da bloqueos y focos de reentrada que generan arritmias ventriculares. La disautonomía parasimpática altera el control de la frecuencia cardíaca y la motilidad digestiva."),
      q("C", "rcha-fis-1", "fisiopatologia", 3, "¿Por qué la cardiopatía chagásica produce taquicardia ventricular?", "Porque las zonas de fibrosis rodeadas de miocardio sano crean circuitos de reentrada.",
        "+Por circuitos de reentrada alrededor de la fibrosis|La fibrosis rodeada de tejido sano los genera.",
        "-Por exceso de hormonas tiroideas|No es el mecanismo.",
        "-Por deshidratación|No es el mecanismo.",
        "-No produce arritmias|Las produce con frecuencia."),
    ]),

    bioquimica: s("goodman-cha", [
      t("A", "El Trypanosoma cruzi tiene una defensa antioxidante limitada, basada en el tripanotión en lugar del glutatión. El benznidazol y el nifurtimox son reducidos por nitrorreductasas del parásito a metabolitos reactivos y radicales libres que dañan su ADN y sus proteínas. Esta diferencia con las células humanas explica la selectividad."),
      q("B", "rcha-bio-1", "terapeutica", 2, "¿Por qué el benznidazol daña más al parásito que a las células humanas?", "Porque lo activan nitrorreductasas del parásito y el parásito tiene una defensa antioxidante débil.",
        "+Porque lo activan enzimas del parásito, que tiene defensas antioxidantes débiles|Explica la selectividad.",
        "-Porque no entra a las células humanas|No es la explicación.",
        "-Porque es un antibiótico contra bacterias|Es un antiparasitario.",
        "-No daña al parásito|Es tóxico para el parásito."),
    ]),

    "fp-molecular": s("robbins-cha mandell-cha", [
      cad("A", "Del parásito al daño", "Entrada|Tripomastigote por la herida, mucosa, placenta o sangre|Invade células.", "Multiplicación|Amastigotes dentro de las células|Nidos que rompen la célula.", "Respuesta inmune|Controla la parasitemia|No elimina el parásito.", "Persistencia|Parásitos escasos en tejidos|Inflamación crónica.", "Daño|Fibrosis y destrucción neuronal|Cardiopatía y megavísceras."),
      q("C", "rcha-fpm-1", "fisiopatologia", 3, "¿Por qué se piensa hoy que conviene tratar al parásito en la fase crónica?", "Porque la persistencia del parásito en los tejidos sostiene la inflamación y la fibrosis, no solo la autoinmunidad.",
        "+Porque el parásito persistente sostiene la inflamación|No es solo autoinmunidad.",
        "-Porque el parásito desaparece solo|Persiste de por vida.",
        "-Porque el daño es solo genético|Lo sostiene el parásito persistente.",
        "-Porque el tratamiento revierte cualquier fibrosis|No revierte la fibrosis avanzada."),
    ]),

    "fp-sistemica": s("harrison-cha sac-chagas", [
      cad("A", "Historia natural", "Aguda|Fiebre, adenopatías, puerta de entrada|Miocarditis o meningoencefalitis raras.", "Indeterminada|Serología positiva, estudios normales|Años o toda la vida.", "Cardíaca|Bloqueos, arritmias, aneurisma|Insuficiencia cardíaca y muerte súbita.", "Digestiva|Megaesófago, megacolon|Disfagia y constipación.", "Reactivación|Inmunosupresión|Meningoencefalitis, miocarditis."),
      q("B", "rcha-fps-1", "clinica", 2, "¿En qué situaciones se reactiva un Chagas crónico?", "En la inmunosupresión: VIH con CD4 bajos, trasplantes, quimioterapia o corticoides en dosis altas.",
        "+En la inmunosupresión|VIH, trasplantes, quimioterapia o corticoides.",
        "-Al hacer ejercicio|No reactiva la infección.",
        "-En los resfríos comunes|No reactiva la infección.",
        "-Nunca se reactiva|Se reactiva en inmunosuprimidos."),
    ]),

    "anatomia-patologica": s("robbins-cha", [
      t("A", "Corazón: cardiomegalia, adelgazamiento y aneurisma de la punta del ventrículo izquierdo con trombos, miocarditis crónica con fibrosis. Esófago y colon: dilatación con hipertrofia de la pared y pérdida de neuronas de los plexos. En la reactivación: lesiones necrotizantes cerebrales con abundantes amastigotes."),
      q("B", "rcha-ap-1", "integracion", 2, "¿Por qué la cardiopatía chagásica produce embolias cerebrales?", "Porque el aneurisma de la punta del ventrículo izquierdo y las arritmias favorecen la formación de trombos que embolizan.",
        "+Por trombos en el aneurisma de la punta y las arritmias|Pueden embolizar al cerebro.",
        "-Porque el parásito obstruye las arterias|No es el mecanismo principal.",
        "-No produce embolias|Las produce.",
        "-Porque produce hipertensión|No es el mecanismo."),
    ]),

    manifestaciones: s("harrison-cha msal-chagas", [
      t("A", "Aguda: fiebre, malestar, adenopatías, hepatoesplenomegalia, edema; chagoma de inoculación o signo de Romaña (edema bipalpebral unilateral indoloro con conjuntivitis). Crónica indeterminada: sin síntomas. Cardíaca: palpitaciones, síncope, disnea, edemas, embolias. Digestiva: disfagia, regurgitación, constipación grave."),
      perla("B", "Un síncope en una persona de zona endémica con bloqueo de rama derecha obliga a pensar en Chagas y buscar bradiarritmias o arritmias ventriculares."),
      q("A", "rcha-man-1", "clinica", 1, "¿Qué es el signo de Romaña?", "Un edema bipalpebral unilateral indoloro con conjuntivitis, por la entrada del parásito por la conjuntiva en la fase aguda.",
        "+Edema bipalpebral unilateral indoloro|Por la entrada del parásito en la conjuntiva.",
        "-Una mancha roja en la lengua|No es el signo de Romaña.",
        "-Un soplo cardíaco|No es el signo de Romaña.",
        "-Una úlcera genital|No es el signo de Romaña."),
    ]),

    semiologia: s("argente-den harrison-cha", [
      t("A", "Interrogatorio epidemiológico: lugar de nacimiento y residencia, vivienda, contacto con vinchucas, Chagas en la madre o los hermanos, transfusiones. Examen cardiovascular: ritmo irregular, bradicardia, signos de insuficiencia cardíaca, soplo de regurgitación mitral funcional. Examen abdominal en la sospecha de megacolon."),
      q("A", "rcha-sem-1", "clinica", 1, "¿Qué pregunta del interrogatorio orienta a Chagas?", "Si nació o vivió en zona endémica, si conoció las vinchucas y si su madre tiene Chagas.",
        "+Procedencia, vinchucas y Chagas en la madre|Orientan la sospecha.",
        "-Su comida favorita|No orienta.",
        "-Si usa anteojos|No orienta.",
        "-Cuántas horas duerme|No orienta."),
    ]),

    diagnostico: s("msal-chagas", [
      cad("A", "Diagnóstico", "Sospecha|Epidemiología, embarazo, hijo de madre positiva|Tamizaje en bancos de sangre.", "Fase aguda o congénita|Microhematocrito, gota fresca, PCR|Parasitemia alta.", "Fase crónica|Dos pruebas serológicas distintas|ELISA, hemaglutinación, inmunofluorescencia.", "Discordancia|Tercera prueba|Según el algoritmo.", "Evaluación del daño|Electrocardiograma, radiografía de tórax, ecocardiograma|Estudios digestivos si hay síntomas."),
      q("B", "rcha-dx-1", "diagnostico", 2, "¿Cuántas pruebas serológicas se necesitan para diagnosticar Chagas crónico?", "Dos pruebas de principios distintos reactivas; si discrepan, una tercera.",
        "+Dos pruebas distintas reactivas|Si discrepan, una tercera.",
        "-Una sola prueba siempre|No alcanza.",
        "-Ninguna, se diagnostica por los síntomas|Se necesita la serología.",
        "-Una biopsia de corazón|No es el método diagnóstico."),
    ], ["Algoritmo diagnóstico vigente del Ministerio de Salud."]),

    criterios: s("msal-chagas sap-cha", [
      t("A", "Infección congénita: parásito en sangre del recién nacido de madre positiva, o serología positiva después de los diez meses, cuando ya no hay anticuerpos maternos. Infección crónica: dos serologías distintas reactivas. Curación: negativización de la serología, que en los niños tratados ocurre en meses a pocos años y en los adultos puede tardar décadas."),
      q("B", "rcha-cri-1", "diagnostico", 2, "¿Por qué no sirve la serología al nacer para diagnosticar Chagas congénito?", "Porque los anticuerpos de la madre pasan por la placenta y pueden estar en el bebé sin infección; se repite después de los diez meses.",
        "+Porque hay anticuerpos maternos transferidos|Se repite después de los diez meses.",
        "-Porque el bebé no tiene sangre suficiente|No es el motivo.",
        "-Porque el Chagas no es congénito|Se transmite por la placenta.",
        "-Sí sirve siempre|Puede ser positiva sin infección."),
    ]),

    laboratorio: s("msal-chagas", [
      t("A", "Parasitológicos directos (microhematocrito, gota fresca, Strout) y PCR en la fase aguda y en el recién nacido. Serologías (ELISA, hemaglutinación indirecta, inmunofluorescencia) en la fase crónica. Durante el tratamiento: hemograma, transaminasas y función renal periódicos. En la reactivación: parasitemia y PCR cuantitativa."),
      q("B", "rcha-lab-1", "terapeutica", 2, "¿Qué laboratorio controlás durante el tratamiento con benznidazol?", "Hemograma, transaminasas y función renal, por la depresión medular y la toxicidad hepática.",
        "+Hemograma, transaminasas y función renal|Por la toxicidad del fármaco.",
        "-Nada, no tiene efectos adversos|Tiene toxicidad medular y hepática.",
        "-Solo la glucemia|No alcanza.",
        "-Solo la vitamina D|No es el control."),
    ], ["Frecuencia de los controles según la guía vigente."]),

    imagenes: s("sac-chagas harrison-cha", [
      t("A", "Electrocardiograma: el estudio clave, por su sensibilidad para detectar la afectación cardíaca. Radiografía de tórax: cardiomegalia. Ecocardiograma: aneurisma apical, alteraciones de la motilidad, función ventricular, trombos. Holter: arritmias. Esofagograma y colon por enema con contraste: megaesófago y megacolon."),
      q("B", "rcha-img-1", "diagnostico", 2, "¿Qué estudio simple y barato se pide a toda persona con serología positiva para Chagas?", "El electrocardiograma, para detectar la afectación cardíaca.",
        "+El electrocardiograma|Detecta la afectación cardíaca.",
        "-Una resonancia de cerebro|No es el estudio inicial.",
        "-Una colonoscopía de rutina|No es el estudio inicial.",
        "-Ninguno|Se pide electrocardiograma."),
    ]),

    diferenciales: s("harrison-cha sac-chagas", [
      t("A", "La cardiopatía chagásica se diferencia de la miocardiopatía dilatada idiopática, la isquémica, la hipertensiva y otras miocarditis. El megaesófago, de la acalasia idiopática y del cáncer de esófago. El signo de Romaña, de la celulitis periorbitaria y la conjuntivitis. La fase aguda, de otras causas de síndrome febril."),
      q("B", "rcha-dif-1", "diferencial", 2, "Un hombre de zona endémica tiene disfagia progresiva con dilatación del esófago. ¿Qué diferenciales considerás?", "Megaesófago chagásico, acalasia idiopática y cáncer de esófago, que hay que descartar con endoscopía.",
        "+Megaesófago chagásico, acalasia y cáncer de esófago|El cáncer se descarta con endoscopía.",
        "-Solo reflujo|No explica la dilatación.",
        "-Asma|No explica la disfagia.",
        "-Una caries|No explica el cuadro."),
    ]),

    "tto-no-farmacologico": s("msal-chagas sac-chagas", [
      t("A", "Información clara sobre la enfermedad y los derechos, estudio de la familia (madre, hermanos, hijos), control del vector en la vivienda, actividad física adaptada a la función cardíaca, restricción de sodio si hay insuficiencia cardíaca, abordaje de la discriminación, no donar sangre ni órganos sin evaluación."),
      q("A", "rcha-tnf-1", "integracion", 1, "¿A quién estudiás cuando una mujer tiene serología positiva para Chagas?", "A sus hijos, a sus hermanos y a su madre, por la transmisión congénita.",
        "+A sus hijos, hermanos y madre|Por la transmisión congénita.",
        "-A nadie|Hay que estudiar a la familia.",
        "-Solo a su pareja|No es la vía principal.",
        "-A sus vecinos|No es la prioridad."),
    ]),

    "tto-farmacologico": s("msal-chagas goodman-cha", [
      tab("A", "Tratamiento (orientativo)", "Situación|Conducta|Notas", [
        "Aguda o congénita|Benznidazol o nifurtimox|Curación casi segura",
        "Niños y adolescentes crónicos|Benznidazol o nifurtimox|Buena tolerancia",
        "Mujer en edad fértil|Tratar fuera del embarazo|Previene la transmisión congénita",
        "Adulto crónico sin cardiopatía avanzada|Ofrecer según evaluación|Balance individual",
        "Cardiopatía avanzada|Tratamiento de la insuficiencia cardíaca y las arritmias|Sin beneficio antiparasitario",
        "Embarazo|No tratar|Tratar después del parto",
      ]),
      far("A", "benznidazol"),
      far("B", "nifurtimox"),
      far("C", "ieca"),
      q("A", "rcha-tf-1", "terapeutica", 1, "¿Cuál es el fármaco de primera elección para Chagas en la Argentina?", "El benznidazol; el nifurtimox es la alternativa.",
        "+El benznidazol|El nifurtimox es la alternativa.",
        "-La amoxicilina|No actúa sobre el parásito.",
        "-El albendazol|No es el tratamiento.",
        "-La ivermectina|No es el tratamiento."),
      q("B", "rcha-tf-2", "terapeutica", 2, "Una embarazada tiene Chagas crónico. ¿La tratás con benznidazol?", "No: no se trata en el embarazo; se estudia al recién nacido y se trata a la madre después del parto.",
        "+No, se trata después del parto|Y se estudia al recién nacido.",
        "-Sí, de inmediato|Está contraindicado en el embarazo.",
        "-Sí, con dosis dobles|Está contraindicado en el embarazo.",
        "-Nunca se la trata|Se la trata después del parto."),
      q("B", "rcha-tf-3", "terapeutica", 2, "A las dos semanas de benznidazol aparece un rash leve. ¿Qué hacés?", "Evalúo la gravedad: si es leve, antihistamínicos y control estrecho; si es extenso o con fiebre o mucosas, suspendo el fármaco.",
        "+Evalúo la gravedad y suspendo si es grave|Si es leve, antihistamínicos y control.",
        "-Duplico la dosis|Aumenta la toxicidad.",
        "-Lo ignoro siempre|Puede progresar.",
        "-Cambio a amoxicilina|No trata el Chagas."),
    ], ["Dosis, duración e indicaciones en adultos según la guía nacional vigente."]),

    mecanismos: s("goodman-cha", [
      t("A", "Benznidazol: nitroimidazol activado por nitrorreductasas del parásito, que genera metabolitos que dañan su ADN y proteínas. Nifurtimox: nitrofurano que genera radicales libres y estrés oxidativo. Ambos actúan mejor sobre los parásitos circulantes y en la infección reciente. En la cardiopatía se usan IECA, betabloqueantes, antialdosterónicos, amiodarona y anticoagulantes."),
      q("B", "rcha-mec-1", "terapeutica", 2, "¿Por qué el tratamiento antiparasitario es más eficaz en la fase aguda?", "Porque la parasitemia es alta y el parásito todavía no se instaló de forma crónica en los tejidos.",
        "+Porque el parásito todavía no se instaló de forma crónica|La parasitemia es alta.",
        "-Porque el fármaco se absorbe solo en esa fase|No es la explicación.",
        "-No es más eficaz|Cura más en la fase aguda.",
        "-Porque la vinchuca deja de picar|No tiene relación."),
    ]),

    indicaciones: s("msal-chagas sap-cha", [
      t("A", "Antiparasitarios: fase aguda, congénita, niños y adolescentes, mujeres en edad fértil, reactivación, accidentes, trasplantes con riesgo de transmisión y adultos crónicos seleccionados. Marcapasos: bloqueos avanzados o bradiarritmias sintomáticas. Cardiodesfibrilador: arritmias ventriculares graves o muerte súbita recuperada. Anticoagulación: trombos o embolias."),
      q("B", "rcha-ind-1", "terapeutica", 2, "Un paciente con Chagas tiene síncope y bloqueo auriculoventricular completo. ¿Qué indicás?", "Un marcapasos definitivo, porque es una bradiarritmia sintomática.",
        "+Un marcapasos definitivo|Trata la bradiarritmia sintomática.",
        "-Benznidazol solo|No corrige el bloqueo.",
        "-Reposo sin más estudios|Riesgo de muerte súbita.",
        "-Un antibiótico|No corrige el bloqueo."),
    ]),

    adversos: s("goodman-cha", [
      t("A", "Benznidazol: dermatitis alérgica (la más frecuente, en las primeras semanas), polineuritis periférica (tardía), leucopenia y trombocitopenia, intolerancia digestiva, aumento de transaminasas. Nifurtimox: anorexia, pérdida de peso, náuseas, irritabilidad, insomnio, polineuritis. Los niños los toleran mejor."),
      q("A", "rcha-adv-1", "terapeutica", 1, "¿Cuál es el efecto adverso más frecuente del benznidazol?", "La dermatitis alérgica, que suele aparecer en las primeras semanas.",
        "+La dermatitis alérgica|Aparece en las primeras semanas.",
        "-La pérdida de la audición|No es la más frecuente.",
        "-La caída de las uñas|No es la más frecuente.",
        "-El aumento de peso|No es típico."),
    ]),

    "comp-agudas": s("harrison-cha mandell-cha", [
      t("A", "Miocarditis aguda con insuficiencia cardíaca, meningoencefalitis (más en lactantes e inmunosuprimidos), reactivación en el VIH con abscesos cerebrales, síncope y muerte súbita por arritmias, embolias, brotes de transmisión oral con cuadros agudos graves."),
      q("C", "rcha-ca-1", "diferencial", 3, "Persona con VIH y CD4 muy bajos, de zona endémica, con lesiones cerebrales con refuerzo. Además de toxoplasmosis, ¿qué pensás?", "En una reactivación de Chagas con chagomas cerebrales; busco el parásito en sangre y líquido cefalorraquídeo.",
        "+Reactivación de Chagas cerebral|Busco el parásito en sangre y líquido.",
        "-Migraña|Hay lesiones estructurales.",
        "-Nada más que toxoplasmosis|El Chagas es un diferencial en zona endémica.",
        "-Un resfrío|No explica el cuadro."),
    ]),

    "comp-cronicas": s("sac-chagas harrison-cha", [
      t("A", "Insuficiencia cardíaca progresiva, arritmias ventriculares y muerte súbita, bloqueos avanzados, aneurisma apical con trombos y ACV embólico, megaesófago con desnutrición y aspiración, megacolon con fecalomas y vólvulo."),
      q("B", "rcha-cc-1", "clinica", 2, "¿Qué complicación del megacolon chagásico es una urgencia?", "El vólvulo del sigmoides, una obstrucción con riesgo de isquemia y perforación.",
        "+El vólvulo del sigmoides|Riesgo de isquemia y perforación.",
        "-Una diarrea leve|No es la urgencia típica.",
        "-Hipo|No es una complicación grave.",
        "-Halitosis|No es una urgencia."),
    ]),

    pronostico: s("sac-chagas", [
      t("A", "La forma indeterminada tiene un pronóstico parecido al de la población general. La cardiopatía con insuficiencia cardíaca, la disfunción ventricular y las arritmias ventriculares empeora mucho el pronóstico. En los niños tratados la curación es la regla; en los adultos el tratamiento puede reducir la progresión."),
      q("A", "rcha-pro-1", "clinica", 1, "¿Cuál es el pronóstico de un niño con Chagas congénito tratado a tiempo?", "Excelente: la curación es casi segura.",
        "+Excelente, con curación casi segura|Por eso se busca en todo recién nacido de madre positiva.",
        "-Malo siempre|Tratado a tiempo, se cura.",
        "-No tiene tratamiento|Se trata y se cura.",
        "-Desarrollará cardiopatía sí o sí|El tratamiento la evita."),
    ]),

    prevencion: s("msal-chagas ley-26281", [
      t("A", "Control vectorial con rociado de insecticidas y mejoramiento de la vivienda, vigilancia comunitaria de vinchucas, tamizaje en bancos de sangre y de órganos, serología en todas las embarazadas, estudio de los recién nacidos de madres positivas y de los niños, tratamiento de las mujeres en edad fértil, higiene de los alimentos."),
      q("A", "rcha-pre-1", "integracion", 1, "¿Qué medida previene más casos congénitos a futuro?", "Tratar a las niñas y mujeres en edad fértil con Chagas antes de un embarazo.",
        "+Tratar a las mujeres en edad fértil antes del embarazo|Reduce la transmisión congénita.",
        "-Fumigar los hospitales|No previene la congénita.",
        "-Prohibir el embarazo|Es inaceptable.",
        "-Vacunar contra el Chagas|No hay vacuna."),
    ]),

    seguimiento: s("msal-chagas sac-chagas", [
      t("A", "Durante el tratamiento: controles clínicos y de laboratorio periódicos. Después: serología periódica para ver la negativización, que en niños se espera en meses a años. Electrocardiograma periódico en todas las personas con serología positiva y estudios más completos si se altera. Seguimiento cardiológico en la forma cardíaca."),
      q("B", "rcha-seg-1", "clinica", 2, "¿Cómo se demuestra la curación del Chagas después del tratamiento?", "Por la negativización de la serología, que en niños ocurre en meses a años y en adultos puede tardar mucho más.",
        "+Por la negativización de la serología|En adultos puede tardar mucho.",
        "-Porque el paciente se siente bien|No demuestra la curación.",
        "-Con una radiografía de tórax|No demuestra la curación.",
        "-No se puede demostrar nunca|Se demuestra con la serología."),
    ]),

    comunitaria: s("ley-26281 msal-chagas", [
      t("A", "La ley nacional de Chagas garantiza el diagnóstico y el tratamiento gratuitos, el estudio obligatorio de embarazadas, recién nacidos y niños, y prohíbe la serología en el examen preocupacional. El trabajo comunitario en la vigilancia de vinchucas, el mejoramiento de la vivienda y la lucha contra el estigma son centrales."),
      q("A", "rcha-com-1", "integracion", 1, "¿Puede un empleador exigir la serología de Chagas en el examen preocupacional?", "No: la ley nacional de Chagas lo prohíbe expresamente.",
        "+No, la ley lo prohíbe|Protege contra la discriminación laboral.",
        "-Sí, siempre|La ley lo prohíbe.",
        "-Solo para trabajos de oficina|Está prohibido igual.",
        "-Solo si el trabajador es extranjero|Está prohibido igual."),
    ]),

    integracion: s("sac-chagas williams-vih", [
      tab("A", "Chagas en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Serología obligatoria; no tratar en el embarazo",
        "Pediatría|Estudio del recién nacido y curación con tratamiento",
        "Cardiología|Bloqueos, arritmias, insuficiencia cardíaca y muerte súbita",
        "Neurología|ACV embólico; reactivación cerebral",
        "Gastroenterología|Megaesófago y megacolon",
        "Hemoterapia y trasplante|Tamizaje obligatorio",
      ]),
      q("B", "rcha-int-1", "integracion", 2, "Un ACV en un adulto joven de zona endémica sin factores de riesgo. ¿Qué buscás?", "Chagas: serología, electrocardiograma y ecocardiograma buscando aneurisma apical, trombos y arritmias.",
        "+Chagas, con serología, electrocardiograma y ecocardiograma|Buscando aneurisma, trombos y arritmias.",
        "-Nada más|Hay que buscar la causa.",
        "-Solo una radiografía de cráneo|No responde la pregunta.",
        "-Solo el colesterol|No alcanza."),
    ]),

    casos: s("msal-chagas sac-chagas", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Rocío, 26 años, embarazada de 12 semanas, nacida en Santiago del Estero, con dos serologías reactivas para Chagas. ¿Qué hacés?", "No la trato en el embarazo; planifico el estudio del recién nacido con microhematocrito o PCR y serología a los diez meses; la trato después del parto; estudio a sus otros hijos y le pido electrocardiograma."),
      trib("B", "Caso 2 (ficticio). Ramón, 55 años, con Chagas conocido, tiene palpitaciones y un síncope; el electrocardiograma muestra bloqueo de rama derecha y hemibloqueo anterior izquierdo con extrasístoles ventriculares. ¿Qué hacés?", "Holter, ecocardiograma y evaluación cardiológica para buscar arritmias ventriculares o bloqueos avanzados; según lo hallado, marcapasos o cardiodesfibrilador, tratamiento de la insuficiencia cardíaca y anticoagulación si hay trombos."),
      trib("C", "Caso 3 (ficticio). Agustina, 8 años, hija de una madre con Chagas, nunca estudiada. ¿Qué hacés?", "Pido dos serologías; si son reactivas, la trato con benznidazol o nifurtimox con controles de laboratorio y sigo la serología hasta la negativización; estudio a sus hermanos."),
    ]),

    preguntas: s("robbins-cha goodman-cha", [
      trib("B", "¿Por qué se diagnostica distinto la fase aguda y la crónica?", "Porque en la aguda la parasitemia es alta y se ve el parásito; en la crónica es baja y el diagnóstico es serológico."),
      trib("B", "¿Por qué la vía congénita pasó a ser la principal?", "Porque el control vectorial y de la sangre redujeron las otras vías, y la congénita no depende del vector."),
      trib("C", "¿Por qué no se trata en la cardiopatía avanzada?", "Porque la fibrosis ya instalada no se revierte y no se demostró beneficio clínico del antiparasitario en esa etapa."),
      trib("C", "¿Por qué el electrocardiograma es tan útil en el Chagas?", "Porque detecta de forma barata y temprana los trastornos de conducción y las arritmias que definen la afectación cardíaca."),
    ]),

    bibliografia: s("msal-chagas ley-26281 sac-chagas sap-cha mandell-cha harrison-cha robbins-cha goodman-cha", [
      t("A", "El manejo sigue la guía nacional para la atención del paciente con Chagas, la ley nacional, el consenso de la Sociedad Argentina de Cardiología, las recomendaciones de la Sociedad Argentina de Pediatría y los tratados de infectología, medicina interna, patología y farmacología. Las dosis y los algoritmos se cotejan con la edición vigente."),
    ]),
  },
};
