"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeftRight,
  Check,
  Gift,
  Heart,
  Layers,
  PackageCheck,
  ShoppingCart,
  Star,
} from "lucide-react";

import { useCart } from "@/components/CartProvider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useWishlist } from "@/components/WishlistProvider";
import type { ApiProduct } from "@/lib/products-data";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: ApiProduct;
  onAddToCart?: (product: ApiProduct) => void;
  onWishlistToggle?: (product: ApiProduct, active: boolean) => void;
  onCompareToggle?: (product: ApiProduct, active: boolean) => void;
  className?: string;
}

function normalizeImageUrl(url: string): string {
  const trimmed = url.trim().replace(/ /g, "%20");
  if (trimmed.startsWith("/http://") || trimmed.startsWith("/https://")) {
    return trimmed.slice(1);
  }
  return trimmed;
}

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

function formatAmount(raw: string | number | null | undefined): string {
  if (raw === null || raw === undefined) return "0";
  const num = typeof raw === "number" ? raw : Number.parseFloat(raw);
  if (Number.isNaN(num)) return String(raw);
  return num.toLocaleString("en-US", {
    minimumFractionDigits: num % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

const EMI_TENURE_MONTHS = 12;

function calculateMonthlyEmi(rawPrice: string): number | null {
  const amount = Number.parseFloat(rawPrice);
  if (Number.isNaN(amount) || amount <= 0) return null;
  return Math.round(amount / EMI_TENURE_MONTHS);
}

function getReviewMeta(review: ApiProduct["review"]) {
  if (review === null || review === undefined) return null;
  if (typeof review === "number") return { rating: review, count: null };
  if (typeof review.rating === "number") {
    return { rating: review.rating, count: review.count ?? null };
  }
  return null;
}

export default function ProductCard({
  product,
  onAddToCart,
  onWishlistToggle,
  onCompareToggle,
  className,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [compared, setCompared] = useState(false);
  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  const primarySrc = normalizeImageUrl(
    product.image_variants?.medium || product.image
  );
  const hoverCandidate = product.image_variants?.large || product.image;
  const hoverSrc = normalizeImageUrl(hoverCandidate);
  const hasDistinctHover = hoverSrc !== primarySrc;

  const isAvailable = product.in_stock && product.stock_availability;
  const retailNum = Number.parseFloat(product.retail_price);
  const saleNum = Number.parseFloat(product.sale_price);
  const showDiscount =
    product.has_discount &&
    !Number.isNaN(saleNum) &&
    !Number.isNaN(retailNum) &&
    saleNum < retailNum;

  const activePrice = showDiscount ? product.sale_price : product.retail_price;
  const monthlyEmi = calculateMonthlyEmi(activePrice);
  const reviewMeta = getReviewMeta(product.review);
  const productHref = `/products/${product.slug}`;

  const handleAdd = () => {
    if (!isAvailable) return;
    addToCart(product, 1);
    setAdded(true);
    onAddToCart?.(product);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/90 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/80 hover:shadow-[0_24px_60px_-18px_rgba(15,23,42,0.14)] sm:rounded-3xl sm:p-4",
        !isAvailable && "opacity-85",
        className
      )}
    >
      {/* Top API Badges */}
      <div>
        <div className="mb-2 flex min-h-5 flex-wrap items-center justify-between gap-1">
          <div className="flex flex-wrap items-center gap-1">
            {showDiscount && product.discount_price && (
              <Badge
                variant="secondary"
                className="rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0 text-[9.5px] font-semibold text-emerald-700 sm:px-2 sm:py-0.5 sm:text-[10.5px]"
              >
                <span className="sm:hidden">-{product.discount_price}</span>
                <span className="hidden sm:inline">Save {product.discount_price}</span>
              </Badge>
            )}

            {product.is_bogo && (
              <Badge
                variant="secondary"
                className="rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0 text-[9.5px] font-semibold text-amber-700 sm:px-2 sm:py-0.5 sm:text-[10.5px]"
              >
                <Gift className="size-2.5 sm:size-3" />
                Buy {product.bogo_buy_quantity ?? 1} Get{" "}
                {product.bogo_get_quantity ?? 1}
              </Badge>
            )}

            {product.is_combo && product.combo_items_count && (
              <Badge
                variant="secondary"
                className="rounded-full border border-sky-200 bg-sky-50 px-1.5 py-0 text-[9.5px] font-semibold text-sky-700 sm:px-2 sm:py-0.5 sm:text-[10.5px]"
              >
                <Layers className="size-2.5 sm:size-3" />
                Combo ({product.combo_items_count})
              </Badge>
            )}
          </div>

          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold whitespace-nowrap sm:px-2 sm:text-[10.5px]",
              isAvailable
                ? "bg-zinc-100 text-zinc-600"
                : "bg-rose-50 text-rose-600"
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full",
                isAvailable ? "bg-emerald-500" : "bg-rose-500"
              )}
            />
            {isAvailable ? (
              product.stock_qty !== null ? (
                <>
                  <span className="sm:hidden">{product.stock_qty} left</span>
                  <span className="hidden sm:inline">
                    {product.stock_qty} in stock
                  </span>
                </>
              ) : (
                "In Stock"
              )
            ) : (
              "Out"
            )}
          </span>
        </div>

        {/* Dual Hover Image Stage */}
        <Link
          href={productHref}
          aria-label={product.name}
          className="relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-50/75 sm:aspect-[5/4] sm:rounded-2xl"
        >
          <Image
            src={primarySrc}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            unoptimized={isRemoteImage(primarySrc)}
            className={cn(
              "object-contain p-2 transition-all duration-500 ease-out sm:p-3",
              hasDistinctHover
                ? "group-hover:scale-105 group-hover:opacity-0"
                : "group-hover:scale-105"
            )}
          />
          {hasDistinctHover && (
            <Image
              src={hoverSrc}
              alt={`${product.name} preview`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              unoptimized={isRemoteImage(hoverSrc)}
              className="scale-95 object-contain p-2 opacity-0 transition-all duration-500 ease-out group-hover:scale-100 group-hover:opacity-100 sm:p-3"
            />
          )}
        </Link>
      </div>

      {/* Product Info from API Keys */}
      <div className="mt-2.5 flex flex-1 flex-col items-center text-center sm:mt-3.5">
        <Link href={productHref} className="block w-full">
          <h3 className="line-clamp-2 min-h-[34px] text-[12.5px] font-bold leading-snug tracking-tight text-zinc-950 transition-colors group-hover:text-sky-700 sm:min-h-[40px] sm:text-[14.5px]">
            {product.name}
          </h3>
        </Link>

        {/* <p className="mt-1 w-full truncate text-[10px] font-semibold tracking-wider text-zinc-400 uppercase sm:text-[11px]">
          SKU: {product.sku}
        </p> */}

        {/* Secondary API Metadata Pills */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-1 text-[10px] font-medium text-zinc-600 sm:gap-1.5 sm:text-[11px]">
          {reviewMeta && (
            <span className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-1.5 py-0.5 text-zinc-800 sm:gap-1 sm:px-2">
              <Star className="size-2.5 fill-amber-400 text-amber-400 sm:size-3" />
              {reviewMeta.rating.toFixed(1)}
              {reviewMeta.count !== null && (
                <span className="text-zinc-400">({reviewMeta.count})</span>
              )}
            </span>
          )}

          {product.has_variants && (
            <span className="hidden rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 sm:inline-flex">
              Variants
            </span>
          )}

          {product.weight > 0 && (
            <span className="hidden rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 sm:inline-flex">
              {product.weight} kg
            </span>
          )}

          {product.sold_amount !== null && product.sold_amount > 0 && (
            <span className="inline-flex items-center gap-0.5 rounded-full border border-zinc-200/80 bg-zinc-50 px-1.5 py-0.5 sm:gap-1 sm:px-2">
              <PackageCheck className="size-2.5 text-sky-600 sm:size-3" />
              {product.sold_amount} sold
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="mt-2.5 pt-0.5 sm:mt-3">
          <div className="flex flex-wrap items-baseline justify-center gap-1.5 sm:gap-2">
            <span className="text-base font-extrabold tracking-tight text-emerald-600 tabular-nums sm:text-lg">
              ৳{formatAmount(activePrice)}
            </span>
            {showDiscount && (
              <span className="text-[11px] font-medium text-zinc-400 line-through tabular-nums sm:text-xs">
                ৳{formatAmount(product.retail_price)}
              </span>
            )}
          </div>
          {product.is_combo && product.combo_items_total && (
            <p className="mt-0.5 text-[10.5px] font-medium text-zinc-500 sm:text-xs">
              Combo: ৳{formatAmount(product.combo_items_total)}
            </p>
          )}
          {monthlyEmi !== null && (
            <p className="mt-1 text-[10.5px] font-medium leading-tight text-sky-700 tabular-nums sm:text-[11.5px]">
              EMI Start from ৳{monthlyEmi.toLocaleString("en-US")}/month
            </p>
          )}
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-1 flex items-center justify-center gap-1.5  pt-2.5 sm:mt-0.5 sm:gap-2 sm:pt-0.5">
        <Button
          type="button"
          disabled={!isAvailable}
          onClick={handleAdd}
          className={cn(
            "h-8 min-w-0 flex-1 rounded-full px-2.5 text-xs font-semibold text-white shadow-sm transition-all sm:h-9 sm:flex-initial sm:px-4 sm:text-[13px]",
            !isAvailable
              ? "bg-zinc-300 text-zinc-600 shadow-none"
              : added
                ? "bg-emerald-600 shadow-emerald-600/20 hover:bg-emerald-700"
                : "bg-sky-600 shadow-sky-600/20 hover:bg-sky-700"
          )}
        >
          {!isAvailable ? (
            <span className="truncate">Out</span>
          ) : added ? (
            <>
              <span>Added</span>
              <Check className="size-3.5 sm:size-4" />
            </>
          ) : (
            <>
              <span className="hidden md:block ">Add</span>
              <ShoppingCart className="size-3.5 sm:size-4" />
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={() => {
            const next = toggleWishlist(product);
            onWishlistToggle?.(product, next);
          }}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          className={cn(
            "size-8 shrink-0 rounded-full border-sky-200 bg-white text-sky-600 transition-all hover:border-sky-300 hover:bg-sky-50 sm:size-9",
            wishlisted && "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
          )}
        >
          <Heart className={cn("size-3.5 sm:size-4", wishlisted && "fill-current")} />
        </Button>

        <Button
          type="button"
          variant="outline"
          size="icon-lg"
          onClick={() =>
            setCompared((prev) => {
              const next = !prev;
              onCompareToggle?.(product, next);
              return next;
            })
          }
          aria-label={compared ? "Remove from compare" : "Add to compare"}
          aria-pressed={compared}
          className={cn(
            "size-8 shrink-0 rounded-full border-sky-200 bg-white text-sky-600 transition-all hover:border-sky-300 hover:bg-sky-50 sm:size-9",
            compared && "border-sky-500 bg-sky-600 text-white hover:bg-sky-700"
          )}
        >
          <ArrowLeftRight className="size-3.5 sm:size-4" />
        </Button>
      </div>
    </article>
  );
}
