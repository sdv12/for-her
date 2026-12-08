import type { MetadataRoute } from "next";
import { APP, IS_GENERAL } from "@/lib/perfil";

const ICONS = IS_GENERAL ? "/icons-ab" : "/icons";

/** PWA instalable en la compu y el celular; el service worker (public/sw.js) la hace abrir sin internet. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/hoy",
    name: APP.name,
    short_name: APP.name,
    description: APP.description,
    lang: "es-AR",
    start_url: "/hoy",
    scope: "/",
    display: "standalone",
    background_color: IS_GENERAL ? "#FFF6E5" : "#F3F7FC",
    theme_color: IS_GENERAL ? "#FFF6E5" : "#F3F7FC",
    categories: ["education", "productivity"],
    icons: [
      { src: `${ICONS}/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${ICONS}/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      { src: `${ICONS}/icon-maskable-512.png`, sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Repasar tarjetas", url: "/tarjetas/repasar", icons: [{ src: `${ICONS}/icon-192.png`, sizes: "192x192" }] },
      { name: "Anotar una pregunta", url: "/preguntas?nueva=1", icons: [{ src: `${ICONS}/icon-192.png`, sizes: "192x192" }] },
      { name: "Bloque de foco", url: "/foco", icons: [{ src: `${ICONS}/icon-192.png`, sizes: "192x192" }] },
    ],
  };
}
