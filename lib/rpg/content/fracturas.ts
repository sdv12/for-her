import type { ExpedienteManual, Farmaco, PreguntaOral } from "../types";
import { cad, corr, far, oral, perla, q, s, t, tab, trib } from "./kit";

/*
 * Expediente de fracturas: evaluación, inmovilización, fracturas expuestas, síndrome compartimental, cadera y osteoporosis.
 * Dosis y tiempos en "verificar".
 */

export const FARMACOS_FRACTURAS: Record<string, Farmaco> = {
  cefazolina: {
    id: "cefazolina",
    nombre: "Cefazolina",
    grupo: "Cefalosporinas de primera generación",
    diana: "Proteínas fijadoras de penicilina de la pared bacteriana.",
    mecanismo: "Inhibe la síntesis de la pared bacteriana al unirse a las proteínas fijadoras de penicilina, lo que lleva a la lisis de la bacteria. Es muy activa contra el estafilococo dorado sensible a meticilina y los estreptococos, los gérmenes habituales de la piel.",
    efectos: "Reduce la infección de las fracturas expuestas y de las heridas quirúrgicas en traumatología.",
    indicaciones: "Profilaxis antibiótica en la fractura expuesta lo antes posible, profilaxis quirúrgica en cirugía ortopédica, infecciones de piel y partes blandas por gérmenes sensibles.",
    contraindicaciones: "Alergia grave a betalactámicos con anafilaxia; en alergias leves a penicilina se puede usar con precaución según la guía.",
    adversos: "Reacciones alérgicas, flebitis, diarrea, colitis por Clostridioides difficile, raramente citopenias.",
    interacciones: "El probenecid aumenta sus niveles; pocas interacciones relevantes.",
    eleccion: "Se elige porque cubre los gérmenes de la piel, es barata y segura, y su administración temprana reduce la infección en la fractura expuesta.",
    fuentes: ["goodman-fx", "aaos-fx"],
    verificar: ["Dosis, duración y cobertura de gramnegativos según el grado de la fractura y la guía vigente."],
  },
  bifosfonatos: {
    id: "bifosfonatos",
    nombre: "Bifosfonatos (alendronato, risedronato, ácido zoledrónico)",
    grupo: "Antirresortivos; bifosfonatos",
    diana: "Osteoclastos y enzima farnesil pirofosfato sintasa.",
    mecanismo: "Se fijan a la hidroxiapatita del hueso y, cuando los osteoclastos lo reabsorben, los incorporan e inhiben una enzima clave de su metabolismo, lo que provoca su inactivación y apoptosis. Así reducen la resorción ósea y aumentan la densidad mineral.",
    efectos: "Aumentan la densidad ósea y reducen el riesgo de fracturas vertebrales y de cadera en la osteoporosis.",
    indicaciones: "Osteoporosis posmenopáusica y masculina, después de una fractura por fragilidad, osteoporosis por corticoides, según la evaluación del riesgo de fractura.",
    contraindicaciones: "Hipocalcemia no corregida, insuficiencia renal grave, para la vía oral: trastornos del esófago o imposibilidad de permanecer erguido.",
    adversos: "Esofagitis con la vía oral, síntomas pseudogripales con la endovenosa, hipocalcemia, osteonecrosis de mandíbula y fracturas atípicas de fémur, raras y con uso prolongado.",
    interacciones: "El calcio, el hierro, los antiácidos y los alimentos reducen mucho la absorción oral; deben tomarse en ayunas con agua.",
    eleccion: "Se eligen porque reducen las fracturas de forma demostrada, tienen larga experiencia y son accesibles.",
    fuentes: ["goodman-fx", "harrison-fx"],
    verificar: ["Dosis, forma de toma, duración y pausas según la guía vigente."],
  },
};

export const FRACTURAS_ORAL: PreguntaOral[] = [
  oral("rfx-or-evaluacion", 1, "semiologia", "¿Cómo evalúa a una persona con sospecha de fractura de un miembro?",
    "Primero descarto lesiones que amenazan la vida con la evaluación primaria del trauma. Después examino el miembro: deformidad, dolor localizado, impotencia funcional, heridas sobre el foco. Evalúo siempre los pulsos, el relleno capilar, la sensibilidad y la movilidad por debajo de la lesión, antes y después de cualquier maniobra. Pido radiografías en dos proyecciones que incluyan las articulaciones de arriba y de abajo.",
    "rfx-or-expuesta",
    "Primero la evaluación del trauma|evaluacion primaria|¿Qué hacés primero?|Descarto lesiones que amenazan la vida con la evaluación primaria.",
    "Deformidad y dolor localizado|deformidad|¿Qué buscás en el miembro?|Deformidad, dolor localizado e impotencia funcional.",
    "Pulsos y sensibilidad distales|pulsos;sensibilidad|¿Qué evaluás siempre?|Los pulsos, el relleno y la sensibilidad por debajo de la lesión.",
    "Dos proyecciones con articulaciones|dos proyecciones|¿Cómo pedís la radiografía?|En dos proyecciones con las articulaciones vecinas."),
  oral("rfx-or-expuesta", 2, "comp-agudas", "¿Cómo maneja una fractura expuesta?",
    "Es una urgencia por el riesgo de infección del hueso. Controlo el sangrado con compresión, cubro la herida con un apósito estéril, no reintroduzco el hueso, alineo e inmovilizo el miembro y controlo los pulsos. Indico antibióticos endovenosos lo antes posible, como cefazolina, y agrego cobertura para gramnegativos en las heridas grandes o contaminadas. Actualizo la vacuna antitetánica y derivo para limpieza quirúrgica y estabilización.",
    null,
    "Urgencia por infección|riesgo de infeccion|¿Por qué es urgente?|Por el riesgo de infección del hueso, la osteomielitis.",
    "Apósito estéril sin reintroducir|aposito esteril|¿Qué hacés con la herida?|La cubro con un apósito estéril y no reintroduzco el hueso.",
    "Antibiótico temprano|cefazolina|¿Qué antibiótico das y cuándo?|Cefazolina endovenosa lo antes posible.",
    "Antitetánica y cirugía|antitetanica|¿Qué más indicás?|La vacuna antitetánica y la limpieza quirúrgica."),
  oral("rfx-or-compartimental", 3, "comp-agudas", "¿Qué es el síndrome compartimental y cómo lo reconoce?",
    "Es el aumento de la presión dentro de un compartimiento muscular cerrado por fascias, que comprime los vasos y los nervios y produce isquemia. Es típico de las fracturas de tibia y antebrazo y de los yesos apretados. El signo más temprano es un dolor desproporcionado que aumenta con el estiramiento pasivo de los músculos. La ausencia de pulso es tardía. Ante la sospecha, retiro vendajes y yesos y se indica fasciotomía urgente.",
    null,
    "Presión en un compartimiento cerrado|compartimiento|¿Qué es el síndrome compartimental?|El aumento de presión en un compartimiento muscular cerrado.",
    "Dolor desproporcionado al estiramiento|estiramiento pasivo|¿Cuál es el signo más temprano?|El dolor desproporcionado con el estiramiento pasivo.",
    "El pulso ausente es tardío|tardia|¿Qué pasa con el pulso?|La ausencia de pulso es un signo tardío.",
    "Fasciotomía urgente|fasciotomia|¿Cómo se trata?|Retiro vendajes y se indica fasciotomía urgente."),
  oral("rfx-or-cadera", 2, "tto-no-farmacologico", "¿Cómo maneja a un adulto mayor con fractura de cadera?",
    "La sospecho ante una caída con dolor inguinal, imposibilidad de caminar y miembro acortado y en rotación externa. Doy analgesia temprana, idealmente con bloqueo nervioso, y confirmo con radiografía. La cirugía se hace dentro de las primeras 48 horas, porque reduce las complicaciones y la mortalidad. Indico tromboprofilaxis, prevengo el delirium y las úlceras, movilizo temprano y, después, trato la osteoporosis y evalúo las caídas.",
    null,
    "Miembro acortado en rotación externa|rotacion externa|¿Cómo se presenta?|Con el miembro acortado y en rotación externa.",
    "Analgesia temprana|analgesia temprana|¿Qué hacés primero?|Doy analgesia temprana, idealmente con bloqueo nervioso.",
    "Cirugía en 48 horas|48 horas|¿Cuándo se opera?|Dentro de las primeras 48 horas desde la fractura.",
    "Tratar osteoporosis y caídas|osteoporosis|¿Qué hacés después?|Trato la osteoporosis y evalúo las caídas."),
  oral("rfx-or-nino", 2, "diferenciales", "¿Qué tiene de particular la fractura en un niño?",
    "El hueso del niño es más elástico y tiene un periostio grueso, por eso hay fracturas incompletas, como en tallo verde o en rodete. Las fracturas que afectan el cartílago de crecimiento se clasifican según Salter-Harris y pueden alterar el crecimiento. Remodelan mejor que en el adulto. Siempre pienso en maltrato si el mecanismo no coincide con la lesión, si hay fracturas en distintos estadios o fracturas de costillas en un lactante.",
    null,
    "Fracturas en tallo verde|tallo verde|¿Qué fracturas son típicas?|Las incompletas, como en tallo verde o en rodete.",
    "Cartílago de crecimiento|cartilago de crecimiento|¿Qué estructura propia del niño puede dañarse?|El cartílago de crecimiento o fisis del hueso.",
    "Salter-Harris|salter-harris|¿Cómo se clasifican esas lesiones?|Con la clasificación de Salter-Harris.",
    "Pensar en maltrato|maltrato|¿Qué tenés que sospechar siempre?|Maltrato si el mecanismo no coincide con la lesión."),
  oral("rfx-or-osteoporosis", 2, "prevencion", "¿Por qué una fractura por fragilidad cambia la conducta?",
    "Una fractura por un traumatismo menor, como una caída desde la propia altura, indica osteoporosis y aumenta mucho el riesgo de nuevas fracturas, sobre todo en el primer tiempo. Por eso hay que evaluar la densidad ósea y el riesgo con herramientas como el FRAX, descartar causas secundarias, indicar calcio, vitamina D y ejercicio, iniciar un fármaco como un bifosfonato y prevenir las caídas.",
    null,
    "Indica osteoporosis|indica osteoporosis|¿Qué significa una fractura por fragilidad?|Que la persona tiene osteoporosis.",
    "Riesgo de nuevas fracturas|nuevas fracturas|¿Qué riesgo aumenta?|Aumenta mucho el riesgo de nuevas fracturas.",
    "Densidad ósea y FRAX|frax|¿Cómo evaluás el riesgo?|Con la densidad ósea y herramientas como el FRAX.",
    "Bifosfonato y prevención de caídas|bifosfonato|¿Qué tratamiento indicás?|Un bifosfonato con calcio, vitamina D y prevención de caídas."),
];

export const FRACTURAS_EXPEDIENTE: ExpedienteManual = {
  id: "fracturas",
  campaign: "fracturas",
  resumen:
    "Una fractura es la pérdida de continuidad del hueso. Se evalúa primero la vida del paciente, luego el miembro con pulsos y sensibilidad antes y después de cada maniobra, y se confirma con radiografías en dos proyecciones. La fractura expuesta necesita antibiótico temprano, antitetánica y cirugía. El síndrome compartimental se sospecha por dolor desproporcionado y se trata con fasciotomía. La fractura de cadera del adulto mayor se opera en las primeras 48 horas. Una fractura por fragilidad obliga a tratar la osteoporosis.",
  relacionados: ["trauma", "tev", "artritis", "quemaduras", "traumatismo-craneo"],
  oral: FRACTURAS_ORAL,
  secciones: {
    definicion: s("campbell-fx silberman-fx", [
      t("A", "La fractura es la pérdida de continuidad de un hueso por un traumatismo que supera su resistencia. Puede ser por un trauma de alta energía en un hueso sano, por un trauma menor en un hueso debilitado (fractura por fragilidad o patológica) o por estrés repetido. Se acompaña siempre de lesión de partes blandas, que define en gran parte el pronóstico."),
      q("A", "rfx-def-1", "conocimiento", 1, "¿Qué es una fractura patológica?", "La que ocurre con un trauma menor en un hueso debilitado por una enfermedad, como un tumor o una metástasis.",
        "+La de un hueso debilitado por una enfermedad|Ocurre con un trauma menor.",
        "-La que ocurre solo en atletas sanos|Esa es la fractura por estrés.",
        "-La que no duele nunca|El dolor no la define.",
        "-La que ocurre por trauma de alta energía|Esa es una fractura traumática."),
    ]),

    clasificacion: s("campbell-fx", [
      tab("A", "Clasificaciones útiles", "Criterio|Tipos", [
        "Relación con la piel|Cerrada o expuesta",
        "Trazo|Transversa, oblicua, espiroidea, conminuta",
        "Desplazamiento|Sin desplazar o desplazada",
        "Articulación|Extraarticular o intraarticular",
        "Niños|Tallo verde, rodete, fisarias (Salter-Harris)",
      ]),
      q("B", "rfx-cla-1", "clinica", 2, "¿Qué define a una fractura expuesta?", "Que hay comunicación entre el foco de fractura y el exterior a través de una herida.",
        "+La comunicación del foco con el exterior|A través de una herida en la piel.",
        "-Que el hueso se ve en la radiografía|Todas se ven en la radiografía.",
        "-Que tiene muchos fragmentos|Eso es una fractura conminuta.",
        "-Que es en un niño|La edad no define la exposición."),
    ]),

    epidemiologia: s("harrison-fx", [
      t("A", "En jóvenes predominan las fracturas por traumatismos de alta energía, como los siniestros viales y los deportes. En adultos mayores predominan las fracturas por fragilidad: radio distal, vértebras y cadera, esta última con alta mortalidad en el año siguiente. En los niños son frecuentes las del antebrazo y la clavícula."),
      q("A", "rfx-epi-1", "integracion", 1, "¿Qué fractura del adulto mayor tiene alta mortalidad en el año siguiente?", "La fractura de cadera, por las complicaciones y la fragilidad asociadas.",
        "+La fractura de cadera|Por las complicaciones y la fragilidad.",
        "-La fractura de un dedo del pie|Tiene un pronóstico muy bueno.",
        "-La fractura de clavícula en niños|Tiene muy buen pronóstico.",
        "-Ninguna|La de cadera es grave."),
    ]),

    etiologia: s("campbell-fx robbins-fx", [
      t("A", "Mecanismos: directo (golpe en el sitio), indirecto (torsión o flexión a distancia), por estrés (cargas repetidas, como en corredores o reclutas), patológico (osteoporosis, metástasis, mieloma, tumores óseos, osteomalacia). El patrón del trazo sugiere el mecanismo: la espiroidea indica torsión."),
      q("B", "rfx-eti-1", "diferencial", 2, "Un adulto mayor tiene una fractura de húmero al levantar una bolsa liviana. ¿Qué tenés que pensar?", "Una fractura patológica, por ejemplo por una metástasis o un mieloma.",
        "+Una fractura patológica por tumor o mieloma|El trauma fue mínimo.",
        "-Una fractura por alta energía|El trauma fue mínimo.",
        "-Algo normal a esa edad|Un trauma mínimo no fractura un hueso sano.",
        "-Un esguince de hombro|No explica la fractura."),
    ]),

    factores: s("harrison-fx", [
      t("A", "Osteoporosis, edad avanzada, sexo femenino después de la menopausia, bajo peso, tabaco, alcohol, corticoides, sedentarismo, déficit de vitamina D, caídas por problemas de visión, de equilibrio o fármacos sedantes. En jóvenes: conducción riesgosa, consumo de alcohol, deportes de contacto."),
      perla("B", "Prevenir caídas en el adulto mayor es prevenir fracturas: revisá sedantes, visión, calzado, iluminación y fuerza muscular."),
      q("B", "rfx-fac-1", "terapeutica", 2, "¿Qué fármaco aumenta el riesgo de osteoporosis con el uso prolongado?", "Los corticoides sistémicos, que reducen la formación de hueso.",
        "+Los corticoides sistémicos|Reducen la formación de hueso.",
        "-El paracetamol en dosis habituales|No es un factor de riesgo.",
        "-La vitamina D|Es protectora.",
        "-El calcio|El calcio es un factor protector."),
    ]),

    anatomia: s("latarjet-fx", [
      t("A", "El hueso largo tiene diáfisis, metáfisis y epífisis; en los niños, la fisis o cartílago de crecimiento. El periostio aporta células para consolidar. Hay relaciones peligrosas: el nervio radial con la diáfisis del húmero, la arteria poplítea con la rodilla, el nervio peroneo con el cuello del peroné, la irrigación de la cabeza femoral por las arterias circunflejas."),
      corr("B", "Nervio radial", "Recorre el surco de la diáfisis del húmero", "Lesionado por una fractura de diáfisis humeral", "Mano caída por falta de extensión de muñeca y dedos"),
      q("B", "rfx-ana-1", "clinica", 2, "¿Qué nervio puede lesionarse en una fractura de la diáfisis del húmero?", "El nervio radial, con mano caída por falta de extensión.",
        "+El nervio radial|Produce mano caída.",
        "-El nervio facial|No pasa por el húmero.",
        "-El nervio ciático|Está en el miembro inferior.",
        "-El nervio óptico|No tiene relación."),
    ]),

    histologia: s("robbins-fx", [
      t("A", "El hueso tiene osteoblastos que forman matriz, osteocitos que la mantienen y osteoclastos que la reabsorben. La consolidación pasa por un hematoma, un callo blando de cartílago y tejido fibroso, un callo duro de hueso inmaduro y la remodelación a hueso laminar. En la osteoporosis hay menos masa ósea y trabéculas más finas y desconectadas."),
      q("B", "rfx-his-1", "fisiopatologia", 2, "¿Qué células reabsorben el hueso?", "Los osteoclastos, que son el blanco de los bifosfonatos.",
        "+Los osteoclastos|Son el blanco de los bifosfonatos.",
        "-Los osteoblastos|Forman hueso, no lo reabsorben.",
        "-Los eritrocitos|Transportan oxígeno.",
        "-Los neutrófilos|Son células de defensa."),
    ]),

    fisiologia: s("harrison-fx", [
      t("A", "La consolidación necesita buena irrigación, estabilidad adecuada y contacto entre los fragmentos. El hueso se remodela toda la vida según las cargas. El calcio, el fósforo, la vitamina D y la hormona paratiroidea regulan la mineralización. El tabaco, la diabetes, la desnutrición y la infección retrasan la consolidación."),
      q("B", "rfx-fis-1", "clinica", 2, "¿Qué hábito retrasa la consolidación de una fractura?", "El tabaco, porque reduce la irrigación y la formación de hueso.",
        "+El tabaco|Reduce la irrigación y la formación de hueso.",
        "-Tomar agua|No la retrasa.",
        "-Comer proteínas|Ayuda a consolidar.",
        "-Dormir bien|No la retrasa."),
    ]),

    bioquimica: s("harrison-fx", [
      t("A", "La vitamina D se activa en el hígado y el riñón y aumenta la absorción intestinal de calcio. La hormona paratiroidea moviliza calcio del hueso. En la osteoporosis el calcio y el fósforo suelen ser normales; si están alterados, pensar en osteomalacia, hiperparatiroidismo o metástasis. La fosfatasa alcalina sube durante la consolidación y en la enfermedad de Paget."),
      q("B", "rfx-bio-1", "diagnostico", 2, "¿Qué sugiere un calcio alto en una persona con fractura patológica?", "Un hiperparatiroidismo o una enfermedad maligna como el mieloma o las metástasis.",
        "+Hiperparatiroidismo o enfermedad maligna|Hay que estudiarlo.",
        "-Una osteoporosis común|En la osteoporosis el calcio suele ser normal.",
        "-Una buena alimentación|No explica la hipercalcemia.",
        "-Nada, es normal|No es esperable."),
    ]),

    "fp-molecular": s("robbins-fx", [
      cad("A", "Consolidación ósea", "Hematoma|Sangrado y señales inflamatorias|Primeros días.", "Callo blando|Cartílago y tejido fibroso|Semanas.", "Callo duro|Hueso inmaduro|Une los fragmentos.", "Remodelación|Hueso laminar|Meses a años.", "Fallas|Movilidad excesiva, mala irrigación|Retardo o seudoartrosis."),
      q("C", "rfx-fpm-1", "fisiopatologia", 3, "¿Qué es una seudoartrosis?", "La falta de consolidación de la fractura, con formación de una falsa articulación.",
        "+La falta de consolidación con falsa articulación|Por movilidad o mala irrigación.",
        "-Una artrosis común de la rodilla|No es lo mismo.",
        "-Una consolidación demasiado rápida|Es la falta de consolidación.",
        "-Una luxación del hombro|Una luxación es otra lesión."),
    ]),

    "fp-sistemica": s("harrison-fx campbell-fx", [
      cad("A", "Embolia grasa", "Fractura de huesos largos|Fémur, pelvis|Liberación de grasa medular.", "Émbolos|Llegan al pulmón|Hipoxemia.", "Inflamación|Daño del endotelio|Insuficiencia respiratoria.", "Sistémico|Petequias y confusión|Pasa al cerebro y la piel.", "Prevención|Estabilización temprana|Reduce el riesgo."),
      q("C", "rfx-fps-1", "clinica", 3, "Un joven con fractura de fémur tiene a las 48 horas disnea, confusión y petequias en el tórax. ¿Qué pensás?", "Una embolia grasa, que se previene con estabilización temprana.",
        "+Una embolia grasa|Se previene estabilizando temprano.",
        "-Una alergia al yeso|No explica el cuadro.",
        "-Una ansiedad simple|No explica las petequias.",
        "-Una gripe|No explica el cuadro."),
    ]),

    "anatomia-patologica": s("robbins-fx", [
      t("A", "En la fractura expuesta la contaminación puede llevar a osteomielitis con secuestro óseo. En la osteoporosis las vértebras se aplastan en cuña. En las metástasis óseas hay lesiones líticas (mama, pulmón, riñón, tiroides) o blásticas (próstata). En la necrosis avascular de la cabeza femoral el hueso muere por falta de irrigación."),
      q("B", "rfx-ap-1", "integracion", 2, "¿Qué fractura del cuello femoral tiene riesgo de necrosis avascular?", "La fractura intracapsular desplazada, porque interrumpe la irrigación de la cabeza femoral.",
        "+La intracapsular desplazada|Interrumpe la irrigación de la cabeza.",
        "-Una fractura de dedo|No afecta la cabeza femoral.",
        "-Una fractura de clavícula|No afecta la cabeza femoral.",
        "-Ninguna|La intracapsular tiene ese riesgo."),
    ]),

    manifestaciones: s("silberman-fx", [
      t("A", "Dolor localizado que aumenta con el movimiento, impotencia funcional, deformidad, hinchazón, hematoma, crepitación (no buscarla a propósito), movilidad anormal. En la columna, dolor y posible déficit neurológico. En la cadera, miembro acortado y en rotación externa. En el escafoides, dolor en la tabaquera anatómica con radiografía inicial a veces normal."),
      q("A", "rfx-man-1", "clinica", 1, "¿Qué signo sugiere una fractura de escafoides aunque la radiografía inicial sea normal?", "El dolor a la presión en la tabaquera anatómica.",
        "+El dolor en la tabaquera anatómica|Se inmoviliza y se repite el estudio.",
        "-Un dolor en el talón|No es el sitio.",
        "-La fiebre alta|No es lo típico.",
        "-La tos|No tiene relación."),
    ]),

    semiologia: s("silberman-fx", [
      t("A", "Inspección: deformidad, heridas, hematoma, color. Palpación del foco y de las articulaciones vecinas. Evaluación neurovascular distal: pulsos, relleno capilar, temperatura, sensibilidad y movilidad, registrados antes y después de reducir o inmovilizar. Buscar lesiones asociadas. Reglas de decisión como las de Ottawa para tobillo y rodilla evitan radiografías innecesarias."),
      q("A", "rfx-sem-1", "diagnostico", 1, "¿Para qué sirven las reglas de Ottawa del tobillo?", "Para decidir cuándo hace falta una radiografía en un traumatismo de tobillo.",
        "+Para decidir cuándo pedir radiografía|Evitan estudios innecesarios.",
        "-Para operar el tobillo|No es su función.",
        "-Para elegir el yeso|No es su función.",
        "-Para diagnosticar gota|No es su función."),
    ]),

    diagnostico: s("aaos-fx", [
      cad("A", "Ante un traumatismo de miembro", "Vida|Evaluación primaria|Lesiones graves primero.", "Miembro|Deformidad, heridas, neurovascular|Registrar.", "Imagen|Radiografía en dos proyecciones|Con articulaciones vecinas.", "Complejas|Tomografía en intraarticulares y pelvis|Planificar.", "Conducta|Inmovilizar, reducir, derivar|Según el tipo."),
      q("B", "rfx-dx-1", "diagnostico", 2, "¿Por qué la radiografía debe incluir las articulaciones de arriba y de abajo?", "Porque puede haber una luxación o una segunda fractura asociada a distancia.",
        "+Por luxaciones o fracturas asociadas|Pueden estar a distancia del foco.",
        "-Porque es más barata|No es el motivo.",
        "-No hace falta|Es una recomendación clave.",
        "-Para ver los pulmones|No es el motivo."),
    ]),

    criterios: s("campbell-fx", [
      t("A", "La clasificación de Gustilo y Anderson gradúa las fracturas expuestas según el tamaño de la herida, la contaminación, el daño de partes blandas y la lesión vascular; los grados más altos tienen más infección y necesitan cobertura antibiótica ampliada. La clasificación de Salter-Harris describe las lesiones de la fisis en los niños."),
      q("B", "rfx-cri-1", "terapeutica", 2, "¿Para qué sirve la clasificación de Gustilo y Anderson?", "Para graduar las fracturas expuestas y definir el antibiótico y el pronóstico.",
        "+Para graduar las fracturas expuestas|Define antibiótico y pronóstico.",
        "-Para las fracturas de los niños|Esa es la de Salter-Harris.",
        "-Para la osteoporosis|No es su función.",
        "-Para el traumatismo de cráneo|No es su función."),
    ], ["Grados y antibióticos según la guía vigente."]),

    laboratorio: s("harrison-fx", [
      t("A", "En el trauma: hemograma, grupo y factor, coagulación, función renal, CPK si hay aplastamiento. En la fractura por fragilidad: calcio, fósforo, fosfatasa alcalina, vitamina D, función renal y hepática, hormona tiroidea; según el caso, hormona paratiroidea, proteinograma para mieloma y testosterona en varones."),
      q("B", "rfx-lab-1", "diagnostico", 2, "¿Qué estudio pedís para descartar mieloma en una fractura vertebral sin trauma?", "El proteinograma electroforético con inmunofijación.",
        "+El proteinograma con inmunofijación|Busca una proteína monoclonal.",
        "-La glucemia|No descarta mieloma.",
        "-El colesterol|No descarta mieloma.",
        "-La orina completa sola|No alcanza para descartarlo."),
    ]),

    imagenes: s("aaos-fx", [
      t("A", "La radiografía en dos proyecciones es el estudio inicial. La tomografía define las fracturas intraarticulares, de pelvis y de columna. La resonancia detecta fracturas ocultas (escafoides, cadera), lesiones ligamentarias y de médula. La densitometría mide la densidad ósea. La ecografía ayuda en niños y en partes blandas."),
      q("B", "rfx-img-1", "diagnostico", 2, "¿Qué estudio pedís si sospechás una fractura de cadera con radiografía normal?", "Una resonancia magnética, que detecta las fracturas ocultas.",
        "+Una resonancia magnética|Detecta fracturas ocultas.",
        "-Nada, se descarta|La radiografía puede no verla.",
        "-Un electrocardiograma|No evalúa el hueso.",
        "-Una espirometría|No evalúa el hueso."),
    ]),

    diferenciales: s("silberman-fx", [
      t("A", "Contusión, esguince, luxación, lesiones de tendones y ligamentos, fractura patológica, artritis séptica, osteomielitis, tumor óseo. En niños con cojera: sinovitis transitoria, artritis séptica, epifisiólisis de cadera, Perthes. En lactantes con fracturas sin explicación: maltrato, osteogénesis imperfecta."),
      q("B", "rfx-dif-1", "diferencial", 2, "¿Qué hacés si un lactante tiene fracturas de costillas sin una explicación clara?", "Sospecho maltrato, hago una evaluación completa y activo la protección según el protocolo.",
        "+Sospecho maltrato y activo la protección|Con evaluación completa.",
        "-Le doy el alta sin estudiar|Puede estar en riesgo.",
        "-Lo atribuyo a la tos|No explica las fracturas.",
        "-Nada|Requiere evaluación."),
    ]),

    "tto-no-farmacologico": s("campbell-fx aaos-fx", [
      t("A", "Inmovilización provisoria con férula incluyendo las articulaciones vecinas, elevación, frío, analgesia. Reducción cerrada con control neurovascular posterior. Tratamiento definitivo con yeso u ortesis, o con cirugía (osteosíntesis, clavos, placas, fijadores externos, prótesis). Rehabilitación temprana. Instrucciones de alarma por yesos apretados."),
      q("A", "rfx-tnf-1", "terapeutica", 1, "¿Qué le explicás a un paciente al colocarle un yeso?", "Que consulte de inmediato si aumenta el dolor, se le duermen o ponen fríos o morados los dedos.",
        "+Consultar si aumenta el dolor o cambian los dedos|Puede ser un síndrome compartimental.",
        "-Que no importa el dolor|El dolor creciente es una alarma.",
        "-Que lo moje todos los días|No es la indicación.",
        "-Que no vuelva nunca|Necesita control."),
    ]),

    "tto-farmacologico": s("aaos-fx goodman-fx", [
      tab("A", "Fármacos (orientativo)", "Situación|Opción|Notas", [
        "Dolor|Paracetamol, antiinflamatorios, opioides, bloqueos|Analgesia temprana",
        "Fractura expuesta|Cefazolina y según grado gramnegativos|Lo antes posible",
        "Prevención del tétanos|Vacuna y gammaglobulina según el caso|Revisar el esquema",
        "Tromboprofilaxis|Heparina de bajo peso|Cadera, pelvis, inmovilización",
        "Osteoporosis|Bifosfonatos, calcio, vitamina D|Después de una fractura por fragilidad",
      ]),
      far("A", "cefazolina"),
      far("A", "bifosfonatos"),
      far("B", "heparinas"),
      far("C", "morfina"),
      q("A", "rfx-tf-1", "terapeutica", 1, "¿Cuándo se da el antibiótico en una fractura expuesta?", "Lo antes posible, idealmente en la primera hora, porque reduce la infección.",
        "+Lo antes posible, idealmente en la primera hora|Reduce la infección.",
        "-Una semana después|Es demasiado tarde.",
        "-Solo si aparece fiebre|Es una conducta tardía.",
        "-Nunca|Está indicado."),
      q("B", "rfx-tf-2", "terapeutica", 2, "¿Por qué se indica tromboprofilaxis en la fractura de cadera?", "Porque la inmovilidad, la cirugía y la lesión venosa aumentan mucho el riesgo de trombosis.",
        "+Por el alto riesgo de trombosis|Inmovilidad, cirugía y lesión venosa.",
        "-Porque baja el dolor|No es analgésica.",
        "-Porque consolida el hueso|No tiene ese efecto.",
        "-No se indica|Está indicada."),
      q("C", "rfx-tf-3", "terapeutica", 3, "¿Cómo se toma el alendronato oral?", "En ayunas, con un vaso de agua, quedándose erguido un rato y sin comer ni tomar calcio antes.",
        "+En ayunas con agua, erguido y sin calcio|Mejora la absorción y evita la esofagitis.",
        "-Con leche y acostado|Reduce la absorción y daña el esófago.",
        "-Con la comida principal|Reduce mucho la absorción.",
        "-Masticado antes de dormir|Aumenta el riesgo de esofagitis."),
    ], ["Dosis, duración y esquemas según la guía vigente."]),

    mecanismos: s("goodman-fx", [
      t("A", "Cefazolina: inhibe la pared bacteriana. Bifosfonatos: inactivan los osteoclastos. Denosumab: anticuerpo contra el ligando RANK que impide la formación de osteoclastos. Teriparatida: análogo de la hormona paratiroidea que en dosis intermitentes estimula la formación de hueso. Heparinas: potencian la antitrombina. Bloqueos nerviosos: anestésicos locales que impiden la conducción del dolor."),
      q("C", "rfx-mec-1", "terapeutica", 3, "¿Qué fármaco para la osteoporosis estimula la formación de hueso?", "La teriparatida, un análogo de la hormona paratiroidea en dosis intermitentes.",
        "+La teriparatida|Es anabólica en dosis intermitentes.",
        "-Los bifosfonatos|Frenan la resorción, no forman hueso.",
        "-La cefazolina|Es un antibiótico.",
        "-La heparina|Es un anticoagulante."),
    ]),

    indicaciones: s("aaos-fx", [
      t("A", "Cirugía: fracturas expuestas, desplazadas inestables, intraarticulares desplazadas, de cadera en el adulto mayor, con lesión vascular, síndrome compartimental (fasciotomía), fallas del tratamiento conservador. Tratamiento conservador: fracturas estables sin desplazar. Tratamiento de la osteoporosis: después de una fractura por fragilidad o con riesgo alto."),
      q("A", "rfx-ind-1", "terapeutica", 1, "¿Qué fractura del adulto mayor se trata casi siempre con cirugía?", "La fractura de cadera, porque la cirugía permite movilizar temprano.",
        "+La fractura de cadera|Permite movilizar temprano.",
        "-La fractura de un dedo del pie|Suele ser conservadora.",
        "-La fisura de costilla simple|Suele ser conservadora.",
        "-Ninguna|La de cadera se opera."),
    ]),

    adversos: s("goodman-fx campbell-fx", [
      t("A", "Yesos: lesiones por presión, síndrome compartimental, rigidez. Cirugía: infección, falla del material, lesión neurovascular. Opioides: constipación, sedación, delirium en mayores. Antiinflamatorios: pueden retrasar la consolidación con uso prolongado y dañar el riñón. Bifosfonatos: esofagitis, osteonecrosis de mandíbula y fracturas atípicas raras."),
      q("B", "rfx-adv-1", "terapeutica", 2, "¿Qué efecto adverso raro de los bifosfonatos hay que conocer?", "La osteonecrosis de mandíbula, más con extracciones dentales y dosis altas.",
        "+La osteonecrosis de mandíbula|Más con extracciones dentales.",
        "-El crecimiento del cabello|No es un efecto adverso conocido.",
        "-La miopía|No es un efecto adverso conocido.",
        "-Ninguno|Tienen efectos raros conocidos."),
    ]),

    "comp-agudas": s("campbell-fx", [
      t("A", "Sangrado y shock (pelvis, fémur), lesión vascular y nerviosa, síndrome compartimental, embolia grasa, trombosis venosa y tromboembolismo de pulmón, infección de la fractura expuesta, rabdomiólisis en aplastamientos, delirium en adultos mayores."),
      q("C", "rfx-ca-1", "clinica", 3, "¿Por qué una fractura de pelvis puede producir shock?", "Porque puede sangrar mucho en el retroperitoneo por lesión de los plexos venosos y arterias.",
        "+Por sangrado retroperitoneal abundante|Desde plexos venosos y arterias.",
        "-Porque duele poco|Suele doler mucho.",
        "-No produce shock|Puede producirlo.",
        "-Por una alergia|No es el mecanismo."),
    ]),

    "comp-cronicas": s("campbell-fx", [
      t("A", "Retardo de consolidación, seudoartrosis, consolidación viciosa con deformidad, osteomielitis crónica, artrosis postraumática en fracturas intraarticulares, necrosis avascular, síndrome de dolor regional complejo, rigidez, acortamiento, alteración del crecimiento en las lesiones de la fisis."),
      q("B", "rfx-cc-1", "integracion", 2, "¿Qué complicación tardía deja una fractura intraarticular mal reducida?", "Una artrosis postraumática por la superficie articular irregular.",
        "+Una artrosis postraumática|Por la superficie articular irregular.",
        "-Una gota|No es lo típico.",
        "-Una diabetes|No tiene relación.",
        "-Ninguna|Puede dejar artrosis."),
    ]),

    pronostico: s("campbell-fx harrison-fx", [
      t("A", "Las fracturas cerradas simples en personas sanas consolidan bien. El pronóstico empeora con la exposición, la lesión de partes blandas, la conminución, la infección, el tabaco y la diabetes. En la fractura de cadera, la mortalidad y la pérdida de la autonomía son altas, y mejoran con cirugía temprana y rehabilitación."),
      q("A", "rfx-pro-1", "clinica", 1, "¿Qué mejora el pronóstico de la fractura de cadera?", "La cirugía temprana y la rehabilitación con movilización precoz.",
        "+Cirugía temprana y movilización precoz|Reducen las complicaciones.",
        "-El reposo en cama por meses|Aumenta las complicaciones.",
        "-Postergar la cirugía semanas|Empeora el pronóstico.",
        "-Nada|Hay medidas que mejoran el pronóstico."),
    ]),

    prevencion: s("harrison-fx", [
      t("A", "Prevención de caídas (ejercicio de equilibrio, revisión de fármacos, visión, hogar seguro), tratamiento de la osteoporosis, calcio y vitamina D adecuados, no fumar, moderar el alcohol, uso de casco y cinturón, seguridad vial y laboral, prevención del maltrato infantil."),
      q("A", "rfx-pre-1", "integracion", 1, "¿Qué intervención reduce las caídas en los adultos mayores?", "El ejercicio de fuerza y equilibrio, y la revisión de los fármacos sedantes.",
        "+Ejercicio de equilibrio y revisión de sedantes|Reducen las caídas.",
        "-Más benzodiacepinas para dormir|Aumentan las caídas.",
        "-Quedarse siempre sentado|Aumenta la debilidad.",
        "-Nada|Hay intervenciones eficaces."),
    ]),

    seguimiento: s("aaos-fx", [
      t("A", "Control clínico y radiológico de la consolidación, control del yeso, de la piel y de la circulación, rehabilitación, retorno progresivo a la actividad. Después de una fractura por fragilidad, evaluación de la osteoporosis y de las caídas, inicio del tratamiento y control de la adherencia."),
      q("B", "rfx-seg-1", "clinica", 2, "¿Qué hacés después de una fractura de radio distal por una caída leve en una mujer de 68 años?", "Evalúo la osteoporosis con densitometría, el riesgo de caídas e indico tratamiento si corresponde.",
        "+Evaluar osteoporosis y caídas|E indicar tratamiento.",
        "-Nada más que el yeso|Se pierde la oportunidad de prevenir.",
        "-Una tomografía de cerebro|No es lo indicado de rutina.",
        "-Solo reposo|No previene nuevas fracturas."),
    ]),

    comunitaria: s("saom-fx", [
      t("A", "Las fracturas por siniestros viales afectan sobre todo a jóvenes y producen discapacidad. Las fracturas por fragilidad aumentan con el envejecimiento de la población. Los programas de captura de fracturas, que evalúan y tratan la osteoporosis en toda persona con una fractura por fragilidad, reducen nuevas fracturas."),
      q("A", "rfx-com-1", "integracion", 1, "¿Qué es un programa de captura de fracturas?", "Un sistema que identifica a las personas con fractura por fragilidad para evaluar y tratar la osteoporosis.",
        "+Identificar fracturas por fragilidad y tratarlas|Previene nuevas fracturas.",
        "-Un registro de yesos|Es un programa de prevención.",
        "-Un seguro de accidentes|Es un programa de prevención.",
        "-Una campaña de vacunación|Es un programa de osteoporosis."),
    ]),

    integracion: s("harrison-fx ross-fx", [
      tab("A", "Fracturas en otras áreas", "Área|Qué hay que saber", [
        "Trauma|Evaluación primaria y shock",
        "Hematología|Mieloma y fracturas patológicas",
        "Oncología|Metástasis óseas",
        "Endocrinología|Osteoporosis, hiperparatiroidismo, corticoides",
        "Pediatría|Fisis y maltrato",
      ]),
      q("B", "rfx-int-1", "integracion", 2, "¿Qué tumores dan metástasis óseas con más frecuencia?", "Los de mama, próstata, pulmón, riñón y tiroides.",
        "+Mama, próstata, pulmón, riñón y tiroides|Son los más frecuentes.",
        "-Los de piel no melanoma|Raramente dan metástasis óseas.",
        "-Ninguno|Varios dan metástasis óseas.",
        "-Solo los cerebrales|No es lo típico."),
    ]),

    casos: s("aaos-fx campbell-fx", [
      t("A", "Casos ficticios para integrar el expediente. La misión de MediQuest de esta campaña se juega completa con decisiones y tribunal."),
      trib("A", "Caso 1 (ficticio). Juana, 82 años, se cayó en su casa, no puede caminar y tiene el miembro acortado y rotado. ¿Qué hacés?", "Analgesia temprana, radiografía de cadera, cirugía en las primeras 48 horas, tromboprofilaxis, prevención del delirium, movilización temprana y tratamiento de la osteoporosis."),
      trib("B", "Caso 2 (ficticio). Federico, 24 años, motociclista, con herida en la pierna y hueso visible. ¿Qué hacés?", "Evaluación primaria, control del sangrado, apósito estéril, inmovilización, pulsos, cefazolina endovenosa temprana con cobertura ampliada según el grado, antitetánica y cirugía."),
      trib("C", "Caso 3 (ficticio). Luis, 30 años, con yeso por fractura de tibia, tiene dolor cada vez mayor que no calma. ¿Qué hacés?", "Sospecho síndrome compartimental: retiro el yeso y los vendajes, evalúo el dolor al estiramiento pasivo y consulto de urgencia para fasciotomía."),
    ]),

    preguntas: s("robbins-fx goodman-fx", [
      trib("B", "¿Por qué no se reintroduce el hueso en una fractura expuesta?", "Porque arrastra contaminación al interior y aumenta la infección."),
      trib("B", "¿Por qué los niños remodelan mejor las fracturas?", "Porque tienen periostio grueso y crecimiento activo."),
      trib("C", "¿Por qué el pulso presente no descarta un síndrome compartimental?", "Porque la presión compromete primero la microcirculación y el pulso se pierde tarde."),
      trib("C", "¿Por qué el calcio y la vitamina D no alcanzan solos tras una fractura por fragilidad?", "Porque el riesgo es alto y hace falta un fármaco que reduzca las fracturas."),
    ]),

    bibliografia: s("campbell-fx silberman-fx aaos-fx saom-fx latarjet-fx ross-fx robbins-fx goodman-fx harrison-fx", [
      t("A", "El contenido sigue los tratados de cirugía ortopédica y traumatología, las guías de la Academia Americana de Cirujanos Ortopédicos, la Sociedad Argentina de Osteoporosis y los tratados de anatomía, histología, patología, farmacología y medicina interna. Las dosis y criterios se cotejan con la edición vigente."),
    ]),
  },
};
