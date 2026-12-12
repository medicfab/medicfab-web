"use client";

/**
 * Carrito, favoritos y datos de "Mi cuenta", guardados en el navegador del
 * cliente. No hay servidor ni base de datos: todo queda en su dispositivo.
 */
import { clampQuantity, type CartItem, type Customer } from "@/lib/cart";
import { createLocalStore } from "@/lib/local-store";
import { findProduct } from "@/lib/products";

export { useHydrated } from "@/lib/local-store";

const EMPTY_CART: CartItem[] = [];
const EMPTY_FAVORITES: string[] = [];
const EMPTY_PROFILE: Customer = { name: "", city: "", note: "" };

const cartStore = createLocalStore<CartItem[]>(
  "medicfab-carrito",
  EMPTY_CART,
  (raw) =>
    Array.isArray(raw)
      ? raw
          .filter(
            (i): i is CartItem =>
              typeof i?.slug === "string" &&
              typeof i?.quantity === "number" &&
              findProduct(i.slug) !== undefined,
          )
          .map((i) => ({ slug: i.slug, quantity: clampQuantity(i.quantity) }))
      : EMPTY_CART,
);

const favoritesStore = createLocalStore<string[]>(
  "medicfab-favoritos",
  EMPTY_FAVORITES,
  (raw) =>
    Array.isArray(raw)
      ? raw.filter(
          (s): s is string =>
            typeof s === "string" && findProduct(s) !== undefined,
        )
      : EMPTY_FAVORITES,
);

const text = (v: unknown, max: number) =>
  typeof v === "string" ? v.slice(0, max) : "";

const profileStore = createLocalStore<Customer>(
  "medicfab-mis-datos",
  EMPTY_PROFILE,
  (raw) => {
    if (typeof raw !== "object" || raw === null) return EMPTY_PROFILE;
    const r = raw as Record<string, unknown>;
    return { name: text(r.name, 80), city: text(r.city, 80), note: "" };
  },
);

export const cart = {
  add(slug: string, quantity = 1) {
    const items = cartStore.get();
    const existing = items.find((i) => i.slug === slug);
    cartStore.set(
      existing
        ? items.map((i) =>
            i.slug === slug
              ? { ...i, quantity: clampQuantity(i.quantity + quantity) }
              : i,
          )
        : [...items, { slug, quantity: clampQuantity(quantity) }],
    );
  },
  setQuantity(slug: string, quantity: number) {
    cartStore.set(
      cartStore
        .get()
        .map((i) =>
          i.slug === slug ? { ...i, quantity: clampQuantity(quantity) } : i,
        ),
    );
  },
  remove(slug: string) {
    cartStore.set(cartStore.get().filter((i) => i.slug !== slug));
  },
  clear() {
    cartStore.set(EMPTY_CART);
  },
};

export const favorites = {
  toggle(slug: string) {
    const list = favoritesStore.get();
    favoritesStore.set(
      list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug],
    );
  },
};

export const profile = {
  save(data: Pick<Customer, "name" | "city">) {
    profileStore.set({
      name: data.name.slice(0, 80),
      city: data.city.slice(0, 80),
      note: "",
    });
  },
};

/** Productos del carrito. En el servidor siempre está vacío. */
export const useCartItems = cartStore.use;
/** Slugs de los productos favoritos. */
export const useFavorites = favoritesStore.use;
/** Nombre y ciudad guardados en "Mi cuenta". */
export const useProfile = profileStore.use;

/** Número total de unidades en el carrito. */
export function useCartCount(): number {
  return useCartItems().reduce((sum, i) => sum + i.quantity, 0);
}
