"use client";

import Link from "next/link";
import { useState } from "react";
import WhatsAppLink from "@/components/WhatsAppLink";
import {
  CartIcon,
  ChevronRightIcon,
  HeartIcon,
  UserIcon,
} from "@/components/icons";
import {
  profile,
  useCartCount,
  useFavorites,
  useHydrated,
  useProfile,
} from "@/lib/cart-store";
import { SITE } from "@/lib/site";

export default function AccountView() {
  const hydrated = useHydrated();
  const saved = useProfile();
  const cartCount = useCartCount();
  const favoritesCount = useFavorites().length;
  const [edits, setEdits] = useState<{ name?: string; city?: string }>({});
  const [message, setMessage] = useState("");

  if (!hydrated) {
    return <p className="text-gray-500 py-10 text-center">Cargando…</p>;
  }

  const name = edits.name ?? saved.name;
  const city = edits.city ?? saved.city;

  function save(e: React.FormEvent) {
    e.preventDefault();
    profile.save({ name: name.trim(), city: city.trim() });
    setEdits({});
    setMessage("✓ Datos guardados. Se usarán al enviar tus pedidos.");
  }

  return (
    <div className="grid md:grid-cols-2 gap-5 md:gap-8 items-start">
      <section className="bg-white rounded-2xl border p-5 md:p-8">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-full bg-navy-900 text-white flex items-center justify-center">
            <UserIcon size={26} />
          </span>
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              {saved.name ? `Hola, ${saved.name}` : "Mis datos de envío"}
            </h2>
            <p className="text-sm text-gray-500">
              Se guardan solo en este dispositivo.
            </p>
          </div>
        </div>

        <form onSubmit={save} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="cuenta-nombre"
              className="block text-sm font-medium"
            >
              Nombre
            </label>
            <input
              id="cuenta-nombre"
              autoComplete="name"
              maxLength={80}
              value={name}
              onChange={(e) => {
                setMessage("");
                setEdits({ ...edits, name: e.target.value });
              }}
              className="input"
            />
          </div>
          <div>
            <label
              htmlFor="cuenta-ciudad"
              className="block text-sm font-medium"
            >
              Ciudad o distrito de envío
            </label>
            <input
              id="cuenta-ciudad"
              autoComplete="address-level2"
              maxLength={80}
              value={city}
              onChange={(e) => {
                setMessage("");
                setEdits({ ...edits, city: e.target.value });
              }}
              className="input"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-navy-900 hover:bg-navy-800 py-3 font-bold text-white"
          >
            Guardar datos
          </button>
          <p aria-live="polite" className="text-sm text-green-700 min-h-5">
            {message}
          </p>
        </form>
        <p className="text-xs text-gray-500">
          No necesitas crear una cuenta ni contraseña. Confirmamos cada pedido
          contigo por WhatsApp.
        </p>
      </section>

      <section className="bg-white rounded-2xl border divide-y">
        <AccountLink
          href="/carrito"
          icon={<CartIcon size={24} />}
          label="Mi carrito"
          detail={cartCount ? `${cartCount} unid.` : "Vacío"}
        />
        <AccountLink
          href="/favoritos"
          icon={<HeartIcon size={24} />}
          label="Mis favoritos"
          detail={String(favoritesCount)}
        />
        <AccountLink href="/nosotros" label="Sobre MEDIC FAB" />
        <div className="p-5">
          <p className="text-sm text-gray-600">
            Atención: {SITE.hours.days}, {SITE.hours.time}
          </p>
          <WhatsAppLink className="mt-3 block text-center rounded-xl bg-green-600 py-3 font-bold text-white">
            Hablar con un asesor
          </WhatsAppLink>
        </div>
      </section>
    </div>
  );
}

function AccountLink({
  href,
  icon,
  label,
  detail,
}: {
  href: string;
  icon?: React.ReactNode;
  label: string;
  detail?: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-5 py-4 hover:bg-gray-50"
    >
      {icon && <span className="text-navy-900">{icon}</span>}
      <span className="flex-1 font-semibold">{label}</span>
      {detail && <span className="text-sm text-gray-500">{detail}</span>}
      <ChevronRightIcon size={18} className="text-gray-300" />
    </Link>
  );
}
