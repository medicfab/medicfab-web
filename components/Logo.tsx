import Image from "next/image";
import Link from "next/link";

/** Logotipo para fondo oscuro: icono de MEDIC FAB + nombre. */
export default function Logo({
  onClick,
  compact = false,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="MEDIC FAB, ir al inicio"
      className="flex items-center gap-2 min-w-0"
    >
      <Image
        src="/logo-icono.png"
        alt=""
        width={192}
        height={210}
        preload
        className="h-9 w-auto md:h-11 shrink-0"
      />
      <span className="flex flex-col leading-none min-w-0">
        <span className="font-extrabold tracking-tight text-[1.35rem] md:text-[1.7rem] text-white whitespace-nowrap">
          MEDIC <span className="text-green-400">FAB</span>
        </span>
        {!compact && (
          <span className="mt-1 text-[0.5rem] leading-[1.25] md:text-[0.6rem] md:leading-none font-semibold tracking-[0.08em] text-white/85">
            DISTRIBUIDORA MÉDICA <br className="md:hidden" />Y ODONTOLÓGICA
          </span>
        )}
      </span>
    </Link>
  );
}
