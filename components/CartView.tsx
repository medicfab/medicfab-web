"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import WhatsAppLink from "@/components/WhatsAppLink";
import {
  MAX_QUANTITY,
  orderMessage,
  summarize,
  type CartLine,
  type Customer,
} from "@/lib/cart";
import { cart, useCartItems, useHydrated, useProfile } from "@/lib/cart-store";
import { formatPrice, productUrl } from "@/lib/products";

export default function CartView() {
  const hydrated = useHydrated();
  const summary = summarize(useCartItems());
  const saved = useProfile();
  // Lo escrito aquí tiene prioridad; si no, se usan los datos de "Mi cuenta".
  const [edits, setEdits] = useState<Partial<Customer>>({});
  const customer: Customer = {
    name: edits.name ?? saved.name,
    city: edits.city ?? saved.city,
    note: edits.note ?? "",
  };

  if (!hydrated) {
    return <p className="text-gray-500 py-10 text-center">Cargando carrito…</p>;
  }

  if (summary.lines.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 text-center">
        <p className="text-5xl" aria-hidden="true">
          🛒
        </p>
        <h2 className="text-2xl font-bold mt-4">Tu carrito está vacío</h2>
        <p className="text-gray-600 mt-3">
          Agrega productos desde el catálogo y envíanos tu pedido por WhatsApp.
        </p>
        <Link
          href="/productos"
          className="inline-block mt-8 bg-green-700 hover:bg-green-800 transition text-white px-8 py-4 rounded-xl"
        >
          Ver productos
        </Link>
      </div>
    );
  }

  const update =
    (field: keyof Customer) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setEdits({ ...edits, [field]: e.target.value });

  return (
    <div className="grid lg:grid-cols-3 gap-8 items-start">
      {/* Productos */}
      <ul
        className="lg:col-span-2 space-y-4"
        aria-label="Productos del carrito"
      >
        {summary.lines.map((line) => (
          <CartRow key={line.product.slug} line={line} />
        ))}
      </ul>

      {/* Resumen y envío */}
      <section
        aria-labelledby="resumen"
        className="bg-white rounded-3xl shadow-lg p-6 md:p-8 lg:sticky lg:top-28"
      >
        <h2 id="resumen" className="text-2xl font-bold text-green-700">
          Resumen del pedido
        </h2>

        <div className="flex justify-between items-end mt-6 border-b pb-4">
          <span className="text-lg">
            Total ({summary.count} {summary.count === 1 ? "unidad" : "unidades"}
            )
          </span>
          <span className="text-3xl font-bold">
            {formatPrice(summary.total)}
          </span>
        </div>
        {summary.hasUnpricedItems && (
          <p className="text-sm text-gray-500 mt-3">
            No incluye los productos con precio a consultar.
          </p>
        )}
        <p className="text-sm text-gray-500 mt-3">
          🚚 El costo de envío se coordina por WhatsApp. Envíos a todo el Perú.
        </p>

        <div className="mt-6 space-y-4">
          <Field label="Nombre (opcional)" id="nombre">
            <input
              id="nombre"
              autoComplete="name"
              maxLength={80}
              value={customer.name}
              onChange={update("name")}
              className="input"
            />
          </Field>
          <Field label="Ciudad o distrito de envío (opcional)" id="ciudad">
            <input
              id="ciudad"
              autoComplete="address-level2"
              maxLength={80}
              value={customer.city}
              onChange={update("city")}
              className="input"
            />
          </Field>
          <Field label="Comentario (opcional)" id="comentario">
            <textarea
              id="comentario"
              rows={2}
              maxLength={300}
              value={customer.note}
              onChange={update("note")}
              className="input"
            />
          </Field>
        </div>

        <WhatsAppLink
          message={orderMessage(summary, customer)}
          className="mt-6 block text-center bg-green-600 hover:bg-green-700 transition text-white text-xl font-bold py-4 rounded-2xl shadow-lg"
        >
          💬 Enviar pedido por WhatsApp
        </WhatsAppLink>
        <p className="text-xs text-gray-500 text-center mt-3">
          Se abrirá WhatsApp con tu pedido ya escrito. Confirmaremos stock,
          envío y forma de pago.
        </p>

        <div className="mt-6 flex flex-wrap justify-between gap-3 text-sm">
          <Link href="/productos" className="text-green-700 underline">
            ← Seguir comprando
          </Link>
          <button
            type="button"
            onClick={() => {
              if (window.confirm("¿Vaciar el carrito?")) cart.clear();
            }}
            className="text-gray-500 underline hover:text-red-600"
          >
            Vaciar carrito
          </button>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  id,
  children,
}: {
  label: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function CartRow({ line }: { line: CartLine }) {
  const { product, quantity } = line;
  const bundle = product.bundle;
  const missingForBundle =
    bundle && quantity < bundle.quantity ? bundle.quantity - quantity : 0;

  return (
    <li className="bg-white rounded-2xl shadow p-4 md:p-5 flex gap-4">
      <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 bg-white">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="96px"
          className="object-contain"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-3">
          <h3 className="font-bold text-lg leading-snug">
            {product.hasDetailPage ? (
              <Link href={productUrl(product)} className="hover:text-green-700">
                {product.name}
              </Link>
            ) : (
              product.name
            )}
          </h3>
          <button
            type="button"
            onClick={() => cart.remove(product.slug)}
            aria-label={`Quitar ${product.name} del carrito`}
            className="text-gray-400 hover:text-red-600 text-2xl leading-none px-1"
          >
            ×
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-1">
          {product.price === null
            ? "Precio a consultar"
            : `${formatPrice(product.price)} c/u`}
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <div
            className="flex items-center border rounded-xl overflow-hidden"
            role="group"
            aria-label={`Cantidad de ${product.name}`}
          >
            <button
              type="button"
              onClick={() => cart.setQuantity(product.slug, quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Quitar una unidad"
              className="w-11 h-11 text-xl text-green-700 disabled:text-gray-300"
            >
              −
            </button>
            <input
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_QUANTITY}
              value={quantity}
              onChange={(e) =>
                cart.setQuantity(product.slug, Number(e.target.value))
              }
              aria-label="Cantidad"
              className="w-12 h-11 text-center font-semibold border-x [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
            <button
              type="button"
              onClick={() => cart.setQuantity(product.slug, quantity + 1)}
              disabled={quantity >= MAX_QUANTITY}
              aria-label="Agregar una unidad"
              className="w-11 h-11 text-xl text-green-700 disabled:text-gray-300"
            >
              +
            </button>
          </div>

          <p className="text-xl font-bold">
            {line.total === null ? "A consultar" : formatPrice(line.total)}
          </p>
        </div>

        {line.bundleSavings > 0 && (
          <p className="mt-3 text-sm font-semibold text-green-700">
            🎁 Promoción aplicada: ahorras {formatPrice(line.bundleSavings)}
          </p>
        )}
        {missingForBundle > 0 && bundle && (
          <p className="mt-3 text-sm text-amber-800">
            🎁 Agrega {missingForBundle} más y llévate{" "}
            {bundle.label
              ? `la ${bundle.label.toLowerCase()}`
              : bundle.quantity}{" "}
            por {formatPrice(bundle.price)}.
          </p>
        )}
      </div>
    </li>
  );
}
