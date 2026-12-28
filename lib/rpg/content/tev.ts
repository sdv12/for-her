import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de tromboembolismo venoso (trombosis venosa profunda y embolia pulmonar). Puntajes, dosis y duraciones en "verificar".
 */

export const FARMACOS_TEV: Record<string, Farmaco> = {
  "anticoagulantes-directos": {
    id: "anticoagulantes-directos",
    nombre: "Anticoagulantes orales directos (rivaroxabán, apixabán, edoxabán, dabigatrán)",
    grupo: "Anticoagulantes orales: inhibidores directos del factor Xa o de la trombina",
    diana: "Factor Xa (rivaroxabán, apixabán, edoxabán) o trombina (dabigatrán), libres o unidos al coágulo.",
    mecanismo: "Se unen directamente al sitio activo del factor Xa o de la trombina y los inhiben sin necesitar antitrombina. Al frenar la generación o la acción de la trombina, impiden que el fibrinógeno pase a fibrina y que el trombo crezca.",
    efectos: "Anticoagulación previsible con dosis fijas, de inicio rápido en horas y sin controles de laboratorio de rutina. Tan eficaces como la warfarina en el tromboembolismo venoso, con menos hemorragia intracraneal.",
    indicaciones: "Tratamiento y prevención secundaria de la trombosis venosa profunda y la embolia pulmonar, prevención del ACV en la fibrilación auricular no valvular, profilaxis después de reemplazo de cadera o rodilla.",
    contraindicaciones: "Prótesis valvulares mecánicas, estenosis mitral moderada a grave, embarazo y lactancia, síndrome antifosfolipídico de alto riesgo, insuficiencia renal grave (según el fármaco), sangrado activo, interacciones fuertes.",
    adversos: "Sangrado, sobre todo digestivo y genital. Dispepsia con el dabigatrán. Existen reversores específicos (idarucizumab para dabigatrán, andexanet para los anti Xa) o concentrado de complejo protrombínico.",
    interacciones: "Inductores e inhibidores potentes de la glucoproteína P y del citocromo P450 3A4 (rifampicina, carbamazepina, algunos antifúngicos y antirretrovirales). Antiagregantes y antiinflamatorios suman sangrado.",
    eleccion: "Se prefieren sobre la warfarina en la mayoría de los pacientes con tromboembolismo venoso por su facilidad y menor sangrado intracraneal; se evitan en el embarazo, las válvulas mecánicas y la insuficiencia renal grave.",
    fuentes: ["goodman-tev", "esc-tep"],
    verificar: ["Dosis, ajuste por función renal y esquema de inicio de cada fármaco según la guía vigente."],
  },
  "antagonistas-vitamina-k": {
    id: "antagonistas-vitamina-k",
    nombre: "Antagonistas de la vitamina K (acenocumarol, warfarina)",
    grupo: "Anticoagulantes orales: cumarínicos",
    diana: "Enzima vitamina K epóxido reductasa del hepatocito.",
    mecanismo: "Bloquean el reciclado de la vitamina K, necesaria para carboxilar los factores II, VII, IX y X y las proteínas C y S. El hígado produce factores sin actividad. El efecto tarda días porque los factores ya formados tienen que agotarse, y al principio cae antes la proteína C, lo que genera un estado procoagulante transitorio.",
    efectos: "Anticoagulación oral que se controla con el RIN. Tardan días en alcanzar el efecto, por eso al iniciar se superponen con heparina hasta llegar al rango.",
    indicaciones: "Prótesis valvulares mecánicas, estenosis mitral con fibrilación auricular, síndrome antifosfolipídico, tromboembolismo venoso cuando no se puede usar un anticoagulante directo, insuficiencia renal grave.",
    contraindicaciones: "Embarazo (embriopatía en el primer trimestre y sangrado fetal), sangrado activo, imposibilidad de controlar el RIN, riesgo alto de caídas sin supervisión.",
    adversos: "Sangrado, necrosis cutánea en los primeros días (más con déficit de proteína C), embriopatía. Se revierten con vitamina K y, si hay sangrado grave, concentrado de complejo protrombínico o plasma.",
    interacciones: "Muchísimas: antibióticos, amiodarona, antifúngicos y antiinflamatorios aumentan el efecto; rifampicina, carbamazepina y alimentos ricos en vitamina K lo reducen. Cada cambio de medicación obliga a controlar el RIN.",
    eleccion: "Siguen siendo de elección en las válvulas mecánicas y el síndrome antifosfolipídico; requieren control del RIN y educación sobre interacciones y alimentación.",
    fuentes: ["goodman-tev", "esc-tep"],
    verificar: ["Rango de RIN objetivo según la indicación y esquema de superposición con heparina según la guía vigente."],
  },
};

export const TEV_ORAL: PreguntaOral[] = [
  oral("rtev-or-virchow", 1, "factores", "¿Qué es la tríada de Virchow y cómo aplica al tromboembolismo venoso?",
    "La tríada de Virchow son los tres factores que favorecen la trombosis: la estasis venosa, la lesión endotelial y la hipercoagulabilidad. La estasis aparece en la inmovilización, la internación, los viajes largos y la insuficiencia cardíaca. La lesión endotelial, en la cirugía, el trauma y los catéteres. La hipercoagulabilidad, en el cáncer, el embarazo y el puerperio, los estrógenos y las trombofilias.",
    "rtev-or-fp",
    "Estasis, lesión endotelial e hipercoagulabilidad|estasis;lesion endotelial;hipercoagulabilidad|¿Cuáles son los tres factores?|Estasis venosa, lesión endotelial e hipercoagulabilidad.",
    "Estasis por inmovilización|inmovilizacion;viajes|¿Ejemplos de estasis?|La inmovilización, la internación y los viajes largos.",
    "Hipercoagulabilidad por cáncer, embarazo y estrógenos|cancer;embarazo;estrogenos|¿Ejemplos de hipercoagulabilidad?|El cáncer, el embarazo y el puerperio, los estrógenos y las trombofilias."),
  oral("rtev-or-fp", 2, "fp-sistemica", "¿Por qué una embolia pulmonar puede matar?",
    "El trombo, casi siempre de las venas profundas de las piernas, viaja al pulmón y obstruye arterias pulmonares. Si la obstrucción es grande, sube bruscamente la poscarga del ventrículo derecho, que es de pared fina y se dilata. Al dilatarse empuja el septum hacia la izquierda y reduce el llenado del ventrículo izquierdo, cae el gasto y aparece hipotensión. Además el ventrículo derecho dilatado sufre isquemia, y se entra en un círculo que lleva al shock y al paro.",
    "rtev-or-riesgo",
    "Aumento de la poscarga del ventrículo derecho|poscarga;ventriculo derecho|¿Qué le pasa al corazón?|Sube la poscarga del ventrículo derecho, que se dilata.",
    "El septum reduce el llenado izquierdo|septum;llenado|¿Cómo cae el gasto?|El septum desplazado reduce el llenado del ventrículo izquierdo.",
    "Isquemia del ventrículo derecho y shock|isquemia;shock|¿Cómo se cierra el círculo?|El ventrículo derecho dilatado se vuelve isquémico y se llega al shock."),
  oral("rtev-or-dx", 1, "diagnostico", "¿Cómo plantea el diagnóstico ante sospecha de embolia pulmonar estable?",
    "Primero estimo la probabilidad clínica con un puntaje, como el de Wells. Si la probabilidad es baja o intermedia, pido dímero D: si es normal descarta la embolia y no sigo. Si el dímero D es alto o la probabilidad es alta, pido angiotomografía de tórax. El dímero D no sirve para confirmar, porque sube en muchas situaciones.",
    "rtev-or-dimero",
    "Probabilidad clínica con un puntaje|probabilidad;wells|¿Qué hacés primero?|Estimo la probabilidad clínica con un puntaje como el de Wells.",
    "Dímero D en probabilidad baja o intermedia|dimero d|¿Cuándo pedís dímero D?|Con probabilidad baja o intermedia: si es normal, la descarta.",
    "Angiotomografía si es alta o el dímero da alto|angiotomografia|¿Y si la probabilidad es alta?|Directamente angiotomografía de tórax."),
  oral("rtev-or-dimero", 2, "laboratorio", "¿Por qué el dímero D sirve para descartar y no para confirmar?",
    "El dímero D es un producto de la degradación de la fibrina, así que sube siempre que haya trombosis y fibrinólisis. Por eso es muy sensible: si es normal en una probabilidad baja, la trombosis es muy improbable. Pero es poco específico, porque sube en el cáncer, la infección, el embarazo, la cirugía, la edad avanzada y la internación. Por eso no se pide si la probabilidad es alta y se ajusta el corte por la edad.",
    null,
    "Producto de degradación de la fibrina|fibrina|¿Qué es el dímero D?|Un producto de la degradación de la fibrina.",
    "Muy sensible: sirve para descartar|sensible;descartar|¿Para qué sirve?|Es muy sensible: normal en probabilidad baja descarta.",
    "Poco específico: sube en muchas situaciones|poco especifico;cancer;embarazo|¿Por qué no confirma?|Es poco específico: sube en el cáncer, la infección, el embarazo y la edad."),
  oral("rtev-or-riesgo", 2, "pronostico", "¿Cómo estratifica el riesgo de una embolia pulmonar confirmada?",
    "Lo primero es si hay inestabilidad hemodinámica: la hipotensión o el shock definen alto riesgo y necesitan reperfusión. Si está estable, uso un puntaje clínico de gravedad y busco disfunción del ventrículo derecho en el ecocardiograma o la tomografía y troponina elevada. Con disfunción y troponina alta es riesgo intermedio alto y se monitorea de cerca; sin esos datos y con puntaje bajo puede ser candidato a tratamiento ambulatorio.",
    null,
    "Inestabilidad hemodinámica: alto riesgo|inestabilidad;hipotension;shock|¿Qué define el alto riesgo?|La hipotensión persistente o el shock.",
    "Disfunción del ventrículo derecho y troponina|ventriculo derecho;troponina|¿Qué buscás en el estable?|Disfunción del ventrículo derecho y troponina elevada.",
    "Riesgo bajo puede ser ambulatorio|ambulatorio|¿Quién puede irse a la casa?|El de riesgo bajo, con puntaje bajo y sin disfunción."),
  oral("rtev-or-tto", 1, "tto-farmacologico", "¿Cómo trata una trombosis venosa profunda o una embolia pulmonar estable?",
    "Anticoagulo apenas la sospecha es alta, sin esperar la confirmación si no hay contraindicación. En la mayoría uso un anticoagulante oral directo; si no se puede, heparina de bajo peso molecular seguida de un antagonista de la vitamina K hasta llegar al rango de RIN. La duración mínima es de tres meses: si la causa fue transitoria, como una cirugía, se suspende; si no hubo causa o persiste, como un cáncer, se evalúa extenderla.",
    "rtev-or-inestable",
    "Anticoagular desde la sospecha alta|anticoagulo;sospecha|¿Cuándo empezás?|Apenas la sospecha es alta, si no hay contraindicación.",
    "Anticoagulante oral directo o heparina con antagonista de la vitamina K|anticoagulante oral directo;heparina|¿Con qué anticoagulante?|Anticoagulante oral directo, o heparina seguida de un antagonista de la vitamina K.",
    "Al menos tres meses según la causa|tres meses;causa|¿Cuánto tiempo?|Al menos tres meses; más si no hubo causa o persiste."),
  oral("rtev-or-inestable", 3, "comp-agudas", "¿Qué hace ante una embolia pulmonar con hipotensión?",
    "Es una embolia de alto riesgo. Anticoagulo con heparina no fraccionada y hago reperfusión con trombólisis sistémica si no hay contraindicaciones. Si está contraindicada o falla, considero la embolectomía quirúrgica o por catéter. Sostengo con oxígeno y vasopresores como noradrenalina, y evito darle mucho volumen porque el ventrículo derecho ya está dilatado.",
    null,
    "Trombólisis sistémica|trombolisis|¿Cómo reperfundís?|Con trombólisis sistémica si no hay contraindicaciones.",
    "Embolectomía si falla o está contraindicada|embolectomia|¿Y si no se puede trombolizar?|Embolectomía quirúrgica o por catéter.",
    "Vasopresores y poco volumen|noradrenalina;volumen|¿Cómo sostenés la presión?|Con noradrenalina, sin sobrecargar de volumen al ventrículo derecho."),
  oral("rtev-or-prof", 2, "prevencion", "¿Cómo previene el tromboembolismo venoso en un paciente internado?",
    "Evalúo el riesgo de trombosis y el de sangrado de cada paciente al ingresar. Si el riesgo de trombosis es alto y el de sangrado bajo, indico profilaxis farmacológica con heparina de bajo peso molecular o no fraccionada. Si el riesgo de sangrado es alto, uso medidas mecánicas como la compresión neumática intermitente. Siempre promuevo la movilización temprana.",
    null,
    "Evaluar riesgo de trombosis y de sangrado|riesgo de trombosis;sangrado|¿Qué evaluás al ingreso?|El riesgo de trombosis y el riesgo de sangrado.",
    "Profilaxis con heparina|heparina|¿Qué profilaxis farmacológica?|Heparina de bajo peso molecular o no fraccionada.",
    "Compresión mecánica y movilización|compresion;movilizacion|¿Y si sangra?|Compresión neumática intermitente y movilización temprana."),
];

export const TEV_EXPEDIENTE: ExpedienteManual = {
  id: "tev",
  campaign: "tev",
  resumen:
    "Trombosis de las venas profundas, sobre todo de las piernas, que puede embolizar al pulmón. Nace de la tríada de Virchow. El diagnóstico parte de la probabilidad clínica, con dímero D para descartar e imágenes para confirmar. Se anticoagula al menos tres meses, y la embolia con hipotensión requiere reperfusión. La profilaxis en internados previene muchas muertes.",
  relacionados: ["embarazo", "anticoncepcion", "onco", "fracturas", "coronaria"],
  oral: TEV_ORAL,
  secciones: {
    definicion: s("esc-tep harrison-tev", [
      t("A", "El tromboembolismo venoso incluye la trombosis venosa profunda, casi siempre de los miembros inferiores, y la embolia pulmonar, que es la obstrucción de arterias pulmonares por un trombo que viajó desde las venas. Son dos manifestaciones de la misma enfermedad: muchos pacientes con trombosis tienen embolias silentes, y muchas embolias vienen de trombosis sin síntomas."),
      q("A", "rtev-def-1", "conocimiento", 1, "¿De dónde vienen la mayoría de los trombos de la embolia pulmonar?", "De las venas profundas de los miembros inferiores, sobre todo las proximales (poplítea, femoral, ilíaca).",
        "+De las venas profundas de los miembros inferiores|Sobre todo de las proximales.",
        "-Del ventrículo izquierdo|Esos trombos embolizan a la circulación sistémica.",
        "-De las arterias carótidas|Embolizan al cerebro.",
        "-De las venas superficiales del brazo|Es una causa poco frecuente."),
    ]),

    clasificacion: s("esc-tep", [
      tab("A", "Clasificación práctica", "Tipo|Qué es|Implicancia", [
        "Trombosis distal|Venas de la pantorrilla|Menor riesgo de embolia; vigilar o anticoagular según el caso",
        "Trombosis proximal|Poplítea, femoral, ilíaca|Mayor riesgo de embolia; anticoagular",
        "Embolia de alto riesgo|Con hipotensión o shock|Reperfusión",
        "Embolia de riesgo intermedio|Estable, con disfunción del ventrículo derecho o troponina alta|Internación y vigilancia",
        "Embolia de bajo riesgo|Estable, sin disfunción y con puntaje bajo|Puede ser ambulatoria",
        "Provocada o no provocada|Con o sin factor de riesgo transitorio|Define la duración del tratamiento",
      ]),
      q("B", "rtev-cla-1", "conocimiento", 2, "¿Qué define a una embolia pulmonar de alto riesgo?", "La inestabilidad hemodinámica: hipotensión persistente, shock o paro.",
        "+La inestabilidad hemodinámica|Requiere reperfusión.",
        "-El tamaño del trombo en la pierna|No define el riesgo de la embolia.",
        "-La edad del paciente solamente|No es el criterio principal.",
        "-El dímero D muy alto|No define el riesgo."),
    ]),

    epidemiologia: s("harrison-tev esc-tep", [
      t("A", "Es la tercera enfermedad cardiovascular más frecuente después del infarto y el ACV. Su incidencia aumenta mucho con la edad. Es una causa importante de muerte evitable en el hospital y una de las principales causas de muerte materna en el embarazo y el puerperio. Una parte de las embolias se diagnostica recién en la autopsia."),
      q("A", "rtev-epi-1", "integracion", 1, "¿Por qué el tromboembolismo venoso se considera una causa de muerte evitable en el hospital?", "Porque la profilaxis adecuada en los pacientes internados de riesgo reduce mucho su frecuencia.",
        "+Porque la profilaxis en internados de riesgo la reduce mucho|Es una medida de seguridad del paciente.",
        "-Porque no tiene tratamiento|Sí tiene tratamiento.",
        "-Porque solo afecta a jóvenes|Aumenta con la edad.",
        "-Porque es siempre genética|Los factores adquiridos son muy importantes."),
    ]),

    etiologia: s("robbins-tev harrison-tev", [
      t("A", "Factores transitorios: cirugía mayor (sobre todo ortopédica de cadera y rodilla), trauma, fracturas, inmovilización, internación, viajes largos, embarazo y puerperio, anticonceptivos con estrógenos y terapia hormonal. Factores persistentes: cáncer activo y quimioterapia, trombofilias hereditarias (factor V Leiden, mutación de la protrombina, déficits de proteína C, S y antitrombina) y adquiridas (síndrome antifosfolipídico), obesidad, insuficiencia cardíaca, enfermedad inflamatoria, edad."),
      q("B", "rtev-eti-1", "integracion", 2, "Una mujer de 30 años que toma anticonceptivos con estrógenos tiene una trombosis. ¿Qué indicás sobre la anticoncepción?", "Suspender los estrógenos y elegir un método sin estrógenos, como el DIU o un método solo de progestágeno según el caso.",
        "+Suspender los estrógenos y elegir un método sin estrógenos|Los estrógenos aumentan la trombosis.",
        "-Seguir con el mismo anticonceptivo|Mantiene un factor de riesgo.",
        "-Cambiar a otro anticonceptivo con más estrógeno|Aumenta el riesgo.",
        "-Dejar toda anticoncepción sin alternativa|Hay métodos seguros."),
    ]),

    factores: s("esc-tep harrison-tev", [
      tab("A", "Peso de los factores de riesgo (orientativo)", "Fuerza|Ejemplos", [
        "Fuerte|Fractura de cadera o miembro inferior, reemplazo de cadera o rodilla, trauma mayor, lesión medular, tromboembolismo previo",
        "Moderada|Cáncer activo, quimioterapia, insuficiencia cardíaca, estrógenos, puerperio, trombofilia, catéter venoso central",
        "Débil|Reposo en cama de más de tres días, viaje largo, obesidad, embarazo, edad avanzada, várices",
      ]),
      q("A", "rtev-fac-1", "conocimiento", 1, "¿Cuál de estos factores tiene mayor peso para la trombosis venosa?", "El reemplazo de cadera o rodilla y la fractura de cadera, que combinan estasis, lesión vascular e inflamación.",
        "+El reemplazo de cadera o rodilla|Es un factor de riesgo fuerte.",
        "-Un viaje de dos horas|Es un factor débil.",
        "-Tener várices superficiales solamente|Es un factor débil.",
        "-Hacer ejercicio|No es un factor de riesgo."),
    ]),

    anatomia: s("latarjet-tev", [
      t("A", "El sistema venoso profundo del miembro inferior incluye las venas de la pantorrilla (tibiales, peroneas, gemelares y soleas), la poplítea, la femoral y la ilíaca. Las venas superficiales son la safena mayor y la menor, conectadas con las profundas por perforantes. Las válvulas venosas y la bomba muscular de la pantorrilla empujan la sangre hacia el corazón."),
      corr("B", "Bomba muscular de la pantorrilla", "La contracción comprime las venas profundas y empuja la sangre hacia arriba", "Inmovilización", "Estasis venosa en la pantorrilla, donde nacen muchos trombos"),
      q("B", "rtev-ana-1", "fisiopatologia", 2, "¿Por qué la inmovilización favorece la trombosis en la pantorrilla?", "Porque sin contracción muscular la bomba de la pantorrilla no vacía las venas y la sangre se estanca detrás de las válvulas.",
        "+Porque la bomba muscular deja de vaciar las venas|La sangre se estanca detrás de las válvulas.",
        "-Porque las arterias se cierran|No es el mecanismo.",
        "-Porque aumenta la velocidad del flujo|Es al revés.",
        "-No la favorece|Es un factor de riesgo."),
    ]),

    histologia: s("robbins-tev", [
      t("A", "El trombo venoso es rojo: tiene mucha fibrina y glóbulos rojos atrapados, con pocas plaquetas, porque se forma en un flujo lento. Se diferencia del trombo arterial blanco, rico en plaquetas. Suele nacer en los senos detrás de las válvulas venosas y crecer en la dirección del flujo. Con el tiempo se organiza y puede recanalizarse, dejando las válvulas dañadas."),
      q("B", "rtev-his-1", "terapeutica", 2, "¿Por qué el tromboembolismo venoso se trata con anticoagulantes y no con antiagregantes?", "Porque el trombo venoso es rico en fibrina y glóbulos rojos y pobre en plaquetas: lo frena la anticoagulación.",
        "+Porque el trombo venoso es rico en fibrina y pobre en plaquetas|Lo frenan los anticoagulantes.",
        "-Porque el trombo venoso es todo plaquetas|Es al revés.",
        "-Porque los anticoagulantes son más baratos|No es el motivo.",
        "-Se trata con antiagregantes|No es el tratamiento de elección."),
    ]),

    fisiologia: s("guyton-tev", [
      t("A", "La coagulación se mantiene en equilibrio con anticoagulantes naturales (antitrombina, proteína C y S, inhibidor de la vía del factor tisular) y con la fibrinólisis. En el pulmón, la embolia ocluye arterias: se crea espacio muerto (zonas ventiladas sin perfusión), el resto del pulmón recibe más flujo del que puede oxigenar y aparece hipoxemia. La hiperventilación suele bajar la PaCO2."),
      q("B", "rtev-fis-1", "fisiopatologia", 2, "¿Por qué la embolia pulmonar produce hipoxemia?", "Por el desequilibrio entre ventilación y perfusión: el flujo se redistribuye a zonas que no alcanzan a oxigenar toda la sangre, y puede haber shunt.",
        "+Por el desequilibrio entre ventilación y perfusión|El flujo se redistribuye.",
        "-Porque el paciente deja de respirar|Suele hiperventilar.",
        "-Porque sube la hemoglobina|No es el mecanismo.",
        "-No produce hipoxemia|Es frecuente."),
    ]),

    bioquimica: s("goodman-tev robbins-tev", [
      t("A", "La cascada de coagulación termina en la trombina, que convierte el fibrinógeno en fibrina. La antitrombina inhibe la trombina y el factor Xa. La proteína C, activada por la trombina unida a la trombomodulina, con su cofactor la proteína S, inactiva los factores Va y VIIIa. El factor V Leiden es resistente a la proteína C activada. La plasmina degrada la fibrina y libera el dímero D."),
      q("C", "rtev-bio-1", "fisiopatologia", 3, "¿Por qué el factor V Leiden aumenta la trombosis?", "Porque la mutación hace al factor V resistente a la inactivación por la proteína C activada, y la coagulación queda menos frenada.",
        "+Porque el factor V resiste la inactivación por la proteína C activada|La coagulación queda menos frenada.",
        "-Porque falta el factor V|No falta; es resistente.",
        "-Porque aumenta la fibrinólisis|No es el mecanismo.",
        "-Porque baja las plaquetas|No es el mecanismo."),
    ]),

    "fp-molecular": s("robbins-tev", [
      cad("A", "De la estasis al émbolo", "Estasis|Flujo lento detrás de las válvulas|Se acumulan factores activados.", "Activación|Hipoxia local y lesión del endotelio|Expresión de factor tisular.", "Trombo|Fibrina con glóbulos rojos atrapados|Crece en la dirección del flujo.", "Propagación|Se extiende a venas proximales|Más riesgo de embolia.", "Embolia|Un fragmento se suelta y viaja al pulmón|Obstruye arterias pulmonares."),
      q("B", "rtev-fpm-1", "clinica", 2, "¿Por qué una trombosis proximal tiene más riesgo de embolia que una de la pantorrilla?", "Porque los trombos de las venas proximales son más grandes y se sueltan con más facilidad hacia el pulmón.",
        "+Porque son más grandes y se sueltan con más facilidad|El riesgo de embolia es mayor.",
        "-Porque son arteriales|Son venosos.",
        "-Porque no tienen fibrina|Tienen mucha fibrina.",
        "-No tienen más riesgo|Tienen más riesgo."),
    ]),

    "fp-sistemica": s("guyton-tev harrison-tev", [
      cad("A", "De la embolia al shock", "Obstrucción|Gran parte del lecho arterial pulmonar|Sube la resistencia vascular pulmonar.", "Ventrículo derecho|Aumento brusco de la poscarga|Se dilata y falla.", "Interdependencia|El septum se desplaza a la izquierda|Cae el llenado del ventrículo izquierdo.", "Gasto|Cae el gasto y la presión|Hipotensión y síncope.", "Isquemia|El ventrículo derecho dilatado se vuelve isquémico|Shock y paro."),
      q("B", "rtev-fps-1", "terapeutica", 2, "En una embolia con hipotensión, ¿por qué no conviene dar mucho volumen?", "Porque el ventrículo derecho ya está dilatado: más volumen lo dilata más, desplaza el septum y reduce el gasto izquierdo.",
        "+Porque dilata más el ventrículo derecho y empeora el gasto|Se usan vasopresores.",
        "-Porque el volumen disuelve el trombo|No lo disuelve.",
        "-Porque produce hipoglucemia|No es el motivo.",
        "-Siempre conviene dar mucho volumen|En este caso puede empeorar."),
    ]),

    "anatomia-patologica": s("robbins-tev", [
      t("A", "Los émbolos grandes pueden quedar en la bifurcación de la arteria pulmonar (émbolo en silla de montar) y causar muerte súbita. Los más pequeños ocluyen ramas periféricas y, si la circulación bronquial no alcanza, producen infartos pulmonares en cuña, hemorrágicos, con base en la pleura. Las embolias repetidas pueden dejar hipertensión pulmonar tromboembólica crónica."),
      q("B", "rtev-ap-1", "integracion", 2, "¿Por qué la mayoría de las embolias pulmonares no producen infarto del pulmón?", "Porque el pulmón tiene doble circulación: la arteria bronquial lo sigue irrigando; el infarto aparece sobre todo si la circulación bronquial está comprometida.",
        "+Por la doble circulación pulmonar y bronquial|La arteria bronquial sigue irrigando.",
        "-Porque los émbolos se disuelven en segundos|No es el motivo.",
        "-Porque el pulmón no tiene arterias|Tiene arterias pulmonares y bronquiales.",
        "-Siempre producen infarto|No es lo habitual."),
    ]),

    manifestaciones: s("argente-tev harrison-tev", [
      t("A", "Trombosis venosa profunda: dolor, edema unilateral de la pierna, aumento de la temperatura y del diámetro, circulación colateral superficial. Embolia pulmonar: disnea súbita (el síntoma más frecuente), dolor pleurítico, tos, hemoptisis, taquicardia, taquipnea, síncope o hipotensión en las masivas. Puede presentarse solo con disnea inexplicada o taquicardia."),
      perla("B", "Disnea súbita con pulmones limpios en la auscultación y radiografía casi normal, en un paciente con factores de riesgo, es una embolia pulmonar hasta que se demuestre lo contrario."),
      q("A", "rtev-man-1", "clinica", 1, "¿Cuál es el síntoma más frecuente de la embolia pulmonar?", "La disnea de comienzo súbito, a veces como único síntoma.",
        "+La disnea de comienzo súbito|Es el síntoma más frecuente.",
        "-La hemoptisis masiva|Es poco frecuente.",
        "-La fiebre alta|No es lo más frecuente.",
        "-El dolor abdominal|No es característico."),
    ]),

    semiologia: s("argente-tev", [
      t("A", "En la pierna: edema con fóvea unilateral, diferencia de diámetro de la pantorrilla medida a una distancia fija debajo de la tuberosidad tibial, dolor a la palpación del trayecto venoso profundo; el signo de Homans (dolor al flexionar el pie) es poco útil. En el tórax: taquipnea, taquicardia, signos de falla derecha (yugulares ingurgitadas, segundo ruido pulmonar aumentado), frote pleural."),
      q("B", "rtev-sem-1", "diagnostico", 2, "¿Por qué no se confía en el signo de Homans para diagnosticar trombosis?", "Porque es poco sensible y poco específico: el diagnóstico se basa en la probabilidad clínica y la ecografía.",
        "+Porque es poco sensible y poco específico|Se usa la probabilidad clínica y la ecografía.",
        "-Porque es siempre positivo|No lo es: falla en los dos sentidos.",
        "-Porque es peligroso hacerlo|No es el motivo principal.",
        "-Porque confirma la embolia|No la confirma."),
    ]),

    diagnostico: s("esc-tep", [
      cad("A", "Embolia pulmonar en el paciente estable", "Probabilidad|Puntaje clínico (por ejemplo Wells o Ginebra)|Baja, intermedia o alta.", "Dímero D|Si la probabilidad no es alta|Normal: se descarta.", "Imagen|Angiotomografía de tórax|Si el dímero es alto o la probabilidad es alta.", "Alternativas|Centellograma de ventilación y perfusión|Con contraindicación al contraste o en el embarazo según el caso.", "Inestable|Ecocardiograma al lado de la cama|Si hay dilatación del ventrículo derecho, tratar."),
      q("A", "rtev-dx-1", "diagnostico", 1, "Paciente con probabilidad clínica baja de embolia y dímero D normal. ¿Qué hacés?", "Descarto la embolia y no pido más estudios.",
        "+Descarto la embolia sin más estudios|El dímero D normal en probabilidad baja la descarta.",
        "-Pido angiotomografía igual|Es innecesaria en este caso.",
        "-Anticoagulo por tres meses|No hay embolia.",
        "-Pido un cateterismo|No corresponde."),
    ]),

    criterios: s("esc-tep", [
      t("A", "Los puntajes de probabilidad (Wells, Ginebra) suman puntos por signos de trombosis, frecuencia cardíaca alta, inmovilización o cirugía reciente, embolia previa, hemoptisis, cáncer y que la embolia sea el diagnóstico más probable. En probabilidad baja también se usan reglas para no pedir siquiera dímero D. El corte del dímero D puede ajustarse por la edad. Para la gravedad se usan puntajes como el PESI."),
      q("B", "rtev-cri-1", "diagnostico", 2, "¿Por qué el corte del dímero D se ajusta por la edad?", "Porque sube con la edad sin trombosis: ajustar el corte reduce las tomografías innecesarias en mayores sin perder seguridad.",
        "+Porque sube con la edad sin trombosis|Reduce estudios innecesarios en mayores.",
        "-Porque baja con la edad|Sube con la edad.",
        "-Porque los mayores no tienen embolias|Las tienen con más frecuencia.",
        "-No se ajusta|Puede ajustarse."),
    ], ["Ítems y puntos de corte de Wells, Ginebra, PESI y del dímero D ajustado por edad según la guía vigente."]),

    laboratorio: s("esc-tep harrison-tev", [
      t("A", "Dímero D según la probabilidad. Troponina y péptido natriurético para estratificar la embolia. Gasometría: hipoxemia con hipocapnia y gradiente alveoloarterial aumentado, aunque puede ser normal. Hemograma, función renal y hepática y coagulograma antes de anticoagular. Prueba de embarazo en mujeres en edad fértil. Las trombofilias no se estudian en la fase aguda."),
      q("B", "rtev-lab-1", "diagnostico", 2, "¿Qué aporta la troponina elevada en una embolia pulmonar estable?", "Indica lesión del ventrículo derecho y mayor riesgo: junto con la disfunción en imágenes define el riesgo intermedio alto.",
        "+Lesión del ventrículo derecho y mayor riesgo|Ayuda a estratificar.",
        "-Confirma un infarto coronario siempre|En este contexto indica sobrecarga derecha.",
        "-Descarta la embolia|No la descarta.",
        "-No aporta nada|Aporta información pronóstica."),
    ]),

    imagenes: s("esc-tep harrison-tev", [
      t("A", "Trombosis venosa profunda: ecografía con compresión (la vena con trombo no se colapsa). Embolia: angiotomografía de tórax (defectos de llenado en las arterias pulmonares, relación de ventrículo derecho sobre izquierdo aumentada); centellograma de ventilación y perfusión como alternativa. Ecocardiograma: dilatación y disfunción del ventrículo derecho. La radiografía suele ser normal o inespecífica; el electrocardiograma suele mostrar taquicardia sinusal."),
      q("A", "rtev-img-1", "diagnostico", 1, "¿Qué estudio confirma una trombosis venosa profunda de la pierna?", "La ecografía con compresión: la vena con trombo no se colapsa al presionar.",
        "+La ecografía con compresión|La vena con trombo no se colapsa.",
        "-La radiografía de la pierna|No muestra el trombo.",
        "-El dímero D solo|No confirma.",
        "-La resonancia de cerebro|No responde la pregunta."),
    ]),

    diferenciales: s("argente-tev harrison-tev", [
      tab("A", "Diferenciales", "Cuadro|Orienta", [
        "Celulitis|Eritema, calor, fiebre, puerta de entrada",
        "Quiste de Baker roto|Dolor en el hueco poplíteo, antecedente de artrosis o artritis",
        "Desgarro muscular|Esfuerzo previo, dolor localizado",
        "Infarto agudo de miocardio|Dolor opresivo, cambios del ST",
        "Neumonía|Fiebre, tos productiva, consolidación",
        "Neumotórax|Hipoventilación unilateral, imagen típica",
      ]),
      q("B", "rtev-dif-1", "diferencial", 2, "Paciente con pierna roja, caliente y dolorosa, fiebre y una herida en el pie. ¿Qué pensás primero?", "Una celulitis, aunque si hay dudas se descarta la trombosis con ecografía.",
        "+Celulitis, descartando trombosis si hay dudas|La puerta de entrada y la fiebre orientan.",
        "-Trombosis venosa segura|Los datos orientan a infección.",
        "-Insuficiencia cardíaca|No explica un cuadro unilateral con fiebre.",
        "-Gota|No es lo más probable."),
    ]),

    "tto-no-farmacologico": s("esc-tep", [
      t("A", "Movilización temprana una vez anticoagulado (no hace falta reposo en cama), oxígeno si hay hipoxemia, medias de compresión para los síntomas en casos seleccionados. El filtro de vena cava inferior se reserva para quien tiene trombosis proximal aguda y contraindicación absoluta a la anticoagulación, y se retira cuando se puede anticoagular."),
      q("B", "rtev-tnf-1", "terapeutica", 2, "¿Cuándo está indicado un filtro de vena cava inferior?", "Cuando hay trombosis proximal aguda y no se puede anticoagular por una contraindicación absoluta, como un sangrado activo.",
        "+Trombosis proximal aguda con contraindicación absoluta a anticoagular|Es una medida temporal.",
        "-En toda trombosis|No mejora la evolución si se puede anticoagular.",
        "-En lugar de la anticoagulación siempre|No la reemplaza.",
        "-En la trombosis distal leve|No está indicado."),
    ]),

    "tto-farmacologico": s("esc-tep goodman-tev", [
      tab("A", "Tratamiento (orientativo)", "Situación|Opción|Notas", [
        "Trombosis o embolia estable|Anticoagulante oral directo|Primera opción en la mayoría",
        "Alternativa|Heparina de bajo peso molecular y antagonista de la vitamina K|Superposición hasta el rango de RIN",
        "Embarazo|Heparina de bajo peso molecular|Los orales están contraindicados",
        "Cáncer activo|Anticoagulantes directos o heparina de bajo peso molecular|Según sangrado e interacciones",
        "Insuficiencia renal grave|Heparina no fraccionada y antagonista de la vitamina K|Los directos se acumulan",
        "Embolia con hipotensión|Heparina no fraccionada y trombólisis|Embolectomía si falla",
      ]),
      far("A", "anticoagulantes-directos"),
      far("A", "heparinas"),
      far("A", "antagonistas-vitamina-k"),
      far("C", "alteplasa"),
      q("A", "rtev-tf-1", "terapeutica", 1, "¿Cuánto dura como mínimo la anticoagulación de un tromboembolismo venoso?", "Al menos tres meses; se extiende si no hubo causa o el factor persiste.",
        "+Al menos tres meses|Se extiende según la causa.",
        "-Una semana|Es insuficiente.",
        "-Solo durante la internación|Es insuficiente.",
        "-Siempre de por vida|Depende de la causa."),
      q("B", "rtev-tf-2", "terapeutica", 2, "¿Por qué al iniciar acenocumarol se superpone con heparina?", "Porque el efecto tarda días y al principio cae la proteína C antes que los factores, con un estado procoagulante transitorio.",
        "+Porque tarda días y al inicio puede ser procoagulante|La heparina cubre ese período.",
        "-Porque el acenocumarol es endovenoso|Es oral y tarda días en hacer efecto.",
        "-Porque la heparina potencia la absorción|No es el motivo.",
        "-No hace falta superponer|Es necesario."),
      q("B", "rtev-tf-3", "terapeutica", 2, "Embarazada de 20 semanas con trombosis venosa profunda. ¿Con qué la anticoagulás?", "Con heparina de bajo peso molecular: no atraviesa la placenta. Los anticoagulantes orales directos y los antagonistas de la vitamina K están contraindicados.",
        "+Heparina de bajo peso molecular|No atraviesa la placenta.",
        "-Acenocumarol|Es teratogénico y produce sangrado fetal.",
        "-Rivaroxabán|Está contraindicado en el embarazo.",
        "-No la anticoagulo|Hay que tratarla."),
    ], ["Dosis, esquemas de inicio, duración y elección según la guía vigente."]),

    mecanismos: s("goodman-tev", [
      t("A", "Heparinas: potencian la antitrombina. Anticoagulantes directos: inhiben el factor Xa o la trombina sin cofactor. Antagonistas de la vitamina K: impiden la carboxilación de los factores II, VII, IX y X. Fibrinolíticos (alteplasa): convierten el plasminógeno en plasmina sobre la fibrina y disuelven el trombo. Los anticoagulantes no disuelven el trombo: frenan su crecimiento y dejan que la fibrinólisis propia lo reduzca."),
      q("B", "rtev-mec-1", "terapeutica", 2, "¿Disuelve el trombo la heparina?", "No: frena su crecimiento y la formación de trombos nuevos; la fibrinólisis propia lo va reduciendo.",
        "+No, frena el crecimiento y deja actuar a la fibrinólisis propia|Disolverlo es función de los fibrinolíticos.",
        "-Sí, en minutos|No es su mecanismo.",
        "-Sí, porque es un fibrinolítico|Es un anticoagulante.",
        "-Lo hace crecer|Frena el crecimiento del trombo."),
    ]),

    indicaciones: s("esc-tep goodman-tev", [
      t("A", "Anticoagulantes directos: la mayoría de los tromboembolismos venosos. Heparina de bajo peso molecular: embarazo, inicio en muchos casos, cáncer. Heparina no fraccionada: insuficiencia renal grave, inestabilidad, posible trombólisis o procedimiento. Antagonistas de la vitamina K: síndrome antifosfolipídico, válvulas mecánicas, cuando no se pueden usar los directos. Trombólisis: embolia con hipotensión."),
      q("B", "rtev-ind-1", "terapeutica", 2, "¿Qué anticoagulante elegís en un paciente con trombosis y síndrome antifosfolipídico de alto riesgo?", "Un antagonista de la vitamina K: los anticoagulantes directos tienen peores resultados en ese grupo.",
        "+Un antagonista de la vitamina K|Los directos tienen peores resultados en ese grupo.",
        "-Un anticoagulante oral directo|Tiene peores resultados en ese grupo.",
        "-Aspirina sola|Es insuficiente.",
        "-Ninguno|Necesita anticoagulación."),
    ]),

    adversos: s("goodman-tev", [
      t("A", "Todos los anticoagulantes: sangrado. Heparinas: trombocitopenia inducida por heparina. Antagonistas de la vitamina K: necrosis cutánea, embriopatía, inestabilidad del RIN por interacciones. Fibrinolíticos: hemorragia intracraneal. Ante un sangrado grave: suspender, medidas de soporte y revertir según el fármaco (protamina, vitamina K y concentrado de complejo protrombínico, reversores específicos)."),
      q("B", "rtev-adv-1", "terapeutica", 2, "Un paciente con acenocumarol tiene RIN muy alto y hemorragia digestiva grave. ¿Qué das?", "Suspendo el fármaco y doy vitamina K endovenosa con concentrado de complejo protrombínico (o plasma si no hay), además del soporte.",
        "+Vitamina K y concentrado de complejo protrombínico|Revierten el efecto.",
        "-Más acenocumarol|Empeora el sangrado.",
        "-Protamina sola|Revierte la heparina, no el acenocumarol.",
        "-Esperar sin hacer nada|Es un sangrado grave."),
    ]),

    "comp-agudas": s("esc-tep harrison-tev", [
      t("A", "Embolia pulmonar masiva con shock o paro, infarto pulmonar, insuficiencia del ventrículo derecho, embolia paradójica por foramen oval permeable (ACV), flegmasia cerúlea dolens (trombosis masiva con compromiso arterial de la pierna), sangrado por el tratamiento."),
      q("C", "rtev-ca-1", "integracion", 3, "Un paciente con trombosis venosa profunda tiene un ACV. ¿Qué mecanismo sospechás?", "Una embolia paradójica: el trombo pasa de la circulación derecha a la izquierda por un foramen oval permeable.",
        "+Embolia paradójica por foramen oval permeable|El trombo pasa a la circulación sistémica.",
        "-Es imposible que un trombo venoso llegue al cerebro|Puede llegar por un cortocircuito.",
        "-Una hemorragia por la trombosis|No es el mecanismo.",
        "-Una casualidad sin relación|Hay un mecanismo posible."),
    ]),

    "comp-cronicas": s("harrison-tev esc-tep", [
      t("A", "Síndrome postrombótico (dolor, edema, várices, pigmentación y úlceras por daño de las válvulas venosas), recurrencia del tromboembolismo (más si no hubo causa), hipertensión pulmonar tromboembólica crónica (disnea progresiva meses después de la embolia), sangrado por la anticoagulación prolongada."),
      q("B", "rtev-cc-1", "clinica", 2, "Seis meses después de una embolia, el paciente tiene disnea progresiva de esfuerzo. ¿Qué buscás?", "Hipertensión pulmonar tromboembólica crónica: se empieza con ecocardiograma y centellograma de ventilación y perfusión.",
        "+Hipertensión pulmonar tromboembólica crónica|Se estudia con ecocardiograma y centellograma.",
        "-Asma de comienzo tardío|No es lo primero a buscar.",
        "-Ansiedad|Hay que descartar la causa orgánica.",
        "-Nada: es normal|No es esperable."),
    ]),

    pronostico: s("esc-tep", [
      t("A", "La embolia con shock tiene mortalidad alta; la de riesgo bajo, muy baja con tratamiento. El riesgo de recurrencia es bajo si hubo una causa transitoria fuerte y alto si no hubo causa o el factor persiste (cáncer). El tratamiento temprano reduce la mortalidad."),
      q("A", "rtev-pro-1", "clinica", 1, "¿En quién es más alto el riesgo de recurrencia del tromboembolismo?", "En quien no tuvo una causa identificable o tiene un factor persistente como el cáncer activo.",
        "+Sin causa identificable o con factor persistente|Se evalúa extender la anticoagulación.",
        "-Después de una cirugía con buena recuperación|El riesgo es bajo.",
        "-En quien hace actividad física|No aumenta el riesgo.",
        "-En todos por igual|Depende de la causa."),
    ]),

    prevencion: s("esc-tep harrison-tev", [
      t("A", "Evaluar a todo paciente internado y quirúrgico (riesgo de trombosis y de sangrado), profilaxis farmacológica con heparina en riesgo alto y mecánica si hay riesgo de sangrado, movilización temprana, profilaxis extendida después de cirugía ortopédica mayor y algunas cirugías oncológicas. En viajes largos: moverse y caminar; medias en casos de riesgo. Evitar estrógenos en mujeres con trombosis previa o trombofilia."),
      q("A", "rtev-pre-1", "terapeutica", 1, "¿Qué medida reduce la trombosis en un paciente internado con riesgo alto y sin riesgo de sangrado?", "La profilaxis con heparina de bajo peso molecular o no fraccionada, junto con la movilización.",
        "+Profilaxis con heparina y movilización|Reduce mucho el riesgo.",
        "-Reposo absoluto|Aumenta el riesgo.",
        "-Antiagregantes solos en todos|No es la profilaxis de elección.",
        "-Nada|Hay que prevenir."),
    ]),

    seguimiento: s("esc-tep", [
      t("A", "Control a las semanas para adherencia, sangrado y tolerancia; a los tres meses se decide suspender o extender según la causa, el riesgo de recurrencia y el de sangrado. En la extendida se revalúa al menos una vez por año. Se buscan síntomas de síndrome postrombótico e hipertensión pulmonar. En la trombosis sin causa se revisa el estudio de cáncer adecuado a la edad."),
      q("B", "rtev-seg-1", "integracion", 2, "A los tres meses de una trombosis después de una cirugía de rodilla, ¿qué hacés con la anticoagulación?", "La suspendo: fue provocada por un factor transitorio fuerte que ya no está.",
        "+La suspendo: la causa fue transitoria|El riesgo de recurrencia es bajo.",
        "-La mantengo de por vida|No hace falta.",
        "-La duplico|No corresponde.",
        "-La cambio a aspirina obligatoriamente|No es lo indicado de rutina."),
    ]),

    comunitaria: s("esc-tep harrison-tev", [
      t("A", "La profilaxis sistemática en hospitales es una de las medidas de seguridad del paciente con mayor impacto. La educación sobre los síntomas y los riesgos de los estrógenos, el embarazo y el puerperio, y la movilización en los viajes largos, ayudan a prevenir. Es una causa importante de muerte materna evitable."),
      q("A", "rtev-com-1", "integracion", 1, "¿Por qué la evaluación sistemática del riesgo en todos los internados es una medida de seguridad?", "Porque permite indicar profilaxis a quien la necesita y evitar muertes por embolia que son prevenibles.",
        "+Porque evita embolias prevenibles en internados|Es una medida de seguridad del paciente.",
        "-Porque aumenta los costos sin beneficio|Tiene beneficio demostrado.",
        "-Porque reemplaza la anticoagulación|Es preventiva, no curativa.",
        "-No es necesaria|Es una medida recomendada."),
    ]),

    integracion: s("esc-tep harrison-tev", [
      tab("A", "Tromboembolismo en otras áreas", "Área|Qué hay que saber", [
        "Obstetricia|Embarazo y puerperio aumentan el riesgo; se usa heparina de bajo peso molecular",
        "Ginecología|Anticonceptivos y terapia hormonal con estrógenos",
        "Oncología|El cáncer y la quimioterapia aumentan el riesgo; buscar cáncer si no hay causa",
        "Traumatología|Profilaxis en fracturas y reemplazos",
        "Neurología|Embolia paradójica por foramen oval permeable",
        "Cardiología|Diferencial del dolor torácico y del infarto",
      ]),
      q("B", "rtev-int-1", "integracion", 2, "¿Por qué una trombosis sin causa en un adulto mayor obliga a pensar en cáncer?", "Porque el cáncer produce un estado de hipercoagulabilidad y la trombosis puede ser su primera manifestación.",
        "+Porque el cáncer causa hipercoagulabilidad y puede debutar así|Se hace el estudio adecuado a la edad.",
        "-Porque la trombosis produce cáncer|La relación es la inversa.",
        "-Porque siempre es genético|No es lo habitual en mayores.",
        "-No hay relación|Hay una relación conocida."),
    ]),

    casos: s("esc-tep harrison-tev", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Lucía, 28 años, toma anticonceptivos con estrógenos, volvió de un viaje largo y tiene la pantorrilla izquierda hinchada y dolorosa. ¿Qué hacés?", "Probabilidad clínica de trombosis: ecografía con compresión. Si se confirma, anticoagulante oral directo por al menos tres meses, suspender los estrógenos y elegir un método sin estrógenos."),
      trib("B", "Caso 2 (ficticio). Ernesto, 66 años, operado de cadera hace diez días, disnea súbita, taquicardia y saturación baja, presión normal. ¿Qué hacés?", "Probabilidad alta de embolia: anticoagulo si no hay contraindicación quirúrgica y pido angiotomografía. Estratifico con troponina y el ventrículo derecho en imágenes; vigilo la evolución hemodinámica."),
      trib("C", "Caso 3 (ficticio). Marta, 55 años, síncope, hipotensión, yugulares ingurgitadas y ventrículo derecho dilatado en el ecocardiograma. ¿Qué hacés?", "Embolia de alto riesgo: heparina no fraccionada y trombólisis sistémica si no hay contraindicaciones; noradrenalina, oxígeno y poco volumen; embolectomía si la trombólisis está contraindicada o falla."),
    ]),

    preguntas: s("guyton-tev robbins-tev", [
      trib("B", "¿Por qué el dímero D normal descarta la embolia en probabilidad baja?", "Porque es muy sensible: si hay trombosis, casi siempre hay fibrinólisis y el dímero sube. Normal con probabilidad baja hace muy improbable la embolia."),
      trib("B", "¿Por qué no se usa acenocumarol en el embarazo?", "Porque atraviesa la placenta: produce embriopatía en el primer trimestre y sangrado fetal; se usa heparina de bajo peso molecular, que no la atraviesa."),
      trib("C", "¿Por qué la embolia masiva produce hipotensión?", "Porque el ventrículo derecho se dilata ante la poscarga brusca, desplaza el septum, reduce el llenado del ventrículo izquierdo y cae el gasto."),
      trib("C", "¿Por qué el trombo venoso se trata con anticoagulantes y el arterial con antiagregantes?", "Porque el venoso, formado en flujo lento, es rico en fibrina; el arterial, formado en flujo rápido sobre una placa, es rico en plaquetas."),
    ]),

    bibliografia: s("esc-tep harrison-tev robbins-tev guyton-tev goodman-tev argente-tev latarjet-tev", [
      t("A", "El manejo sigue la guía europea de embolia pulmonar y los tratados de medicina interna, patología, fisiología, farmacología, semiología y anatomía. Los puntajes, las dosis y las duraciones se cotejan con la edición vigente."),
    ]),
  },
};
