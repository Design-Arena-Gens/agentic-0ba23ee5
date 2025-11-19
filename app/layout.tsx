import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luz de Luna · Velas Artesanales Personalizadas",
  description:
    "Diseña velas artesanales únicas: elige aroma, color, recipiente y detalles personalizados en pocos minutos.",
  metadataBase: new URL("https://agentic-0ba23ee5.vercel.app"),
  openGraph: {
    title: "Luz de Luna · Diseña tu Vela Artesanal",
    description:
      "Configura velas premium con aromas botánicos, recipientes exclusivos y grabados únicos.",
    url: "https://agentic-0ba23ee5.vercel.app",
    siteName: "Luz de Luna",
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Luz de Luna · Diseña tu Vela Artesanal",
    description:
      "Personaliza tu vela con aromas botánicos, colores y dedicatorias grabadas.",
  },
  keywords: [
    "velas artesanales",
    "velas personalizadas",
    "regalos aromáticos",
    "diseño de velas",
    "velas premium",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-stone-100 text-stone-900`}
      >
        {children}
      </body>
    </html>
  );
}
