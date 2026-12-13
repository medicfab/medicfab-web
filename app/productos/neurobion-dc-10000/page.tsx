import type { Metadata } from "next";
import { productMetadata } from "@/lib/seo";
import ProductDetail from "@/components/ProductDetail";
import { getProduct } from "@/lib/products";

const product = getProduct("neurobion-dc-10000");

export const metadata: Metadata = productMetadata(product);

export default function NeurobionPage() {
  return (
    <ProductDetail
      product={product}
      subtitle="Complejo vitamínico inyectable de alta calidad."
      highlights={[
        "Producto Original",
        "Presentación Sellada",
        "Uso Profesional",
      ]}
      description={[
        "Neurobión DC 10000 es un complejo vitamínico inyectable que combina Tiamina (Vitamina B1), Piridoxina (Vitamina B6) y Cianocobalamina (Vitamina B12), formulado para uso profesional bajo indicación médica.",
        "Producto original, con presentación sellada de fábrica y distribuido con garantía de calidad por MEDIC FAB.",
      ]}
      features={[
        "Complejo vitamínico B1 + B6 + B12",
        "Caja con 3 jeringas prellenadas",
        "Doble cámara",
        "Producto original",
        "Uso profesional",
      ]}
      info={[
        ["Laboratorio", "Merck"],
        ["Presentación", "Caja x 3 jeringas"],
        ["Vía", "Intramuscular"],
        ["Disponibilidad", "En Stock"],
        ["Envíos", "Todo el Perú"],
      ]}
    />
  );
}
