import type { Metadata } from "next";
import Link from "next/link";
import WhatsAppLink from "@/components/WhatsAppLink";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="flex-1 bg-gray-50 flex items-center">
      <div className="max-w-2xl mx-auto px-5 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-green-600">
          Error 404
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mt-3">
          No encontramos esta página
        </h1>
        <p className="text-gray-600 text-lg mt-4">
          Es posible que el enlace haya cambiado. Puedes volver al inicio o
          escribirnos por WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="bg-green-600 hover:bg-green-700 transition text-white px-8 py-4 rounded-xl"
          >
            Volver al inicio
          </Link>
          <WhatsAppLink className="border border-green-600 text-green-600 px-8 py-4 rounded-xl hover:bg-green-50 transition">
            Escribir por WhatsApp
          </WhatsAppLink>
        </div>
      </div>
    </main>
  );
}
