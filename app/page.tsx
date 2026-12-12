import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import WhatsAppLink from "@/components/WhatsAppLink";
import { PRODUCTS } from "@/lib/products";

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      {/* Portada */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Productos Médicos y Odontológicos
              <span className="text-teal-600"> de Calidad</span>
            </h1>

            <p className="text-gray-600 mt-6 md:mt-8 text-lg md:text-xl">
              Distribuimos productos odontológicos y médicos originales,
              ofreciendo garantía, seguridad y envíos a todo el Perú.
            </p>

            <div className="mt-8 md:mt-10 flex flex-wrap gap-4 md:gap-5">
              <WhatsAppLink className="bg-teal-600 text-white px-8 py-4 rounded-xl hover:bg-teal-700 transition">
                Contactar por WhatsApp
              </WhatsAppLink>

              <a
                href="#productos"
                className="border border-teal-600 text-teal-600 px-8 py-4 rounded-xl hover:bg-teal-50 transition"
              >
                Ver Productos
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <Image
              src="/logo.png.jpeg"
              alt="Logotipo de MEDIC FAB"
              width={500}
              height={500}
              preload
              sizes="(max-width: 768px) 256px, 384px"
              className="w-64 md:w-96 h-auto"
            />
          </div>
        </div>
      </section>

      {/* Productos */}
      <section
        id="productos"
        className="max-w-7xl mx-auto px-5 md:px-10 pt-12 md:pt-20 pb-20 md:pb-28 scroll-mt-24"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
          Productos Destacados
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
