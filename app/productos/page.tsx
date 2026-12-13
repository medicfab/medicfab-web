import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogView from "@/components/CatalogView";
import JsonLd from "@/components/JsonLd";
import ProductTile from "@/components/ProductTile";
import { PRODUCTS } from "@/lib/products";
import { breadcrumbLd, itemListLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Catálogo de insumos médicos y odontológicos",
  description:
    "Catálogo de MEDIC FAB: productos odontológicos, insumos médicos, farmacéuticos, vitaminas y estética. Envíos a todo el Perú.",
  alternates: { canonical: "/productos" },
};

export default function ProductosPage() {
  return (
    <main className="flex-1 bg-gray-50">
      <JsonLd
        data={[
          itemListLd(PRODUCTS),
          breadcrumbLd([
            ["Inicio", "/"],
            ["Productos", "/productos"],
          ]),
        ]}
      />
      <section className="max-w-7xl mx-auto py-6 md:py-12">
        <Suspense
          fallback={
            // Versión completa ya incluida en el HTML: la leen Google y los
            // buscadores con IA aunque no ejecuten JavaScript.
            <div className="px-4 md:px-8">
              <h1 className="text-2xl md:text-4xl font-extrabold text-navy-900">
                Todos los productos
              </h1>
              <p className="mt-4 text-sm text-gray-500">
                {PRODUCTS.length} productos
              </p>
              <div className="mt-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {PRODUCTS.map((p, i) => (
                  <ProductTile key={p.slug} product={p} priority={i < 2} />
                ))}
              </div>
            </div>
          }
        >
          <CatalogView />
        </Suspense>
      </section>
    </main>
  );
}
