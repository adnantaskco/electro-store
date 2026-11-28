"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Clock, MapPin, Phone, Search } from "lucide-react";

import { Input } from "@/components/ui/input";
import {
  STORE_LOCATIONS,
  type StoreLocationType,
} from "@/lib/showrooms-data";
import { cn } from "@/lib/utils";

type StoreFilterTab = "All" | StoreLocationType;

const TYPE_TABS: StoreFilterTab[] = [
  "All",
  "Showroom",
  "Dealer",
  "Service Center",
];

const ITEMS_PER_PAGE = 6;

export default function StoreLocatorView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const rawType = searchParams.get("type") as StoreFilterTab | null;
  const activeType: StoreFilterTab = TYPE_TABS.includes(rawType as StoreFilterTab)
    ? (rawType as StoreFilterTab)
    : "All";
  const division = searchParams.get("division") ?? "All";
  const district = searchParams.get("district") ?? "All";
  const query = searchParams.get("q") ?? "";
  const [page, setPage] = useState(1);

  const divisions = useMemo(() => {
    const unique = Array.from(new Set(STORE_LOCATIONS.map((s) => s.division)));
    return ["All", ...unique.sort()];
  }, []);

  const districts = useMemo(() => {
    const pool =
      division === "All"
        ? STORE_LOCATIONS
        : STORE_LOCATIONS.filter((s) => s.division === division);
    const unique = Array.from(new Set(pool.map((s) => s.district)));
    return ["All", ...unique.sort()];
  }, [division]);

  const updateParams = (mutate: (next: URLSearchParams) => void) => {
    const next = new URLSearchParams(searchParams.toString());
    mutate(next);
    const qs = next.toString();
    setPage(1);
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filteredStores = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STORE_LOCATIONS.filter((store) => {
      if (activeType !== "All" && store.type !== activeType) return false;
      if (division !== "All" && store.division !== division) return false;
      if (district !== "All" && store.district !== district) return false;
      if (q) {
        const haystack = [
          store.name,
          store.address,
          store.district,
          store.division,
          store.phone,
          store.type,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [activeType, division, district, query]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStores.length / ITEMS_PER_PAGE)
  );
  const currentPage = Math.min(page, totalPages);
  const paginatedStores = filteredStores.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-xs sm:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200 pb-4">
          <h1 className="text-lg font-extrabold tracking-tight text-zinc-950 sm:text-xl">
            Store Locator
          </h1>
          <span className="text-xs font-medium text-zinc-500">
            {filteredStores.length}{" "}
            {filteredStores.length === 1 ? "location" : "locations"} found
          </span>
        </div>

        {/* Store Type Pill Tabs */}
        <div className="no-scrollbar mt-5 flex flex-wrap items-center gap-2">
          {TYPE_TABS.map((tab) => {
            const isActive = activeType === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() =>
                  updateParams((next) => {
                    if (tab === "All") next.delete("type");
                    else next.set("type", tab);
                  })
                }
                className={cn(
                  "h-8.5 rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-all sm:h-9",
                  isActive
                    ? "border-zinc-950 bg-zinc-950 text-white shadow-2xs"
                    : "border-zinc-800 bg-white text-zinc-900 hover:bg-zinc-50"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Division & District Filters */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="store-division"
              className="block text-xs font-semibold text-zinc-700"
            >
              Division
            </label>
            <select
              id="store-division"
              value={division}
              onChange={(e) => {
                const nextDiv = e.target.value;
                updateParams((next) => {
                  if (nextDiv === "All") next.delete("division");
                  else next.set("division", nextDiv);
                  next.delete("district");
                });
              }}
              className="h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none focus:border-sky-400"
            >
              {divisions.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="store-district"
              className="block text-xs font-semibold text-zinc-700"
            >
              District
            </label>
            <select
              id="store-district"
              value={districts.includes(district) ? district : "All"}
              onChange={(e) => {
                const nextDist = e.target.value;
                updateParams((next) => {
                  if (nextDist === "All") next.delete("district");
                  else next.set("district", nextDist);
                });
              }}
              className="h-10 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm text-zinc-900 outline-none focus:border-sky-400"
            >
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Search Input */}
        <div className="mt-4 space-y-1.5">
          <label
            htmlFor="store-search"
            className="block text-xs font-semibold text-zinc-700"
          >
            Search
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-zinc-400" />
            <Input
              id="store-search"
              type="search"
              value={query}
              onChange={(e) => {
                const val = e.target.value;
                updateParams((next) => {
                  if (!val.trimStart()) next.delete("q");
                  else next.set("q", val.trimStart());
                });
              }}
              placeholder="Search Stores"
              className="h-10 rounded-lg border-zinc-200 bg-white pl-9 text-sm text-zinc-900 placeholder:text-zinc-400"
            />
          </div>
        </div>

        {/* Store Rows */}
        {paginatedStores.length > 0 ? (
          <div className="mt-5 max-h-[480px] divide-y divide-zinc-200/80 overflow-y-auto pr-1">
            {paginatedStores.map((store) => (
              <div key={store.id} className="py-4 first:pt-2 last:pb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-bold text-zinc-900">
                    {store.name}
                  </h2>
                  <span
                    className={cn(
                      "rounded px-2 py-0.5 text-[10.5px] font-bold text-white",
                      store.type === "Showroom"
                        ? "bg-zinc-950"
                        : store.type === "Service Center"
                          ? "bg-emerald-600"
                          : "bg-sky-600"
                    )}
                  >
                    {store.type}
                  </span>
                </div>

                <p className="mt-1 flex items-start gap-1.5 text-xs text-zinc-600 sm:text-[13px]">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-zinc-400" />
                  <span>{store.address}</span>
                </p>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                  <a
                    href={`tel:${store.phone}`}
                    className="inline-flex items-center gap-1 font-medium text-sky-600 underline underline-offset-2 hover:text-sky-700"
                  >
                    <Phone className="size-3" />
                    {store.phone}
                  </a>
                  <span className="inline-flex items-center gap-1 text-zinc-500">
                    <Clock className="size-3" />
                    {store.hours}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-zinc-50/70 px-4 py-10 text-center">
            <p className="text-sm font-bold text-zinc-900">
              No matching showrooms or dealers found
            </p>
            <button
              type="button"
              onClick={() => {
                setPage(1);
                router.replace(pathname, { scroll: false });
              }}
              className="mt-2 text-xs font-semibold text-sky-600 hover:underline"
            >
              Reset store filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-zinc-200/80 pt-5">
            <button
              type="button"
              aria-label="Previous page"
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="flex size-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-40"
            >
              <ChevronLeft className="size-4" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => {
              const pageNumber = idx + 1;
              const isCurrent = pageNumber === currentPage;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setPage(pageNumber)}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-md border text-xs font-bold tabular-nums transition-colors",
                    isCurrent
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                  )}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              aria-label="Next page"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="flex size-8 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-40"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
