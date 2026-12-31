/**
 * /llms.txt: resumen de MEDIC FAB en texto simple para asistentes de IA
 * (ChatGPT, Claude, Gemini, Perplexity…). Se genera desde el catálogo,
 * así que los precios siempre coinciden con la web.
 */
import { categoryName } from "@/lib/catalog";
import { FAQ } from "@/lib/faq";
import { CATEGORIES, PRODUCTS, productUrl } from "@/lib/products";
import { abs, priceText } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const products = PRODUCTS.map(
    (p) =>
      `- [${p.name}](${abs(productUrl(p))}): ${p.presentation}${p.brand ? `, marca ${p.brand}` : ""}. ${priceText(p)}${p.soldOut ? " (agotado)" : ""}. Categoría: ${p.categories.map(categoryName).join(", ")}. ${p.summary}`,
  ).join("\n");

  const text = `# ${SITE.name}

> ${SITE.name} es una distribuidora de productos médicos y odontológicos en ${SITE.location}. Vende productos originales para profesionales de la salud y hace envíos a todo el Perú. Los pedidos se hacen desde el carrito de la web y se confirman por WhatsApp.

## Datos de contacto

- Sitio web: ${SITE.url}
- WhatsApp y teléfono: ${SITE.phoneDisplay} (https://wa.me/${SITE.phone})
- Correo: ${SITE.email}
- Ubicación: ${SITE.location}
- Horario: ${SITE.hours.days}, ${SITE.hours.time}
- Envíos: a todo el Perú
- Moneda: soles (S/)

## Categorías

${CATEGORIES.map((c) => `- [${c.name}](${SITE.url}/productos?categoria=${c.id})`).join("\n")}

## Productos y precios

${products}

## Preguntas frecuentes

${FAQ.map(([q, a]) => `### ${q}\n\n${a}`).join("\n\n")}

## Páginas

- [Inicio](${SITE.url})
- [Catálogo de productos](${SITE.url}/productos)
- [Ofertas](${SITE.url}/productos?ofertas=1)
- [Nosotros](${SITE.url}/nosotros)

Aviso: los medicamentos son de uso profesional y deben usarse bajo indicación de un profesional de la salud. Precios en soles; confirmar stock y precio vigente por WhatsApp.
`;

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
