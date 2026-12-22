import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PageHead from "@/components/ui/PageHead";
import PartnerGrid from "@/components/sections/PartnerGrid";
import ContactSection from "@/components/sections/ContactSection";
import { EMAIL } from "@/data/contacts";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "partners" });
  return { title: t("title"), description: t("subtitle"), alternates: alternates(locale, "/partners") };
}

export default async function PartnersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <>
      <Breadcrumb items={[{ label: t("partners.title") }]} />
      <PageHead title={t("partners.title")} subtitle={t("partners.subtitle")} />
      <section className="section">
        <div className="wrap">
          <PartnerGrid />
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2 className="h2">{t("partners.cta_title")}</h2>
          <p className="lead">{t("partners.cta_text")}</p>
          <a href={`mailto:${EMAIL}`} className="btn-primary">{t("partners.cta_btn")}</a>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
