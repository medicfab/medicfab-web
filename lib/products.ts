/**
 * Catálogo de productos de MEDIC FAB.
 *
 * Para añadir un producto basta con agregar un elemento a PRODUCTS: aparece
 * en el inicio, en el catálogo (/productos), en su categoría y tiene una
 * página propia automática. Si quieres una página de detalle más completa,
 * crea app/productos/<slug>/page.tsx y marca `hasDetailPage: true`.
 */

export type CategoryId =
  | "odontologia"
  | "insumos-medicos"
  | "farmaceuticos"
  | "vitaminas"
  | "estetica"
  | "peptidos";

export const CATEGORIES: { id: CategoryId; name: string }[] = [
  { id: "odontologia", name: "Odontología" },
  { id: "insumos-medicos", name: "Insumos Médicos" },
  { id: "farmaceuticos", name: "Farmacéuticos" },
  { id: "vitaminas", name: "Vitaminas y Suplementos" },
  { id: "estetica", name: "Estética" },
  { id: "peptidos", name: "Péptidos" },
];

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
  /** Presentación corta bajo el nombre, por ejemplo "Caja x 3 jeringas". */
  presentation: string;
  /** Categorías en las que aparece (puede ser más de una). */
  categories: CategoryId[];
  /** Texto corto para la tarjeta del inicio. */
  summary: string;
  /** Descripción para buscadores y redes sociales. */
  seoDescription: string;
  image: ProductImage;
  /** Precio actual en soles. `null` = "Consultar precio". */
  price: number | null;
  /** Párrafos de descripción para la página del producto (opcional). */
  description?: string[];
  /** Características en lista para la página del producto (opcional). */
  features?: string[];
  /** Marca o laboratorio (datos estructurados para Google). */
  brand?: string;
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
  bundle?: {
    quantity: number;
    price: number;
    /** Nombre del paquete, por ejemplo "Caja x 4 viales". */
    label?: string;
  };
  /** `true` si tiene una página de detalle propia en app/productos/<slug>. */
  hasDetailPage: boolean;
  /** `true` si está agotado: se muestra pero no se puede agregar al carrito. */
  soldOut?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    slug: "kerr-herculite-precis",
    brand: "Kerr",
    name: "Kerr Herculite Precis",
    presentation: "Resina compuesta",
    categories: ["odontologia"],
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
    brand: "New Stetic",
    name: "Lidocaína New Stetic",
    presentation: "Caja x 50 cartuchos",
    categories: ["odontologia", "farmaceuticos"],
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
    brand: "Merck",
    name: "Neurobión DC 10000",
    presentation: "Caja x 3 jeringas",
    categories: ["farmaceuticos", "vitaminas"],
    summary: "Producto original. Presentación sellada. Uso profesional.",
    seoDescription:
      "Neurobión DC 10000: complejo vitamínico B1 + B6 + B12. Producto original, presentación sellada y envíos a todo el Perú.",
    image: {
      src: "/neurobion-dc-10000-blanco.jpg",
      alt: "Neurobión DC 10000, caja con 3 jeringas prellenadas",
      width: 1536,
      height: 942,
      fit: "contain",
    },
    price: 85,
    oldPrice: 100,
    hasDetailPage: true,
  },
  {
    slug: "dolo-neurobion",
    brand: "Merck",
    name: "Dolo Neurobión",
    presentation: "Caja x 3 jeringas",
    categories: ["farmaceuticos", "vitaminas"],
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
    presentation: "Presentación de 15 mg",
    categories: ["farmaceuticos"],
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
    presentation: "Caja x 10 viales de 10 mL",
    categories: ["estetica"],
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
    brand: "Pascoe",
    name: "Vitamina C",
    presentation: "Pascorbin® 7,5 g / 50 ml",
    categories: ["vitaminas", "farmaceuticos"],
    summary:
      "Pascorbin® (ácido ascórbico) 7,5 g / 50 ml, de laboratorios Pascoe. Producto original.",
    seoDescription:
      "Vitamina C Pascorbin® (ácido ascórbico) 7,5 g / 50 ml, de Pascoe. Producto original con envíos a todo el Perú. Promoción: 11 unidades por S/ 605.",
    image: {
      src: "/vitamina-c-pascorbin-2.jpg",
      alt: "Vitamina C Pascorbin® de Pascoe, frasco y caja de 50 ml",
      width: 1205,
      height: 1306,
      fit: "contain",
    },
    price: 60.5,
    priceNote: "por unidad",
    promo: "Promoción especial: lleva 11 unidades por S/ 605.00",
    bundle: { quantity: 11, price: 605 },
    hasDetailPage: false,
  },
  {
    slug: "birm-40mg-90-capsulas",
    brand: "BIRM",
    name: "BIRM 40 mg",
    presentation: "Frasco x 90 cápsulas",
    categories: ["vitaminas"],
    summary:
      "Extracto natural de Solanum dulcamara L. de 40 mg por cápsula, como complemento para el apoyo del sistema inmunológico.",
    description: [
      "BIRM® es un producto de origen natural elaborado con extracto de Solanum dulcamara L., utilizado como complemento para el cuidado de la salud.",
      "Está orientado al apoyo del sistema inmunológico y contribuye al cuidado integral del organismo. Producto natural de uso medicinal, hecho en Ecuador.",
    ],
    features: [
      "Extracto de Solanum dulcamara L.",
      "Concentración: 40 mg por cápsula",
      "Presentación: frasco x 90 cápsulas",
      "Cápsulas de fácil administración",
    ],
    seoDescription:
      "BIRM 40 mg, frasco x 90 cápsulas: extracto natural de Solanum dulcamara L. para el apoyo del sistema inmunológico. S/ 155.00 con envíos a todo el Perú.",
    image: {
      src: "/birm-40mg-90-capsulas.jpg",
      alt: "BIRM inmunomodulador, frasco y caja de 90 cápsulas",
      width: 1060,
      height: 1060,
      fit: "contain",
    },
    price: 155,
    hasDetailPage: false,
  },
  {
    slug: "tirze-15mg-tg15",
    brand: "INDUFAR",
    name: "Tirze 15 mg",
    presentation: "T.G. 15 · 15 mg / 0,5 mL · vial",
    categories: ["peptidos"],
    summary:
      "T.G. 15, solución inyectable de 15 mg / 0,5 mL que actúa sobre los receptores GIP y GLP-1. Laboratorio INDUFAR.",
    description: [
      "T.G. 15 es una solución inyectable que actúa sobre los receptores GIP y GLP-1, involucrados en la regulación de la glucosa y el apetito.",
      "Indicaciones: medicamento utilizado bajo supervisión médica para el tratamiento de la diabetes mellitus tipo 2 y otras indicaciones autorizadas según la ficha técnica.",
      "Importante: medicamento de prescripción médica. Su utilización requiere evaluación y seguimiento por un profesional de la salud.",
    ],
    features: [
      "Concentración: 15 mg / 0,5 mL",
      "Presentación: caja con 4 viales monodosis",
      "Laboratorio: INDUFAR",
      "Vía de administración: subcutánea",
      "Conservación: refrigerar entre 2 °C y 8 °C. No congelar",
    ],
    seoDescription:
      "Tirze 15 mg (T.G. 15, INDUFAR), solución inyectable 15 mg / 0,5 mL. Vial a S/ 200.00 o caja x 4 viales a S/ 650.00. Uso bajo prescripción médica. Envíos a todo el Perú.",
    image: {
      src: "/tirze-15mg-tg15.jpg",
      alt: "T.G. 15 de INDUFAR, caja y 4 viales de 15 mg / 0,5 mL",
      width: 1254,
      height: 1254,
      fit: "contain",
    },
    price: 200,
    priceNote: "por vial",
    bundle: { quantity: 4, price: 650, label: "Caja x 4 viales" },
    hasDetailPage: false,
  },
  {
    slug: "off-family-repelente-aerosol",
    brand: "OFF!",
    name: "OFF! Family Repelente",
    presentation: "Aerosol 179 g (237 mL)",
    categories: ["insumos-medicos"],
    summary:
      "Repelente de insectos en aerosol de SC Johnson. Protección contra mosquitos de hasta 6 horas, para uso diario de toda la familia.",
    description: [
      "OFF! Family es un repelente de insectos en aerosol de SC Johnson que ofrece protección efectiva contra mosquitos de hasta 6 horas.",
      "Ideal para el uso diario de toda la familia: su fórmula deja una sensación no grasa en la piel y es resistente al sudor.",
    ],
    features: [
      "Protección contra mosquitos de hasta 6 horas",
      "Ideal para toda la familia y uso diario",
      "Sensación no grasa",
      "Resistente al sudor",
      "Contenido neto: 179 g (237 mL)",
    ],
    seoDescription:
      "OFF! Family repelente de insectos en aerosol 179 g (237 mL), de SC Johnson: protección contra mosquitos de hasta 6 horas. S/ 60.00 con envíos a todo el Perú.",
    image: {
      src: "/off-family-aerosol.jpg",
      alt: "Repelente OFF! Family en aerosol de 179 g",
      width: 1199,
      height: 1312,
      fit: "contain",
    },
    price: 60,
    hasDetailPage: false,
  },
  {
    slug: "off-extra-duracion-repelente-liquido",
    brand: "OFF!",
    name: "OFF! Extra Duración Repelente",
    presentation: "Líquido con atomizador 164 g (177 mL)",
    categories: ["insumos-medicos"],
    summary:
      "Repelente líquido de insectos con atomizador de SC Johnson. Protección de larga duración contra mosquitos, de hasta 8 horas.",
    description: [
      "OFF! Extra Duración es un repelente líquido de insectos con atomizador de SC Johnson que brinda protección de larga duración contra mosquitos, de hasta 8 horas.",
      "Su tecnología Sheermist ofrece mayor cobertura en cada aplicación. Ideal para actividades al aire libre.",
    ],
    features: [
      "Protección contra mosquitos de hasta 8 horas",
      "Repelente líquido con atomizador",
      "Tecnología Sheermist de mayor cobertura",
      "Contenido neto: 164 g (177 mL)",
    ],
    seoDescription:
      "OFF! Extra Duración repelente líquido de insectos con atomizador 164 g (177 mL), de SC Johnson: protección contra mosquitos de hasta 8 horas. S/ 70.00 con envíos a todo el Perú.",
    image: {
      src: "/off-extra-duracion-liquido.jpg",
      alt: "Repelente OFF! Extra Duración líquido con atomizador de 177 mL",
      width: 1199,
      height: 1312,
      fit: "contain",
    },
    price: 70,
    hasDetailPage: false,
    soldOut: true,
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

export function isOffer(product: Product): boolean {
  return product.oldPrice !== undefined || product.bundle !== undefined;
}

/** Etiqueta corta de promoción por paquete, por ejemplo "Lleva 11 por S/ 605". */
export function bundleLabel(product: Product): string | null {
  if (!product.bundle) return null;
  if (product.bundle.label)
    return `${product.bundle.label} por ${formatPrice(product.bundle.price)}`;
  const price = Number.isInteger(product.bundle.price)
    ? `S/ ${product.bundle.price}`
    : formatPrice(product.bundle.price);
  return `Lleva ${product.bundle.quantity} por ${price}`;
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
