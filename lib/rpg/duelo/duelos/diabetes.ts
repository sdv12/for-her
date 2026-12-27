import type { Duelo } from "../types";

export const DUELO_DM1_DM2: Duelo = {
  id: "duelo-dm1-dm2",
  expediente: "diabetes",
  titulo: "Tipo 1 contra tipo 2",
  dificultad: 1,
  a: "Diabetes tipo 1",
  b: "Diabetes tipo 2",
  aCorto: "Tipo 1",
  bCorto: "Tipo 2",
  rondas: [
    {
      eje: "Fisiopatología",
      tema: "fp-sistemica",
      rasgos: [
        { texto: "Destrucción autoinmune de las células beta", lado: "a", por: "Mediada por linfocitos T; los anticuerpos son marcadores, no la causa." },
        { texto: "Resistencia a la insulina con falla progresiva de la célula beta", lado: "b", por: "Las dos cosas a la vez: la resistencia sola no alcanza si la célula beta compensa." },
        { texto: "Hiperglucemia porque la insulina no alcanza para lo que el cuerpo necesita", lado: "ambos", por: "En la tipo 1 falta del todo; en la tipo 2 falta en relación con la resistencia." },
        { texto: "Fuerte asociación con obesidad visceral e inactividad física", lado: "b", por: "La grasa visceral aumenta la resistencia a la insulina." },
      ],
      pregunta: "¿Por qué la tipo 1 hace cetoacidosis con facilidad y la tipo 2 casi nunca?",
      modelo:
        "En la tipo 1 el déficit de insulina es absoluto: sin insulina se libera la lipólisis y el hígado transforma los ácidos grasos en cuerpos cetónicos. En la tipo 2 queda insulina residual, que alcanza para frenar la lipólisis aunque no alcance para controlar la glucemia.",
      puntos: [
        { id: "p1", texto: "Déficit absoluto de insulina que libera la lipólisis y la cetogénesis", claves: ["absolut", "sin insulina", "cetogen", "cuerpos ceton"] },
        { id: "p2", texto: "La insulina residual de la tipo 2 frena la lipólisis", claves: ["residual", "queda insulina", "algo de insulina", "frena la lipolisis"] },
      ],
    },
    {
      eje: "Clínica",
      tema: "manifestaciones",
      rasgos: [
        { texto: "Comienzo en semanas con poliuria, polidipsia y pérdida de peso", lado: "a", por: "El déficit absoluto da síntomas rápido; la pérdida de peso es por catabolismo." },
        { texto: "Hallazgo en un análisis de rutina, sin síntomas", lado: "b", por: "Puede pasar años sin síntomas: por eso se rastrea." },
        { texto: "Acantosis nigricans en cuello y axilas", lado: "b", por: "Es un signo de resistencia a la insulina." },
        { texto: "Complicaciones microvasculares y macrovasculares a largo plazo", lado: "ambos", por: "La hiperglucemia sostenida daña los vasos en las dos." },
      ],
      pregunta: "¿Por qué la tipo 2 puede tener complicaciones ya en el momento del diagnóstico?",
      modelo:
        "Porque es asintomática durante años y la hiperglucemia daña los vasos antes de que alguien la diagnostique. Por eso, al diagnosticarla, se buscan de entrada la retinopatía con fondo de ojo, la nefropatía y la neuropatía.",
      puntos: [
        { id: "p1", texto: "Pasa años asintomática mientras la hiperglucemia ya daña", claves: ["asintomatic", "sin sintomas", "años"] },
        { id: "p2", texto: "Se buscan las complicaciones desde el diagnóstico", claves: ["fondo de ojo", "retinopat", "se buscan", "rastre", "de entrada"] },
      ],
    },
    {
      eje: "Diagnóstico y laboratorio",
      tema: "laboratorio",
      rasgos: [
        { texto: "Mismos criterios de glucemia y HbA1c para diagnosticar diabetes", lado: "ambos", por: "Los criterios diagnostican diabetes; el tipo se define después con la clínica y, si hace falta, con laboratorio." },
        { texto: "Anticuerpos anti-GAD positivos", lado: "a", por: "Marcan autoinmunidad; también en la autoinmune del adulto." },
        { texto: "Péptido C bajo o indetectable", lado: "a", por: "El péptido C se libera junto con la insulina propia: mide la reserva de la célula beta." },
        { texto: "Péptido C normal o alto al comienzo", lado: "b", por: "Al principio la célula beta compensa la resistencia produciendo más." },
      ],
      pregunta: "Un adulto delgado de 35 años con diabetes no responde a la metformina. ¿Qué pedís y por qué?",
      modelo:
        "Pido anticuerpos anti-GAD y péptido C, porque puede ser una diabetes autoinmune del adulto (LADA): si los anticuerpos son positivos y el péptido C es bajo, la célula beta se está destruyendo y va a necesitar insulina.",
      puntos: [
        { id: "p1", texto: "Anticuerpos (anti-GAD)", claves: ["anticuerpo", "anti-gad", "antigad"] },
        { id: "p2", texto: "Péptido C para medir la reserva", claves: ["peptido c"] },
        { id: "p3", texto: "Sospecha de autoinmune del adulto, que va a necesitar insulina", claves: ["lada", "autoinmune del adulto", "necesitar insulina"] },
      ],
    },
    {
      eje: "Tratamiento",
      tema: "tto-farmacologico",
      rasgos: [
        { texto: "Insulina desde el diagnóstico y de por vida", lado: "a", por: "Reemplaza lo que el páncreas ya no produce." },
        { texto: "Metformina como primer fármaco junto con los cambios de hábitos", lado: "b", por: "Salvo contraindicación; las guías actuales eligen además según el riesgo cardiovascular y renal." },
        { texto: "Educación diabetológica y automonitoreo", lado: "ambos", por: "Es parte del tratamiento en las dos." },
        { texto: "Sulfonilureas como tratamiento base", lado: "ninguno", por: "En la tipo 1 no hay célula beta que estimular, y en la tipo 2 no son la primera elección." },
      ],
      pregunta: "¿Por qué en la tipo 1 los antidiabéticos orales no sirven como base del tratamiento?",
      modelo:
        "Porque actúan sobre la resistencia a la insulina o estimulan una célula beta que en la tipo 1 ya no existe: sin insulina propia no tienen sobre qué actuar. La única forma de reemplazarla es la insulina.",
      puntos: [
        { id: "p1", texto: "No queda célula beta que produzca insulina", claves: ["no existe", "destruid", "no produce", "no queda", "insulina propia"] },
        { id: "p2", texto: "Solo se reemplaza con insulina", claves: ["reemplaz", "unica forma", "solo la insulina", "insulina exogena"] },
      ],
    },
  ],
  fuentes: ["ada", "sad", "rpg-oms-dm", "rpg-farreras"],
  verificar: ["Algoritmo vigente de primera línea en la tipo 2 (metformina y elección según riesgo cardiovascular y renal)."],
};

export const DUELO_CAD_EHH: Duelo = {
  id: "duelo-cad-ehh",
  expediente: "diabetes",
  titulo: "Cetoacidosis contra estado hiperosmolar",
  dificultad: 2,
  a: "Cetoacidosis diabética",
  b: "Estado hiperglucémico hiperosmolar",
  aCorto: "Cetoacidosis",
  bCorto: "Hiperosmolar",
  rondas: [
    {
      eje: "Fisiopatología",
      tema: "fp-sistemica",
      rasgos: [
        { texto: "Déficit absoluto de insulina con cetogénesis desenfrenada", lado: "a", por: "Sin insulina, el glucagón predomina y el hígado fabrica cuerpos cetónicos." },
        { texto: "Insulina residual que frena la cetogénesis", lado: "b", por: "Alcanza para la grasa, no para la glucosa." },
        { texto: "Aumento de las hormonas contrarreguladoras", lado: "ambos", por: "Glucagón, cortisol, catecolaminas: más todavía si hay una infección." },
        { texto: "Diuresis osmótica con pérdida de agua y electrolitos", lado: "ambos", por: "La glucosuria arrastra agua, sodio y potasio en los dos." },
      ],
      pregunta: "¿Por qué el estado hiperosmolar llega a glucemias más altas que la cetoacidosis?",
      modelo:
        "Porque se instala en días o semanas, sin la acidosis que obliga a consultar antes. La diuresis osmótica deshidrata, cae el filtrado renal y el riñón deja de eliminar glucosa, entonces la glucemia sigue subiendo.",
      puntos: [
        { id: "p1", texto: "Evolución lenta, sin acidosis que alarme", claves: ["dias", "semanas", "lent", "insidios"] },
        { id: "p2", texto: "Cae el filtrado y el riñón deja de eliminar glucosa", claves: ["filtrado", "rinon", "renal", "eliminar glucosa"] },
      ],
    },
    {
      eje: "Clínica",
      tema: "manifestaciones",
      rasgos: [
        { texto: "Respiración de Kussmaul y aliento cetónico", lado: "a", por: "Compensación respiratoria de la acidosis y acetona exhalada." },
        { texto: "Dolor abdominal y vómitos", lado: "a", por: "Se relacionan con la acidosis; si persisten al corregirla, se busca un abdomen quirúrgico." },
        { texto: "Alteración de conciencia marcada, hasta el coma", lado: "b", por: "Por la hiperosmolalidad; en la cetoacidosis aparece en los casos graves." },
        { texto: "Más frecuente en personas mayores con tipo 2", lado: "b", por: "Menos sed, menos acceso al agua y más comorbilidades." },
        { texto: "Deshidratación", lado: "ambos", por: "Mayor en el estado hiperosmolar." },
      ],
      pregunta: "¿Qué explica la alteración de conciencia en el estado hiperosmolar?",
      modelo:
        "La hiperosmolalidad: el plasma con tanta glucosa saca agua de las neuronas y las deshidrata. Por eso el sensorio se correlaciona con la osmolalidad efectiva, y si el paciente está en coma con una osmolalidad poco elevada hay que buscar otra causa.",
      puntos: [
        { id: "p1", texto: "El plasma hiperosmolar saca agua de las neuronas", claves: ["neurona", "celulas cerebrales", "agua de las", "agua del cerebro"] },
        { id: "p2", texto: "Se correlaciona con la osmolalidad; si no, otra causa", claves: ["correlacion", "otra causa", "osmolalidad efectiva"] },
      ],
    },
    {
      eje: "Laboratorio",
      tema: "laboratorio",
      rasgos: [
        { texto: "pH menor de 7,30 y bicarbonato bajo", lado: "a", por: "Acidosis metabólica con anion gap aumentado." },
        { texto: "Cetonemia alta", lado: "a", por: "Beta-hidroxibutirato elevado: es el criterio que la define." },
        { texto: "Osmolalidad efectiva mayor de 320 mOsm/kg", lado: "b", por: "2 × Na + glucemia / 18." },
        { texto: "Glucemia habitualmente mayor de 600 mg/dL", lado: "b", por: "En la cetoacidosis puede ser menor, incluso normal con inhibidores de SGLT2." },
        { texto: "Potasio normal o alto con déficit corporal total", lado: "ambos", por: "Redistribución hacia el plasma más pérdida urinaria." },
      ],
      pregunta: "¿Por qué el potasio puede estar normal o alto si en realidad falta?",
      modelo:
        "Porque la falta de insulina (y la acidosis, en la cetoacidosis) saca potasio de las células al plasma, mientras la diuresis osmótica lo pierde por la orina. Al dar insulina vuelve a entrar en las células y cae: por eso se mide antes de la insulina y se repone.",
      puntos: [
        { id: "p1", texto: "La falta de insulina lo saca de las células al plasma", claves: ["celulas al plasma", "sale de las celulas", "fuera de la celula", "redistribu", "extracelular"] },
        { id: "p2", texto: "Con la insulina vuelve a entrar y cae", claves: ["vuelve a entrar", "al dar insulina", "con la insulina", "cae", "baja"] },
      ],
    },
    {
      eje: "Tratamiento",
      tema: "comp-agudas",
      rasgos: [
        { texto: "Solución fisiológica como primer paso", lado: "ambos", por: "Restituye el volumen y por sí sola baja la glucemia." },
        { texto: "Controlar el potasio antes de la insulina", lado: "ambos", por: "La insulina lo mete en las células y puede dar una arritmia." },
        { texto: "Déficit de agua más grande, que se repone con más volumen", lado: "b", por: "Puede llegar a 8–12 litros; con cuidado en cardiópatas." },
        { texto: "La insulina es indispensable para cerrar el anion gap", lado: "a", por: "Frena la cetogénesis: la glucemia baja antes que se corrija la acidosis." },
        { texto: "Bicarbonato de rutina", lado: "ninguno", por: "Solo se considera en acidosis extrema; de rutina empeora el potasio y no mejora el pronóstico." },
      ],
      pregunta: "¿Por qué en el estado hiperosmolar la osmolalidad se baja despacio?",
      modelo:
        "Porque las neuronas se adaptaron a la hiperosmolalidad generando osmoles propios. Si el plasma se diluye rápido, el agua entra a las células cerebrales y produce edema cerebral.",
      puntos: [
        { id: "p1", texto: "Las neuronas se adaptaron con osmoles propios", claves: ["adapt", "osmoles", "osmolitos"] },
        { id: "p2", texto: "Bajarla rápido da edema cerebral", claves: ["edema cerebral"] },
      ],
    },
  ],
  fuentes: ["ada", "sad", "rpg-farreras"],
  verificar: ["Criterios vigentes de cetoacidosis y de estado hiperosmolar (el consenso internacional se actualizó) y velocidad máxima de descenso de la osmolalidad."],
};
