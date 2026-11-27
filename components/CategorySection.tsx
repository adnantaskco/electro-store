"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

import {
  CATEGORY_ITEMS,
  type CategoryIconKey,
  type CategoryStripItem,
} from "@/lib/category-data";
import { cn } from "@/lib/utils";

interface CategorySectionProps {
  /** Pass dynamic categories from a Server Component / API / CMS when ready */
  items?: CategoryStripItem[];
}

function ApplianceOutlineIcon({ type }: { type: CategoryIconKey }) {
  const cls =
    "h-12 w-12 text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-zinc-950 sm:h-13 sm:w-13";

  switch (type) {
    case "tv":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="8" width="52" height="32" rx="2" />
          <rect x="9.5" y="11.5" width="45" height="25" rx="1" strokeWidth="1.1" opacity="0.5" />
          <path d="M28 40v5M36 40v5M21 45h22" />
        </svg>
      );
    case "ac":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="6" y="18" width="52" height="20" rx="3" />
          <path d="M11 33h42" strokeWidth="1.3" />
          <path d="M15 24h24" strokeWidth="1.1" opacity="0.5" />
          <rect x="44" y="23" width="7" height="3" rx="0.8" strokeWidth="1.1" />
        </svg>
      );
    case "fridge":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="20" y="5" width="24" height="46" rx="2" />
          <path d="M20 26h24" />
          <path d="M24 14v8M24 31v8" strokeWidth="1.4" />
          <path d="M23 51v2M41 51v2" />
        </svg>
      );
    case "washer":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="14" y="6" width="36" height="44" rx="2.5" />
          <path d="M14 16h36" />
          <rect x="18" y="9" width="8" height="4" rx="0.8" strokeWidth="1.2" />
          <circle cx="32" cy="11" r="2" strokeWidth="1.2" />
          <path d="M38 11h8" strokeWidth="1.2" />
          <circle cx="32" cy="33" r="11" />
          <circle cx="32" cy="33" r="7" strokeWidth="1.1" opacity="0.6" />
          <path d="M26 34c2-2 4-2 6 0s4 2 6 0" strokeWidth="1.1" opacity="0.6" />
        </svg>
      );
    case "kitchen":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 20c0-5 6.5-8 15-8s15 3 15 8v21a5 5 0 0 1-5 5H22a5 5 0 0 1-5-5V20Z" />
          <path d="M17 21h30" />
          <path d="M25 12h14v4H25z" strokeWidth="1.2" />
          <rect x="25" y="28" width="14" height="10" rx="2" strokeWidth="1.2" />
          <path d="M13 24h4v5h-4zM47 24h4v5h-4z" strokeWidth="1.3" />
          <path d="M21 46v2M43 46v2" />
        </svg>
      );
    case "small":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 41h42l-4-11c-2-5-8-9-16-9H20c-2 0-3.5 1.5-4 3.5L13 33l-3 8Z" />
          <path d="M20 21l3-6h18c3 0 6 2 7 5l2 5" />
          <path d="M10 44h42" strokeWidth="1.8" />
          <circle cx="29" cy="31" r="2.2" strokeWidth="1.2" />
        </svg>
      );
    case "fan":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="24" y="6" width="16" height="40" rx="3" />
          <path d="M24 22h16" strokeWidth="1.3" />
          <path d="M27 10h10M27 13h10M27 16h10M27 19h10" strokeWidth="1.1" opacity="0.65" />
          <path d="M20 48h24l-2 2H22l-2-2Z" />
        </svg>
      );
    case "dehumidifier":
      return (
        <svg className={cls} viewBox="0 0 64 56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <rect x="19" y="6" width="26" height="44" rx="3" />
          <path d="M24 11h16" strokeWidth="1.2" />
          <path d="M23 17h18M23 20h18M23 23h18M23 26h18" strokeWidth="1.1" opacity="0.65" />
          <path d="M19 31h26" strokeWidth="1.3" />
          <path d="M32 36v7" strokeWidth="1.4" />
          <path d="M22 50v2M42 50v2" />
        </svg>
      );
  }
}

export default function CategorySection({
  items = CATEGORY_ITEMS,
}: CategorySectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section
      aria-label="Product Categories"
      className="w-full border-b border-zinc-200/80 bg-white"
    >
      <div className="container mx-auto px-3 py-5 sm:px-6 sm:py-8 lg:px-8">
        <div className="grid grid-cols-2 gap-x-2 gap-y-4 sm:grid-cols-4 sm:gap-y-5 xl:flex xl:items-center xl:justify-between xl:gap-2">
        {items.map((item, idx) => {
          const isOpen = openId === item.id;
          const hasSubs = item.subcategories.length > 0;

          return (
            <div
              key={item.id}
              className="group relative flex flex-col items-center xl:min-w-0"
              onMouseEnter={() => hasSubs && setOpenId(item.id)}
              onMouseLeave={() => setOpenId(null)}
            >
              <Link
                href={item.href}
                onClick={(e) => {
                  if (hasSubs && window.innerWidth < 1280 && !isOpen) {
                    e.preventDefault();
                    setOpenId(item.id);
                  }
                }}
                className="flex w-full flex-col items-center rounded-2xl px-2 py-2 text-center transition-colors duration-200 hover:bg-zinc-50/90 sm:py-2.5 xl:px-3"
              >
                <div className="flex h-12 items-center justify-center sm:h-14">
                  <ApplianceOutlineIcon type={item.icon} />
                </div>

                <span className="mt-1.5 inline-flex items-center justify-center gap-1 text-xs font-medium whitespace-nowrap text-zinc-800 transition-colors group-hover:text-zinc-950 sm:mt-2 sm:text-[13px]">
                  <span>{item.name}</span>
                  {hasSubs && (
                    <ChevronDown
                      className={cn(
                        "size-3.5 shrink-0 text-zinc-500 transition-transform duration-200",
                        isOpen && "rotate-180 text-zinc-950"
                      )}
                    />
                  )}
                </span>
              </Link>

              {/* Smooth Hover / Tap Subcategory Dropdown */}
              {hasSubs && isOpen && (
                <div
                  className={cn(
                    "animate-in fade-in slide-in-from-top-1 duration-150 absolute top-full z-30 mt-1 w-48 max-w-[calc(100vw-1.5rem)] rounded-2xl border border-zinc-200/90 bg-white p-1.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.16)] sm:w-52",
                    idx % 2 === 0 ? "left-0" : "right-0",
                    idx % 4 === 0
                      ? "sm:left-0 sm:right-auto sm:translate-x-0"
                      : idx % 4 === 3
                        ? "sm:right-0 sm:left-auto sm:translate-x-0"
                        : "sm:left-1/2 sm:right-auto sm:-translate-x-1/2",
                    idx === 0
                      ? "xl:left-0 xl:right-auto xl:translate-x-0"
                      : idx === items.length - 1
                        ? "xl:right-0 xl:left-auto xl:translate-x-0"
                        : "xl:left-1/2 xl:right-auto xl:-translate-x-1/2"
                  )}
                >
                  {item.subcategories.map((sub) => (
                    <Link
                      key={sub.name}
                      href={sub.href}
                      onClick={() => setOpenId(null)}
                      className="block rounded-xl px-3 py-2 text-left text-[13px] font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        </div>
      </div>
    </section>
  );
}
