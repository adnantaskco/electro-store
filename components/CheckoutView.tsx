"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";

import { useAuth } from "@/components/AuthProvider";
import {
  getProductActivePrice,
  useCart,
  type CartItem,
} from "@/components/CartProvider";
import {
  computeCouponDiscount,
  computeDeliveryFee,
  type DeliveryMethodId,
} from "@/components/CartView";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { buildLocalTrackedOrder, saveLocalOrder } from "@/lib/orders-data";
import { cn } from "@/lib/utils";

type PaymentMethodId = "cod" | "emi" | "mfs" | "card";

const PAYMENT_OPTIONS: {
  id: PaymentMethodId;
  label: string;
  subtitle: string;
  icon: typeof Wallet;
}[] = [
  {
    id: "cod",
    label: "Cash on Delivery",
    subtitle: "Pay after open-box inspection",
    icon: Wallet,
  },
  {
    id: "emi",
    label: "0% EMI Card Installment",
    subtitle: "12-month 0% EMI across 30+ banks",
    icon: CreditCard,
  },
  {
    id: "mfs",
    label: "bKash / Nagad",
    subtitle: "Instant mobile banking payment",
    icon: Smartphone,
  },
  {
    id: "card",
    label: "Debit / Credit Card",
    subtitle: "Visa, Mastercard & Amex",
    icon: CreditCard,
  },
];

const CITIES = [
  "Dhaka Metro",
  "Dhaka Suburbs",
  "Chattogram",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Other District",
];

interface PlacedOrderSnapshot {
  orderId: string;
  customerName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  deliveryMethod: DeliveryMethodId;
  paymentMethod: PaymentMethodId;
  items: CartItem[];
  subtotal: number;
  couponCode: string;
  couponDiscount: number;
  deliveryFee: number;
  grandTotal: number;
}

function createOrderId(): string {
  return `EM-${String(Date.now()).slice(-6)}`;
}

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

export default function CheckoutView() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { items, totalItems, subtotal, hydrated, clearCart } = useCart();

  const initialDelivery = searchParams.get("delivery") as DeliveryMethodId | null;
  const initialCoupon = searchParams.get("coupon") ?? "";

  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethodId>(
    initialDelivery === "outside" || initialDelivery === "pickup"
      ? initialDelivery
      : "dhaka"
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>("cod");

  const [fullName, setFullName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(
    user?.phoneOrEmail && !user.phoneOrEmail.includes("@")
      ? user.phoneOrEmail
      : ""
  );
  const [email, setEmail] = useState(
    user?.phoneOrEmail && user.phoneOrEmail.includes("@")
      ? user.phoneOrEmail
      : ""
  );
  const [city, setCity] = useState("Dhaka Metro");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrderSnapshot | null>(
    null
  );

  const deliveryFee = computeDeliveryFee(deliveryMethod, subtotal);
  const couponDiscount = computeCouponDiscount(initialCoupon, subtotal);
  const grandTotal = Math.max(0, subtotal - couponDiscount + deliveryFee);
  const monthlyEmi = Math.round(grandTotal / 12);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (items.length === 0) return;

    if (fullName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (phone.trim().length < 8) {
      setFormError("Please enter a valid contact phone number.");
      return;
    }
    if (deliveryMethod !== "pickup" && address.trim().length < 5) {
      setFormError("Please enter your full street delivery address.");
      return;
    }

    setFormError(null);
    const snapshot: PlacedOrderSnapshot = {
      orderId: createOrderId(),
      customerName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      city,
      address:
        deliveryMethod === "pickup"
          ? "Showroom Pickup (Banani / Dhanmondi / Uttara)"
          : address.trim(),
      deliveryMethod,
      paymentMethod,
      items: [...items],
      subtotal,
      couponCode: initialCoupon.toUpperCase(),
      couponDiscount,
      deliveryFee,
      grandTotal,
    };

    saveLocalOrder(buildLocalTrackedOrder(snapshot));
    clearCart();
    setPlacedOrder(snapshot);
  };

  if (placedOrder) {
    const paymentLabel =
      PAYMENT_OPTIONS.find((p) => p.id === placedOrder.paymentMethod)?.label ??
      "Cash on Delivery";

    return (
      <div className="container mx-auto max-w-3xl px-3 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="rounded-3xl border border-emerald-200 bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="size-8" />
          </div>

          <Badge className="mt-4 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-xs font-bold text-emerald-700">
            Order Confirmed
          </Badge>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            Thank you, {placedOrder.customerName}!
          </h1>
          <p className="mt-2 text-xs text-zinc-600 sm:text-sm">
            Your order <span className="font-bold text-zinc-950">{placedOrder.orderId}</span> has been placed. Our showroom dispatch team will contact you at{" "}
            <span className="font-semibold text-zinc-950">{placedOrder.phone}</span>.
          </p>

          <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 text-left text-xs sm:p-5 sm:text-sm">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-semibold text-zinc-400 uppercase">
                  Delivery Destination
                </p>
                <p className="mt-0.5 font-semibold text-zinc-950">
                  {placedOrder.address}
                </p>
                <p className="text-zinc-600">{placedOrder.city}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-zinc-400 uppercase">
                  Payment &amp; Total
                </p>
                <p className="mt-0.5 font-semibold text-zinc-950">
                  {paymentLabel}
                </p>
                <p className="font-extrabold text-emerald-600 tabular-nums">
                  ৳{Math.round(placedOrder.grandTotal).toLocaleString("en-US")}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 border-t border-zinc-200 pt-3">
              {placedOrder.items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="truncate text-zinc-700">
                    {product.name} × {quantity}
                  </span>
                  <span className="shrink-0 font-bold text-zinc-950 tabular-nums">
                    ৳
                    {Math.round(
                      getProductActivePrice(product) * quantity
                    ).toLocaleString("en-US")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/track-order?orderId=${encodeURIComponent(placedOrder.orderId)}`}
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 rounded-full bg-emerald-600 px-6 text-xs font-semibold text-white hover:bg-emerald-700 sm:text-sm"
              )}
            >
              <Truck className="size-4" />
              Track This Order
            </Link>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 rounded-full bg-zinc-950 px-6 text-xs font-semibold text-white hover:bg-zinc-800 sm:text-sm"
              )}
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 rounded-full border-zinc-200 bg-white px-6 text-xs font-semibold text-zinc-900 hover:bg-zinc-100 sm:text-sm"
              )}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 pb-5">
        <div>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 sm:text-sm"
          >
            <ArrowLeft className="size-3.5" />
            Back to Cart
          </Link>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            Checkout
          </h1>
          <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
            Complete your delivery address and payment preference to confirm your order.
          </p>
        </div>

        <Badge
          variant="secondary"
          className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
        >
          <ShieldCheck className="size-3.5" />
          Official Electro-Mart Checkout
        </Badge>
      </div>

      {!hydrated ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="h-96 animate-pulse rounded-3xl bg-zinc-100 lg:col-span-7" />
          <div className="h-80 animate-pulse rounded-3xl bg-zinc-100 lg:col-span-5" />
        </div>
      ) : items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-zinc-50/60 px-6 py-16 text-center">
          <div className="flex size-16 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-600">
            <ShoppingBag className="size-7" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-zinc-950 sm:text-2xl">
            No items in your cart
          </h2>
          <p className="mt-1.5 max-w-md text-xs text-zinc-600 sm:text-sm">
            Add products to your cart before checking out.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 rounded-full bg-zinc-950 px-6 text-xs font-semibold text-white hover:bg-zinc-800"
              )}
            >
              Browse Products
            </Link>
            <Link
              href="/cart"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 rounded-full border-zinc-200 bg-white px-6 text-xs font-semibold text-zinc-900"
              )}
            >
              Go to Cart
            </Link>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8"
        >
          {/* Left: Shipping & Payment Form */}
          <div className="space-y-6 lg:col-span-7">
            {/* Customer & Address */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-zinc-950 sm:text-lg">
                <MapPin className="size-4 text-sky-600" />
                Customer &amp; Delivery Details
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-name"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Full Name *
                  </label>
                  <Input
                    id="checkout-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 text-sm focus-visible:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-phone"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Phone Number *
                  </label>
                  <Input
                    id="checkout-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01700-000000"
                    className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 text-sm focus-visible:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-email"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Email Address (Optional)
                  </label>
                  <Input
                    id="checkout-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 text-sm focus-visible:bg-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-city"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    City / Region
                  </label>
                  <select
                    id="checkout-city"
                    value={city}
                    onChange={(e) => {
                      const nextCity = e.target.value;
                      setCity(nextCity);
                      if (
                        nextCity !== "Dhaka Metro" &&
                        deliveryMethod === "dhaka"
                      ) {
                        setDeliveryMethod("outside");
                      } else if (
                        nextCity === "Dhaka Metro" &&
                        deliveryMethod === "outside"
                      ) {
                        setDeliveryMethod("dhaka");
                      }
                    }}
                    className="h-10 w-full rounded-xl border border-zinc-200 bg-zinc-50/70 px-3 text-sm text-zinc-950 outline-none focus:border-sky-400 focus:bg-white"
                  >
                    {CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {deliveryMethod !== "pickup" && (
                  <div className="space-y-1.5 sm:col-span-2">
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-zinc-700"
                    >
                      Street Address &amp; Area *
                    </label>
                    <Input
                      id="checkout-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House, Road, Block, Sector / Area"
                      className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 text-sm focus-visible:bg-white"
                    />
                  </div>
                )}

                <div className="space-y-1.5 sm:col-span-2">
                  <label
                    htmlFor="checkout-notes"
                    className="block text-xs font-semibold text-zinc-700"
                  >
                    Order or Installation Note (Optional)
                  </label>
                  <Input
                    id="checkout-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred delivery window or AC installation request..."
                    className="h-10 rounded-xl border-zinc-200 bg-zinc-50/70 text-sm focus-visible:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Method */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-zinc-950 sm:text-lg">
                <Truck className="size-4 text-sky-600" />
                Delivery Method
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  {
                    id: "dhaka" as DeliveryMethodId,
                    title: "Dhaka Express",
                    desc: "Same day / 24h",
                  },
                  {
                    id: "outside" as DeliveryMethodId,
                    title: "Nationwide Courier",
                    desc: "48–72 hours",
                  },
                  {
                    id: "pickup" as DeliveryMethodId,
                    title: "Showroom Pickup",
                    desc: "Banani / Dhanmondi",
                  },
                ].map((opt) => {
                  const fee = computeDeliveryFee(opt.id, subtotal);
                  const active = deliveryMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeliveryMethod(opt.id)}
                      className={cn(
                        "rounded-2xl border p-3.5 text-left transition-all",
                        active
                          ? "border-sky-500 bg-sky-50/60 ring-1 ring-sky-200"
                          : "border-zinc-200 bg-white hover:bg-zinc-50"
                      )}
                    >
                      <p className="text-xs font-bold text-zinc-950">
                        {opt.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500">
                        {opt.desc}
                      </p>
                      <p className="mt-1.5 text-xs font-extrabold text-emerald-600">
                        {fee === 0 ? "Free" : `৳${fee}`}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-3xl border border-zinc-200/90 bg-white p-5 sm:p-6">
              <h2 className="flex items-center gap-2 text-base font-extrabold text-zinc-950 sm:text-lg">
                <CreditCard className="size-4 text-sky-600" />
                Payment Method
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PAYMENT_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={cn(
                        "flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all",
                        active
                          ? "border-sky-500 bg-sky-50/60 ring-1 ring-sky-200"
                          : "border-zinc-200 bg-white hover:bg-zinc-50"
                      )}
                    >
                      <span
                        className={cn(
                          "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border",
                          active
                            ? "border-sky-300 bg-white text-sky-600"
                            : "border-zinc-200 bg-zinc-50 text-zinc-600"
                        )}
                      >
                        <Icon className="size-4" />
                      </span>
                      <span>
                        <span className="block text-xs font-bold text-zinc-950">
                          {opt.label}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-zinc-500">
                          {opt.subtitle}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <aside className="rounded-3xl border border-zinc-200/90 bg-zinc-50/70 p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-5">
            <h2 className="text-lg font-extrabold tracking-tight text-zinc-950">
              Order Summary ({totalItems} {totalItems === 1 ? "item" : "items"})
            </h2>

            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {items.map(({ product, quantity }) => {
                const unitPrice = getProductActivePrice(product);
                const imgSrc = product.image_variants?.medium || product.image;
                return (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white p-2.5"
                  >
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-zinc-50">
                      <Image
                        src={imgSrc}
                        alt={product.name}
                        fill
                        sizes="56px"
                        unoptimized={isRemoteImage(imgSrc)}
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-xs font-bold text-zinc-950">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        Qty: {quantity} × ৳
                        {Math.round(unitPrice).toLocaleString("en-US")}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-extrabold text-zinc-950 tabular-nums">
                      ৳
                      {Math.round(unitPrice * quantity).toLocaleString("en-US")}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 space-y-2 border-t border-zinc-200/80 pt-4 text-xs sm:text-sm">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-semibold text-zinc-950 tabular-nums">
                  ৳{Math.round(subtotal).toLocaleString("en-US")}
                </span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Promo ({initialCoupon.toUpperCase()})</span>
                  <span className="font-semibold tabular-nums">
                    -৳{couponDiscount.toLocaleString("en-US")}
                  </span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Delivery Fee</span>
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
                12-Month 0% EMI: ৳{monthlyEmi.toLocaleString("en-US")}/month
              </p>
            </div>

            {formError && (
              <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                {formError}
              </p>
            )}

            <Button
              type="submit"
              className="mt-5 h-11 w-full rounded-full bg-rose-600 text-sm font-bold text-white shadow-sm hover:bg-rose-700"
            >
              Place Order (৳{Math.round(grandTotal).toLocaleString("en-US")})
            </Button>
          </aside>
        </form>
      )}
    </div>
  );
}
