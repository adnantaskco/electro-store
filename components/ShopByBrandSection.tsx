"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export type TrustedBrandId =
  | "rowa"
  | "symphony"
  | "transtec"
  | "sanford"
  | "philips"
  | "pureit"
  | "blackdecker"
  | "dell"
  | "gree"
  | "konka"
  | "haiko";

export interface TrustedBrandItem {
  id: TrustedBrandId;
  name: string;
  href: string;
}

const TRUSTED_BRANDS: TrustedBrandItem[] = [
  { id: "rowa", name: "ROWA", href: "/products?q=ROWA" },
  { id: "symphony", name: "Symphony", href: "/products?q=Symphony" },
  { id: "transtec", name: "TRANSTEC", href: "/products?q=Transtec" },
  { id: "sanford", name: "Sanford", href: "/products?q=Sanford" },
  { id: "philips", name: "PHILIPS", href: "/products?q=Philips" },
  { id: "pureit", name: "Unilever Pureit", href: "/products?q=Pureit" },
  { id: "blackdecker", name: "BLACK+DECKER", href: "/products?q=Black" },
  { id: "dell", name: "DELL", href: "/products?q=Dell" },
  { id: "gree", name: "GREE", href: "/products?brand=GREE" },
  { id: "konka", name: "KONKA", href: "/products?brand=KONKA" },
  { id: "haiko", name: "HAIKO", href: "/products?brand=Haiko" },
];

function TrustedBrandLogo({ id }: { id: TrustedBrandId }) {
  switch (id) {
    case "rowa":
      return (
        <svg viewBox="0 0 140 44" className="h-7 w-auto" aria-hidden="true">
          <text
            x="70"
            y="30"
            textAnchor="middle"
            fill="#111827"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="24"
            fontWeight="700"
            letterSpacing="2"
          >
            ROWA
          </text>
        </svg>
      );
    case "symphony":
      return (
        <svg viewBox="0 0 150 48" className="h-8 w-auto" aria-hidden="true">
          <polygon points="8,12 142,10 136,34 14,34" fill="#c7d82f" />
          <text
            x="75"
            y="27"
            textAnchor="middle"
            fill="#0b4f8c"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="16"
            fontWeight="800"
            letterSpacing="0.5"
          >
            Symphony
          </text>
          <text
            x="75"
            y="43"
            textAnchor="middle"
            fill="#374151"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="7"
            fontWeight="600"
            fontStyle="italic"
          >
            Thinking of Tomorrow
          </text>
        </svg>
      );
    case "transtec":
      return (
        <svg viewBox="0 0 150 44" className="h-7 w-auto" aria-hidden="true">
          <text
            x="75"
            y="28"
            textAnchor="middle"
            fill="#008c45"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="19"
            fontWeight="900"
            letterSpacing="0.5"
          >
            TRANSTEC
          </text>
        </svg>
      );
    case "sanford":
      return (
        <svg viewBox="0 0 140 48" className="h-8 w-auto" aria-hidden="true">
          <text
            x="70"
            y="26"
            textAnchor="middle"
            fill="#111827"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="21"
            fontWeight="900"
            letterSpacing="-0.5"
          >
            sanford
          </text>
          <text
            x="70"
            y="38"
            textAnchor="middle"
            fill="#4b5563"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="6.5"
            fontWeight="700"
            letterSpacing="0.3"
          >
            TOUCHING YOUR LIFE EVERYDAY
          </text>
        </svg>
      );
    case "philips":
      return (
        <svg viewBox="0 0 140 44" className="h-7 w-auto" aria-hidden="true">
          <text
            x="70"
            y="29"
            textAnchor="middle"
            fill="#0b6bc2"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="21"
            fontWeight="900"
            letterSpacing="0.8"
          >
            PHILIPS
          </text>
        </svg>
      );
    case "pureit":
      return (
        <svg viewBox="0 0 140 50" className="h-9 w-auto" aria-hidden="true">
          <path
            d="M32 14c12-10 64-12 78 2 10 10 4 24-12 28-22 6-66 4-76-10-4-7 1-14 10-20Z"
            fill="none"
            stroke="#0d4f8b"
            strokeWidth="2.2"
          />
          <text
            x="64"
            y="20"
            textAnchor="middle"
            fill="#0d4f8b"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="8"
            fontWeight="700"
          >
            Unilever
          </text>
          <text
            x="63"
            y="34"
            textAnchor="middle"
            fill="#0d4f8b"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="16"
            fontWeight="800"
          >
            pure
          </text>
          <circle cx="92" cy="30" r="6" fill="#0d4f8b" />
          <text
            x="92"
            y="33"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="8"
            fontWeight="800"
          >
            it
          </text>
        </svg>
      );
    case "blackdecker":
      return (
        <svg viewBox="0 0 140 46" className="h-8 w-auto" aria-hidden="true">
          <rect
            x="24"
            y="8"
            width="92"
            height="30"
            rx="4"
            fill="none"
            stroke="#1f2937"
            strokeWidth="2"
          />
          <text
            x="70"
            y="22"
            textAnchor="middle"
            fill="#1f2937"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="10"
            fontWeight="900"
            letterSpacing="0.5"
          >
            BLACK+
          </text>
          <text
            x="70"
            y="33"
            textAnchor="middle"
            fill="#1f2937"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="10"
            fontWeight="900"
            letterSpacing="0.5"
          >
            DECKER
          </text>
        </svg>
      );
    case "dell":
      return (
        <svg viewBox="0 0 80 50" className="h-9 w-auto" aria-hidden="true">
          <circle
            cx="40"
            cy="25"
            r="20"
            fill="none"
            stroke="#007db8"
            strokeWidth="2.6"
          />
          <text
            x="40"
            y="30"
            textAnchor="middle"
            fill="#007db8"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="13.5"
            fontWeight="900"
            letterSpacing="0.5"
          >
            DELL
          </text>
        </svg>
      );
    case "gree":
      return (
        <svg viewBox="0 0 150 44" className="h-7 w-auto" aria-hidden="true">
          <path
            d="M24 8a14 14 0 0 0-13.3 9.9h13.8l-2 4.2H10.1A14 14 0 0 0 24 36a14 14 0 0 0 9.1-3.3l-6.5-9.4H21l4.8-4.2H37A14 14 0 0 0 24 8Z"
            fill="#0b55a6"
          />
          <path
            d="M11.7 22.1c.9 6.4 6.5 11.3 13 11.3 2.8 0 5.5-.9 7.6-2.4l-5.3-7.5-15.3-1.4Z"
            fill="#f25623"
          />
          <text
            x="44"
            y="30"
            fill="#0b55a6"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="23"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="0.8"
          >
            GREE
          </text>
        </svg>
      );
    case "konka":
      return (
        <svg viewBox="0 0 150 44" className="h-7 w-auto" aria-hidden="true">
          <text
            x="75"
            y="30"
            textAnchor="middle"
            fill="#e62b25"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="23"
            fontWeight="800"
            letterSpacing="2.5"
          >
            KONKA
          </text>
        </svg>
      );
    case "haiko":
      return (
        <svg viewBox="0 0 150 44" className="h-7 w-auto" aria-hidden="true">
          <text
            x="18"
            y="30"
            fill="#009e49"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="23"
            fontWeight="900"
            letterSpacing="0.4"
          >
            HAIK
          </text>
          <circle cx="115" cy="21" r="10.5" fill="#009e49" />
          <circle cx="115" cy="21" r="5" fill="#e62b25" />
        </svg>
      );
  }
}

export default function ShopByBrandSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);

  const loopedBrands = [...TRUSTED_BRANDS, ...TRUSTED_BRANDS];

  useEffect(() => {
    const el = trackRef.current;
    if (!el || isPaused) return;

    scrollPosRef.current = el.scrollLeft;
    let frameId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      const halfWidth = el.scrollWidth / 2;
      if (halfWidth > 0) {
        scrollPosRef.current += (dt / 1000) * 44;
        if (scrollPosRef.current >= halfWidth) {
          scrollPosRef.current -= halfWidth;
        }
        el.scrollLeft = scrollPosRef.current;
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const halfWidth = el.scrollWidth / 2;
    const delta = direction * 360;

    if (direction === -1 && el.scrollLeft <= 10 && halfWidth > 0) {
      el.scrollLeft = halfWidth;
    } else if (
      direction === 1 &&
      el.scrollLeft + delta >= halfWidth &&
      halfWidth > 0
    ) {
      el.scrollLeft = Math.max(0, el.scrollLeft - halfWidth);
    }

    const target = Math.max(0, el.scrollLeft + delta);
    scrollPosRef.current = target;
    el.scrollTo({ left: target, behavior: "smooth" });
  };

  return (
    <section
      aria-labelledby="shop-by-brand-heading"
      className="w-full border-t border-zinc-200/70 bg-zinc-50/80"
    >
      <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Header Row */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-[0.16em] text-sky-600 uppercase">
              Trusted Brands
            </p>
            <h2
              id="shop-by-brand-heading"
              className="mt-1 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl lg:text-3xl"
            >
              Shop By Brand
            </h2>
            <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
              Discover products from top international brands
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Scroll brands left"
              onClick={() => scrollByStep(-1)}
              className="size-9 rounded-full border-zinc-200 bg-white text-zinc-700 shadow-xs hover:bg-zinc-100 hover:text-zinc-950"
            >
              <ChevronLeft className="size-4" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              aria-label="Scroll brands right"
              onClick={() => scrollByStep(1)}
              className="size-9 rounded-full border-zinc-200 bg-white text-zinc-700 shadow-xs hover:bg-zinc-100 hover:text-zinc-950"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        </div>

        {/* Auto-Scrolling Brand Logo Carousel */}
        <div
          ref={trackRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className="no-scrollbar mt-6 flex gap-3 overflow-x-auto py-1 sm:gap-4"
        >
          {loopedBrands.map((brand, idx) => (
            <Link
              key={`${brand.id}-${idx}`}
              href={brand.href}
              aria-label={`Shop ${brand.name} products`}
              className="group flex h-20 w-36 shrink-0 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white px-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md sm:h-24 sm:w-44"
            >
              <div className="transition-transform duration-200 group-hover:scale-105">
                <TrustedBrandLogo id={brand.id} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
