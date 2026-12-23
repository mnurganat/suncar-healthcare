import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PageHead from "@/components/ui/PageHead";
import ContactSection from "@/components/sections/ContactSection";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title"), description: t("subtitle"), alternates: alternates(locale, "/about") };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <>
      <Breadcrumb items={[{ label: t("about.title") }]} />
      <PageHead title={t("about.title")} subtitle={t("about.subtitle")} />
      <section className="section">
        <div className="wrap prose">
          <h2>{t("about.distributor_title")}</h2>
          <p>{t("about.distributor_text")}</p>
          <ul>
            <li>{t("about.d1")}</li>
            <li>{t("about.d2")}</li>
            <li>{t("about.d3")}</li>
          </ul>
          <h2>{t("about.approach_title")}</h2>
          <p>{t("about.approach_text")}</p>
          <h2>{t("about.requisites_title")}</h2>
          <p>{t("about.tag")}<br />{t("about.bin_label")}: 181140006082<br />{t("about.legal_label")}: {t("about.legal")}</p>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
