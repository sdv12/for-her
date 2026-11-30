# MediQuest — Blueprint maestro (paso 1)

Estado: aprobado con ajustes (2026-11-28). Decisiones tomadas en la sección 16. Base: For her v0.29.0 (838 casos, Programa integrado, tarjetas con repetición espaciada, simulacro y tribunal).

Este documento define el producto, la pedagogía, las mecánicas, el modelo de contenidos, la arquitectura, el MVP y el orden de construcción. No hay código todavía. Al final están las decisiones que necesito antes del paso 2.

---

## 0. Punto de partida: qué ya existe y qué le falta

MediQuest no arranca de cero. For her ya tiene piezas que sirven y otras que hay que superar.

| Pieza actual | Sirve para MediQuest | Límite actual |
|---|---|---|
| 838 casos clínicos (interrogatorio → examen → estudios → diagnóstico → conducta → resolución) | Banco de presentaciones clínicas, casos rápidos de guardia, diferenciales | Todo se decide eligiendo de una lista. El caso termina en el diagnóstico y la conducta; la teoría aparece recién en la resolución. |
| Tribunal (3 o más preguntas por caso) y repaso autogenerado | Semilla del examen oral | Las respuestas se leen, no se producen. Nadie evalúa lo que el estudiante diría. |
| Hipótesis temprana con bonus, pistas, modo estudio y examen | Ya hay calibración básica y castigo por pistas | Una sola pista por etapa, sin escalones. |
| Tarjetas con repetición espaciada (SM-2 en `lib/srs.ts`) | Motor de espaciado reutilizable | Programa tarjetas sueltas, no conceptos ni niveles de dominio. |
| Programa integrado: 20 materias con año FCM, 10 ejes, ruta de 12 semanas, vinculación caso ↔ eje | Es la matriz curricular base, ya en el repo | No baja a nivel de concepto: vincula casos con ejes, no saberes con materias. |
| Simulacro con checklist causa → mecanismo → clínica → diagnóstico → conducta | Rúbrica del oral | Autoevaluación pura. `lib/ai/simulation-review.ts` quedó como enganche para IA y nunca se conectó. |
| Datos en el navegador (localStorage), sin backend | El MVP puede funcionar igual | Sin sincronización entre compu y celular. Una IA requiere al menos una función de servidor. |

Conclusión crítica: el salto no es "más casos". Es pasar de **reconocer** (elegir de una lista) a **producir** (definir, explicar, construir mecanismos, defender una postura). Eso es lo que hoy falta y lo que vuelve difícil y útil al juego.

---

## 1. Visión del producto (entregable 1)

**Problema.** Estudiar solo, leyendo, es pasivo: cuesta empezar, cuesta sostener y da una falsa sensación de dominio ("lo leí, lo reconozco"). Estudiar acompañado funciona porque obliga a hablar, justificar, discutir y detectar errores.

**Solución.** Un juego en el que el caso clínico es el hilo conductor y los compañeros virtuales hacen de compañeros de estudio: proponen, se equivocan a propósito, preguntan qué falta y exigen fundamentos. Mientras el caso avanza, el juego intercala definiciones, clasificaciones, fisiología, fisiopatología, farmacología y salud pública **en el momento en que se necesitan**, y siempre como desafío para producir, no como texto para leer.

**Diferenciación.**
- Frente a un banco de preguntas: hay continuidad narrativa y cada pregunta tiene un porqué en el caso.
- Frente a un chatbot: el contenido médico está validado y estructurado; la conversación lo usa, no lo inventa.
- Frente a un simulador clínico: el caso no termina en el diagnóstico; recorre bases, mecanismos, tratamiento, complicaciones y prevención.
- Frente a flashcards: mide niveles de dominio (reconocer, recordar, explicar, aplicar, integrar), no aciertos.

**Público inicial.** Una estudiante de Medicina de la FCM-UNC que prepara el oral integrador, con lagunas en bases biomédicas. Después, cualquier estudiante de otra facultad cambiando la matriz.

**Principios de diseño.**
1. Producir antes que reconocer: en casi todo desafío, primero se escribe o se construye; las opciones aparecen después, si aparecen.
2. Dificultad deseable: el juego no regala. Avanzar exige explicar y aplicar, no solo acertar.
3. Cada mecánica tiene una función pedagógica escrita. Si no la tiene, no entra.
4. El error es material de estudio: se registra, se explica y vuelve.
5. Profundidad a demanda: tres capas (microconcepto, profundización, dominio); nunca un muro de texto obligatorio.
6. Medicina controlada: contenido validado con fuente y estado de verificación; la IA evalúa contra ese contenido, no improvisa.
7. Sesiones cortas posibles: todo se puede cortar y retomar; hay misiones de 5, 10 y 15 minutos.

---

## 2. Diseño pedagógico (entregable 2)

### 2.1 Mecanismos de aprendizaje que usa y cómo

| Mecanismo | Qué dice la evidencia | Cómo se implementa |
|---|---|---|
| Práctica de recuperación | Recordar fortalece más que releer | Cada microconcepto se encuentra primero como pregunta, no como texto |
| Efecto de generación | Generar la respuesta antes de ver opciones mejora la retención | Respuesta libre primero; opciones solo como segundo intento y con menos puntaje |
| Elaboración causal | Explicar el porqué construye comprensión | Cadenas fisiopatológicas que el jugador arma eslabón por eslabón |
| Intercalado | Mezclar temas mejora la discriminación | Repasos y misiones cortas mezclan patologías y materias |
| Espaciado | Repasar en intervalos crecientes consolida | Programación por concepto y por nivel de dominio (2.3) |
| Calibración metacognitiva | Saber qué se sabe es una habilidad | Antes de confirmar, el jugador marca su seguridad (seguro, dudo, adivino) |
| Feedback | Inmediato en aprendizaje; diferido en examen | Modo aprendizaje explica en el momento; modo examen devuelve todo al final |
| Errores plantados | Detectar el error de otro obliga a razonar | Nico afirma cosas plausibles y a veces falsas, tomadas de un catálogo de errores frecuentes |
| Ejemplos variados | Transferir requiere ver el concepto en contextos distintos | El mismo concepto reaparece en otra patología o materia |

### 2.2 Escalera de dominio

Cada concepto se mide en cinco niveles. No es lo mismo reconocer una definición que poder usarla en otro paciente.

1. **Reconoce:** elige la correcta entre opciones.
2. **Recuerda:** la produce sin opciones (respuesta corta o huecos).
3. **Explica:** da el mecanismo o el porqué con sus palabras y cubre los puntos de la rúbrica.
4. **Aplica:** la usa para decidir en un caso nuevo.
5. **Integra:** la conecta con otra materia o patología (por ejemplo, insulinorresistencia ↔ esteatosis ↔ riesgo cardiovascular).

Regla: **un concepto se considera dominado solo en nivel 4 o más**, y sostenido en al menos un repaso espaciado. Acertar diez veces en nivel 1 no sube a nivel 2.

### 2.3 Memoria y repaso

- Unidad de repaso: el par concepto + nivel, no la pregunta. El mismo concepto vuelve con otra pregunta, otro formato y otro contexto, para evitar memorizar la pregunta.
- Motor: el SM-2 que ya existe sirve para el MVP. Más adelante conviene evaluar FSRS (modela mejor el olvido), pero no hace falta para validar el núcleo.
- Estados visibles por concepto: nuevo, en aprendizaje, solo reconoce, explica, aplica, consolidado, olvidado (venció el repaso y falló).
- Límite de sesión: el repaso diario tiene tope (por ejemplo, 15 minutos o 20 ítems). Lo que excede se reprograma por prioridad. Así no se vuelve una sesión interminable.
- Transferencia: un concepto en "aplica" se repasa preferentemente dentro de otro caso (por ejemplo, la hiperpotasemia vista en cetoacidosis reaparece en un caso de enfermedad renal).

### 2.4 Cómo se vuelve difícil de verdad (y no solo largo)

- Primero producir, después elegir. Si elige sin haber escrito, el puntaje máximo baja.
- Verdadero o falso **siempre con justificación**. Acertar el V/F con una justificación mala cuenta como "correcta sin fundamento".
- Distractores sacados de errores conceptuales reales, no relleno.
- Calibración: acertar marcando "adivino" no suma dominio; errar marcando "seguro" se registra como error conceptual prioritario.
- Acciones riesgosas: pedir un estudio peligroso o indicar algo contraindicado cuenta como "riesgo clínico", la categoría más grave de la rúbrica.
- Escenarios que cambian: el profesor o el caso agregan un dato nuevo y obligan a revisar la decisión ("ahora el potasio es 3,1: ¿seguís con la insulina?").
- En modo examen no hay pistas, el tiempo cuenta y no hay segundo intento.
- Gating por prerrequisitos: no se juega cetoacidosis sin haber llegado a "explica" en la fisiología de la insulina.

### 2.5 Adaptación

- Prerrequisitos: si falla un desafío que depende de un concepto no dominado, el juego ofrece un desvío corto ("misión de rescate") a ese concepto y vuelve al caso.
- Dificultad del oral: si responde bien, el profesor profundiza; si responde superficial, repregunta; si se equivoca, desarma el error y reconstruye.
- Selector de profundidad al empezar una campaña: repaso rápido, estándar o completo (cambia cuántos interludios teóricos aparecen, no la exigencia de cada uno).

---

## 3. Arquitectura del juego (entregable 3)

### 3.1 Jerarquía

- **Campaña:** una patología grande o un problema clínico (Diabetes Mellitus). Tiene objetivos, prerrequisitos, mapa de conceptos y bloques.
- **Bloque:** un tramo temático de la campaña (bases biomédicas, cetoacidosis, pie diabético).
- **Misión:** una experiencia jugable de 5 a 30 minutos. Tipos: caso clínico, guardia, laboratorio, fisiopatología, farmacología, debate, oral, rescate, revancha.
- **Escena:** la unidad mínima de una misión. Puede ser historia clínica, desafío, debate, interludio de concepto, giro del caso o cierre.

Una misión de caso clínico no es lineal pura: es una secuencia de escenas con ramas acotadas (por ejemplo, si no pidió el potasio, el caso avanza y el paciente hace una arritmia).

### 3.2 Personajes

Cuatro como máximo en el MVP. Cada uno tiene una función que no se superpone con la de otro.

| Personaje | Función pedagógica | Comportamiento |
|---|---|---|
| **Nico**, compañero | Proponer hipótesis y equivocarse | Afirma con seguridad; a veces planta un error del catálogo. Cambia de opinión solo si el argumento del jugador cubre el punto clave. |
| **Sofía**, compañera | Método y datos faltantes | Pregunta qué falta para decidir, ordena el razonamiento y pide clasificar antes de tratar. |
| **Dr. Vega**, tutor y profesor | Profundizar, corregir y examinar | Interviene en los interludios teóricos y conduce el examen oral. |
| **Paciente y familiar** | Dar datos con lenguaje real | Responden el interrogatorio; a veces con datos imprecisos que hay que precisar. |

Crítica: **Ciro, el guía de mecánicas, es redundante** con una interfaz clara y con Sofía. Propongo que no exista como personaje: el onboarding se hace con la propia interfaz. La mascota robot de la imagen de referencia tiende a infantilizar; si se quiere un guía, que sea discreto y aparezca solo en el tutorial.

### 3.3 Modos de juego

- **Aprendizaje:** pistas escalonadas, feedback inmediato, interludios teóricos.
- **Examen:** sin pistas, feedback al final, temporizado opcional. Variantes: por patología, por campaña, por materia, integrador, de conceptos débiles.
- **Oral:** el Dr. Vega examina (sección 7).
- **Misiones cortas:** duelo diagnóstico, laboratorio misterioso, definición exprés, cadena fisiopatológica, detectar el error, guardia exprés, revancha (vuelve a lo que falló).
- **Cooperativo:** queda fuera hasta validar el núcleo (ver riesgos).

### 3.4 Progresión y recompensas

La progresión mide dominio, no actividad.

- **Barra de dominio por campaña:** porcentaje de conceptos en nivel 4 o más. Es la métrica principal, la que se ve en grande.
- **Experiencia (XP):** se gana por subir de nivel un concepto, por resolver casos sin riesgo clínico y por hacer los repasos a tiempo. **No se gana repitiendo lo que ya está dominado** (rendimiento decreciente a cero).
- **Desbloqueos:** bloques y misiones se abren por prerrequisitos de dominio, no por XP.
- **Credenciales por competencia:** "Cetoacidosis: maneja la reanimación" se obtiene aprobando su examen sin pistas. Valen porque cuestan.
- **Racha:** días con al menos un repaso o una misión. Con un "día libre" semanal sin perderla, para que no castigue el descanso.
- Se descartan: ranking contra otros (no aporta al objetivo y desalienta), loot y monedas.

---

## 4. Motor de interacción y evaluación

### 4.1 De 36 tipos de pregunta a 12 primitivas

El pedido enumera 36 tipos. Muchos son el mismo mecanismo con distinto contenido (por ejemplo, "asociar fármacos y mecanismos" y "asociar estructuras y funciones" son la misma interacción). Construir 36 componentes sería caro y frágil. Propuesta: **12 primitivas de interacción** combinables con **categorías de contenido** (definición, clasificación, anatomía, fisiología, fisiopatología, semiología, diagnóstico, tratamiento, farmacología, complicaciones, salud pública, integración).

| Primitiva | Qué hace el jugador | Cubre del pedido |
|---|---|---|
| Respuesta libre corta | Escribe una definición, un valor o un concepto | Definición, respuesta corta, completar conceptos |
| Desarrollo | Escribe un párrafo evaluado por rúbrica | Respuesta libre, desarrollar un tema, explicar un caso, justificar un tratamiento |
| Elección (una o varias) | Elige opciones, idealmente después de haber escrito | Opción múltiple, selección múltiple |
| V/F justificado | Decide y justifica | Verdadero o falso con justificación |
| Clasificar | Arrastra tarjetas a categorías | Clasificaciones, comparar patologías |
| Ordenar | Ordena pasos o prioridades | Secuencias, priorización, algoritmos |
| Conectar | Une elementos de dos columnas o arma pares | Estructura ↔ función, fármaco ↔ mecanismo, conexión de conceptos |
| Cadena causal | Construye un mecanismo eslabón por eslabón, con eslabones trampa | Reconstruir fisiopatología, identificar mecanismos, mapa conceptual simple |
| Interpretar dato | Lee un laboratorio, gases, ECG o imagen y responde qué muestra | Laboratorio, imágenes, ECG |
| Marcar en imagen | Señala una región (estructura, signo, derivación) | Identificar signos, anatomía aplicada |
| Detectar el error | Marca la frase falsa en un texto o en lo que dijo Nico y la corrige | Detectar errores, refutación |
| Decisión clínica | Elige una conducta con consecuencias que cambian el caso | Decisiones, red flags, datos faltantes, casos progresivos |

Debate, examen oral y examen escrito no son primitivas: son **formatos** que encadenan primitivas.

### 4.2 Rúbrica de evaluación

Cada respuesta se clasifica en una de ocho categorías. Esto es lo que alimenta el dominio, no un "bien/mal".

1. Correcta con fundamento.
2. Correcta sin fundamento (acertó pero no sabe por qué).
3. Parcialmente correcta (le faltan puntos clave).
4. Incompleta (correcta en lo que dice, pero omite lo esencial).
5. Incorrecta pero razonada (mecanismo coherente aplicado mal).
6. Incorrecta sin razonamiento.
7. Error conceptual (confunde conceptos: por ejemplo, insulinorresistencia con déficit absoluto).
8. Riesgo clínico (decisión que dañaría a un paciente real).

Para preguntas de producción, cada ítem trae una **rúbrica de puntos clave**: obligatorios, deseables y errores que penalizan. Ejemplo, "definí diabetes mellitus":

- Obligatorio: grupo de enfermedades metabólicas.
- Obligatorio: hiperglucemia crónica.
- Obligatorio: por defecto en la secreción de insulina, en su acción o en ambas.
- Deseable: se asocia a daño a largo plazo de órganos (ojos, riñón, nervios, corazón, vasos).
- Error penalizado: "es azúcar alta en sangre" como definición completa.

### 4.3 ¿Quién corrige las respuestas libres? (decisión clave)

Es el punto técnico más importante del proyecto.

| Opción | Cómo funciona | Ventaja | Desventaja |
|---|---|---|---|
| A. Autoevaluación asistida | El jugador escribe, después ve la rúbrica y marca qué cubrió; el sistema premarca por palabras clave y sinónimos | Gratis, sin servidor, funciona sin internet | Depende de la honestidad; las palabras clave no entienden paráfrasis ni errores sutiles |
| B. Corrección con IA | Una función de servidor manda la respuesta y la rúbrica a Claude; devuelve categoría, puntos cubiertos y feedback en JSON | Evalúa paráfrasis, detecta errores conceptuales, permite debate y oral reales | Requiere API key, función en Netlify, costo por uso y conexión |
| C. Híbrido (recomendado) | El motor define una interfaz de corrección única. El MVP funciona con A y, si se habilita, usa B; si falla la red, cae en A | El juego no depende de la IA para funcionar y mejora mucho si está | Hay que mantener dos caminos |

Reglas para que la IA no invente medicina:
- Solo evalúa contra la rúbrica y el contenido del ítem que se le manda. No agrega datos médicos propios.
- Devuelve JSON estructurado (categoría, puntos cubiertos, puntos faltantes, error detectado, feedback breve).
- Si duda, lo dice y marca el ítem para revisión.
- El feedback cita el microconcepto del juego, no una fuente que no esté en la base.

### 4.4 Pistas escalonadas

Cinco escalones, distintos según la primitiva:

1. Orientación ("pensá en qué hormona falta").
2. Mecanismo relacionado.
3. Concepto clave nombrado.
4. Respuesta parcial (la mitad de la cadena, la mitad de la clasificación).
5. Resolución explicada (el ítem queda como no dominado y vuelve antes).

Costo: en modo aprendizaje cada pista baja un poco el dominio ganado en ese ítem, pero nunca lo anula. En modo examen no hay pistas.

---

## 5. Motor de debate

El pedido pide debates no rígidos con contenido controlado. Esas dos cosas tiran en direcciones opuestas. Propuesta: **grafo de debate validado más evaluación flexible**.

- Cada debate es un nodo con una **afirmación** (de Nico o Sofía), su **estado de verdad** (correcta, falsa, incompleta, discutible) y los **puntos clave** que un buen argumento debe cubrir.
- El jugador toma postura (de acuerdo, en desacuerdo, depende) y la argumenta por escrito.
- La evaluación usa la rúbrica (con IA si está habilitada o asistida si no).
- Las ramas dependen de qué puntos clave cubrió:
  - Si cubrió el punto clave: Nico concede y explica por qué cambia de opinión.
  - Si tomó la postura correcta sin fundamento: Nico insiste ("¿y por qué no?") y exige el argumento.
  - Si tomó la postura incorrecta: Sofía aporta el dato que falta y se repite la ronda; si vuelve a fallar, interviene el Dr. Vega con el microconcepto.
- Con IA, el texto de Nico se puede parafrasear para que no suene a guion, pero las afirmaciones médicas salen siempre del nodo validado.

Ejemplo (de la imagen de referencia):

> **Nico:** "Es DM2: tiene 52 años, obesidad y antecedentes familiares."
> Estado: incompleta. Puntos clave: la clasificación no se hace solo por fenotipo; hay que descartar LADA (anticuerpos, péptido C) si hay pérdida de peso marcada o respuesta pobre; la pérdida de peso y los síntomas no excluyen DM2.
> **Sofía:** "¿Qué dato nos haría dudar de que sea tipo 2?"

---

## 6. Modelo de contenidos (entregable 4)

### 6.1 Decisión: dónde vive el contenido

El contenido (patologías, conceptos, ítems, casos, fuentes) vive **en el repositorio, como TypeScript tipado y validado por tests**, igual que hoy los 838 casos. El progreso del jugador vive en el navegador (y en una base cuando haya sincronización).

Por qué: los tests ya atrapan errores (ids con acentos, rúbricas incompletas, fuentes faltantes); el contenido se versiona con git; no hace falta un panel de administración. Una base de datos para el contenido recién conviene si otras personas van a escribir contenido sin tocar código.

### 6.2 Entidades

- **Patología (ficha maestra):** id, nombre, sinónimos, materias, ejes, objetivos, prerrequisitos (conceptos), secciones (definición, clasificación, anatomía, histología, fisiología, fisiopatología, epidemiología, etiología, factores de riesgo, semiología, diagnóstico, criterios, laboratorio, imágenes, diferenciales, tratamiento, farmacología, complicaciones, prevención, seguimiento), relaciones con otras patologías, estado de validación y fecha de revisión. Cada sección es una lista de **referencias a conceptos**, no texto suelto.
- **Concepto (microconcepto):** id, título, categoría de contenido, materias, tres capas (micro, profundización, dominio), mecanismo, relaciones (prerrequisito de, parte de, causa, se confunde con), errores frecuentes, fuentes por afirmación.
- **Ítem (desafío):** id, primitiva, conceptos que evalúa (con nivel de dominio), enunciado, datos (laboratorio, imagen), respuesta modelo, rúbrica de puntos clave, distractores con su error asociado, pistas 1 a 5, dificultad y fuentes.
- **Caso v2:** paciente, guion de escenas (historia clínica progresiva, desafíos, debates, interludios y giros), ramas por decisión, conceptos que enseña y objetivos. Los 838 casos actuales siguen funcionando y pueden incrustarse como "casos rápidos" dentro de una campaña.
- **Debate:** nodo con afirmación, estado de verdad, puntos clave, ramas y conceptos.
- **Fuente:** id, tipo (libro, guía, consenso, oficial, apunte de cátedra), título, autor o institución, edición o versión, año, URL, alcance (qué cubre) y estado de verificación.
- **Cita:** vínculo entre una afirmación de un concepto o ítem y una fuente, con sección si está verificada.
- **Estado del jugador:** por concepto y nivel (dominio, próximo repaso, historial de categorías de la rúbrica, calibración), por misión (completada, mejor resultado) y errores registrados.

Esquema orientativo (no definitivo):

```ts
type ConceptId = string;
type Level = 1 | 2 | 3 | 4 | 5; // reconoce, recuerda, explica, aplica, integra

type Concept = {
  id: ConceptId;
  title: string;
  category: "definicion" | "clasificacion" | "anatomia" | "histologia" | "fisiologia" | "fisiopatologia"
    | "semiologia" | "diagnostico" | "tratamiento" | "farmacologia" | "complicaciones" | "salud-publica";
  materias: string[];            // ids de lib/programa/materias.ts
  micro: string;                 // capa 1
  deep?: string;                 // capa 2
  prereqs: ConceptId[];
  related: Array<{ id: ConceptId; kind: "causa" | "parte-de" | "se-confunde-con" | "aplica-en" }>;
  misconceptions: Array<{ id: string; text: string; correction: string }>;
  citations: Citation[];
};

type Item = {
  id: string;
  primitive: Primitive;          // una de las 12
  assesses: Array<{ concept: ConceptId; level: Level }>;
  prompt: string;
  payload?: unknown;             // datos según la primitiva (opciones, tarjetas, eslabones, imagen)
  model: string;                 // respuesta modelo
  rubric?: { must: string[]; nice: string[]; penalize: string[] };
  hints: [string, string, string, string, string];
  difficulty: 1 | 2 | 3 | 4;
  citations: Citation[];
};

type Citation = { source: string; section?: string; status: "verificada" | "referencia-general" | "pendiente" };
```

### 6.3 Relaciones entre materias y patologías

- Cada concepto declara sus materias, usando los ids que ya existen en `lib/programa/materias.ts`. Así una campaña muestra "esto también es Farmacología II y Oftalmología" sin cargarlo a mano.
- Las patologías se relacionan entre sí por conceptos compartidos (insulinorresistencia une DM2, SOP, hígado graso y síndrome metabólico), lo que alimenta el intercalado y la transferencia.
- La matriz se importa como datos: agregar una patología no cambia la arquitectura, solo suma una ficha, conceptos e ítems.

---

## 7. Examen y examen oral

### 7.1 Examen

- Se arma desde los conceptos de la campaña o materia, eligiendo ítems que cubren todas las categorías de contenido y al menos tres niveles de dominio.
- Mezcla primitivas: nunca más de un tercio de opción múltiple.
- **Devolución:** no un porcentaje solo. Muestra qué domina, qué no, qué errores conceptuales aparecieron, qué razonamientos fueron correctos, en qué estuvo mal calibrada (seguro y equivocada) y qué misiones de rescate se recomiendan.

### 7.2 Oral con el Dr. Vega

Simula una mesa de la FCM:

1. Abre con un tema o un caso ("Hablame de la cetoacidosis diabética").
2. El jugador responde por escrito (o por voz, cuando exista dictado).
3. El profesor evalúa contra la rúbrica de la respuesta esperada (definición, mecanismo, clínica, diagnóstico, conducta).
4. Si responde completo, profundiza ("¿por qué el potasio total está bajo si el sérico es normal?"); si responde superficial, repregunta; si se equivoca, desarma el error.
5. Puede cambiar el escenario ("ahora es una embarazada de 30 semanas").
6. Cierra con una devolución tipo mesa: nota orientativa, fortalezas y lo que la mesa "hubiera marcado".

Sin IA, el oral funciona con repreguntas fijas por rama y autoevaluación asistida. Con IA mejora mucho, porque puede repreguntar sobre lo que el jugador efectivamente escribió. Es el modo que más se beneficia de la IA.

---

## 8. Bibliografía y control de calidad (entregable 8)

Reglas:
- **Nunca se inventan** páginas, capítulos, ediciones ni enlaces.
- Cada afirmación relevante (criterios, dosis, valores de corte, umbrales) tiene una cita con estado:
  - **verificada:** alguien confirmó la sección exacta (por ejemplo, la guía con su URL y el punto concreto);
  - **referencia general:** la obra o guía existe y es la adecuada, pero no se verificó la sección;
  - **pendiente:** falta fuente.
- Las guías y consensos con URL se pueden verificar leyendo la página; los libros de texto quedan como referencia general salvo que se me pase el fragmento.
- Fuente adecuada al tipo de contenido: anatomía con Latarjet o Moore; histología con Ross o Junqueira; fisiología con Guyton o Ganong; patología con Robbins; semiología con Argente-Álvarez; clínica con Harrison o Farreras; farmacología con Goodman & Gilman o Katzung; diagnóstico y tratamiento con guías vigentes (para diabetes: Sociedad Argentina de Diabetes, Ministerio de Salud de la Nación y ADA); salud pública con fuentes oficiales (Encuesta Nacional de Factores de Riesgo, boletines del Ministerio).
- Contenido original: las explicaciones se escriben de cero, no se copian textos protegidos.
- Cada concepto tiene fecha de revisión. Un test puede avisar cuando una cita de guía tiene más de cierto tiempo sin revisar.
- Las diferencias entre guías se muestran explícitamente ("ADA dice X, la SAD dice Y").
- Aviso visible: es material educativo y no reemplaza la atención médica.

Separación de capas:
- **Contenido estructurado:** definiciones, criterios, clasificaciones, algoritmos, tratamientos, ítems, rúbricas y fuentes. Lo valida un humano.
- **Motor de conversación:** diálogo, debate, pistas, adaptación y feedback. Usa el contenido estructurado y no puede agregar afirmaciones médicas nuevas.

---

## 9. UX/UI (entregable 6, primer nivel)

Sobre la imagen de referencia: transmite bien el tono (campaña, misión, compañeros, concepto clave, pista), pero **muestra todo al mismo tiempo**: historia clínica, tres diálogos, pregunta, concepto, biblioteca, progreso, pista y cinco acciones. Eso contradice el principio de no saturar y, en el celular, no entra.

Propuesta: **la pantalla cambia según la escena**.

- **Pantalla de misión, tres zonas.**
  - Izquierda: la historia clínica, que se llena a medida que se investiga (como la ficha actual).
  - Centro: la escena activa, ya sea el desafío, el debate o el interludio. Siempre una sola cosa por vez.
  - Derecha: el "equipo" (Nico, Sofía, Dr. Vega). Hablan solo cuando les toca y se puede colapsar.
- **Concepto clave y biblioteca:** como panel lateral que se abre a demanda, no fijo.
- **Celular:** una sola columna. La historia clínica y el equipo son pestañas; la escena ocupa la pantalla.
- **Barra de etapas de la misión:** como la de la imagen, con estados (hecho, actual, pendiente). Ya existe una equivalente en los casos.
- **Jerarquía:** el enunciado y la acción del jugador mandan; el diálogo es secundario; el contenido teórico se lee en tarjetas cortas con "ver más".
- **Estética:** se mantiene la paleta de azules de For her y su tipografía. Conviene sumar ilustraciones de personajes, pero no son necesarias para validar el núcleo.

Pantallas a diseñar en el paso 3: inicio de MediQuest, mapa de campañas, mapa de conocimientos, misión, debate, examen, oral, resultados y perfil de dominio.

---

## 10. Arquitectura técnica (entregable 7)

| Decisión | Recomendación | Por qué |
|---|---|---|
| Dónde vive | **Dentro de For her**: la sección `/casos` se convierte en MediQuest | Reutiliza casos, Programa integrado, repetición espaciada, tokens, instalación y modo sin conexión. Una app aparte duplicaría todo. |
| UI | **Sin MUI**: el sistema de diseño actual (Tailwind y tokens propios) | MUI agregaría un segundo sistema visual y peso sin ventaja |
| Contenido | TypeScript tipado en el repo, validado por tests | Ya probado con 838 casos |
| Progreso | localStorage en el MVP (como hoy) | Sin backend hasta decidirlo |
| Sincronización | Supabase más adelante (otra fase) | Resolvería compu y celular, pero no hace falta para validar el núcleo |
| IA | Una función de Netlify que llama a la API de Claude, detrás de un interruptor, con caída a autoevaluación asistida | Un solo modelo y un solo endpoint, sin agentes múltiples |
| Motor | Funciones puras y testeadas: programación de repasos, cálculo de dominio, ramas de escenas y corrección asistida | Igual que `lib/cases/engine.ts` hoy |

Componentes nuevos (paso 4 en adelante): reproductor de escenas, las 12 primitivas como componentes, panel del equipo, mapa de conocimientos, motor de dominio, cola de repasos por concepto y adaptador de corrección (asistida o IA).

Lo que no se construye todavía: multijugador, mundo o hospital navegable, animaciones costosas, ranking, voz.

---

## 11. Campaña Diabetes Mellitus: esqueleto (detalle en el paso 2)

Mapa de bloques, usando los 20 del pedido, agrupados en cinco arcos:

1. **Fundamentos:** definición, epidemiología, terminología, clasificación y factores de riesgo (bloques 1 y 4).
2. **Bases biomédicas y mecanismos:** anatomía e histología pancreática, insulina y glucagón, metabolismo, fisiopatología de DM1 y DM2 (bloques 2 y 3).
3. **Clínica y diagnóstico:** semiología, criterios, laboratorio y diferenciales (bloques 5 y 6).
4. **Agudas:** cetoacidosis, estado hiperosmolar e hipoglucemia (bloques 7 a 10).
5. **Crónicas y manejo:** tratamiento, farmacología, retinopatía, nefropatía, neuropatía, pie diabético, riesgo cardiovascular y salud comunitaria (bloques 11 a 18).

Los casos (bloque 19) se distribuyen dentro de los arcos y el examen integrador (bloque 20) cierra la campaña. Casos ya existentes en For her que entran como casos rápidos: `dm2`, `dm2-diagnostico-mujer`, `cetoacidosis`, `cetoacidosis-adulto`, `cetoacidosis-embarazo`, `cad-euglucemica`, `estado-hiperosmolar`, `hipoglucemia`, `hipoglucemia-glibenclamida`, `pie-diabetico`, `retinopatia-diabetica`, `erc-nefropatia-diabetica`, `polineuropatia-diabetica`, `gastroparesia-diabetica`, `diabetes-gestacional`, `dm2-adolescente`, `lada`, `hiperglucemia-corticoides` y otros.

Estimación honesta de volumen para la campaña completa: entre 100 y 140 conceptos, entre 350 y 500 ítems, unos 12 casos v2 y 30 debates. Es mucho contenido. Por eso el MVP se limita a la primera misión, y la campaña crece por bloques con revisión tuya en cada uno.

---

## 12. MVP (entregable 9)

**Objetivo:** comprobar que una misión completa hace estudiar de forma activa y que el registro de dominio refleja lo que se sabe.

Contiene:
- La campaña Diabetes Mellitus con su mapa, con solo el arco 1 y parte del 3 jugables.
- **Una misión de caso completa:** "María, 52 años: sed, poliuria y pérdida de peso" (el caso de la imagen).
- Unos 25 conceptos y entre 60 y 80 ítems, con las 12 primitivas presentes al menos una vez.
- Nico, Sofía y el Dr. Vega, y 4 debates.
- Microconceptos en tres capas, pistas de cinco escalones y rúbrica de ocho categorías.
- Corrección asistida (y con IA si se habilita).
- Registro de dominio por concepto y nivel, un mapa de conocimientos simple y la cola de repasos.
- Fuentes con estado de verificación en cada concepto.
- Un oral final corto con el Dr. Vega y una devolución detallada.

**Criterios de aceptación:**
- Se juega de principio a fin en 30 a 45 minutos, en compu y celular.
- Ningún desafío se puede pasar sin producir algo (escribir, construir, clasificar u ordenar).
- Al terminar, el mapa muestra qué conceptos quedaron en cada nivel y la cola tiene repasos programados.
- Todos los ítems pasan los tests de integridad: rúbrica, pistas, conceptos, fuentes e ids válidos.

---

## 13. Primer prototipo: flujo de la primera partida (entregable 12)

Misión 1.1, "María, 52 años". Modo aprendizaje.

1. **Llegada.** El Dr. Vega presenta a la paciente en una línea: motivo de consulta "sed y orino mucho desde hace tres meses". La historia clínica está casi vacía.
2. **Antes de investigar, recuperación.** "Antes de preguntar nada: ¿qué diagnósticos te vienen a la cabeza?" El jugador escribe hasta tres; se guardan para medir la calibración al final.
3. **Interrogatorio dirigido.** Pregunta libremente de una lista amplia (como hoy, pero con más preguntas irrelevantes). Sofía interviene si se saltea algo clave ("¿y el peso?").
4. **Interludio 1: definición.** El jugador escribe "¿qué es la poliuria?" con respuesta libre corta. Rúbrica: volumen mayor de 3 litros por día en adultos, que no es lo mismo que la polaquiuria. Si confunde, aparece el error frecuente y su corrección.
5. **Cadena causal.** El jugador arma "de la hiperglucemia a la poliuria": glucemia por encima del umbral renal, glucosuria, diuresis osmótica, poliuria, deshidratación, polidipsia. Hay dos eslabones trampa: "la insulina actúa sobre el riñón" y "ADH baja".
6. **Examen físico** con hallazgos que se suman a la ficha: IMC 32, acantosis y PA 148/94.
7. **Laboratorio.** Pide estudios y los interpreta: glucemia 248 mg/dl al azar y HbA1c 9,2 %. Pregunta: "¿hace falta confirmar con otra determinación?" (V/F justificado). Respuesta: con síntomas típicos y glucemia al azar mayor o igual a 200, el diagnóstico ya está hecho.
8. **Clasificar criterios.** Arrastra tarjetas: criterios válidos (ayunas mayor o igual a 126, PTOG a las 2 horas mayor o igual a 200, HbA1c mayor o igual a 6,5 %, glucemia al azar mayor o igual a 200 con síntomas) y trampas (glucosuria aislada, glucemia de 160 en ayunas una sola vez, HbA1c en una persona con anemia hemolítica).
9. **Debate 1, con Nico.** "Es DM2 por la obesidad y los antecedentes". El jugador toma postura y argumenta. Sofía pide los datos que harían dudar (pérdida de peso, edad, respuesta al tratamiento, anticuerpos y péptido C).
10. **Interludio 2: fisiopatología de la DM2.** Ordenar o completar: insulinorresistencia, hiperinsulinemia compensadora, falla progresiva de la célula beta, hiperglucemia, glucotoxicidad y lipotoxicidad. Microconcepto con "ver más" sobre incretinas y glucagón (capa 2).
11. **Decisión terapéutica.** Escribe un plan inicial. Después elige un fármaco y lo justifica. La rúbrica pide: metformina por mecanismo, ausencia de hipoglucemia y efecto neutro en el peso; revisar el filtrado antes de indicarla (contraindicada con filtrado menor de 30); y considerar insulina si hay catabolismo marcado o HbA1c muy alta con síntomas. Esto último se discute: con 9,2 % y pérdida de peso, el debate 2 lo plantea.
12. **Debate 2, con Nico.** "Con HbA1c de 9,2 hay que insulinizar sí o sí". Afirmación discutible: el jugador debe identificar en qué situaciones sí corresponde.
13. **Giro.** Control al mes: refiere hormigueo en los pies. Pregunta de aplicación: qué tamizaje de complicaciones corresponde al diagnóstico de la DM2 y por qué (fondo de ojo, albuminuria, examen de pies con monofilamento y perfil lipídico). Se ordena por prioridad.
14. **Salud comunitaria.** Pregunta corta: prevención secundaria y terciaria en este caso, y rol del primer nivel.
15. **Oral corto con el Dr. Vega.** Tres preguntas adaptativas sobre definición, mecanismo de la poliuria y criterios. Repregunta según lo que respondió.
16. **Cierre.** La resolución muestra qué conceptos subieron de nivel, qué errores aparecieron, cómo fue la calibración (lo que marcó como seguro y estaba mal), los repasos programados y la misión recomendada ("Rescate: diuresis osmótica" o "Siguiente: cetoacidosis").

---

## 14. Roadmap por pasos (entregable 10)

Cada paso termina con algo revisable y espera tu OK.

| Paso | Objetivo | Entregable | Criterio de aceptación |
|---|---|---|---|
| 1 | Blueprint (este documento) | `docs/mediquest/01-blueprint.md` | Decisiones de la sección 16 tomadas |
| 2 | Campaña DM diseñada | Mapa de conceptos de la campaña, conceptos e ítems de la misión 1.1, debates y guion de escenas | Revisás el contenido médico de la misión 1.1 |
| 3 | UX de la misión | Maqueta navegable (artefacto) de la pantalla de misión en compu y celular | Te convence la experiencia antes de programar |
| 4 | Modelo y motor | Tipos, motor de dominio y repasos, reproductor de escenas y tests | Tests en verde; la misión se recorre por datos |
| 5 | MVP jugable | `/mediquest` con la misión 1.1 completa y corrección asistida | Se juega de punta a punta en compu y celular |
| 6 | Corrección con IA (si se aprueba) | Función de Netlify, adaptador y oral con repreguntas reales | Corrige bien un set de respuestas de prueba |
| 7 | Mapa de conocimientos y repasos | Mapa visual, repasos por concepto y misiones de rescate | Los repasos aparecen y no saturan |
| 8 | Bibliografía | Fuentes verificadas de la campaña y vista de fuentes | Ninguna cita inventada; estados visibles |
| 9 | Resto de la campaña DM | Arcos 2 a 5 por bloques, con cetoacidosis primero | Revisión tuya por bloque |
| 10 | Modo examen y oral completo | Exámenes por campaña y materia, y oral integrador | Devolución detallada |
| 11 | Más campañas | HTA, cardiopatía isquémica, neumonía, etcétera, según tu matriz | Sin cambiar la arquitectura |
| 12 | Sincronización, cooperativo y voz | Supabase, sala compartida y dictado | Solo si el núcleo funcionó |

---

## 15. Riesgos (entregable 11)

| Riesgo | Tipo | Mitigación |
|---|---|---|
| El volumen de contenido no se puede producir con calidad | Contenido | Crecer por misión y por bloque con revisión; reusar los 838 casos; plantillas por tipo de ítem |
| Error médico en el contenido | Contenido | Fuentes con estado, tests de integridad, revisión tuya, aviso educativo y fecha de revisión |
| La IA corrige mal o inventa | IA | Solo evalúa contra la rúbrica; JSON estricto; caída a asistida; set de pruebas de corrección |
| Costo de la IA | Costos | Interruptor, uso solo en respuestas libres, y medir el costo real antes de abrir a más gente |
| Demasiado difícil y frustra | Motivación | Modo aprendizaje con pistas, misiones de rescate y misiones cortas |
| Demasiado largo para empezar | Motivación | Misiones de 5 minutos, retomar donde se dejó y repasos con tope |
| La gamificación tapa el aprendizaje | Pedagógico | XP atado a dominio, sin recompensa por repetir, credenciales por examen |
| Autoevaluación deshonesta sin IA | Pedagógico | Calibración, rúbrica concreta y reaparición del concepto en otro formato |
| Pantalla saturada | UX | Una escena por vez, paneles colapsables y diseño desde el celular |
| Complejidad técnica creciente | Técnico | Motor de funciones puras con tests; sin backend hasta que haga falta |
| Datos solo en el navegador | Técnico | Respaldo exportable (ya existe) y sincronización en una fase posterior |
| Derechos de autor de los libros | Legal | Contenido original; citas como referencia, sin copiar texto |

---

## 16. Decisiones tomadas (2026-11-28)

1. **Dónde vive:** dentro de For her. La sección de historias clínicas jugables (`/casos`) **se convierte** en MediQuest. Las historias clínicas largas de las campañas son el centro; los 838 casos actuales quedan dentro como casos rápidos.
2. **Corrección con IA:** sí, en modo híbrido. El juego funciona sin IA, y en el paso 6 se suma una función de Netlify que llama a Claude. Antes de activarla se confirman la API key y el costo.
3. **Matriz:** es el plan de estudio integrado que ya está cargado en `lib/programa` (14 materias del plan más las 6 de base, y 10 ejes con sus filas por materia). Cada campaña sale de un eje, y cada fila del eje tiene que estar cubierta por conceptos de la campaña.
4. **Nombre y personajes:** MediQuest, con Nico, Sofía y el Dr. Vega. Sin Ciro y sin mascota.
5. **Revisión médica:** el contenido de cada misión se revisa antes de publicarla, bloque por bloque.

### Lo que el usuario remarcó como idea principal

Estudiar **desde una historia clínica**, **debatiendo con alguien**, con **preguntas puntuales** (definiciones, clasificaciones) y preguntando **el porqué de todo**: por qué se produjo cada cosa y a qué se debe. No importa que cada historia clínica sea muy extensa: importa que **todo termine integrándose con todo**. Eso se traduce en la sección 17.

## 17. Mecánica central: la escalera del porqué

Cada dato de la historia clínica (un síntoma, un antecedente, un signo, un valor de laboratorio, un fármaco que toma) tiene una **cadena de porqués** que baja por capas y vuelve a subir:

- **Hacia abajo (¿por qué pasa?):** clínica → fisiopatología → fisiología normal → bioquímica, histología o anatomía.
  - Ejemplo con la poliuria: ¿por qué orina mucho? Por diuresis osmótica. ¿Por qué hay diuresis osmótica? Porque la glucosa que no se reabsorbe arrastra agua. ¿Por qué no se reabsorbe? Porque la glucemia superó el umbral renal (cerca de 180 mg/dl). ¿Por qué existe ese umbral? Porque los cotransportadores SGLT2 y SGLT1 del túbulo proximal tienen un transporte máximo. ¿Dónde están y cómo funcionan? Anatomía e histología del nefrón y transporte acoplado al sodio.
- **Hacia arriba (¿y entonces qué?):** consecuencias, complicaciones, diagnóstico, tratamiento y prevención.
  - Siguiendo el ejemplo: deshidratación y polidipsia; riesgo de estado hiperosmolar; y por qué los inhibidores de SGLT2 bajan la glucemia y qué riesgos tienen.

Reglas:
- **Ningún dato está de adorno.** Cada antecedente, signo o valor tiene al menos un porqué; los que están ahí para despistar también se explican ("¿por qué este dato no cambia nada?").
- **Algunos porqués son obligatorios** para avanzar (marcados en la historia clínica) y otros son opcionales para profundizar. Ninguno se responde leyendo: primero hay que intentar.
- **Cada escalón es un ítem** del motor (respuesta libre, cadena causal, conectar, V/F justificado), con rúbrica, pistas y conceptos. Así el porqué alimenta el dominio igual que cualquier pregunta.
- **Los porqués cruzan materias a propósito:** el de la poliuria toca fisiología renal y farmacología; el de la acantosis, la dermatología; el del hijo macrosómico, la obstetricia.
- **Los compañeros usan la escalera:** Nico propone un porqué incompleto o falso; Sofía pregunta el porqué del porqué; el Dr. Vega lo usa en el oral ("¿y por qué el umbral está en 180?").
- **Las historias clínicas son largas por diseño.** Se pueden cortar y retomar en cualquier escena; la ficha conserva lo investigado.
