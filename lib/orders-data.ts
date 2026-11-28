import type { CartItem } from "@/components/CartProvider";
import { getProductActivePrice } from "@/components/CartProvider";
import type { DeliveryMethodId } from "@/components/CartView";

export type OrderStatus =
  | "confirmed"
  | "processing"
  | "shipped"
  | "out_for_delivery"
  | "delivered";

export type OrderPaymentMethod = "cod" | "emi" | "mfs" | "card";

export interface TrackedOrderItem {
  id: number;
  name: string;
  sku: string;
  slug: string;
  image: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderActivityEvent {
  id: string;
  status: string;
  timestamp: string;
  location: string;
  note: string;
  current?: boolean;
}

export interface OrderTimelineStep {
  key: OrderStatus;
  title: string;
  subtitle: string;
  timestamp?: string;
  location?: string;
  completed: boolean;
  active: boolean;
}

export interface TrackedOrder {
  orderId: string;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  address: string;
  deliveryMethod: DeliveryMethodId;
  paymentMethod: OrderPaymentMethod;
  paymentStatus: "Paid" | "Cash on Delivery" | "EMI Approved";
  placedAt: string;
  estimatedDelivery: string;
  currentStatus: OrderStatus;
  carrier: string;
  trackingRef: string;
  items: TrackedOrderItem[];
  subtotal: number;
  couponCode?: string;
  couponDiscount: number;
  deliveryFee: number;
  grandTotal: number;
  timeline: OrderActivityEvent[];
  isLocalOrder?: boolean;
}

export const ORDERS_STORAGE_KEY = "electromart_orders_v1";

const STATUS_SEQUENCE: OrderStatus[] = [
  "confirmed",
  "processing",
  "shipped",
  "out_for_delivery",
  "delivered",
];

export const STATUS_META: Record<
  OrderStatus,
  {
    label: string;
    pickupLabel?: string;
    badgeClass: string;
    description: string;
  }
> = {
  confirmed: {
    label: "Order Confirmed",
    badgeClass: "border-sky-200 bg-sky-50 text-sky-700",
    description: "Your order is verified and queued for showroom allocation.",
  },
  processing: {
    label: "Packed & QC Checked",
    badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-700",
    description: "Appliance serial check, warranty card & packaging completed.",
  },
  shipped: {
    label: "Dispatched from Hub",
    badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
    description: "In transit via Electro-Mart Express Fleet to your local hub.",
  },
  out_for_delivery: {
    label: "Out for Delivery",
    pickupLabel: "Ready for Pickup",
    badgeClass: "border-sky-200 bg-sky-50 text-sky-700",
    description: "Rider is on the way to your address with open-box verification.",
  },
  delivered: {
    label: "Delivered",
    pickupLabel: "Picked Up",
    badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-700",
    description: "Successfully delivered with official Electro-Mart warranty activated.",
  },
};

export function getStatusLabel(order: TrackedOrder): string {
  const meta = STATUS_META[order.currentStatus];
  if (order.deliveryMethod === "pickup" && meta.pickupLabel) {
    return meta.pickupLabel;
  }
  return meta.label;
}

export function buildOrderSteps(order: TrackedOrder): OrderTimelineStep[] {
  const activeIdx = STATUS_SEQUENCE.indexOf(order.currentStatus);
  const isPickup = order.deliveryMethod === "pickup";

  const defs: { key: OrderStatus; title: string; subtitle: string }[] = [
    {
      key: "confirmed",
      title: "Order Placed",
      subtitle: "Verified by Electro-Mart desk",
    },
    {
      key: "processing",
      title: "Packed & QC",
      subtitle: "Warranty card & inspection ready",
    },
    {
      key: "shipped",
      title: isPickup ? "Sent to Showroom" : "In Transit",
      subtitle: isPickup ? "Routed to pickup branch" : "Dispatched from central hub",
    },
    {
      key: "out_for_delivery",
      title: isPickup ? "Ready for Pickup" : "Out for Delivery",
      subtitle: isPickup ? "Available at showroom desk" : "Express courier en route",
    },
    {
      key: "delivered",
      title: isPickup ? "Picked Up" : "Delivered",
      subtitle: "Handed over & warranty active",
    },
  ];

  // Map chronological events (timeline is stored newest-first)
  const oldestFirst = [...order.timeline].reverse();

  return defs.map((def, idx) => {
    const matchedEvent = oldestFirst[idx];
    const completed =
      activeIdx === STATUS_SEQUENCE.length - 1 ? idx <= activeIdx : idx < activeIdx;
    const active =
      activeIdx === STATUS_SEQUENCE.length - 1 ? false : idx === activeIdx;

    return {
      key: def.key,
      title: def.title,
      subtitle: def.subtitle,
      timestamp: matchedEvent?.timestamp,
      location: matchedEvent?.location,
      completed,
      active,
    };
  });
}

export const SAMPLE_ORDERS: TrackedOrder[] = [
  {
    orderId: "EM-248192",
    customerName: "Tariqul Islam",
    phone: "01711-000111",
    email: "tariqul@example.com",
    city: "Dhaka Metro",
    address: "House 24, Road 7, Sector 4, Uttara, Dhaka-1230",
    deliveryMethod: "dhaka",
    paymentMethod: "emi",
    paymentStatus: "EMI Approved",
    placedAt: "27 Nov 2026, 11:20 AM",
    estimatedDelivery: "Today, 28 Nov 2026 (2:00 PM – 6:00 PM)",
    currentStatus: "out_for_delivery",
    carrier: "Electro-Mart Express Fleet",
    trackingRef: "EMX-DHK-90418",
    items: [
      {
        id: 901,
        name: "GREE CLIVIA Split Air Conditioner Inverter (1.0 TON)",
        sku: "GSH-12XCLV32",
        slug: "gree-clivia-split-ac-inverter-1-ton",
        image: "/products/ac-navy.jpg",
        quantity: 1,
        unitPrice: 79000,
      },
    ],
    subtotal: 79000,
    couponCode: "",
    couponDiscount: 0,
    deliveryFee: 0,
    grandTotal: 79000,
    timeline: [
      {
        id: "ev-4",
        status: "Out for Delivery",
        timestamp: "28 Nov 2026, 10:15 AM",
        location: "Uttara Sector-4 Dispatch Van #07",
        note: "Rider Md. Rafiq (+880 1755-696029) has departed with your AC unit & installation kit.",
        current: true,
      },
      {
        id: "ev-3",
        status: "Arrived at Local Hub",
        timestamp: "28 Nov 2026, 07:40 AM",
        location: "Dhaka North Distribution Hub (Uttara)",
        note: "Package scanned and assigned to express morning delivery batch.",
      },
      {
        id: "ev-2",
        status: "Packed & QC Verified",
        timestamp: "27 Nov 2026, 04:30 PM",
        location: "Gulshan Central Warehouse",
        note: "10-year compressor warranty card & serial GSH-12XCLV32 verified.",
      },
      {
        id: "ev-1",
        status: "Order Confirmed",
        timestamp: "27 Nov 2026, 11:20 AM",
        location: "Electro-Mart Online Desk",
        note: "0% EMI authorization approved and showroom stock reserved.",
      },
    ],
  },
  {
    orderId: "EM-248105",
    customerName: "Nusrat Jahan",
    phone: "01819-224466",
    email: "nusrat.jahan@example.com",
    city: "Dhaka Metro",
    address: "Flat 5B, Satmasjid Road, Dhanmondi, Dhaka-1209",
    deliveryMethod: "dhaka",
    paymentMethod: "mfs",
    paymentStatus: "Paid",
    placedAt: "24 Nov 2026, 03:45 PM",
    estimatedDelivery: "Delivered on 26 Nov 2026 at 04:12 PM",
    currentStatus: "delivered",
    carrier: "Electro-Mart Express Fleet",
    trackingRef: "EMX-DHK-88912",
    items: [
      {
        id: 981,
        name: "KONKA KRT-282GB-282L Upper Freezer Refrigerator - PINK LILY",
        sku: "KRT-282GB-PINK-LILY",
        slug: "konka-krt-282gb-282l-pink-lily",
        image: "/products/konka-fridge-pink-lily.jpg",
        quantity: 1,
        unitPrice: 47435,
      },
    ],
    subtotal: 47435,
    couponCode: "ELECTRO5",
    couponDiscount: 2372,
    deliveryFee: 0,
    grandTotal: 45063,
    timeline: [
      {
        id: "ev-5",
        status: "Delivered & Installed",
        timestamp: "26 Nov 2026, 04:12 PM",
        location: "Satmasjid Road, Dhanmondi, Dhaka",
        note: "Signed by customer after open-box inspection. Official digital warranty activated.",
        current: true,
      },
      {
        id: "ev-4",
        status: "Out for Delivery",
        timestamp: "26 Nov 2026, 11:05 AM",
        location: "Dhanmondi Showroom Fleet",
        note: "Home appliance delivery van departed for Dhanmondi zone.",
      },
      {
        id: "ev-3",
        status: "Dispatched from Hub",
        timestamp: "25 Nov 2026, 06:50 PM",
        location: "Gulshan Central Warehouse",
        note: "Upright protected transit crate loaded for Dhanmondi hub.",
      },
      {
        id: "ev-2",
        status: "Packed & QC Verified",
        timestamp: "25 Nov 2026, 12:10 PM",
        location: "Gulshan Central Warehouse",
        note: "Cooling seal & tempered floral glass panel passed pre-dispatch check.",
      },
      {
        id: "ev-1",
        status: "Order Confirmed",
        timestamp: "24 Nov 2026, 03:45 PM",
        location: "Electro-Mart Online Desk",
        note: "bKash payment confirmed with promo code ELECTRO5 applied.",
      },
    ],
  },
  {
    orderId: "EM-247980",
    customerName: "Mahmudul Hasan",
    phone: "01911-556677",
    email: "mahmud.ctg@example.com",
    city: "Chattogram",
    address: "142/A CDA Avenue, GEC Circle, Chattogram-4000",
    deliveryMethod: "outside",
    paymentMethod: "card",
    paymentStatus: "Paid",
    placedAt: "27 Nov 2026, 06:10 PM",
    estimatedDelivery: "Expected 30 Nov 2026",
    currentStatus: "shipped",
    carrier: "Electro-Mart Intercity Cargo",
    trackingRef: "EMX-CTG-44210",
    items: [
      {
        id: 951,
        name: 'KONKA 55" 4K QLED Google Smart TV - Dolby Vision & Atmos (KDG55Q98)',
        sku: "KDG55Q98U",
        slug: "konka-55-4k-qled-google-smart-tv",
        image: "/products/konka-tv-qled.jpg",
        quantity: 1,
        unitPrice: 65000,
      },
    ],
    subtotal: 65000,
    couponCode: "",
    couponDiscount: 0,
    deliveryFee: 350,
    grandTotal: 65350,
    timeline: [
      {
        id: "ev-3",
        status: "In Transit to Chattogram",
        timestamp: "28 Nov 2026, 09:00 AM",
        location: "Comilla Highway Transit Corridor",
        note: "Shock-proof TV crate in transit to GEC Circle Chattogram hub.",
        current: true,
      },
      {
        id: "ev-2",
        status: "Packed & QC Verified",
        timestamp: "28 Nov 2026, 01:20 AM",
        location: "Dhaka Central Logistics Center",
        note: "QLED panel check completed & foam corner guards sealed.",
      },
      {
        id: "ev-1",
        status: "Order Confirmed",
        timestamp: "27 Nov 2026, 06:10 PM",
        location: "Electro-Mart Online Desk",
        note: "Visa card payment verified and intercity dispatch scheduled.",
      },
    ],
  },
  {
    orderId: "EM-247855",
    customerName: "Farhana Yasmin",
    phone: "01670-889900",
    city: "Dhaka Metro",
    address: "Showroom Pickup (Banani Flagship, Road 11, Block F)",
    deliveryMethod: "pickup",
    paymentMethod: "cod",
    paymentStatus: "Cash on Delivery",
    placedAt: "28 Nov 2026, 02:30 PM",
    estimatedDelivery: "Ready for Pickup Today until 9:30 PM",
    currentStatus: "processing",
    carrier: "Banani Flagship Showroom",
    trackingRef: "PU-BNN-7855",
    items: [
      {
        id: 983,
        name: "KONKA KRT-240GB-240 LTR - Upper Freezer - CHERRY BLOSSOM",
        sku: "KRT-240GB-CHERRY",
        slug: "konka-krt-240gb-240l-cherry-blossom",
        image: "/products/konka-fridge-cherry-blossom.jpg",
        quantity: 1,
        unitPrice: 43790,
      },
    ],
    subtotal: 43790,
    couponCode: "",
    couponDiscount: 0,
    deliveryFee: 0,
    grandTotal: 43790,
    timeline: [
      {
        id: "ev-2",
        status: "Preparing at Banani Flagship",
        timestamp: "28 Nov 2026, 04:05 PM",
        location: "Banani Showroom Floor Dispatch",
        note: "Unit staged at showroom pickup bay; final voltage & accessory check underway.",
        current: true,
      },
      {
        id: "ev-1",
        status: "Order Confirmed",
        timestamp: "28 Nov 2026, 02:30 PM",
        location: "Electro-Mart Online Desk",
        note: "Showroom pickup reservation confirmed for Farhana Yasmin.",
      },
    ],
  },
];

export interface CreateLocalOrderInput {
  orderId: string;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  address: string;
  deliveryMethod: DeliveryMethodId;
  paymentMethod: OrderPaymentMethod;
  items: CartItem[];
  subtotal: number;
  couponCode?: string;
  couponDiscount: number;
  deliveryFee: number;
  grandTotal: number;
}

function formatReadableNow(): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());
  } catch {
    return "Just now";
  }
}

export function buildLocalTrackedOrder(input: CreateLocalOrderInput): TrackedOrder {
  const placedAt = formatReadableNow();
  const isPickup = input.deliveryMethod === "pickup";
  const paymentStatus: TrackedOrder["paymentStatus"] =
    input.paymentMethod === "cod"
      ? "Cash on Delivery"
      : input.paymentMethod === "emi"
        ? "EMI Approved"
        : "Paid";

  const estimatedDelivery =
    input.deliveryMethod === "pickup"
      ? "Ready for Pickup within 2–4 Hours (10:00 AM – 9:30 PM)"
      : input.deliveryMethod === "dhaka"
        ? "Estimated 24–48 Hours Express Dhaka Delivery"
        : `Estimated 2–4 Business Days (${input.city})`;

  return {
    orderId: input.orderId.toUpperCase(),
    customerName: input.customerName,
    phone: input.phone,
    email: input.email,
    city: input.city,
    address: input.address,
    deliveryMethod: input.deliveryMethod,
    paymentMethod: input.paymentMethod,
    paymentStatus,
    placedAt,
    estimatedDelivery,
    currentStatus: "confirmed",
    carrier: isPickup
      ? "Electro-Mart Showroom Desk"
      : "Electro-Mart Express Fleet",
    trackingRef: `EMX-${input.orderId.replace("EM-", "")}`,
    items: input.items.map(({ product, quantity }) => ({
      id: product.id,
      name: product.name,
      sku: product.sku,
      slug: product.slug,
      image: product.image || "/products/ac-navy.jpg",
      quantity,
      unitPrice: getProductActivePrice(product),
    })),
    subtotal: input.subtotal,
    couponCode: input.couponCode,
    couponDiscount: input.couponDiscount,
    deliveryFee: input.deliveryFee,
    grandTotal: input.grandTotal,
    isLocalOrder: true,
    timeline: [
      {
        id: "local-ev-1",
        status: "Order Confirmed",
        timestamp: placedAt,
        location: "Electro-Mart Online Desk",
        note: `Order received for ${input.customerName}. Dispatch verification scheduled with showroom team.`,
        current: true,
      },
    ],
  };
}

export function readLocalOrders(): TrackedOrder[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is TrackedOrder =>
        typeof entry === "object" &&
        entry !== null &&
        typeof (entry as TrackedOrder).orderId === "string" &&
        Array.isArray((entry as TrackedOrder).items)
    );
  } catch {
    return [];
  }
}

export function saveLocalOrder(order: TrackedOrder): void {
  if (typeof window === "undefined") return;
  try {
    const existing = readLocalOrders().filter(
      (o) => o.orderId.toUpperCase() !== order.orderId.toUpperCase()
    );
    const updated = [order, ...existing].slice(0, 20);
    window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function normalizeOrderId(value: string): string {
  return value.trim().replace(/^#/, "").toUpperCase();
}

export function normalizePhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function findTrackedOrder(
  orderIdQuery: string,
  phoneQuery: string,
  localOrders: TrackedOrder[]
): { order: TrackedOrder | null; phoneMismatch: boolean } {
  const cleanId = normalizeOrderId(orderIdQuery);
  if (!cleanId) return { order: null, phoneMismatch: false };

  const allOrders = [...localOrders, ...SAMPLE_ORDERS];
  const matched = allOrders.find(
    (entry) => normalizeOrderId(entry.orderId) === cleanId
  );

  if (!matched) return { order: null, phoneMismatch: false };

  const cleanPhone = normalizePhoneDigits(phoneQuery);
  if (cleanPhone.length > 0) {
    const targetPhone = normalizePhoneDigits(matched.phone);
    // Allow matching full number or trailing 6+ digits for convenience
    const matches =
      targetPhone === cleanPhone ||
      (cleanPhone.length >= 6 && targetPhone.endsWith(cleanPhone));
    if (!matches) {
      return { order: null, phoneMismatch: true };
    }
  }

  return { order: matched, phoneMismatch: false };
}
