"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/icons";

type Card = { src: string; className: string; transparent?: boolean };

type Slide = {
  id: string;
  kicker?: string;
  title: React.ReactNode;
  bullets?: string[];
  text?: string;
  cta: { href: string; label: string };
  cards: Card[];
};

/**
 * Las imágenes son fotos reales del catálogo colocadas como tarjetas.
 * Para cambiar un banner, edita este arreglo.
 */
const SLIDES: Slide[] = [
  {
    id: "marcas",
    title: (
      <>
        Insumos médicos y odontológicos{" "}
        <span className="text-green-400">de las mejores marcas</span>
      </>
    ),
    bullets: [
      "Productos originales",
      "Stock disponible",
      "Envíos a todo el Perú",
    ],
    cta: { href: "/productos", label: "Ver catálogo" },
    cards: [
      {
        src: "/kerr.jpg.png",
        className:
          "right-[4%] bottom-[24%] md:bottom-[14%] w-[34%] md:w-[15%] rotate-3 z-10",
      },
      {
        src: "/lidocaina.jpg.png",
        className: "right-[24%] bottom-[12%] w-[30%] md:w-[18%] -rotate-6 z-20",
      },
      {
        src: "/tirzepatida-zphcd.png",
        transparent: true,
        className: "right-[1%] bottom-[5%] w-[24%] md:w-[11%] z-30",
      },
    ],
  },
  {
    id: "vitamina-c",
    kicker: "Promoción especial",
    title: (
      <>
        Vitamina C <span className="text-green-400">Pascorbin®</span>
      </>
    ),
    text: "Lleva 11 unidades por S/ 605. Producto original de laboratorios Pascoe.",
    cta: { href: "/productos/vitamina-c-pascorbin", label: "Ver promoción" },
    cards: [
      {
        src: "/vitamina-c-pascorbin-2.jpg",
        className: "right-[4%] bottom-[10%] w-[44%] md:w-[24%] rotate-2 z-10",
      },
    ],
  },
  {
    id: "pedido",
    kicker: "Compra fácil",
    title: (
      <>
        Arma tu pedido y{" "}
        <span className="text-green-400">envíalo por WhatsApp</span>
      </>
    ),
    text: "Agrega productos al carrito y te confirmamos stock, envío y pago.",
    cta: { href: "/productos?ofertas=1", label: "Ver ofertas" },
    cards: [
      {
        src: "/doloneurobion.png",
        className:
          "right-[2%] bottom-[46%] md:right-[18%] md:bottom-[30%] w-[32%] md:w-[20%] -rotate-3 z-10",
      },
      {
        src: "/tone-girl.png",
        className:
          "right-[3%] bottom-[13%] md:bottom-[9%] w-[32%] md:w-[20%] rotate-3 z-20",
      },
    ],
  },
];

const AUTOPLAY_MS = 6000;

export default function HeroCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const next = (i + SLIDES.length) % SLIDES.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }, []);

  // Detectar la diapositiva visible al deslizar con el dedo.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () =>
      setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Avance automático (se detiene al tocar y si el usuario prefiere menos movimiento).
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => goTo(index + 1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [index, paused, goTo]);

  return (
    <section
      aria-roledescription="carrusel"
      aria-label="Promociones"
      className="relative bg-navy-900"
      onPointerDown={() => setPaused(true)}
      onFocus={() => setPaused(true)}
    >
      <div
        ref={track}
        className="flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${SLIDES.length}`}
            aria-hidden={i !== index}
            className="relative shrink-0 w-full snap-center overflow-hidden h-[400px] md:h-[440px] bg-[radial-gradient(120%_90%_at_85%_70%,#1e4b7a_0%,#0f2a4d_45%,#0b1f3a_100%)]"
          >
            {/* Brillo y "mesa" de fondo */}
            <div className="absolute inset-x-0 bottom-0 h-[34%] bg-gradient-to-t from-white/15 to-transparent" />
            <div className="absolute -right-10 bottom-10 w-72 h-72 md:w-[28rem] md:h-[28rem] rounded-full bg-sky-300/20 blur-3xl" />

            {slide.cards.map((card) => (
              <div
                key={card.src}
                className={`absolute ${card.className} ${
                  card.transparent
                    ? "drop-shadow-2xl"
                    : "rounded-xl bg-white p-1.5 shadow-2xl ring-1 ring-black/5"
                }`}
              >
                <Image
                  src={card.src}
                  alt=""
                  width={600}
                  height={600}
                  preload={i === 0}
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="w-full h-auto rounded-lg"
                />
              </div>
            ))}

            <div className="relative z-30 h-full max-w-7xl mx-auto px-5 md:px-8 pt-7 md:pt-14">
              <div className="max-w-[62%] md:max-w-xl">
                {slide.kicker && (
                  <p className="mb-2 inline-block rounded-full bg-green-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-green-300">
                    {slide.kicker}
                  </p>
                )}
                {i === 0 ? (
                  <h1 className="text-[1.65rem] leading-[1.15] md:text-5xl font-extrabold text-white">
                    {slide.title}
                  </h1>
                ) : (
                  <h2 className="text-[1.65rem] leading-[1.15] md:text-5xl font-extrabold text-white">
                    {slide.title}
                  </h2>
                )}
                {slide.bullets && (
                  <ul className="mt-4 space-y-1.5">
                    {slide.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-2 text-sm md:text-lg text-white/95 font-medium"
                      >
                        <CheckCircleIcon
                          size={20}
                          className="text-green-400 shrink-0"
                        />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {slide.text && (
                  <p className="mt-3 text-sm md:text-lg text-white/90">
                    {slide.text}
                  </p>
                )}
                <Link
                  href={slide.cta.href}
                  tabIndex={i === index ? 0 : -1}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 hover:bg-green-500 px-5 py-3 md:px-7 md:py-4 font-bold text-white shadow-lg shadow-green-900/30 transition"
                >
                  {slide.cta.label} <ArrowRightIcon size={20} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Puntos del carrusel */}
      <div className="absolute bottom-4 inset-x-0 z-40 flex justify-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => {
              setPaused(true);
              goTo(i);
            }}
            aria-label={`Ver diapositiva ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-6 bg-green-500" : "w-2.5 bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
