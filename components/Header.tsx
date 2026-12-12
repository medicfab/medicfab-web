"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CartLink from "@/components/CartLink";
import { SITE, whatsappUrl } from "@/lib/site";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/#productos", label: "Productos" },
  { href: "/nosotros", label: "Nosotros" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/nosotros" ? pathname === "/nosotros" : false;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 md:px-8 py-4 md:py-5">
        <Link
          href="/"
          className="text-2xl md:text-3xl font-bold text-teal-700"
          onClick={() => setOpen(false)}
        >
          {SITE.name}
        </Link>

        <div className="flex items-center gap-2 md:gap-6">
          {/* Menú de escritorio */}
          <nav
            aria-label="Menú principal"
            className="hidden md:flex items-center gap-8 font-medium text-gray-700"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  isActive(link.href)
                    ? "text-teal-700 font-bold"
                    : "hover:text-teal-700 transition"
                }
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-teal-700 px-5 py-2.5 text-white hover:bg-teal-800 transition"
            >
              Contacto
            </a>
          </nav>

          <CartLink onClick={() => setOpen(false)} />

          {/* Botón de menú en celular */}
          <button
            type="button"
            className="md:hidden p-2 -mr-2 text-teal-700"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen(!open)}
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú desplegable en celular */}
      {open && (
        <nav
          id="menu-movil"
          aria-label="Menú principal"
          className="md:hidden border-t bg-white px-5 pb-5 font-medium text-gray-700"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-3 border-b ${
                isActive(link.href) ? "text-teal-700 font-bold" : ""
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 block text-center rounded-xl bg-teal-700 px-5 py-3 text-white"
          >
            Contacto por WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}
