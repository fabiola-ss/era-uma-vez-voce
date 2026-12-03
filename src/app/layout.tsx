import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { TemaProvider, scriptTemaInicial } from "@/components/TemaProvider";
import { RegistrarApp } from "@/components/RegistrarApp";
import "./globals.css";

const titulo = Baloo_2({ variable: "--fonte-titulo", subsets: ["latin"], weight: ["600", "700", "800"] });
const texto = Nunito({ variable: "--fonte-texto", subsets: ["latin"], weight: ["400", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Era Uma Vez Você",
  description: "Histórias para dormir em que seu filho é o protagonista.",
  applicationName: "Era Uma Vez Você",
  appleWebApp: { capable: true, title: "Era Uma Vez", statusBarStyle: "black-translucent" },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }, { url: "/icons/icon-192.png", sizes: "192x192" }],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#121638",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-tema="noite" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTemaInicial }} />
      </head>
      <body className={`${titulo.variable} ${texto.variable} antialiased`}>
        <TemaProvider>{children}</TemaProvider>
        <RegistrarApp />
      </body>
    </html>
  );
}
