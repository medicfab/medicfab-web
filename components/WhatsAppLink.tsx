import type { ReactNode } from "react";
import { whatsappUrl } from "@/lib/site";

type Props = {
  /** Mensaje ya escrito al abrir el chat (opcional). */
  message?: string;
  className?: string;
  children: ReactNode;
};

/** Enlace a WhatsApp que se abre en una pestaña nueva de forma segura. */
export default function WhatsAppLink({ message, className, children }: Props) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
