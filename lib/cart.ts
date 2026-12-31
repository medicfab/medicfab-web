/**
 * Lógica del carrito: precios, promociones y mensaje de pedido.
 * No depende del navegador, así que se puede probar por separado.
 */
import { findProduct, formatPrice, type Product } from "@/lib/products";
import { SITE } from "@/lib/site";

export type CartItem = { slug: string; quantity: number };

export const MAX_QUANTITY = 99;

export type CartLine = {
  product: Product;
  quantity: number;
  /** Total de la línea en soles; `null` si el producto es "consultar precio". */
  total: number | null;
  /** Lo que costaría sin la promoción por paquete. */
  regularTotal: number | null;
  /** Ahorro por la promoción por paquete (0 si no aplica). */
  bundleSavings: number;
};

export type CartSummary = {
  lines: CartLine[];
  /** Suma de los productos con precio. */
  total: number;
  /** Número total de unidades. */
  count: number;
  /** Hay productos con precio a consultar. */
  hasUnpricedItems: boolean;
};

const round = (n: number) => Math.round(n * 100) / 100;

/** Limita la cantidad a un número entero entre 1 y MAX_QUANTITY. */
export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

export function lineFor(product: Product, quantity: number): CartLine {
  if (product.price === null) {
    return {
      product,
      quantity,
      total: null,
      regularTotal: null,
      bundleSavings: 0,
    };
  }

  const regularTotal = round(product.price * quantity);
  let total = regularTotal;

  if (product.bundle && quantity >= product.bundle.quantity) {
    const bundles = Math.floor(quantity / product.bundle.quantity);
    const rest = quantity % product.bundle.quantity;
    total = round(bundles * product.bundle.price + rest * product.price);
  }

  return {
    product,
    quantity,
    total,
    regularTotal,
    bundleSavings: round(regularTotal - total),
  };
}

/** Convierte lo guardado en el navegador en líneas con precios actuales. */
export function summarize(items: CartItem[]): CartSummary {
  const lines: CartLine[] = [];
  for (const item of items) {
    const product = findProduct(item.slug);
    // Los productos agotados no se pueden pedir.
    if (product && !product.soldOut)
      lines.push(lineFor(product, clampQuantity(item.quantity)));
  }

  return {
    lines,
    total: round(lines.reduce((sum, l) => sum + (l.total ?? 0), 0)),
    count: lines.reduce((sum, l) => sum + l.quantity, 0),
    hasUnpricedItems: lines.some((l) => l.total === null),
  };
}

export type Customer = { name: string; city: string; note: string };

/** Texto del pedido que se envía por WhatsApp. */
export function orderMessage(summary: CartSummary, customer: Customer): string {
  const rows = summary.lines.map((line) => {
    const name = `${line.quantity} × ${line.product.name}`;
    if (line.total === null) return `• ${name} — precio a consultar`;
    const promo =
      line.bundleSavings > 0 && line.product.bundle
        ? line.product.bundle.label
          ? ` (${line.product.bundle.label.toLowerCase()} a ${formatPrice(line.product.bundle.price)})`
          : ` (promoción ${line.product.bundle.quantity} por ${formatPrice(line.product.bundle.price)})`
        : "";
    return `• ${name} — ${formatPrice(line.total)}${promo}`;
  });

  const totalLine = summary.hasUnpricedItems
    ? `Total: ${formatPrice(summary.total)} (sin incluir productos con precio a consultar)`
    : `Total: ${formatPrice(summary.total)}`;

  const extra = [
    customer.name.trim() && `Nombre: ${customer.name.trim()}`,
    customer.city.trim() && `Envío a: ${customer.city.trim()}`,
    customer.note.trim() && `Comentario: ${customer.note.trim()}`,
  ].filter(Boolean);

  return [
    `Hola ${SITE.name}, quiero hacer este pedido:`,
    "",
    ...rows,
    "",
    totalLine,
    ...extra,
  ].join("\n");
}
