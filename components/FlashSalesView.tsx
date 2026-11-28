"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Flame,
  ShieldCheck,
  Sparkles,
  Timer,
  Truck,
  Zap,
} from "lucide-react";

import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  ALL_CATALOG_PRODUCTS,
  getCatalogPrice,
  type CatalogProduct,
} from "@/lib/catalog-data";
import { cn } from "@/lib/utils";

type FlashCategoryTab =
  | "all"
  | "air-conditioner"
  | "refrigerator-freezer"
  | "smart-tv"
  | "kitchen-small"
  | "portable-equipment";

type FlashSortOption = "biggest-discount" | "price-asc" | "price-desc" | "rating";

const CATEGORY_TABS: { id: FlashCategoryTab; label: string }[] = [
  { id: "all", label: "All Flash Deals" },
  { id: "air-conditioner", label: "Air Conditioners" },
  { id: "refrigerator-freezer", label: "Refrigerators" },
  { id: "smart-tv", label: "Smart TVs" },
  { id: "kitchen-small", label: "Kitchen & Home" },
  { id: "portable-equipment", label: "Portable Gear" },
];

const INITIAL_FLASH_SECONDS = 8 * 3600 + 42 * 60 + 18;

function getDiscountPercent(product: CatalogProduct): number {
  const retail = Number.parseFloat(product.retail_price);
  const active = getCatalogPrice(product);
  if (!retail || retail <= active) return 0;
  return Math.round(((retail - active) / retail) * 100);
}

function getRatingScore(product: CatalogProduct): number {
  if (!product.review) return 0;
  if (typeof product.review === "number") return product.review;
  return product.review.rating ?? 0;
}

function padTwo(value: number): string {
  return String(Math.max(0, value)).padStart(2, "0");
}

export default function FlashSalesView() {
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_FLASH_SECONDS);
  const [activeCategory, setActiveCategory] = useState<FlashCategoryTab>("all");
  const [sortBy, setSortBy] = useState<FlashSortOption>("biggest-discount");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : INITIAL_FLASH_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  const allFlashProducts = useMemo(
    () =>
      ALL_CATALOG_PRODUCTS.filter((product) => {
        const retail = Number.parseFloat(product.retail_price);
        const active = getCatalogPrice(product);
        return product.has_discount && !Number.isNaN(retail) && active < retail;
      }),
    []
  );

  const visibleProducts = useMemo(() => {
    const filtered = allFlashProducts.filter((item) => {
      if (activeCategory === "all") return true;
      if (activeCategory === "kitchen-small") {
        return (
          item.category === "kitchen-appliances" ||
          item.category === "small-appliances" ||
          item.category === "washing-machine" ||
          item.category === "fan-cooler"
        );
      }
      return item.category === activeCategory;
    });

    const sorted = [...filtered];
    sorted.sort((a, b) => {
      if (sortBy === "biggest-discount") {
        return getDiscountPercent(b) - getDiscountPercent(a);
      }
      if (sortBy === "price-asc") {
        return getCatalogPrice(a) - getCatalogPrice(b);
      }
      if (sortBy === "price-desc") {
        return getCatalogPrice(b) - getCatalogPrice(a);
      }
      return getRatingScore(b) - getRatingScore(a);
    });
    return sorted;
  }, [allFlashProducts, activeCategory, sortBy]);

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Top Breadcrumb Navigation */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 sm:text-sm"
        >
          <ArrowLeft className="size-3.5" />
          Back to Home
        </Link>

        <Link
          href="/special-offers"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 transition-colors hover:text-sky-700 sm:text-sm"
        >
          <Sparkles className="size-3.5" />
          Explore Special Offers &amp; Bundles
        </Link>
      </div>

      {/* Flash Sale Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-zinc-950 via-slate-900 to-sky-950 p-6 text-white shadow-lg sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-emerald-500/15 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge className="rounded-full border border-amber-400/40 bg-amber-400/15 px-3 py-0.5 text-xs font-bold tracking-wide text-amber-300 uppercase">
                <Flame className="size-3.5 text-amber-400" />
                Live Flash Sale
              </Badge>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300">
                <Zap className="size-3.5 text-sky-400" />
                {allFlashProducts.length} Active Markdown Deals
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Hourly Electronics Flash Sale
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-300 sm:text-sm">
              Limited-quantity showroom flash pricing on official GREE Inverter ACs, KONKA 4K QLED TVs, mirror glass refrigerators, and smart home appliances.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold text-zinc-300 sm:text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                <ShieldCheck className="size-3.5 text-emerald-400" />
                Official Brand Warranty
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                <Truck className="size-3.5 text-sky-400" />
                Same-Day Dhaka Express Dispatch
              </span>
            </div>
          </div>

          {/* Countdown Box */}
          <div className="shrink-0 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:p-5">
            <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-amber-300 uppercase">
              <Timer className="size-3.5" />
              Flash Round Ends In
            </p>
            <div className="mt-2.5 flex items-center gap-2 sm:gap-2.5">
              {[
                { value: padTwo(hours), label: "Hours" },
                { value: padTwo(minutes), label: "Mins" },
                { value: padTwo(seconds), label: "Secs" },
              ].map((unit, idx) => (
                <div key={unit.label} className="flex items-center gap-2 sm:gap-2.5">
                  <div className="flex min-w-15 flex-col items-center rounded-xl border border-white/15 bg-zinc-950/70 px-3 py-2 text-center">
                    <span className="text-xl font-black tracking-tight text-white tabular-nums sm:text-2xl">
                      {unit.value}
                    </span>
                    <span className="text-[10px] font-semibold text-zinc-400 uppercase">
                      {unit.label}
                    </span>
                  </div>
                  {idx < 2 && (
                    <span className="text-lg font-black text-zinc-400">:</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Sort Bar */}
      <div className="mt-7 flex flex-col gap-3 border-b border-zinc-200/80 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar flex flex-wrap items-center gap-2">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm",
                  isActive
                    ? "border-zinc-950 bg-zinc-950 text-white shadow-2xs"
                    : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-3 sm:justify-end">
          <span className="text-xs font-medium text-zinc-500">
            Showing{" "}
            <strong className="font-bold text-zinc-950">
              {visibleProducts.length}
            </strong>{" "}
            flash deals
          </span>

          <select
            aria-label="Sort flash sale products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as FlashSortOption)}
            className="h-9 rounded-full border border-zinc-200 bg-white px-3.5 text-xs font-semibold text-zinc-800 outline-none focus:border-sky-400"
          >
            <option value="biggest-discount">Biggest Savings %</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Customer Rated</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      {visibleProducts.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-8 text-center">
          <p className="text-base font-extrabold text-zinc-950">
            No flash sale items match this category right now
          </p>
          <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
            View all flash deals or check our Special Offers &amp; BOGO bundles.
          </p>
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              buttonVariants({ variant: "default" }),
              "mt-4 h-9 rounded-full bg-zinc-950 px-5 text-xs font-bold text-white hover:bg-zinc-800"
            )}
          >
            Show All Flash Deals
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
