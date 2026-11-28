import {
  CreditCard,
  Headphones,
  ShieldCheck,
  Truck,
  type LucideIcon,
} from "lucide-react";

interface StatCardItem {
  value: string;
  label: string;
}

interface TrustFeatureItem {
  title: string;
  icon: LucideIcon;
}

const STORE_STATS: StatCardItem[] = [
  { value: "50K+", label: "Happy Customers" },
  { value: "100+", label: "Premium Brands" },
  { value: "64", label: "District Delivery" },
  { value: "24/7", label: "Customer Support" },
];

const TRUST_FEATURES: TrustFeatureItem[] = [
  { title: "100% Original Products", icon: ShieldCheck },
  { title: "Fast Nationwide Delivery", icon: Truck },
  { title: "Easy EMI & Secure Payment", icon: CreditCard },
  { title: "Professional Support", icon: Headphones },
];

export default function TrustHighlightsSection() {
  return (
    <section
      aria-labelledby="electro-store-trust-heading"
      className="w-full border-t border-zinc-200/70 bg-white"
    >
      <div className="container mx-auto px-3 py-10 sm:px-6 sm:py-14 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-sky-100 bg-sky-50 px-3.5 py-1 text-[11px] font-semibold text-sky-600">
            Trusted Electro Mart
          </span>

          <h2
            id="electro-store-trust-heading"
            className="mt-3.5 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl lg:text-[34px] lg:leading-tight"
          >
            Buy Original Electronic Products
            <br />
            At Electro <span className="text-sky-600">Mart</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-zinc-500 sm:text-sm">
            Electro Mart is one of the leading electronics stores in Bangladesh,
            offering authentic products, fast delivery, 0% EMI facilities, and
            professional after-sales support.
          </p>
        </div>

        {/* Row 1: 4 Stat Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {STORE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-white px-4 py-6 text-center shadow-[0_6px_20px_-12px_rgba(15,23,42,0.12)] transition-transform duration-200 hover:-translate-y-0.5 sm:py-7"
            >
              <span className="text-xl font-extrabold tracking-tight text-sky-600 tabular-nums sm:text-2xl">
                {stat.value}
              </span>
              <span className="mt-1 text-[11px] font-medium text-zinc-500 sm:text-xs">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Row 2: 4 Trust Feature Cards */}
        <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-5 lg:grid-cols-4">
          {TRUST_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200/80 bg-white px-4 py-6 text-center shadow-[0_6px_20px_-12px_rgba(15,23,42,0.12)] transition-transform duration-200 hover:-translate-y-0.5 sm:py-7"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-sky-50 text-sky-600 sm:size-11">
                  <Icon className="size-4.5 sm:size-5" aria-hidden="true" />
                </span>
                <span className="mt-3 text-xs font-bold text-zinc-900 sm:text-[13px]">
                  {feature.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
