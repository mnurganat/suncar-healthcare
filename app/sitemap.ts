import type { MetadataRoute } from "next";
import { getAllCategorySlugs, getProducts } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://suncarhealthcare.kz";
const LOCALES = ["ru", "kz", "en"] as const;

function urls(
  path: string,
  priority: number,
  changeFreq: MetadataRoute.Sitemap[number]["changeFrequency"]
): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${BASE}/${locale}${path}`,
    lastModified: new Date(),
    changeFrequency: changeFreq,
    priority,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const categorySlugs = await getAllCategorySlugs();
  const products = await getProducts();

  return [
    ...urls("", 1.0, "weekly"),
    ...urls("/catalog", 0.9, "weekly"),
    ...urls("/about", 0.7, "monthly"),
    ...urls("/services", 0.7, "monthly"),
    ...urls("/news", 0.8, "weekly"),
    ...urls("/privacy", 0.2, "yearly"),
    ...urls("/contacts", 0.6, "monthly"),
    ...urls("/partners", 0.7, "monthly"),
    ...categorySlugs.flatMap((slug) => urls(`/catalog/${slug}`, 0.8, "weekly")),
    ...products.flatMap((p) => urls(`/catalog/${p.category?.slug}/${p.slug}`, 0.75, "monthly")),
  ];
}
