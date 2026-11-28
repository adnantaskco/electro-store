"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  Copy,
  Gift,
  Layers,
  Percent,
  Sparkles,
  Tag,
  Zap,
} from "lucide-react";

import ProductCard from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ALL_CATALOG_PRODUCTS, getCatalogPrice } from "@/lib/catalog-data";
import { cn } from "@/lib/utils";

type OfferFilterTab = "all" | "bogo" | "combo" | "discount";

const OFFER_TABS: { id: OfferFilterTab; label: string }[] = [
  { id: "all", label: "All Special Offers" },
  { id: "bogo", label: "Buy 1 Get 1 (BOGO)" },
  { id: "combo", label: "Combo Bundles" },
  { id: "discount", label: "Instant Markdowns" },
];

const PROMO_COUPONS = [
  {
    code: "ELECTRO5",
    title: "Flat 5% Extra Discount",
    description:
      "Valid on all electronics & appliances across the store at checkout.",
    badge: "Storewide",
    accentClass: "border-sky-200 bg-sky-50/70 text-sky-900",
    pillClass: "border-sky-200 bg-white text-sky-700",
  },
  {
    code: "SAVE1000",
    title: "Instant ৳1,000 Off",
    description:
      "Applicable on cart subtotals of ৳5,000 or more including AC, TV & Fridge orders.",
    badge: "Min. ৳5,000",
    accentClass: "border-emerald-200 bg-emerald-50/70 text-emerald-950",
    pillClass: "border-emerald-200 bg-white text-emerald-700",
  },
];

export default function SpecialOffersView() {
  const [activeTab, setActiveTab] = useState<OfferFilterTab>("all");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const offerProducts = useMemo(() => {
    return ALL_CATALOG_PRODUCTS.filter((product) => {
      const retail = Number.parseFloat(product.retail_price);
      const active = getCatalogPrice(product);
      const hasMarkdown =
        product.has_discount && !Number.isNaN(retail) && active < retail;

      if (activeTab === "bogo") return product.is_bogo;
      if (activeTab === "combo") return product.is_combo;
      if (activeTab === "discount") return hasMarkdown;
      return product.is_bogo || product.is_combo || hasMarkdown;
    });
  }, [activeTab]);

  const counts = useMemo(() => {
    let bogo = 0;
    let combo = 0;
    let discount = 0;
    for (const p of ALL_CATALOG_PRODUCTS) {
      if (p.is_bogo) bogo += 1;
      if (p.is_combo) combo += 1;
      const retail = Number.parseFloat(p.retail_price);
      if (p.has_discount && !Number.isNaN(retail) && getCatalogPrice(p) < retail) {
        discount += 1;
      }
    }
    return { bogo, combo, discount };
  }, []);

  const handleCopyCoupon = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Top Breadcrumb */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 sm:text-sm"
        >
          <ArrowLeft className="size-3.5" />
          Back to Home
        </Link>

        <Link
          href="/flash-sales"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 transition-colors hover:text-sky-700 sm:text-sm"
        >
          <Zap className="size-3.5" />
          View Hourly Flash Sales
        </Link>
      </div>

      {/* Special Offers Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-sky-200/80 bg-gradient-to-br from-sky-50 via-white to-emerald-50/80 p-6 shadow-2xs sm:p-8 lg:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <Badge className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-bold tracking-wide text-emerald-700 uppercase">
              <Sparkles className="size-3.5" />
              Official Showroom Promotions
            </Badge>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Special Offers, BOGO &amp; Combo Bundles
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
              Unlock exclusive Electro-Mart bundle savings, Buy-1-Get-1 appliance offers, checkout voucher codes, and 0% EMI benefits across top brands.
            </p>
          </div>

          {/* Highlight Metrics */}
          <div className="grid shrink-0 grid-cols-3 gap-2.5 sm:gap-3">
            {[
              { icon: Gift, label: "BOGO Deals", value: counts.bogo },
              { icon: Layers, label: "Combos", value: counts.combo },
              { icon: Percent, label: "Markdowns", value: counts.discount },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-zinc-200/80 bg-white p-3.5 text-center shadow-2xs sm:min-w-28 sm:p-4"
                >
                  <Icon className="mx-auto size-4 text-sky-600" />
                  <p className="mt-1.5 text-lg font-extrabold text-zinc-950 tabular-nums sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="text-[11px] font-medium text-zinc-500">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Promo Voucher Cards */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROMO_COUPONS.map((coupon) => {
            const isCopied = copiedCode === coupon.code;
            return (
              <div
                key={coupon.code}
                className={cn(
                  "flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center sm:p-5",
                  coupon.accentClass
                )}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={cn(
                        "rounded-full text-[10.5px] font-bold uppercase",
                        coupon.pillClass
                      )}
                    >
                      <Tag className="size-3" />
                      {coupon.badge}
                    </Badge>
                    <span className="font-mono text-xs font-extrabold tracking-wider text-zinc-950">
                      {coupon.code}
                    </span>
                  </div>
                  <h2 className="mt-2 text-base font-extrabold tracking-tight text-zinc-950">
                    {coupon.title}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">
                    {coupon.description}
                  </p>
                </div>

                <Button
                  type="button"
                  onClick={() => handleCopyCoupon(coupon.code)}
                  className={cn(
                    "h-9 shrink-0 rounded-full px-4 text-xs font-bold transition-colors",
                    isCopied
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "bg-zinc-950 text-white hover:bg-zinc-800"
                  )}
                >
                  {isCopied ? (
                    <>
                      <Check className="size-3.5" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      Copy Code
                    </>
                  )}
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Offer Filter Tabs */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 pb-4">
        <div className="no-scrollbar flex flex-wrap items-center gap-2">
          {OFFER_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm",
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

        <span className="text-xs font-medium text-zinc-500">
          {offerProducts.length}{" "}
          {offerProducts.length === 1 ? "offer available" : "offers available"}
        </span>
      </div>

      {/* Offer Products Grid */}
      <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {offerProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
