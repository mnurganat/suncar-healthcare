import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getCategories, getCategoryBySlug, getProducts, getAllCategorySlugs } from "@/lib/supabase/queries";
import Breadcrumb from "@/components/layout/Breadcrumb";
import ProductCard from "@/components/catalog/ProductCard";
import CategoryTree from "@/components/catalog/CategoryTree";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getAllCategorySlugs();
  return routing.locales.flatMap((locale) => slugs.map((category) => ({ locale, category })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale, category } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "catalog" });
  const cat = await getCategoryBySlug(category, locale);
  if (!cat) return {};
  return {
    title: cat.name,
    description: t("category_meta", { name: cat.name ?? "" }),
    alternates: {
      canonical: `https://suncarhealthcare.kz/${locale}/catalog/${category}`,
      languages: { "ru-KZ": `/ru/catalog/${category}`, "kk-KZ": `/kz/catalog/${category}`, en: `/en/catalog/${category}` },
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const categoryData = await getCategoryBySlug(category, locale);
  if (!categoryData) notFound();
  const categories = await getCategories(locale);
  const products = await getProducts(categoryData.id, locale);
  const catName = categoryData.name ?? category;

  return (
    <>
      <Breadcrumb
        items={[
          { label: t("breadcrumb.catalog"), href: `/${locale}/catalog` },
          { label: catName },
        ]}
      />
      <div style={{ maxWidth: 1400, margin: "0 auto", paddingTop: "60px", paddingBottom: "60px" }} className="px-5 md:px-14">
        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 40, alignItems: "start" }} className="catalog-layout">
          {/* Sidebar */}
          <aside>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>
              {t("catalog.all_categories")}
            </div>
            <CategoryTree categories={categories} activeSlug={category} />
          </aside>

          {/* Main */}
          <div>
            <h1 style={{ fontFamily: "var(--font-cactus), 'Cactus Classical Serif', serif", fontSize: "clamp(24px, 3vw, 40px)", fontWeight: 700, color: "var(--ink)", marginBottom: 32 }}>
              {catName}
            </h1>
            {products.length === 0 ? (
              <div style={{ padding: "60px 0", textAlign: "center", color: "var(--gray)" }}>
                <p style={{ fontSize: 16 }}>{t("catalog.no_products")}</p>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 2 }}>
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} categorySlug={category} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
