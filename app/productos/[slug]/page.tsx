/**
 * Página automática para productos sin página de detalle propia
 * (por ejemplo Kerr, Lidocaína y Vitamina C). Usa solo los datos del catálogo.
 */
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import Breadcrumb from "@/components/Breadcrumb";
import JsonLd from "@/components/JsonLd";
import PurchaseOptions from "@/components/PurchaseOptions";
import { productMetadata, productPageLd } from "@/lib/seo";
import WhatsAppLink from "@/components/WhatsAppLink";
import { CheckCircleIcon, GiftIcon } from "@/components/icons";
import { categoryName } from "@/lib/catalog";
import { PRODUCTS, findProduct, formatPrice, savings } from "@/lib/products";
import { productMessage } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.filter((p) => !p.hasDetailPage).map((p) => ({
    slug: p.slug,
  }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  return productMetadata(product);
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  const saved = savings(product);
  const hasOptions =
    product.bundle?.label !== undefined && product.price !== null;

  return (
    <main className="flex-1 bg-gray-50">
      <JsonLd data={productPageLd(product)} />
      <Breadcrumb current={product.name} />

      <section className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-14">
        <div className="grid md:grid-cols-2 gap-6 md:gap-12 items-start">
          <div className="bg-white rounded-3xl border shadow-sm p-4 md:p-8">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              preload
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-auto"
            />
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              {product.categories.map((c) => (
                <span
                  key={c}
                  className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600"
                >
                  {categoryName(c)}
                </span>
              ))}
            </div>

            <h1 className="mt-3 text-3xl md:text-5xl font-extrabold text-navy-900">
              {product.name}
            </h1>
            <p className="mt-2 text-lg text-gray-600">{product.presentation}</p>

            {hasOptions ? (
              <div className="mt-6">
                <PurchaseOptions product={product} />
              </div>
            ) : (
              <>
                <div className="mt-6 flex flex-wrap items-baseline gap-x-3">
                  {product.price === null ? (
                    <span className="text-3xl font-extrabold text-green-700">
                      Consultar precio
                    </span>
                  ) : (
                    <span className="text-4xl md:text-5xl font-extrabold text-green-700">
                      {formatPrice(product.price)}
                    </span>
                  )}
                  {product.oldPrice !== undefined && (
                    <span className="text-xl text-gray-400 line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                </div>
                {product.priceNote && (
                  <p className="text-gray-500">{product.priceNote}</p>
                )}
                {saved !== null && (
                  <p className="mt-1 font-bold text-green-700">
                    Ahorras {formatPrice(saved)}
                  </p>
                )}
                {product.promo && (
                  <p className="mt-4 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 font-bold text-red-700">
                    <GiftIcon size={20} className="shrink-0" /> {product.promo}
                  </p>
                )}
              </>
            )}

            {product.description ? (
              <div className="mt-6 space-y-4 text-lg text-gray-700 leading-8">
                {product.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-lg text-gray-700 leading-8">
                {product.summary}
              </p>
            )}

            {product.features && (
              <div className="mt-6">
                <h2 className="text-lg font-bold text-navy-900">
                  Características
                </h2>
                <ul className="mt-3 space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-gray-700">
                      <CheckCircleIcon
                        size={20}
                        className="mt-0.5 shrink-0 text-green-600"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 space-y-1">
              {product.soldOut ? (
                <p className="rounded-2xl bg-gray-100 border-2 border-gray-300 py-5 text-center text-xl font-bold text-gray-600">
                  Agotado · sin stock por ahora
                </p>
              ) : (
                !hasOptions && (
                  <AddToCartButton
                    slug={product.slug}
                    productName={product.name}
                    size="large"
                  />
                )
              )}
              <WhatsAppLink
                message={productMessage(product.name)}
                className="block text-center rounded-2xl border-2 border-green-600 py-4 text-lg font-bold text-green-700 hover:bg-green-50"
              >
                Consultar por WhatsApp
              </WhatsAppLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
