"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  Headphones,
  Mail,
  MapPin,
  Package,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  buildOrderSteps,
  findTrackedOrder,
  getStatusLabel,
  ORDERS_STORAGE_KEY,
  readLocalOrders,
  SAMPLE_ORDERS,
  STATUS_META,
  type OrderPaymentMethod,
  type TrackedOrder,
} from "@/lib/orders-data";
import { cn } from "@/lib/utils";

const PAYMENT_LABELS: Record<OrderPaymentMethod, string> = {
  cod: "Cash on Delivery",
  emi: "0% EMI Card Installment",
  mfs: "bKash / Nagad",
  card: "Debit / Credit Card",
};

const DELIVERY_LABELS: Record<TrackedOrder["deliveryMethod"], string> = {
  dhaka: "Dhaka Express Home Delivery",
  outside: "Nationwide Intercity Courier",
  pickup: "Official Showroom Pickup",
};

function isRemoteImage(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("data:")
  );
}

function getStepIcon(key: TrackedOrder["currentStatus"]) {
  switch (key) {
    case "confirmed":
      return CheckCircle2;
    case "processing":
      return Package;
    case "shipped":
      return Truck;
    case "out_for_delivery":
      return MapPin;
    case "delivered":
      return PackageCheck;
  }
}

export default function TrackOrderView() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlOrderId = searchParams.get("orderId") ?? "";
  const urlPhone = searchParams.get("phone") ?? "";

  const [orderInput, setOrderInput] = useState(urlOrderId);
  const [phoneInput, setPhoneInput] = useState(urlPhone);
  const [prevSearchKey, setPrevSearchKey] = useState(`${urlOrderId}|${urlPhone}`);
  const [localOrders, setLocalOrders] = useState<TrackedOrder[]>([]);
  const [copiedId, setCopiedId] = useState(false);

  const currentSearchKey = `${urlOrderId}|${urlPhone}`;
  if (currentSearchKey !== prevSearchKey) {
    setPrevSearchKey(currentSearchKey);
    setOrderInput(urlOrderId);
    setPhoneInput(urlPhone);
  }

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setLocalOrders(readLocalOrders());
    });

    const onStorage = (event: StorageEvent) => {
      if (event.key === ORDERS_STORAGE_KEY) {
        setLocalOrders(readLocalOrders());
      }
    };

    window.addEventListener("storage", onStorage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const hasSearched = urlOrderId.trim().length > 0;

  const lookupResult = useMemo(() => {
    if (!hasSearched) {
      return { order: null, phoneMismatch: false };
    }
    return findTrackedOrder(urlOrderId, urlPhone, localOrders);
  }, [hasSearched, urlOrderId, urlPhone, localOrders]);

  const activeOrder = lookupResult.order;

  const navigateWithQuery = (nextOrderId: string, nextPhone = "") => {
    const cleanId = nextOrderId.trim().replace(/^#/, "").toUpperCase();
    const cleanPhone = nextPhone.trim();
    setOrderInput(cleanId);
    setPhoneInput(cleanPhone);

    const params = new URLSearchParams();
    if (cleanId) params.set("orderId", cleanId);
    if (cleanPhone) params.set("phone", cleanPhone);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    navigateWithQuery(orderInput, phoneInput);
  };

  const handleClearSearch = () => {
    setOrderInput("");
    setPhoneInput("");
    router.replace(pathname, { scroll: false });
  };

  const handleCopyOrderId = async (orderId: string) => {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  };

  const steps = activeOrder ? buildOrderSteps(activeOrder) : [];
  const completedCount = steps.filter((s) => s.completed).length;
  const activeStepIndex = steps.findIndex((s) => s.active);
  const progressFraction =
    steps.length > 1
      ? (activeStepIndex >= 0 ? activeStepIndex : completedCount - 1) /
        (steps.length - 1)
      : 0;

  return (
    <div className="container mx-auto px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 pb-5">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 transition-colors hover:text-zinc-950 sm:text-sm"
          >
            <ArrowLeft className="size-3.5" />
            Back to Home
          </Link>
          <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
            Track Your Order
          </h1>
          <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
            Enter your Electro-Mart order ID to view live dispatch status, courier hub updates, and delivery ETA.
          </p>
        </div>

        <Badge
          variant="secondary"
          className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700"
        >
          <Truck className="size-3.5 text-sky-600" />
          Live Express Dispatch Tracking
        </Badge>
      </div>

      {/* Order Lookup Form Card */}
      <section className="mt-6 rounded-3xl border border-zinc-200/90 bg-gradient-to-br from-zinc-50 via-white to-sky-50/40 p-5 shadow-2xs sm:p-7">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3.5 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-5">
            <label
              htmlFor="track-order-id"
              className="mb-1.5 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
            >
              Order ID *
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                id="track-order-id"
                type="text"
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                placeholder="e.g. EM-248192"
                required
                className="h-11 rounded-xl border-zinc-200 bg-white pl-10 text-sm font-semibold text-zinc-950 uppercase placeholder:font-normal placeholder:normal-case placeholder:text-zinc-400"
              />
            </div>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="track-order-phone"
              className="mb-1.5 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
            >
              Phone Number{" "}
              <span className="font-normal text-zinc-400 normal-case">
                (optional verification)
              </span>
            </label>
            <div className="relative">
              <Phone className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                id="track-order-phone"
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="e.g. 01711-000111"
                className="h-11 rounded-xl border-zinc-200 bg-white pl-10 text-sm text-zinc-950 placeholder:text-zinc-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 md:col-span-3">
            <Button
              type="submit"
              className="h-11 flex-1 rounded-xl bg-zinc-950 px-5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-zinc-800"
            >
              Track Order
            </Button>
            {hasSearched && (
              <Button
                type="button"
                variant="outline"
                onClick={handleClearSearch}
                className="h-11 rounded-xl border-zinc-200 bg-white px-4 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
              >
                Reset
              </Button>
            )}
          </div>
        </form>

        {/* Quick-Select Recent & Sample Orders */}
        <div className="mt-5 space-y-2.5 border-t border-zinc-200/80 pt-4">
          {localOrders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
                Your Recent Orders:
              </span>
              {localOrders.map((order) => {
                const isSelected =
                  activeOrder?.orderId.toUpperCase() ===
                  order.orderId.toUpperCase();
                return (
                  <button
                    key={order.orderId}
                    type="button"
                    onClick={() => navigateWithQuery(order.orderId)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all",
                      isSelected
                        ? "border-emerald-600 bg-emerald-600 text-white shadow-2xs"
                        : "border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-300 hover:bg-emerald-100"
                    )}
                  >
                    <span>{order.orderId}</span>
                    <span
                      className={cn(
                        "text-[10px] font-medium",
                        isSelected ? "text-emerald-100" : "text-emerald-600"
                      )}
                    >
                      · {getStatusLabel(order)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold tracking-wider text-zinc-500 uppercase">
              Sample Orders:
            </span>
            {SAMPLE_ORDERS.map((sample) => {
              const isSelected =
                activeOrder?.orderId.toUpperCase() ===
                sample.orderId.toUpperCase();
              return (
                <button
                  key={sample.orderId}
                  type="button"
                  onClick={() => navigateWithQuery(sample.orderId)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition-all",
                    isSelected
                      ? "border-zinc-950 bg-zinc-950 text-white shadow-2xs"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100"
                  )}
                >
                  <span>{sample.orderId}</span>
                  <span
                    className={cn(
                      "text-[10px] font-medium",
                      isSelected ? "text-zinc-300" : "text-zinc-400"
                    )}
                  >
                    · {getStatusLabel(sample)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Order Tracking Dashboard */}
      {activeOrder ? (
        <div className="mt-7 space-y-6">
          {/* Status Overview + 5-Step Progress Tracker */}
          <section className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-2xs sm:p-7">
            <div className="flex flex-col gap-4 border-b border-zinc-100 pb-5 md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-xl font-extrabold tracking-tight text-zinc-950 sm:text-2xl">
                    Order {activeOrder.orderId}
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleCopyOrderId(activeOrder.orderId)}
                    title="Copy Order ID"
                    className="inline-flex h-7 items-center gap-1 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] font-semibold text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    {copiedId ? (
                      <>
                        <Check className="size-3 text-emerald-600" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3" />
                        Copy ID
                      </>
                    )}
                  </button>
                  <Badge
                    className={cn(
                      "rounded-full border px-3 py-0.5 text-xs font-bold",
                      STATUS_META[activeOrder.currentStatus].badgeClass
                    )}
                  >
                    {getStatusLabel(activeOrder)}
                  </Badge>
                </div>
                <p className="mt-1.5 text-xs text-zinc-500 sm:text-sm">
                  Placed on{" "}
                  <span className="font-semibold text-zinc-800">
                    {activeOrder.placedAt}
                  </span>{" "}
                  &bull; {activeOrder.carrier} (Ref:{" "}
                  <span className="font-semibold text-zinc-800">
                    {activeOrder.trackingRef}
                  </span>
                  )
                </p>
              </div>

              <div className="rounded-2xl border border-sky-200/80 bg-sky-50/70 px-4 py-3 text-left md:text-right">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-sky-700 uppercase md:justify-end">
                  <Clock className="size-3.5" />
                  {activeOrder.currentStatus === "delivered"
                    ? "Delivery Completed"
                    : "Estimated Delivery"}
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-zinc-950">
                  {activeOrder.estimatedDelivery}
                </p>
              </div>
            </div>

            {/* 5-Stage Progress Stepper (Desktop Horizontal / Mobile Vertical) */}
            <div className="mt-7">
              {/* Desktop Horizontal Stepper */}
              <div className="relative hidden md:block">
                {/* Track Line */}
                <div className="absolute top-5 right-[10%] left-[10%] h-1 rounded-full bg-zinc-200">
                  <div
                    className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                    style={{
                      width: `${Math.max(0, Math.min(1, progressFraction)) * 100}%`,
                    }}
                  />
                </div>

                <div className="relative grid grid-cols-5 gap-3">
                  {steps.map((step) => {
                    const StepIcon = getStepIcon(step.key);
                    return (
                      <div
                        key={step.key}
                        className="flex flex-col items-center text-center"
                      >
                        <div
                          className={cn(
                            "flex size-10 items-center justify-center rounded-full border-2 transition-all",
                            step.completed
                              ? "border-emerald-600 bg-emerald-600 text-white shadow-xs"
                              : step.active
                                ? "border-sky-600 bg-sky-50 text-sky-600 ring-4 ring-sky-100"
                                : "border-zinc-200 bg-white text-zinc-400"
                          )}
                        >
                          {step.completed ? (
                            <Check className="size-5 stroke-[2.5]" />
                          ) : (
                            <StepIcon className="size-4" />
                          )}
                        </div>
                        <p
                          className={cn(
                            "mt-2.5 text-xs font-bold",
                            step.completed || step.active
                              ? "text-zinc-950"
                              : "text-zinc-400"
                          )}
                        >
                          {step.title}
                        </p>
                        <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-zinc-500">
                          {step.subtitle}
                        </p>
                        {step.timestamp && (
                          <span className="mt-1.5 rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-600">
                            {step.timestamp}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Vertical Stepper */}
              <div className="space-y-4 md:hidden">
                {steps.map((step, idx) => {
                  const StepIcon = getStepIcon(step.key);
                  const isLast = idx === steps.length - 1;
                  return (
                    <div key={step.key} className="relative flex gap-3.5">
                      {!isLast && (
                        <div
                          className={cn(
                            "absolute top-9 bottom-[-16px] left-[17px] w-0.5",
                            step.completed ? "bg-emerald-600" : "bg-zinc-200"
                          )}
                        />
                      )}
                      <div
                        className={cn(
                          "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border-2",
                          step.completed
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : step.active
                              ? "border-sky-600 bg-sky-50 text-sky-600 ring-4 ring-sky-100"
                              : "border-zinc-200 bg-white text-zinc-400"
                        )}
                      >
                        {step.completed ? (
                          <Check className="size-4 stroke-[2.5]" />
                        ) : (
                          <StepIcon className="size-4" />
                        )}
                      </div>
                      <div className="pb-1">
                        <p
                          className={cn(
                            "text-sm font-bold",
                            step.completed || step.active
                              ? "text-zinc-950"
                              : "text-zinc-400"
                          )}
                        >
                          {step.title}
                        </p>
                        <p className="text-xs text-zinc-500">{step.subtitle}</p>
                        {step.timestamp && (
                          <p className="mt-1 text-[11px] font-semibold text-zinc-600">
                            {step.timestamp}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Details Split Layout */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Activity Log + Items */}
            <div className="space-y-6 lg:col-span-7">
              {/* Shipment Activity Log */}
              <section className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-2xs sm:p-6">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-base font-extrabold tracking-tight text-zinc-950 sm:text-lg">
                    Shipment Activity Updates
                  </h3>
                  <span className="text-xs font-semibold text-zinc-500">
                    {activeOrder.timeline.length}{" "}
                    {activeOrder.timeline.length === 1 ? "update" : "updates"}
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  {activeOrder.timeline.map((event, idx) => {
                    const isLast = idx === activeOrder.timeline.length - 1;
                    return (
                      <div key={event.id} className="relative flex gap-3.5">
                        {!isLast && (
                          <div className="absolute top-6 bottom-[-20px] left-[9px] w-0.5 bg-zinc-200" />
                        )}
                        <div
                          className={cn(
                            "relative z-10 mt-1 size-5 shrink-0 rounded-full border-2",
                            event.current
                              ? "border-sky-600 bg-sky-600 ring-4 ring-sky-100"
                              : "border-emerald-600 bg-white"
                          )}
                        />
                        <div className="min-w-0 flex-1 rounded-2xl border border-zinc-100 bg-zinc-50/70 p-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-bold text-zinc-950">
                              {event.status}
                            </p>
                            <span className="text-[11px] font-semibold text-zinc-500">
                              {event.timestamp}
                            </span>
                          </div>
                          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-sky-700">
                            <MapPin className="size-3 shrink-0" />
                            {event.location}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                            {event.note}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Ordered Items & Price Breakdown */}
              <section className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-2xs sm:p-6">
                <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
                  <h3 className="text-base font-extrabold tracking-tight text-zinc-950 sm:text-lg">
                    Items in This Order
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500">
                    <ShoppingBag className="size-3.5" />
                    {activeOrder.items.reduce((acc, i) => acc + i.quantity, 0)}{" "}
                    item(s)
                  </span>
                </div>

                <div className="mt-4 divide-y divide-zinc-100">
                  {activeOrder.items.map((item) => (
                    <div
                      key={`${item.id}-${item.sku}`}
                      className="flex items-center gap-3.5 py-3.5 first:pt-1"
                    >
                      <Link
                        href={`/products/${item.slug}`}
                        className="relative size-16 shrink-0 overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-50"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="64px"
                          unoptimized={isRemoteImage(item.image)}
                          className="object-contain p-1.5"
                        />
                      </Link>

                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/products/${item.slug}`}
                          className="line-clamp-2 text-xs font-bold text-zinc-950 transition-colors hover:text-sky-700 sm:text-sm"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-[11px] font-medium text-zinc-500">
                          SKU: {item.sku} &bull; Qty: {item.quantity}
                        </p>
                      </div>

                      <div className="shrink-0 text-right">
                        <p className="text-sm font-extrabold text-zinc-950 tabular-nums">
                          ৳
                          {Math.round(
                            item.unitPrice * item.quantity
                          ).toLocaleString("en-US")}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-[11px] text-zinc-400 tabular-nums">
                            ৳{Math.round(item.unitPrice).toLocaleString("en-US")}{" "}
                            each
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2 border-t border-zinc-200/80 pt-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-zinc-950 tabular-nums">
                      ৳{Math.round(activeOrder.subtotal).toLocaleString("en-US")}
                    </span>
                  </div>
                  {activeOrder.couponDiscount > 0 && (
                    <div className="flex items-center justify-between text-emerald-700">
                      <span>
                        Coupon Discount{" "}
                        {activeOrder.couponCode
                          ? `(${activeOrder.couponCode})`
                          : ""}
                      </span>
                      <span className="font-semibold tabular-nums">
                        -৳
                        {Math.round(
                          activeOrder.couponDiscount
                        ).toLocaleString("en-US")}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-zinc-600">
                    <span>Delivery Fee</span>
                    <span className="font-semibold text-zinc-950 tabular-nums">
                      {activeOrder.deliveryFee === 0
                        ? "Free"
                        : `৳${Math.round(activeOrder.deliveryFee).toLocaleString("en-US")}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-100 pt-2.5 text-sm font-extrabold text-zinc-950 sm:text-base">
                    <span>Total Amount</span>
                    <span className="text-emerald-600 tabular-nums">
                      ৳
                      {Math.round(activeOrder.grandTotal).toLocaleString(
                        "en-US"
                      )}
                    </span>
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Customer, Delivery & Support */}
            <div className="space-y-6 lg:col-span-5">
              {/* Recipient & Payment Card */}
              <section className="rounded-3xl border border-zinc-200/90 bg-white p-5 shadow-2xs sm:p-6">
                <h3 className="border-b border-zinc-100 pb-4 text-base font-extrabold tracking-tight text-zinc-950 sm:text-lg">
                  Delivery &amp; Payment Info
                </h3>

                <div className="mt-4 space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700">
                      <MapPin className="size-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                        Shipping Destination
                      </p>
                      <p className="mt-0.5 font-bold text-zinc-950">
                        {activeOrder.customerName}
                      </p>
                      <p className="text-zinc-600">{activeOrder.address}</p>
                      <p className="text-zinc-500">
                        {activeOrder.city} &bull; {activeOrder.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                      <Truck className="size-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                        Delivery Method
                      </p>
                      <p className="mt-0.5 font-bold text-zinc-950">
                        {DELIVERY_LABELS[activeOrder.deliveryMethod]}
                      </p>
                      <p className="text-zinc-500">{activeOrder.carrier}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                      <CreditCard className="size-4" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                        Payment Details
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2">
                        <span className="font-bold text-zinc-950">
                          {PAYMENT_LABELS[activeOrder.paymentMethod]}
                        </span>
                        <Badge className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0 text-[10.5px] font-bold text-emerald-700">
                          {activeOrder.paymentStatus}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Support & Helpline Card */}
              <section className="rounded-3xl border border-zinc-200/90 bg-zinc-950 p-5 text-white shadow-2xs sm:p-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-9 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
                    <Headphones className="size-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold tracking-tight">
                      Need Order Assistance?
                    </h3>
                    <p className="text-xs text-zinc-400">
                      9:00 AM – 10:00 PM Daily Dispatch Support
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">Hotline</span>
                    <span className="font-bold text-white">
                      16649 / 01755-696029
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">Support Email</span>
                    <span className="inline-flex items-center gap-1 font-medium text-sky-300">
                      <Mail className="size-3" />
                      ecommerce@electromartltd.com.bd
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Link
                    href="/showrooms"
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "h-9 flex-1 rounded-full bg-white text-xs font-bold text-zinc-950 hover:bg-zinc-200"
                    )}
                  >
                    <Store className="size-3.5" />
                    Visit Showroom
                  </Link>
                  <Link
                    href="/products"
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "h-9 flex-1 rounded-full border-white/20 bg-transparent text-xs font-semibold text-white hover:bg-white/10 hover:text-white"
                    )}
                  >
                    Shop More
                  </Link>
                </div>
              </section>
            </div>
          </div>
        </div>
      ) : hasSearched ? (
        /* Order Not Found State */
        <section className="mt-8 rounded-3xl border border-amber-200 bg-amber-50/40 p-7 text-center sm:p-10">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full border border-amber-200 bg-white text-amber-600 shadow-2xs">
            <Search className="size-6" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold tracking-tight text-zinc-950 sm:text-xl">
            {lookupResult.phoneMismatch
              ? "Phone Number Did Not Match"
              : `No Order Found for "${urlOrderId.trim().toUpperCase()}"`}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-zinc-600 sm:text-sm">
            {lookupResult.phoneMismatch
              ? "The Order ID exists, but the phone number entered does not match our billing records. Try leaving Phone Number blank or double-checking digits."
              : "Please check your Order ID format (e.g. EM-248192) from your SMS/invoice, or select one of the sample orders above."}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Button
              type="button"
              onClick={handleClearSearch}
              className="h-10 rounded-full bg-zinc-950 px-5 text-xs font-bold text-white hover:bg-zinc-800"
            >
              Clear Search
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigateWithQuery("EM-248192")}
              className="h-10 rounded-full border-zinc-200 bg-white px-5 text-xs font-semibold text-zinc-800 hover:bg-zinc-100"
            >
              Try Sample Order EM-248192
            </Button>
          </div>
        </section>
      ) : (
        /* Initial Guidance Cards */
        <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Search,
              title: "Instant Order Lookup",
              description:
                "Enter your EM-XXXXXX order ID from checkout or SMS confirmation, or click any sample order above.",
              colorClass: "bg-sky-50 text-sky-600 border-sky-200",
            },
            {
              icon: Truck,
              title: "Real-Time Fleet Milestones",
              description:
                "Follow every step from Showroom QC & Warranty Verification to Express Delivery or Pickup Ready.",
              colorClass: "bg-emerald-50 text-emerald-600 border-emerald-200",
            },
            {
              icon: ShieldCheck,
              title: "Guaranteed Open-Box Check",
              description:
                "All Electro-Mart appliances ship with official manufacturer warranty cards and sealed serial inspection.",
              colorClass: "bg-zinc-100 text-zinc-700 border-zinc-200",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="rounded-3xl border border-zinc-200/80 bg-white p-5 shadow-2xs"
              >
                <div
                  className={cn(
                    "flex size-10 items-center justify-center rounded-2xl border",
                    card.colorClass
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h2 className="mt-4 text-sm font-extrabold tracking-tight text-zinc-950 sm:text-base">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                  {card.description}
                </p>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
