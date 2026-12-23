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
  const t = await getTranslations({ locale, namespace: "services" });
  return { title: t("title"), description: t("subtitle"), alternates: alternates(locale, "/services") };
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <>
      <Breadcrumb items={[{ label: t("services.title") }]} />
      <PageHead title={t("services.title")} subtitle={t("services.subtitle")} />
      <section className="section">
        <div className="wrap prose">
          <h2>{t("services.repair_title")}</h2>
          <p>{t("services.repair_text")}</p>
          <h2>{t("services.delivery_title")}</h2>
          <ul>
            <li>{t("services.delivery1")}</li>
            <li>{t("services.delivery2")}</li>
            <li>{t("services.delivery3")}</li>
          </ul>
          <h2>{t("services.install_title")}</h2>
          <ul>
            <li>{t("services.install1")}</li>
            <li>{t("services.install2")}</li>
            <li>{t("services.install3")}</li>
          </ul>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
