import { categories, works, type CatalogWork } from "@/data/catalog";
import type { StoreCategory, StoreProduct } from "@/types/shop";

// Lokalny katalog zamiast WooCommerce. Zwraca dane w tym samym kształcie
// co dawne Store API, więc reszta aplikacji (mappery, sklep, karty) działa bez zmian.

const toStoreProduct = (w: CatalogWork): StoreProduct => {
  const category = categories.find((c) => c.id === w.categoryId);
  return {
    id: w.id,
    name: w.name,
    images: w.images.map((src) => ({ src, alt: w.name })),
    prices: {
      price: String(Math.round((w.price ?? 0) * 100)),
      currency_minor_unit: 2,
    },
    categories: category ? [{ ...category }] : [],
    description: w.description ? `<p>${w.description}</p>` : "",
    attributes: (w.attributes ?? []).map((a) => ({
      name: a.name,
      terms: [{ name: a.value }],
    })),
    date_created: w.added,
  };
};

const newestFirst = (a: CatalogWork, b: CatalogWork) => b.added.localeCompare(a.added);

export const getProducts = (opts?: {
  featuredOnly?: boolean;
  category?: number | string | null;
  perPage?: number;
  page?: number;
}): StoreProduct[] => {
  const perPage = opts?.perPage ?? 100;
  const page = Math.max(1, opts?.page ?? 1);
  const cat = opts?.category != null && opts.category !== "" ? Number(opts.category) : null;

  return [...works]
    .filter((w) => (cat == null ? true : w.categoryId === cat))
    .filter((w) => (opts?.featuredOnly ? w.featured : true))
    .sort(newestFirst)
    .slice((page - 1) * perPage, page * perPage)
    .map(toStoreProduct);
};

export const getProduct = (id: number | string): StoreProduct | null => {
  const w = works.find((x) => x.id === Number(id));
  return w ? toStoreProduct(w) : null;
};

export const getCategories = (): StoreCategory[] =>
  categories.map((c) => ({ ...c, count: works.filter((w) => w.categoryId === c.id).length }));

export type FeaturedWork = {
  id: number;
  name: string;
  category?: string;
  images: string[];
};

/** Prace oznaczone `featured` do sekcji na stronie głównej (max 6, od najnowszych). */
export const getFeaturedWorks = (limit = 6): FeaturedWork[] =>
  works
    .filter((w) => w.featured)
    .sort((a, b) => b.added.localeCompare(a.added))
    .slice(0, limit)
    .map((w) => ({
      id: w.id,
      name: w.name,
      category: categories.find((c) => c.id === w.categoryId)?.name,
      images: w.images,
    }));
