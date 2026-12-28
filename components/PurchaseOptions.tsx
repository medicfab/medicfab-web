"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CheckCircleIcon } from "@/components/icons";
import { cart } from "@/lib/cart-store";
import { formatPrice, type Product } from "@/lib/products";

type Option = {
  id: "unidad" | "caja";
  title: string;
  quantity: number;
  price: number;
  detail: string;
  savings: number;
};

/**
 * Dos formas de comprar un producto con paquete (por ejemplo 1 vial o
 * caja x 4). La caja se cobra al precio de paquete en el carrito.
 */
export default function PurchaseOptions({ product }: { product: Product }) {
  const bundle = product.bundle;
  const unit = product.price;
  const [selected, setSelected] = useState<Option["id"]>("caja");
  const [added, setAdded] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  if (!bundle?.label || unit === null) return null;

  const unitName = (product.priceNote ?? "por unidad").replace(/^por /, "");
  const regular = unit * bundle.quantity;
  const savings = regular - bundle.price;
  const percent = Math.round((savings / regular) * 100);

  const options: Option[] = [
    {
      id: "unidad",
      title: `1 ${unitName}`,
      quantity: 1,
      price: unit,
      detail: `Precio ${product.priceNote ?? "por unidad"}`,
      savings: 0,
    },
    {
      id: "caja",
      title: bundle.label,
      quantity: bundle.quantity,
      price: bundle.price,
      detail: `Equivale a ${formatPrice(bundle.price / bundle.quantity)} ${product.priceNote ?? "por unidad"}`,
      savings,
    },
  ];
  const choice = options.find((o) => o.id === selected) ?? options[1];

  function add() {
    cart.add(product.slug, choice.quantity);
    setAdded(choice.title);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(null), 2500);
  }

  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-wider text-gray-500">
        Elige cómo comprar
      </p>
      <div
        role="radiogroup"
        aria-label="Opciones de compra"
        className="mt-3 grid grid-cols-2 gap-3"
      >
        {options.map((o) => {
          const active = o.id === selected;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(o.id)}
              className={`relative flex flex-col items-start rounded-2xl border-2 p-4 pt-5 text-left transition ${
                active
                  ? "border-green-600 bg-green-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-green-300"
              }`}
            >
              {o.savings > 0 && (
                <span className="absolute -top-3 left-3 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-bold text-white shadow">
                  Ahorra {percent}%
                </span>
              )}
              <span className="flex w-full items-center justify-between gap-2 font-bold text-navy-900">
                {o.title}
                <span
                  aria-hidden
                  className={`h-5 w-5 shrink-0 rounded-full border-2 ${
                    active
                      ? "border-green-600 bg-green-600 ring-2 ring-inset ring-white"
                      : "border-gray-300"
                  }`}
                />
              </span>
              <span className="mt-2 text-2xl md:text-3xl font-extrabold text-green-700">
                {formatPrice(o.price)}
              </span>
              {o.savings > 0 && (
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(regular)}
                </span>
              )}
              <span className="mt-1 text-xs md:text-sm text-gray-600">
                {o.detail}
              </span>
              {o.savings > 0 && (
                <span className="mt-2 rounded-lg bg-green-600 px-2 py-1 text-xs md:text-sm font-bold text-white">
                  Ahorras {formatPrice(o.savings)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <p className="mt-3 flex items-start gap-2 text-sm text-gray-600">
        <CheckCircleIcon size={18} className="mt-0.5 shrink-0 text-green-600" />
        Comprando la {bundle.label.toLowerCase()} pagas{" "}
        {formatPrice(bundle.price)} en lugar de {formatPrice(regular)}.
      </p>

      <button
        type="button"
        onClick={add}
        className={`mt-5 w-full rounded-2xl py-5 text-xl md:text-2xl font-bold text-white shadow-lg transition ${
          added ? "bg-green-600" : "bg-green-700 hover:bg-green-800"
        }`}
      >
        {added
          ? "✓ Agregado al carrito"
          : `🛒 Agregar ${choice.title.toLowerCase()} · ${formatPrice(choice.price)}`}
      </button>
      <p aria-live="polite" className="mt-2 min-h-5 text-center text-sm">
        {added && (
          <>
            <span className="sr-only">
              {product.name}, {added}, agregado al carrito.{" "}
            </span>
            <Link href="/carrito" className="text-green-700 underline">
              Ver carrito
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
