import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogView from "@/components/CatalogView";

export const metadata: Metadata = {
  title: "Productos",
  description:
    "Catálogo de MEDIC FAB: productos odontológicos, insumos médicos, farmacéuticos, vitaminas y estética. Envíos a todo el Perú.",
  alternates: { canonical: "/productos" },
};

export default function ProductosPage() {
  return (
    <main className="flex-1 bg-gray-50">
      <section className="max-w-7xl mx-auto py-6 md:py-12">
        <Suspense
          fallback={
            <p className="px-4 md:px-8 text-gray-500">Cargando catálogo…</p>
          }
        >
          <CatalogView />
        </Suspense>
      </section>
    </main>
  );
}
