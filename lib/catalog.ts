/** Filtros del catálogo: categoría, ofertas y búsqueda por texto. */
import {
  CATEGORIES,
  PRODUCTS,
  isOffer,
  type CategoryId,
  type Product,
} from "@/lib/products";

export type CatalogFilter = {
  category?: CategoryId;
  offersOnly?: boolean;
  query?: string;
};

/** Quita tildes y mayúsculas para buscar "neurobion" = "Neurobión". */
export function normalize(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

export function isCategoryId(value: unknown): value is CategoryId {
  return CATEGORIES.some((c) => c.id === value);
}

export function categoryName(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}

export function filterProducts(
  filter: CatalogFilter,
  products: Product[] = PRODUCTS,
): Product[] {
  const words = normalize(filter.query ?? "")
    .split(/\s+/)
    .filter(Boolean);

  return products.filter((p) => {
    if (filter.category && !p.categories.includes(filter.category)) {
      return false;
    }
    if (filter.offersOnly && !isOffer(p)) return false;
    if (words.length > 0) {
      const haystack = normalize(
        [
          p.name,
          p.presentation,
          p.summary,
          ...p.categories.map(categoryName),
        ].join(" "),
      );
      // Palabras cortas ("c" en "vitamina c") deben coincidir completas;
      // las demás basta con que empiecen una palabra ("neuro" → Neurobión).
      const tokens = haystack.split(/[^a-z0-9]+/).filter(Boolean);
      return words.every((w) =>
        tokens.some((t) => (w.length <= 2 ? t === w : t.startsWith(w))),
      );
    }
    return true;
  });
}

/** Número de productos por categoría (para las tarjetas de categorías). */
export function countByCategory(
  products: Product[] = PRODUCTS,
): Record<CategoryId, number> {
  const counts = Object.fromEntries(CATEGORIES.map((c) => [c.id, 0])) as Record<
    CategoryId,
    number
  >;
  for (const p of products) for (const c of p.categories) counts[c]++;
  return counts;
}
