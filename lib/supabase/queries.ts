/**
 * Data layer — static files, no external database needed.
 * All data lives in /data/*.ts — fast, free, zero dependencies.
 * For leads (contact form) we send email via Resend API.
 */
import type { Category, Product } from "@/types";
import CATEGORIES_RAW from "@/data/categoryTree";
import { SEED_PRODUCTS } from "@/data/seed-products";
import { PRODUCT_NAMES } from "@/data/product-names";

// Build products array from seed data once
const ALL_PRODUCTS: Product[] = SEED_PRODUCTS.map((p, i) => {
  const category = CATEGORIES_RAW.find((c) => c.slug === p.category_slug);
  return {
    id:          `prod-${String(i + 1).padStart(2, "0")}`,
    slug:        p.slug,
    category_id: category?.id ?? "",
    price:       "",                       // "По запросу"
    images:      p.image_url ? [p.image_url] : [],
    specs:       [],
    features:    [],
    is_featured: p.is_featured,
    is_active:   true,
    hits:        0,
    created_at:  "",
    name:        p.name_ru,
    description: p.description_ru ?? "",
    category:    category as any,
    // extra fields from seed
    sku:         (p as any).sku ?? "",
    manufacturer:(p as any).manufacturer_ru ?? "",
  } as any;
});

// ── Categories ───────────────────────────────────────────────────────────────

function localizeCategory(c: (typeof CATEGORIES_RAW)[number], locale: string): Category {
  const name = locale === "kz" ? c.name_kz : locale === "en" ? c.name_en : c.name;
  return { ...c, name } as Category;
}

export async function getCategories(locale = "ru"): Promise<Category[]> {
  return CATEGORIES_RAW.filter((c) => c.is_active).map((c) => localizeCategory(c, locale));
}

export async function getCategoryBySlug(slug: string, locale = "ru"): Promise<Category | null> {
  const found = CATEGORIES_RAW.find((c) => c.slug === slug && c.is_active);
  return found ? localizeCategory(found, locale) : null;
}

export async function getAllCategorySlugs(): Promise<string[]> {
  return CATEGORIES_RAW.filter((c) => c.is_active).map((c) => c.slug);
}

// ── Products ─────────────────────────────────────────────────────────────────

function localizeProduct(p: Product, locale: string): Product {
  const name = locale === "kz" || locale === "en" ? PRODUCT_NAMES[p.slug]?.[locale] : undefined;
  const category = p.category && localizeCategory(p.category as (typeof CATEGORIES_RAW)[number], locale);
  return { ...p, name: name ?? p.name, category };
}

const active = () => ALL_PRODUCTS.filter((p) => p.is_active);

export async function getProducts(categoryId?: string, locale = "ru"): Promise<Product[]> {
  return active()
    .filter((p) => !categoryId || p.category_id === categoryId)
    .map((p) => localizeProduct(p, locale));
}

export async function getProductBySlug(slug: string, locale = "ru"): Promise<Product | null> {
  const found = active().find((p) => p.slug === slug);
  return found ? localizeProduct(found, locale) : null;
}

export async function getFeaturedProducts(locale = "ru", limit = 6): Promise<Product[]> {
  return active().filter((p) => p.is_featured).slice(0, limit).map((p) => localizeProduct(p, locale));
}

export async function searchProducts(query: string, locale = "ru"): Promise<Product[]> {
  const q = query.toLowerCase();
  return active()
    .map((p) => localizeProduct(p, locale))
    .filter((p) =>
      [p.name, p.description, (p as Product & { sku?: string }).sku].some((v) => v?.toLowerCase().includes(q))
    );
}
