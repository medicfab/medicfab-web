"use client";

/**
 * Estado del carrito en el navegador del cliente.
 * Se guarda en localStorage para que no se pierda al cerrar la página, y se
 * sincroniza entre pestañas abiertas.
 */
import { useSyncExternalStore } from "react";
import { clampQuantity, type CartItem } from "@/lib/cart";
import { findProduct } from "@/lib/products";

const STORAGE_KEY = "medicfab-carrito";
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/** Lee y valida lo guardado: descarta productos que ya no existen. */
function read(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;
    return parsed
      .filter(
        (i): i is CartItem =>
          typeof i?.slug === "string" &&
          typeof i?.quantity === "number" &&
          findProduct(i.slug) !== undefined,
      )
      .map((i) => ({ slug: i.slug, quantity: clampQuantity(i.quantity) }));
  } catch {
    return EMPTY;
  }
}

function ensureLoaded() {
  if (!loaded && typeof window !== "undefined") {
    items = read();
    loaded = true;
  }
}

function write(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Navegación privada o almacenamiento lleno: el carrito sigue funcionando
    // mientras la página esté abierta.
  }
  listeners.forEach((l) => l());
}

function onStorage(event: StorageEvent) {
  if (event.key === STORAGE_KEY) {
    items = read();
    listeners.forEach((l) => l());
  }
}

function subscribe(listener: () => void) {
  ensureLoaded();
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  ensureLoaded();
  return items;
}

export const cart = {
  add(slug: string, quantity = 1) {
    ensureLoaded();
    const existing = items.find((i) => i.slug === slug);
    write(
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
    write(
      items.map((i) =>
        i.slug === slug ? { ...i, quantity: clampQuantity(quantity) } : i,
      ),
    );
  },
  remove(slug: string) {
    write(items.filter((i) => i.slug !== slug));
  },
  clear() {
    write(EMPTY);
  },
};

/** Productos del carrito. En el servidor siempre está vacío. */
export function useCartItems(): CartItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
}

const noop = () => () => {};

/** `true` cuando el carrito guardado ya se leyó en el navegador. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
