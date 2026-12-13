import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { productMetadata, productPageLd } from "@/lib/seo";
import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";
import Breadcrumb from "@/components/Breadcrumb";
import WhatsAppLink from "@/components/WhatsAppLink";
import { productMessage } from "@/lib/site";
import { formatPrice, getProduct } from "@/lib/products";

const product = getProduct("tone-girl");

export const metadata: Metadata = productMetadata(product);

export default function ToneGirlPage() {
  return (
    <main className="flex-1 bg-gray-100">
      <JsonLd data={[...productPageLd(product)]} />
      <Breadcrumb current={product.name} />

      {/* Producto */}
      <section className="max-w-6xl mx-auto px-5 md:px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Imagen */}
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden border">
            <div className="relative w-full h-72 md:h-96 bg-white overflow-hidden">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                preload
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-6"
              />
            </div>
          </div>

          {/* Información */}
          <div className="bg-white rounded-3xl shadow-lg p-6 md:p-8">
            <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
              OFERTA
            </span>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-5">
              {product.name}
            </h1>

            <p className="text-gray-600 text-lg mt-4">
              Solución de peptonas activadas orientada a protocolos
              profesionales de estética corporal.
            </p>

            {/* Precio */}
            <div className="mt-6">
              <p className="text-gray-400 line-through text-xl">
                Antes: {formatPrice(product.oldPrice ?? 0)}
              </p>

              <p className="text-4xl font-bold text-red-600">
                Ahora: {formatPrice(product.price ?? 0)}
              </p>
            </div>

            <div className="mt-7">
              <AddToCartButton slug={product.slug} productName={product.name} />
            </div>

            {/* WhatsApp */}
            <WhatsAppLink
              message={productMessage(product.name)}
              className="inline-block mt-2 bg-green-600 text-white px-7 py-4 rounded-xl hover:bg-green-700 transition"
            >
              Comprar por WhatsApp
            </WhatsAppLink>

            {/* Características */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold text-green-700 mb-5">
                Principales características
              </h2>

              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>
                  Producto destinado a protocolos profesionales de estética
                  corporal.
                </li>

                <li>
                  Orientado a tratamientos de tonificación, firmeza y definición
                  del contorno corporal.
                </li>

                <li>
                  Puede incorporarse a protocolos profesionales según
                  indicaciones del fabricante.
                </li>

                <li>Presentación comercial de 10 viales de 10 mL.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Información detallada */}
        <div className="bg-white rounded-3xl shadow-lg mt-10 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-green-700 mb-6">
            Información del producto
          </h2>

          <div className="space-y-6 text-gray-700 leading-7">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Zonas de aplicación
              </h3>

              <p>
                Glúteos, piernas, brazos, pantorrillas, pectorales y bíceps, de
                acuerdo con el protocolo profesional correspondiente.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Composición reportada
              </h3>

              <p>
                Peptona activada, músculo estriado, colágeno, EGF, silicio
                orgánico y procaína.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Presentación
              </h3>

              <p>Caja con 10 viales de 10 mL cada uno.</p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Uso profesional
              </h3>

              <p>
                Producto destinado a protocolos profesionales de estética y
                salud. La aplicación debe realizarse por personal debidamente
                capacitado, siguiendo las indicaciones del fabricante y la
                normativa sanitaria aplicable.
              </p>
            </div>

            <div className="border-t pt-6">
              <p className="text-sm text-gray-500">
                Los resultados pueden variar según la persona, la zona tratada y
                el protocolo utilizado. Este producto no sustituye una
                alimentación adecuada, ejercicio ni una evaluación profesional.
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-gray-500 mt-10">
          Insumos y soluciones para profesionales de la salud y estética.
        </p>
      </section>
    </main>
  );
}
