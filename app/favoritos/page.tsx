import type { Metadata } from "next";
import FavoritesView from "@/components/FavoritesView";

export const metadata: Metadata = {
  title: "Favoritos",
  robots: { index: false },
};

export default function FavoritosPage() {
  return (
    <main className="flex-1 bg-gray-50">
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-6 md:py-12">
        <h1 className="text-2xl md:text-4xl font-extrabold text-navy-900 mb-5">
          Mis favoritos
        </h1>
        <FavoritesView />
      </section>
    </main>
  );
}
