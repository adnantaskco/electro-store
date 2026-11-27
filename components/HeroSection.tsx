
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HERO_SLIDES } from "@/lib/hero-data";

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const total = HERO_SLIDES.length;

  const nextSlide = () => {
    setDirection(1);
    setActive((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setDirection(-1);
    setActive((prev) => (prev - 1 + total) % total);
  };

  const goToSlide = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
  };

  // Auto Play
  useEffect(() => {
    if (paused || total <= 1) return;

    const interval = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % total);
    }, 4500);

    return () => clearInterval(interval);
  }, [paused, total]);

  if (!total) return null;

  const left = (active - 1 + total) % total;
  const right = (active + 1) % total;

  const visibleSlides = [
    { slide: HERO_SLIDES[left], position: "side" },
    { slide: HERO_SLIDES[active], position: "center" },
    { slide: HERO_SLIDES[right], position: "side" },
  ];

  return (
    <section
      className="w-full overflow-hidden bg-white px-3 py-4 sm:px-4 sm:py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto flex w-full items-center gap-3 md:gap-4">

        {visibleSlides.map(({ slide, position }) => (
          <div
            key={`${position}-${slide.id}`}
            className={
              position === "center"
                ? "relative min-w-0 flex-1"
                : "hidden w-[20%] shrink-0 md:block"
            }
          >
            <Link
              href={slide.href}
              className={`group relative block overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 ${
                position === "center"
                  ? "aspect-video shadow-xl md:h-[360px] md:aspect-auto lg:h-[460px] xl:h-[520px]"
                  : "h-[260px] lg:h-[340px] xl:h-[400px]"
              }`}
            >
              <div
                key={active}
                className="absolute inset-0 animate-[heroSlideIn_600ms_cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  animationDirection: direction === 1 ? "normal" : "reverse",
                }}
              >
                <Image
                  src={slide.imageUrl}
                  alt={slide.alt}
                  fill
                  priority={position === "center"}
                  unoptimized={
                    slide.imageUrl.startsWith("http") ||
                    slide.imageUrl.startsWith("data:")
                  }
                  sizes={
                    position === "center"
                      ? "(max-width: 768px) 100vw, 60vw"
                      : "20vw"
                  }
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>

            {position === "center" && total > 1 && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="absolute left-2 top-1/2 z-10 size-8 -translate-y-1/2 rounded-full bg-white/90 shadow-lg sm:left-4 sm:size-10"
                >
                  <ChevronLeft className="size-4 sm:size-5" />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="absolute right-2 top-1/2 z-10 size-8 -translate-y-1/2 rounded-full bg-white/90 shadow-lg sm:right-4 sm:size-10"
                >
                  <ChevronRight className="size-4 sm:size-5" />
                </Button>
              </>
            )}
          </div>
        ))}

      </div>

      {/* Slide Indicators */}
      {total > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3">
          <span className="text-xs font-bold text-zinc-500 tabular-nums">
            {String(active + 1).padStart(2, "0")}/
            {String(total).padStart(2, "0")}
          </span>

          {HERO_SLIDES.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={active === index ? "true" : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === index
                  ? "w-10 bg-zinc-950"
                  : "w-3 bg-zinc-300 hover:bg-zinc-500"
              }`}
            />
          ))}
        </div>
      )}

      <style jsx>{`
        @keyframes heroSlideIn {
          from {
            transform: translateX(100%);
            opacity: 0.7;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
