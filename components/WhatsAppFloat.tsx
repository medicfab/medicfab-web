import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

/** Botón flotante de WhatsApp (encima de la barra inferior en celular). */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed z-40 right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6 md:right-6 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-xl ring-4 ring-white flex items-center justify-center hover:scale-105 transition"
    >
      <WhatsAppIcon size={32} />
    </a>
  );
}
