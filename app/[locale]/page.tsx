import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { getCategories, getFeaturedProducts, getProducts } from "@/lib/supabase/queries";
import ProductCard from "@/components/catalog/ProductCard";
import ContactSection from "@/components/sections/ContactSection";
import Signal from "@/components/ui/Signal";
import PARTNERS from "@/data/partners";
import { PHONE, PHONE_HREF } from "@/data/contacts";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const categories = await getCategories(locale);
  const products = await getProducts(undefined, locale);
  const featured = await getFeaturedProducts(locale, 4);
  const count = (id: string) => products.filter((p) => p.category_id === id).length;

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <p className="hero-since">{t("home.since")}</p>
          <h1>{t("home.title")}</h1>
          <p className="hero-sub">{t("home.subtitle")}</p>
          <div className="hero-actions">
            <Link href={`/${locale}/catalog`} className="btn-primary">
              {t("home.cta")}
              <ArrowRight size={16} />
            </Link>
            <a href={PHONE_HREF} className="hero-phone">
              <Phone size={16} />
              {PHONE}
            </a>
          </div>
        </div>
        <Signal className="hero-signal" />
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">{t("home.directions_title")}</h2>
          <p className="lead">{t("home.directions_sub", { categories: categories.length, products: products.length })}</p>
          <ul className="directions">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/${locale}/catalog/${c.slug}`}>
                  <span>{c.name}</span>
                  <small>{t("home.positions", { count: count(c.id) })}</small>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <h2 className="h2">{t("home.featured_title")}</h2>
          <div className="product-row">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="h2">{t("home.steps_title")}</h2>
          <Signal className="steps-signal" />
          <ol className="steps">
            {[1, 2, 3, 4].map((n) => (
              <li key={n}>
                <h3>{t(`home.step${n}_title`)}</h3>
                <p>{t(`home.step${n}_text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section partners-strip">
        <div className="wrap">
          <h2 className="h2">{t("home.partners_title")}</h2>
          <ul>
            {PARTNERS.filter((p) => p.logo).map((p) => (
              <li key={p.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={p.name} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
