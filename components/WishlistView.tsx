"use client";

import Link from "next/link";
import { ArrowLeft, Heart, LogIn, Sparkles, Trash2 } from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/components/WishlistProvider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  FEATURED_PRODUCTS,
  PORTABLE_EQUIPMENT_PRODUCTS,
  type ApiProduct,
} from "@/lib/products-data";
import { cn } from "@/lib/utils";

function getActivePrice(product: ApiProduct): number {
  const retail = Number.parseFloat(product.retail_price);
  const sale = Number.parseFloat(product.sale_price);
  const hasValidDiscount =
    product.has_discount &&
    !Number.isNaN(sale) &&
    !Number.isNaN(retail) &&
    sale < retail;

  const chosen = hasValidDiscount ? sale : retail;
  return Number.isNaN(chosen) ? 0 : chosen;
}

function getSavings(product: ApiProduct): number {
  const retail = Number.parseFloat(product.retail_price);
  const sale = Number.parseFloat(product.sale_price);
  if (
    product.has_discount &&
    !Number.isNaN(retail) &&
    !Number.isNaN(sale) &&
    sale < retail
  ) {
    return retail - sale;
  }
  return 0;
}

export default function WishlistView() {
  const { items, count, hydrated, isWishlisted, clearWishlist } = useWishlist();
  const { isAuthenticated, openLoginModal } = useAuth();

  const totalValue = items.reduce((sum, item) => sum + getActivePrice(item), 0);
  const totalSavings = items.reduce((sum, item) => sum + getSavings(item), 0);

  const recommendedProducts = [
    ...FEATURED_PRODUCTS,
    ...PORTABLE_EQUIPMENT_PRODUCTS,
  ]
    .filter((product) => !isWishlisted(product.id))
    .slice(0, 4);

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Top Navigation + Title */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-6 sm:flex-row sm:items-end">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 sm:text-sm"
          >
            <ArrowLeft className="size-3.5" />
            Back to Showroom
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              My Wishlist
            </h1>
            <Badge
              variant="secondary"
              className="rounded-full border border-rose-200 bg-rose-50 px-3 py-0.5 text-xs font-semibold text-rose-700"
            >
              <Heart className="size-3.5 fill-rose-500 text-rose-500" />
              {hydrated ? `${count} ${count === 1 ? "Item" : "Items"}` : "Loading..."}
            </Badge>
          </div>

          <p className="mt-1.5 text-xs text-zinc-600 sm:text-sm">
            Compare saved appliances, track discounts, and move items to your cart anytime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hydrated && count > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={clearWishlist}
              className="h-9 rounded-full border-rose-200 bg-white px-4 text-xs font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50 sm:h-10"
            >
              <Trash2 className="size-3.5" />
              Clear Wishlist
            </Button>
          )}
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-9 rounded-full bg-zinc-950 px-4 text-xs font-semibold text-white hover:bg-zinc-800 sm:h-10 sm:px-5"
            )}
          >
            Continue Shopping
          </Link>
        </div>
      </div>

      {/* Wishlist Content */}
      {!hydrated ? (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-72 animate-pulse rounded-2xl border border-zinc-200/80 bg-zinc-50 sm:h-80 sm:rounded-3xl"
            />
          ))}
        </div>
      ) : count > 0 ? (
        <>
          {/* Summary Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 px-4 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
              <div>
                <span className="text-zinc-500">Saved Total: </span>
                <span className="font-extrabold text-zinc-950 tabular-nums">
                  ৳{Math.round(totalValue).toLocaleString("en-US")}
                </span>
              </div>
              {totalSavings > 0 && (
                <div>
                  <span className="text-zinc-500">Total Discount Savings: </span>
                  <span className="font-bold text-emerald-600 tabular-nums">
                    ৳{Math.round(totalSavings).toLocaleString("en-US")}
                  </span>
                </div>
              )}
              <div>
                <span className="text-zinc-500">Est. 12-Mo EMI: </span>
                <span className="font-bold text-sky-700 tabular-nums">
                  ৳{Math.round(totalValue / 12).toLocaleString("en-US")}/month
                </span>
              </div>
            </div>

            <p className="text-[11px] font-medium text-zinc-500 sm:text-xs">
              Tap the heart icon on any card to remove it from your wishlist.
            </p>
          </div>

          {/* Saved Products Grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        /* Empty Wishlist State */
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-14 text-center sm:py-20">
          <div className="flex size-16 items-center justify-center rounded-full border border-rose-200 bg-rose-50 text-rose-500 shadow-xs">
            <Heart className="size-7" />
          </div>
          <h2 className="mt-5 text-lg font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
            {isAuthenticated
              ? "Your wishlist is empty"
              : "Sign in to view your wishlist"}
          </h2>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-600 sm:text-sm">
            {isAuthenticated
              ? "Save your favorite Smart TVs, Inverter ACs, refrigerators, and portable equipment by clicking the heart icon on any product card."
              : "Log in to your Electro-Mart account to save and sync your favorite appliances across devices."}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {!isAuthenticated && (
              <Button
                type="button"
                onClick={() => openLoginModal()}
                className="h-10 rounded-full bg-sky-600 px-6 text-xs font-semibold text-white shadow-sm shadow-sky-600/20 hover:bg-sky-700 sm:text-sm"
              >
                <LogIn className="size-4" />
                Sign In Now
              </Button>
            )}
            <Link
              href="/"
              className={cn(
                buttonVariants({
                  variant: isAuthenticated ? "default" : "outline",
                }),
                isAuthenticated
                  ? "h-10 rounded-full bg-zinc-950 px-6 text-xs font-semibold text-white hover:bg-zinc-800 sm:text-sm"
                  : "h-10 rounded-full border-zinc-200 bg-white px-6 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 sm:text-sm"
              )}
            >
              Explore Showroom Products
            </Link>
          </div>
        </div>
      )}

      {/* Recommended Products to Add to Wishlist */}
      {recommendedProducts.length > 0 && (
        <div className="mt-12 border-t border-zinc-200/80 pt-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <Badge
                variant="secondary"
                className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 text-xs font-semibold tracking-wide text-sky-700 uppercase"
              >
                <Sparkles className="size-3.5 text-sky-600" />
                Quick Add
              </Badge>
              <h2 className="mt-2 text-lg font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
                Popular Showroom Picks
              </h2>
            </div>

            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-9 rounded-full border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-900 hover:bg-zinc-100"
              )}
            >
              Browse All
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
