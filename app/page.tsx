import HeroCarousel from "@/components/HeroCarousel";
import { Benefits, Categories, SectionTitle } from "@/components/HomeSections";
import ProductTile from "@/components/ProductTile";
import { PRODUCTS, isOffer } from "@/lib/products";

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
    </main>
  );
}
