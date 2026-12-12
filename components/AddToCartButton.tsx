"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cart } from "@/lib/cart-store";

type Props = {
  slug: string;
  productName: string;
  /** "large" para las páginas de detalle. */
  size?: "normal" | "large";
};

/** Botón "Agregar al carrito" con confirmación visible durante unos segundos. */
export default function AddToCartButton({
  slug,
  productName,
  size = "normal",
}: Props) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  function handleClick() {
    cart.add(slug);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2500);
  }

  const sizing =
    size === "large"
      ? "py-5 text-xl md:text-2xl font-bold rounded-2xl shadow-lg"
      : "py-3 font-semibold rounded-xl";

  return (
    <div>
      <button
        type="button"
        onClick={handleClick}
        className={`w-full text-center text-white transition ${sizing} ${
          added ? "bg-green-600" : "bg-green-700 hover:bg-green-800"
        }`}
      >
        {added ? "✓ Agregado al carrito" : "🛒 Agregar al carrito"}
      </button>
      <p aria-live="polite" className="text-sm text-center mt-2 min-h-5">
        {added && (
          <>
            <span className="sr-only">{productName} agregado al carrito. </span>
            <Link href="/carrito" className="text-green-700 underline">
              Ver carrito
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
