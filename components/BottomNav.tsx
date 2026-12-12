"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  GridIcon,
  HeartIcon,
  HomeIcon,
  TagIcon,
  UserIcon,
} from "@/components/icons";
import { useFavorites } from "@/lib/cart-store";

type Tab = "inicio" | "productos" | "ofertas" | "favoritos" | "cuenta" | null;

function activeTab(pathname: string, offers: boolean): Tab {
  if (pathname === "/") return "inicio";
  if (pathname === "/productos") return offers ? "ofertas" : "productos";
  if (pathname.startsWith("/productos/")) return "productos";
  if (pathname === "/favoritos") return "favoritos";
  if (pathname === "/cuenta") return "cuenta";
  return null;
}

/** Barra de navegación fija inferior (solo celular y tableta). */
export default function BottomNav() {
  return (
    <Suspense fallback={<Bar active={null} />}>
      <BottomNavWithParams />
    </Suspense>
  );
}

function BottomNavWithParams() {
  const pathname = usePathname();
  const params = useSearchParams();
  return <Bar active={activeTab(pathname, params.get("ofertas") === "1")} />;
}

function Bar({ active }: { active: Tab }) {
  const favoritesCount = useFavorites().length;

  const items: {
    id: Exclude<Tab, null>;
    href: string;
    label: string;
    icon: (on: boolean) => React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: "inicio",
      href: "/",
      label: "Inicio",
      icon: (on) => <HomeIcon size={26} filled={on} />,
    },
    {
      id: "productos",
      href: "/productos",
      label: "Productos",
      icon: () => <GridIcon size={26} />,
    },
    {
      id: "ofertas",
      href: "/productos?ofertas=1",
      label: "Ofertas",
      icon: () => <TagIcon size={26} />,
    },
    {
      id: "favoritos",
      href: "/favoritos",
      label: "Favoritos",
      icon: (on) => <HeartIcon size={26} filled={on} />,
      badge: favoritesCount,
    },
    {
      id: "cuenta",
      href: "/cuenta",
      label: "Mi cuenta",
      icon: () => <UserIcon size={26} />,
    },
  ];

  return (
    <nav
      aria-label="Navegación inferior"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const on = active === item.id;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={on ? "page" : undefined}
                className={`relative flex flex-col items-center gap-0.5 pt-2 pb-1.5 text-[0.7rem] font-semibold ${
                  on ? "text-green-600" : "text-gray-600"
                }`}
              >
                {item.icon(on)}
                {item.label}
                {item.badge ? (
                  <span className="absolute top-1 left-1/2 ml-2 min-w-4 h-4 px-1 rounded-full bg-green-500 text-white text-[0.6rem] leading-4 text-center">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
