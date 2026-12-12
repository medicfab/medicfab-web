import Link from "next/link";
import { SITE, whatsappUrl } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <p className="text-3xl font-bold text-green-400">{SITE.name}</p>
            <p className="mt-5 text-gray-300 leading-7">
              {SITE.tagline} Distribuimos productos médicos y odontológicos
              originales en todo el Perú.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Contacto</h2>
            <p className="text-gray-300">
              📞{" "}
              <a href={`tel:+${SITE.phone}`} className="hover:text-green-400">
                {SITE.phoneDisplay}
              </a>
            </p>
            <p className="text-gray-300 mt-3">📍 {SITE.location}</p>
            <p className="text-gray-300 mt-3">
              ✉{" "}
              <a href={`mailto:${SITE.email}`} className="hover:text-green-400">
                {SITE.email}
              </a>
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Horario</h2>
            <p className="text-gray-300">{SITE.hours.days}</p>
            <p className="text-gray-300 mt-2">{SITE.hours.time}</p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-5">Enlaces</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:text-green-400">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/productos" className="hover:text-green-400">
                  Productos
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-green-400">
                  Nosotros
                </Link>
              </li>
              <li>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-12 pt-8 text-center text-gray-400">
          © {new Date().getFullYear()} {SITE.name} · Todos los derechos
          reservados.
        </div>
      </div>
    </footer>
  );
}
