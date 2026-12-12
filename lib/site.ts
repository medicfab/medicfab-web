/**
 * Datos generales de MEDIC FAB.
 * Cambia aquí el teléfono, correo u horario y se actualizará en todo el sitio.
 */
export const SITE = {
  name: "MEDIC FAB",
  /** Dirección oficial del sitio (sin barra final). */
  url: "https://www.medicfab.com",
  tagline: "Calidad y confianza para profesionales de la salud.",
  description:
    "Distribuimos productos médicos y odontológicos originales, con garantía, seguridad y envíos a todo el Perú.",
  phoneDisplay: "+51 952 260 788",
  phone: "51952260788",
  email: "contacto@medicfab.com",
  location: "Lima, Perú",
  hours: { days: "Lunes - Sábado", time: "8:00 AM - 7:00 PM" },
} as const;

/** Enlace de WhatsApp, opcionalmente con un mensaje ya escrito. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${SITE.phone}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Mensaje de WhatsApp para consultar por un producto concreto. */
export function productMessage(productName: string): string {
  return `Hola ${SITE.name}, quiero información sobre ${productName}.`;
}
