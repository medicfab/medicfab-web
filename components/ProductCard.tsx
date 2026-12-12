import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import WhatsAppLink from "@/components/WhatsAppLink";
import { productMessage } from "@/lib/site";
import { formatPrice, productUrl, type Product } from "@/lib/products";

/** Tarjeta de producto de la sección "Productos Destacados". */
export default function ProductCard({ product }: { product: Product }) {
  const { price, oldPrice } = product;
  const cover = product.image.fit === "cover";

  return (
    <article className="bg-white rounded-2xl shadow-lg overflow-hidden border flex flex-col">
      <div className="relative w-full h-72 md:h-96 bg-white overflow-hidden">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={
            cover
              ? "object-cover"
              : "object-contain p-6 transition duration-300 hover:scale-105"
          }
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-2xl font-bold">{product.name}</h3>

        <p className="text-gray-600 mt-3">{product.summary}</p>

        <div className="mt-5">
          {price === null ? (
            <p className="text-2xl font-bold text-teal-600">Consultar precio</p>
          ) : oldPrice !== undefined ? (
            <>
              <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                OFERTA
              </span>
              <p className="text-gray-400 line-through text-lg mt-4">
                Antes: {formatPrice(oldPrice)}
              </p>
              <p className="text-3xl font-bold text-red-600">
                Ahora: {formatPrice(price)}
              </p>
            </>
          ) : (
            <p className="text-2xl font-bold text-teal-600">
              {formatPrice(price)}
            </p>
          )}

          {product.priceNote && (
            <p className="text-sm text-gray-500 mt-1">{product.priceNote}</p>
          )}

          {product.promo && (
            <p className="mt-4 rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 font-semibold text-amber-900">
              🎁 {product.promo}
            </p>
          )}
        </div>

        <div className="mt-auto pt-6">
          <AddToCartButton slug={product.slug} productName={product.name} />
        </div>

        <div className="mt-2 flex flex-wrap gap-3">
          <WhatsAppLink
            message={productMessage(product.name)}
            className="inline-block border border-green-600 text-green-700 px-5 py-3 rounded-xl hover:bg-green-600 hover:text-white transition"
          >
            {product.hasDetailPage ? "Comprar por WhatsApp" : "Consultar"}
          </WhatsAppLink>

          {product.hasDetailPage && (
            <Link
              href={productUrl(product)}
              className="inline-block border border-teal-600 text-teal-600 px-5 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition"
            >
              Ver detalles
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
