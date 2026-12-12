"use client";

/**
 * Pequeño almacén guardado en el navegador (localStorage), compartido por el
 * carrito, los favoritos y "Mi cuenta". Se sincroniza entre pestañas y en el
 * servidor siempre devuelve el valor vacío.
 */
import { useSyncExternalStore } from "react";

export type LocalStore<T> = {
  get(): T;
  set(next: T): void;
  use(): T;
};

export function createLocalStore<T>(
  key: string,
  empty: T,
  /** Valida y limpia lo leído; devuelve `empty` si no sirve. */
  parse: (raw: unknown) => T,
): LocalStore<T> {
  let value = empty;
  let loaded = false;
  const listeners = new Set<() => void>();

  const read = (): T => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? parse(JSON.parse(raw)) : empty;
    } catch {
      return empty;
    }
  };

  const ensureLoaded = () => {
    if (!loaded && typeof window !== "undefined") {
      value = read();
      loaded = true;
    }
  };

  const notify = () => listeners.forEach((l) => l());

  const onStorage = (event: StorageEvent) => {
    if (event.key === key) {
      value = read();
      notify();
    }
  };

  const subscribe = (listener: () => void) => {
    ensureLoaded();
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        window.removeEventListener("storage", onStorage);
      }
    };
  };

  const get = () => {
    ensureLoaded();
    return value;
  };

  return {
    get,
    set(next: T) {
      value = next;
      loaded = true;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Navegación privada o almacenamiento lleno: sigue funcionando
        // mientras la página esté abierta.
      }
      notify();
    },
    use() {
      return useSyncExternalStore(subscribe, get, () => empty);
    },
  };
}

const noopSubscribe = () => () => {};

/** `true` cuando ya se está en el navegador y los datos guardados se leyeron. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
