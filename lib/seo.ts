/**
 * SEO y GEO: metadatos y datos estructurados (schema.org) para Google
 * y para buscadores con IA (ChatGPT, Gemini, Perplexity…).
 * Todo sale del catálogo y de los datos de lib/site.ts.
 */
import type { Metadata } from "next";
import { categoryName } from "@/lib/catalog";
import { formatPrice, productUrl, type Product } from "@/lib/products";
import { SITE } from "@/lib/site";

type Json = Record<string, unknown>;

export const abs = (path: string) => `${SITE.url}${path === "/" ? "" : path}`;

const ORG_ID = `${SITE.url}/#organizacion`;

/** Título de producto: nombre + presentación + "precio en Perú". */
export function productTitle(p: Product): string {
  const detail = p.presentation.startsWith("Presentación")
    ? ""
    : ` – ${p.presentation}`;
  return `${p.name}${detail}${p.price === null ? "" : ", precio en Perú"}`;
}

/** Metadatos de una página de producto (título, canónica, redes sociales). */
export function productMetadata(p: Product): Metadata {
  const url = productUrl(p);
  const title = productTitle(p);
  return {
    title,
    description: p.seoDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: `${title} | ${SITE.name}`,
      description: p.seoDescription,
      images: [
        {
          url: p.image.src,
          width: p.image.width,
          height: p.image.height,
          alt: p.image.alt,
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
}

/** La empresa: tienda en Lima con envíos a todo el Perú. */
export function organizationLd(): Json {
  return {
    "@type": ["Organization", "Store"],
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: ["Medic Fab", "MedicFab"],
    description: SITE.description,
    slogan: SITE.tagline,
    url: SITE.url,
    logo: abs("/icon.png"),
    image: abs("/opengraph-image"),
    telephone: `+${SITE.phone}`,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressRegion: "Lima",
      addressCountry: "PE",
    },
    areaServed: { "@type": "Country", name: "Perú" },
    currenciesAccepted: "PEN",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "19:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "ventas",
      telephone: `+${SITE.phone}`,
      email: SITE.email,
      areaServed: "PE",
      availableLanguage: "es",
    },
    sameAs: [`https://wa.me/${SITE.phone}`],
    knowsAbout: [
      "Insumos odontológicos",
      "Insumos médicos",
      "Productos farmacéuticos",
      "Vitaminas y suplementos",
      "Productos de estética",
    ],
  };
}

/** El sitio, con el buscador del catálogo. */
export function websiteLd(): Json {
  return {
    "@type": "WebSite",
    "@id": `${SITE.url}/#sitio`,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "es-PE",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE.url}/productos?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/** Ficha de producto con precio en soles. */
export function productLd(p: Product): Json {
  const url = abs(productUrl(p));
  const data: Json = {
    "@type": "Product",
    "@id": `${url}#producto`,
    name: p.name,
    description: p.summary,
    image: abs(p.image.src),
    url,
    sku: p.slug,
    category: p.categories.map(categoryName).join(" > "),
    ...(p.brand && { brand: { "@type": "Brand", name: p.brand } }),
  };
  if (p.price !== null) {
    data.offers = {
      "@type": "Offer",
      url,
      price: p.price.toFixed(2),
      priceCurrency: "PEN",
      availability: p.soldOut
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORG_ID },
      areaServed: "PE",
    };
  }
  return data;
}

export function breadcrumbLd(items: [name: string, path: string][]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export function faqLd(faq: readonly (readonly [string, string])[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/** Lista de productos (catálogo). */
export function itemListLd(products: Product[]): Json {
  return {
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(productUrl(p)),
      name: p.name,
    })),
  };
}

/** Datos de un producto + su ruta de navegación. */
export function productPageLd(p: Product): Json[] {
  return [
    productLd(p),
    breadcrumbLd([
      ["Inicio", "/"],
      ["Productos", "/productos"],
      [p.name, productUrl(p)],
    ]),
  ];
}

/** Línea de precio en texto plano (llms.txt). */
export function priceText(p: Product): string {
  if (p.price === null) return "Precio a consultar";
  let text = formatPrice(p.price);
  if (p.priceNote) text += ` ${p.priceNote}`;
  if (p.oldPrice) text += ` (antes ${formatPrice(p.oldPrice)})`;
  if (p.bundle)
    text += p.bundle.label
      ? `; ${p.bundle.label.toLowerCase()}: ${formatPrice(p.bundle.price)}`
      : `; promoción: ${p.bundle.quantity} unidades por ${formatPrice(p.bundle.price)}`;
  return text;
}
