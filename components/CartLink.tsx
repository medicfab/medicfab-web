"use client";

import Link from "next/link";
import { useCartItems } from "@/lib/cart-store";

/** Icono del carrito del encabezado, con el número de unidades. */
export default function CartLink({ onClick }: { onClick?: () => void }) {
  const count = useCartItems().reduce((sum, i) => sum + i.quantity, 0);
  const label =
    count === 0
      ? "Carrito vacío"
      : `Carrito: ${count} ${count === 1 ? "unidad" : "unidades"}`;

  return (
    <Link
      href="/carrito"
      onClick={onClick}
      aria-label={label}
      className="relative p-2 text-teal-700 hover:text-teal-800"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2 3h3l2.7 12.4a1.5 1.5 0 0 0 1.5 1.1h8.9a1.5 1.5 0 0 0 1.5-1.2L21 7H6" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
