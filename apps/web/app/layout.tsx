import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import {
  Audiowide,
  Geist,
  Geist_Mono,
  Geist_Pixel,
  Style_Script,
} from "next/font/google";
import localFont from "next/font/local";
import { TailwindLandmark } from "../components/tailwind-landmark/tailwind-landmark";
import "./globals.css";
import { cn } from "cn";
import { JsonLd } from "@/components/json-ld";
import SkipLink from "@/components/ui/skip-link";
import { SITE_URL } from "@/lib/metadata";
import { siteStructuredData } from "@/lib/structured-data";
import { FontsReadyScript } from "./_components/fonts-ready-script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Html>
      <head>
        <FontsReadyScript />
        <JsonLd data={siteStructuredData} />
      </head>
      <Body>
        <Main>{children}</Main>
        <SkipLink />
        <Helpers />
      </Body>
    </Html>
  );
}

// 📦 ====================
function Html({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      {children}
    </html>
  );
}

// 📦 ====================
function Body({ children }: { children: React.ReactNode }) {
  return (
    <body className={cn(fonts, "mx-auto flex min-h-screen flex-col font-sans")}>
      {children}
    </body>
  );
}

// 📦 ====================
function Main({ children }: { children: React.ReactNode }) {
  return (
    <main className="grow" id="main-content">
      {children}
    </main>
  );
}

// 🔧
// =======================
function Helpers() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
      <TailwindLandmark />
    </>
  );
}

// 🖊️
// =======================
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: "variable",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: "variable",
});

// Next has no fallback metrics for Geist Pixel: skip the adjusted fallback
const geistPixel = Geist_Pixel({
  adjustFontFallback: false,
  fallback: ["monospace"],
  subsets: ["latin"],
  variable: "--font-geist-pixel",
  weight: "variable",
});

const styleScript = Style_Script({
  subsets: ["latin"],
  variable: "--font-style-script",
  weight: ["400"],
});

// Google Fonts instance with SOFT=50 and WONK=1 pinned (the only values used
// in globals.css): 67 KB instead of 121 KB, same rendering
const fraunces = localFont({
  adjustFontFallback: "Times New Roman",
  src: "./_assets/fonts/fraunces-soft50-wonk1-latin.woff2",
  variable: "--font-fraunces",
  weight: "100 900",
});

const audiowide = Audiowide({
  preload: false,
  style: ["normal"],
  subsets: ["latin"],
  variable: "--font-audiowide",
  weight: ["400"],
});

const fonts = `${geistSans.variable} ${geistMono.variable} ${styleScript.variable} ${fraunces.variable} ${audiowide.variable} ${geistPixel.variable}`;

// ℹ️
// =======================

export const metadata: Metadata = {
  authors: [{ name: "Dev'Oc", url: SITE_URL }],
  creator: "Dev'Oc",
  description:
    "Dev'Oc est un collectif de développeurs en Occitanie spécialisé dans la création de sites internet, applications web, solutions digitales sur-mesure et automatisation des tâches avec l'IA. Expertise en UX/UI, référencement, accompagnement digital et innovation.",
  keywords: [
    "Occitanie",
    "développement web",
    "création site internet",
    "application web",
    "référencement",
    "UX/UI",
    "solutions digitales",
    "automatisation IA",
    "intelligence artificielle",
    "Dev'Oc",
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    description:
      "Collectif de développeurs en Occitanie spécialisés en développement de sites internet, applications web, UX/UI, référencement et automatisation des tâches avec l'IA. Découvrez nos réalisations et contactez-nous pour votre projet digital.",
    images: [
      {
        alt: "Dev'Oc - Création de sites & applications",
        height: 630,
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
      },
    ],
    locale: "fr_FR",
    siteName: "Dev'Oc",
    title: "Dev'Oc | Création de sites & applications",
    type: "website",
    url: SITE_URL,
  },
  publisher: "Dev'Oc",
  robots: {
    follow: true,
    index: true,
    nocache: false,
  },
  title: {
    default: "Dev'Oc | Création de sites & applications",
    template: "%s | Dev'Oc",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devoc",
    description:
      "Collectif de développeurs en Occitanie spécialisés en développement de sites internet, applications web, UX/UI, référencement et automatisation des tâches avec l'IA. Découvrez nos réalisations et contactez-nous pour votre projet digital.",
    images: [`${SITE_URL}/og-image.jpg`],
    site: "@devoc",
    title: "Dev'Oc | Création de sites & applications",
  },
};
