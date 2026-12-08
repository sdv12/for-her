import type { MetadataRoute } from "next";
import { APP } from "@/lib/perfil";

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
    background_color: "#F3F7FC",
    theme_color: "#F3F7FC",
    categories: ["education", "productivity"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Repasar tarjetas", url: "/tarjetas/repasar", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Anotar una pregunta", url: "/preguntas?nueva=1", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
      { name: "Bloque de foco", url: "/foco", icons: [{ src: "/icons/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
