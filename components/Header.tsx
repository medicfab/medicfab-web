"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/Logo";
import {
  CartIcon,
  ChevronRightIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { useCartCount } from "@/lib/cart-store";
import { CATEGORIES } from "@/lib/products";
import { whatsappUrl } from "@/lib/site";

const desktopLinks = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/productos?ofertas=1", label: "Ofertas" },
  { href: "/nosotros", label: "Nosotros" },
];

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const count = useCartCount();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  const closeAll = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  // Cerrar con Escape y bloquear el scroll de fondo con el menú abierto.
  useEffect(() => {
    if (!menuOpen && !searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKey);
    if (menuOpen) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    closeAll();
    router.push(q ? `/productos?q=${encodeURIComponent(q)}` : "/productos");
  }

  const cartLabel =
    count === 0
      ? "Carrito vacío"
      : `Carrito: ${count} ${count === 1 ? "unidad" : "unidades"}`;

  return (
    <header className="sticky top-0 z-50 bg-navy-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto h-16 md:h-20 px-3 md:px-8 grid grid-cols-[auto_1fr_auto] md:flex md:justify-between items-center gap-2">
        {/* Menú (celular) */}
        <button
          type="button"
          onClick={() => {
            setSearchOpen(false);
            setMenuOpen(true);
          }}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          aria-controls="menu-lateral"
          className="md:hidden p-2 -ml-1 rounded-lg hover:bg-white/10"
        >
          <MenuIcon size={28} />
        </button>

        <div className="flex justify-center md:justify-start min-w-0">
          <Logo onClick={closeAll} />
        </div>

        <div className="flex items-center gap-1 md:gap-6">
          {/* Navegación (computadora) */}
          <nav
            aria-label="Menú principal"
            className="hidden md:flex items-center gap-7 font-semibold text-white/90"
          >
            {desktopLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={
                  pathname === l.href
                    ? "text-green-400"
                    : "hover:text-green-400 transition"
                }
              >
                {l.label}
              </Link>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-green-600 px-5 py-2.5 text-white hover:bg-green-500 transition"
            >
              Contacto
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "Cerrar buscador" : "Buscar productos"}
            aria-expanded={searchOpen}
            aria-controls="buscador"
            className="p-2 rounded-lg hover:bg-white/10"
          >
            {searchOpen ? <CloseIcon size={26} /> : <SearchIcon size={26} />}
          </button>

          <Link
            href="/carrito"
            onClick={closeAll}
            aria-label={cartLabel}
            className="relative p-2 -mr-1 rounded-lg hover:bg-white/10"
          >
            <CartIcon size={28} />
            {count > 0 && (
              <span className="absolute top-0 right-0 min-w-5 h-5 px-1 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center ring-2 ring-navy-900">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Buscador desplegable */}
      {searchOpen && (
        <form
          id="buscador"
          role="search"
          onSubmit={submitSearch}
          className="border-t border-white/10 bg-navy-900 px-3 md:px-8 pb-3 pt-2"
        >
          <div className="max-w-3xl mx-auto flex gap-2">
            <label htmlFor="buscar" className="sr-only">
              Buscar productos
            </label>
            <input
              ref={searchInput}
              id="buscar"
              type="search"
              enterKeyHint="search"
              placeholder="Buscar productos, marcas…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 min-w-0 rounded-xl bg-white text-gray-900 px-4 py-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="submit"
              className="rounded-xl bg-green-600 hover:bg-green-500 px-5 font-semibold"
            >
              Buscar
            </button>
          </div>
        </form>
      )}

      {/* Menú lateral (celular) */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-[60]">
          <button
            type="button"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/50"
          />
          <nav
            id="menu-lateral"
            aria-label="Menú principal"
            className="absolute inset-y-0 left-0 w-[85%] max-w-sm bg-white text-gray-900 shadow-2xl flex flex-col"
          >
            <div className="bg-navy-900 px-4 h-16 flex items-center justify-between">
              <Logo compact onClick={closeAll} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="p-2 text-white rounded-lg hover:bg-white/10"
              >
                <CloseIcon size={26} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              <DrawerLink href="/" onClick={closeAll}>
                Inicio
              </DrawerLink>
              <DrawerLink href="/productos" onClick={closeAll}>
                Todos los productos
              </DrawerLink>
              <DrawerLink href="/productos?ofertas=1" onClick={closeAll}>
                Ofertas
              </DrawerLink>

              <p className="px-5 pt-5 pb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                Categorías
              </p>
              {CATEGORIES.map((c) => (
                <DrawerLink
                  key={c.id}
                  href={`/productos?categoria=${c.id}`}
                  onClick={closeAll}
                >
                  {c.name}
                </DrawerLink>
              ))}

              <p className="px-5 pt-5 pb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                Mi compra
              </p>
              <DrawerLink href="/carrito" onClick={closeAll}>
                Carrito {count > 0 && `(${count})`}
              </DrawerLink>
              <DrawerLink href="/favoritos" onClick={closeAll}>
                Favoritos
              </DrawerLink>
              <DrawerLink href="/cuenta" onClick={closeAll}>
                Mi cuenta
              </DrawerLink>
              <DrawerLink href="/nosotros" onClick={closeAll}>
                Nosotros
              </DrawerLink>
            </div>

            <div className="p-4 border-t">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeAll}
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white"
              >
                <WhatsAppIcon size={22} /> Escríbenos por WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function DrawerLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center justify-between px-5 py-3.5 font-medium hover:bg-gray-50 active:bg-gray-100"
    >
      {children}
      <ChevronRightIcon size={18} className="text-gray-300" />
    </Link>
  );
}
