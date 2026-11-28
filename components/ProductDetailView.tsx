"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Building2,
  Calculator,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronRight,
  Copy,
  Gift,
  Heart,
  Layers,
  MapPin,
  Minus,
  PackageCheck,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  Wrench,
} from "lucide-react";

import { useCart } from "@/components/CartProvider";
import ProductCard from "@/components/ProductCard";
import { useWishlist } from "@/components/WishlistProvider";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getCatalogPrice, type CatalogProduct } from "@/lib/catalog-data";
import {
  DETAIL_TABS,
  type DetailTabId,
  type ProductDetailData,
} from "@/lib/product-detail-data";
import { cn } from "@/lib/utils";

interface ProductDetailViewProps {
  product: CatalogProduct;
  detail: ProductDetailData;
  relatedProducts: CatalogProduct[];
}

const EMI_TENURES = [3, 6, 9, 12, 18, 24] as const;

const PARTNER_BANKS = [
  "BRAC Bank",
  "City Bank (Amex)",
  "Eastern Bank (EBL)",
  "Dutch-Bangla Bank",
  "Prime Bank",
  "Standard Chartered",
  "Islami Bank",
  "Mutual Trust Bank",
  "HSBC Bangladesh",
  "Southeast Bank",
  "Bank Asia",
  "UCB",
];

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

export default function ProductDetailView({
  product,
  detail,
  relatedProducts,
}: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart, getItemQuantity, totalItems, subtotal } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);
  const inCartQty = getItemQuantity(product.id);

  const [selectedImage, setSelectedImage] = useState(
    detail.galleryImages[0] ?? product.image
  );
  const [activeTab, setActiveTab] = useState<DetailTabId>("details");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [lastAddedQty, setLastAddedQty] = useState(1);
  const [buyNowFeedback, setBuyNowFeedback] = useState(false);
  const [compared, setCompared] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const [emiModalOpen, setEmiModalOpen] = useState(false);
  const [calcModalOpen, setCalcModalOpen] = useState(false);
  const [calcDownPercent, setCalcDownPercent] = useState(0);
  const [calcMonths, setCalcMonths] = useState<number>(12);

  const activePrice = getCatalogPrice(product);
  const retailNum = Number.parseFloat(product.retail_price);
  const showDiscount =
    product.has_discount &&
    !Number.isNaN(retailNum) &&
    activePrice < retailNum;
  const isAvailable = product.in_stock && product.stock_availability;
  const baseMonthlyEmi = Math.round(activePrice / 12);

  const reviewMeta =
    product.review && typeof product.review === "object"
      ? {
          rating: product.review.rating ?? 4.8,
          count: product.review.count ?? 0,
        }
      : typeof product.review === "number"
        ? { rating: product.review, count: null }
        : null;

  const downPaymentAmount = Math.round((activePrice * calcDownPercent) / 100);
  const financedAmount = Math.max(0, activePrice - downPaymentAmount);
  const calculatedMonthly = Math.round(financedAmount / calcMonths);

  const handleAddToCart = () => {
    if (!isAvailable) return;
    addToCart(product, quantity);
    setLastAddedQty(quantity);
    setAddedToCart(true);
    setToastOpen(true);

    if (addedTimerRef.current) clearTimeout(addedTimerRef.current);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);

    addedTimerRef.current = setTimeout(() => setAddedToCart(false), 18000);
    toastTimerRef.current = setTimeout(() => setToastOpen(false), 45000);
  };

  const handleBuyNow = () => {
    if (!isAvailable) return;
    addToCart(product, quantity);
    setBuyNowFeedback(true);
    router.push("/checkout");
  };

  const handleCopyShareLink = async () => {
    try {
      if (typeof window !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 18000);
      }
    } catch {
      // Ignore clipboard failures in restricted browsers
    }
  };

  const scrollToDetailsTab = () => {
    setActiveTab("details");
    const el = document.getElementById("product-detail-tabs");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <div className="container mx-auto px-3 pt-4 pb-12 sm:px-6 sm:pt-6 lg:px-8">
        {/* Top Breadcrumb + Share Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 pb-3.5 text-xs text-zinc-500">
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 flex-wrap items-center gap-1.5"
          >
            <Link href="/" className="font-medium hover:text-zinc-950">
              Home
            </Link>
            <ChevronRight className="size-3.5 shrink-0 text-zinc-400" />
            <Link
              href={`/products?category=${product.category}`}
              className="font-medium hover:text-zinc-950"
            >
              {detail.categoryLabel}
            </Link>
            <ChevronRight className="size-3.5 shrink-0 text-zinc-400" />
            <Link
              href={`/products?brand=${encodeURIComponent(product.brand)}`}
              className="font-medium hover:text-zinc-950"
            >
              {product.brand}
            </Link>
            <ChevronRight className="size-3.5 shrink-0 text-zinc-400" />
            <span className="max-w-[220px] truncate font-semibold text-zinc-900 sm:max-w-xs">
              {product.name}
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium text-zinc-500">Share:</span>
            <button
              type="button"
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            >
              {copiedLink ? (
                <>
                  <Check className="size-3 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>

        {/* Product Top Hero Section */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Product Image Gallery */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-zinc-200/90 bg-zinc-50/70 sm:aspect-square">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                unoptimized={isRemoteImage(selectedImage)}
                className="object-contain p-5 transition-transform duration-500 hover:scale-105 sm:p-8"
              />

              {/* Badges Overlay */}
              <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
                {showDiscount && product.discount_price && (
                  <Badge className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    Save {product.discount_price}
                  </Badge>
                )}
                {product.is_bogo && (
                  <Badge className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                    <Gift className="size-3" />
                    Buy {product.bogo_buy_quantity ?? 1} Get{" "}
                    {product.bogo_get_quantity ?? 1}
                  </Badge>
                )}
                {product.is_combo && product.combo_items_count && (
                  <Badge className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700">
                    <Layers className="size-3" />
                    Combo ({product.combo_items_count})
                  </Badge>
                )}
              </div>
            </div>

            {/* Thumbnail Strip */}
            {detail.galleryImages.length > 1 && (
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                {detail.galleryImages.map((imgSrc, idx) => {
                  const isActive = imgSrc === selectedImage;
                  return (
                    <button
                      key={`${imgSrc}-${idx}`}
                      type="button"
                      onClick={() => setSelectedImage(imgSrc)}
                      aria-label={`View gallery image ${idx + 1}`}
                      className={cn(
                        "relative size-16 overflow-hidden rounded-xl border bg-zinc-50 transition-all sm:size-20",
                        isActive
                          ? "border-sky-500 ring-2 ring-sky-200"
                          : "border-zinc-200 hover:border-zinc-400"
                      )}
                    >
                      <Image
                        src={imgSrc}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        fill
                        sizes="80px"
                        unoptimized={isRemoteImage(imgSrc)}
                        className="object-contain p-1.5"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Title, Price, EMI Tools & Purchase Controls */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge
                  variant="secondary"
                  className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-sky-700 uppercase"
                >
                  {product.brand}
                </Badge>
                <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                  SKU: {product.sku}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    isAvailable
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-rose-50 text-rose-600"
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 rounded-full",
                      isAvailable ? "bg-emerald-500" : "bg-rose-500"
                    )}
                  />
                  {isAvailable
                    ? product.stock_qty !== null
                      ? `${product.stock_qty} in stock`
                      : "In Stock"
                    : "Out of Stock"}
                </span>
              </div>

              <h1 className="mt-2.5 text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl lg:text-3xl">
                {product.name}
              </h1>

              {/* Rating & Sold Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600">
                {reviewMeta && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-zinc-900">
                    <Star className="size-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{reviewMeta.rating.toFixed(1)}</span>
                    {reviewMeta.count !== null && (
                      <span className="text-zinc-500">
                        ({reviewMeta.count} reviews)
                      </span>
                    )}
                  </span>
                )}
                {product.sold_amount !== null && product.sold_amount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">
                    <PackageCheck className="size-3.5 text-sky-600" />
                    {product.sold_amount} sold
                  </span>
                )}
                <span className="inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5">
                  <ShieldCheck className="size-3.5 text-emerald-600" />
                  {detail.warranty.badge}
                </span>
              </div>

              {/* Compact Spec Highlights */}
              <div className="mt-4 space-y-1 text-xs text-zinc-600 sm:text-sm">
                {detail.shortSpecs.map((spec) => (
                  <p key={spec.label}>
                    <span className="font-semibold text-zinc-800">
                      {spec.label}:
                    </span>{" "}
                    {spec.value}
                  </p>
                ))}
                <button
                  type="button"
                  onClick={scrollToDetailsTab}
                  className="mt-1.5 inline-block text-xs font-semibold text-sky-600 underline underline-offset-4 hover:text-sky-700"
                >
                  View more details
                </button>
              </div>

              {/* Pricing & 1-Year EMI */}
              <div className="mt-5 rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-2xl font-black tracking-tight text-emerald-600 tabular-nums sm:text-3xl">
                    ৳{Math.round(activePrice).toLocaleString("en-US")}
                  </span>
                  {showDiscount && (
                    <span className="text-sm font-medium text-zinc-400 line-through tabular-nums">
                      ৳{Math.round(retailNum).toLocaleString("en-US")}
                    </span>
                  )}
                  {showDiscount && product.discount_price && (
                    <Badge className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      Save {product.discount_price}
                    </Badge>
                  )}
                </div>

                <p className="mt-1 text-xs font-semibold text-sky-700 tabular-nums sm:text-sm">
                  EMI Start from ৳{baseMonthlyEmi.toLocaleString("en-US")}/month
                  <span className="ml-1.5 font-normal text-zinc-500">
                    (12-month 0% EMI)
                  </span>
                </p>

                {/* EMI Installment & EMI Calculator Buttons */}
                <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setEmiModalOpen(true)}
                    className="h-9 rounded-xl border-zinc-900 bg-white px-4 text-xs font-semibold text-zinc-950 hover:bg-zinc-950 hover:text-white"
                  >
                    <CalendarClock className="size-3.5" />
                    EMI Installment
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCalcModalOpen(true)}
                    className="h-9 rounded-xl border-zinc-900 bg-white px-4 text-xs font-semibold text-zinc-950 hover:bg-zinc-950 hover:text-white"
                  >
                    <Calculator className="size-3.5" />
                    EMI Calculator
                  </Button>

                  <span className="text-[11px] font-medium text-zinc-500 sm:text-xs">
                    EMI Available from 30+ Banks
                  </span>
                </div>
              </div>

              {/* Quantity & Primary Actions */}
              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <div className="inline-flex h-10 items-center rounded-full border border-zinc-300 bg-white px-1.5">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex size-7 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span className="min-w-8 text-center text-sm font-bold text-zinc-950 tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() =>
                      setQuantity((q) =>
                        product.stock_qty ? Math.min(product.stock_qty, q + 1) : q + 1
                      )
                    }
                    className="flex size-7 items-center justify-center rounded-full text-zinc-700 hover:bg-zinc-100"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>

                <Button
                  type="button"
                  disabled={!isAvailable}
                  onClick={handleBuyNow}
                  className="h-10 rounded-full bg-rose-600 px-6 text-xs font-bold text-white shadow-sm hover:bg-rose-700 sm:text-sm"
                >
                  <ShoppingBag className="size-4" />
                  {buyNowFeedback ? "Proceeding..." : "Buy Now"}
                </Button>

                <Button
                  type="button"
                  disabled={!isAvailable}
                  onClick={handleAddToCart}
                  className={cn(
                    "h-10 rounded-full px-6 text-xs font-bold text-white shadow-sm sm:text-sm",
                    addedToCart
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-sky-600 hover:bg-sky-700"
                  )}
                >
                  {addedToCart ? (
                    <>
                      <Check className="size-4" />
                      Added ({lastAddedQty})
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="size-4" />
                      {inCartQty > 0
                        ? `Add More (${inCartQty} in Cart)`
                        : "Add to Cart"}
                    </>
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  onClick={() => toggleWishlist(product)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Add to wishlist"
                  }
                  aria-pressed={wishlisted}
                  className={cn(
                    "size-10 rounded-full border-sky-200 bg-white text-sky-600 hover:border-sky-300 hover:bg-sky-50",
                    wishlisted &&
                      "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
                  )}
                >
                  <Heart className={cn("size-4", wishlisted && "fill-current")} />
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="icon-lg"
                  onClick={() => setCompared((prev) => !prev)}
                  aria-label={compared ? "Remove from compare" : "Add to compare"}
                  aria-pressed={compared}
                  className={cn(
                    "size-10 rounded-full border-sky-200 bg-white text-sky-600 hover:border-sky-300 hover:bg-sky-50",
                    compared &&
                      "border-sky-500 bg-sky-600 text-white hover:bg-sky-700"
                  )}
                >
                  <ArrowLeftRight className="size-4" />
                </Button>
              </div>

              {/* Live In-Cart Confirmation Banner */}
              {inCartQty > 0 && (
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/80 px-4 py-3 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 text-emerald-900">
                    <CheckCircle2 className="size-4 shrink-0 text-emerald-600" />
                    <span>
                      <span className="font-bold">{inCartQty}</span>{" "}
                      {inCartQty === 1 ? "unit" : "units"} in your cart (Total
                      cart:{" "}
                      <span className="font-bold tabular-nums">
                        {totalItems} items • ৳
                        {Math.round(subtotal).toLocaleString("en-US")}
                      </span>
                      )
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href="/cart"
                      className={cn(
                        buttonVariants({ variant: "outline" }),
                        "h-8 rounded-full border-emerald-300 bg-white px-3.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                      )}
                    >
                      View Cart
                    </Link>
                    <Link
                      href="/checkout"
                      className={cn(
                        buttonVariants({ variant: "default" }),
                        "h-8 rounded-full bg-emerald-600 px-3.5 text-xs font-bold text-white hover:bg-emerald-700"
                      )}
                    >
                      Checkout
                      <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 6 Pill Tabs Section */}
        <section
          id="product-detail-tabs"
          aria-label="Product information tabs"
          className="mt-12 scroll-mt-24 border-t border-zinc-200/80 pt-8"
        >
          {/* Centered Pill Tabs */}
          <div className="no-scrollbar flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:justify-center">
            {DETAIL_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "h-9 shrink-0 rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-all sm:px-5 sm:text-sm",
                    isActive
                      ? "border-zinc-950 bg-zinc-950 text-white shadow-xs"
                      : "border-zinc-300 bg-white text-zinc-800 hover:border-zinc-900 hover:bg-zinc-50"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Tab Panel */}
          <div className="mx-auto mt-6 max-w-4xl rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-xs sm:p-8">
            {activeTab === "details" && (
              <div className="space-y-6">
                <div className="border-b border-zinc-200 pb-4">
                  <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                    Details
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-700 sm:text-sm">
                    {detail.details.overview}
                  </p>
                  <p className="mt-3 text-xs font-bold text-zinc-900 sm:text-sm">
                    {detail.details.seriesTitle}
                  </p>
                </div>

                <div className="space-y-5">
                  {detail.details.sections.map((section) => (
                    <div key={section.title} className="space-y-2">
                      <h3 className="flex items-center gap-2 text-sm font-extrabold text-zinc-950 sm:text-base">
                        <Sparkles className="size-4 text-sky-600" />
                        {section.title}
                      </h3>
                      {section.description && (
                        <p className="text-xs leading-relaxed text-zinc-600 sm:text-sm">
                          {section.description}
                        </p>
                      )}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul className="list-disc space-y-1.5 pl-5 text-xs text-zinc-700 sm:text-sm">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "functionalities" && (
              <div>
                <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                  Functionalities &amp; Smart Capabilities
                </h2>
                <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
                  Built-in modes, protection layers, and everyday conveniences engineered into {product.name}.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {detail.functionalities.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-zinc-950">
                          {item.title}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="rounded-full border border-sky-200 bg-sky-50 px-2 py-0.5 text-[10.5px] font-semibold text-sky-700"
                        >
                          {item.badge}
                        </Badge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "specification" && (
              <div className="space-y-6">
                <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                  Technical Specifications
                </h2>

                {detail.specifications.map((group) => (
                  <div
                    key={group.group}
                    className="overflow-hidden rounded-2xl border border-zinc-200/90"
                  >
                    <div className="border-b border-zinc-200/80 bg-zinc-50 px-4 py-2.5 text-xs font-extrabold tracking-wide text-zinc-800 uppercase">
                      {group.group}
                    </div>
                    <dl className="divide-y divide-zinc-200/70">
                      {group.rows.map((row) => (
                        <div
                          key={row.label}
                          className="grid grid-cols-1 gap-1 px-4 py-2.5 text-xs sm:grid-cols-12 sm:gap-4 sm:text-sm"
                        >
                          <dt className="font-semibold text-zinc-500 sm:col-span-4">
                            {row.label}
                          </dt>
                          <dd className="font-medium text-zinc-950 sm:col-span-8">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "delivery" && (
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Truck className="size-5 text-sky-600" />
                  <h2 className="text-lg font-extrabold text-zinc-950 sm:text-xl">
                    Delivery &amp; Showroom Pickup
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {detail.delivery.highlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-sky-100 bg-sky-50/50 p-4"
                    >
                      <h3 className="text-xs font-extrabold text-zinc-950 sm:text-sm">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                        {item.subtitle}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-200/90">
                  <div className="border-b border-zinc-200/80 bg-zinc-50 px-4 py-2.5 text-xs font-extrabold tracking-wide text-zinc-800 uppercase">
                    Delivery Zones &amp; Timelines
                  </div>
                  <div className="divide-y divide-zinc-200/70">
                    {detail.delivery.zones.map((zone) => (
                      <div
                        key={zone.area}
                        className="grid grid-cols-1 gap-1.5 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-3 sm:text-sm"
                      >
                        <div className="font-bold text-zinc-950 sm:col-span-4">
                          {zone.area}
                        </div>
                        <div className="font-semibold text-sky-700 sm:col-span-3">
                          {zone.eta}
                        </div>
                        <div className="font-bold text-emerald-600 sm:col-span-2">
                          {zone.fee}
                        </div>
                        <div className="text-xs text-zinc-600 sm:col-span-3">
                          {zone.notes}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-2.5 flex items-center gap-1.5 text-sm font-bold text-zinc-950">
                    <MapPin className="size-4 text-sky-600" />
                    Showroom Express Pickup Hubs
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {detail.delivery.pickupShowrooms.map((store) => (
                      <div
                        key={store.name}
                        className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3.5 text-xs"
                      >
                        <p className="font-bold text-zinc-950">{store.name}</p>
                        <p className="mt-1 text-zinc-600">{store.address}</p>
                        <p className="mt-1 font-semibold text-sky-700">
                          {store.hours}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "warranty" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
                  <div>
                    <Badge className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-700">
                      {detail.warranty.badge}
                    </Badge>
                    <h2 className="mt-2 text-lg font-extrabold text-zinc-950 sm:text-xl">
                      {detail.warranty.headline}
                    </h2>
                  </div>

                  <div className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-xs">
                    <p className="font-semibold text-zinc-500">
                      Service Helpline
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 font-extrabold text-zinc-950">
                      <Phone className="size-3.5 text-sky-600" />
                      {detail.warranty.helpline}
                    </p>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-zinc-200/90">
                  <div className="divide-y divide-zinc-200/70">
                    {detail.warranty.coverage.map((row) => (
                      <div
                        key={row.component}
                        className="grid grid-cols-1 gap-1.5 px-4 py-3 text-xs sm:grid-cols-12 sm:items-center sm:gap-4 sm:text-sm"
                      >
                        <div className="font-bold text-zinc-950 sm:col-span-4">
                          {row.component}
                        </div>
                        <div className="font-bold text-emerald-600 sm:col-span-3">
                          {row.duration}
                        </div>
                        <div className="text-xs text-zinc-600 sm:col-span-5 sm:text-sm">
                          {row.details}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-950">
                    Warranty Terms &amp; Claim Process
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs text-zinc-700 sm:text-sm">
                    {detail.warranty.terms.map((term) => (
                      <li key={term} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                        <span>{term}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeTab === "installation" && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-200 pb-4">
                  <div>
                    <Badge className="rounded-full border border-sky-200 bg-sky-50 px-3 py-0.5 text-xs font-bold text-sky-700">
                      <Wrench className="size-3.5" />
                      {detail.installation.badge}
                    </Badge>
                    <h2 className="mt-2 text-lg font-extrabold text-zinc-950 sm:text-xl">
                      Installation &amp; Setup Guide
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {detail.installation.summary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {detail.installation.steps.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-4"
                    >
                      <span className="inline-flex rounded-full bg-zinc-950 px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Step {item.step}
                      </span>
                      <h3 className="mt-2 text-sm font-bold text-zinc-950">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-950">
                    Site Readiness Checklist
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-xs text-zinc-700 sm:text-sm">
                    {detail.installation.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-sky-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section
            aria-label="Related products"
            className="mt-12 border-t border-zinc-200/80 pt-10"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-lg font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
                Related Products
              </h2>
              <Link
                href={`/products?category=${product.category}`}
                className="text-xs font-semibold text-sky-600 hover:text-sky-700 sm:text-sm"
              >
                View All in {detail.categoryLabel} →
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 xl:gap-5">
              {relatedProducts.map((rel) => (
                <ProductCard key={rel.id} product={rel} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Bottom Purchase Bar */}
      <div className="sticky bottom-0 z-30 border-t border-zinc-200 bg-white/95 backdrop-blur-md shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)]">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-3 px-3 py-2.5 sm:px-6 lg:px-8">
          <div className="flex items-baseline gap-2.5">
            <span className="text-lg font-black text-emerald-600 tabular-nums sm:text-xl">
              ৳{Math.round(activePrice).toLocaleString("en-US")}
            </span>
            <span className="hidden text-xs font-medium text-sky-700 tabular-nums sm:inline">
              EMI from ৳{baseMonthlyEmi.toLocaleString("en-US")}/month
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              disabled={!isAvailable}
              onClick={handleBuyNow}
              className="h-9 rounded-full bg-rose-600 px-4 text-xs font-bold text-white hover:bg-rose-700 sm:h-10 sm:px-6 sm:text-sm"
            >
              {buyNowFeedback ? "Proceeding..." : "Buy Now"}
            </Button>

            <Button
              type="button"
              disabled={!isAvailable}
              onClick={handleAddToCart}
              className={cn(
                "h-9 rounded-full px-4 text-xs font-bold text-white sm:h-10 sm:px-6 sm:text-sm",
                addedToCart
                  ? "bg-emerald-600 hover:bg-emerald-700"
                  : "bg-sky-600 hover:bg-sky-700"
              )}
            >
              {addedToCart ? (
                <>
                  <Check className="size-3.5 sm:size-4" />
                  Added!
                </>
              ) : (
                <>
                  <ShoppingCart className="size-3.5 sm:size-4" />
                  {inCartQty > 0 ? `Add More (${inCartQty})` : "Add to Cart"}
                </>
              )}
            </Button>

            {inCartQty > 0 && (
              <Link
                href="/cart"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "hidden h-9 rounded-full border-zinc-300 bg-white px-4 text-xs font-bold text-zinc-900 hover:bg-zinc-100 sm:inline-flex sm:h-10"
                )}
              >
                View Cart
              </Link>
            )}

            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              onClick={() => toggleWishlist(product)}
              aria-label={
                wishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              className={cn(
                "size-9 rounded-full border-sky-200 bg-white text-sky-600 sm:size-10",
                wishlisted && "border-rose-200 bg-rose-50 text-rose-600"
              )}
            >
              <Heart className={cn("size-4", wishlisted && "fill-current")} />
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Added-to-Cart Toast */}
      {toastOpen && (
        <div
          role="status"
          aria-live="polite"
          className="animate-in fade-in slide-in-from-bottom-3 fixed right-4 bottom-20 z-40 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-emerald-200 bg-white p-4 shadow-2xl shadow-zinc-950/15"
        >
          <div className="flex items-start gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="size-4.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-extrabold text-zinc-950">
                Added {lastAddedQty} × to Cart
              </p>
              <p className="mt-0.5 line-clamp-1 text-xs text-zinc-600">
                {product.name}
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <Link
                  href="/cart"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "h-7.5 rounded-full border-zinc-300 bg-white px-3 text-[11px] font-bold text-zinc-900"
                  )}
                >
                  View Cart ({totalItems})
                </Link>
                <Link
                  href="/checkout"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-7.5 rounded-full bg-zinc-950 px-3 text-[11px] font-bold text-white"
                  )}
                >
                  Checkout
                </Link>
              </div>
            </div>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setToastOpen(false)}
              className="rounded-full p-1 text-xs text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* EMI Installment Plans Modal */}
      <Dialog open={emiModalOpen} onOpenChange={setEmiModalOpen}>
        <DialogContent className="max-w-lg p-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Building2 className="size-5 text-sky-600" />
              0% EMI Installment Plans
            </DialogTitle>
            <DialogDescription>
              Monthly breakdown for {product.name} (৳
              {Math.round(activePrice).toLocaleString("en-US")}).
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 overflow-hidden rounded-2xl border border-zinc-200">
            <div className="grid grid-cols-3 border-b border-zinc-200 bg-zinc-50 px-4 py-2 text-xs font-bold text-zinc-600">
              <span>Tenure</span>
              <span>Interest</span>
              <span className="text-right">Monthly EMI</span>
            </div>
            <div className="divide-y divide-zinc-200/80">
              {EMI_TENURES.map((months) => (
                <div
                  key={months}
                  className={cn(
                    "grid grid-cols-3 px-4 py-2.5 text-xs sm:text-sm",
                    months === 12 && "bg-sky-50/70 font-bold"
                  )}
                >
                  <span className="text-zinc-900">{months} Months</span>
                  <span className="text-emerald-600">0% APR</span>
                  <span className="text-right font-extrabold text-zinc-950 tabular-nums">
                    ৳{Math.round(activePrice / months).toLocaleString("en-US")}/mo
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-bold text-zinc-700">
              Supported Partner Banks (30+ Banks Nationwide)
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {PARTNER_BANKS.map((bank) => (
                <Badge
                  key={bank}
                  variant="secondary"
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700"
                >
                  {bank}
                </Badge>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Interactive EMI Calculator Modal */}
      <Dialog open={calcModalOpen} onOpenChange={setCalcModalOpen}>
        <DialogContent className="max-w-md p-6">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Calculator className="size-5 text-sky-600" />
              EMI Calculator
            </DialogTitle>
            <DialogDescription>
              Customize your down payment and tenure to estimate monthly payments.
            </DialogDescription>
          </DialogHeader>

          <div className="mt-4 space-y-4">
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-zinc-700">
                <span>Down Payment ({calcDownPercent}%)</span>
                <span className="font-bold text-zinc-950 tabular-nums">
                  ৳{downPaymentAmount.toLocaleString("en-US")}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={5}
                value={calcDownPercent}
                onChange={(e) => setCalcDownPercent(Number(e.target.value))}
                className="mt-2 w-full accent-sky-600"
              />
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-zinc-700">
                Select Tenure (Months)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {EMI_TENURES.map((months) => (
                  <button
                    key={months}
                    type="button"
                    onClick={() => setCalcMonths(months)}
                    className={cn(
                      "h-9 rounded-xl border text-xs font-bold transition-all",
                      calcMonths === months
                        ? "border-zinc-950 bg-zinc-950 text-white"
                        : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50"
                    )}
                  >
                    {months} Months
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-center">
              <p className="text-xs font-semibold text-sky-700">
                Estimated Monthly Payment ({calcMonths} mo @ 0% EMI)
              </p>
              <p className="mt-1 text-2xl font-black text-zinc-950 tabular-nums">
                ৳{calculatedMonthly.toLocaleString("en-US")}/month
              </p>
              <p className="mt-1 text-[11px] text-zinc-500 tabular-nums">
                Financed Amount: ৳{financedAmount.toLocaleString("en-US")}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
