import HeroCarousel from "@/components/HeroCarousel";
import { Benefits, Categories, SectionTitle } from "@/components/HomeSections";
import JsonLd from "@/components/JsonLd";
import ProductTile from "@/components/ProductTile";
import { FAQ } from "@/lib/faq";
import { PRODUCTS, isOffer } from "@/lib/products";
import { faqLd, itemListLd } from "@/lib/seo";

export default function Home() {
  const offers = PRODUCTS.filter(isOffer);
  const others = PRODUCTS.filter((p) => !isOffer(p));

  return (
    <main className="flex-1 bg-gray-50">
      <HeroCarousel />
      <Benefits />
      <Categories />

      <section
        id="productos"
        className="max-w-7xl mx-auto pt-8 md:pt-14 scroll-mt-24"
      >
        <SectionTitle
          title="Ofertas destacadas"
          href="/productos?ofertas=1"
          link="Ver más"
        />
        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 px-4 md:px-8">
          {offers.map((product, i) => (
            <ProductTile
              key={product.slug}
              product={product}
              priority={i < 2}
            />
          ))}
        </div>
      </section>

      {others.length > 0 && (
        <section className="max-w-7xl mx-auto pt-8 md:pt-14 pb-10 md:pb-16">
          <SectionTitle
            title="Más productos"
            href="/productos"
            link="Ver catálogo"
          />
          <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 px-4 md:px-8">
            {others.map((product) => (
              <ProductTile key={product.slug} product={product} />
            ))}
          </div>
        </section>
      )}

      <section
        aria-labelledby="faq-titulo"
        className="max-w-4xl mx-auto px-4 md:px-8 pb-12 md:pb-20"
      >
        <h2
          id="faq-titulo"
          className="text-xl md:text-3xl font-extrabold text-navy-900"
        >
          Preguntas frecuentes
        </h2>
        <div className="mt-4 space-y-3">
          {FAQ.map(([question, answer]) => (
            <details
              key={question}
              className="group bg-white rounded-2xl border shadow-sm p-4 md:p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-navy-900 [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden
                  className="shrink-0 text-xl text-green-600 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm md:text-base leading-relaxed text-gray-600">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      <JsonLd data={[faqLd(FAQ), itemListLd(PRODUCTS)]} />
    </main>
  );
}
