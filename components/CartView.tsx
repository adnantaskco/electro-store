"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";

import {
  getProductActivePrice,
  getProductRetailPrice,
  useCart,
} from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/components/WishlistProvider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FEATURED_PRODUCTS,
  PORTABLE_EQUIPMENT_PRODUCTS,
} from "@/lib/products-data";
import { cn } from "@/lib/utils";

export type DeliveryMethodId = "dhaka" | "outside" | "pickup";

const DELIVERY_OPTIONS: {
  id: DeliveryMethodId;
  label: string;
  eta: string;
}[] = [
  { id: "dhaka", label: "Dhaka Express Delivery", eta: "Same day / 24h" },
  { id: "outside", label: "Outside Dhaka Courier", eta: "48–72 hours" },
  { id: "pickup", label: "Showroom Express Pickup", eta: "Ready in 2h" },
];

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

export function computeDeliveryFee(
  method: DeliveryMethodId,
  subtotal: number
): number {
  if (method === "pickup") return 0;
  if (method === "outside") return 500;
  return subtotal >= 15000 ? 0 : 150;
}

export function computeCouponDiscount(code: string, subtotal: number): number {
  const normalized = code.trim().toUpperCase();
  if (normalized === "ELECTRO5") return Math.round(subtotal * 0.05);
  if (normalized === "SAVE1000" && subtotal >= 5000) return 1000;
  return 0;
}

export default function CartView() {
  const {
    items,
    totalItems,
    subtotal,
    totalSavings,
    hydrated,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethodId>("dhaka");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);

  const deliveryFee = computeDeliveryFee(deliveryMethod, subtotal);
  const couponDiscount = computeCouponDiscount(appliedCoupon, subtotal);
  const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryFee);
  const monthlyEmi = Math.round(grandTotal / 12);

  const checkoutParams = new URLSearchParams();
  checkoutParams.set("delivery", deliveryMethod);
  if (appliedCoupon && couponDiscount > 0) {
    checkoutParams.set("coupon", appliedCoupon);
  }
  const checkoutHref = `/checkout?${checkoutParams.toString()}`;

  const handleApplyCoupon = () => {
    const normalized = couponInput.trim().toUpperCase();
    if (!normalized) {
      setAppliedCoupon("");
      setCouponError(null);
      return;
    }
    const discount = computeCouponDiscount(normalized, subtotal);
    if (discount <= 0) {
      setCouponError("Try ELECTRO5 (5% off) or SAVE1000 (on orders ৳5,000+).");
      return;
    }
    setCouponError(null);
    setAppliedCoupon(normalized);
  };

  const quickAddProducts = [
    ...FEATURED_PRODUCTS,
    ...PORTABLE_EQUIPMENT_PRODUCTS,
  ]
    .filter((p) => !items.some((cartItem) => cartItem.product.id === p.id))
    .slice(0, 4);

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-6 sm:flex-row sm:items-end">
        <div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 sm:text-sm"
          >
            <ArrowLeft className="size-3.5" />
            Continue Shopping
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              Shopping Cart
            </h1>
            <Badge
              variant="secondary"
              className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 text-xs font-semibold text-sky-700"
            >
              <ShoppingBag className="size-3.5 text-sky-600" />
              {hydrated
                ? `${totalItems} ${totalItems === 1 ? "Item" : "Items"}`
                : "Loading..."}
            </Badge>
          </div>

          <p className="mt-1.5 text-xs text-zinc-600 sm:text-sm">
            Review quantities, select delivery options, and proceed to secure checkout.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hydrated && items.length > 0 && (
            <Button
              type="button"
              variant="outline"
              onClick={clearCart}
              className="h-9 rounded-full border-rose-200 bg-white px-4 text-xs font-semibold text-rose-600 hover:border-rose-300 hover:bg-rose-50 sm:h-10"
            >
              <Trash2 className="size-3.5" />
              Clear Cart
            </Button>
          )}
          <Link
            href="/products"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-9 rounded-full border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 sm:h-10"
            )}
          >
            Browse Products
          </Link>
        </div>
      </div>

      {/* Main Content */}
      {!hydrated ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="h-32 animate-pulse rounded-2xl bg-zinc-100" />
            <div className="h-32 animate-pulse rounded-2xl bg-zinc-100" />
          </div>
          <div className="h-80 animate-pulse rounded-3xl bg-zinc-100 lg:col-span-4" />
        </div>
      ) : items.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: Cart Item Rows */}
          <div className="space-y-4 lg:col-span-8">
            {items.map(({ product, quantity }) => {
              const unitPrice = getProductActivePrice(product);
              const retailPrice = getProductRetailPrice(product);
              const hasDiscount = unitPrice < retailPrice;
              const lineTotal = unitPrice * quantity;
              const imgSrc = product.image_variants?.medium || product.image;
              const wishlisted = isWishlisted(product.id);

              return (
                <div
                  key={product.id}
                  className="flex flex-col gap-4 rounded-2xl border border-zinc-200/90 bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:rounded-3xl sm:p-5"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative mx-auto size-24 shrink-0 overflow-hidden rounded-2xl bg-zinc-50 sm:mx-0 sm:size-28"
                  >
                    <Image
                      src={imgSrc}
                      alt={product.name}
                      fill
                      sizes="112px"
                      unoptimized={isRemoteImage(imgSrc)}
                      className="object-contain p-2"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/products/${product.slug}`}
                          className="line-clamp-2 text-sm font-bold text-zinc-950 transition-colors hover:text-sky-700 sm:text-base"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-0.5 text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                          SKU: {product.sku}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-base font-extrabold text-emerald-600 tabular-nums sm:text-lg">
                          ৳{Math.round(lineTotal).toLocaleString("en-US")}
                        </p>
                        {hasDiscount && (
                          <p className="text-xs text-zinc-400 line-through tabular-nums">
                            ৳
                            {Math.round(retailPrice * quantity).toLocaleString(
                              "en-US"
                            )}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="mt-1 text-xs font-medium text-sky-700 tabular-nums">
                      Unit: ৳{Math.round(unitPrice).toLocaleString("en-US")} •
                      EMI Start from ৳
                      {Math.round(lineTotal / 12).toLocaleString("en-US")}/month
                    </p>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3">
                      {/* Quantity Stepper */}
                      <div className="inline-flex h-9 items-center rounded-full border border-zinc-300 bg-zinc-50 px-1">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${product.name}`}
                          onClick={() =>
                            updateQuantity(product.id, quantity - 1)
                          }
                          className="flex size-7 items-center justify-center rounded-full text-zinc-700 hover:bg-white"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-xs font-bold text-zinc-950 tabular-nums sm:text-sm">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${product.name}`}
                          onClick={() =>
                            updateQuantity(product.id, quantity + 1)
                          }
                          className="flex size-7 items-center justify-center rounded-full text-zinc-700 hover:bg-white"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>

                      {/* Item Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors",
                            wishlisted
                              ? "border-rose-200 bg-rose-50 text-rose-600"
                              : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                          )}
                        >
                          <Heart
                            className={cn(
                              "size-3.5",
                              wishlisted && "fill-current"
                            )}
                          />
                          {wishlisted ? "Saved" : "Save"}
                        </button>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="size-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Order Summary Card */}
          <aside className="rounded-3xl border border-zinc-200/90 bg-zinc-50/70 p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="text-lg font-extrabold tracking-tight text-zinc-950">
              Order Summary
            </h2>

            {/* Delivery Option */}
            <div className="mt-4 space-y-2">
              <p className="flex items-center gap-1.5 text-xs font-bold text-zinc-700">
                <Truck className="size-3.5 text-sky-600" />
                Delivery Method
              </p>
              <div className="space-y-1.5">
                {DELIVERY_OPTIONS.map((opt) => {
                  const fee = computeDeliveryFee(opt.id, subtotal);
                  return (
                    <label
                      key={opt.id}
                      className={cn(
                        "flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition-colors",
                        deliveryMethod === opt.id
                          ? "border-sky-300 bg-white shadow-2xs"
                          : "border-zinc-200/80 bg-white/60 hover:bg-white"
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="cart-delivery"
                          checked={deliveryMethod === opt.id}
                          onChange={() => setDeliveryMethod(opt.id)}
                          className="size-3.5 accent-sky-600"
                        />
                        <span>
                          <span className="block font-semibold text-zinc-900">
                            {opt.label}
                          </span>
                          <span className="text-[10.5px] text-zinc-500">
                            {opt.eta}
                          </span>
                        </span>
                      </span>
                      <span className="font-bold text-emerald-600 tabular-nums">
                        {fee === 0 ? "Free" : `৳${fee}`}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Promo Code */}
            <div className="mt-4">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-zinc-700">
                <Tag className="size-3.5 text-sky-600" />
                Promo Code
              </p>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="ELECTRO5 or SAVE1000"
                  className="h-9 rounded-full border-zinc-200 bg-white px-3.5 text-xs"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleApplyCoupon}
                  className="h-9 shrink-0 rounded-full border-zinc-300 bg-white px-4 text-xs font-semibold"
                >
                  Apply
                </Button>
              </div>
              {couponError && (
                <p className="mt-1 text-[11px] font-medium text-rose-600">
                  {couponError}
                </p>
              )}
              {appliedCoupon && couponDiscount > 0 && (
                <p className="mt-1 text-[11px] font-semibold text-emerald-700">
                  Applied {appliedCoupon}: -৳
                  {couponDiscount.toLocaleString("en-US")}
                </p>
              )}
            </div>

            {/* Totals Breakdown */}
            <div className="mt-5 space-y-2 border-t border-zinc-200/80 pt-4 text-xs sm:text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-semibold text-zinc-950 tabular-nums">
                  ৳{Math.round(subtotal).toLocaleString("en-US")}
                </span>
              </div>
              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Product Discount Savings</span>
                  <span className="font-semibold tabular-nums">
                    -৳{Math.round(totalSavings).toLocaleString("en-US")}
                  </span>
                </div>
              )}
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Promo ({appliedCoupon})</span>
                  <span className="font-semibold tabular-nums">
                    -৳{couponDiscount.toLocaleString("en-US")}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Delivery Charge</span>
                <span className="font-semibold text-zinc-950 tabular-nums">
                  {deliveryFee === 0 ? "Free" : `৳${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-zinc-200 pt-3 text-base font-extrabold text-zinc-950">
                <span>Total Payable</span>
                <span className="text-emerald-600 tabular-nums">
                  ৳{Math.round(grandTotal).toLocaleString("en-US")}
                </span>
              </div>
              <p className="text-right text-[11px] font-semibold text-sky-700 tabular-nums">
                Or 0% EMI from ৳{monthlyEmi.toLocaleString("en-US")}/month (12 mo)
              </p>
            </div>

            <Link
              href={checkoutHref}
              className={cn(
                buttonVariants({ variant: "default" }),
                "mt-5 h-11 w-full rounded-full bg-zinc-950 text-sm font-bold text-white shadow-sm hover:bg-zinc-800"
              )}
            >
              Proceed to Checkout
              <ArrowRight className="size-4" />
            </Link>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-zinc-500">
              <ShieldCheck className="size-3.5 text-emerald-600" />
              Official Warranty &amp; Secure Checkout
            </p>
          </aside>
        </div>
      ) : (
        /* Empty Cart State */
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-14 text-center sm:py-20">
          <div className="flex size-16 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-600 shadow-xs">
            <ShoppingBag className="size-7" />
          </div>
          <h2 className="mt-5 text-lg font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
            Your cart is empty
          </h2>
          <p className="mt-2 max-w-md text-xs leading-relaxed text-zinc-600 sm:text-sm">
            Add Smart TVs, GREE Inverter ACs, Washing Machines, or Portable Equipment to your cart to proceed to checkout.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 rounded-full bg-zinc-950 px-6 text-xs font-semibold text-white hover:bg-zinc-800 sm:text-sm"
              )}
            >
              Explore All Products
            </Link>
            <Link
              href="/wishlist"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 rounded-full border-zinc-200 bg-white px-6 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 sm:text-sm"
              )}
            >
              View Wishlist
            </Link>
          </div>
        </div>
      )}

      {/* Quick Add Showroom Picks */}
      {quickAddProducts.length > 0 && (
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
              href="/products"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-9 rounded-full border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-900 hover:bg-zinc-100"
              )}
            >
              Browse All
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
            {quickAddProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
