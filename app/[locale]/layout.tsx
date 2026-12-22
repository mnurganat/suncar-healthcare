import type { Metadata } from "next";
import { Onest, Roboto } from "next/font/google";
import { notFound } from "next/navigation";
import { alternates } from "@/lib/seo";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import ScrollToTop from "@/components/layout/ScrollToTop";
import "../globals.css";

// Body: Roboto (Cyrillic + Latin)
const roboto = Roboto({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
  display: "swap",
});

// Headings: Onest (кириллица с казахскими буквами)
const onest = Onest({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-head",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const ogLocale = locale === "kz" ? "kk_KZ" : locale === "en" ? "en_KZ" : "ru_KZ";
  // Индексация закрыта, пока на боевом домене не задано ALLOW_INDEXING=true.
  const index = process.env.ALLOW_INDEXING === "true";

  return {
    title: { default: t("title"), template: "%s | Suncar Healthcare" },
    description: t("description"),
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://suncarhealthcare.kz"),
    openGraph: { type: "website", locale: ogLocale, siteName: "Suncar Healthcare", title: t("title"), description: t("description") },
    alternates: alternates(locale),
    robots: { index, follow: index },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!(routing.locales as readonly string[]).includes(locale)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale === "kz" ? "kk" : locale} className={`${roboto.variable} ${onest.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
          <ScrollToTop />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
