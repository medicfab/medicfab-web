import type { Metadata } from "next";
import { productMetadata } from "@/lib/seo";
import ProductDetail from "@/components/ProductDetail";
import { getProduct } from "@/lib/products";

const product = getProduct("dolo-neurobion");

export const metadata: Metadata = productMetadata(product);

export default function DoloNeurobionPage() {
  return (
    <ProductDetail
      product={product}
      subtitle="Complejo vitamínico con efecto analgésico para uso profesional."
      highlights={[
        "Producto Original",
        "Presentación Sellada",
        "Uso Profesional",
      ]}
      description={[
        "Dolo Neurobión es un medicamento inyectable que combina vitaminas del complejo B con componentes analgésicos y antiinflamatorios, formulado para el tratamiento del dolor de origen neurológico y musculoesquelético bajo indicación médica.",
        "Producto original, con presentación sellada de fábrica y distribuido con garantía de calidad por MEDIC FAB.",
      ]}
      features={[
        "Complejo vitamínico B1 + B6 + B12",
        "Acción analgésica",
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
