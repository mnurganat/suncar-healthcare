import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternates } from "@/lib/seo";
import Breadcrumb from "@/components/layout/Breadcrumb";
import PageHead from "@/components/ui/PageHead";
import { NEWS } from "@/data/news";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "news" });
  return { title: t("title"), alternates: alternates(locale, "/news") };
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const lang = locale === "kz" || locale === "en" ? locale : "ru";
  const dateLocale = { ru: "ru-RU", kz: "kk-KZ", en: "en-GB" }[lang];
  const format = new Intl.DateTimeFormat(dateLocale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <Breadcrumb items={[{ label: t("news.title") }]} />
      <PageHead title={t("news.title")} />
      <section className="section">
        <div className="wrap">
          <ul className="rows">
            {NEWS.map((item) => (
              <li key={item.date}>
                <time dateTime={item.date}>{format.format(new Date(item.date))}</time>
                <h2>{item.title[lang]}</h2>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
