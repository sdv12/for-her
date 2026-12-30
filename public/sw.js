// Service worker de For her: guarda la app para que abra sin internet (los datos ya viven en el navegador).
// - Páginas: primero internet (siempre lo último); si no hay, la copia guardada de esa pantalla o la de Hoy.
// - /_next/static: nunca cambian (tienen un código en el nombre), se guardan una vez.
// - Cada caso clínico que abrís queda guardado para jugarlo sin conexión.
// La versión llega por ?v= al registrarlo: cada deploy usa una caché nueva y borra la vieja.
const VERSION = new URL(self.location).searchParams.get("v") || "dev";
const CACHE = `forher-${VERSION}`;
const PAGES = [
  "/hoy",
  "/plan",
  "/tablero",
  "/tarjetas",
  "/tarjetas/repasar",
  "/preguntas",
  "/simulacro",
  "/errores",
  "/foco",
  "/registros",
  "/temario",
  "/casos",
  "/casos/rapidos",
  "/casos/repaso",
  "/casos/mision/m11-maria",
  "/casos/mision/m21-raul",
  "/casos/mision/m31-elsa",
  "/casos/mision/m41-florencia",
  "/casos/mision/m51-fernando",
  "/casos/mision/m61-joaquin",
  "/casos/mision/m71-tomas",
  "/casos/mision/m81-roberto",
  "/casos/mision/m91-agustina",
  "/casos/mision/m101-javier",
  "/casos/mision/m111-facundo",
  "/casos/mision/m121-ramon",
  "/casos/mision/m131-patricia",
  "/casos/mision/m141-gabriel",
  "/casos/mision/m151-carmen",
  "/casos/mision/m161-andres",
  "/casos/mision/m171-camila",
  "/casos/mision/m181-francesca",
  "/casos/mision/m191-carlos",
  "/casos/mision/m201-laura",
  "/casos/mision/m211-carolina",
  "/casos/mision/m221-beatriz",
  "/casos/mision/m231-diego",
  "/casos/mision/m241-isabella",
  "/casos/mision/m251-valeria",
  "/casos/mision/m261-santiago",
  "/casos/mision/m271-luciana",
  "/casos/mision/m281-gonzalo",
  "/casos/mision/m291-micaela",
  "/casos/mision/m301-bruno",
  "/casos/mision/m311-julieta",
  "/casos/mision/m321-josefina",
  "/casos/mision/m331-hernan",
  "/casos/mision/m341-monica",
  "/casos/mision/m351-rodolfo",
  "/casos/mision/m361-nelida",
  "/casos/mision/m371-abril",
  "/casos/mision/m381-clara",
  "/casos/mision/m391-silvia",
  "/casos/mision/m401-hector",
  "/casos/mision/m411-valentin",
  "/casos/mision/m421-ricardo",
  "/casos/mision/m431-lautaro",
  "/casos/mision/m441-alberto",
  "/casos/mision/m451-jorge",
  "/casos/mision/m461-rocio",
  "/casos/mision/m471-marcelo",
  "/casos/mision/m481-ian",
  "/rpg",
  "/rpg/biblioteca",
  "/rpg/tribunal",
  "/rpg/tribunal/diabetes",
  "/rpg/tribunal/hta",
  "/rpg/tribunal/sepsis",
  "/rpg/tribunal/nac",
  "/rpg/tribunal/preeclampsia",
  "/rpg/tribunal/ira",
  "/rpg/tribunal/biliar",
  "/rpg/tribunal/traumatismo-craneo",
  "/rpg/tribunal/quemaduras",
  "/rpg/tribunal/ojo-rojo",
  "/rpg/tribunal/mujer",
  "/rpg/tribunal/ictericia-neonatal",
  "/rpg/tribunal/fracturas",
  "/rpg/tribunal/consumo-alcohol",
  "/rpg/tribunal/cancer-colorrectal",
  "/rpg/tribunal/artritis",
  "/rpg/tribunal/anticoncepcion",
  "/rpg/tribunal/delirium",
  "/rpg/tribunal/lesion-renal-aguda",
  "/rpg/tribunal/hepatitis",
  "/rpg/tribunal/ulcera",
  "/rpg/tribunal/hemorragias",
  "/rpg/tribunal/tiroides",
  "/rpg/tribunal/cirrosis",
  "/rpg/tribunal/trauma",
  "/rpg/tribunal/its",
  "/rpg/tribunal/abdomen",
  "/rpg/tribunal/exantemas",
  "/rpg/tribunal/dengue",
  "/rpg/tribunal/chagas",
  "/rpg/tribunal/vih",
  "/rpg/tribunal/tbc",
  "/rpg/tribunal/epilepsia",
  "/rpg/tribunal/anafilaxia",
  "/rpg/tribunal/anemia",
  "/rpg/tribunal/erc",
  "/rpg/tribunal/epoc",
  "/rpg/tribunal/embarazo",
  "/rpg/tribunal/meningitis",
  "/rpg/tribunal/tev",
  "/rpg/tribunal/asma",
  "/rpg/tribunal/coronaria",
  "/rpg/tribunal/depresion",
  "/rpg/tribunal/diarrea",
  "/rpg/tribunal/acv",
  "/rpg/tribunal/urinaria",
  "/rpg/tribunal/ic",
  "/rpg/hospital",
  "/rpg/hospital/cad-lucia",
  "/rpg/detective",
  "/rpg/detective/det-ehh-elena",
  "/rpg/duelo",
  "/rpg/duelo/duelo-dm1-dm2",
  "/rpg/duelo/duelo-cad-ehh",
  "/rpg/residencia",
  "/rpg/residencia/clinica-medica",
  "/rpg/residencia/guardia",
  "/rpg/residencia/infectologia",
  "/rpg/residencia/pediatria",
  "/rpg/residencia/tocoginecologia",
  "/rpg/residencia/cirugia-oncologia",
  "/rpg/residencia/salud-mental",
  "/rpg/expediente/abdomen",
  "/rpg/expediente/acv",
  "/rpg/expediente/consumo-alcohol",
  "/rpg/expediente/anafilaxia",
  "/rpg/expediente/anemia",
  "/rpg/expediente/anticoncepcion",
  "/rpg/expediente/artritis",
  "/rpg/expediente/asma",
  "/rpg/expediente/biliar",
  "/rpg/expediente/chagas",
  "/rpg/expediente/cirrosis",
  "/rpg/expediente/cancer-colorrectal",
  "/rpg/expediente/coronaria",
  "/rpg/expediente/delirium",
  "/rpg/expediente/dengue",
  "/rpg/expediente/depresion",
  "/rpg/expediente/diabetes",
  "/rpg/expediente/diarrea",
  "/rpg/expediente/embarazo",
  "/rpg/expediente/epilepsia",
  "/rpg/expediente/epoc",
  "/rpg/expediente/erc",
  "/rpg/expediente/exantemas",
  "/rpg/expediente/fracturas",
  "/rpg/expediente/hemorragias",
  "/rpg/expediente/hepatitis",
  "/rpg/expediente/hta",
  "/rpg/expediente/ic",
  "/rpg/expediente/ictericia-neonatal",
  "/rpg/expediente/ira",
  "/rpg/expediente/its",
  "/rpg/expediente/lesion-renal-aguda",
  "/rpg/expediente/meningitis",
  "/rpg/expediente/mujer",
  "/rpg/expediente/nac",
  "/rpg/expediente/ojo-rojo",
  "/rpg/expediente/onco",
  "/rpg/expediente/preeclampsia",
  "/rpg/expediente/quemaduras",
  "/rpg/expediente/sepsis",
  "/rpg/expediente/tbc",
  "/rpg/expediente/traumatismo-craneo",
  "/rpg/expediente/tev",
  "/rpg/expediente/tiroides",
  "/rpg/expediente/trauma",
  "/rpg/expediente/ulcera",
  "/rpg/expediente/urinaria",
  "/rpg/expediente/vih",
  "/programa",
  "/programa/materias",
  "/programa/ruta",
  "/programa/metodo",
  "/campaign",
  "/campaign/briefing",
  "/campaign/repaso",
  ...Array.from({ length: 24 }, (_, i) => `/campaign/semana/${i + 1}`),
  "/mas",
  "/ajustes",
];
// Retratos de los pacientes de las misiones (public/pacientes): pesan unos 10 KB cada uno.
const AVATARS = ["agustina-22", "andres-58", "camila-21", "carlos-74", "carmen-68", "elena-79", "facundo-28", "fernando-53", "florencia-29", "francesca-2", "gabriel-54", "ignacio-46", "javier-35", "joaquin-4", "laura-42", "marta-51", "patricia-47", "ramon-72", "roberto-63", "tomas-24", "carolina-38", "beatriz-70", "diego-33", "isabella-27", "valeria-43", "santiago-36", "luciana-55", "gonzalo-19", "sofia-32", "bruno-16", "juana-17", "josefina-65", "alejandro-45", "clara-8", "mateo-8", "lautaro-15", "thiago-10"];
const FILES = [
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
  ...AVATARS.map((a) => `/pacientes/${a}.webp`),
];

// Netlify mete un comentario promocional dentro del <head>; React 19 lo ve como un nodo de más
// y descarta el HTML del servidor (error #418). Se saca antes de entregar la página.
const CONTENT_INDEX = "/contenido/campaign/index.json";

const NETLIFY_COMMENT = /\s*<!--\s*This site is hosted on Netlify[\s\S]*?-->\s*/;
async function clean(res) {
  const type = res.headers.get("content-type") || "";
  if (!res.ok || !type.includes("text/html")) return res;
  const html = await res.text();
  return new Response(html.replace(NETLIFY_COMMENT, ""), { status: res.status, statusText: res.statusText, headers: res.headers });
}

const pageKey = (url) => {
  const p = new URL(url, self.location.origin).pathname.replace(/\/$/, "");
  return p || "/hoy";
};

async function cacheAssetsFrom(cache, html) {
  const urls = new Set();
  for (const m of html.matchAll(/["'(](\/_next\/static\/[^"'()\s\\]+)/g)) urls.add(m[1]);
  // Retratos de pacientes (next/image): se guarda el archivo original para mostrarlo sin conexión.
  for (const m of html.matchAll(/\/_next\/image\?url=([^&"'\s\\]+)/g)) {
    try {
      const src = decodeURIComponent(m[1]);
      if (src.startsWith("/")) urls.add(src);
    } catch {}
  }
  await Promise.all(
    [...urls].map(async (url) => {
      if (await cache.match(url)) return;
      try {
        const res = await fetch(url);
        if (res.ok) await cache.put(url, res);
      } catch {}
    }),
  );
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      try {
        await cache.addAll(FILES);
      } catch {}
      await Promise.all(
        PAGES.map(async (p) => {
          try {
            const res = await clean(await fetch(p, { cache: "no-store" }));
            if (!res.ok) return;
            await cache.put(p, res.clone());
            await cacheAssetsFrom(cache, await res.text());
          } catch {}
        }),
      );
      // Contenido de campaña incluido (public/contenido/campaign): el índice y cada JSON.
      try {
        const res = await fetch(CONTENT_INDEX, { cache: "no-store" });
        if (res.ok) {
          await cache.put(CONTENT_INDEX, res.clone());
          const { files } = await res.json();
          await Promise.all(
            files.map(async (f) => {
              try {
                const r = await fetch(f.path);
                if (r.ok) await cache.put(f.path, r);
              } catch {}
            }),
          );
        }
      } catch {}
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith("forher-") && key !== CACHE) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const key = pageKey(req.url);
        try {
          const res = await clean(await fetch(req));
          if (res.ok) {
            const copy = res.clone();
            event.waitUntil(
              (async () => {
                await cache.put(key, copy.clone());
                await cacheAssetsFrom(cache, await copy.text());
              })(),
            );
          }
          return res;
        } catch {
          return (await cache.match(key)) || (await cache.match("/hoy")) || Response.error();
        }
      })(),
    );
    return;
  }

  // Contenido de campaña: internet primero (así llegan los cambios); sin conexión, la copia guardada.
  if (url.pathname.startsWith("/contenido/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const res = await fetch(req);
          if (res.ok) cache.put(url.pathname, res.clone());
          return res;
        } catch {
          return (await cache.match(url.pathname)) || Response.error();
        }
      })(),
    );
    return;
  }

  // Imágenes optimizadas: internet primero; sin conexión, la copia guardada o el archivo original.
  if (url.pathname === "/_next/image") {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const src = url.searchParams.get("url") || "";
        try {
          const res = await fetch(req);
          if (res.ok) cache.put(req, res.clone());
          return res;
        } catch {
          return (await cache.match(req)) || (src.startsWith("/") && (await cache.match(src))) || Response.error();
        }
      })(),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || FILES.includes(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const hit = await cache.match(req, { ignoreSearch: true });
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })(),
    );
    return;
  }

  // Datos de Next para la navegación interna (RSC): internet primero; sin conexión, la última copia.
  // Se guardan con otra clave para no pisar el HTML de la misma ruta.
  if (req.headers.get("RSC") === "1" || url.searchParams.has("_rsc")) {
    const key = `${pageKey(req.url)}?__rsc`;
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        try {
          const res = await fetch(req);
          if (res.ok) cache.put(key, res.clone());
          return res;
        } catch {
          // Sin copia de datos, se fuerza la navegación completa, que sí tiene respaldo.
          return (await cache.match(key)) || Response.error();
        }
      })(),
    );
  }
});
