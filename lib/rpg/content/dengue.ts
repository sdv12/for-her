import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de dengue. Volúmenes de hidratación, umbrales de hematocrito y esquemas de vacunación en "verificar".
 */

export const FARMACOS_DENGUE: Record<string, Farmaco> = {
  paracetamol: {
    id: "paracetamol",
    nombre: "Paracetamol",
    grupo: "Analgésicos y antipiréticos no antiinflamatorios",
    diana: "Ciclooxigenasa en el sistema nervioso central, con efecto periférico mínimo.",
    mecanismo: "Inhibe la síntesis de prostaglandinas sobre todo en el sistema nervioso central, lo que baja la fiebre al actuar sobre el centro termorregulador y alivia el dolor. Casi no tiene efecto antiinflamatorio periférico ni antiagregante.",
    efectos: "Baja la fiebre y alivia el dolor sin afectar las plaquetas ni la mucosa gástrica, por eso es el antitérmico de elección en el dengue.",
    indicaciones: "Fiebre y dolor en el dengue y en otras infecciones virales, dolor leve a moderado en general, en niños y en embarazadas.",
    contraindicaciones: "Insuficiencia hepática grave, alergia al fármaco; se reduce la dosis en hepatopatía, desnutrición o consumo crónico de alcohol.",
    adversos: "En dosis habituales es muy seguro. La sobredosis produce necrosis hepática por acumulación de un metabolito tóxico cuando se agota el glutatión; el antídoto es la N-acetilcisteína.",
    interacciones: "El alcohol crónico y algunos inductores enzimáticos aumentan el riesgo de toxicidad hepática; dosis altas sostenidas pueden potenciar a la warfarina.",
    eleccion: "Se elige en el dengue porque, a diferencia de la aspirina y de los antiinflamatorios no esteroides, no aumenta el riesgo de sangrado.",
    fuentes: ["goodman-den", "msal-dengue"],
    verificar: ["Dosis máxima diaria por edad y peso según la guía vigente."],
  },
  cristaloides: {
    id: "cristaloides",
    nombre: "Cristaloides (solución fisiológica, Ringer lactato)",
    grupo: "Soluciones de reposición de volumen",
    diana: "Compartimiento extracelular: espacio intravascular e intersticial.",
    mecanismo: "Son soluciones de agua con electrolitos en concentraciones parecidas a las del plasma que se distribuyen por el espacio extracelular y reponen el volumen intravascular perdido, en el dengue por la fuga plasmática.",
    efectos: "Restauran la volemia, la presión arterial y la perfusión de los tejidos, y corrigen el shock por fuga plasmática.",
    indicaciones: "Dengue con signos de alarma, dengue grave con shock, deshidratación que no tolera la vía oral, sepsis, pérdidas de volumen en general.",
    contraindicaciones: "No tienen contraindicación absoluta cuando hay shock; se ajusta el volumen en insuficiencia cardíaca o renal y se evita la sobrecarga.",
    adversos: "El exceso produce sobrecarga de líquidos con derrames, edema pulmonar y síndrome compartimental abdominal, un riesgo real en la fase de reabsorción del dengue; la solución fisiológica en grandes volúmenes puede dar acidosis hiperclorémica.",
    interacciones: "No tienen interacciones farmacológicas relevantes; el Ringer lactato tiene calcio y no se mezcla con algunas transfusiones.",
    eleccion: "Se eligen en el dengue porque reponen la fuga plasmática; se dan en bolos o en goteo con reevaluación frecuente y se reducen apenas mejora el paciente.",
    fuentes: ["msal-dengue", "ops-dengue"],
    verificar: ["Volúmenes, velocidades y criterios de reducción según la guía vigente."],
  },
};

export const DENGUE_ORAL: PreguntaOral[] = [
  oral("rden-or-fases", 1, "fp-sistemica", "¿Cuáles son las fases del dengue y qué pasa en cada una?",
    "Primero viene la fase febril, de dos a siete días, con fiebre alta, cefalea, dolor retroocular, mialgias y artralgias. Cuando la fiebre baja empieza la fase crítica, de uno a dos días, en la que puede haber fuga plasmática con hemoconcentración, derrames y shock: es la fase más peligrosa. Después viene la fase de recuperación, en la que se reabsorbe el líquido; hay riesgo de sobrecarga si se siguen dando muchos líquidos.",
    "rden-or-alarma",
    "Fase febril|febril;retroocular|¿Cómo es la fase febril?|Fiebre alta con cefalea, dolor retroocular y mialgias.",
    "Fase crítica con fuga plasmática al bajar la fiebre|critica;fuga plasmatica|¿Cuándo es la fase más peligrosa?|La crítica, cuando baja la fiebre, por la fuga plasmática.",
    "Fase de recuperación con riesgo de sobrecarga|recuperacion;sobrecarga|¿Qué riesgo tiene la recuperación?|La sobrecarga de líquidos al reabsorberse el plasma."),
  oral("rden-or-alarma", 1, "manifestaciones", "¿Cuáles son los signos de alarma del dengue?",
    "Dolor abdominal intenso y continuo, vómitos persistentes, acumulación de líquidos como ascitis o derrame pleural, sangrado de mucosas, letargo o irritabilidad, hepatomegalia, aumento del hematocrito con caída rápida de las plaquetas, e hipotensión postural. Su presencia indica fuga plasmática y obliga a internar e hidratar por vía endovenosa.",
    null,
    "Dolor abdominal intenso y vómitos persistentes|dolor abdominal;vomitos persistentes|¿Qué síntomas digestivos alarman?|El dolor abdominal intenso y los vómitos persistentes.",
    "Acumulación de líquidos y sangrado de mucosas|acumulacion de liquidos;sangrado de mucosas|¿Qué otros signos?|Acumulación de líquidos y sangrado de mucosas.",
    "Hematocrito que sube con plaquetas que caen|hematocrito;plaquetas|¿Qué laboratorio alarma?|El hematocrito en aumento con plaquetas en caída rápida.",
    "Internar e hidratar por vía endovenosa|internar;endovenosa|¿Qué hacés?|Interno e hidrato por vía endovenosa."),
  oral("rden-or-manejo", 2, "tto-no-farmacologico", "¿Cómo maneja a un paciente con dengue sin signos de alarma?",
    "Lo manejo de forma ambulatoria si tolera la vía oral, orina bien y no tiene comorbilidades ni condiciones especiales. Indico reposo, abundante hidratación oral y paracetamol para la fiebre, nunca aspirina ni antiinflamatorios. Le explico los signos de alarma y que el riesgo aumenta cuando baja la fiebre, y lo controlo a diario con hemograma hasta que pase la fase crítica. Uso mosquitero para no transmitir.",
    null,
    "Ambulatorio si tolera la vía oral|ambulatoria;via oral|¿Cuándo lo mandás a la casa?|Si tolera la vía oral, orina bien y no tiene condiciones especiales.",
    "Hidratación oral y paracetamol|hidratacion oral;paracetamol|¿Qué indicás?|Abundante hidratación oral y paracetamol.",
    "Nunca aspirina ni antiinflamatorios|aspirina;antiinflamatorios|¿Qué prohibís?|La aspirina y los antiinflamatorios, por el riesgo de sangrado.",
    "Control diario y signos de alarma|signos de alarma;control|¿Cómo lo seguís?|Con control diario y explicándole los signos de alarma."),
  oral("rden-or-shock", 3, "comp-agudas", "¿Cómo trata el shock por dengue?",
    "Es un shock por fuga plasmática. Doy un bolo de cristaloides y reevalúo enseguida la presión, el pulso, la perfusión, la diuresis y el hematocrito. Si mejora, voy reduciendo el ritmo de forma escalonada; si no mejora, repito el bolo. Si el hematocrito baja y el paciente sigue inestable, pienso en un sangrado oculto y transfundo. Evito la sobrecarga, sobre todo cuando empieza la reabsorción.",
    null,
    "Shock por fuga plasmática|fuga plasmatica|¿Qué tipo de shock es?|Un shock hipovolémico por fuga plasmática.",
    "Bolo de cristaloides y reevaluar|bolo;cristaloides|¿Qué hacés primero?|Doy un bolo de cristaloides y reevalúo.",
    "Reducir de forma escalonada si mejora|escalonada|¿Si mejora?|Reduzco el ritmo de forma escalonada.",
    "Hematocrito que baja: pensar en sangrado|sangrado oculto;transfundo|¿Si el hematocrito baja y sigue inestable?|Pienso en sangrado oculto y transfundo."),
  oral("rden-or-dx", 2, "diagnostico", "¿Cómo confirma el diagnóstico de dengue?",
    "En los primeros días de fiebre, en general hasta el quinto, busco el virus: PCR o antígeno NS1. Después del quinto día pido anticuerpos IgM, que tardan en aparecer. El hemograma muestra leucopenia y plaquetas bajas, que ayudan a sospechar. Pero el manejo no espera la confirmación: se basa en la clínica y los signos de alarma, y en contexto de brote el caso se notifica.",
    null,
    "Primeros días: PCR o antígeno NS1|ns1;pcr|¿Qué pedís los primeros días?|PCR o antígeno NS1, que detectan el virus.",
    "Después del quinto día: IgM|igm|¿Y después del quinto día?|Pido anticuerpos IgM, que aparecen más tarde.",
    "Leucopenia y plaquetas bajas|leucopenia;plaquetas bajas|¿Qué muestra el hemograma?|Leucopenia y plaquetas bajas, que apoyan la sospecha.",
    "No esperar la confirmación y notificar|no espera;notifica|¿Esperás el resultado para tratar?|No: el manejo es clínico y el caso se notifica."),
  oral("rden-or-prev", 1, "prevencion", "¿Cómo se previene el dengue?",
    "El dengue lo transmite el mosquito Aedes aegypti, que se cría en recipientes con agua limpia dentro y cerca de las casas. La medida central es eliminar los criaderos: vaciar, tapar o tirar recipientes con agua. Además repelentes, ropa clara que cubra, mosquiteros y telas en las ventanas. Hay vacunas aprobadas con indicaciones según edad y zona. El enfermo usa mosquitero para no infectar mosquitos.",
    null,
    "Aedes aegypti en agua limpia|aedes aegypti;agua limpia|¿Quién lo transmite?|El Aedes aegypti, que se cría en agua limpia.",
    "Eliminar criaderos|criaderos|¿Cuál es la medida central?|Eliminar los criaderos vaciando o tapando recipientes.",
    "Repelentes y mosquiteros|repelentes;mosquiteros|¿Qué protección personal?|Repelentes, ropa que cubra y mosquiteros.",
    "Vacunas según edad y zona|vacunas|¿Hay vacuna?|Hay vacunas aprobadas según edad y zona."),
  oral("rden-or-segundo", 3, "fp-molecular", "¿Por qué una segunda infección por dengue puede ser más grave?",
    "Hay cuatro serotipos. Una infección deja inmunidad duradera contra ese serotipo pero no contra los otros. En una segunda infección con otro serotipo, los anticuerpos de la primera se unen al virus sin neutralizarlo y facilitan su entrada a los monocitos y macrófagos por los receptores Fc: es la potenciación dependiente de anticuerpos. Hay más replicación, más citocinas y más fuga plasmática.",
    null,
    "Cuatro serotipos sin inmunidad cruzada duradera|cuatro serotipos|¿Cuántos serotipos hay?|Cuatro, y la inmunidad contra uno no protege de forma duradera de los otros.",
    "Anticuerpos que no neutralizan y facilitan la entrada|sin neutralizarlo;receptores fc|¿Qué hacen los anticuerpos de la primera?|Se unen sin neutralizar y facilitan la entrada por receptores Fc.",
    "Potenciación dependiente de anticuerpos|potenciacion dependiente de anticuerpos|¿Cómo se llama el fenómeno?|Potenciación dependiente de anticuerpos.",
    "Más replicación y fuga plasmática|fuga plasmatica;citocinas|¿Qué consecuencia tiene?|Más replicación, citocinas y fuga plasmática."),
];

export const DENGUE_EXPEDIENTE: ExpedienteManual = {
  id: "dengue",
  campaign: "dengue",
  resumen:
    "Infección por el virus del dengue (cuatro serotipos), transmitida por el mosquito Aedes aegypti. Tiene una fase febril, una fase crítica cuando baja la fiebre, con riesgo de fuga plasmática y shock, y una fase de recuperación. El manejo se basa en clasificar el caso según los signos de alarma. Se hidrata, se usa paracetamol y nunca aspirina ni antiinflamatorios. La prevención central es eliminar los criaderos.",
  relacionados: ["sepsis", "diarrea", "exantemas", "embarazo", "ira"],
  oral: DENGUE_ORAL,
  secciones: {
    definicion: s("msal-dengue ops-dengue", [
      t("A", "El dengue es una enfermedad viral aguda transmitida por mosquitos, causada por el virus del dengue, un flavivirus con cuatro serotipos. Es un único cuadro clínico de espectro amplio: la mayoría de las infecciones son leves o sin síntomas, pero una parte evoluciona a dengue grave por fuga plasmática, sangrado o daño de órganos."),
      q("A", "rden-def-1", "conocimiento", 1, "¿Qué tipo de agente causa el dengue?", "Un flavivirus con cuatro serotipos, transmitido por el mosquito Aedes aegypti.",
        "+Un flavivirus con cuatro serotipos|Lo transmite el Aedes aegypti.",
        "-Una bacteria del agua|Es un virus.",
        "-Un parásito de la vinchuca|Es el Chagas.",
        "-Un hongo de la piel|Es un virus."),
    ]),

    clasificacion: s("ops-dengue msal-dengue", [
      tab("A", "Clasificación clínica", "Grupo|Criterios|Conducta", [
        "Dengue sin signos de alarma|Fiebre y síntomas compatibles, sin alarma|Ambulatorio si no hay condiciones especiales",
        "Dengue sin alarma con condición especial|Embarazo, lactante, adulto mayor, comorbilidades, riesgo social|Internación o control estrecho",
        "Dengue con signos de alarma|Dolor abdominal, vómitos, líquidos acumulados, sangrado, letargo, hematocrito en aumento|Internación e hidratación endovenosa",
        "Dengue grave|Shock, sangrado grave o daño grave de órganos|Cuidados críticos",
      ]),
      q("A", "rden-cla-1", "clinica", 1, "¿Qué define el paso de dengue sin alarma a dengue con alarma?", "La aparición de signos de alarma, que indican fuga plasmática y obligan a internar.",
        "+La aparición de signos de alarma|Indican fuga plasmática.",
        "-La altura de la fiebre|No define el grupo.",
        "-La cantidad de días de cefalea|No define el grupo.",
        "-El color del rash|No define el grupo."),
    ], ["Criterios de grupos y condiciones especiales según la guía vigente."]),

    epidemiologia: s("msal-dengue ops-dengue", [
      t("A", "El dengue es la arbovirosis más extendida del mundo. En la Argentina hay brotes estacionales, sobre todo en verano y otoño, cada vez más grandes y más al sur por la expansión del mosquito. Los brotes dependen de la circulación viral en países vecinos, las lluvias, la temperatura y los criaderos domiciliarios."),
      q("A", "rden-epi-1", "integracion", 1, "¿En qué época del año hay más dengue en la Argentina?", "En verano y otoño, con calor y lluvias que favorecen al mosquito.",
        "+En verano y otoño|Calor y lluvias favorecen al mosquito.",
        "-En pleno invierno|El mosquito casi no circula con frío.",
        "-Solo en primavera|El pico es en verano y otoño.",
        "-Igual todo el año|Es estacional."),
    ]),

    etiologia: s("mandell-den robbins-den", [
      t("A", "El virus del dengue tiene cuatro serotipos (DENV-1 a DENV-4). Lo transmite la hembra del Aedes aegypti, que pica de día y se cría en recipientes con agua limpia en las casas. El mosquito se infecta al picar a una persona con viremia, y tras unos días de incubación en el mosquito puede transmitir el virus el resto de su vida. No se transmite de persona a persona, salvo la vía vertical y transfusional, poco frecuentes."),
      q("B", "rden-eti-1", "integracion", 2, "¿Por qué la persona con dengue tiene que usar mosquitero?", "Porque durante la viremia puede infectar a los mosquitos que la piquen, que luego transmiten el virus a otras personas.",
        "+Para no infectar mosquitos durante la viremia|Así corta la cadena de transmisión.",
        "-Porque el dengue se contagia por el aire|No se contagia por el aire.",
        "-Porque el mosquitero baja la fiebre|No baja la fiebre.",
        "-No hace falta|Corta la transmisión."),
    ]),

    factores: s("msal-dengue", [
      t("A", "Riesgo de infectarse: vivir o viajar a zonas con circulación viral, criaderos en la casa y el barrio, falta de agua corriente que obliga a guardar agua. Riesgo de dengue grave: infección secundaria por otro serotipo, embarazo, lactantes, adultos mayores, obesidad, diabetes, hipertensión, enfermedad renal o cardíaca, anticoagulación, riesgo social."),
      q("B", "rden-fac-1", "clinica", 2, "¿Por qué una embarazada con dengue sin signos de alarma se controla de forma más estrecha?", "Porque es una condición especial con mayor riesgo de complicaciones; se interna o se sigue muy de cerca según la guía.",
        "+Porque es una condición especial con más riesgo|Se interna o se sigue muy de cerca.",
        "-Porque el dengue no afecta el embarazo|Sí puede afectarlo.",
        "-Porque necesita aspirina|Está contraindicada.",
        "-No se controla distinto|Es una condición especial."),
    ]),

    anatomia: s("robbins-den", [
      t("A", "El endotelio de los capilares regula el paso de plasma al intersticio por el glucocáliz y las uniones entre células. En el dengue, el daño transitorio del glucocáliz y las citocinas aumentan la permeabilidad: el plasma pasa a la pleura, el peritoneo y el intersticio. El hígado se afecta con frecuencia (hepatomegalia, transaminasas altas) y la médula ósea se deprime en la fase febril."),
      corr("B", "Glucocáliz endotelial", "Retiene el plasma dentro del capilar", "Dañado de forma transitoria por el virus y las citocinas", "Fuga plasmática con derrames, hemoconcentración y shock"),
      q("B", "rden-ana-1", "fisiopatologia", 2, "¿Por qué el hematocrito sube en la fase crítica del dengue?", "Porque se pierde plasma al intersticio y los glóbulos rojos quedan más concentrados.",
        "+Porque se pierde plasma y se concentran los glóbulos rojos|Es la hemoconcentración.",
        "-Porque la médula fabrica más glóbulos rojos|No es el mecanismo.",
        "-Por una transfusión|No es la causa.",
        "-No sube|Sube en la fuga plasmática."),
    ]),

    histologia: s("robbins-den", [
      t("A", "Las lesiones son más funcionales que estructurales: el endotelio no se destruye, sino que pierde la barrera de forma transitoria, por eso la fuga se revierte en uno o dos días. En el hígado hay necrosis de hepatocitos de grado variable. En la médula ósea, hipocelularidad en la fase febril con recuperación posterior."),
      q("C", "rden-his-1", "fisiopatologia", 3, "¿Por qué la fuga plasmática del dengue es reversible en pocos días?", "Porque el endotelio no se destruye: pierde la barrera de forma transitoria y se recupera.",
        "+Porque el endotelio pierde la barrera de forma transitoria|No se destruye.",
        "-Porque el plasma se fabrica de nuevo|No explica la reversibilidad.",
        "-No es reversible|Se revierte en uno o dos días.",
        "-Porque los antibióticos la cierran|No se usan antibióticos."),
    ]),

    fisiologia: s("argente-den", [
      t("A", "La volemia depende del equilibrio entre la presión hidrostática y la oncótica en los capilares y de la integridad de la barrera. Cuando se pierde plasma, el cuerpo compensa con taquicardia y vasoconstricción: la presión sistólica se mantiene mientras la diferencial se estrecha. Por eso el shock del dengue puede verse con presión normal y pulso débil, un shock compensado."),
      q("C", "rden-fis-1", "fisiopatologia", 3, "¿Qué hallazgo temprano de shock puede verse en el dengue con presión sistólica normal?", "La presión diferencial estrecha con taquicardia y relleno capilar lento, por la vasoconstricción compensadora.",
        "+Presión diferencial estrecha con taquicardia|Es un shock compensado.",
        "-Bradicardia con piel caliente|No es lo típico.",
        "-Presión muy alta|No es lo típico.",
        "-Ninguno|Hay signos tempranos."),
    ]),

    bioquimica: s("goodman-den", [
      t("A", "La aspirina inhibe de forma irreversible la ciclooxigenasa de las plaquetas, y los antiinflamatorios no esteroides lo hacen de forma reversible: ambos reducen la función plaquetaria y dañan la mucosa gástrica. En un paciente con plaquetas bajas y fragilidad vascular aumentan el riesgo de sangrado. El paracetamol actúa en el sistema nervioso central y no tiene ese efecto."),
      q("A", "rden-bio-1", "terapeutica", 1, "¿Por qué se contraindican la aspirina y el ibuprofeno en el dengue?", "Porque alteran la función plaquetaria y la mucosa gástrica y aumentan el riesgo de sangrado.",
        "+Porque aumentan el riesgo de sangrado|Afectan las plaquetas y el estómago.",
        "-Porque bajan demasiado la fiebre|No es el motivo.",
        "-Porque son antibióticos|Son antiinflamatorios.",
        "-No están contraindicados|Están contraindicados en el dengue."),
    ]),

    "fp-molecular": s("robbins-den mandell-den", [
      cad("A", "Del virus a la fuga", "Inoculación|Picadura del Aedes|Infección de células dendríticas de la piel.", "Viremia|Replicación en monocitos y macrófagos|Fiebre.", "Respuesta inmune|Citocinas y activación del complemento|Daño del glucocáliz.", "Proteína NS1|Circula y daña el endotelio|Aumenta la permeabilidad.", "Fuga plasmática|Al bajar la fiebre|Derrames, hemoconcentración y shock."),
      q("B", "rden-fpm-1", "fisiopatologia", 2, "¿Qué proteína viral circulante sirve para el diagnóstico y además contribuye a la fuga plasmática?", "La proteína NS1, que se detecta en sangre en los primeros días y daña el glucocáliz endotelial.",
        "+La proteína NS1|Se detecta en los primeros días.",
        "-La hemoglobina|No es viral.",
        "-La insulina|No tiene relación.",
        "-La albúmina|No es viral."),
    ]),

    "fp-sistemica": s("ops-dengue harrison-den", [
      cad("A", "Fases clínicas", "Febril|Dos a siete días|Fiebre, dolores, rash, leucopenia.", "Crítica|Al bajar la fiebre, uno a dos días|Fuga plasmática, alarma, shock.", "Recuperación|Reabsorción del líquido|Bradicardia, prurito, riesgo de sobrecarga."),
      q("A", "rden-fps-1", "clinica", 1, "¿Por qué la caída de la fiebre no significa mejoría segura en el dengue?", "Porque coincide con el inicio de la fase crítica, cuando puede aparecer la fuga plasmática y el shock.",
        "+Porque coincide con el inicio de la fase crítica|Es cuando aparece la fuga.",
        "-Porque la fiebre vuelve siempre|No es el motivo.",
        "-Sí significa mejoría segura|Es el momento de más riesgo.",
        "-Porque los antitérmicos dejan de actuar|No es el motivo."),
    ]),

    "anatomia-patologica": s("robbins-den", [
      t("A", "En los casos fatales: derrames serosos, edema, hemorragias en piel y mucosas, hígado con necrosis focal, bazo y ganglios con activación inmune. A veces miocarditis o encefalitis. Los hallazgos reflejan la fuga plasmática y la coagulopatía más que la destrucción viral directa de los órganos."),
      q("B", "rden-ap-1", "integracion", 2, "¿Qué órgano se afecta con frecuencia y eleva las transaminasas en el dengue?", "El hígado, con hepatomegalia y necrosis focal de hepatocitos.",
        "+El hígado|Hepatomegalia y transaminasas altas.",
        "-La tiroides|No es lo típico.",
        "-El páncreas siempre|No es lo típico.",
        "-El cristalino|No tiene relación."),
    ]),

    manifestaciones: s("msal-dengue argente-den", [
      t("A", "Fiebre alta de comienzo brusco, cefalea, dolor retroocular, mialgias y artralgias intensas, náuseas, rash, a veces petequias. Signos de alarma: dolor abdominal intenso, vómitos persistentes, acumulación de líquidos, sangrado de mucosas, letargo, hepatomegalia, hematocrito en aumento con plaquetas en caída. Dengue grave: shock, sangrado grave, daño de órganos (hígado, corazón, sistema nervioso)."),
      perla("B", "El momento de más riesgo es cuando baja la fiebre: es cuando hay que buscar los signos de alarma con más cuidado."),
      q("A", "rden-man-1", "clinica", 1, "¿Qué síntoma es típico del dengue y orienta frente a otras virosis?", "El dolor retroocular, junto con mialgias y artralgias intensas.",
        "+El dolor retroocular|Con mialgias y artralgias intensas.",
        "-La tos productiva|No es típica.",
        "-La diarrea con sangre|No es típica.",
        "-La rinorrea|No es típica."),
    ]),

    semiologia: s("argente-den msal-dengue", [
      t("A", "Signos vitales con presión diferencial, perfusión periférica y relleno capilar, búsqueda de derrame pleural y ascitis, hepatomegalia dolorosa, sangrado de mucosas, petequias, estado de conciencia, diuresis. La prueba del lazo puede mostrar fragilidad capilar. Se repite el examen varias veces al día en la fase crítica."),
      q("B", "rden-sem-1", "clinica", 2, "¿Qué parámetro simple refleja la perfusión renal en el seguimiento del dengue?", "La diuresis, que tiene que mantenerse en el rango esperado para el peso.",
        "+La diuresis|Refleja la perfusión renal.",
        "-El color de los ojos|No refleja la perfusión.",
        "-La cantidad de pelo|No tiene relación.",
        "-La altura|No tiene relación."),
    ], ["Diuresis objetivo según la guía vigente."]),

    diagnostico: s("msal-dengue", [
      cad("A", "Diagnóstico", "Sospecha|Fiebre aguda con síntomas compatibles en zona con circulación|Notificación.", "Clasificación|Signos de alarma y condiciones especiales|Define el lugar de manejo.", "Hemograma|Leucopenia, plaquetas, hematocrito basal|Seguimiento seriado.", "Confirmación|NS1 o PCR en los primeros días; IgM después|No retrasa el manejo.", "Seguimiento|Control diario en la fase crítica|Reclasificar."),
      q("B", "rden-dx-1", "diagnostico", 2, "Un paciente lleva dos días de fiebre con sospecha de dengue. ¿Qué prueba confirma mejor ahora?", "El antígeno NS1 o la PCR, porque en los primeros días todavía no hay IgM.",
        "+Antígeno NS1 o PCR|En los primeros días todavía no hay IgM.",
        "-IgM solamente|Todavía puede ser negativa.",
        "-Hemocultivo|No detecta el virus.",
        "-Radiografía de tórax|No confirma el dengue."),
    ], ["Momentos de cada prueba según la guía vigente."]),

    criterios: s("ops-dengue msal-dengue", [
      t("A", "Caso sospechoso: fiebre aguda sin foco en una persona que vive o viajó a zona con circulación, con dos o más síntomas como cefalea, dolor retroocular, mialgias, artralgias, rash, petequias o leucopenia. Caso confirmado: NS1, PCR o IgM según el algoritmo. En brote, el caso puede confirmarse por nexo epidemiológico."),
      q("B", "rden-cri-1", "diagnostico", 2, "¿Qué se necesita para sospechar dengue además de la fiebre?", "Que viva o haya viajado a zona con circulación y que tenga dos o más síntomas compatibles.",
        "+Nexo epidemiológico y dos o más síntomas compatibles|Define el caso sospechoso.",
        "-Una prueba de embarazo positiva|No tiene relación.",
        "-Tos con flema|No es un criterio.",
        "-Nada más|Se necesitan criterios."),
    ]),

    laboratorio: s("msal-dengue", [
      t("A", "Hemograma con hematocrito basal y seriado (su aumento indica fuga), leucopenia, plaquetas (su caída rápida es signo de alarma), transaminasas, albúmina, función renal, coagulograma en los graves, gasometría y lactato en el shock. Pruebas específicas: NS1, PCR, IgM, IgG. La caída del hematocrito en un paciente inestable sugiere sangrado."),
      q("C", "rden-lab-1", "diagnostico", 3, "En un paciente con dengue en shock el hematocrito cae mucho y sigue inestable. ¿Qué sospechás?", "Un sangrado oculto: se busca y se transfunde.",
        "+Un sangrado oculto|Se busca y se transfunde.",
        "-Que ya se recuperó|No explica la inestabilidad.",
        "-Error de laboratorio sin más|Hay que actuar.",
        "-Una sobrehidratación normal|No explica la inestabilidad."),
    ]),

    imagenes: s("harrison-den msal-dengue", [
      t("A", "La ecografía abdominal y pleural detecta derrames y engrosamiento de la pared de la vesícula, signos tempranos de fuga plasmática. La radiografía de tórax, derrame pleural. La ecografía pulmonar ayuda a vigilar la sobrecarga de líquidos. Se usan como apoyo, no reemplazan la clínica."),
      q("B", "rden-img-1", "diagnostico", 2, "¿Qué estudio de imagen detecta temprano la fuga plasmática en el dengue?", "La ecografía, que muestra líquido libre, derrame pleural y engrosamiento de la pared vesicular.",
        "+La ecografía|Muestra líquido libre y pared vesicular engrosada.",
        "-La resonancia de rodilla|No tiene relación.",
        "-La densitometría|No tiene relación.",
        "-La mamografía|No tiene relación."),
    ]),

    diferenciales: s("mandell-den msal-dengue", [
      t("A", "Otras arbovirosis (chikungunya, con artralgias más marcadas y persistentes; zika, con rash y conjuntivitis), gripe, leptospirosis, hantavirus, fiebre amarilla, sarampión y rubéola, paludismo en viajeros, sepsis bacteriana, meningococcemia. En el dolor abdominal de la fase crítica, abdomen agudo quirúrgico."),
      q("B", "rden-dif-1", "diferencial", 2, "¿Qué arbovirosis da artralgias más intensas y persistentes que el dengue?", "La fiebre chikungunya, cuyas artralgias pueden durar meses.",
        "+La fiebre chikungunya|Sus artralgias pueden durar meses.",
        "-La varicela|No es una arbovirosis.",
        "-El resfrío común|No es una arbovirosis.",
        "-La hepatitis A|No es una arbovirosis."),
    ]),

    "tto-no-farmacologico": s("msal-dengue", [
      t("A", "Reposo, abundante hidratación oral (agua, sales de rehidratación, jugos, caldos), mosquitero durante la fiebre, explicación de los signos de alarma, control diario. En los casos internados, hidratación endovenosa guiada por la clínica, la diuresis y el hematocrito, con reevaluaciones frecuentes."),
      far("B", "sales-rehidratacion"),
      q("A", "rden-tnf-1", "terapeutica", 1, "¿Qué es lo más importante en el tratamiento del dengue sin signos de alarma?", "La hidratación oral abundante con control de los signos de alarma.",
        "+La hidratación oral abundante|Con control de los signos de alarma.",
        "-Los antibióticos|No actúan sobre el virus.",
        "-La aspirina|Está contraindicada.",
        "-Los corticoides|No están indicados."),
    ]),

    "tto-farmacologico": s("msal-dengue goodman-den", [
      tab("A", "Tratamiento (orientativo)", "Situación|Conducta|Notas", [
        "Sin alarma|Paracetamol e hidratación oral|Sin aspirina ni antiinflamatorios",
        "Con alarma|Cristaloides endovenosos con reevaluación|Reducir al mejorar",
        "Shock|Bolos de cristaloides y reevaluación|Cuidados críticos",
        "Sangrado grave|Transfusión|Buscar el sitio",
        "Recuperación|Reducir o suspender los líquidos|Evitar la sobrecarga",
      ]),
      far("A", "paracetamol"),
      far("A", "cristaloides"),
      q("A", "rden-tf-1", "terapeutica", 1, "¿Qué antitérmico se usa en el dengue?", "El paracetamol, porque no afecta las plaquetas.",
        "+El paracetamol|No afecta las plaquetas.",
        "-La aspirina|Aumenta el riesgo de sangrado.",
        "-El ibuprofeno|Aumenta el riesgo de sangrado.",
        "-El diclofenac inyectable|Aumenta el riesgo de sangrado y hematomas."),
      q("B", "rden-tf-2", "terapeutica", 2, "¿Se transfunden plaquetas a un paciente con dengue y plaquetas bajas sin sangrado?", "No: la plaquetopenia sola no se transfunde; se transfunde ante sangrado significativo.",
        "+No, solo ante sangrado significativo|La plaquetopenia sola no se transfunde.",
        "-Sí, siempre|No mejora la evolución.",
        "-Sí, con cualquier valor|No está indicado.",
        "-Se dan corticoides para subirlas|No están indicados."),
      q("C", "rden-tf-3", "terapeutica", 3, "Un paciente con dengue en recuperación sigue con hidratación endovenosa alta y aparece disnea con crepitantes. ¿Qué pasó?", "Una sobrecarga de líquidos por la reabsorción del plasma: se reduce o suspende la hidratación y se evalúa un diurético.",
        "+Una sobrecarga de líquidos en la reabsorción|Se reduce la hidratación.",
        "-Una neumonía siempre|La sobrecarga es lo más probable.",
        "-Más fuga plasmática|Está en la fase de reabsorción.",
        "-Un asma nuevo|No explica el cuadro."),
    ], ["Volúmenes y velocidades según la guía vigente."]),

    mecanismos: s("goodman-den", [
      t("A", "Paracetamol: inhibe la síntesis de prostaglandinas en el sistema nervioso central, baja la fiebre sin afectar las plaquetas. Cristaloides: reponen el volumen extracelular perdido por la fuga. No hay antivirales eficaces aprobados para el dengue. Los corticoides no mostraron beneficio. Las vacunas inducen anticuerpos contra los cuatro serotipos."),
      q("B", "rden-mec-1", "terapeutica", 2, "¿Hay un antiviral específico para el dengue?", "No: el tratamiento es de sostén, con hidratación y control.",
        "+No, el tratamiento es de sostén|Hidratación y control.",
        "-Sí, el aciclovir|No actúa contra el dengue.",
        "-Sí, la amoxicilina|No es un antiviral.",
        "-Sí, el oseltamivir|Es para la gripe."),
    ]),

    indicaciones: s("msal-dengue", [
      t("A", "Internación: signos de alarma, dengue grave, condiciones especiales (embarazo, lactantes, adultos mayores, comorbilidades), intolerancia oral, riesgo social. Hidratación endovenosa: alarma o shock. Transfusión: sangrado grave. Vacunación: según edad, antecedente de infección y zona, siguiendo la recomendación vigente."),
      q("A", "rden-ind-1", "clinica", 1, "¿A quién internás con dengue?", "A quien tiene signos de alarma, dengue grave o una condición especial, o no tolera la vía oral.",
        "+Con alarma, grave, condición especial o sin vía oral|Necesitan control estrecho.",
        "-A todos sin excepción|La mayoría se maneja ambulatoria.",
        "-A nadie|Algunos necesitan internación.",
        "-Solo a los que tienen rash|No define la internación."),
    ], ["Indicaciones de vacunación vigentes."]),

    adversos: s("goodman-den", [
      t("A", "Paracetamol: seguro en dosis habituales; hepatotóxico en sobredosis. Cristaloides: sobrecarga de líquidos con edema pulmonar y derrames en exceso. Aspirina y antiinflamatorios: sangrado. Corticoides: sin beneficio y con riesgo. Inyecciones intramusculares: hematomas, por eso se evitan."),
      q("B", "rden-adv-1", "terapeutica", 2, "¿Por qué se evitan las inyecciones intramusculares en el dengue?", "Porque pueden producir hematomas por la plaquetopenia y la fragilidad vascular.",
        "+Porque pueden dar hematomas|Por la plaquetopenia y la fragilidad vascular.",
        "-Porque duelen más que en otros pacientes|No es el motivo.",
        "-Porque contagian el virus|No es el motivo.",
        "-No se evitan|Se evitan por los hematomas."),
    ]),

    "comp-agudas": s("ops-dengue mandell-den", [
      t("A", "Shock por fuga plasmática, sangrado grave (digestivo, vaginal), hepatitis grave con insuficiencia hepática, miocarditis, encefalitis, insuficiencia renal, sobrecarga de líquidos con edema pulmonar, coagulación intravascular diseminada, síndrome compartimental abdominal."),
      q("C", "rden-ca-1", "clinica", 3, "¿Por qué el shock prolongado del dengue empeora el sangrado?", "Porque la hipoperfusión produce acidosis y coagulopatía de consumo, que agravan el sangrado.",
        "+Por la acidosis y la coagulopatía de consumo|Agravan el sangrado.",
        "-Porque baja la temperatura|No es el mecanismo principal.",
        "-No lo empeora|Lo empeora.",
        "-Por exceso de plaquetas|Están bajas."),
    ]),

    "comp-cronicas": s("harrison-den", [
      t("A", "El dengue no deja enfermedad crónica en la mayoría. Puede haber cansancio prolongado y síntomas depresivos durante semanas después del cuadro. En el embarazo, riesgo de parto prematuro, bajo peso y transmisión vertical cerca del parto."),
      q("A", "rden-cc-1", "clinica", 1, "¿Qué síntoma puede persistir semanas después del dengue?", "El cansancio prolongado, que puede durar varias semanas.",
        "+El cansancio prolongado|Puede durar semanas.",
        "-Una ceguera permanente|No es lo esperable.",
        "-Una insuficiencia renal crónica siempre|No es lo esperable.",
        "-La fiebre durante años|La fiebre dura pocos días."),
    ]),

    pronostico: s("ops-dengue", [
      t("A", "Con detección temprana de los signos de alarma y manejo adecuado de los líquidos, la mortalidad del dengue grave baja mucho. La mortalidad aumenta con la consulta tardía, el shock prolongado, el sangrado grave, el uso de antiinflamatorios y la sobrecarga de líquidos."),
      q("A", "rden-pro-1", "clinica", 1, "¿Qué medida reduce más la mortalidad del dengue?", "La detección temprana de los signos de alarma con manejo adecuado de los líquidos.",
        "+Detección de signos de alarma y manejo de líquidos|Reduce mucho la mortalidad.",
        "-Dar antibióticos a todos|No reduce la mortalidad.",
        "-Dar aspirina temprano|Aumenta el sangrado.",
        "-Esperar en la casa sin control|Retrasa la detección."),
    ]),

    prevencion: s("msal-dengue ops-dengue", [
      t("A", "Eliminación de criaderos (vaciar, tapar, dar vuelta o tirar recipientes con agua, limpiar canaletas), descacharrado comunitario, repelentes, ropa que cubra, mosquiteros y telas en las ventanas, bloqueo de foco alrededor de los casos, vacunación según la recomendación vigente, vigilancia epidemiológica y notificación."),
      q("A", "rden-pre-1", "integracion", 1, "¿Qué medida de prevención depende de cada familia y es la más eficaz?", "Eliminar los criaderos de mosquitos en la casa y el patio.",
        "+Eliminar los criaderos en la casa y el patio|Corta la reproducción del mosquito.",
        "-Tomar antibióticos preventivos|No previenen el dengue.",
        "-Encender velas de colores|No es eficaz.",
        "-Cerrar las ventanas en invierno|No es la medida central."),
    ]),

    seguimiento: s("msal-dengue", [
      t("A", "En el ambulatorio: control diario con hemograma desde el tercer día o al bajar la fiebre hasta 48 horas después. En internación: signos vitales, perfusión, diuresis y hematocrito seriados con reclasificación. Alta: sin fiebre por 48 horas sin antitérmicos, buena tolerancia oral, diuresis normal, hematocrito estable y plaquetas en aumento."),
      q("B", "rden-seg-1", "clinica", 2, "¿Cuándo le das el alta a un paciente internado con dengue?", "Cuando lleva 48 horas sin fiebre sin antitérmicos, tolera la vía oral, orina bien, tiene hematocrito estable y plaquetas en ascenso.",
        "+Sin fiebre 48 horas, vía oral, diuresis y laboratorio estables|Son los criterios de alta.",
        "-Apenas baja la fiebre|Es el momento de más riesgo.",
        "-Cuando las plaquetas son normales del todo|No hace falta esperar a la normalidad.",
        "-Al primer día siempre|Es demasiado pronto."),
    ], ["Criterios de alta según la guía vigente."]),

    comunitaria: s("msal-dengue ops-dengue", [
      t("A", "El dengue es una enfermedad de notificación obligatoria. La respuesta es comunitaria: descacharrado barrial, educación en escuelas, acceso al agua segura para no guardar agua en recipientes abiertos, organización de los servicios de salud para los brotes (unidades febriles, triage), comunicación de riesgo clara."),
      q("A", "rden-com-1", "integracion", 1, "¿Por qué el acceso al agua corriente ayuda a prevenir el dengue?", "Porque evita guardar agua en recipientes abiertos que funcionan como criaderos.",
        "+Porque evita guardar agua en recipientes abiertos|Son criaderos del mosquito.",
        "-Porque el agua corriente mata al virus en la sangre|No es el mecanismo.",
        "-No tiene relación|Reduce los criaderos domiciliarios.",
        "-Porque el mosquito no bebe agua corriente|No es el mecanismo."),
    ]),

    integracion: s("ops-dengue msal-dengue", [
      tab("A", "Dengue en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Condición especial; riesgo de transmisión cerca del parto",
        "Pediatría|Lactantes con más riesgo; signos de shock sutiles",
        "Cuidados críticos|Shock por fuga y manejo fino de líquidos",
        "Cirugía|El dolor abdominal de la fase crítica imita un abdomen agudo",
        "Salud pública|Notificación, bloqueo de foco y descacharrado",
      ]),
      q("B", "rden-int-1", "integracion", 2, "Un paciente con dengue en fase crítica tiene dolor abdominal intenso. ¿Lo operás de urgencia?", "No de entrada: es un signo de alarma de la fuga plasmática; se hidrata y se reevalúa, y se descarta un abdomen quirúrgico con cuidado.",
        "+No de entrada, es un signo de alarma|Se hidrata y se reevalúa.",
        "-Sí, siempre es apendicitis|Suele ser un signo de alarma.",
        "-Le doy ibuprofeno y lo mando a la casa|Contraindicado y peligroso.",
        "-Lo ignoro|Es un signo de alarma."),
    ]),

    casos: s("msal-dengue ops-dengue", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Gonzalo, 28 años, tres días de fiebre alta, dolor retroocular y mialgias, en pleno brote; tolera la vía oral y no tiene signos de alarma. ¿Qué hacés?", "Lo manejo ambulatorio: hidratación oral abundante, paracetamol, sin aspirina ni antiinflamatorios, mosquitero, explicación de los signos de alarma, control diario con hemograma, y notifico el caso."),
      trib("B", "Caso 2 (ficticio). Mirta, 67 años, diabética, quinto día de dengue, ya sin fiebre, con dolor abdominal intenso, vómitos y hematocrito en aumento. ¿Qué hacés?", "Tiene signos de alarma y una condición especial: la interno, inicio cristaloides endovenosos con reevaluación frecuente, controlo diuresis, glucemia y hematocrito, y reduzco los líquidos al mejorar."),
      trib("C", "Caso 3 (ficticio). Facundo, 19 años, sexto día de dengue, frío, con pulso débil, presión diferencial estrecha y relleno capilar lento. ¿Qué hacés?", "Es un shock por fuga plasmática: bolo de cristaloides, reevaluación inmediata, repito si no mejora, busco sangrado si el hematocrito cae, cuidados críticos y evito la sobrecarga en la reabsorción."),
    ]),

    preguntas: s("robbins-den goodman-den", [
      trib("B", "¿Por qué se usa el hematocrito para seguir el dengue?", "Porque su aumento refleja la hemoconcentración por fuga plasmática, y su caída en un paciente inestable sugiere sangrado."),
      trib("B", "¿Por qué el riesgo es mayor cuando baja la fiebre?", "Porque el descenso de la fiebre coincide con la fase crítica, en la que aparece la fuga plasmática."),
      trib("C", "¿Por qué hay que reducir los líquidos en la recuperación?", "Porque el plasma que se fugó vuelve a los vasos y, si se siguen dando líquidos, se produce sobrecarga con edema pulmonar."),
      trib("C", "¿Por qué una segunda infección por otro serotipo puede ser más grave?", "Por la potenciación dependiente de anticuerpos: los anticuerpos previos no neutralizan y facilitan la infección de monocitos."),
    ]),

    bibliografia: s("msal-dengue ops-dengue mandell-den harrison-den robbins-den goodman-den argente-den", [
      t("A", "El manejo sigue la guía nacional de enfermedades infecciosas sobre dengue, las guías de la OPS para el diagnóstico y el manejo clínico, y los tratados de infectología, medicina interna, patología, farmacología y semiología. Los volúmenes y las indicaciones de vacuna se cotejan con la edición vigente."),
    ]),
  },
};
