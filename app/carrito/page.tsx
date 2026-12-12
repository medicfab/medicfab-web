import type { Metadata } from "next";
import CartView from "@/components/CartView";

export const metadata: Metadata = {
  title: "Carrito",
  description: "Revisa tu pedido y envíalo a MEDIC FAB por WhatsApp.",
  robots: { index: false },
};

export default function CarritoPage() {
  return (
    <main className="flex-1 bg-gray-100">
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 md:py-14">
        <h1 className="text-3xl md:text-4xl font-bold mb-8">Tu carrito</h1>
        <CartView />
      </section>
    </main>
  );
}
