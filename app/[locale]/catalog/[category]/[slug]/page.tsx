import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { getProductBySlug, getCategoryBySlug, getProducts } from "@/lib/supabase/queries";
import Breadcrumb from "@/components/layout/Breadcrumb";
import ProductGallery from "@/components/catalog/ProductGallery";
import SpecsTable from "@/components/catalog/SpecsTable";
import ProductCard from "@/components/catalog/ProductCard";
import ProductActions from "@/components/catalog/ProductActions";

type Params = Promise<{ locale: string; category: string; slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  const products = await getProducts();
  return routing.locales.flatMap((locale) =>
    products.map((p) => ({ locale, category: p.category!.slug, slug: p.slug }))
  );
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, category, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "catalog" });
  const product = await getProductBySlug(slug, locale);
  if (!product) return {};
  const name = product.name ?? slug;
  const description = (product.description || t("product_meta", { name })).slice(0, 160);
  const path = `/catalog/${category}/${slug}`;
  return {
    title: name,
    description,
    alternates: {
      canonical: `https://suncarhealthcare.kz/${locale}${path}`,
      languages: { "ru-KZ": `/ru${path}`, "kk-KZ": `/kz${path}`, en: `/en${path}` },
    },
    openGraph: { title: name, description, images: product.images.slice(0, 1) },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale, category, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const product = await getProductBySlug(slug, locale);
  const categoryData = await getCategoryBySlug(category, locale);
  if (!product || !categoryData || product.category_id !== categoryData.id) notFound();

  const relatedProducts = (await getProducts(product.category_id, locale))
    .filter((p) => p.slug !== slug)
    .slice(0, 3);
  const catName = categoryData.name ?? category;
  const productName = product.name ?? slug;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName,
    ...(product.description ? { description: product.description } : {}),
    url: `https://suncarhealthcare.kz/${locale}/catalog/${category}/${slug}`,
    ...(product.images[0] ? { image: product.images } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <Breadcrumb
        items={[
          { label: t("breadcrumb.catalog"), href: `/${locale}/catalog` },
          { label: catName, href: `/${locale}/catalog/${category}` },
          { label: productName },
        ]}
      />

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 120px)" }} className="product-layout">
        {/* Gallery — sticky left column */}
        <div style={{ position: "sticky", top: 72, height: "calc(100vh - 72px)" }}>
          <ProductGallery images={product.images ?? []} name={productName} />
        </div>

        {/* Info — scrollable right column */}
        <div style={{ padding: "56px", overflowY: "auto" }} className="px-5 md:px-14">
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--blue)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 14 }}>
            {catName}
          </div>
          <h1 style={{ fontFamily: "var(--font-cactus), 'Cactus Classical Serif', serif", fontSize: "clamp(28px, 3vw, 42px)", fontWeight: 700, color: "var(--ink)", lineHeight: 1.15, marginBottom: 20, letterSpacing: "-0.01em" }}>
            {productName}
          </h1>
          {product.description && (
            <p style={{ fontSize: 15, color: "var(--gray)", lineHeight: 1.7, marginBottom: 40, borderBottom: "1px solid var(--border)", paddingBottom: 40 }}>
              {product.description}
            </p>
          )}

          {/* Price block */}
          <div style={{ background: "var(--silver)", padding: "24px 28px", marginBottom: 32, borderLeft: "3px solid var(--blue)" }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--gray)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>
              {t("product.price_label")}
            </div>
            <div style={{ fontFamily: "var(--font-cactus), 'Cactus Classical Serif', serif", fontSize: 26, fontWeight: 700, color: "var(--ink)" }}>
              {product.price || t("product.price_default")}
            </div>
            <div style={{ fontSize: 12, color: "var(--gray)", marginTop: 4 }}>{t("product.price_note")}</div>
          </div>

          {/* Actions */}
          <ProductActions
            productId={product.id}
            productName={productName}
            locale={locale}
          />

          {/* Specs */}
          {product.specs?.length > 0 && (
            <div style={{ marginBottom: 48 }}>
              <SpecsTable specs={product.specs} />
            </div>
          )}

          {/* Features */}
          {product.features?.length > 0 && (
            <div style={{ marginTop: 48, paddingTop: 48, borderTop: "1px solid var(--border)" }}>
              <h2 style={{ fontFamily: "var(--font-cactus), 'Cactus Classical Serif', serif", fontSize: 22, fontWeight: 700, color: "var(--ink)", marginBottom: 24 }}>
                {t("product.features_title")}
              </h2>
              {product.features.map((f: any, i: number) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", padding: "16px 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ width: 28, height: 28, background: "var(--blue)", color: "white", fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  <div style={{ fontSize: 14, color: "var(--gray)", lineHeight: 1.65 }}>
                    <strong style={{ color: "var(--ink)" }}>{f.title}.</strong> {f.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section style={{ paddingTop: "80px", paddingBottom: "80px", background: "var(--silver)", borderTop: "1px solid var(--border)" }} className="px-5 md:px-14">
          <div style={{ maxWidth: 1400, margin: "0 auto" }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--blue)", marginBottom: 10 }}>
              {t("product.related_more")}
            </div>
            <h2 style={{ fontFamily: "var(--font-cactus), 'Cactus Classical Serif', serif", fontSize: 28, fontWeight: 700, color: "var(--ink)", marginBottom: 40 }}>
              {t("product.related_title")}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 2 }}>
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} categorySlug={category} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
