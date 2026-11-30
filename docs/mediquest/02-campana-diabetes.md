# MediQuest — Campaña 1: Diabetes Mellitus (paso 2, parte A)

Estado: borrador para revisión médica. Fecha: 2026-11-28.
Matriz: eje 2.1 "Diabetes, metabolismo y complicaciones" del plan de estudio integrado (`lib/programa/ejes.ts`), prioridad P1.
El guion completo de la primera misión está en `03-mision-1-1-maria.md`.

---

## 1. Objetivos de la campaña

Al terminar la campaña, el estudiante tiene que poder, sin apoyo:

1. Definir diabetes, prediabetes, insulinorresistencia, cetoacidosis, estado hiperosmolar e hipoglucemia, y clasificar la diabetes según la ADA y la SAD.
2. Explicar la regulación normal de la glucemia (insulina, glucagón, incretinas, hígado, músculo, tejido adiposo y riñón) y desde ahí **cada síntoma, signo y valor de laboratorio** de la diabetes.
3. Hacer y fundamentar el diagnóstico (criterios, confirmación, limitaciones de cada prueba) y clasificar al paciente, sabiendo qué dato haría dudar.
4. Reconocer, diagnosticar y manejar las complicaciones agudas, priorizando fluidos, insulina y potasio, y explicando cada paso.
5. Explicar el mecanismo de las complicaciones crónicas y organizar su tamizaje y prevención.
6. Elegir y justificar el tratamiento según el paciente: mecanismo, indicaciones, contraindicaciones, efectos adversos y monitoreo de cada fármaco.
7. Integrar la diabetes con anatomía, patología, oftalmología, nefrología, infectología, cirugía, dermatología, pediatría, obstetricia, traumatología y salud comunitaria, según las filas del eje.
8. Defender todo lo anterior en un oral.

## 2. Cobertura de la matriz: fila por fila

Cada fila del eje 2.1 tiene que quedar cubierta por conceptos y por al menos una misión. Un test va a verificarlo cuando el contenido pase a código.

| Materia (fila del eje) | Qué exige la matriz | Dónde se cubre |
|---|---|---|
| Bioquímica (central) | Metabolismo de la glucosa, insulina y glucagón, cetogénesis | Arco 2 completo; porqués de la misión 1.1; misión 4.1 (cetoacidosis) |
| Fisiología (secundaria) | Regulación hormonal de la glucemia | Arco 2; escalera del porqué de la poliuria, la polidipsia y el peso |
| Semiología (secundaria) | Examen del pie, signos de deshidratación | Misiones 1.1, 4.1, 5.3 |
| Clínica médica (central) | Diagnóstico, tratamiento, complicaciones agudas y crónicas | Toda la campaña |
| Anatomía (central) | Páncreas endocrino e irrigación, riñón, retina, nervios periféricos y pie | Misión 1.1 (páncreas, riñón), 5.1 (retina), 5.2 (riñón), 5.3 (pie y nervios) |
| Patología (central) | DM1 y DM2, lesión vascular, aterosclerosis, nefropatía, neuropatía | Arcos 2 y 5 |
| Farmacología II (central) | Insulinas y antidiabéticos | Misión 1.1 (metformina), arco 4 (insulina EV), bloque de farmacología, misión 3.2 |
| Farmacología I (secundaria) | Estatinas, IECA o ARA II, antiagregación | Misión 1.1 (tiazida, IECA, estatina), 5.4 |
| Infectología (central) | Piel y partes blandas, pie infectado, infecciones urinarias | Misión 5.3; porqués de la candidiasis y la ITU |
| Dermatología (secundaria) | Dermopatía, infecciones cutáneas, úlceras, pie | Acantosis y candidiasis (1.1), úlceras (5.3) |
| Oftalmología (secundaria) | Retinopatía, catarata y glaucoma | Misión 1.1 (visión borrosa, fondo de ojo), 5.1 |
| Cirugía (secundaria) | Pie complicado, desbridamiento, amputación | Misión 5.3 |
| Pediatría (central) | DM1, cetoacidosis, hipoglucemia, educación familiar | Misiones 3.1 y 4.1 |
| Ginecología (central) | Diabetes pregestacional y gestacional | Misión 1.1 (hijo macrosómico), misión 6.1 |
| Traumatología (secundaria) | Pie desde lo osteoarticular, Charcot, amputación | Misión 5.3 |
| Salud Comunitaria II (central) | Pesquisa, factores de riesgo, seguimiento, adherencia | Misión 1.1 (cierre), misión 6.2 |
| Salud Comunitaria III (secundaria) | Prevalencia, complicaciones evitables, cuidados crónicos | Misión 6.2 |

## 3. Mapa de conceptos

Los conceptos son la unidad de dominio. Cada uno se medirá en los cinco niveles (reconoce, recuerda, explica, aplica, integra). Entre paréntesis, la categoría y las materias.

### Arco 1. Fundamentos
- `dm-definicion` — Definición de diabetes mellitus (definición; clínica médica, patología).
- `dm-epidemiologia` — Prevalencia en Argentina y en el mundo, subdiagnóstico (salud pública; SC II, SC III).
- `dm-factores-riesgo` — Factores de riesgo de DM2: modificables y no modificables (salud pública; SC II).
- `prediabetes` — Glucemia alterada en ayunas, tolerancia alterada y HbA1c 5,7–6,4 % (definición; clínica).
- `dm-clasificacion` — DM1, DM2, gestacional y tipos específicos (clasificación; clínica, pediatría, ginecología).
- `dm-tipos-especificos` — MODY, diabetes por enfermedad pancreática, por fármacos (corticoides, tiazidas, antipsicóticos), postrasplante (clasificación; farmacología, clínica).
- `lada` — Diabetes autoinmune del adulto (clasificación; clínica).
- `sindrome-metabolico` — Definición y componentes (definición; clínica, SC II).

### Arco 2. Bases biomédicas y mecanismos
- `pancreas-anatomia` — Ubicación, partes, relaciones y drenaje venoso al sistema porta (anatomía).
- `pancreas-irrigacion` — Arcadas pancreaticoduodenales, ramas de la esplénica (anatomía).
- `islote-histologia` — Islotes de Langerhans: células alfa, beta, delta y PP; proporciones e irrigación (histología).
- `insulina-sintesis` — Preproinsulina, proinsulina, insulina y péptido C (bioquímica, histología).
- `insulina-secrecion` — Glucosa, GLUT, glucoquinasa, ATP, canal K-ATP, despolarización, calcio, exocitosis; secreción bifásica (fisiología, bioquímica, farmacología).
- `insulina-receptor` — Receptor tirosina quinasa, IRS, PI3K-Akt (metabólica) y MAPK (crecimiento) (bioquímica).
- `glut4` — Translocación de GLUT4 en músculo y tejido adiposo (bioquímica, fisiología).
- `insulina-acciones` — Acciones en hígado, músculo y tejido adiposo (fisiología).
- `glucagon` — Secreción y acciones; relación insulina/glucagón (fisiología, bioquímica).
- `incretinas` — GLP-1 y GIP, efecto incretina, DPP-4 (fisiología, farmacología).
- `glucemia-regulacion` — Ayuno, posprandial y contrarregulación (fisiología).
- `gluconeogenesis-glucogenolisis` — Fuentes de glucosa hepática y su control (bioquímica).
- `lipolisis-cetogenesis` — Lipasa sensible a hormonas, ácidos grasos, CPT-1, malonil-CoA, cuerpos cetónicos (bioquímica).
- `rinon-manejo-glucosa` — Filtración, reabsorción por SGLT2 y SGLT1, transporte máximo, umbral renal (fisiología, anatomía).
- `osmolaridad-sed-adh` — Osmorreceptores, sed y ADH (fisiología).
- `insulinorresistencia` — Definición y mecanismos: grasa visceral, ácidos grasos libres, lípidos ectópicos, adipoquinas e inflamación (fisiopatología; patología).
- `celula-beta-falla` — Glucotoxicidad, lipotoxicidad, amiloide del islote (IAPP), estrés del retículo (fisiopatología; patología).
- `octeto-defronzo` — Los ocho órganos de la hiperglucemia en DM2 (fisiopatología; integración).
- `dm1-autoinmunidad` — Insulitis, autoanticuerpos (GAD, IA-2, ZnT8, insulina), estadios de la DM1 (fisiopatología; patología, pediatría).
- `dm1-vs-dm2-fisiopatologia` — Déficit absoluto frente a resistencia con falla progresiva (integración).

### Arco 3. Clínica y diagnóstico
- `poliuria` — Definición (más de 3 litros por día en adultos) y diferencia con polaquiuria y nicturia (semiología).
- `diuresis-osmotica` — Mecanismo (fisiopatología).
- `polidipsia` — Mecanismo: hiperosmolaridad e hipovolemia (fisiopatología).
- `perdida-peso-dm` — Glucosuria calórica, catabolismo y deshidratación (fisiopatología).
- `polifagia` — Por qué es menos frecuente en DM2 (semiología).
- `vision-borrosa-osmotica` — Cambios osmóticos del cristalino (fisiopatología; oftalmología).
- `acantosis-nigricans` — Hiperinsulinemia y receptores de IGF-1 (semiología; dermatología).
- `infecciones-dm` — Candidiasis, ITU e infecciones de piel: por qué son más frecuentes (fisiopatología; infectología).
- `dm-criterios` — Criterios diagnósticos y cuándo hace falta confirmar (diagnóstico).
- `hba1c` — Glicación de la hemoglobina, qué período refleja, limitaciones (diagnóstico; bioquímica, hematología).
- `ptog` — Indicación y técnica (diagnóstico).
- `peptido-c-anticuerpos` — Cuándo pedirlos y qué indican (diagnóstico).
- `dm-diferencial` — DM1, DM2, LADA, MODY y secundaria: qué datos orientan (diagnóstico; integración).

### Arco 4. Complicaciones agudas
- `cad-definicion`, `cad-fisiopatologia`, `cad-criterios`, `cad-potasio`, `cad-tratamiento`, `cad-resolucion`, `cad-edema-cerebral` (pediatría).
- `ehh-definicion`, `ehh-fisiopatologia`, `ehh-tratamiento`, `cad-vs-ehh`.
- `cetosis-dm2-residual` — Por qué la DM2 rara vez hace cetoacidosis: la insulina residual alcanza para frenar la lipólisis.
- `cad-euglucemica` — Por iSGLT2, embarazo o ayuno (farmacología, ginecología).
- `hipoglucemia-definicion` — Niveles 1, 2 y 3 (definición).
- `hipoglucemia-contrarregulacion` — Glucagón, adrenalina, cortisol y GH; hipoglucemia inadvertida (fisiología).
- `hipoglucemia-causas` — Insulina, sulfonilureas, alcohol, insuficiencia renal (farmacología).
- `hipoglucemia-tratamiento` — Regla de los 15, glucagón y dextrosa (tratamiento).
- `anion-gap`, `sodio-corregido`, `osmolaridad-calculada` — Cálculos que se aplican en las agudas (diagnóstico; bioquímica).

### Arco 5. Crónicas y manejo
- Tratamiento general: `dm-objetivos` (HbA1c individualizada), `dm-tratamiento-no-farmacologico` (nutrición, actividad física, educación), `dm-algoritmo` (primera línea y escalamiento según comorbilidades).
- Farmacología:
  - `metformina`.
  - `sulfonilureas`.
  - `isglt2`.
  - `ar-glp1`.
  - `idpp4`.
  - `tiazolidinedionas`.
  - `insulinas-tipos` (rápidas, intermedias y basales; perfiles).
  - `insulina-esquemas` (basal, basal-bolo, corrección).
  - `insulina-inicio-dm2`.
  - `farmacos-que-elevan-glucemia` (corticoides, tiazidas, antipsicóticos atípicos, betabloqueantes no selectivos que enmascaran hipoglucemias).
- Microvasculares:
  - Mecanismos: `microangiopatia-mecanismos` (vía del poliol, AGE, PKC, hexosaminas, estrés oxidativo) y `macro-vs-micro` (diferencias).
  - Retinopatía: `retina-anatomia`, `retinopatia-clasificacion`, `retinopatia-tamizaje`, `retinopatia-tratamiento`.
  - Riñón: `nefron-glomerulo`, `nefropatia-mecanismos` (hiperfiltración, expansión mesangial, Kimmelstiel-Wilson), `albuminuria-cociente`, `erc-estadios-kdigo`, `nefroproteccion` (IECA o ARA II, iSGLT2).
  - Neuropatía: `neuropatia-tipos`.
- Pie diabético: `pie-anatomia`, `pie-fisiopatologia` (neuropatía, isquemia, infección), `pie-examen` (monofilamento, diapasón, pulsos, ITB), `pie-clasificaciones` (Wagner, IWGDF/IDSA, Texas), `charcot`, `pie-infectado-tratamiento`, `pie-prevencion`.
- Riesgo cardiovascular: `riesgo-cv-dm`, `estatina-dm`, `hta-dm` (metas), `antiagregacion-dm`.
- Embarazo: `dbt-gestacional-tamizaje`, `macrosomia-mecanismo` (hipótesis de Pedersen), `dbt-pregestacional`.
- Salud pública: `dm-prevencion-niveles`, `dm-tamizaje-poblacional`, `dm-programa-cronicos` (seguimiento, adherencia, cobertura).

Estimación: unos 120 conceptos. La misión 1.1 usa 46, detallados en su guion.

### Relaciones que la campaña explota a propósito

- `insulinorresistencia` ↔ hígado graso, SOP, síndrome metabólico, acantosis y aterosclerosis (lleva a otras campañas).
- `rinon-manejo-glucosa` ↔ `isglt2` ↔ `cad-euglucemica` (el mismo transportador explica un síntoma, un fármaco y una complicación).
- `insulina-secrecion` (canal K-ATP) ↔ `sulfonilureas` ↔ `hipoglucemia-causas`.
- `lipolisis-cetogenesis` ↔ `cetosis-dm2-residual` ↔ `cad-fisiopatologia`.
- `osmolaridad-sed-adh` ↔ `ehh-fisiopatologia` ↔ hiponatremia (aparece en la campaña de nefrología).
- `macrosomia-mecanismo` ↔ hipoglucemia neonatal (pediatría).

## 4. Misiones

Las misiones de historia clínica son largas a propósito: recorren la clínica y bajan con la escalera del porqué a todas las materias del eje. Las misiones cortas sirven para repasar.

| # | Misión | Tipo | Qué enseña sobre todo | Casos rápidos que se suman |
|---|---|---|---|---|
| 1.1 | **María, 52 años: sed, poliuria y pérdida de peso** | Historia clínica larga | Definición, clasificación, diagnóstico, fisiología normal y DM2, primer tratamiento, tamizaje de complicaciones. Toca las 17 filas del eje. | `dm2`, `dm2-diagnostico-mujer` |
| 1.2 | Rescate: el riñón y la glucosa | Corta (10 min) | Umbral renal, SGLT2, diuresis osmótica | — |
| 2.1 | Laboratorio misterioso | Corta | HbA1c discordante (anemia, hemoglobinopatía, embarazo) | — |
| 3.1 | **Tomás, 9 años: se hace pis de nuevo y bajó de peso** | Historia clínica larga | DM1: autoinmunidad, péptido C, insulinoterapia, educación familiar | `cad-debut-nina` |
| 3.2 | **Ernesto, 47 años: ¿tipo 1 o tipo 2?** | Historia clínica | LADA, MODY, anticuerpos, cuándo insulinizar | `lada` |
| 4.1 | **Guardia: Lucía, 19 años, vómitos y respiración rápida** | Historia clínica larga, con tiempo | Cetoacidosis completa: criterios, cálculos, fluidos, insulina, potasio, resolución, edema cerebral | `cetoacidosis`, `cetoacidosis-adulto`, `cad-euglucemica` |
| 4.2 | **Guardia: Don Aurelio, 81 años, somnoliento** | Historia clínica | Estado hiperosmolar, diferencias con la cetoacidosis, sodio corregido | `estado-hiperosmolar` |
| 4.3 | Hipoglucemia en tres pacientes | Misión de comparación | Insulina, glibenclamida con insuficiencia renal, alcohol | `hipoglucemia`, `hipoglucemia-glibenclamida`, `hipoglucemia-alcohol` |
| 5.1 | **Raúl, 60 años: ve manchas** | Historia clínica | Retinopatía: anatomía de la retina, clasificación, tamizaje, láser y anti-VEGF | `retinopatia-diabetica` |
| 5.2 | **Marta, 63 años: albuminuria en aumento** | Historia clínica | Nefropatía: mecanismos, KDIGO, nefroprotección, ajuste de fármacos | `erc-nefropatia-diabetica` |
| 5.3 | **Héctor, 66 años: la herida del pie que no cierra** | Historia clínica larga | Pie diabético: anatomía, neuropatía, isquemia, infección, clasificaciones, cirugía y prevención | `pie-diabetico`, `pie-diabetico-isquemico`, `polineuropatia-diabetica` |
| 5.4 | Riesgo cardiovascular | Debate | Estatinas, metas de presión, antiagregación, iSGLT2 y arGLP-1 con beneficio cardiovascular | `scasest-mujer-diabetica` |
| 6.1 | **Paula, 31 años, 26 semanas: la prueba de glucosa** | Historia clínica | Diabetes gestacional: tamizaje, metas, insulina, repercusiones fetales | `diabetes-gestacional` |
| 6.2 | El centro de salud | Misión de salud comunitaria | Prevención, pesquisa, programa de crónicos, adherencia | — |
| X | **Examen integrador de la campaña** | Examen escrito más oral | Todo | — |

Además, cada misión genera automáticamente una **revancha** con lo que salió mal.

## 5. Progresión dentro de la campaña

- La misión 1.1 está abierta desde el inicio.
- **El arco 4 (agudas) se desbloquea** cuando `insulina-acciones`, `lipolisis-cetogenesis` y `rinon-manejo-glucosa` llegan a "explica". Si no, se ofrece la misión de rescate.
- **El arco 5** se desbloquea con `dm-criterios` y `dm-clasificacion` en "aplica".
- **El examen integrador** se habilita con el 70 % de los conceptos centrales en "aplica".
- **Credenciales:** "Diagnostica y clasifica" (misiones 1.1, 3.1 y 3.2 sin pistas), "Maneja la cetoacidosis" (4.1 en modo examen sin riesgo clínico) y "Cuida el pie" (5.3).

## 6. Examen integrador

- **Escrito:** 30 ítems que cubren las 12 categorías de contenido y los niveles 2 a 5, con como máximo un tercio de elección.
- **Caso:** una historia clínica nueva y corta con giro (por ejemplo, una DM2 con iSGLT2 que hace cetoacidosis euglucémica en un posoperatorio).
- **Oral:** el Dr. Vega elige 3 temas entre los más débiles del jugador y uno al azar, con repreguntas.
- **Devolución:** dominio por concepto, errores conceptuales, calibración y misiones de rescate.

## 7. Bibliografía de la campaña

Estado inicial: todas las citas como **referencia general** hasta verificarlas. No se citan capítulos ni páginas sin haberlos visto.

| Tipo de contenido | Fuentes previstas | Cómo se verifica |
|---|---|---|
| Anatomía (páncreas, riñón, retina, pie) | Latarjet; Moore | Referencia general salvo fragmento provisto |
| Histología (islote, glomérulo, retina) | Ross; Junqueira | Ídem |
| Fisiología (insulina, glucagón, riñón, sed) | Guyton y Hall; Ganong | Ídem |
| Bioquímica (metabolismo, cetogénesis) | Bibliografía de Bioquímica de la cátedra | A confirmar con el programa de la materia |
| Patología (DM1, DM2, micro y macroangiopatía) | Robbins y Cotran | Referencia general |
| Semiología | Argente-Álvarez | Referencia general |
| Clínica y criterios | Sociedad Argentina de Diabetes (guías y consensos); Ministerio de Salud de la Nación (Guía de práctica clínica nacional sobre diagnóstico y tratamiento de la DM2); ADA, Standards of Care (edición vigente) | Verificables por web: se confirma la edición y el punto antes de marcarlas como verificadas |
| Agudas | ADA, consenso de crisis hiperglucémicas; ISPAD para pediatría | Verificables por web |
| Pie diabético | IWGDF (guías vigentes); consenso argentino si existe | Verificable por web |
| Riñón | KDIGO, diabetes en ERC | Verificable por web |
| Farmacología | Goodman & Gilman; Katzung; prospectos de ANMAT | Referencia general; ANMAT verificable |
| Salud pública | Encuesta Nacional de Factores de Riesgo (Ministerio de Salud y INDEC) | Verificable por web |

Antes de publicar la misión 1.1 hay que verificar cuatro puntos contra la guía vigente: los criterios diagnósticos y la regla de confirmación, el umbral de filtrado para la metformina, cuándo insulinizar al diagnóstico y el tamizaje al diagnóstico de la DM2.
