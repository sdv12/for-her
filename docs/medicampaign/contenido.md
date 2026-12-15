# Contenido de campaña incluido en la app

Los JSON de cada semana viven en `public/contenido/campaign/semana-N/` (uno por parte, por ejemplo `6-1-parte.json`).
Viajan con cada versión: al abrir la app se aplican solos los que falten o cambiaron, en cualquier dispositivo y sin internet
(el service worker los guarda al instalarse). Ya no hace falta pegarlos ni subirlos desde el Briefing.

Para sumar una semana:

1. Crear la carpeta `public/contenido/campaign/semana-N/` y guardar ahí cada respuesta de la IA como `.json`
   (si una parte vino cortada y se pidió SEGUÍ, va como otro archivo: `6-1b-parte.json`).
2. `node scripts/contenido.mjs` actualiza el índice (también corre solo en `pnpm build`).
3. `npx vitest run lib/medicampaign` valida cada archivo contra el contrato y que sea de esa semana.
4. Deploy.

Si un archivo cambia, se vuelve a aplicar: se actualizan las fichas; las preguntas con ids que ya existen no se duplican.
