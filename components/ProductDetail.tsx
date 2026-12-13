import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import { productPageLd } from "@/lib/seo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { productMessage } from "@/lib/site";
import { formatPrice, savings, type Product } from "@/lib/products";

type Props = {
  product: Product;
  /** Frase bajo el nombre del producto. */
  subtitle: string;
  /** Puntos destacados junto al precio (✅). */
  highlights: string[];
  /** Párrafos de la sección "Descripción". */
  description: string[];
  /** Lista de "Características" (✔). */
  features: string[];
  /** Pares etiqueta / valor de la sección "Información". */
  info: [label: string, value: string][];
};

/** Página de detalle con el diseño de Neurobión y Dolo Neurobión. */
export default function ProductDetail({
  product,
  subtitle,
  highlights,
  description,
  features,
  info,
}: Props) {
  const saved = savings(product);

  return (
    <main className="flex-1 bg-gray-100">
      <JsonLd data={productPageLd(product)} />
      <Breadcrumb current={product.name} />

      {/* Producto */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Imagen */}
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 overflow-hidden">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              preload
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-auto hover:scale-105 transition duration-300"
            />
          </div>

          {/* Información */}
          <div>
            <div className="flex flex-wrap gap-3 mb-6">
              {saved !== null && (
                <span className="bg-red-600 text-white px-4 py-2 rounded-full font-bold">
                  🔥 OFERTA
                </span>
              )}
              <span className="bg-green-600 text-white px-4 py-2 rounded-full font-bold">
                ✔ EN STOCK
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {product.name}
            </h1>

            <p className="text-xl text-gray-500 mb-8">{subtitle}</p>

            {product.price !== null && (
              <div className="mb-8">
                {product.oldPrice !== undefined && (
                  <p className="text-2xl text-gray-400 line-through">
                    Antes: {formatPrice(product.oldPrice)}
                  </p>
                )}
                <p className="text-5xl md:text-6xl font-bold text-red-600 mt-3">
                  {formatPrice(product.price)}
                </p>
                {saved !== null && (
                  <p className="text-green-600 text-xl font-bold mt-3">
                    Ahorras {formatPrice(saved)}
                  </p>
                )}
              </div>
            )}

            <ul className="space-y-4 text-lg mb-10">
              {highlights.map((item) => (
                <li key={item}>✅ {item}</li>
              ))}
            </ul>

            <AddToCartButton
              slug={product.slug}
              productName={product.name}
              size="large"
            />

            <WhatsAppLink
              message={productMessage(product.name)}
              className="block text-center bg-green-600 hover:bg-green-700 text-white text-xl md:text-2xl font-bold py-5 rounded-2xl shadow-lg transition"
            >
              💬 COMPRAR POR WHATSAPP
            </WhatsAppLink>
          </div>
        </div>
      </section>

      {/* Descripción */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 pb-20">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 mb-10">
          <h2 className="text-3xl font-bold text-green-700 mb-6">
            Descripción
          </h2>
          {description.map((paragraph, i) => (
            <p
              key={i}
              className={`text-lg text-gray-700 leading-8 ${i > 0 ? "mt-6" : ""}`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-green-700 mb-6">
              Características
            </h2>
            <ul className="space-y-4 text-lg text-gray-700">
              {features.map((item) => (
                <li key={item}>✔ {item}</li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-green-700 mb-6">
              Información
            </h2>
            <dl className="space-y-4 text-lg">
              {info.map(([label, value]) => (
                <div key={label}>
                  <dt className="inline font-bold">{label}:</dt>{" "}
                  <dd className="inline">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </main>
  );
}
