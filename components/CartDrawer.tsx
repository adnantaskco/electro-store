"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, ShoppingCart, X } from "lucide-react";

import { getProductActivePrice, useCart } from "@/components/CartProvider";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

export default function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const { items, totalItems, subtotal, hydrated, updateQuantity } = useCart();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="flex w-[88vw] max-w-[380px] flex-col gap-0 border-l border-zinc-200 bg-white p-0 shadow-2xl sm:w-full sm:max-w-[400px]"
      >
        {/* Top Black Header Bar */}
        <div className="flex h-12 shrink-0 items-center justify-between bg-black px-3.5 text-white">
          <SheetClose
            aria-label="Close cart sidebar"
            className="inline-flex size-8 items-center justify-center rounded-full text-zinc-200 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="size-4.5" />
          </SheetClose>

          <SheetTitle className="flex items-center gap-2 text-sm font-bold tracking-tight text-white">
            <ShoppingCart className="size-4" />
            <span>
              Cart ({totalItems} {totalItems === 1 ? "Item" : "Items"})
            </span>
          </SheetTitle>

          {/* Right spacer to keep title visually centered */}
          <span className="size-8" aria-hidden="true" />
        </div>
        <SheetDescription className="sr-only">
          Review items in your shopping cart, adjust quantities, or proceed to checkout.
        </SheetDescription>

        {/* Scrollable Cart Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {!hydrated ? (
            <div className="space-y-3">
              <div className="h-20 animate-pulse rounded-xl bg-zinc-100" />
              <div className="h-10 animate-pulse rounded-xl bg-zinc-100" />
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center px-4 text-center">
              <div className="flex size-14 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-400">
                <ShoppingBag className="size-6" />
              </div>
              <p className="mt-4 text-sm font-bold text-zinc-950">
                Your cart is empty
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-500">
                Add GREE ACs, KONKA TVs, refrigerators, or home appliances to get started.
              </p>
              <Link
                href="/products"
                onClick={() => onOpenChange(false)}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "mt-5 h-9 rounded-full bg-zinc-950 px-5 text-xs font-semibold text-white hover:bg-zinc-800"
                )}
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div>
              <ul className="divide-y divide-zinc-200/80">
                {items.map(({ product, quantity }) => {
                  const unitPrice = getProductActivePrice(product);
                  const imageUrl = product.image || "/products/ac-navy.jpg";

                  return (
                    <li
                      key={product.id}
                      className="flex items-start gap-3 py-3 first:pt-0"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={() => onOpenChange(false)}
                        className="relative size-15 shrink-0 overflow-hidden rounded-lg border border-zinc-200/80 bg-zinc-50"
                      >
                        <Image
                          src={imageUrl}
                          alt={product.name}
                          fill
                          sizes="60px"
                          unoptimized={isRemoteImage(imageUrl)}
                          className="object-contain p-1"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => onOpenChange(false)}
                          className="line-clamp-2 text-[13px] font-medium leading-snug text-zinc-900 transition-colors hover:text-sky-700"
                        >
                          {product.name}
                        </Link>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <span className="text-[13px] font-semibold text-emerald-600 tabular-nums">
                            {quantity}X ৳
                            {Math.round(unitPrice).toLocaleString("en-US")}
                          </span>

                          {/* Quantity Pill Stepper */}
                          <div className="inline-flex h-7 items-center rounded-full bg-[#0071CE] text-white shadow-2xs">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label={
                                quantity === 1
                                  ? `Remove ${product.name} from cart`
                                  : `Decrease quantity of ${product.name}`
                              }
                              className="inline-flex h-full w-7 items-center justify-center rounded-l-full transition-colors hover:bg-black/15"
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="min-w-6 px-1 text-center text-xs font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label={`Increase quantity of ${product.name}`}
                              className="inline-flex h-full w-7 items-center justify-center rounded-r-full transition-colors hover:bg-black/15"
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {/* Sub-total row */}
              <div className="mt-1 flex items-center justify-between border-t border-zinc-200 pt-3 text-[13px]">
                <span className="font-medium text-zinc-700">
                  Sub-total: &Sigma; (Qty x Price)
                </span>
                <span className="text-sm font-bold text-emerald-600 tabular-nums">
                  ৳{Math.round(subtotal).toLocaleString("en-US")}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Pinned Bottom Checkout Footer */}
        {items.length > 0 && (
          <SheetFooter className="border-t border-zinc-100 bg-white px-4 pt-3 pb-4">
            <Link
              href="/checkout"
              onClick={() => onOpenChange(false)}
              className="flex h-11 w-full items-center justify-center gap-2.5 rounded-full bg-red-600 px-5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-red-700"
            >
              <ShoppingCart className="size-4.5" />
              <span>Continue Checkout</span>
            </Link>
            <Link
              href="/cart"
              onClick={() => onOpenChange(false)}
              className="mt-1 text-center text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950"
            >
              View Full Cart
            </Link>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
