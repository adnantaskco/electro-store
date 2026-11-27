"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import ProductCard from "@/components/ProductCard";
import { buttonVariants } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  GREE_AC_SPOTLIGHT,
  type BrandSpotlightData,
} from "@/lib/brand-spotlight-data";
import { cn } from "@/lib/utils";

interface BrandSpotlightSectionProps {
  /** Pass dynamic spotlight banner + API products when ready */
  data?: BrandSpotlightData;
  /** Which side the vertical banner sits on desktop (default: "left") */
  bannerPosition?: "left" | "right";
  /** Autoplay interval in milliseconds (default: 4000) */
  autoPlayMs?: number;
}

export default function BrandSpotlightSection({
  data = GREE_AC_SPOTLIGHT,
  bannerPosition,
  autoPlayMs = 4000,
}: BrandSpotlightSectionProps) {
  const resolvedBannerPosition = bannerPosition ?? data.bannerPosition ?? "left";
  const isBannerRight = resolvedBannerPosition === "right";
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const isRemoteBanner =
    data.banner.imageUrl.startsWith("http://") ||
    data.banner.imageUrl.startsWith("https://");

  useEffect(() => {
    if (!api) return;

    let active = true;
    const syncIndex = () => {
      if (active) setSelectedIndex(api.selectedScrollSnap());
    };

    queueMicrotask(syncIndex);
    api.on("select", syncIndex);
    api.on("reInit", syncIndex);

    return () => {
      active = false;
      api.off("select", syncIndex);
      api.off("reInit", syncIndex);
    };
  }, [api]);

  useEffect(() => {
    if (!api || isPaused || data.products.length <= 1) return;

    const timer = setInterval(() => {
      api.scrollNext();
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [api, isPaused, data.products.length, autoPlayMs]);

  return (
    <section
      aria-label={data.title}
      className="container mx-auto bg-white px-3 py-8 sm:px-6 sm:py-12 lg:px-8"
    >
      {/* Section Header */}
      <div className="mb-5 flex items-center justify-between gap-4 sm:mb-6">
        <h2 className="text-lg font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
          {data.title}
        </h2>

        <Link
          href={data.viewAllHref}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "h-8 rounded-full border-zinc-300 bg-white px-4 text-xs font-semibold whitespace-nowrap text-zinc-900 transition-colors hover:bg-zinc-100 sm:h-9 sm:px-5"
          )}
        >
          {data.viewAllLabel}
        </Link>
      </div>

      {/* 1 Tall Vertical Banner + 1-by-1 Product Carousel */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
        {/* Vertical Spotlight Banner */}
        <div className={cn("lg:col-span-3", isBannerRight ? "order-2" : "order-1")}>
          <Link
            href={data.banner.href}
            aria-label={data.banner.alt}
            className="group relative mx-auto block aspect-[3/5] w-full max-w-[290px] overflow-hidden rounded-3xl border border-zinc-200/80 bg-zinc-950  sm:max-w-[320px] lg:aspect-auto lg:h-full lg:min-h-[380px] lg:max-w-none"
          >
            <Image
              src={data.banner.imageUrl}
              alt={data.banner.alt}
              fill
              sizes="(max-width: 1024px) 320px, 25vw"
              unoptimized={isRemoteBanner}
              className=" transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Link>
        </div>

        {/* Product Carousel (Shifts 1 Product Card at a Time) */}
        <div
          className={cn("min-w-0 lg:col-span-9", isBannerRight ? "order-1" : "order-2")}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              slidesToScroll: 1,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-3 py-1 sm:-ml-4 xl:-ml-5">
              {data.products.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="basis-1/2 pl-3 sm:basis-1/2 sm:pl-4 md:basis-1/3 xl:pl-5"
                >
                  <ProductCard product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>

            {data.products.length > 1 && (
              <>
                <CarouselPrevious
                  variant="outline"
                  size="icon-lg"
                  className="left-1 z-10 size-8 border-zinc-200/90 bg-white/95 text-zinc-900 shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-white sm:-left-3 sm:size-10"
                />
                <CarouselNext
                  variant="outline"
                  size="icon-lg"
                  className="right-1 z-10 size-8 border-zinc-200/90 bg-white/95 text-zinc-900 shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-white sm:-right-3 sm:size-10"
                />
              </>
            )}
          </Carousel>

          {/* Carousel Step Indicators */}
          {data.products.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-1.5">
              {data.products.map((product, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={product.id}
                    type="button"
                    aria-label={`Show ${product.name}`}
                    onClick={() => api?.scrollTo(idx)}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-300",
                      isActive
                        ? "w-8 bg-zinc-950"
                        : "w-2 bg-zinc-300 hover:bg-zinc-400"
                    )}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
