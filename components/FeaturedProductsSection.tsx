"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { FEATURED_PRODUCTS, type ApiProduct } from "@/lib/products-data";
import { cn } from "@/lib/utils";

type FilterTab = "all" | "discount" | "bogo" | "combo";

interface FeaturedProductsSectionProps {
  /** Pass dynamic API products array directly when ready */
  products?: ApiProduct[];
  id?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
}

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "discount", label: "On Sale" },
  { id: "bogo", label: "BOGO Offers" },
  { id: "combo", label: "Combo Deals" },
];

export default function FeaturedProductsSection({
  products = FEATURED_PRODUCTS,
  id,
  eyebrow = "Showroom Highlights",
  title = "Featured Products",
  subtitle = "Flagship showroom picks powered directly by your product API schema.",
  viewAllHref = "/products",
}: FeaturedProductsSectionProps) {
  const headingId = useId();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const visibleProducts = products.filter((item) => {
    if (activeTab === "discount") return item.has_discount;
    if (activeTab === "bogo") return item.is_bogo;
    if (activeTab === "combo") return item.is_combo;
    return true;
  });

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="container mx-auto bg-white px-3 py-8 sm:px-6 sm:py-14 lg:px-8"
    >
      {/* Header + API-Flag Filter Tabs */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-5 sm:gap-5 sm:pb-6 lg:flex-row lg:items-end">
        <div>
          <Badge
            variant="secondary"
            className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 text-xs font-semibold tracking-wide text-sky-700 uppercase"
          >
            <Sparkles className="size-3.5 text-sky-600" />
            {eyebrow}
          </Badge>
          <h2
            id={headingId}
            className="mt-2.5 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-1 text-xs text-zinc-600 sm:mt-1.5 sm:text-base">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-start">
          <div className="no-scrollbar inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-zinc-200 bg-zinc-50 p-1">
            {FILTER_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <Button
                  key={tab.id}
                  type="button"
                  size="sm"
                  variant={active ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "h-7.5 shrink-0 rounded-full px-3 text-xs font-semibold whitespace-nowrap transition-all sm:h-8 sm:px-3.5",
                    active
                      ? "bg-zinc-950 text-white shadow-xs hover:bg-zinc-900"
                      : "text-zinc-600 hover:bg-white hover:text-zinc-950"
                  )}
                >
                  {tab.label}
                </Button>
              );
            })}
          </div>

          <Link
            href={viewAllHref}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 shrink-0 rounded-full border-zinc-200 bg-white px-3.5 text-xs font-semibold whitespace-nowrap text-zinc-900 hover:bg-zinc-100 sm:h-10 sm:px-4"
            )}
          >
            View All
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Horizontal X-Axis Scrollable Product Row (2 Cards on Mobile, 3-4 on Desktop, No Scrollbar) */}
      <div className="no-scrollbar mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth py-2 sm:mt-7 sm:gap-4 xl:gap-5">
        {visibleProducts.map((product) => (
          <div
            key={product.id}
            className="w-[calc((100%-0.75rem)/2)] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] md:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-3.75rem)/4)]"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
