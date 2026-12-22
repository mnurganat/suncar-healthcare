import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PageHead from "@/components/ui/PageHead";
import LeadForm from "@/components/forms/LeadForm";
import { DEPARTMENTS, EMAIL, MAP_URL, PHONE, PHONE_HREF, WHATSAPP, WHATSAPP_HREF, telHref } from "@/data/contacts";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contacts" });
  return { title: t("title"), description: t("subtitle"), alternates: alternates(locale, "/contacts") };
}

export default async function ContactsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Suncar Healthcare LTD",
    url: "https://suncarhealthcare.kz",
    telephone: PHONE_HREF.replace("tel:", ""),
    email: EMAIL,
    address: { "@type": "PostalAddress", streetAddress: t("contact_section.address"), addressCountry: "KZ" },
    openingHours: "Mo-Fr 08:00-17:00",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Breadcrumb items={[{ label: t("contacts.title") }]} />
      <PageHead title={t("contacts.title")} subtitle={t("contacts.subtitle")} />
      <section className="section">
        <div className="wrap">
          <ul className="rows">
            <li><h2>{t("contacts.address_title")}</h2><div>{t("contact_section.address")}<br /><a href={MAP_URL} target="_blank" rel="noopener noreferrer">{t("contacts.open_2gis")}</a></div></li>
            <li><h2>{t("contacts.phone_title")}</h2><a href={PHONE_HREF}>{PHONE}</a></li>
            <li><h2>{t("contacts.whatsapp_title")}</h2><a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer">{WHATSAPP}</a></li>
            <li><h2>{t("contacts.email_title")}</h2><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><h2>{t("contacts.hours_title")}</h2><div>{t("contacts.hours_weekdays")}<br />{t("contacts.hours_weekend")}</div></li>
          </ul>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap">
          <h2 className="h2">{t("contacts.departments_title")}</h2>
          <ul className="rows">
            {DEPARTMENTS.map((d) => (
              <li key={d.key}>
                <div><h3>{t(`contacts.${d.key}_label`)}</h3><small>{t(`contacts.${d.key}_note`)}</small></div>
                <div>{d.phones.map((p) => (<div key={p}><a href={telHref(p)}>{p}</a></div>))}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <iframe
        className="map"
        src="https://www.openstreetmap.org/export/embed.html?bbox=76.817%2C43.261%2C76.857%2C43.289&layer=mapnik&marker=43.275%2C76.837"
        loading="lazy"
        title={t("contacts.map_title")}
      />
      <section className="section">
        <div className="wrap" style={{ maxWidth: 700 }}>
          <h2 className="h2">{t("lead_form.title")}</h2>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
