# Prompts para generar el JSON semanal de MediCampaign

Sirven para cualquier IA de chat: ChatGPT, Claude, Gemini, DeepSeek, Copilot. Son dos.

| Prompt | Qué hace | Cuándo se manda |
|---|---|---|
| **1 · Contexto** | Explica el examen, las reglas de contenido y el formato exacto del JSON | **Una vez**, al abrir un chat nuevo, o fijo como instrucciones del proyecto |
| **2 · Semana** | Pide una parte de una semana con los datos del Briefing | **Tres veces por semana**, una por parte |

Separarlos evita que la IA «se bugee»: el mensaje de cada semana queda corto, la IA ya tiene el formato en la memoria del chat y cada respuesta trae pocos nodos, así no se corta.

## Cómo usarlos

1. **Abrí un chat nuevo** y pegá el **Prompt 1** entero. La IA tiene que contestar solo «Listo. Mandame la semana y la parte.»
   - Si usás proyectos o instrucciones fijas (Proyectos de ChatGPT o de Claude, GPT personalizado, Gem de Gemini), pegalo ahí una sola vez y te ahorrás este paso.
   - Conviene **un chat por semana**: los chats muy largos son los que más se traban.
2. En la app, abrí **Campaña › Briefing** y tocá **«Copiar datos para ChatGPT»**. Copia el bloque con la semana, los temas, las patologías con su slug y los nodos que ya existen. Sirve igual para cualquier IA.
3. Pegá el **Prompt 2**, reemplazá `[DATOS DE LA SEMANA]` por ese bloque y poné el número de parte. Mandalo.
4. Copiá la respuesta y pegala en **Briefing › Importar contenido**. La app repara lo menor (bloques ```json, comillas tipográficas, comas finales), valida y muestra la vista previa.
5. Repetí los pasos 3 y 4 con la **parte 2** y la **parte 3**. La app fusiona las partes.

Si la respuesta termina con `"faltan": [...]` con algo adentro, la IA dejó nodos para otra tanda: mandale **SEGUÍ** (abajo, en «Si algo sale mal») e importá también esa respuesta.

---

## Prompt 1 · Contexto

````text
Sos el generador de contenido de MediCampaign, una app con la que estudio para el EXAMEN ORAL INTEGRADOR DE REINGRESO de la Facultad de Ciencias Médicas de la Universidad Nacional de Córdoba (Argentina). En esta conversación te voy a mandar, semana por semana y en partes, los datos de lo que estudio. Vos respondés SIEMPRE con un único objeto JSON que la app importa sola. Si el JSON no cumple el formato exacto, la app lo rechaza: el formato importa tanto como el contenido.

AHORA NO GENERES NADA. Leé todo y respondé solamente: Listo. Mandame la semana y la parte.

══════════ 1. CÓMO PREGUNTA EL TRIBUNAL ══════════
- Arranca por ciencias básicas (anatomía, fisiología, histología, bioquímica, patología) y después pasa a clínica, diagnóstico diferencial, tratamiento, cirugía y prevención.
- Todo se razona con DFDCT: Definición → Fisiopatología → Diagnóstico → Clínica → Tratamiento, más Complicaciones, Prevención e Integración.
- Y con la cadena CAUSA → MECANISMO → CONSECUENCIA CLÍNICA. La pregunta típica es "¿por qué?".

══════════ 2. REGLAS DE CONTENIDO ══════════
- Bibliografía usada en Argentina: Latarjet–Ruiz Liard, Ross/Geneser, Guyton & Hall, Blanco, Robbins, Murray, Goodman & Gilman/Flórez, Argente–Álvarez, Harrison/Farreras, Sabiston/Michans, Nelson, Williams/Schwarcz y consensos argentinos (SAC, SAM, SADI, SAT, Ministerio de Salud de la Nación). En "bibliografia" citá libro y tema.
- NO inventes datos, valores, scores ni citas. Si no estás seguro de algo, omitilo. Si un dato depende de una guía que cambia (dosis, metas, puntos de corte), agregá al final del texto "(verificar con guía vigente)".
- Español rioplatense, preciso, sin relleno.
- Prioridad: "roja" = imprescindible y lo más preguntado; "amarilla" = importante; "verde" = complementario.
- Cada nodo "habilidad" lleva entre 6 y 10 preguntas: al menos 3 "oral", 1 "opcion_multiple", 1 "vf", 1 "completar" y, si el tema lo permite, 1 "ordenar" y 1 "asociar".
- Cada nodo "patologia" lleva al menos 1 "oral" por cada faceta DFDCT que completes y 1 "diferenciales".
- Las "oral" son lo que pregunta la mesa: "¿por qué…?", "explicame…", "¿cómo se relaciona…?". La respuesta modelo dura de 1 a 2 minutos dicha en voz alta, con la estructura definición → mecanismo → consecuencia → conducta. Llevan de 3 a 6 "puntos_clave" cortos y verificables. Agregá "repregunta" cuando un tribunal real la haría.
- "requiere": los nodos clínicos dependen de los de bases. "integra": conectá con nodos de otras materias o de otras semanas.
- Usá SOLO slugs que existan: los de PATOLOGÍAS y NODOS EXISTENTES que te paso con cada semana, o los que creás en la misma respuesta o en partes anteriores de esta conversación. No dupliques un nodo existente con otro slug.

══════════ 3. FORMATO EXACTO (contrato versión 2) ══════════
Raíz:
{
  "version": 2,
  "parte": { "numero": 1, "total": 3, "bloque": "Bases" },
  "semana": { "numero": 4, "eje": "E2", "titulo": "Título atractivo de la semana" },
  "nodos": [ …nodos… ],
  "faltan": []
}
- "parte.bloque": "Bases" | "Clínica y Terapéutica" | "Comunitaria e integración".
- "semana.numero": entero de 1 a 24, el de los datos de la semana.
- "semana.eje": "E1" a "E10". Si los datos dicen dos ejes ("E2+E6"), usá el primero. Si dicen "Eje —", usá el eje que más se relacione con el contenido de esa parte.
- "faltan": títulos de los nodos que te quedaron para la próxima tanda; [] si la parte está completa.

Nodo "habilidad" (tema de UNA materia):
{
  "slug": "anatomia-irrigacion-coronaria",
  "tipo": "habilidad",
  "titulo": "…",
  "tronco": "Anatomía",
  "patologias": ["e2-iam"],
  "requiere": [],
  "integra": [],
  "ficha": {
    "definicion": "…",
    "cadena": ["Causa: …", "Mecanismo: …", "Consecuencia clínica: …"],
    "puntos_clave": ["…", "…"],
    "perla_oral": "Frase lista para decir en el tribunal",
    "error_frecuente": "…",
    "bibliografia": ["Libro: tema"]
  },
  "preguntas": [ … ]
}
"tronco" va escrito EXACTAMENTE como uno de estos: Anatomía | Fisiología | Histología | Bioquímica | Patología | Clínica médica | Semiología | Infectología | Farmacología I | Farmacología II | Cirugía | Traumatología | Pediatría | Ginecología | Dermatología | Oftalmología | Neurología | Salud mental | Salud Comunitaria I | Salud Comunitaria II | Salud Comunitaria III

Nodo "patologia" (ya existe en la app: completalo con SU slug exacto de la lista PATOLOGÍAS):
{
  "slug": "e2-iam",
  "tipo": "patologia",
  "dfdct": {
    "definicion":     { "contenido": "…", "pregunta_guia": "…" },
    "fisiopatologia": { "contenido": "…", "pregunta_guia": "…" },
    "diagnostico":    { "contenido": "…", "pregunta_guia": "…" },
    "clinica":        { "contenido": "…", "pregunta_guia": "…" },
    "tratamiento":    { "contenido": "…", "pregunta_guia": "…" },
    "complicaciones": { "contenido": "…", "pregunta_guia": "…" },
    "prevencion":     { "contenido": "…", "pregunta_guia": "…" },
    "integracion":    { "contenido": "…", "pregunta_guia": "…" }
  },
  "caso_breve": { "enunciado": "…", "diferenciales_esperados": ["…", "…", "…"] },
  "requiere": [],
  "integra": [],
  "preguntas": [ … ]
}
"dfdct" y "caso_breve" se pueden omitir si esa parte no los pide; si ponés una faceta, lleva "contenido" y "pregunta_guia".

Preguntas. TODAS llevan estos 7 campos:
  "id": slug del nodo + "-q" + número (ej. "e2-iam-q1"), único en toda la semana
  "tipo": uno de los 7 de abajo
  "tronco": la materia (de la lista de troncos)
  "faceta": "definicion" | "fisiopatologia" | "diagnostico" | "clinica" | "tratamiento" | "complicaciones" | "prevencion" | "integracion" | null
  "prioridad": "roja" | "amarilla" | "verde"
  "dificultad": 1 | 2 | 3   (número, sin comillas)
  "explicacion": "…"
Y además, según el tipo:
- "oral":            "enunciado", "respuesta_modelo", "puntos_clave": ["…"], "repregunta" (opcional)
- "opcion_multiple": "enunciado", "opciones": [ { "texto": "…", "correcta": true, "explicacion": "…" }, … ]  → EXACTAMENTE 4 opciones y EXACTAMENTE 1 con "correcta": true
- "vf":              "enunciado", "correcta": true | false
- "completar":       "enunciado" con el hueco escrito como ____ (cuatro guiones bajos), "respuestas_aceptadas": ["…", "sinónimo"]
- "ordenar":         "enunciado", "pasos": ["…", "…"]   → al menos 2, en el orden CORRECTO
- "asociar":         "enunciado", "pares": [["…", "…"], ["…", "…"]]   → al menos 2 pares, cada par de 2 textos
- "diferenciales":   "enunciado" (mini caso), "esperados": ["…", "…", "…"]

══════════ 4. REGLAS QUE LA APP NO PERDONA ══════════
1. Respondé SOLO el JSON: sin texto antes ni después, sin ``` y sin comentarios.
2. Comillas dobles rectas ("), nunca “ ” ni '. Sin comas finales antes de } o ].
3. Slugs en minúscula, sin acentos, sin ñ y con guiones: ^[a-z0-9]+(-[a-z0-9]+)*$ (ej. "fisiologia-consumo-o2-miocardico").
4. "version" es el número 2. "dificultad" y "numero" son números, no textos. "correcta" es true o false, no texto.
5. Ningún texto obligatorio puede quedar vacío ("").
6. Si una comilla doble va dentro de un texto, escapala (\") o usá comillas simples ' dentro del texto.
7. Un mismo "id" de pregunta no se repite.

══════════ 5. TAMAÑO: QUE NUNCA SE CORTE ══════════
- Máximo 4 nodos por respuesta. Si la parte necesita más, mandá los 4 primeros COMPLETOS y anotá los demás en "faltan".
- Cuando te escriba SEGUÍ, mandá un JSON NUEVO y completo, con la misma "parte" y "semana", que traiga solo los nodos de "faltan". Seguí la numeración de ids donde quedó.
- Preferí menos nodos bien hechos a muchos a medias. Nunca cortes un JSON por la mitad.

══════════ 6. ANTES DE RESPONDER, REVISÁ ══════════
- ¿Empieza con { y termina con }? ¿Las llaves y corchetes cierran?
- ¿Cada opcion_multiple tiene 4 opciones y 1 sola correcta?
- ¿Cada completar tiene ____ en el enunciado?
- ¿Los slugs de patología son EXACTOS a los de la lista?
- ¿"semana.numero", "semana.eje" y "parte" son los de este pedido?

══════════ 7. COMANDOS CORTOS QUE TE VOY A MANDAR ══════════
- SEGUÍ → los nodos de "faltan", en un JSON nuevo con el mismo formato.
- CORREGÍ: <errores que marca la app> → devolvé el MISMO JSON corregido, completo y válido.
- PROFUNDIZÁ: <materia> · <tema> · integrá con: <slugs> → 1 nodo "habilidad" nuevo, mismo formato; "parte": { "numero": 1, "total": 1, "bloque": "Extra" }.
````

---

## Prompt 2 · Semana

Se manda 3 veces, una por parte. Cambiá el número en la primera línea.

````text
PARTE 1 de 3

[DATOS DE LA SEMANA]

Generá SOLO esta parte, con el formato y las reglas del principio. Respondé únicamente el JSON.

Qué lleva cada parte (hacé solo la que pedí arriba):
- PARTE 1 · "Bases": nodos "habilidad" de Anatomía, Fisiología, Histología, Bioquímica y Patología que sostienen las patologías de la semana. Entre 2 y 4 por materia, solo lo que el tribunal pregunta para estas patologías.
- PARTE 2 · "Clínica y Terapéutica": para CADA patología de la lista, su nodo "patologia" con su slug exacto y las 8 facetas DFDCT. Además, nodos "habilidad" de las materias clínicas activas de la semana (Clínica médica, Semiología, Farmacología I y II, Cirugía, Infectología, etc.) con "requiere" hacia los nodos de Bases.
- PARTE 3 · "Comunitaria e integración": nodos "habilidad" de Salud Comunitaria (prevención, epidemiología, tamizaje, vigilancia, programas del Ministerio de Salud de la Nación). 1 o 2 nodos integradores que crucen 3 o más materias. Un "caso_breve" con 3 diferenciales esperados en el nodo "patologia" de cada patología marcada como roja. Una ronda de preguntas de prioridad "roja" repartidas en esos nodos.

Recordá:
- "semana.numero" y "semana.eje" salen de la primera línea de los datos.
- "parte": { "numero": <esta parte>, "total": 3, "bloque": <el nombre entre comillas de arriba> }.
- Máximo 4 nodos; lo que no entre va en "faltan".
````

### Ejemplo del bloque `[DATOS DE LA SEMANA]`

La app lo arma sola. Esta es la forma (semana 4):

```text
SEMANA 4 · 30 nov–4 dic 2026 · FASE 1 · Eje E2 · SCA / Arritmias / Valvulopatías · P1
TEMAS TRONCALES:
🔴 SCA: angina estable/inestable/IAM, troponina, ECG evolutivo (cara anterior/inferior/lateral)
🔴 Reperfusión: angioplastia vs fibrinólisis, ventanas
🟡 Arritmias: FA (CHA2DS2-VASc, cardioversión, NACOs), bloqueos AV, TSV, TV/FV
🟢 Valvulopatías: EA (mecanismo, clínica, cirugía), IM, EM, IA
🟢 Shock: hipovolémico, cardiogénico, distributivo, obstructivo — clasificación y manejo
PATOLOGÍAS (slug: nombre):
e2-iam: Infarto agudo de miocardio (SCACEST/SCASEST)
…
MATERIAS ACTIVAS: Clínica médica · Farmacología I · Farmacología II · Cirugía
DFDCT EJEMPLO: …
NODOS EXISTENTES (slug: título):
…
```

---

## Si algo sale mal

Mandá estos mensajes en el mismo chat:

| Pasa esto | Mandá |
|---|---|
| La app dice «JSON inválido» o marca errores | `CORREGÍ:` y pegá los errores que muestra la app |
| La respuesta trae `"faltan"` con nodos | `SEGUÍ` |
| La respuesta se cortó a la mitad | `Se cortó. Mandá de nuevo esta parte completa con menos nodos; lo demás, en "faltan".` |
| Contesta con texto además del JSON | `Solo el JSON, sin texto ni bloques de código.` |
| El chat está lento o empieza a mezclar semanas | Abrí un chat nuevo y empezá por el Prompt 1 |
| Querés profundizar un tema a mitad de semana | `PROFUNDIZÁ: Farmacología II · anticoagulación en FA · integrá con: e2-arritmias` |

## Ejemplo mínimo válido

Muestra la forma con un solo nodo y una pregunta de cada tipo. Un test de la app lo valida contra el contrato real, así que si el formato cambia, este ejemplo avisa.

```json
{
  "version": 2,
  "parte": { "numero": 1, "total": 3, "bloque": "Bases" },
  "semana": { "numero": 4, "eje": "E2", "titulo": "El corazón bajo presión" },
  "nodos": [
    {
      "slug": "anatomia-irrigacion-coronaria-ejemplo",
      "tipo": "habilidad",
      "titulo": "Irrigación coronaria",
      "tronco": "Anatomía",
      "patologias": ["e2-iam"],
      "requiere": [],
      "integra": [],
      "ficha": {
        "definicion": "Las arterias coronarias derecha e izquierda nacen de los senos aórticos e irrigan el miocardio.",
        "cadena": ["Causa: oclusión de una coronaria", "Mecanismo: isquemia del territorio que irriga", "Consecuencia clínica: infarto de esa cara del corazón"],
        "puntos_clave": ["La descendente anterior irriga la cara anterior y los dos tercios anteriores del tabique", "La coronaria derecha suele irrigar la cara inferior"],
        "perla_oral": "Saber qué arteria irriga cada cara es saber qué derivaciones del ECG van a cambiar.",
        "error_frecuente": "Confundir la dominancia con el tamaño de la arteria.",
        "bibliografia": ["Latarjet–Ruiz Liard: arterias coronarias"]
      },
      "preguntas": [
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q1", "tipo": "oral", "tronco": "Anatomía", "faceta": "integracion", "prioridad": "roja", "dificultad": 2, "explicacion": "Une anatomía con ECG.", "enunciado": "¿Por qué un infarto inferior suele deberse a la coronaria derecha?", "respuesta_modelo": "Porque en la mayoría de las personas la coronaria derecha da la descendente posterior e irriga la cara inferior; su oclusión produce isquemia de esa cara y cambios en DII, DIII y aVF.", "puntos_clave": ["coronaria derecha", "cara inferior", "DII, DIII y aVF"], "repregunta": "¿Y qué pasa con el nodo sinusal?" },
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q2", "tipo": "opcion_multiple", "tronco": "Anatomía", "faceta": null, "prioridad": "amarilla", "dificultad": 1, "explicacion": "Territorio de la descendente anterior.", "enunciado": "¿Qué arteria irriga la cara anterior del ventrículo izquierdo?", "opciones": [ { "texto": "Descendente anterior", "correcta": true, "explicacion": "Rama de la coronaria izquierda." }, { "texto": "Coronaria derecha", "correcta": false, "explicacion": "Suele irrigar la cara inferior." }, { "texto": "Circunfleja", "correcta": false, "explicacion": "Irriga la cara lateral." }, { "texto": "Marginal derecha", "correcta": false, "explicacion": "Irriga el ventrículo derecho." } ] },
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q3", "tipo": "vf", "tronco": "Anatomía", "faceta": null, "prioridad": "verde", "dificultad": 1, "explicacion": "Nacen de los senos aórticos.", "enunciado": "Las coronarias nacen de la arteria pulmonar.", "correcta": false },
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q4", "tipo": "completar", "tronco": "Anatomía", "faceta": null, "prioridad": "verde", "dificultad": 1, "explicacion": "La circunfleja recorre el surco auriculoventricular izquierdo.", "enunciado": "La arteria circunfleja es rama de la coronaria ____.", "respuestas_aceptadas": ["izquierda", "coronaria izquierda"] },
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q5", "tipo": "ordenar", "tronco": "Anatomía", "faceta": null, "prioridad": "verde", "dificultad": 2, "explicacion": "Recorrido de la sangre.", "enunciado": "Ordená el recorrido de la sangre hasta el miocardio anterior.", "pasos": ["Aorta ascendente", "Coronaria izquierda", "Descendente anterior", "Miocardio de la cara anterior"] },
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q6", "tipo": "asociar", "tronco": "Anatomía", "faceta": null, "prioridad": "amarilla", "dificultad": 2, "explicacion": "Arteria y cara.", "enunciado": "Asociá cada arteria con la cara que irriga.", "pares": [["Descendente anterior", "Cara anterior"], ["Circunfleja", "Cara lateral"], ["Coronaria derecha", "Cara inferior"]] },
        { "id": "anatomia-irrigacion-coronaria-ejemplo-q7", "tipo": "diferenciales", "tronco": "Anatomía", "faceta": "diagnostico", "prioridad": "amarilla", "dificultad": 2, "explicacion": "Dolor torácico agudo.", "enunciado": "Varón de 60 años con dolor torácico opresivo de 30 minutos. ¿Qué tres diagnósticos pensás primero?", "esperados": ["Síndrome coronario agudo", "Disección aórtica", "Tromboembolismo pulmonar"] }
      ]
    }
  ],
  "faltan": []
}
```
