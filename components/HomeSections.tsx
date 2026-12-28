import Link from "next/link";
import {
  CardIcon,
  ChevronRightIcon,
  DripIcon,
  FaceIcon,
  HeadsetIcon,
  MedkitIcon,
  PillIcon,
  ShieldCheckIcon,
  SyringeIcon,
  ToothIcon,
  TruckIcon,
} from "@/components/icons";
import { CATEGORIES, type CategoryId } from "@/lib/products";

const BENEFITS = [
  { icon: TruckIcon, text: "Envíos a todo el Perú" },
  { icon: ShieldCheckIcon, text: "Productos 100% originales" },
  { icon: HeadsetIcon, text: "Atención personalizada" },
  { icon: CardIcon, text: "Pagos seguros" },
];

export function Benefits() {
  return (
    <section aria-label="Beneficios" className="bg-white border-b">
      <ul className="max-w-7xl mx-auto grid grid-cols-4 divide-x divide-gray-200 py-4 md:py-6">
        {BENEFITS.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex flex-col md:flex-row items-center justify-center gap-1.5 md:gap-3 px-1.5 text-center md:text-left"
          >
            <Icon size={30} className="text-navy-900 shrink-0 md:w-9 md:h-9" />
            <span className="text-[0.68rem] leading-tight md:text-base font-semibold text-gray-700">
              {text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const CATEGORY_STYLE: Record<
  CategoryId,
  { icon: typeof ToothIcon; bg: string; fg: string }
> = {
  odontologia: { icon: ToothIcon, bg: "bg-sky-100", fg: "text-sky-700" },
  "insumos-medicos": {
    icon: MedkitIcon,
    bg: "bg-emerald-100",
    fg: "text-emerald-700",
  },
  farmaceuticos: { icon: PillIcon, bg: "bg-indigo-100", fg: "text-indigo-700" },
  vitaminas: { icon: DripIcon, bg: "bg-orange-100", fg: "text-orange-700" },
  estetica: { icon: FaceIcon, bg: "bg-fuchsia-100", fg: "text-fuchsia-700" },
  peptidos: { icon: SyringeIcon, bg: "bg-teal-100", fg: "text-teal-700" },
};

export function Categories() {
  return (
    <section className="max-w-7xl mx-auto pt-7 md:pt-12">
      <SectionTitle title="Categorías" href="/productos" link="Ver todas" />
      <ul className="mt-4 flex md:grid md:grid-cols-5 gap-3 md:gap-5 overflow-x-auto snap-x px-4 md:px-8 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map((c) => {
          const { icon: Icon, bg, fg } = CATEGORY_STYLE[c.id];
          return (
            <li key={c.id} className="snap-start shrink-0">
              <Link
                href={`/productos?categoria=${c.id}`}
                className={`${bg} w-[6.6rem] h-[7.4rem] md:w-auto md:h-36 rounded-2xl flex flex-col items-center justify-center gap-2 px-2 text-center hover:brightness-95 transition`}
              >
                <Icon size={40} className={fg} />
                <span className="text-[0.8rem] md:text-base font-bold leading-tight text-navy-900">
                  {c.name}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function SectionTitle({
  title,
  href,
  link,
}: {
  title: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="flex items-end justify-between px-4 md:px-8">
      <h2 className="text-2xl md:text-3xl font-extrabold text-navy-900">
        {title}
      </h2>
      {href && link && (
        <Link
          href={href}
          className="flex items-center gap-0.5 text-sm md:text-base font-bold text-green-700 hover:text-green-800"
        >
          {link} <ChevronRightIcon size={18} />
        </Link>
      )}
    </div>
  );
}
