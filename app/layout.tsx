import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree, Lilita_One, Nunito } from "next/font/google";
import { APP, IS_GENERAL, PERFIL } from "@/lib/perfil";
import { Providers } from "./providers";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

// Antibocha: títulos redondeados y gruesos, texto amable.
const lilita = Lilita_One({ variable: "--font-lilita", subsets: ["latin"], weight: "400" });
const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

const FONTS = IS_GENERAL ? `${lilita.variable} ${nunito.variable}` : `${bricolage.variable} ${figtree.variable}`;

export const metadata: Metadata = {
  title: { default: APP.name, template: `%s · ${APP.name}` },
  description: APP.description,
  applicationName: APP.name,
  appleWebApp: { capable: true, title: APP.name, statusBarStyle: "default" },
  formatDetection: { telephone: false },
  icons: IS_GENERAL ? { icon: "/icons-ab/icon.svg", apple: "/icons-ab/apple-icon.png" } : { icon: "/icons/icon.svg", apple: "/icons/apple-icon.png" },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: IS_GENERAL ? "#FFF6E5" : "#F3F7FC" },
    { media: "(prefers-color-scheme: dark)", color: IS_GENERAL ? "#15101F" : "#0A1426" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      data-perfil={PERFIL}
      className={`${FONTS} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
