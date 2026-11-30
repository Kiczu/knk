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
};

export const categories: CatalogCategory[] = [
  { id: 1, name: "Patery", slug: "patery" },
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
];
