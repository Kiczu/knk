// Katalog prac pracowni. Tu dodajesz nowe prace, zamiast w WooCommerce.
//
// Jak dodać pracę:
// 1. Wrzuć zdjęcia do public/assets/products/ (np. miska-zielona.jpeg, miska-zielona-2.jpeg).
// 2. Dopisz obiekt na końcu listy `works` z kolejnym `id`.
// 3. Commit + push, strona przebuduje się sama.
//
// `price` w złotówkach; ma znaczenie tylko, gdy sklep jest włączony (NEXT_PUBLIC_SHOP_ENABLED=true).

export type CatalogCategory = { id: number; name: string; slug: string };

export type CatalogWork = {
  id: number;
  name: string;
  categoryId: number;
  images: string[];
  description?: string;
  price?: number;
  attributes?: { name: string; value: string }[];
  /** Data dodania, do sortowania od najnowszych (RRRR-MM-DD). */
  added: string;
  /** true = praca pokazywana na stronie głównej w "Wybranych pracach". */
  featured?: boolean;
};

export const categories: CatalogCategory[] = [
  { id: 1, name: "Patery", slug: "patery" },
  { id: 2, name: "Święta", slug: "swieta" },
  { id: 3, name: "Figurki", slug: "figurki" },
  { id: 4, name: "Miski", slug: "miski" },
  { id: 5, name: "Lampiony", slug: "lampiony" },
];

export const works: CatalogWork[] = [
  {
    id: 1,
    name: "Patera biała",
    categoryId: 1,
    images: ["/assets/products/patera-biala.jpeg"],
    description: "Ręcznie robiona patera ceramiczna.",
    added: "2026-11-01",
  },
  {
    id: 2,
    name: "Patera z jabłkiem",
    categoryId: 1,
    images: ["/assets/products/patera-jablko.jpeg", "/assets/products/patera-jablko-2.jpeg"],
    description: "Ręcznie robiona patera ceramiczna.",
    added: "2026-11-02",
  },
  {
    id: 3,
    name: "Patera liść, brązowa",
    categoryId: 1,
    images: ["/assets/products/patera-lisc-braz.jpeg"],
    description: "Ręcznie robiona patera ceramiczna.",
    added: "2026-11-03",
  },
  {
    id: 4,
    name: "Patera liść, zielona",
    categoryId: 1,
    images: ["/assets/products/patera-list-ziel.jpeg"],
    description: "Ręcznie robiona patera ceramiczna.",
    added: "2026-11-04",
  },
  {
    id: 5,
    name: "Patera niebieska",
    categoryId: 1,
    images: ["/assets/products/patera-niebieska.jpeg"],
    description: "Ręcznie robiona patera ceramiczna.",
    added: "2026-11-05",
  },
  // Wybrane prace na kiermasz (zdjęcia z 27.11.2026). Nazwy robocze: zmień na prawdziwe.
  {
    id: 6,
    name: "Anioły i choinka",
    categoryId: 2,
    images: ["/assets/works/aniolowie-i-choinka.webp", "/assets/works/aniolowie-i-choinka-2.webp"],
    added: "2026-11-27",
    featured: true,
  },
  {
    id: 7,
    name: "Koń",
    categoryId: 3,
    images: [
      "/assets/works/kon.webp",
      "/assets/works/kon-2.webp",
      "/assets/works/kon-3.webp",
      "/assets/works/kon-detal.webp",
    ],
    added: "2026-11-27",
    featured: true,
  },
  {
    id: 8,
    name: "Lampion choinka",
    categoryId: 5,
    images: ["/assets/works/lampion-choinka.webp", "/assets/works/lampion-choinka-detal.webp"],
    added: "2026-11-27",
    featured: true,
  },
  {
    id: 9,
    name: "Lampiony i skrzat",
    categoryId: 5,
    images: ["/assets/works/lampiony-i-skrzat.webp"],
    added: "2026-11-27",
  },
  {
    id: 10,
    name: "Figurki",
    categoryId: 3,
    images: ["/assets/works/figurki.webp"],
    added: "2026-11-27",
    featured: true,
  },
  {
    id: 11,
    name: "Miski",
    categoryId: 4,
    images: ["/assets/works/miski.webp"],
    added: "2026-11-27",
    featured: true,
  },
  {
    id: 12,
    name: "Postać i miski",
    categoryId: 3,
    images: ["/assets/works/postac-z-miskami.webp"],
    added: "2026-11-27",
  },
  {
    id: 13,
    name: "Skrzaty",
    categoryId: 2,
    images: ["/assets/works/skrzaty.webp"],
    added: "2026-11-27",
    featured: true,
  },
];
