import Header from "@/app/components/Header";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      <Header />

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-20">

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Productos Médicos y Odontológicos
              <span className="text-teal-600">
                {" "}de Calidad
              </span>
            </h2>

            <p className="text-gray-600 mt-6 md:mt-8 text-lg md:text-xl">
              Distribuimos productos odontológicos y médicos originales,
              ofreciendo garantía, seguridad y envíos a todo el Perú.
            </p>

            <div className="mt-8 md:mt-10 flex flex-wrap gap-4 md:gap-5">

              <a
                href="https://wa.me/51952260788"
                className="bg-teal-600 text-white px-8 py-4 rounded-xl hover:bg-teal-700"
              >
                Contactar por WhatsApp
              </a>

              <a
                href="#productos"
                className="border border-teal-600 text-teal-600 px-8 py-4 rounded-xl"
              >
                Ver Productos
              </a>

            </div>

          </div>

          <div className="flex justify-center">

            <img
              src="/logo.png.jpeg"
              className="w-64 md:w-96"
              alt="Medic Fab"
            />

          </div>

        </div>

      </section>
{/* Productos */}

<section
  id="productos"
  className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-20 scroll-mt-24"
>
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12">
    Productos Destacados
  </h2>

  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10">

    {/* Kerr */}
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

      <img
        src="/kerr.jpg.png"
        alt="Resina Kerr"
        className="w-full h-96 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold">
          Kerr Herculite Precis
        </h3>

        <p className="text-gray-600 mt-3">
          Resina compuesta de excelente estética, alta resistencia y fácil manipulación.
        </p>

        <p className="text-2xl font-bold text-teal-600 mt-5">
          S/ 90
        </p>

        <a
          href="https://wa.me/51952260788"
          className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl"
        >
          Consultar
        </a>

      </div>

    </div>

    {/* Lidocaína */}

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

      <img
        src="/lidocaina.jpg.png"
        alt="Lidocaína"
        className="w-full h-96 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold">
          Lidocaína New Stetic
        </h3>

        <p className="text-gray-600 mt-3">
          Caja con 50 cartuchos. Anestésico local con epinefrina 1:80.000.
        </p>

        <p className="text-2xl font-bold text-teal-600 mt-5">
          Consultar precio
        </p>

        <a
          href="https://wa.me/51952260788"
          className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl"
        >
          Consultar
        </a>

      </div>

    </div>

    {/* Neurobión */}

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

      <img
        src="/neurobion10000.png"
        alt="Neurobión"
        className="w-full h-96 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-bold">
          Neurobión DC 10000
        </h3>

        <p className="text-gray-600 mt-3">
          Producto original. Presentación sellada. Uso profesional.
        </p>

        <div className="mt-5">

          <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            OFERTA
          </span>

          <p className="text-gray-400 line-through text-lg mt-4">
            Antes: S/100.00
          </p>

          <p className="text-3xl font-bold text-red-600">
            Ahora: S/85.00
          </p>

        </div>

        <a
          href="https://wa.me/51952260788"
          className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl"
        >
          Comprar por WhatsApp
        </a>

        <a
          href="/productos/neurobion-dc-10000"
          className="inline-block mt-3 ml-3 border border-teal-600 text-teal-600 px-6 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition"
        >
          Ver detalles
        </a>

      </div>

    </div>

    {/* Dolo Neurobión */}

    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

      <div className="w-full h-96 flex items-center justify-center bg-white overflow-hidden">

        <img
          src="/doloneurobion.png"
          alt="Dolo Neurobión"
          className="max-w-full max-h-full object-contain p-6 transition duration-300 hover:scale-105"
        />

      </div>

      <div className="p-6">

        <h3 className="text-2xl font-bold">
          Dolo Neurobión
        </h3>

        <p className="text-gray-600 mt-3">
          Complejo vitamínico con efecto analgésico. Producto original y de uso profesional.
        </p>

        <div className="mt-5">

          <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            OFERTA
          </span>

          <p className="text-gray-400 line-through text-lg mt-4">
            Antes: S/110.00
          </p>

          <p className="text-3xl font-bold text-red-600">
            Ahora: S/95.00
          </p>

        </div>

        <a
          href="https://wa.me/51952260788"
          className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl"
        >
          Comprar por WhatsApp
        </a>

        <a
          href="/productos/dolo-neurobion"
          className="inline-block mt-3 ml-3 border border-teal-600 text-teal-600 px-6 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition"
        >
          Ver detalles
        </a>

      </div>

    </div>


{/* Tirzepatida ZPHCD */}

<div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

  <div className="w-full h-96 flex items-center justify-center bg-white overflow-hidden">

    <img
      src="/tirzepatida-zphcd.png"
      alt="Tirzepatida ZPHCD 15 mg"
      className="w-full h-96 object-contain p-6"
    />

  </div>

  <div className="p-6">

    <h3 className="text-2xl font-bold">
      Tirzepatida ZPHCD 15 mg
    </h3>

    <p className="text-gray-600 mt-3">
      Producto original. Presentación de 15 mg.
    </p>

    <div className="mt-5">

      <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
        OFERTA
      </span>

      <p className="text-gray-400 line-through text-lg mt-4">
        Antes: S/ 550.00
      </p>

      <p className="text-3xl font-bold text-red-600">
        Ahora: S/ 490.00
      </p>

    </div>

    <a
      href="https://wa.me/51952260788"
      className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl"
    >
      Comprar por WhatsApp
    </a>

    <a
      href="/productos/tirzepatida-zphcd"
      className="inline-block mt-3 ml-3 border border-teal-600 text-teal-600 px-6 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition"
    >
      Ver detalles
    </a>

  </div>

</div>

{/* Tone Girl */}

<div className="bg-white rounded-2xl shadow-lg overflow-hidden border">

  <div className="w-full h-96 flex items-center justify-center bg-white overflow-hidden">

    <img
      src="/tone-girl.png"
      alt="Tone Girl"
      className="max-w-full max-h-full object-contain p-6 transition duration-300 hover:scale-105"
    />

  </div>

  <div className="p-6">

    <h3 className="text-2xl font-bold">
      Tone Girl®
    </h3>

    <p className="text-gray-600 mt-3">
      Solución de peptonas activadas para protocolos profesionales
      de estética corporal.
    </p>

    <div className="mt-5">

      <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
        OFERTA
      </span>

      <p className="text-gray-400 line-through text-lg mt-4">
        Antes: S/ 225.00
      </p>

      <p className="text-3xl font-bold text-red-600">
        Ahora: S/ 200.00
      </p>

    </div>

    <a
      href="https://wa.me/51952260788"
      className="inline-block mt-6 bg-teal-600 text-white px-6 py-3 rounded-xl"
    >
      Comprar por WhatsApp
    </a>

    <a
      href="/productos/tone-girl"
      className="inline-block mt-3 ml-3 border border-teal-600 text-teal-600 px-6 py-3 rounded-xl hover:bg-teal-600 hover:text-white transition"
    >
      Ver detalles
    </a>

  </div>

</div>

</div>


</section>


{/* FOOTER */}

<footer className="bg-slate-900 text-white mt-20">

  <div className="max-w-7xl mx-auto px-5 md:px-8 py-14">

    <div className="grid md:grid-cols-4 gap-10">

      <div>
        <h2 className="text-3xl font-bold text-teal-400">
          MEDIC FAB
        </h2>

        <p className="mt-5 text-gray-300 leading-7">
          Calidad y confianza para profesionales de la salud.
          Distribuimos productos médicos y odontológicos
          originales en todo el Perú.
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-5">
          Contacto
        </h3>

        <p className="text-gray-300">
          📞 +51 952 260 788
        </p>

        <p className="text-gray-300 mt-3">
          📍 Lima, Perú
        </p>

        <p className="text-gray-300 mt-3">
          ✉ contacto@medicfab.com
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-5">
          Horario
        </h3>

        <p className="text-gray-300">
          Lunes - Sábado
        </p>

        <p className="text-gray-300 mt-2">
          8:00 AM - 7:00 PM
        </p>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-5">
          Enlaces
        </h3>

        <ul className="space-y-3">

          <li>
            <a href="/" className="hover:text-teal-400">
              Inicio
            </a>
          </li>

          <li>
            <a href="/#productos" className="hover:text-teal-400">
              Productos
            </a>
          </li>

          <li>
            <a href="/nosotros" className="hover:text-teal-400">
              Nosotros
            </a>
          </li>

          <li>
            <a
              href="https://wa.me/51952260788"
              className="hover:text-teal-400"
            >
              WhatsApp
            </a>
          </li>

        </ul>
      </div>

    </div>

    <div className="border-t border-slate-700 mt-12 pt-8 text-center text-gray-400">

      © 2026 MEDIC FAB · Todos los derechos reservados.

    </div>

  </div>

</footer>

    </main>
  );
}
