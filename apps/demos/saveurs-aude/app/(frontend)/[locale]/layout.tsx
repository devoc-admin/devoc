import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Fleur_De_Leah,
  Lato,
  Playfair_Display,
} from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Footer } from "@/app/(frontend)/[locale]/_components/footer/footer";
import { Header } from "@/app/(frontend)/[locale]/_components/header/header";
import { Navbar } from "@/app/(frontend)/[locale]/_components/navbar/navbar";
import { AnalyticsWrapper } from "@/components/Analytics";
import type { CookieConsentConfig } from "@/components/CookieConsent";
import { CookieConsent } from "@/components/CookieConsent";
import { CartAnnouncer } from "@/components/cart-announcer";
import type { Locale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { AuthProvider } from "@/lib/auth";
import { getCurrentCustomer } from "@/lib/auth-actions";
import { CartProvider } from "@/lib/cart";
import { getPayloadClient } from "@/lib/payload";
import { getBaseUrl, SITE_INDEXABLE } from "@/lib/seo";
import { SiteDemo } from "./_components/site-demo/site-demo";
import { SkipLink } from "./_components/skip-link";
import "../../globals.css";
import { TailwindLandmark } from "@/components/tailwind-landmark/tailwind-landmark";
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // 🌐
  const { locale } = await params;
  // ❓
  if (!hasLocale(routing.locales, locale)) notFound();

  const [customer, cookieConsentData] = await Promise.all([
    getCurrentCustomer(),
    getCookieConsentConfig(locale),
  ]);

  return (
    <html lang={locale} suppressHydrationWarning>
      <meta content="Saveurs d'Aude" name="apple-mobile-web-app-title" />
      <body
        className={`${playfair.variable} ${lato.variable} ${cormorant.variable} ${fleurDeLeah.variable}`}
      >
        <Providers customer={customer}>
          <CartAnnouncer />
          <SkipLink />
          <Header />
          <Navbar />
          <SiteDemo />
          <main className="min-h-screen" id="main-content">
            {children}
          </main>
          <Footer />
          {/* 📐 */}
          <TailwindLandmark />
          {/* 🍪 */}
          <CookieConsent config={cookieConsentData} />
          {/* 📈 */}
          <AnalyticsWrapper />
        </Providers>
      </body>
    </html>
  );
}

// 🔌 ========================================================
function Providers({
  children,
  customer,
}: {
  children: React.ReactNode;
  customer: Awaited<ReturnType<typeof getCurrentCustomer>>;
}) {
  return (
    <NuqsAdapter>
      <NextIntlClientProvider>
        <AuthProvider initialCustomer={customer}>
          <CartProvider>{children} </CartProvider>
        </AuthProvider>
      </NextIntlClientProvider>
    </NuqsAdapter>
  );
}

// 🌐 ========================================================
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// 🏷️ ========================================================
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = getBaseUrl();
  const t = await getTranslations({ locale, namespace: "seo" });

  return {
    alternates: {
      languages: {
        en: `${baseUrl}/en`,
        fr: `${baseUrl}/fr`,
      },
    },
    description: t("homeDescription"),
    metadataBase: new URL(baseUrl),
    openGraph: {
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      siteName: "Saveurs d'Aude",
      type: "website",
    },
    robots: {
      follow: SITE_INDEXABLE,
      index: SITE_INDEXABLE,
    },
    title: {
      default: "Saveurs d'Aude — Spécialités artisanales de Carcassonne",
      template: "%s | Saveurs d'Aude",
    },
    twitter: {
      card: "summary_large_image",
    },
  };
}

// 🖋️ ========================================================
const playfair = Playfair_Display({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-playfair",
});

const fleurDeLeah = Fleur_De_Leah({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-fleur-de-leah",
  weight: ["400"],
});

const lato = Lato({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["300", "400", "700"],
});

const cormorant = Cormorant_Garamond({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "600", "700"],
});

// 🍪 ========================================================
async function getCookieConsentConfig(
  locale: Locale
): Promise<CookieConsentConfig> {
  const payload = await getPayloadClient();
  const data = await payload.findGlobal({
    locale,
    slug: "cookie-consent",
  });

  return {
    acceptLabel: data.acceptLabel,
    message: data.message,
    privacyPolicyLink: data.privacyPolicyLink ?? undefined,
    rejectLabel: data.rejectLabel,
  };
}
