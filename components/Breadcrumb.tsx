import Link from "next/link";

type Props = {
  /** Nombre de la página actual (último elemento de la ruta). */
  current: string;
};

/** Ruta de navegación: Inicio › Productos › <producto>. */
export default function Breadcrumb({ current }: Props) {
  return (
    <nav aria-label="Ruta de navegación" className="bg-white border-b">
      <ol className="max-w-7xl mx-auto px-5 md:px-8 py-4 text-sm md:text-base text-gray-500 flex flex-wrap items-center gap-x-2">
        <li>
          <Link href="/" className="hover:text-green-700">
            Inicio
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <Link href="/productos" className="hover:text-green-700">
            Productos
          </Link>
        </li>
        <li aria-hidden="true">›</li>
        <li aria-current="page" className="font-semibold text-green-700">
          {current}
        </li>
      </ol>
    </nav>
  );
}
