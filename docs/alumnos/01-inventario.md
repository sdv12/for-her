# Modo alumnos · 1. Inventario: qué es personal y qué es general

Objetivo: el mismo código sirve dos sitios.

- **Personal** (for-her-estudio): queda como está.
- **General**, para otros alumnos: cada uno elige las materias que ya aprobó y la app le arma el programa, los casos y el juego.

Reglas:

- El contenido sigue siendo estático, dentro del repo.
- Lo único de cada persona es su progreso, que se guarda en el navegador.

## A. Personal: no entra al modo general

| Qué | Dónde | Qué hacer en modo general |
| --- | --- | --- |
| Marca «For her» | `app/layout.tsx`, `app/manifest.ts`, `components/shell/Logo.tsx`, `InstallApp.tsx`, `FocusRuntime.tsx`, `SettingsView.tsx` | Nombre propio del modo general, tomado de la configuración |
| Datos iniciales: «Cronograma examen integrador», 5 semanas de octubre 2026 con días ya hechos | `lib/mock/seed.ts` (`buildSeed`) | Arrancar vacío y pasar por la pantalla de inicio (elegir materias) |
| Plan maestro del examen de reingreso FCM-UNC (24 semanas, 4 fases) | `lib/plan-maestro.ts`, `docs/plan-maestro.md`, `components/features/plan-import/sources.tsx` | Fuera del modo general: es tu situación, no la de cualquier alumno |
| MediCampaign: semillas armadas sobre tu plan maestro | `lib/medicampaign/seed/plan-maestro.json`, `semana-4.json`, `public/contenido/campaign/semana-1…5` | El recorrido semanal se arma a partir de las materias elegidas (ver D) |

## B. General: ya sirve a cualquier alumno

- **Casos clínicos**: 838, en `lib/cases`, con área, nivel, frecuencia y fuentes.
- **MediQuest**: 9 campañas en `lib/mediquest/content`.
- **Programa FCM-UNC**:
  - 20 materias troncales por año, con unidades (`lib/programa/materias.ts`);
  - 10 ejes clínicos y problemas complementarios (`ejes.ts`);
  - el cruce materia → casos (`match.ts`).
- **Herramientas**: tarjetas con repaso espaciado, preguntas de examen, errores, simulacro, foco y tablero.
- **El juego**:
  - el hub, con robot, salas y vestuario;
  - el tablero de subida;
  - el personaje (Sergio, el único personaje).
- **Ruta de 12 semanas** por ejes (`lib/programa/ruta.ts`). Es genérica, pero está pensada para integrar todo. En modo general conviene ofrecerla solo a quien tenga la mayoría de las materias aprobadas.

## C. Lo que falta para personalizar por materias aprobadas

1. **Lista completa de materias.**
   - Hay 20 troncales con contenido.
   - Hay 13 «otras» que solo tienen nombre (`OTRAS_MATERIAS`).
   - La pantalla de inicio necesita la lista entera por año.
2. **Correlatividades.**
   - No están cargadas.
   - Hacen falta para saber qué puede rendir cada uno.
   - Tienen que salir de la fuente oficial de la FCM-UNC, sin inventarlas.
3. **Vínculo de cada contenido con su materia.**
   - Los casos ya tienen uno: el cruce por área y palabras clave.
   - Falta en las campañas de MediQuest y en los nodos de MediCampaign.
4. **El perfil del alumno**:
   - materias aprobadas;
   - qué está rindiendo y para cuándo.

   Son pocos datos y entran en la base del navegador, en `profile`.

## D. Problema técnico a resolver antes de crecer

Los 838 casos van en un solo archivo de **4,8 MB** (1,5 MB comprimido). Se descarga en estas pantallas:

- Hoy, que es la pantalla inicial;
- Ajustes;
- todas las de Programa.

Pasa porque `lib/agenda.ts` y `lib/programa/match.ts` importan todos los casos.

Con más materias, esto solo crece. Hay que cargar los casos por materia o por área, y solo cuando se abren. Esto mejora también tu sitio.

## E. Próximos pasos propuestos

1. **Configuración por modo** (hecho: `lib/perfil.ts`; nombre del modo general: Antibocha; los dos sitios están en direcciones distintas, así que sus datos guardados no se mezclan y no hizo falta otra clave).
   - Una variable de entorno: `NEXT_PUBLIC_PERFIL=personal | general`. Por defecto `personal`, así tu sitio no cambia.
2. **Carga de casos por partes** (punto D).
3. **Pantalla de inicio del modo general:**
   - materias aprobadas por año;
   - qué rinde y cuándo;
   - el programa filtrado.
4. **Segundo sitio en Netlify** desde el mismo repo, con `NEXT_PUBLIC_PERFIL=general`.
5. **Después:**
   - correlatividades oficiales;
   - vincular MediQuest y MediCampaign con las materias;
   - exportar e importar el progreso.
