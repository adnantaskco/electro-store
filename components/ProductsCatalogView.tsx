"use client";

import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";

import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  AC_CAPACITY_OPTIONS,
  ALL_CATALOG_PRODUCTS,
  BRAND_OPTIONS,
  CATALOG_PRICE_BOUNDS,
  CATEGORY_FILTER_OPTIONS,
  CLIMATE_OPTIONS,
  SORT_OPTIONS,
  TYPE_OPTIONS,
  getCatalogPrice,
  type CatalogBrand,
  type CatalogCategorySlug,
  type CatalogClimate,
  type CatalogProduct,
  type CatalogProductType,
  type CatalogSortOption,
} from "@/lib/catalog-data";
import { cn } from "@/lib/utils";

type OfferKey = "discount" | "bogo" | "combo";

const OFFER_OPTIONS: { value: OfferKey; label: string }[] = [
  { value: "discount", label: "On Sale" },
  { value: "bogo", label: "BOGO Offers" },
  { value: "combo", label: "Combo Deals" },
];

function parseListParam(params: URLSearchParams, key: string): string[] {
  const values = params.getAll(key);
  if (!values.length) return [];
  return values
    .flatMap((entry) => entry.split(","))
    .map((item) => item.trim())
    .filter(Boolean);
}

function getBannerConfig(
  categories: string[],
  brands: string[],
  query: string
) {
  const lowerBrands = brands.map((b) => b.toLowerCase());

  if (lowerBrands.includes("haiko")) {
    return {
      eyebrow: "HAIKO",
      headline: "Reliable Cooling Built for Home & Office",
      subtext: "Energy-efficient Split Inverter & Turbo Cool Air Conditioners",
      image: "/products/ac-navy.jpg",
    };
  }
  if (lowerBrands.includes("konka") && !categories.includes("washing-machine")) {
    return {
      eyebrow: "KONKA",
      headline: "Smart TVs, Refrigerators & Home Appliances",
      subtext: "4K QLED Google TVs, No-Frost Refrigerators & Happy Washers",
      image: "/products/konka-tv-qled.jpg",
    };
  }
  if (lowerBrands.includes("gree") || categories.includes("air-conditioner")) {
    return {
      eyebrow: "GREE",
      headline: "More Than Just Cooling",
      subtext: "Inverter Split, Floor Standing & Cassette Air Conditioners",
      image: "/products/ac-silver.jpg",
    };
  }
  if (categories.includes("smart-tv")) {
    return {
      eyebrow: "KONKA",
      headline: "Cinema Beyond 4K QLED",
      subtext: "Google TV, Dolby Vision & Frameless Entertainment Panels",
      image: "/products/konka-tv-qled.jpg",
    };
  }
  if (categories.includes("washing-machine")) {
    return {
      eyebrow: "KONKA",
      headline: "Happy Washing Machine Series",
      subtext: "AI Direct Drive, Steam Care & 10 Years Motor Warranty",
      image: "/products/washer-hover.jpg",
    };
  }
  if (categories.includes("portable-equipment")) {
    return {
      eyebrow: "PORTABLE",
      headline: "Compact Power Anywhere",
      subtext: "Solar Power Stations, Mini Coolers, Vacuums & Travel Gear",
      image: "/products/portable-power.jpg",
    };
  }
  if (query) {
    return {
      eyebrow: "SEARCH",
      headline: `Results for "${query}"`,
      subtext: "Official Warranty • 0% EMI up to 24 Months • Nationwide Delivery",
      image: "/products/tv-front.jpg",
    };
  }
  return {
    eyebrow: "ELECTRO-MART",
    headline: "Flagship Electronics & Appliances",
    subtext: "Browse Smart TVs, Inverter ACs, Refrigerators & Portable Equipment",
    image: "/products/ac-navy.jpg",
  };
}

interface FilterSidebarBodyProps {
  minPrice: number;
  maxPrice: number;
  sort: CatalogSortOption;
  selectedCategories: string[];
  selectedCapacities: string[];
  selectedBrands: string[];
  selectedTypes: string[];
  selectedClimates: string[];
  selectedOffers: string[];
  onPriceChange: (nextMin: number, nextMax: number) => void;
  onSortChange: (nextSort: CatalogSortOption) => void;
  onToggleListValue: (key: string, value: string) => void;
  onResetGroup: (keys: string[]) => void;
  onResetAll: () => void;
}

function FilterGroupHeader({
  title,
  onReset,
  hasActive,
}: {
  title: string;
  onReset: () => void;
  hasActive?: boolean;
}) {
  return (
    <div className="mb-2.5 flex items-center justify-between gap-2">
      <h3 className="text-[13px] font-bold text-zinc-900">{title}</h3>
      <button
        type="button"
        onClick={onReset}
        className={cn(
          "text-[11px] font-medium transition-colors",
          hasActive
            ? "text-sky-600 hover:text-sky-700"
            : "text-zinc-400 hover:text-zinc-700"
        )}
      >
        Reset
      </button>
    </div>
  );
}

function FilterSidebarBody({
  minPrice,
  maxPrice,
  sort,
  selectedCategories,
  selectedCapacities,
  selectedBrands,
  selectedTypes,
  selectedClimates,
  selectedOffers,
  onPriceChange,
  onSortChange,
  onToggleListValue,
  onResetGroup,
  onResetAll,
}: FilterSidebarBodyProps) {
  const minBound = CATALOG_PRICE_BOUNDS.min;
  const maxBound = CATALOG_PRICE_BOUNDS.max;
  const span = Math.max(1, maxBound - minBound);
  const leftPercent = ((minPrice - minBound) / span) * 100;
  const rightPercent = 100 - ((maxPrice - minBound) / span) * 100;

  return (
    <div className="divide-y divide-zinc-200/80">
      {/* Price Range */}
      <div className="pb-4">
        <FilterGroupHeader
          title="Price Range"
          hasActive={minPrice > minBound || maxPrice < maxBound}
          onReset={() => onResetGroup(["minPrice", "maxPrice"])}
        />

        <div className="relative mt-4 mb-3 h-5">
          <div className="absolute top-1/2 right-0 left-0 h-1 -translate-y-1/2 rounded-full bg-zinc-200" />
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-emerald-500"
            style={{ left: `${leftPercent}%`, right: `${rightPercent}%` }}
          />
          <input
            type="range"
            aria-label="Minimum price"
            min={minBound}
            max={maxBound}
            step={500}
            value={minPrice}
            onChange={(e) => {
              const val = Math.min(Number(e.target.value), maxPrice - 500);
              onPriceChange(Math.max(minBound, val), maxPrice);
            }}
            className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-emerald-600 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-600 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-xs"
          />
          <input
            type="range"
            aria-label="Maximum price"
            min={minBound}
            max={maxBound}
            step={500}
            value={maxPrice}
            onChange={(e) => {
              const val = Math.max(Number(e.target.value), minPrice + 500);
              onPriceChange(minPrice, Math.min(maxBound, val));
            }}
            className="pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent [&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:size-3.5 [&::-moz-range-thumb]:cursor-pointer [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-emerald-600 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:size-3.5 [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-emerald-600 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-xs"
          />
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
            ৳{minPrice.toLocaleString("en-US")}
          </span>
          <span className="rounded bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white tabular-nums">
            ৳{maxPrice.toLocaleString("en-US")}
          </span>
        </div>
      </div>

      {/* Sort */}
      <div className="py-4">
        <FilterGroupHeader
          title="Sort"
          hasActive={sort !== "latest"}
          onReset={() => onResetGroup(["sort"])}
        />
        <div className="space-y-1.5">
          {SORT_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="radio"
                name="catalog-sort"
                checked={sort === option.value}
                onChange={() => onSortChange(option.value)}
                className="size-3.5 accent-sky-600"
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="py-4">
        <FilterGroupHeader
          title="Category"
          hasActive={selectedCategories.length > 0}
          onReset={() => onResetGroup(["category"])}
        />
        <div className="space-y-1.5">
          {CATEGORY_FILTER_OPTIONS.map((cat) => (
            <label
              key={cat.slug}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.slug)}
                onChange={() => onToggleListValue("category", cat.slug)}
                className="size-3.5 rounded accent-sky-600"
              />
              <span>{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* AC Capacity */}
      <div className="py-4">
        <FilterGroupHeader
          title="Ac Capacity"
          hasActive={selectedCapacities.length > 0}
          onReset={() => onResetGroup(["capacity"])}
        />
        <div className="space-y-1.5">
          {AC_CAPACITY_OPTIONS.map((cap) => (
            <label
              key={cap}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="checkbox"
                checked={selectedCapacities.includes(cap)}
                onChange={() => onToggleListValue("capacity", cap)}
                className="size-3.5 rounded accent-sky-600"
              />
              <span>{cap}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      <div className="py-4">
        <FilterGroupHeader
          title="Brand"
          hasActive={selectedBrands.length > 0}
          onReset={() => onResetGroup(["brand"])}
        />
        <div className="space-y-1.5">
          {BRAND_OPTIONS.map((brand) => (
            <label
              key={brand}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="checkbox"
                checked={selectedBrands.includes(brand)}
                onChange={() => onToggleListValue("brand", brand)}
                className="size-3.5 rounded accent-sky-600"
              />
              <span>{brand}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Type */}
      <div className="py-4">
        <FilterGroupHeader
          title="Type"
          hasActive={selectedTypes.length > 0}
          onReset={() => onResetGroup(["type"])}
        />
        <div className="space-y-1.5">
          {TYPE_OPTIONS.map((typeOption) => (
            <label
              key={typeOption}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="checkbox"
                checked={selectedTypes.includes(typeOption)}
                onChange={() => onToggleListValue("type", typeOption)}
                className="size-3.5 rounded accent-sky-600"
              />
              <span>{typeOption}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Hot & Cool */}
      <div className="py-4">
        <FilterGroupHeader
          title="Hot & Cool"
          hasActive={selectedClimates.length > 0}
          onReset={() => onResetGroup(["climate"])}
        />
        <div className="space-y-1.5">
          {CLIMATE_OPTIONS.map((climate) => (
            <label
              key={climate}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="checkbox"
                checked={selectedClimates.includes(climate)}
                onChange={() => onToggleListValue("climate", climate)}
                className="size-3.5 rounded accent-sky-600"
              />
              <span>{climate}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Offers */}
      <div className="py-4">
        <FilterGroupHeader
          title="Offers"
          hasActive={selectedOffers.length > 0}
          onReset={() => onResetGroup(["offer"])}
        />
        <div className="space-y-1.5">
          {OFFER_OPTIONS.map((offer) => (
            <label
              key={offer.value}
              className="flex cursor-pointer items-center gap-2 text-xs text-zinc-700 hover:text-zinc-950"
            >
              <input
                type="checkbox"
                checked={selectedOffers.includes(offer.value)}
                onChange={() => onToggleListValue("offer", offer.value)}
                className="size-3.5 rounded accent-sky-600"
              />
              <span>{offer.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset All Button */}
      <div className="pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onResetAll}
          className="h-9 w-full rounded-full border-zinc-900 bg-white text-xs font-semibold text-zinc-950 hover:bg-zinc-950 hover:text-white"
        >
          Reset All
        </Button>
      </div>
    </div>
  );
}

export default function ProductsCatalogView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const query = searchParams.get("q") ?? "";
  const selectedCategories = useMemo(
    () => parseListParam(searchParams, "category"),
    [searchParams]
  );
  const selectedCapacities = useMemo(
    () => parseListParam(searchParams, "capacity"),
    [searchParams]
  );
  const selectedBrands = useMemo(
    () => parseListParam(searchParams, "brand"),
    [searchParams]
  );
  const selectedTypes = useMemo(
    () => parseListParam(searchParams, "type"),
    [searchParams]
  );
  const selectedClimates = useMemo(
    () => parseListParam(searchParams, "climate"),
    [searchParams]
  );
  const selectedOffers = useMemo(
    () => parseListParam(searchParams, "offer"),
    [searchParams]
  );

  const rawMin = Number(searchParams.get("minPrice"));
  const rawMax = Number(searchParams.get("maxPrice"));
  const minPrice =
    !Number.isNaN(rawMin) && rawMin >= CATALOG_PRICE_BOUNDS.min
      ? Math.min(rawMin, CATALOG_PRICE_BOUNDS.max)
      : CATALOG_PRICE_BOUNDS.min;
  const maxPrice =
    !Number.isNaN(rawMax) && rawMax > 0
      ? Math.max(minPrice, Math.min(rawMax, CATALOG_PRICE_BOUNDS.max))
      : CATALOG_PRICE_BOUNDS.max;

  const rawSort = searchParams.get("sort") as CatalogSortOption | null;
  const sort: CatalogSortOption = SORT_OPTIONS.some((o) => o.value === rawSort)
    ? (rawSort as CatalogSortOption)
    : "latest";

  const updateParams = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams.toString());
    mutate(next);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleToggleListValue = (key: string, value: string) => {
    updateParams((next) => {
      const current = parseListParam(next, key);
      const exists = current.includes(value);
      const updated = exists
        ? current.filter((item) => item !== value)
        : [...current, value];
      next.delete(key);
      if (updated.length > 0) {
        next.set(key, updated.join(","));
      }
    });
  };

  const handlePriceChange = (nextMin: number, nextMax: number) => {
    updateParams((next) => {
      if (nextMin <= CATALOG_PRICE_BOUNDS.min) {
        next.delete("minPrice");
      } else {
        next.set("minPrice", String(nextMin));
      }
      if (nextMax >= CATALOG_PRICE_BOUNDS.max) {
        next.delete("maxPrice");
      } else {
        next.set("maxPrice", String(nextMax));
      }
    });
  };

  const handleSortChange = (nextSort: CatalogSortOption) => {
    updateParams((next) => {
      if (nextSort === "latest") {
        next.delete("sort");
      } else {
        next.set("sort", nextSort);
      }
    });
  };

  const handleQueryChange = (value: string) => {
    updateParams((next) => {
      const trimmed = value.trimStart();
      if (!trimmed) {
        next.delete("q");
      } else {
        next.set("q", trimmed);
      }
    });
  };

  const handleResetGroup = (keys: string[]) => {
    updateParams((next) => {
      for (const k of keys) next.delete(k);
    });
  };

  const handleResetAll = () => {
    router.replace(pathname, { scroll: false });
  };

  const filteredProducts = useMemo<CatalogProduct[]>(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const matches = ALL_CATALOG_PRODUCTS.filter((product) => {
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(product.category as CatalogCategorySlug)
      ) {
        return false;
      }

      if (
        selectedBrands.length > 0 &&
        !selectedBrands.some(
          (b) => b.toLowerCase() === (product.brand as CatalogBrand).toLowerCase()
        )
      ) {
        return false;
      }

      if (
        selectedCapacities.length > 0 &&
        (!product.capacity || !selectedCapacities.includes(product.capacity))
      ) {
        return false;
      }

      if (
        selectedTypes.length > 0 &&
        (!product.productType ||
          !selectedTypes.includes(product.productType as CatalogProductType))
      ) {
        return false;
      }

      if (
        selectedClimates.length > 0 &&
        (!product.climate ||
          !selectedClimates.includes(product.climate as CatalogClimate))
      ) {
        return false;
      }

      if (selectedOffers.length > 0) {
        const matchesOffer = selectedOffers.some((offer) => {
          if (offer === "discount") return product.has_discount;
          if (offer === "bogo") return product.is_bogo;
          if (offer === "combo") return product.is_combo;
          return false;
        });
        if (!matchesOffer) return false;
      }

      const price = getCatalogPrice(product);
      if (price < minPrice || price > maxPrice) return false;

      if (normalizedQuery) {
        const haystack = [
          product.name,
          product.sku,
          product.brand,
          product.category.replace(/-/g, " "),
          product.capacity ?? "",
          product.productType ?? "",
          product.climate ?? "",
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    const sorted = [...matches];
    sorted.sort((a, b) => {
      if (sort === "price-asc") return getCatalogPrice(a) - getCatalogPrice(b);
      if (sort === "price-desc") return getCatalogPrice(b) - getCatalogPrice(a);
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      if (sort === "oldest") return a.id - b.id;
      return b.id - a.id;
    });

    return sorted;
  }, [
    query,
    selectedCategories,
    selectedBrands,
    selectedCapacities,
    selectedTypes,
    selectedClimates,
    selectedOffers,
    minPrice,
    maxPrice,
    sort,
  ]);

  const activeChips = useMemo(() => {
    const chips: { key: string; value: string; label: string }[] = [];
    if (query.trim()) {
      chips.push({ key: "q", value: query, label: `Search: ${query.trim()}` });
    }
    for (const c of selectedCategories) {
      const found = CATEGORY_FILTER_OPTIONS.find((opt) => opt.slug === c);
      chips.push({ key: "category", value: c, label: found?.label ?? c });
    }
    for (const b of selectedBrands) {
      chips.push({ key: "brand", value: b, label: b });
    }
    for (const cap of selectedCapacities) {
      chips.push({ key: "capacity", value: cap, label: cap });
    }
    for (const t of selectedTypes) {
      chips.push({ key: "type", value: t, label: t });
    }
    for (const cl of selectedClimates) {
      chips.push({ key: "climate", value: cl, label: cl });
    }
    for (const o of selectedOffers) {
      const found = OFFER_OPTIONS.find((opt) => opt.value === o);
      chips.push({ key: "offer", value: o, label: found?.label ?? o });
    }
    return chips;
  }, [
    query,
    selectedCategories,
    selectedBrands,
    selectedCapacities,
    selectedTypes,
    selectedClimates,
    selectedOffers,
  ]);

  const activeFilterCount =
    activeChips.length +
    (minPrice > CATALOG_PRICE_BOUNDS.min || maxPrice < CATALOG_PRICE_BOUNDS.max
      ? 1
      : 0) +
    (sort !== "latest" ? 1 : 0);

  const banner = getBannerConfig(selectedCategories, selectedBrands, query.trim());

  const sidebarProps: FilterSidebarBodyProps = {
    minPrice,
    maxPrice,
    sort,
    selectedCategories,
    selectedCapacities,
    selectedBrands,
    selectedTypes,
    selectedClimates,
    selectedOffers,
    onPriceChange: handlePriceChange,
    onSortChange: handleSortChange,
    onToggleListValue: handleToggleListValue,
    onResetGroup: handleResetGroup,
    onResetAll: handleResetAll,
  };

  return (
    <div className="container mx-auto px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Top Category / Brand Spotlight Banner */}
      <div className="relative flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-[#021235] via-[#072654] to-[#0b3c6e] px-5 py-5 text-white shadow-lg sm:flex-row sm:px-8 sm:py-6 lg:rounded-3xl">
        <div className="flex items-center gap-4">
          <div className="relative hidden size-16 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/95 p-1.5 sm:block">
            <Image
              src={banner.image}
              alt={banner.headline}
              fill
              sizes="64px"
              className="object-contain p-1"
            />
          </div>
          <div>
            <Badge className="rounded-full border border-sky-300/30 bg-sky-400/15 px-2.5 py-0.5 text-[10.5px] font-bold tracking-widest text-sky-200 uppercase">
              {banner.eyebrow}
            </Badge>
            <h1 className="mt-1.5 text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl">
              {banner.headline}
            </h1>
            <p className="mt-0.5 text-xs text-sky-100/80 sm:text-sm">
              {banner.subtext}
            </p>
          </div>
        </div>

        <div className="shrink-0 text-center sm:text-right">
          <p className="text-xs font-semibold text-sky-200 uppercase">
            Catalog Matches
          </p>
          <p className="text-2xl font-black tabular-nums sm:text-3xl">
            {filteredProducts.length}
          </p>
        </div>
      </div>

      {/* Main Content: Left Sidebar + Right Product Grid */}
      <div className="mt-6 flex flex-col gap-6 lg:mt-8 lg:flex-row lg:items-start lg:gap-8">
        {/* Desktop Left Sidebar */}
        <aside
          aria-label="Product filters"
          className="hidden w-[250px] shrink-0 rounded-2xl border border-zinc-200/90 bg-white p-4 lg:block xl:w-[270px] xl:p-5"
        >
          <FilterSidebarBody {...sidebarProps} />
        </aside>

        {/* Right Product Area */}
        <div className="min-w-0 flex-1">
          {/* Search + Mobile Filter Trigger + Active Filter Chips */}
          <div className="mb-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="relative min-w-[200px] flex-1 sm:max-w-sm">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search model, SKU, brand, capacity..."
                  aria-label="Search catalog products"
                  className="h-9.5 rounded-full border-zinc-200 bg-zinc-50/80 pr-8 pl-9 text-xs sm:h-10 sm:text-sm focus-visible:bg-white"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => handleQueryChange("")}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-zinc-400 hover:bg-zinc-200/70 hover:text-zinc-700"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <p className="text-xs font-medium text-zinc-500 sm:text-sm">
                  Showing{" "}
                  <span className="font-bold text-zinc-950">
                    {filteredProducts.length}
                  </span>{" "}
                  of {ALL_CATALOG_PRODUCTS.length}
                </p>

                {/* Mobile Filter Sheet */}
                <Sheet
                  open={mobileFiltersOpen}
                  onOpenChange={setMobileFiltersOpen}
                >
                  <SheetTrigger
                    render={
                      <Button
                        type="button"
                        variant="outline"
                        className="h-9.5 gap-1.5 rounded-full border-zinc-300 bg-white px-3.5 text-xs font-semibold text-zinc-900 lg:hidden"
                      />
                    }
                  >
                    <SlidersHorizontal className="size-3.5 text-sky-600" />
                    Filters
                    {activeFilterCount > 0 && (
                      <Badge className="h-4.5 min-w-4.5 justify-center rounded-full bg-zinc-950 px-1 text-[10px] text-white tabular-nums">
                        {activeFilterCount}
                      </Badge>
                    )}
                  </SheetTrigger>

                  <SheetContent
                    side="left"
                    className="w-[88vw] max-w-sm overflow-y-auto border-r border-zinc-200 bg-white p-5"
                  >
                    <SheetHeader className="border-b border-zinc-200/80 px-0 pt-0 pb-3">
                      <SheetTitle className="text-left text-base font-extrabold">
                        Filter Products
                      </SheetTitle>
                      <SheetDescription className="text-left text-xs text-zinc-500">
                        Refine by price, category, capacity, brand, and type.
                      </SheetDescription>
                    </SheetHeader>
                    <div className="pt-4">
                      <FilterSidebarBody {...sidebarProps} />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeChips.map((chip) => (
                  <button
                    key={`${chip.key}-${chip.value}`}
                    type="button"
                    onClick={() =>
                      chip.key === "q"
                        ? handleResetGroup(["q"])
                        : handleToggleListValue(chip.key, chip.value)
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-sky-800 transition-colors hover:bg-sky-100"
                  >
                    <span>{chip.label}</span>
                    <X className="size-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold text-zinc-500 hover:bg-zinc-100 hover:text-zinc-950"
                >
                  <RotateCcw className="size-3" />
                  Clear all
                </button>
              </div>
            )}
          </div>

          {/* Product Grid or Empty State */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-16 text-center">
              <p className="text-base font-extrabold text-zinc-950 sm:text-lg">
                No products match your filters
              </p>
              <p className="mt-1.5 max-w-md text-xs text-zinc-600 sm:text-sm">
                Try clearing some filters or widening your price range to explore more Electro-Mart appliances.
              </p>
              <Button
                type="button"
                onClick={handleResetAll}
                className="mt-5 h-10 rounded-full bg-zinc-950 px-6 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Reset All Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
