"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import ProductTile from "@/components/ProductTile";
import WhatsAppLink from "@/components/WhatsAppLink";
import { SearchIcon } from "@/components/icons";
import {
  categoryName,
  countByCategory,
  filterProducts,
  isCategoryId,
} from "@/lib/catalog";
import { CATEGORIES, PRODUCTS, isOffer } from "@/lib/products";

const counts = countByCategory();
const offersCount = PRODUCTS.filter(isOffer).length;

/** Catálogo con filtros guardados en la dirección (se pueden compartir). */
export default function CatalogView() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawCategory = params.get("categoria");
  const category = isCategoryId(rawCategory) ? rawCategory : undefined;
  const offersOnly = params.get("ofertas") === "1";
  const urlQuery = params.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  if (urlQuery !== lastUrlQuery) {
    // La búsqueda cambió desde el encabezado: actualizar el campo.
    setLastUrlQuery(urlQuery);
    setQuery(urlQuery);
  }

  const results = filterProducts({ category, offersOnly, query: urlQuery });

  function hrefWith(next: { categoria?: string; ofertas?: boolean }) {
    const p = new URLSearchParams();
    if (next.categoria) p.set("categoria", next.categoria);
    if (next.ofertas) p.set("ofertas", "1");
    if (urlQuery) p.set("q", urlQuery);
    const s = p.toString();
    return s ? `${pathname}?${s}` : pathname;
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const p = new URLSearchParams(params.toString());
    const q = query.trim();
    if (q) p.set("q", q);
    else p.delete("q");
    const s = p.toString();
    router.replace(s ? `${pathname}?${s}` : pathname, { scroll: false });
  }

  const title = offersOnly
    ? "Ofertas"
    : category
      ? categoryName(category)
      : "Todos los productos";

  const chip = (active: boolean) =>
    `shrink-0 snap-start rounded-full border px-4 py-2 text-sm font-semibold transition ${
      active
        ? "bg-navy-900 border-navy-900 text-white"
        : "bg-white border-gray-300 text-gray-700 hover:border-navy-900"
    }`;

  return (
    <>
      <div className="px-4 md:px-8">
        <h1 className="text-2xl md:text-4xl font-extrabold text-navy-900">
          {title}
        </h1>

        <form role="search" onSubmit={submit} className="mt-4 relative">
          <label htmlFor="buscar-catalogo" className="sr-only">
            Buscar en el catálogo
          </label>
          <SearchIcon
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            id="buscar-catalogo"
            type="search"
            enterKeyHint="search"
            placeholder="Buscar productos, marcas…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white pl-11 pr-24 py-3 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-lg bg-green-600 hover:bg-green-500 px-4 py-2 text-sm font-bold text-white"
          >
            Buscar
          </button>
        </form>
      </div>

      <nav
        aria-label="Filtrar por categoría"
        className="mt-4 flex gap-2 overflow-x-auto snap-x px-4 md:px-8 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <Link
          href={hrefWith({})}
          scroll={false}
          className={chip(!category && !offersOnly)}
        >
          Todos ({PRODUCTS.length})
        </Link>
        <Link
          href={hrefWith({ ofertas: true })}
          scroll={false}
          className={chip(offersOnly)}
        >
          Ofertas ({offersCount})
        </Link>
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            href={hrefWith({ categoria: c.id })}
            scroll={false}
            className={chip(category === c.id)}
          >
            {c.name} ({counts[c.id]})
          </Link>
        ))}
      </nav>

      <div className="px-4 md:px-8 mt-4">
        <p className="text-sm text-gray-500" aria-live="polite">
          {results.length} {results.length === 1 ? "producto" : "productos"}
          {urlQuery && <> para «{urlQuery}»</>}
        </p>

        {results.length > 0 ? (
          <div className="mt-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
            {results.map((p, i) => (
              <ProductTile key={p.slug} product={p} priority={i < 2} />
            ))}
          </div>
        ) : (
          <div className="mt-3 bg-white rounded-2xl border p-8 text-center">
            <p className="text-lg font-bold text-navy-900">
              {category && !urlQuery
                ? "Aún no hay productos publicados en esta categoría."
                : "No encontramos productos con esa búsqueda."}
            </p>
            <p className="text-gray-600 mt-2">
              Escríbenos y te ayudamos a conseguir lo que necesitas.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <WhatsAppLink
                message={
                  urlQuery
                    ? `Hola MEDIC FAB, estoy buscando: ${urlQuery}`
                    : category
                      ? `Hola MEDIC FAB, busco productos de ${categoryName(category)}.`
                      : undefined
                }
                className="rounded-xl bg-green-600 px-5 py-3 font-bold text-white"
              >
                Consultar por WhatsApp
              </WhatsAppLink>
              <Link
                href="/productos"
                className="rounded-xl border border-navy-900 px-5 py-3 font-bold text-navy-900"
              >
                Ver todo el catálogo
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
