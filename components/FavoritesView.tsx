"use client";

import Link from "next/link";
import ProductTile from "@/components/ProductTile";
import { HeartIcon } from "@/components/icons";
import { useFavorites, useHydrated } from "@/lib/cart-store";
import { findProduct, type Product } from "@/lib/products";

export default function FavoritesView() {
  const hydrated = useHydrated();
  const products = useFavorites()
    .map(findProduct)
    .filter((p): p is Product => p !== undefined);

  if (!hydrated) {
    return <p className="text-gray-500 py-10 text-center">Cargando…</p>;
  }

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-2xl border p-8 text-center">
        <HeartIcon size={44} className="mx-auto text-gray-300" />
        <h2 className="text-xl font-bold text-navy-900 mt-3">
          Aún no tienes favoritos
        </h2>
        <p className="text-gray-600 mt-2">
          Toca el corazón ♡ de un producto para guardarlo aquí.
        </p>
        <Link
          href="/productos"
          className="inline-block mt-6 rounded-xl bg-green-600 px-6 py-3 font-bold text-white"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
      {products.map((p) => (
        <ProductTile key={p.slug} product={p} />
      ))}
    </div>
  );
}
