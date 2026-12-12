/**
 * Catálogo de productos de MEDIC FAB.
 *
 * Para añadir un producto nuevo al inicio basta con agregar un elemento a
 * PRODUCTS. Si además tiene página de detalle, crea la carpeta
 * app/productos/<slug>/page.tsx y marca `hasDetailPage: true`.
 */

export type ProductImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** "cover" rellena el recuadro; "contain" muestra la imagen completa. */
  fit?: "cover" | "contain";
};

export type Product = {
  slug: string;
  name: string;
  /** Texto corto para la tarjeta del inicio. */
  summary: string;
  /** Descripción para buscadores y redes sociales. */
  seoDescription: string;
  image: ProductImage;
  /** Precio actual en soles. `null` = "Consultar precio". */
  price: number | null;
  /** Precio anterior, si el producto está en oferta. */
  oldPrice?: number;
  /** Texto bajo el precio, por ejemplo "por unidad". */
  priceNote?: string;
  /** Promoción destacada en la tarjeta, por ejemplo por volumen. */
  promo?: string;
  /**
   * Precio por paquete que el carrito aplica solo.
   * Ejemplo: { quantity: 11, price: 605 } = cada 11 unidades cuestan S/ 605.
   */
  bundle?: { quantity: number; price: number };
  hasDetailPage: boolean;
};

export const PRODUCTS: Product[] = [
  {
    slug: "kerr-herculite-precis",
    name: "Kerr Herculite Precis",
    summary:
      "Resina compuesta de excelente estética, alta resistencia y fácil manipulación.",
    seoDescription:
      "Kerr Herculite Precis: resina compuesta de excelente estética, alta resistencia y fácil manipulación.",
    image: {
      src: "/kerr.jpg.png",
      alt: "Resina Kerr Herculite Precis",
      width: 1129,
      height: 1393,
      fit: "cover",
    },
    price: 90,
    hasDetailPage: false,
  },
  {
    slug: "lidocaina-new-stetic",
    name: "Lidocaína New Stetic",
    summary: "Caja con 50 cartuchos. Anestésico local con epinefrina 1:80.000.",
    seoDescription:
      "Lidocaína New Stetic: caja con 50 cartuchos. Anestésico local con epinefrina 1:80.000.",
    image: {
      src: "/lidocaina.jpg.png",
      alt: "Lidocaína New Stetic",
      width: 493,
      height: 389,
      fit: "cover",
    },
    price: null,
    hasDetailPage: false,
  },
  {
    slug: "neurobion-dc-10000",
    name: "Neurobión DC 10000",
    summary: "Producto original. Presentación sellada. Uso profesional.",
    seoDescription:
      "Neurobión DC 10000: complejo vitamínico B1 + B6 + B12. Producto original, presentación sellada y envíos a todo el Perú.",
    image: {
      src: "/neurobion10000.png",
      alt: "Neurobión DC 10000",
      width: 1448,
      height: 1086,
      fit: "cover",
    },
    price: 85,
    oldPrice: 100,
    hasDetailPage: true,
  },
  {
    slug: "dolo-neurobion",
    name: "Dolo Neurobión",
    summary:
      "Complejo vitamínico con efecto analgésico. Producto original y de uso profesional.",
    seoDescription:
      "Dolo Neurobión: complejo vitamínico con efecto analgésico. Producto original de uso profesional con envíos a todo el Perú.",
    image: {
      src: "/doloneurobion.png",
      alt: "Dolo Neurobión",
      width: 616,
      height: 360,
      fit: "contain",
    },
    price: 95,
    oldPrice: 110,
    hasDetailPage: true,
  },
  {
    slug: "tirzepatida-zphcd",
    name: "Tirzepatida ZPHCD 15 mg",
    summary: "Producto original. Presentación de 15 mg.",
    seoDescription:
      "Tirzepatida ZPHCD 15 mg. Consulta disponibilidad y condiciones. Uso bajo indicación y supervisión de un profesional de la salud.",
    image: {
      src: "/tirzepatida-zphcd.png",
      alt: "Tirzepatida ZPHCD 15 mg",
      width: 433,
      height: 577,
      fit: "contain",
    },
    price: 490,
    oldPrice: 550,
    hasDetailPage: true,
  },
  {
    slug: "tone-girl",
    name: "Tone Girl®",
    summary:
      "Solución de peptonas activadas para protocolos profesionales de estética corporal.",
    seoDescription:
      "Tone Girl®: solución de peptonas activadas para protocolos profesionales de estética corporal. Envíos a todo el Perú.",
    image: {
      src: "/tone-girl.png",
      alt: "Tone Girl",
      width: 577,
      height: 433,
      fit: "contain",
    },
    price: 200,
    oldPrice: 225,
    hasDetailPage: true,
  },
  {
    slug: "vitamina-c-pascorbin",
    name: "Vitamina C",
    summary:
      "Pascorbin® (ácido ascórbico) 7,5 g / 50 ml, de laboratorios Pascoe. Producto original.",
    seoDescription:
      "Vitamina C Pascorbin® (ácido ascórbico) 7,5 g / 50 ml, de Pascoe. Producto original con envíos a todo el Perú. Promoción: 11 unidades por S/ 605.",
    image: {
      src: "/vitamina-c-pascorbin.jpg",
      alt: "Vitamina C Pascorbin® de Pascoe, frasco y caja de 50 ml",
      width: 1205,
      height: 1305,
      fit: "contain",
    },
    price: 60.5,
    priceNote: "por unidad",
    promo: "Promoción especial: lleva 11 unidades por S/ 605.00",
    bundle: { quantity: 11, price: 605 },
    hasDetailPage: false,
  },
];

export function findProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProduct(slug: string): Product {
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    throw new Error(`Producto no encontrado en lib/products.ts: ${slug}`);
  }
  return product;
}

export function productUrl(product: Product): string {
  return `/productos/${product.slug}`;
}

/** Formato de precio uniforme: "S/ 85.00". */
export function formatPrice(amount: number): string {
  return `S/ ${amount.toFixed(2)}`;
}

/** Ahorro en soles, solo si el producto está en oferta. */
export function savings(product: Product): number | null {
  if (product.price === null || product.oldPrice === undefined) return null;
  return product.oldPrice - product.price;
}
