"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CartPlusIcon, GiftIcon, HeartIcon } from "@/components/icons";
import { cart, favorites, useFavorites } from "@/lib/cart-store";
import {
  bundleLabel,
  formatPrice,
  productUrl,
  type Product,
} from "@/lib/products";

/** Tarjeta de producto de la tienda (ofertas, catálogo y favoritos). */
export default function ProductTile({
  product,
  priority = false,
}: {
  product: Product;
  /** Precargar la imagen (primeras tarjetas visibles). */
  priority?: boolean;
}) {
  const isFavorite = useFavorites().includes(product.slug);
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const url = productUrl(product);
  const promo = bundleLabel(product);
  const { oldPrice } = product;

  const soldOut = product.soldOut === true;

  function add() {
    if (soldOut) return;
    cart.add(product.slug);
    setAdded(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 2000);
  }

  return (
    <article className="relative bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition flex flex-col overflow-hidden">
      {soldOut ? (
        <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-gray-700 px-2.5 py-0.5 text-xs font-bold text-white">
          Agotado
        </span>
      ) : (
        (oldPrice !== undefined || promo) && (
          <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-green-600 px-2.5 py-0.5 text-xs font-bold text-white">
            Oferta
          </span>
        )
      )}
      <button
        type="button"
        onClick={() => favorites.toggle(product.slug)}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Quitar ${product.name} de favoritos`
            : `Agregar ${product.name} a favoritos`
        }
        className={`absolute top-1.5 right-1.5 z-10 p-1.5 rounded-full bg-white/80 backdrop-blur ${
          isFavorite ? "text-red-500" : "text-gray-500 hover:text-red-500"
        }`}
      >
        <HeartIcon size={22} filled={isFavorite} />
      </button>

      <Link href={url} className="block" tabIndex={-1} aria-hidden="true">
        <div className="relative aspect-[4/3.4] bg-white">
          <Image
            src={product.image.src}
            alt=""
            fill
            preload={priority}
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className={`object-contain p-3 pt-9 ${soldOut ? "opacity-50 grayscale" : ""}`}
          />
        </div>
      </Link>

      <div className="flex flex-col flex-1 px-3 pb-3 md:px-4 md:pb-4">
        <h3 className="font-bold text-[0.95rem] md:text-base leading-snug text-navy-900">
          <Link href={url} className="hover:text-green-700">
            {product.name}
          </Link>
        </h3>
        <p className="text-[0.8rem] md:text-sm text-gray-600 mt-0.5 leading-snug">
          {product.presentation}
        </p>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          {product.price === null ? (
            <span className="text-lg font-extrabold text-green-700">
              Consultar precio
            </span>
          ) : (
            <span className="text-xl md:text-2xl font-extrabold text-green-700">
              {formatPrice(product.price)}
            </span>
          )}
          {oldPrice !== undefined && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(oldPrice)}
            </span>
          )}
        </div>
        {product.priceNote && (
          <p className="text-xs text-gray-500">{product.priceNote}</p>
        )}

        {promo && (
          <p className="mt-2 inline-flex items-center gap-1 self-start rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600">
            <GiftIcon size={15} /> {promo}
          </p>
        )}

        <div className="mt-auto pt-3">
          {soldOut ? (
            <p className="w-full rounded-xl border-2 border-gray-300 bg-gray-100 py-2 text-center font-bold text-gray-500">
              Agotado
            </p>
          ) : (
            <button
              type="button"
              onClick={add}
              aria-label={`Agregar ${product.name} al carrito`}
              className={`w-full rounded-xl border-2 py-2 font-bold flex items-center justify-center gap-1.5 transition ${
                added
                  ? "border-green-600 bg-green-600 text-white"
                  : "border-green-600 text-green-700 hover:bg-green-50 active:bg-green-100"
              }`}
            >
              {added ? (
                "✓ Agregado"
              ) : (
                <>
                  <CartPlusIcon size={20} /> Agregar
                </>
              )}
            </button>
          )}
        </div>
        <span aria-live="polite" className="sr-only">
          {added ? `${product.name} agregado al carrito` : ""}
        </span>
      </div>
    </article>
  );
}
