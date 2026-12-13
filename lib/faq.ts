/**
 * Preguntas frecuentes de MEDIC FAB (inicio y llms.txt).
 * Solo información confirmada en el sitio: revisa antes de añadir datos nuevos.
 */
import { SITE } from "@/lib/site";

export const FAQ: readonly (readonly [question: string, answer: string])[] = [
  [
    "¿Qué es MEDIC FAB?",
    `MEDIC FAB es una distribuidora de productos médicos y odontológicos ubicada en ${SITE.location}. Vende insumos odontológicos, insumos médicos, productos farmacéuticos, vitaminas y productos de estética para profesionales de la salud, con envíos a todo el Perú.`,
  ],
  [
    "¿MEDIC FAB hace envíos a todo el Perú?",
    "Sí. MEDIC FAB realiza envíos a todo el Perú. El costo y el tiempo de entrega se coordinan por WhatsApp al confirmar el pedido.",
  ],
  [
    "¿Los productos son originales?",
    "Sí. MEDIC FAB distribuye productos originales de laboratorios y marcas reconocidas como Kerr, New Stetic, Merck y Pascoe.",
  ],
  [
    "¿Cómo hago un pedido en MEDIC FAB?",
    `Agrega los productos al carrito de www.medicfab.com y pulsa "Enviar pedido por WhatsApp". El pedido llega al WhatsApp ${SITE.phoneDisplay}, donde se confirma el stock, el envío y el pago. También puedes escribir directamente a ese número.`,
  ],
  [
    "¿Cuál es el horario de atención?",
    `${SITE.hours.days}, de ${SITE.hours.time}. Puedes contactar a MEDIC FAB por WhatsApp al ${SITE.phoneDisplay} o por correo a ${SITE.email}.`,
  ],
  [
    "¿Qué tipo de productos vende MEDIC FAB?",
    "Resinas y anestésicos odontológicos, complejos vitamínicos inyectables, vitamina C inyectable, suplementos naturales, productos farmacéuticos y productos de estética. Los medicamentos son de uso profesional y deben utilizarse bajo indicación de un profesional de la salud.",
  ],
];
